// FeatureAppPost review: Olla (TensorFoundry). Source-based, not tested by PromptQuorum. Facts read 2026-12-25.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://tensorfoundry.io/products/olla",
    nugget: {
      angle: "one address in front of several model servers, with failover",
      fact: "Olla is a free, Apache 2.0 proxy that puts one address in front of several model servers and fails over between them.",
      sourceUrl: "https://github.com/thushan/olla/blob/main/readme.md",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Olla Review: One Address for Several LLM Servers",
    seoTitle: "Olla Review: One Address for Several LLM Servers",
    intro: "Olla (not Ollama) is an open-source proxy and load balancer from TensorFoundry that sits in front of self-hosted model servers and routes each request to one of them. Its strength: several machines behind one address, with health checks and retry. This review uses the product page, the README, the documentation, the configuration files and the issue tracker, read on 1 January 2027.",
    metaDescription: "Olla review: a free, Apache 2.0 proxy that puts one address in front of several LLM servers and fails over between them. Setup and security guide.",
    twitterDescription: "Olla is a free, Apache 2.0 proxy that puts one address in front of Ollama, vLLM and other model servers, with failover. Setup, hardware and limits.",
    audience: "People who run more than one local model server and want one address in front of them, with failover, and want to know what to secure.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "olla review",
    targetKeywords: [
      "olla review",
      "olla proxy",
      "olla load balancer",
      "olla llm",
      "olla ollama load balancer",
      "olla vs litellm",
      "local llm proxy"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux",
      "Raspberry Pi"
    ],
    leadAnswerBlock: "**Olla is a free, Apache 2.0 licensed proxy that puts one address in front of several model servers and fails over between them.** **Its security guide says there is no built-in authentication or TLS, so decide who can reach port 40114 before you run it.**",
    quickAnswerTop: {
      en: {
        question: "What does Olla do with several Ollama machines?",
        answer: "It routes requests across them. You list each server in a configuration file; Olla checks their health, picks a backend (least connections by default) and retries another one when a connection fails, according to the [README](https://github.com/thushan/olla/blob/main/readme.md) and the [default configuration](https://github.com/thushan/olla/blob/main/config/config.yaml).",
        bullets: [
          "It works with other backends too, including LM Studio, vLLM, llama.cpp and SGLang.",
          "Sticky sessions for multi-turn chats are switched off until you turn them on.",
          "Cloud APIs are reached through LiteLLM, which the README recommends as the bridge."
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
        label: "Before You Install Olla",
        anchor: "before-you-install"
      },
      {
        label: "What Is Olla?",
        anchor: "what-is-olla"
      },
      {
        label: "Getting Started and Downloads",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Olla",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Which Local Model Servers Olla Supports",
        anchor: "local-models"
      },
      {
        label: "Features",
        anchor: "key-features"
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
        label: "Exposure and Data Flow",
        anchor: "privacy"
      },
      {
        label: "Olla vs LiteLLM, ClawRouter and Plano",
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
            text: "Olla is an open-source proxy that receives requests from your apps and forwards each one to one of the model servers you have listed."
          },
          {
            type: "plain-terms",
            text: "Your apps talk to one address, and if one machine stops answering, Olla can send the request to another that serves the model."
          }
        ],
        items: [
          "Release: version 0.2.0, published 24 November 2026 on [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0).",
          "Backends: Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM and other OpenAI-compatible servers.",
          "Access: no built-in client authentication or TLS; the docs say to use a reverse proxy.",
          "Cost and licence: free under Apache 2.0; you supply the hardware or the model provider.",
          "Maker: TensorFoundry Pty Ltd in Melbourne, Australia, according to its [privacy policy](https://tensorfoundry.io/legal/privacy)."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Olla; this review rests on the project’s documents and issue tracker."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Olla",
        content: "**Olla itself does not ask callers who they are, so the network around it has to do that job.**",
        items: [
          "No login: the [security guide](https://thushan.github.io/olla/configuration/practices/security/) lists no built-in authentication and says Olla does not handle TLS; put a reverse proxy or firewall in front.",
          "Docker: the image’s configuration [listens on all interfaces](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh), and [Docker publishes ports to all host addresses](https://docs.docker.com/engine/network/port-publishing/) by default. Use `-p 127.0.0.1:40114:40114` if only this machine should reach it.",
          "Open report: [issue 214](https://github.com/thushan/olla/issues/214) says status, health and metrics routes are not covered by the dashboard access policy.",
          "Retries: the [v0.2.0 notes](https://github.com/thushan/olla/releases/tag/v0.2.0) say a request can run on a second backend if the first closes before answering; `proxy.retry.non_idempotent: false` turns this off.",
          "Alternatives: [LiteLLM](/power-local-llm/litellm-review) for many cloud APIs behind one gateway, [ClawRouter](/power-local-llm/clawrouter-review) for cost-based model choice, [Plano](/power-local-llm/plano-review) for agent applications."
        ]
      },
      overview: {
        id: "what-is-olla",
        title: "What Is Olla?",
        content: [
          "**Olla is written in Go and runs as one program with one configuration file.** It offers two proxy engines: Sherpa, described as the simpler one, and Olla, which adds circuit breakers and connection pooling.",
          "It is meant to work next to API gateways such as LiteLLM, not to replace them. The code is at [github.com/thushan/olla](https://github.com/thushan/olla), the documentation at [thushan.github.io/olla](https://thushan.github.io/olla/) and the product page at [tensorfoundry.io](https://tensorfoundry.io/products/olla)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Getting Started and Downloads",
        content: [
          "**Olla is installed with a script, run as a Docker image, or unpacked from a release archive.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Install script",
            "How to get it": "[Command in the README](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            Option: "Docker",
            "How to get it": "`ghcr.io/thushan/olla`, [run command](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            Option: "Archives",
            "How to get it": "[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)"
          },
          {
            Option: "Go toolchain",
            "How to get it": "`go install`, without the dashboard front end"
          },
          {
            Option: "Website",
            "How to get it": "[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[Covers the website](https://tensorfoundry.io/legal/privacy)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0"
          }
        ],
        note: "The v0.2.0 notes say the macOS binaries need macOS 13 or later."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Olla",
        content: [
          "**The order follows the [installation guide](https://thushan.github.io/olla/getting-started/installation/) and [quick start](https://thushan.github.io/olla/getting-started/quickstart/).**"
        ],
        numberedItems: [
          "Install Olla with the script, the Docker image or a release archive.",
          "Create `config/config.local.yaml` with only the settings you want to change.",
          "List each model server under `discovery.static.endpoints` with its address, name, type and priority.",
          "Run `olla --validate-config` to check the files without starting the server.",
          "Start Olla. With Docker, publish the port as `127.0.0.1:40114:40114` unless other machines need it.",
          "Check `http://localhost:40114/internal/health`, then open `/internal/ui/` to see your servers.",
          "Point your app at `http://localhost:40114/olla/proxy/v1`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**Olla is light because it only forwards requests; the models run on your backend machines.**"
        ],
        columns: [
          "Item",
          "Requirement"
        ],
        rows: [
          {
            Item: "Processor",
            Requirement: "2 to 4 cores minimum"
          },
          {
            Item: "Memory",
            Requirement: "512 MB RAM minimum"
          },
          {
            Item: "Systems",
            Requirement: "Linux, macOS 13+, Windows"
          },
          {
            Item: "Chips",
            Requirement: "AMD64 and ARM64, incl. Raspberry Pi 4+"
          }
        ],
        note: "Figures from the [installation guide](https://thushan.github.io/olla/getting-started/installation/) and [README](https://github.com/thushan/olla/blob/main/readme.md). The README also states that Olla runs in less than 50 MB of RAM."
      },
      localModels: {
        id: "local-models",
        title: "Which Local Model Servers Olla Supports",
        content: [
          "**Olla runs no model itself: it forwards to servers you run.** The README names Ollama, LM Studio, vLLM, vLLM-MLX, llama.cpp, SGLang, LMDeploy, Lemonade SDK, oMLX, Rapid-MLX, Docker Model Runner, Text Embeddings Inference and generic OpenAI-compatible servers."
        ],
        items: [
          "Each server is listed with a type, so Olla knows how to check its health and read its model list.",
          "Models are merged into one catalogue for each provider type; `/olla/proxy/v1/models` lists them.",
          "The default routing strategy is strict: it aims to send a request only to backends that have the requested model."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**From the README, the release notes and the configuration files.**"
        ],
        items: [
          "**Load balancing.** Least connections by default; round-robin and priority are the other settings.",
          "**Failover and health.** Health checks, circuit breakers and retry to another backend when a connection fails.",
          "**API paths.** OpenAI-style routes and an Anthropic Messages route that passes through or translates.",
          "**Backend keys.** Olla can send an API key, bearer token or basic login to a server that requires one.",
          "**Dashboard.** A read-only view at `/internal/ui/`, limited to local addresses in the default configuration."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        content: [
          "**Typical setups from the README:**"
        ],
        items: [
          "Home lab: point an OpenAI-style client at `/olla/proxy/v1/chat/completions` and let Olla choose among your Ollama machines.",
          "Claude Code or OpenCode with local models: use the Anthropic route at `/olla/anthropic`.",
          "Open WebUI for a household or team: the repository ships a Docker Compose example in `examples/ollama-openwebui`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**Points from the documentation and the issue tracker:**"
        ],
        items: [
          "Installing with `go install` and expecting the dashboard: that build answers 503 at `/internal/ui/`, as the [installation guide](https://thushan.github.io/olla/getting-started/installation/) says.",
          "Using `localhost` for a backend inside Docker, where it means the container itself; the image’s configuration uses `host.docker.internal`.",
          "Keeping the 30-second wait for the first response header when a backend loads models on demand; raise `response_header_timeout`.",
          "Expecting chats to stay on one server: sticky sessions are off until you enable them.",
          "User report: [issue 220](https://github.com/thushan/olla/issues/220), filed against version 0.0.28 and still open, describes requests sometimes reaching a backend without the requested model."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Exposure and Data Flow",
        content: [
          "**Prompts pass through Olla to the backend it picks, so where they end up depends on the servers you list.** With only your own machines listed, the model traffic goes to them; a LiteLLM or other remote endpoint sends it outside.",
          "Outside Docker, the [default configuration](https://github.com/thushan/olla/blob/main/config/config.yaml) binds to localhost, limits requests to 1000 a minute overall and 100 per address, and leaves CORS off. The [dashboard page](https://thushan.github.io/olla/configuration/dashboard/) and the configuration describe its access rules; a reverse proxy on the same host defeats the local-only check."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Olla vs LiteLLM, ClawRouter and Plano",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[LiteLLM](/power-local-llm/litellm-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Gateway for 100+ cloud and local APIs"
          },
          {
            App: "[ClawRouter](/power-local-llm/clawrouter-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Picks a model per request by cost"
          },
          {
            App: "[Plano](/power-local-llm/plano-review)",
            Platforms: "Linux",
            "Price / license": "Freemium / Apache 2.0",
            "Key difference": "Envoy-based proxy for agent apps"
          }
        ],
        note: "Last updates: LiteLLM 1 January 2027, ClawRouter 1 January 2027, Plano 13 December 2026. Check each project’s current release before choosing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Olla the same as Ollama?",
            a: "No. Ollama runs models on a machine; Olla is a separate proxy that can send requests to one or several Ollama servers and other backends."
          },
          {
            q: "Does Olla run models itself?",
            a: "No. It forwards requests to the model servers you configure."
          },
          {
            q: "Can Claude-style clients use it?",
            a: "The README shows an Anthropic Messages route at /olla/anthropic/, passed through for backends with native support and translated for others."
          },
          {
            q: "Does the max context length show for every backend?",
            a: "Not according to [issue 288](https://github.com/thushan/olla/issues/288), which reports that llama.cpp endpoints leave it empty in version 0.2.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Olla fits people who already run several model servers and want one address with health checks and failover. Put access control in front of it: it has no client login of its own, and the Docker image needs a deliberate port binding. The version number is still below 1.0."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Product page](https://tensorfoundry.io/products/olla) and [privacy policy](https://tensorfoundry.io/legal/privacy) for maker and description, read 1 January 2027.",
          "[README](https://github.com/thushan/olla/blob/main/readme.md) for backends, routes, platforms and installation.",
          "[Release v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0), published 24 November 2026.",
          "[Installation guide](https://thushan.github.io/olla/getting-started/installation/), [quick start](https://thushan.github.io/olla/getting-started/quickstart/) and [dashboard page](https://thushan.github.io/olla/configuration/dashboard/).",
          "[Security guide](https://thushan.github.io/olla/configuration/practices/security/), [default configuration](https://github.com/thushan/olla/blob/main/config/config.yaml) and [container script](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).",
          "[Docker port publishing](https://docs.docker.com/engine/network/port-publishing/), default host addresses.",
          "Issues [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220) and [288](https://github.com/thushan/olla/issues/288), open reports."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LiteLLM Review](/power-local-llm/litellm-review) — one gateway for many model APIs.",
          "[ClawRouter Review](/power-local-llm/clawrouter-review) — cost-based routing for agents.",
          "[Plano Review](/power-local-llm/plano-review) — an Envoy-based proxy for agent apps.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Olla Review: One Address for Several LLM Servers",
      description: "Olla review: a free, Apache 2.0 proxy that puts one address in front of several LLM servers and fails over between them. Setup and security guide.",
      url: "https://www.promptquorum.com/power-local-llm/olla-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Expert",
      audience: {
        "@type": "Audience",
        audienceType: "Operators of self-hosted model servers"
      },
      about: [
        {
          "@type": "Thing",
          name: "Olla"
        },
        {
          "@type": "Thing",
          name: "LLM proxy"
        },
        {
          "@type": "Thing",
          name: "Load balancing"
        },
        {
          "@type": "Thing",
          name: "Apache License 2.0"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/olla-review"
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
          name: "Olla Review",
          item: "https://www.promptquorum.com/power-local-llm/olla-review"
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
    title: "Olla Rezension: Eine Adresse für mehrere LLM-Server",
    seoTitle: "Olla Rezension: Eine Adresse für mehrere LLM-Server",
    intro: "Olla (nicht Ollama) ist ein quelloffener Proxy und Lastverteiler von TensorFoundry, der vor selbst betriebenen Modellservern sitzt und jede Anfrage an einen davon weiterleitet. Die Stärke: mehrere Rechner unter einer Adresse, mit Zustandsprüfung und erneutem Versuch. Diese Rezension stützt sich auf Produktseite, README, Dokumentation, Konfigurationsdateien und Issue-Tracker, gelesen am 1. Januar 2027.",
    metaDescription: "Olla Rezension: kostenloser Apache-2.0-Proxy, der mehrere LLM-Server unter einer Adresse bündelt und bei Ausfall umschaltet. Einrichtung und Sicherheit.",
    twitterDescription: "Olla ist ein kostenloser Apache-2.0-Proxy: eine Adresse vor Ollama, vLLM und anderen Modellservern, mit Ausfallsicherung. Einrichtung, Hardware, Grenzen.",
    audience: "Alle, die mehrere lokale Modellserver betreiben, eine gemeinsame Adresse mit Ausfallsicherung wollen und wissen möchten, was abzusichern ist.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "olla test",
    targetKeywords: [
      "olla test",
      "olla proxy",
      "olla load balancer",
      "olla llm",
      "olla ollama lastverteilung",
      "olla vs litellm",
      "lokaler llm proxy"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux",
      "Raspberry Pi"
    ],
    leadAnswerBlock: "**Olla ist ein kostenloser Proxy unter Apache-2.0-Lizenz, der mehrere Modellserver unter einer Adresse bündelt und zwischen ihnen umschaltet.** **Laut Sicherheitsleitfaden gibt es weder eingebaute Anmeldung noch TLS; legen Sie vor dem Start fest, wer Port 40114 erreichen darf.**",
    quickAnswerTop: {
      de: {
        question: "Was macht Olla mit mehreren Ollama-Rechnern?",
        answer: "Es verteilt die Anfragen auf sie. Sie tragen jeden Server in eine Konfigurationsdatei ein; Olla prüft deren Zustand, wählt ein Backend (standardmäßig das mit den wenigsten Verbindungen) und versucht bei Verbindungsfehlern ein anderes, laut [README](https://github.com/thushan/olla/blob/main/readme.md) und [Standardkonfiguration](https://github.com/thushan/olla/blob/main/config/config.yaml).",
        bullets: [
          "Es arbeitet auch mit anderen Backends, darunter LM Studio, vLLM, llama.cpp und SGLang.",
          "Sticky Sessions für mehrteilige Chats sind ausgeschaltet, bis Sie sie aktivieren.",
          "Cloud-APIs werden über LiteLLM erreicht, das die README als Brücke empfiehlt."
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
        label: "Vor der Installation von Olla",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Olla?",
        anchor: "what-is-olla"
      },
      {
        label: "Erste Schritte und Downloads",
        anchor: "get-it"
      },
      {
        label: "Olla einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützte lokale Modellserver",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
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
        label: "Erreichbarkeit und Datenfluss",
        anchor: "privacy"
      },
      {
        label: "Olla im Vergleich mit LiteLLM, ClawRouter und Plano",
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
            text: "Olla ist ein quelloffener Proxy, der Anfragen Ihrer Apps annimmt und jede an einen der eingetragenen Modellserver weiterleitet."
          },
          {
            type: "plain-terms",
            text: "Ihre Apps sprechen mit einer Adresse, und antwortet ein Rechner nicht mehr, kann Olla die Anfrage an einen anderen senden, der das Modell bereitstellt."
          }
        ],
        items: [
          "Release: Version 0.2.0, veröffentlicht am 24. November 2026 auf [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0).",
          "Backends: Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM und andere OpenAI-kompatible Server.",
          "Zugriff: keine eingebaute Client-Anmeldung und kein TLS; die Doku empfiehlt einen Reverse Proxy.",
          "Kosten und Lizenz: kostenlos unter Apache 2.0; Hardware oder Modellanbieter stellen Sie selbst.",
          "Anbieter: TensorFoundry Pty Ltd in Melbourne, Australien, laut [Datenschutzerklärung](https://tensorfoundry.io/legal/privacy)."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Olla nicht selbst praktisch ausprobiert; diese Rezension beruht auf den Projektdokumenten und dem Issue-Tracker."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Olla",
        content: "**Olla selbst fragt Aufrufer nicht, wer sie sind; das muss das Netz drumherum erledigen.**",
        items: [
          "Keine Anmeldung: Der [Sicherheitsleitfaden](https://thushan.github.io/olla/configuration/practices/security/) nennt keine eingebaute Authentifizierung und sagt, Olla übernimmt kein TLS; setzen Sie einen Reverse Proxy oder eine Firewall davor.",
          "Docker: Die Konfiguration im Image [lauscht auf allen Schnittstellen](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh), und [Docker gibt Ports standardmäßig auf allen Host-Adressen frei](https://docs.docker.com/engine/network/port-publishing/). Nutzen Sie `-p 127.0.0.1:40114:40114`, wenn nur dieser Rechner zugreifen soll.",
          "Offene Meldung: Laut [Issue 214](https://github.com/thushan/olla/issues/214) fallen Status-, Health- und Metrik-Routen nicht unter die Zugriffsregel des Dashboards.",
          "Wiederholungen: Laut [Hinweisen zu v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) kann eine Anfrage auf einem zweiten Backend laufen, wenn das erste vor der Antwort abbricht; `proxy.retry.non_idempotent: false` schaltet das ab.",
          "Alternativen: [LiteLLM](/de/power-local-llm/litellm-review) für viele Cloud-APIs hinter einem Gateway, [ClawRouter](/de/power-local-llm/clawrouter-review) für kostenbasierte Modellwahl, [Plano](/de/power-local-llm/plano-review) für Agenten-Anwendungen."
        ]
      },
      overview: {
        id: "what-is-olla",
        title: "Was ist Olla?",
        content: [
          "**Olla ist in Go geschrieben und läuft als ein Programm mit einer Konfigurationsdatei.** Es bietet zwei Proxy-Engines: Sherpa, als die einfachere beschrieben, und Olla mit Circuit Breakern und Verbindungspool.",
          "Es soll neben API-Gateways wie LiteLLM arbeiten, nicht sie ersetzen. Der Code liegt auf [github.com/thushan/olla](https://github.com/thushan/olla), die Dokumentation auf [thushan.github.io/olla](https://thushan.github.io/olla/), die Produktseite auf [tensorfoundry.io](https://tensorfoundry.io/products/olla)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Erste Schritte und Downloads",
        content: [
          "**Olla wird per Skript installiert, als Docker-Image betrieben oder aus einem Release-Archiv entpackt.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Installationsskript",
            "So erhalten Sie es": "[Befehl in der README](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            Option: "Docker",
            "So erhalten Sie es": "`ghcr.io/thushan/olla`, [Startbefehl](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            Option: "Archive",
            "So erhalten Sie es": "[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)"
          },
          {
            Option: "Go-Toolchain",
            "So erhalten Sie es": "`go install`, ohne Dashboard-Oberfläche"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)"
          },
          {
            Option: "Datenschutz",
            "So erhalten Sie es": "[gilt für die Website](https://tensorfoundry.io/legal/privacy)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0"
          }
        ],
        note: "Laut Hinweisen zu v0.2.0 brauchen die macOS-Binärdateien macOS 13 oder neuer."
      },
      setup: {
        id: "setup",
        title: "Olla einrichten",
        content: [
          "**Die Reihenfolge folgt der [Installationsanleitung](https://thushan.github.io/olla/getting-started/installation/) und dem [Schnellstart](https://thushan.github.io/olla/getting-started/quickstart/).**"
        ],
        numberedItems: [
          "Installieren Sie Olla per Skript, Docker-Image oder Release-Archiv.",
          "Legen Sie `config/config.local.yaml` nur mit den Einstellungen an, die Sie ändern wollen.",
          "Tragen Sie jeden Modellserver unter `discovery.static.endpoints` mit Adresse, Name, Typ und Priorität ein.",
          "Prüfen Sie die Dateien mit `olla --validate-config`, ohne den Server zu starten.",
          "Starten Sie Olla. Bei Docker geben Sie den Port als `127.0.0.1:40114:40114` frei, sofern keine anderen Rechner zugreifen müssen.",
          "Prüfen Sie `http://localhost:40114/internal/health` und öffnen Sie `/internal/ui/`, um Ihre Server zu sehen.",
          "Richten Sie Ihre App auf `http://localhost:40114/olla/proxy/v1`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Olla ist schlank, weil es nur weiterleitet; die Modelle laufen auf Ihren Backend-Rechnern.**"
        ],
        columns: [
          "Punkt",
          "Anforderung"
        ],
        rows: [
          {
            Punkt: "Prozessor",
            Anforderung: "mindestens 2 bis 4 Kerne"
          },
          {
            Punkt: "Arbeitsspeicher",
            Anforderung: "mindestens 512 MB RAM"
          },
          {
            Punkt: "Systeme",
            Anforderung: "Linux, macOS ab 13, Windows"
          },
          {
            Punkt: "Chips",
            Anforderung: "AMD64 und ARM64, auch Raspberry Pi 4+"
          }
        ],
        note: "Angaben aus [Installationsanleitung](https://thushan.github.io/olla/getting-started/installation/) und [README](https://github.com/thushan/olla/blob/main/readme.md). Die README nennt außerdem weniger als 50 MB RAM im Betrieb."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützte lokale Modellserver",
        content: [
          "**Olla führt selbst kein Modell aus, sondern leitet an Ihre Server weiter.** Die README nennt Ollama, LM Studio, vLLM, vLLM-MLX, llama.cpp, SGLang, LMDeploy, Lemonade SDK, oMLX, Rapid-MLX, Docker Model Runner, Text Embeddings Inference und allgemein OpenAI-kompatible Server."
        ],
        items: [
          "Jeder Server wird mit einem Typ eingetragen, damit Olla Zustand und Modellliste richtig abfragt.",
          "Modelle werden je Anbietertyp zu einem Katalog zusammengeführt; `/olla/proxy/v1/models` listet sie.",
          "Die Standard-Routingstrategie ist strikt: Anfragen sollen nur an Backends mit dem gewünschten Modell gehen."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Aus README, Release-Hinweisen und Konfigurationsdateien.**"
        ],
        items: [
          "**Lastverteilung.** Standardmäßig wenigste Verbindungen; außerdem Round-Robin und Priorität.",
          "**Ausfallsicherung.** Zustandsprüfungen, Circuit Breaker und erneuter Versuch auf einem anderen Backend bei Verbindungsfehlern.",
          "**API-Pfade.** OpenAI-artige Routen und eine Anthropic-Messages-Route mit Durchleitung oder Übersetzung.",
          "**Backend-Schlüssel.** Olla kann API-Schlüssel, Bearer-Token oder Basic-Login an Server senden, die das verlangen.",
          "**Dashboard.** Nur-Lese-Ansicht unter `/internal/ui/`, in der Standardkonfiguration auf lokale Adressen beschränkt."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        content: [
          "**Typische Aufbauten aus der README:**"
        ],
        items: [
          "Heimlabor: Einen OpenAI-artigen Client auf `/olla/proxy/v1/chat/completions` richten und Olla unter Ihren Ollama-Rechnern wählen lassen.",
          "Claude Code oder OpenCode mit lokalen Modellen: die Anthropic-Route unter `/olla/anthropic` nutzen.",
          "Open WebUI für Haushalt oder Team: Das Repository liefert ein Docker-Compose-Beispiel in `examples/ollama-openwebui`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Punkte aus Dokumentation und Issue-Tracker:**"
        ],
        items: [
          "Per `go install` installieren und das Dashboard erwarten: Laut [Installationsanleitung](https://thushan.github.io/olla/getting-started/installation/) antwortet dieser Build unter `/internal/ui/` mit 503.",
          "In Docker `localhost` als Backend eintragen, das dort den Container selbst meint; die Image-Konfiguration nutzt `host.docker.internal`.",
          "Die 30 Sekunden Wartezeit auf den ersten Antwort-Header belassen, obwohl ein Backend Modelle erst bei Bedarf lädt; erhöhen Sie `response_header_timeout`.",
          "Erwarten, dass Chats auf einem Server bleiben: Sticky Sessions sind aus, bis Sie sie aktivieren.",
          "Nutzermeldung: [Issue 220](https://github.com/thushan/olla/issues/220), zu Version 0.0.28 eingereicht und noch offen, beschreibt Anfragen, die manchmal ein Backend ohne das gewünschte Modell erreichen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Erreichbarkeit und Datenfluss",
        content: [
          "**Prompts laufen durch Olla zum gewählten Backend; wo sie landen, hängt also von den eingetragenen Servern ab.** Sind nur eigene Rechner eingetragen, geht der Modellverkehr dorthin; ein LiteLLM- oder anderer entfernter Endpunkt sendet ihn nach außen.",
          "Außerhalb von Docker bindet die [Standardkonfiguration](https://github.com/thushan/olla/blob/main/config/config.yaml) an localhost, begrenzt auf 1000 Anfragen pro Minute insgesamt und 100 je Adresse und lässt CORS aus. Die [Dashboard-Seite](https://thushan.github.io/olla/configuration/dashboard/) und die Konfiguration beschreiben die Zugriffsregeln; ein Reverse Proxy auf demselben Host hebelt die Nur-lokal-Prüfung aus."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Olla im Vergleich mit LiteLLM, ClawRouter und Plano",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        rows: [
          {
            App: "[LiteLLM](/de/power-local-llm/litellm-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            Unterschied: "Gateway für 100+ Cloud- und lokale APIs"
          },
          {
            App: "[ClawRouter](/de/power-local-llm/clawrouter-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            Unterschied: "Wählt je Anfrage ein Modell nach Kosten"
          },
          {
            App: "[Plano](/de/power-local-llm/plano-review)",
            Plattformen: "Linux",
            "Preis / Lizenz": "Freemium / Apache 2.0",
            Unterschied: "Envoy-basierter Proxy für Agenten-Apps"
          }
        ],
        note: "Letzte Updates: LiteLLM 1. Januar 2027, ClawRouter 1. Januar 2027, Plano 13. Dezember 2026. Prüfen Sie vor der Wahl den aktuellen Stand jedes Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Olla dasselbe wie Ollama?",
            a: "Nein. Ollama führt Modelle auf einem Rechner aus; Olla ist ein eigener Proxy, der Anfragen an einen oder mehrere Ollama-Server und andere Backends senden kann."
          },
          {
            q: "Führt Olla selbst Modelle aus?",
            a: "Nein. Es leitet Anfragen an die eingerichteten Modellserver weiter."
          },
          {
            q: "Können Claude-artige Clients es nutzen?",
            a: "Die README zeigt eine Anthropic-Messages-Route unter /olla/anthropic/, durchgereicht bei Backends mit nativer Unterstützung und sonst übersetzt."
          },
          {
            q: "Wird die maximale Kontextlänge bei jedem Backend angezeigt?",
            a: "Laut [Issue 288](https://github.com/thushan/olla/issues/288) nicht: llama.cpp-Endpunkte lassen sie in Version 0.2.0 leer."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Olla passt für alle, die bereits mehrere Modellserver betreiben und eine Adresse mit Zustandsprüfung und Ausfallsicherung wollen. Setzen Sie eine Zugriffskontrolle davor: Es hat keine eigene Client-Anmeldung, und beim Docker-Image muss die Portfreigabe bewusst gewählt werden. Die Versionsnummer liegt noch unter 1.0."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Produktseite](https://tensorfoundry.io/products/olla) und [Datenschutzerklärung](https://tensorfoundry.io/legal/privacy) zu Anbieter und Beschreibung, gelesen am 1. Januar 2027.",
          "[README](https://github.com/thushan/olla/blob/main/readme.md) zu Backends, Routen, Plattformen und Installation.",
          "[Release v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0), veröffentlicht am 24. November 2026.",
          "[Installationsanleitung](https://thushan.github.io/olla/getting-started/installation/), [Schnellstart](https://thushan.github.io/olla/getting-started/quickstart/) und [Dashboard-Seite](https://thushan.github.io/olla/configuration/dashboard/).",
          "[Sicherheitsleitfaden](https://thushan.github.io/olla/configuration/practices/security/), [Standardkonfiguration](https://github.com/thushan/olla/blob/main/config/config.yaml) und [Container-Skript](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).",
          "[Docker-Portfreigabe](https://docs.docker.com/engine/network/port-publishing/), Standard-Host-Adressen.",
          "Issues [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220) und [288](https://github.com/thushan/olla/issues/288), offene Meldungen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[LiteLLM Rezension](/de/power-local-llm/litellm-review) — ein Gateway für viele Modell-APIs.",
          "[ClawRouter Rezension](/de/power-local-llm/clawrouter-review) — kostenbasiertes Routing für Agenten.",
          "[Plano Rezension](/de/power-local-llm/plano-review) — ein Envoy-basierter Proxy für Agenten-Apps.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — alle Werkzeuge für lokale KI."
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
    title: "Reseña de Olla: una dirección para tus servidores LLM",
    seoTitle: "Reseña de Olla: una dirección para tus servidores LLM",
    intro: "Olla (no Ollama) es un proxy y balanceador de carga de código abierto de TensorFoundry que se sitúa delante de servidores de modelos propios y envía cada petición a uno de ellos. Su punto fuerte: varias máquinas tras una sola dirección, con comprobaciones de estado y reintento. Esta reseña se basa en la página del producto, el README, la documentación, los archivos de configuración y el registro de incidencias, leídos el 1 de enero de 2027.",
    metaDescription: "Reseña de Olla: proxy gratuito Apache 2.0 que pone una sola dirección delante de varios servidores LLM y conmuta entre ellos. Instalación y seguridad.",
    twitterDescription: "Olla es un proxy gratuito Apache 2.0: una dirección delante de Ollama, vLLM y otros servidores de modelos, con conmutación. Instalación, hardware y límites.",
    audience: "Quienes ejecutan más de un servidor de modelos locales, quieren una sola dirección con conmutación ante fallos y saber qué proteger.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "olla análisis",
    targetKeywords: [
      "olla análisis",
      "olla proxy",
      "olla balanceador de carga",
      "olla llm",
      "olla ollama balanceo",
      "olla vs litellm",
      "proxy llm local"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux",
      "Raspberry Pi"
    ],
    leadAnswerBlock: "**Olla es un proxy gratuito con licencia Apache 2.0 que pone una sola dirección delante de varios servidores de modelos y conmuta entre ellos.** **Su guía de seguridad indica que no incluye autenticación ni TLS, así que decide quién puede llegar al puerto 40114 antes de arrancarlo.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué hace Olla con varios equipos con Ollama?",
        answer: "Reparte las peticiones entre ellos. Anotas cada servidor en un archivo de configuración; Olla comprueba su estado, elige un backend (por defecto el de menos conexiones) y prueba otro si falla una conexión, según el [README](https://github.com/thushan/olla/blob/main/readme.md) y la [configuración predeterminada](https://github.com/thushan/olla/blob/main/config/config.yaml).",
        bullets: [
          "También funciona con otros backends, como LM Studio, vLLM, llama.cpp y SGLang.",
          "Las sesiones persistentes para chats de varios turnos están apagadas hasta que las actives.",
          "A las API en la nube se llega mediante LiteLLM, que el README recomienda como puente."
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
        label: "Antes de instalar Olla",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Olla?",
        anchor: "what-is-olla"
      },
      {
        label: "Primeros pasos y descargas",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Olla",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Servidores de modelos locales compatibles",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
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
        label: "Exposición y flujo de datos",
        anchor: "privacy"
      },
      {
        label: "Olla frente a LiteLLM, ClawRouter y Plano",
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
        title: "Resumen",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Olla es un proxy de código abierto que recibe las peticiones de tus apps y envía cada una a uno de los servidores de modelos que anotaste."
          },
          {
            type: "plain-terms",
            text: "Tus apps hablan con una sola dirección y, si un equipo deja de responder, Olla puede mandar la petición a otro que sirva el modelo."
          }
        ],
        items: [
          "Versión: 0.2.0, publicada el 24 de noviembre de 2026 en [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0).",
          "Backends: Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM y otros servidores compatibles con OpenAI.",
          "Acceso: sin autenticación de clientes ni TLS incorporados; la documentación aconseja un proxy inverso.",
          "Coste y licencia: gratis bajo Apache 2.0; el hardware o el proveedor de modelos los pones tú.",
          "Empresa: TensorFoundry Pty Ltd, en Melbourne, Australia, según su [política de privacidad](https://tensorfoundry.io/legal/privacy)."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Olla en la práctica; esta reseña se apoya en los documentos del proyecto y su registro de incidencias."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Olla",
        content: "**Olla no pregunta quién llama: de eso tiene que encargarse la red que lo rodea.**",
        items: [
          "Sin inicio de sesión: la [guía de seguridad](https://thushan.github.io/olla/configuration/practices/security/) no incluye autenticación y dice que Olla no gestiona TLS; pon delante un proxy inverso o un cortafuegos.",
          "Docker: la configuración de la imagen [escucha en todas las interfaces](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh) y [Docker publica los puertos en todas las direcciones del equipo](https://docs.docker.com/engine/network/port-publishing/) por defecto. Usa `-p 127.0.0.1:40114:40114` si solo debe acceder este equipo.",
          "Incidencia abierta: la [incidencia 214](https://github.com/thushan/olla/issues/214) dice que las rutas de estado, salud y métricas no están cubiertas por la política de acceso del panel.",
          "Reintentos: las [notas de v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) indican que una petición puede ejecutarse en un segundo backend si el primero se cierra antes de responder; `proxy.retry.non_idempotent: false` lo desactiva.",
          "Alternativas: [LiteLLM](/es/power-local-llm/litellm-review) para muchas API en la nube tras una pasarela, [ClawRouter](/es/power-local-llm/clawrouter-review) para elegir modelo por coste, [Plano](/es/power-local-llm/plano-review) para aplicaciones con agentes."
        ]
      },
      overview: {
        id: "what-is-olla",
        title: "¿Qué es Olla?",
        content: [
          "**Olla está escrito en Go y se ejecuta como un solo programa con un archivo de configuración.** Ofrece dos motores de proxy: Sherpa, descrito como el más sencillo, y Olla, que añade cortacircuitos y agrupación de conexiones.",
          "Está pensado para funcionar junto a pasarelas como LiteLLM, no para sustituirlas. El código está en [github.com/thushan/olla](https://github.com/thushan/olla), la documentación en [thushan.github.io/olla](https://thushan.github.io/olla/) y la página del producto en [tensorfoundry.io](https://tensorfoundry.io/products/olla)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Primeros pasos y descargas",
        content: [
          "**Olla se instala con un script, se ejecuta como imagen Docker o se descomprime de un archivo de versión.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Script de instalación",
            "Cómo obtenerlo": "[Comando en el README](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "`ghcr.io/thushan/olla`, [comando](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "Opción": "Archivos",
            "Cómo obtenerlo": "[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)"
          },
          {
            "Opción": "Herramientas de Go",
            "Cómo obtenerlo": "`go install`, sin la interfaz del panel"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[cubre el sitio web](https://tensorfoundry.io/legal/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0"
          }
        ],
        note: "Según las notas de v0.2.0, los binarios de macOS requieren macOS 13 o posterior."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Olla",
        content: [
          "**El orden sigue la [guía de instalación](https://thushan.github.io/olla/getting-started/installation/) y el [inicio rápido](https://thushan.github.io/olla/getting-started/quickstart/).**"
        ],
        numberedItems: [
          "Instala Olla con el script, la imagen Docker o un archivo de versión.",
          "Crea `config/config.local.yaml` solo con los ajustes que quieras cambiar.",
          "Anota cada servidor de modelos en `discovery.static.endpoints` con dirección, nombre, tipo y prioridad.",
          "Ejecuta `olla --validate-config` para revisar los archivos sin arrancar el servidor.",
          "Arranca Olla. Con Docker, publica el puerto como `127.0.0.1:40114:40114` salvo que otros equipos lo necesiten.",
          "Comprueba `http://localhost:40114/internal/health` y abre `/internal/ui/` para ver tus servidores.",
          "Apunta tu app a `http://localhost:40114/olla/proxy/v1`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Olla es ligero porque solo reenvía; los modelos se ejecutan en tus equipos backend.**"
        ],
        columns: [
          "Elemento",
          "Requisito"
        ],
        rows: [
          {
            Elemento: "Procesador",
            Requisito: "Mínimo de 2 a 4 núcleos"
          },
          {
            Elemento: "Memoria",
            Requisito: "Mínimo 512 MB de RAM"
          },
          {
            Elemento: "Sistemas",
            Requisito: "Linux, macOS 13+, Windows"
          },
          {
            Elemento: "Chips",
            Requisito: "AMD64 y ARM64, incluida Raspberry Pi 4+"
          }
        ],
        note: "Cifras de la [guía de instalación](https://thushan.github.io/olla/getting-started/installation/) y el [README](https://github.com/thushan/olla/blob/main/readme.md). El README afirma además que funciona con menos de 50 MB de RAM."
      },
      localModels: {
        id: "local-models",
        title: "Servidores de modelos locales compatibles",
        content: [
          "**Olla no ejecuta modelos: reenvía a los servidores que tú operas.** El README nombra Ollama, LM Studio, vLLM, vLLM-MLX, llama.cpp, SGLang, LMDeploy, Lemonade SDK, oMLX, Rapid-MLX, Docker Model Runner, Text Embeddings Inference y servidores genéricos compatibles con OpenAI."
        ],
        items: [
          "Cada servidor se anota con un tipo para que Olla sepa comprobar su estado y leer su lista de modelos.",
          "Los modelos se reúnen en un catálogo por tipo de proveedor; `/olla/proxy/v1/models` los muestra.",
          "La estrategia de enrutado predeterminada es estricta: busca enviar la petición solo a backends que tengan el modelo pedido."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Según el README, las notas de versión y los archivos de configuración.**"
        ],
        items: [
          "**Balanceo de carga.** Menos conexiones por defecto; también turnos rotatorios y prioridad.",
          "**Conmutación y salud.** Comprobaciones de estado, cortacircuitos y reintento en otro backend si falla la conexión.",
          "**Rutas de API.** Rutas tipo OpenAI y una ruta Anthropic Messages que reenvía o traduce.",
          "**Claves de backend.** Olla puede enviar clave de API, token o acceso básico a servidores que lo exijan.",
          "**Panel.** Vista de solo lectura en `/internal/ui/`, limitada a direcciones locales por defecto."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        content: [
          "**Montajes típicos del README:**"
        ],
        items: [
          "Laboratorio en casa: apunta un cliente tipo OpenAI a `/olla/proxy/v1/chat/completions` y deja que Olla elija entre tus equipos con Ollama.",
          "Claude Code u OpenCode con modelos locales: usa la ruta Anthropic en `/olla/anthropic`.",
          "Open WebUI para casa o equipo: el repositorio incluye un ejemplo con Docker Compose en `examples/ollama-openwebui`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**Puntos de la documentación y el registro de incidencias:**"
        ],
        items: [
          "Instalar con `go install` y esperar el panel: esa compilación responde 503 en `/internal/ui/`, según la [guía de instalación](https://thushan.github.io/olla/getting-started/installation/).",
          "Poner `localhost` como backend dentro de Docker, donde significa el propio contenedor; la configuración de la imagen usa `host.docker.internal`.",
          "Dejar la espera de 30 segundos por la primera cabecera cuando un backend carga modelos bajo demanda; sube `response_header_timeout`.",
          "Esperar que un chat siga en el mismo servidor: las sesiones persistentes están apagadas por defecto.",
          "Aviso de usuario: la [incidencia 220](https://github.com/thushan/olla/issues/220), abierta contra la versión 0.0.28 y sin cerrar, describe peticiones que a veces llegan a un backend sin el modelo pedido."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Exposición y flujo de datos",
        content: [
          "**Las consultas pasan por Olla hasta el backend elegido, así que su destino depende de los servidores que anotes.** Con solo tus equipos, el tráfico va a ellos; un punto LiteLLM u otro remoto lo envía fuera.",
          "Fuera de Docker, la [configuración predeterminada](https://github.com/thushan/olla/blob/main/config/config.yaml) escucha en localhost, limita a 1000 peticiones por minuto en total y 100 por dirección, y deja CORS apagado. La [página del panel](https://thushan.github.io/olla/configuration/dashboard/) y la configuración describen sus reglas de acceso; un proxy inverso en el mismo equipo anula la comprobación local."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Olla frente a LiteLLM, ClawRouter y Plano",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia"
        ],
        rows: [
          {
            App: "[LiteLLM](/es/power-local-llm/litellm-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            Diferencia: "Pasarela para más de 100 API en la nube y locales"
          },
          {
            App: "[ClawRouter](/es/power-local-llm/clawrouter-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            Diferencia: "Elige modelo por petición según el coste"
          },
          {
            App: "[Plano](/es/power-local-llm/plano-review)",
            Plataformas: "Linux",
            "Precio / licencia": "Freemium / Apache 2.0",
            Diferencia: "Proxy basado en Envoy para apps con agentes"
          }
        ],
        note: "Últimas actualizaciones: LiteLLM 1 de enero de 2027, ClawRouter 1 de enero de 2027, Plano 13 de diciembre de 2026. Revisa la versión actual de cada proyecto antes de elegir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Olla es lo mismo que Ollama?",
            a: "No. Ollama ejecuta modelos en un equipo; Olla es un proxy aparte que puede enviar peticiones a uno o varios servidores Ollama y a otros backends."
          },
          {
            q: "¿Olla ejecuta modelos?",
            a: "No. Reenvía las peticiones a los servidores de modelos que configures."
          },
          {
            q: "¿Pueden usarlo clientes tipo Claude?",
            a: "El README muestra una ruta Anthropic Messages en /olla/anthropic/, reenviada a backends con soporte nativo y traducida para el resto."
          },
          {
            q: "¿Se muestra la longitud máxima de contexto en todos los backends?",
            a: "No según la [incidencia 288](https://github.com/thushan/olla/issues/288), que indica que los puntos llama.cpp la dejan vacía en la versión 0.2.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Olla encaja con quien ya opera varios servidores de modelos y quiere una sola dirección con comprobaciones de estado y conmutación. Pon un control de acceso delante: no tiene inicio de sesión propio y la imagen Docker exige elegir bien el puerto publicado. El número de versión sigue por debajo de 1.0."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página del producto](https://tensorfoundry.io/products/olla) y [política de privacidad](https://tensorfoundry.io/legal/privacy) sobre la empresa y la descripción, leídas el 1 de enero de 2027.",
          "[README](https://github.com/thushan/olla/blob/main/readme.md) sobre backends, rutas, plataformas e instalación.",
          "[Versión v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0), publicada el 24 de noviembre de 2026.",
          "[Guía de instalación](https://thushan.github.io/olla/getting-started/installation/), [inicio rápido](https://thushan.github.io/olla/getting-started/quickstart/) y [página del panel](https://thushan.github.io/olla/configuration/dashboard/).",
          "[Guía de seguridad](https://thushan.github.io/olla/configuration/practices/security/), [configuración predeterminada](https://github.com/thushan/olla/blob/main/config/config.yaml) y [script del contenedor](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).",
          "[Publicación de puertos de Docker](https://docs.docker.com/engine/network/port-publishing/), direcciones predeterminadas.",
          "Incidencias [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220) y [288](https://github.com/thushan/olla/issues/288), avisos abiertos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de LiteLLM](/es/power-local-llm/litellm-review) — una pasarela para muchas API de modelos.",
          "[Análisis de ClawRouter](/es/power-local-llm/clawrouter-review) — enrutado por coste para agentes.",
          "[Análisis de Plano](/es/power-local-llm/plano-review) — proxy basado en Envoy para agentes.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Avis Olla : une adresse pour plusieurs serveurs LLM",
    seoTitle: "Avis Olla : une adresse pour plusieurs serveurs LLM",
    intro: "Olla (pas Ollama) est un proxy et répartiteur de charge open source de TensorFoundry, placé devant des serveurs de modèles auto-hébergés et qui envoie chaque requête à l’un d’eux. Son point fort : plusieurs machines à une seule adresse, avec contrôles de santé et nouvelle tentative. Cet avis s’appuie sur la page produit, le README, la documentation, les fichiers de configuration et le suivi des tickets, lus le 1er janvier 2027.",
    metaDescription: "Avis sur Olla : proxy gratuit sous Apache 2.0 qui réunit plusieurs serveurs LLM à une seule adresse et bascule de l’un à l’autre. Installation et sécurité.",
    twitterDescription: "Olla est un proxy gratuit Apache 2.0 : une seule adresse devant Ollama, vLLM et d’autres serveurs de modèles, avec bascule. Installation, matériel, limites.",
    audience: "Celles et ceux qui exploitent plusieurs serveurs de modèles locaux, veulent une adresse unique avec bascule et savoir quoi sécuriser.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "olla avis",
    targetKeywords: [
      "olla avis",
      "olla proxy",
      "olla répartiteur de charge",
      "olla llm",
      "olla ollama load balancing",
      "olla vs litellm",
      "proxy llm local"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux",
      "Raspberry Pi"
    ],
    leadAnswerBlock: "**Olla est un proxy gratuit sous licence Apache 2.0 qui réunit plusieurs serveurs de modèles à une seule adresse et bascule de l’un à l’autre.** **Son guide de sécurité indique qu’il n’y a ni authentification ni TLS intégrés : décidez qui peut atteindre le port 40114 avant de le lancer.**",
    quickAnswerTop: {
      fr: {
        question: "Que fait Olla avec plusieurs machines Ollama ?",
        answer: "Il répartit les requêtes entre elles. Vous inscrivez chaque serveur dans un fichier de configuration ; Olla vérifie leur état, choisit un backend (par défaut le moins de connexions) et en essaie un autre si une connexion échoue, selon le [README](https://github.com/thushan/olla/blob/main/readme.md) et la [configuration par défaut](https://github.com/thushan/olla/blob/main/config/config.yaml).",
        bullets: [
          "Il fonctionne aussi avec d’autres backends, dont LM Studio, vLLM, llama.cpp et SGLang.",
          "Les sessions persistantes pour les conversations à plusieurs tours sont désactivées tant que vous ne les activez pas.",
          "Les API cloud passent par LiteLLM, que le README recommande comme passerelle."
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
        label: "Avant d’installer Olla",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce qu’Olla ?",
        anchor: "what-is-olla"
      },
      {
        label: "Premiers pas et téléchargements",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Olla",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Serveurs de modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Exposition et flux de données",
        anchor: "privacy"
      },
      {
        label: "Olla face à LiteLLM, ClawRouter et Plano",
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
        title: "En bref",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Olla est un proxy open source qui reçoit les requêtes de vos applications et transmet chacune à l’un des serveurs de modèles inscrits."
          },
          {
            type: "plain-terms",
            text: "Vos applications parlent à une seule adresse, et si une machine ne répond plus, Olla peut envoyer la requête à une autre qui propose le modèle."
          }
        ],
        items: [
          "Version : 0.2.0, publiée le 24 novembre 2026 sur [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0).",
          "Backends : Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM et autres serveurs compatibles OpenAI.",
          "Accès : ni authentification des clients ni TLS intégrés ; la documentation conseille un proxy inverse.",
          "Coût et licence : gratuit sous Apache 2.0 ; le matériel ou le fournisseur de modèles est à votre charge.",
          "Éditeur : TensorFoundry Pty Ltd à Melbourne, Australie, selon sa [politique de confidentialité](https://tensorfoundry.io/legal/privacy)."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas pris Olla en main ; cet avis repose sur les documents du projet et le suivi des tickets."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Olla",
        content: "**Olla ne demande pas aux appelants qui ils sont : le réseau autour doit s’en charger.**",
        items: [
          "Aucune connexion utilisateur : le [guide de sécurité](https://thushan.github.io/olla/configuration/practices/security/) ne liste aucune authentification intégrée et indique qu’Olla ne gère pas TLS ; placez un proxy inverse ou un pare-feu devant.",
          "Docker : la configuration de l’image [écoute sur toutes les interfaces](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh), et [Docker publie par défaut les ports sur toutes les adresses de l’hôte](https://docs.docker.com/engine/network/port-publishing/). Utilisez `-p 127.0.0.1:40114:40114` si seule cette machine doit y accéder.",
          "Signalement ouvert : selon le [ticket 214](https://github.com/thushan/olla/issues/214), les routes d’état, de santé et de métriques ne sont pas couvertes par la règle d’accès du tableau de bord.",
          "Nouvelles tentatives : les [notes de la v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) indiquent qu’une requête peut s’exécuter sur un second backend si le premier coupe avant de répondre ; `proxy.retry.non_idempotent: false` le désactive.",
          "Alternatives : [LiteLLM](/fr/power-local-llm/litellm-review) pour de nombreuses API cloud derrière une passerelle, [ClawRouter](/fr/power-local-llm/clawrouter-review) pour le choix du modèle selon le coût, [Plano](/fr/power-local-llm/plano-review) pour les applications à agents."
        ]
      },
      overview: {
        id: "what-is-olla",
        title: "Qu’est-ce qu’Olla ?",
        content: [
          "**Olla est écrit en Go et s’exécute comme un seul programme avec un seul fichier de configuration.** Il propose deux moteurs de proxy : Sherpa, présenté comme le plus simple, et Olla, qui ajoute disjoncteurs et mise en commun des connexions.",
          "Il est conçu pour fonctionner à côté de passerelles comme LiteLLM, pas pour les remplacer. Le code est sur [github.com/thushan/olla](https://github.com/thushan/olla), la documentation sur [thushan.github.io/olla](https://thushan.github.io/olla/) et la page produit sur [tensorfoundry.io](https://tensorfoundry.io/products/olla)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Premiers pas et téléchargements",
        content: [
          "**Olla s’installe avec un script, s’exécute en image Docker ou se décompresse depuis une archive de version.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Script d’installation",
            "Comment l’obtenir": "[Commande dans le README](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            Option: "Docker",
            "Comment l’obtenir": "`ghcr.io/thushan/olla`, [commande](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            Option: "Archives",
            "Comment l’obtenir": "[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)"
          },
          {
            Option: "Chaîne Go",
            "Comment l’obtenir": "`go install`, sans l’interface du tableau de bord"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[concerne le site web](https://tensorfoundry.io/legal/privacy)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0"
          }
        ],
        note: "Selon les notes de la v0.2.0, les binaires macOS exigent macOS 13 ou plus récent."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Olla",
        content: [
          "**L’ordre suit le [guide d’installation](https://thushan.github.io/olla/getting-started/installation/) et le [démarrage rapide](https://thushan.github.io/olla/getting-started/quickstart/).**"
        ],
        numberedItems: [
          "Installez Olla avec le script, l’image Docker ou une archive de version.",
          "Créez `config/config.local.yaml` avec les seuls réglages à modifier.",
          "Inscrivez chaque serveur de modèles sous `discovery.static.endpoints` avec adresse, nom, type et priorité.",
          "Lancez `olla --validate-config` pour vérifier les fichiers sans démarrer le serveur.",
          "Démarrez Olla. Avec Docker, publiez le port en `127.0.0.1:40114:40114` sauf si d’autres machines en ont besoin.",
          "Vérifiez `http://localhost:40114/internal/health`, puis ouvrez `/internal/ui/` pour voir vos serveurs.",
          "Pointez votre application vers `http://localhost:40114/olla/proxy/v1`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**Olla est léger car il ne fait que transmettre ; les modèles tournent sur vos machines backend.**"
        ],
        columns: [
          "Élément",
          "Exigence"
        ],
        rows: [
          {
            "Élément": "Processeur",
            Exigence: "2 à 4 cœurs minimum"
          },
          {
            "Élément": "Mémoire",
            Exigence: "512 Mo de RAM minimum"
          },
          {
            "Élément": "Systèmes",
            Exigence: "Linux, macOS 13+, Windows"
          },
          {
            "Élément": "Puces",
            Exigence: "AMD64 et ARM64, dont Raspberry Pi 4+"
          }
        ],
        note: "Chiffres tirés du [guide d’installation](https://thushan.github.io/olla/getting-started/installation/) et du [README](https://github.com/thushan/olla/blob/main/readme.md). Le README indique aussi moins de 50 Mo de RAM à l’exécution."
      },
      localModels: {
        id: "local-models",
        title: "Serveurs de modèles locaux pris en charge",
        content: [
          "**Olla n’exécute aucun modèle : il transmet aux serveurs que vous faites tourner.** Le README cite Ollama, LM Studio, vLLM, vLLM-MLX, llama.cpp, SGLang, LMDeploy, Lemonade SDK, oMLX, Rapid-MLX, Docker Model Runner, Text Embeddings Inference et les serveurs compatibles OpenAI génériques."
        ],
        items: [
          "Chaque serveur est inscrit avec un type, pour qu’Olla sache contrôler son état et lire sa liste de modèles.",
          "Les modèles sont réunis en un catalogue par type de fournisseur ; `/olla/proxy/v1/models` les liste.",
          "La stratégie de routage par défaut est stricte : elle vise à n’envoyer la requête qu’aux backends qui ont le modèle demandé."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**D’après le README, les notes de version et les fichiers de configuration.**"
        ],
        items: [
          "**Répartition de charge.** Le moins de connexions par défaut ; aussi tourniquet et priorité.",
          "**Bascule et santé.** Contrôles de santé, disjoncteurs et nouvel essai sur un autre backend si la connexion échoue.",
          "**Chemins d’API.** Routes de style OpenAI et route Anthropic Messages, en transmission directe ou traduction.",
          "**Clés des backends.** Olla peut envoyer une clé d’API, un jeton ou une authentification basique aux serveurs qui l’exigent.",
          "**Tableau de bord.** Vue en lecture seule sur `/internal/ui/`, limitée aux adresses locales par défaut."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        content: [
          "**Montages typiques du README :**"
        ],
        items: [
          "Labo à domicile : diriger un client de style OpenAI vers `/olla/proxy/v1/chat/completions` et laisser Olla choisir parmi vos machines Ollama.",
          "Claude Code ou OpenCode avec des modèles locaux : utiliser la route Anthropic `/olla/anthropic`.",
          "Open WebUI pour un foyer ou une équipe : le dépôt fournit un exemple Docker Compose dans `examples/ollama-openwebui`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**Points tirés de la documentation et des tickets :**"
        ],
        items: [
          "Installer avec `go install` et attendre le tableau de bord : cette version répond 503 sur `/internal/ui/`, selon le [guide d’installation](https://thushan.github.io/olla/getting-started/installation/).",
          "Indiquer `localhost` comme backend dans Docker, où cela désigne le conteneur ; la configuration de l’image utilise `host.docker.internal`.",
          "Garder l’attente de 30 secondes pour le premier en-tête alors qu’un backend charge les modèles à la demande ; augmentez `response_header_timeout`.",
          "Croire qu’une conversation reste sur le même serveur : les sessions persistantes sont désactivées par défaut.",
          "Signalement d’utilisateur : le [ticket 220](https://github.com/thushan/olla/issues/220), déposé sur la version 0.0.28 et toujours ouvert, décrit des requêtes arrivant parfois sur un backend sans le modèle demandé."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Exposition et flux de données",
        content: [
          "**Les requêtes passent par Olla vers le backend choisi : leur destination dépend donc des serveurs inscrits.** Avec vos seules machines, le trafic leur est envoyé ; un point d’accès LiteLLM ou distant l’envoie à l’extérieur.",
          "Hors Docker, la [configuration par défaut](https://github.com/thushan/olla/blob/main/config/config.yaml) écoute sur localhost, limite à 1000 requêtes par minute au total et 100 par adresse, et laisse CORS désactivé. La [page du tableau de bord](https://thushan.github.io/olla/configuration/dashboard/) et la configuration décrivent les règles d’accès ; un proxy inverse sur le même hôte contourne le contrôle local."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Olla face à LiteLLM, ClawRouter et Plano",
        itemHeadings: true,
        columns: [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence"
        ],
        rows: [
          {
            App: "[LiteLLM](/fr/power-local-llm/litellm-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence": "Passerelle pour plus de 100 API cloud et locales"
          },
          {
            App: "[ClawRouter](/fr/power-local-llm/clawrouter-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence": "Choisit un modèle par requête selon le coût"
          },
          {
            App: "[Plano](/fr/power-local-llm/plano-review)",
            Plateformes: "Linux",
            "Prix / licence": "Freemium / Apache 2.0",
            "Différence": "Proxy à base d’Envoy pour applications à agents"
          }
        ],
        note: "Dernières mises à jour : LiteLLM 1er janvier 2027, ClawRouter 1er janvier 2027, Plano 13 décembre 2026. Vérifiez la version actuelle de chaque projet avant de choisir."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Olla est-il la même chose qu’Ollama ?",
            a: "Non. Ollama exécute des modèles sur une machine ; Olla est un proxy distinct qui envoie des requêtes à un ou plusieurs serveurs Ollama et à d’autres backends."
          },
          {
            q: "Olla exécute-t-il des modèles ?",
            a: "Non. Il transmet les requêtes aux serveurs de modèles configurés."
          },
          {
            q: "Les clients de type Claude peuvent-ils l’utiliser ?",
            a: "Le README montre une route Anthropic Messages sur /olla/anthropic/, transmise telle quelle aux backends compatibles et traduite pour les autres."
          },
          {
            q: "La longueur de contexte maximale s’affiche-t-elle pour tous les backends ?",
            a: "Pas selon le [ticket 288](https://github.com/thushan/olla/issues/288), qui signale qu’elle reste vide pour llama.cpp en version 0.2.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Olla convient à ceux qui exploitent déjà plusieurs serveurs de modèles et veulent une seule adresse avec contrôles de santé et bascule. Placez un contrôle d’accès devant : il n’a pas de connexion client propre et l’image Docker demande une liaison de port choisie avec soin. Le numéro de version reste inférieur à 1.0."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page produit](https://tensorfoundry.io/products/olla) et [politique de confidentialité](https://tensorfoundry.io/legal/privacy) pour l’éditeur et la description, lus le 1er janvier 2027.",
          "[README](https://github.com/thushan/olla/blob/main/readme.md) pour les backends, routes, plateformes et l’installation.",
          "[Version v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0), publiée le 24 novembre 2026.",
          "[Guide d’installation](https://thushan.github.io/olla/getting-started/installation/), [démarrage rapide](https://thushan.github.io/olla/getting-started/quickstart/) et [page du tableau de bord](https://thushan.github.io/olla/configuration/dashboard/).",
          "[Guide de sécurité](https://thushan.github.io/olla/configuration/practices/security/), [configuration par défaut](https://github.com/thushan/olla/blob/main/config/config.yaml) et [script du conteneur](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).",
          "[Publication de ports Docker](https://docs.docker.com/engine/network/port-publishing/), adresses par défaut.",
          "Tickets [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220) et [288](https://github.com/thushan/olla/issues/288), signalements ouverts."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur LiteLLM](/fr/power-local-llm/litellm-review) — une passerelle pour de nombreuses API de modèles.",
          "[Avis sur ClawRouter](/fr/power-local-llm/clawrouter-review) — routage selon le coût pour agents.",
          "[Avis sur Plano](/fr/power-local-llm/plano-review) — un proxy basé sur Envoy pour agents.",
          "[Annuaire des logiciels d'IA locale](/fr/directory) — le catalogue complet des outils d'IA locale."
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
    title: "Ollaレビュー：複数のLLMサーバーを1つのアドレスに",
    seoTitle: "Ollaレビュー：複数のLLMサーバーを1つのアドレスに",
    intro: "Olla（Ollamaではありません）はTensorFoundryのオープンソースのプロキシ兼ロードバランサーで、自前のモデルサーバー群の前段に立ち、各リクエストをいずれかに振り分けます。強みは、複数のマシンを1つのアドレスにまとめ、ヘルスチェックと再試行を行えることです。本レビューは2027年1月1日に確認した製品ページ、README、ドキュメント、設定ファイル、課題一覧に基づきます。",
    metaDescription: "Ollaレビュー。複数のLLMサーバーを1つのアドレスにまとめ、障害時に切り替える無料のApache 2.0プロキシです。導入手順とセキュリティの注意点を解説します。",
    twitterDescription: "Ollaは無料のApache 2.0プロキシです。OllamaやvLLMなどのモデルサーバーを1つのアドレスにまとめ、切り替えも行います。導入、必要環境、制限を紹介。",
    audience: "複数のローカルモデルサーバーを動かし、窓口を一つにして障害時に切り替えたい人、何を保護すべきか知りたい人向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "olla レビュー",
    targetKeywords: [
      "olla レビュー",
      "olla プロキシ",
      "olla ロードバランサー",
      "olla llm",
      "olla ollama 負荷分散",
      "olla litellm 比較",
      "ローカル llm プロキシ"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux",
      "Raspberry Pi"
    ],
    leadAnswerBlock: "**Ollaは、複数のモデルサーバーを1つのアドレスにまとめ、障害時に切り替えるApache 2.0ライセンスの無料プロキシです。** **セキュリティガイドによれば認証もTLSも内蔵していません。起動する前に、ポート40114へ誰がアクセスできるかを決めてください。**",
    quickAnswerTop: {
      ja: {
        question: "複数のOllamaマシンがある場合、Ollaは何をしますか？",
        answer: "リクエストを振り分けます。各サーバーを設定ファイルに登録すると、Ollaは状態を確認し、バックエンドを選び（既定は接続数が最少のもの）、接続に失敗すれば別のものを試します。[README](https://github.com/thushan/olla/blob/main/readme.md)と[既定の設定](https://github.com/thushan/olla/blob/main/config/config.yaml)に基づきます。",
        bullets: [
          "LM Studio、vLLM、llama.cpp、SGLangなど他のバックエンドにも対応します。",
          "複数ターンの会話向けのスティッキーセッションは、有効にするまでオフです。",
          "クラウドAPIはLiteLLM経由で利用します。READMEはこれを橋渡しとして推奨しています。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "早わかり",
        anchor: "quick-answer"
      },
      {
        label: "Ollaをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Ollaとは",
        anchor: "what-is-olla"
      },
      {
        label: "はじめ方とダウンロード",
        anchor: "get-it"
      },
      {
        label: "Ollaのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware-requirements"
      },
      {
        label: "対応するローカルモデルサーバー",
        anchor: "local-models"
      },
      {
        label: "機能",
        anchor: "key-features"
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
        label: "公開範囲とデータの流れ",
        anchor: "privacy"
      },
      {
        label: "OllaとLiteLLM、ClawRouter、Planoの比較",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "まとめ",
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
        title: "要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ollaは、アプリからのリクエストを受け取り、登録したモデルサーバーのいずれかに転送するオープンソースのプロキシです。"
          },
          {
            type: "plain-terms",
            text: "アプリは1つのアドレスとだけ通信し、あるマシンが応答しなくなれば、Ollaが同じモデルを持つ別のマシンに送れます。"
          }
        ],
        items: [
          "リリース：バージョン0.2.0、2026年11月24日に[GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0)で公開。",
          "対応バックエンド：Ollama、LM Studio、vLLM、llama.cpp、SGLang、LiteLLMなどのOpenAI互換サーバー。",
          "アクセス：クライアント認証とTLSは内蔵せず、ドキュメントはリバースプロキシの利用を勧めています。",
          "費用とライセンス：Apache 2.0で無料。ハードウェアやモデル提供元は自分で用意します。",
          "開発元：[プライバシーポリシー](https://tensorfoundry.io/legal/privacy)によれば、オーストラリア・メルボルンのTensorFoundry Pty Ltd。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはOllaを実際に使って検証していません。本レビューはプロジェクトの文書と課題一覧に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Ollaをインストールする前に",
        content: "**Olla自体は呼び出し元を確認しないため、周囲のネットワークでその役目を担う必要があります。**",
        items: [
          "ログインなし：[セキュリティガイド](https://thushan.github.io/olla/configuration/practices/security/)に内蔵の認証はなく、TLSも扱わないとされています。前段にリバースプロキシかファイアウォールを置いてください。",
          "Docker：イメージの設定は[すべてのインターフェースで待ち受け](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)、[Dockerは既定でホストの全アドレスにポートを公開します](https://docs.docker.com/engine/network/port-publishing/)。このマシンだけで使うなら `-p 127.0.0.1:40114:40114` を指定してください。",
          "未解決の報告：[課題214](https://github.com/thushan/olla/issues/214)は、ステータス、ヘルス、メトリクスの各経路がダッシュボードのアクセス制御の対象外だと指摘しています。",
          "再試行：[v0.2.0のノート](https://github.com/thushan/olla/releases/tag/v0.2.0)によれば、最初のバックエンドが応答前に切断すると、リクエストが2台目で実行されることがあります。`proxy.retry.non_idempotent: false` で無効にできます。",
          "代替候補：多数のクラウドAPIをまとめるなら[LiteLLM](/ja/power-local-llm/litellm-review)、費用でモデルを選ぶなら[ClawRouter](/ja/power-local-llm/clawrouter-review)、エージェントアプリ向けは[Plano](/ja/power-local-llm/plano-review)。"
        ]
      },
      overview: {
        id: "what-is-olla",
        title: "Ollaとは",
        content: [
          "**OllaはGoで書かれ、1つのプログラムと1つの設定ファイルで動きます。** プロキシエンジンは2種類で、より単純とされるSherpaと、サーキットブレーカーと接続プールを加えたOllaです。",
          "LiteLLMのようなAPIゲートウェイを置き換えるのではなく、併用する設計です。コードは[github.com/thushan/olla](https://github.com/thushan/olla)、ドキュメントは[thushan.github.io/olla](https://thushan.github.io/olla/)、製品ページは[tensorfoundry.io](https://tensorfoundry.io/products/olla)にあります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "はじめ方とダウンロード",
        content: [
          "**Ollaはスクリプトで導入するか、Dockerイメージで実行するか、配布アーカイブを展開して使います。**"
        ],
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
          {
            "方法": "インストールスクリプト",
            "入手先": "[READMEのコマンド](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "方法": "Docker",
            "入手先": "`ghcr.io/thushan/olla`、[起動コマンド](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "方法": "アーカイブ",
            "入手先": "[macOS、Windows、Linux、FreeBSD](https://github.com/thushan/olla/releases/latest)"
          },
          {
            "方法": "Goツール",
            "入手先": "`go install`（ダッシュボード画面なし）"
          },
          {
            "方法": "公式サイト",
            "入手先": "[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)"
          },
          {
            "方法": "プライバシーポリシー",
            "入手先": "[対象はウェブサイト](https://tensorfoundry.io/legal/privacy)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[github.com/thushan/olla](https://github.com/thushan/olla)、Apache 2.0"
          }
        ],
        note: "v0.2.0のノートによれば、macOS版バイナリはmacOS 13以降が必要です。"
      },
      setup: {
        id: "setup",
        title: "Ollaのセットアップ手順",
        content: [
          "**順序は[インストールガイド](https://thushan.github.io/olla/getting-started/installation/)と[クイックスタート](https://thushan.github.io/olla/getting-started/quickstart/)に沿っています。**"
        ],
        numberedItems: [
          "スクリプト、Dockerイメージ、配布アーカイブのいずれかでOllaを導入します。",
          "変更したい設定だけを `config/config.local.yaml` に書きます。",
          "各モデルサーバーを `discovery.static.endpoints` にアドレス、名前、種類、優先度とともに登録します。",
          "`olla --validate-config` で、サーバーを起動せずに設定を確認します。",
          "Ollaを起動します。Dockerでは、他の機器から使わないなら `127.0.0.1:40114:40114` で公開します。",
          "`http://localhost:40114/internal/health` を確認し、`/internal/ui/` を開いてサーバー一覧を見ます。",
          "アプリの接続先を `http://localhost:40114/olla/proxy/v1` にします。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "必要なハードウェア",
        content: [
          "**Ollaは転送だけを行うため軽量です。モデルはバックエンド側のマシンで動きます。**"
        ],
        columns: [
          "項目",
          "要件"
        ],
        rows: [
          {
            "項目": "CPU",
            "要件": "最低2～4コア"
          },
          {
            "項目": "メモリ",
            "要件": "RAM 512MB以上"
          },
          {
            "項目": "OS",
            "要件": "Linux、macOS 13以降、Windows"
          },
          {
            "項目": "チップ",
            "要件": "AMD64、ARM64（Raspberry Pi 4以降を含む）"
          }
        ],
        note: "[インストールガイド](https://thushan.github.io/olla/getting-started/installation/)と[README](https://github.com/thushan/olla/blob/main/readme.md)の値です。READMEは50MB未満のRAMで動くとも述べています。"
      },
      localModels: {
        id: "local-models",
        title: "対応するローカルモデルサーバー",
        content: [
          "**Olla自体はモデルを実行せず、あなたが運用するサーバーに転送します。** READMEはOllama, LM Studio, vLLM, vLLM-MLX, llama.cpp, SGLang, LMDeploy, Lemonade SDK, oMLX, Rapid-MLX, Docker Model Runner, Text Embeddings Inference、汎用のOpenAI互換サーバーを挙げています。"
        ],
        items: [
          "各サーバーは種類を指定して登録し、Ollaはそれに応じて状態確認とモデル一覧の取得を行います。",
          "モデルはプロバイダーの種類ごとに一覧へ統合され、`/olla/proxy/v1/models` で確認できます。",
          "既定のルーティング方式は厳格型で、指定モデルを持つバックエンドにだけ送ることを目指します。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**README、リリースノート、設定ファイルに基づきます。**"
        ],
        items: [
          "**負荷分散。** 既定は接続数最少。ラウンドロビンと優先度も選べます。",
          "**切り替えと監視。** ヘルスチェック、サーキットブレーカー、接続失敗時の別バックエンドへの再試行。",
          "**APIパス。** OpenAI形式の経路と、そのまま転送または変換するAnthropic Messages経路。",
          "**バックエンド認証。** 必要なサーバーにはAPIキー、ベアラートークン、Basic認証を送れます。",
          "**ダッシュボード。** `/internal/ui/` の閲覧専用画面。既定ではローカルアドレスに限定されます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        content: [
          "**READMEにある代表的な構成：**"
        ],
        items: [
          "自宅ラボ：OpenAI形式のクライアントを `/olla/proxy/v1/chat/completions` に向け、OllaにOllamaマシンを選ばせる。",
          "Claude CodeやOpenCodeをローカルモデルで使う：`/olla/anthropic` のAnthropic経路を使う。",
          "家族やチームでOpen WebUI：リポジトリの `examples/ollama-openwebui` にDocker Composeの例があります。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**ドキュメントと課題一覧からの注意点：**"
        ],
        items: [
          "`go install` で入れてダッシュボードを期待する：[インストールガイド](https://thushan.github.io/olla/getting-started/installation/)によれば、このビルドは `/internal/ui/` で503を返します。",
          "Docker内のバックエンドに `localhost` を指定する：コンテナ自身を指します。イメージの設定は `host.docker.internal` を使います。",
          "必要時にモデルを読み込むバックエンドで、最初の応答ヘッダー待ち30秒のままにする：`response_header_timeout` を増やします。",
          "会話が同じサーバーに固定されると思う：スティッキーセッションは既定でオフです。",
          "利用者の報告：[課題220](https://github.com/thushan/olla/issues/220)はバージョン0.0.28向けに出され未解決で、指定モデルを持たないバックエンドにリクエストが届くことがあるとしています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "公開範囲とデータの流れ",
        content: [
          "**プロンプトはOllaを経て選ばれたバックエンドに届くため、行き先は登録したサーバー次第です。** 自分のマシンだけを登録すれば通信はそこへ向かい、LiteLLMなどの遠隔エンドポイントは外部へ送ります。",
          "Docker外では、[既定の設定](https://github.com/thushan/olla/blob/main/config/config.yaml)はlocalhostで待ち受け、全体で毎分1000件、アドレスごとに100件に制限し、CORSは無効です。[ダッシュボードのページ](https://thushan.github.io/olla/configuration/dashboard/)と設定がアクセス規則を説明しています。同じホストのリバースプロキシを使うと、ローカル限定の確認は効かなくなります。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "OllaとLiteLLM、ClawRouter、Planoの比較",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "違い"
        ],
        rows: [
          {
            "アプリ": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "フリーミアム / MIT",
            "違い": "100以上のクラウドとローカルAPIのゲートウェイ"
          },
          {
            "アプリ": "[ClawRouter](/ja/power-local-llm/clawrouter-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "フリーミアム / MIT",
            "違い": "費用に応じてリクエストごとにモデルを選択"
          },
          {
            "アプリ": "[Plano](/ja/power-local-llm/plano-review)",
            "対応OS": "Linux",
            "価格／ライセンス": "フリーミアム / Apache 2.0",
            "違い": "エージェント向けのEnvoyベースのプロキシ"
          }
        ],
        note: "最終更新：LiteLLMは2027年1月1日、ClawRouterは2027年1月1日、Planoは2026年12月13日。選ぶ前に各プロジェクトの最新版を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "OllaはOllamaと同じですか？",
            a: "いいえ。Ollamaはマシン上でモデルを実行します。Ollaは別のプロキシで、1台または複数のOllamaサーバーや他のバックエンドにリクエストを送れます。"
          },
          {
            q: "Olla自体はモデルを実行しますか？",
            a: "いいえ。設定したモデルサーバーにリクエストを転送します。"
          },
          {
            q: "Claude形式のクライアントは使えますか？",
            a: "READMEには /olla/anthropic/ のAnthropic Messages経路があり、対応バックエンドにはそのまま、他には変換して送ります。"
          },
          {
            q: "最大コンテキスト長は全バックエンドで表示されますか？",
            a: "[課題288](https://github.com/thushan/olla/issues/288)によれば、バージョン0.2.0ではllama.cppのエンドポイントで空欄になります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "Ollaは、すでに複数のモデルサーバーを運用し、ヘルスチェックと切り替えのある単一アドレスが欲しい人に向いています。クライアントのログイン機能はないため前段にアクセス制御を置き、Dockerイメージではポートの公開範囲を意識して指定してください。バージョン番号はまだ1.0未満です。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[製品ページ](https://tensorfoundry.io/products/olla)と[プライバシーポリシー](https://tensorfoundry.io/legal/privacy)（開発元と概要、2027年1月1日確認）。",
          "[README](https://github.com/thushan/olla/blob/main/readme.md)（バックエンド、経路、対応OS、導入）。",
          "[v0.2.0リリース](https://github.com/thushan/olla/releases/tag/v0.2.0)（2026年11月24日公開）。",
          "[インストールガイド](https://thushan.github.io/olla/getting-started/installation/)、[クイックスタート](https://thushan.github.io/olla/getting-started/quickstart/)、[ダッシュボードのページ](https://thushan.github.io/olla/configuration/dashboard/)。",
          "[セキュリティガイド](https://thushan.github.io/olla/configuration/practices/security/)、[既定の設定](https://github.com/thushan/olla/blob/main/config/config.yaml)、[コンテナ用スクリプト](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)。",
          "[Dockerのポート公開](https://docs.docker.com/engine/network/port-publishing/)（既定のホストアドレス）。",
          "課題[214](https://github.com/thushan/olla/issues/214)、[220](https://github.com/thushan/olla/issues/220)、[288](https://github.com/thushan/olla/issues/288)（未解決の報告）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LiteLLMレビュー](/ja/power-local-llm/litellm-review) — 多数のモデルAPIをまとめるゲートウェイ。",
          "[ClawRouterレビュー](/ja/power-local-llm/clawrouter-review) — エージェント向けの費用重視ルーティング。",
          "[Planoレビュー](/ja/power-local-llm/plano-review) — エージェント向けのEnvoyベースのプロキシ。",
          "[ローカルAIソフト一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    title: "Olla 评测：一个地址统一接入多台 LLM 服务器",
    seoTitle: "Olla 评测：一个地址统一接入多台 LLM 服务器",
    intro: "Olla（不是 Ollama）是 TensorFoundry 推出的开源代理与负载均衡器，部署在自建模型服务器之前，把每个请求路由到其中一台。它的亮点是多台机器共用一个地址，并带健康检查和重试。本评测基于产品页、README、文档、配置文件和问题追踪，查阅日期为 2027年1月1日。",
    metaDescription: "Olla 评测：免费的 Apache 2.0 代理，用一个地址统一访问多台 LLM 服务器并支持故障切换。介绍安装步骤、硬件要求与安全注意事项。",
    twitterDescription: "Olla 是免费的 Apache 2.0 代理：在 Ollama、vLLM 等模型服务器前提供统一地址并支持故障切换。安装、硬件与限制一文看懂。",
    audience: "运行多个本地模型服务器、想用一个地址统一访问并自动切换、又想知道该保护什么的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "olla 评测",
    targetKeywords: [
      "olla 评测",
      "olla 代理",
      "olla 负载均衡",
      "olla llm",
      "olla ollama 负载均衡",
      "olla 与 litellm",
      "本地大模型代理"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux",
      "Raspberry Pi"
    ],
    leadAnswerBlock: "**Olla 是一款免费的 Apache 2.0 代理，用一个地址统一访问多台模型服务器，并在故障时自动切换。** **其安全指南称没有内置认证和 TLS，运行前请先确定谁可以访问 40114 端口。**",
    quickAnswerTop: {
      zh: {
        question: "有多台运行 Ollama 的机器时，Olla 做什么？",
        answer: "它在这些机器间分配请求。你在配置文件中列出每台服务器；Olla 检查健康状况，选择后端（默认选连接数最少的），连接失败时换另一台重试。依据 [README](https://github.com/thushan/olla/blob/main/readme.md) 和[默认配置](https://github.com/thushan/olla/blob/main/config/config.yaml)。",
        bullets: [
          "也支持其他后端，包括 LM Studio、vLLM、llama.cpp 和 SGLang。",
          "多轮对话的会话保持默认关闭，需要手动开启。",
          "云端 API 通过 LiteLLM 接入，README 推荐用它作桥接。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "速答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Olla 之前",
        anchor: "before-you-install"
      },
      {
        label: "什么是 Olla？",
        anchor: "what-is-olla"
      },
      {
        label: "上手与下载",
        anchor: "get-it"
      },
      {
        label: "如何配置 Olla",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "支持哪些本地模型服务器",
        anchor: "local-models"
      },
      {
        label: "功能",
        anchor: "key-features"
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
        label: "暴露范围与数据流向",
        anchor: "privacy"
      },
      {
        label: "Olla 与 LiteLLM、ClawRouter、Plano 对比",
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
        label: "延伸阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Olla 是一款开源代理，接收应用的请求，并转发到你列出的某一台模型服务器。"
          },
          {
            type: "plain-terms",
            text: "应用只需访问一个地址；某台机器停止响应时，Olla 可把请求发给另一台提供该模型的机器。"
          }
        ],
        items: [
          "版本：0.2.0，2026年11月24日发布于 [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0)。",
          "支持后端：Ollama、LM Studio、vLLM、llama.cpp、SGLang、LiteLLM 及其他 OpenAI 兼容服务器。",
          "访问控制：无内置客户端认证和 TLS；文档建议使用反向代理。",
          "费用与许可：Apache 2.0 免费；硬件或模型提供方自备。",
          "开发方：据其[隐私政策](https://tensorfoundry.io/legal/privacy)，为澳大利亚墨尔本的 TensorFoundry Pty Ltd。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Olla 进行实际上手体验；本评测依据项目文档和问题追踪。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Olla 之前",
        content: "**Olla 本身不核验调用者身份，这项工作要由它周围的网络承担。**",
        items: [
          "无登录：[安全指南](https://thushan.github.io/olla/configuration/practices/security/)未列出内置认证，并称 Olla 不处理 TLS；请在前面放置反向代理或防火墙。",
          "Docker：镜像内配置[监听所有网络接口](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)，且 [Docker 默认把端口发布到主机的所有地址](https://docs.docker.com/engine/network/port-publishing/)。若只允许本机访问，请用 `-p 127.0.0.1:40114:40114`。",
          "未解决的报告：[问题 214](https://github.com/thushan/olla/issues/214) 称状态、健康和指标路由不受控制台访问策略保护。",
          "重试：[v0.2.0 说明](https://github.com/thushan/olla/releases/tag/v0.2.0)称，若第一个后端在响应前断开，请求可能在第二个后端上执行；`proxy.retry.non_idempotent: false` 可关闭。",
          "替代方案：一个网关接入众多云端 API 用 [LiteLLM](/zh/power-local-llm/litellm-review)，按成本选模型用 [ClawRouter](/zh/power-local-llm/clawrouter-review)，面向代理应用用 [Plano](/zh/power-local-llm/plano-review)。"
        ]
      },
      overview: {
        id: "what-is-olla",
        title: "什么是 Olla？",
        content: [
          "**Olla 用 Go 编写，以单个程序和单个配置文件运行。** 提供两种代理引擎：较简单的 Sherpa，以及增加熔断器和连接池的 Olla。",
          "它旨在与 LiteLLM 等 API 网关配合，而非取代它们。代码在 [github.com/thushan/olla](https://github.com/thushan/olla)，文档在 [thushan.github.io/olla](https://thushan.github.io/olla/)，产品页在 [tensorfoundry.io](https://tensorfoundry.io/products/olla)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "上手与下载",
        content: [
          "**Olla 可用脚本安装、以 Docker 镜像运行，或解压发布包使用。**"
        ],
        columns: [
          "方式",
          "获取途径"
        ],
        rows: [
          {
            "方式": "安装脚本",
            "获取途径": "[README 中的命令](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "方式": "Docker",
            "获取途径": "`ghcr.io/thushan/olla`，[运行命令](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "方式": "发布包",
            "获取途径": "[macOS、Windows、Linux、FreeBSD](https://github.com/thushan/olla/releases/latest)"
          },
          {
            "方式": "Go 工具链",
            "获取途径": "`go install`，不含控制台前端"
          },
          {
            "方式": "官网",
            "获取途径": "[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[适用于网站](https://tensorfoundry.io/legal/privacy)"
          },
          {
            "方式": "源代码",
            "获取途径": "[github.com/thushan/olla](https://github.com/thushan/olla)，Apache 2.0"
          }
        ],
        note: "v0.2.0 说明称 macOS 二进制文件需要 macOS 13 或更高版本。"
      },
      setup: {
        id: "setup",
        title: "如何配置 Olla",
        content: [
          "**步骤顺序依照[安装指南](https://thushan.github.io/olla/getting-started/installation/)和[快速开始](https://thushan.github.io/olla/getting-started/quickstart/)。**"
        ],
        numberedItems: [
          "用脚本、Docker 镜像或发布包安装 Olla。",
          "新建 `config/config.local.yaml`，只写需要修改的设置。",
          "在 `discovery.static.endpoints` 下列出每台模型服务器的地址、名称、类型和优先级。",
          "运行 `olla --validate-config` 在不启动服务的情况下检查配置。",
          "启动 Olla。使用 Docker 时，若其他机器无需访问，请把端口发布为 `127.0.0.1:40114:40114`。",
          "检查 `http://localhost:40114/internal/health`，再打开 `/internal/ui/` 查看服务器。",
          "把应用指向 `http://localhost:40114/olla/proxy/v1`。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**Olla 只做转发，因此很轻量；模型运行在后端机器上。**"
        ],
        columns: [
          "项目",
          "要求"
        ],
        rows: [
          {
            "项目": "处理器",
            "要求": "至少 2 至 4 核"
          },
          {
            "项目": "内存",
            "要求": "至少 512 MB"
          },
          {
            "项目": "系统",
            "要求": "Linux、macOS 13+、Windows"
          },
          {
            "项目": "芯片",
            "要求": "AMD64 与 ARM64，含树莓派 4 及以上"
          }
        ],
        note: "数据来自[安装指南](https://thushan.github.io/olla/getting-started/installation/)和 [README](https://github.com/thushan/olla/blob/main/readme.md)。README 还称运行内存不到 50 MB。"
      },
      localModels: {
        id: "local-models",
        title: "支持哪些本地模型服务器",
        content: [
          "**Olla 自身不运行模型，而是转发到你运行的服务器。** README 列出 Ollama, LM Studio, vLLM, vLLM-MLX, llama.cpp, SGLang, LMDeploy, Lemonade SDK, oMLX, Rapid-MLX, Docker Model Runner, Text Embeddings Inference 以及通用 OpenAI 兼容服务器。"
        ],
        items: [
          "每台服务器按类型登记，Olla 据此做健康检查并读取模型列表。",
          "模型按提供方类型合并为目录，可用 `/olla/proxy/v1/models` 查看。",
          "默认路由策略为严格模式：旨在只把请求发往拥有所需模型的后端。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**依据 README、版本说明和配置文件。**"
        ],
        items: [
          "**负载均衡。** 默认最少连接；另有轮询和优先级。",
          "**故障切换与健康。** 健康检查、熔断器，连接失败时换后端重试。",
          "**API 路径。** OpenAI 风格路由，以及直通或转换的 Anthropic Messages 路由。",
          "**后端密钥。** 对需要认证的服务器，Olla 可发送 API 密钥、Bearer 令牌或基本认证。",
          "**控制台。** `/internal/ui/` 的只读视图，默认配置下仅限本地地址。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        content: [
          "**README 中的典型架构：**"
        ],
        items: [
          "家庭实验室：让 OpenAI 风格客户端指向 `/olla/proxy/v1/chat/completions`，由 Olla 在多台 Ollama 机器间选择。",
          "用本地模型驱动 Claude Code 或 OpenCode：使用 `/olla/anthropic` 的 Anthropic 路由。",
          "家庭或团队使用 Open WebUI：仓库在 `examples/ollama-openwebui` 提供 Docker Compose 示例。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**来自文档和问题追踪的要点：**"
        ],
        items: [
          "用 `go install` 安装却期待控制台：据[安装指南](https://thushan.github.io/olla/getting-started/installation/)，该构建在 `/internal/ui/` 返回 503。",
          "在 Docker 中把后端写成 `localhost`：它指容器自身；镜像配置使用 `host.docker.internal`。",
          "后端按需加载模型时仍保留 30 秒的首个响应头等待：请调大 `response_header_timeout`。",
          "以为对话会固定在同一服务器：会话保持默认关闭。",
          "用户报告：[问题 220](https://github.com/thushan/olla/issues/220) 针对 0.0.28 版提出且仍未关闭，称请求有时会到达没有所需模型的后端。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "暴露范围与数据流向",
        content: [
          "**提示词经 Olla 到达所选后端，因此去向取决于你列出的服务器。** 只列自己的机器时，模型流量发往这些机器；LiteLLM 或其他远程端点则会把流量发到外部。",
          "在 Docker 之外，[默认配置](https://github.com/thushan/olla/blob/main/config/config.yaml)绑定 localhost，限制每分钟总计 1000 次、每个地址 100 次请求，且关闭 CORS。[控制台页面](https://thushan.github.io/olla/configuration/dashboard/)和配置说明了访问规则；同一主机上的反向代理会使仅限本地的检查失效。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Olla 与 LiteLLM、ClawRouter、Plano 对比",
        itemHeadings: true,
        columns: [
          "应用",
          "支持平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "支持平台": "Mac、Windows、Linux",
            "价格／许可证": "免费增值 / MIT",
            "主要区别": "接入 100 多个云端与本地 API 的网关"
          },
          {
            "应用": "[ClawRouter](/zh/power-local-llm/clawrouter-review)",
            "支持平台": "Mac、Windows、Linux",
            "价格／许可证": "免费增值 / MIT",
            "主要区别": "按成本为每个请求选择模型"
          },
          {
            "应用": "[Plano](/zh/power-local-llm/plano-review)",
            "支持平台": "Linux",
            "价格／许可证": "免费增值 / Apache 2.0",
            "主要区别": "基于 Envoy 的代理应用代理层"
          }
        ],
        note: "最近更新：LiteLLM 2027年1月1日，ClawRouter 2027年1月1日，Plano 2026年12月13日。选择前请查看各项目的当前版本。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Olla 和 Ollama 是一回事吗？",
            a: "不是。Ollama 在机器上运行模型；Olla 是独立的代理，可向一台或多台 Ollama 服务器及其他后端发送请求。"
          },
          {
            q: "Olla 自己运行模型吗？",
            a: "不。它把请求转发到你配置的模型服务器。"
          },
          {
            q: "Claude 风格的客户端能用吗？",
            a: "README 展示了 /olla/anthropic/ 上的 Anthropic Messages 路由，原生支持的后端直通，其他后端转换格式。"
          },
          {
            q: "每个后端都显示最大上下文长度吗？",
            a: "据[问题 288](https://github.com/thushan/olla/issues/288)并非如此：0.2.0 版中 llama.cpp 端点该项为空。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Olla 适合已经运行多台模型服务器、希望用一个带健康检查和故障切换的地址访问的人。请在前面加访问控制：它没有自带的客户端登录，Docker 镜像也需要你有意识地设置端口绑定。版本号仍低于 1.0。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[产品页](https://tensorfoundry.io/products/olla)与[隐私政策](https://tensorfoundry.io/legal/privacy)：开发方与简介，2027年1月1日查阅。",
          "[README](https://github.com/thushan/olla/blob/main/readme.md)：后端、路由、平台与安装。",
          "[v0.2.0 版本](https://github.com/thushan/olla/releases/tag/v0.2.0)，2026年11月24日发布。",
          "[安装指南](https://thushan.github.io/olla/getting-started/installation/)、[快速开始](https://thushan.github.io/olla/getting-started/quickstart/)与[控制台页面](https://thushan.github.io/olla/configuration/dashboard/)。",
          "[安全指南](https://thushan.github.io/olla/configuration/practices/security/)、[默认配置](https://github.com/thushan/olla/blob/main/config/config.yaml)与[容器脚本](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)。",
          "[Docker 端口发布](https://docs.docker.com/engine/network/port-publishing/)：默认主机地址。",
          "问题 [214](https://github.com/thushan/olla/issues/214)、[220](https://github.com/thushan/olla/issues/220)、[288](https://github.com/thushan/olla/issues/288)：未关闭的报告。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[LiteLLM 评测](/zh/power-local-llm/litellm-review) — 接入多种模型 API 的网关。",
          "[ClawRouter 评测](/zh/power-local-llm/clawrouter-review) — 面向智能体的按成本路由。",
          "[Plano 评测](/zh/power-local-llm/plano-review) — 基于 Envoy 的智能体代理。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    title: "Análise do Olla: um endereço para servidores LLM",
    seoTitle: "Análise do Olla: um endereço para servidores LLM",
    intro: "O Olla (não o Ollama) é um proxy e balanceador de carga de código aberto da TensorFoundry que fica à frente de servidores de modelos próprios e envia cada requisição a um deles. O ponto forte: várias máquinas em um só endereço, com verificações de saúde e nova tentativa. Esta análise se baseia na página do produto, no README, na documentação, nos arquivos de configuração e no rastreador de issues, lidos em 1º de janeiro de 2027.",
    metaDescription: "Análise do Olla: proxy gratuito Apache 2.0 que coloca um só endereço à frente de vários servidores LLM e alterna entre eles. Instalação e segurança.",
    twitterDescription: "O Olla é um proxy gratuito Apache 2.0: um endereço à frente de Ollama, vLLM e outros servidores de modelos, com failover. Instalação, hardware e limites.",
    audience: "Quem roda mais de um servidor de modelos local, quer um único endereço com failover e precisa saber o que proteger.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "olla análise",
    targetKeywords: [
      "olla análise",
      "olla proxy",
      "olla balanceador de carga",
      "olla llm",
      "olla ollama balanceamento",
      "olla vs litellm",
      "proxy llm local"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux",
      "Raspberry Pi"
    ],
    leadAnswerBlock: "**O Olla é um proxy gratuito sob licença Apache 2.0 que coloca um só endereço à frente de vários servidores de modelos e alterna entre eles.** **O guia de segurança diz que não há autenticação nem TLS embutidos; decida quem pode acessar a porta 40114 antes de executá-lo.**",
    quickAnswerTop: {
      pt: {
        question: "O que o Olla faz com várias máquinas com Ollama?",
        answer: "Ele distribui as requisições entre elas. Você lista cada servidor em um arquivo de configuração; o Olla verifica a saúde deles, escolhe um backend (por padrão o de menos conexões) e tenta outro quando uma conexão falha, segundo o [README](https://github.com/thushan/olla/blob/main/readme.md) e a [configuração padrão](https://github.com/thushan/olla/blob/main/config/config.yaml).",
        bullets: [
          "Funciona também com outros backends, como LM Studio, vLLM, llama.cpp e SGLang.",
          "As sessões fixas para conversas de vários turnos ficam desligadas até você ativá-las.",
          "APIs na nuvem são alcançadas pelo LiteLLM, que o README recomenda como ponte."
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
        label: "Antes de instalar o Olla",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Olla?",
        anchor: "what-is-olla"
      },
      {
        label: "Primeiros passos e downloads",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Olla",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Servidores de modelos locais compatíveis",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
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
        label: "Exposição e fluxo de dados",
        anchor: "privacy"
      },
      {
        label: "Olla comparado a LiteLLM, ClawRouter e Plano",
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
        id: "tldr",
        title: "Resumo",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Olla é um proxy de código aberto que recebe requisições dos seus apps e encaminha cada uma a um dos servidores de modelos listados."
          },
          {
            type: "plain-terms",
            text: "Seus apps falam com um só endereço e, se uma máquina parar de responder, o Olla pode mandar a requisição a outra que sirva o modelo."
          }
        ],
        items: [
          "Versão: 0.2.0, publicada em 24 de novembro de 2026 no [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0).",
          "Backends: Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM e outros servidores compatíveis com OpenAI.",
          "Acesso: sem autenticação de clientes nem TLS embutidos; a documentação indica um proxy reverso.",
          "Custo e licença: gratuito sob Apache 2.0; o hardware ou o provedor de modelos é por sua conta.",
          "Fabricante: TensorFoundry Pty Ltd, em Melbourne, Austrália, segundo a [política de privacidade](https://tensorfoundry.io/legal/privacy)."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Olla na prática; esta análise se apoia nos documentos do projeto e no rastreador de issues."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Olla",
        content: "**O próprio Olla não pergunta quem está chamando; a rede ao redor precisa fazer isso.**",
        items: [
          "Sem login: o [guia de segurança](https://thushan.github.io/olla/configuration/practices/security/) não traz autenticação embutida e diz que o Olla não trata TLS; coloque um proxy reverso ou firewall à frente.",
          "Docker: a configuração da imagem [escuta em todas as interfaces](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh) e o [Docker publica portas em todos os endereços do host](https://docs.docker.com/engine/network/port-publishing/) por padrão. Use `-p 127.0.0.1:40114:40114` se só esta máquina deve acessar.",
          "Relato aberto: a [issue 214](https://github.com/thushan/olla/issues/214) diz que as rotas de status, saúde e métricas não são cobertas pela política de acesso do painel.",
          "Novas tentativas: as [notas da v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) dizem que uma requisição pode rodar num segundo backend se o primeiro fechar antes de responder; `proxy.retry.non_idempotent: false` desliga isso.",
          "Alternativas: [LiteLLM](/pt/power-local-llm/litellm-review) para muitas APIs na nuvem atrás de um gateway, [ClawRouter](/pt/power-local-llm/clawrouter-review) para escolher o modelo por custo, [Plano](/pt/power-local-llm/plano-review) para aplicações com agentes."
        ]
      },
      overview: {
        id: "what-is-olla",
        title: "O que é o Olla?",
        content: [
          "**O Olla é escrito em Go e roda como um único programa com um arquivo de configuração.** Oferece dois motores de proxy: Sherpa, descrito como o mais simples, e Olla, que acrescenta circuit breakers e pool de conexões.",
          "Foi feito para funcionar ao lado de gateways como o LiteLLM, não para substituí-los. O código está em [github.com/thushan/olla](https://github.com/thushan/olla), a documentação em [thushan.github.io/olla](https://thushan.github.io/olla/) e a página do produto em [tensorfoundry.io](https://tensorfoundry.io/products/olla)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Primeiros passos e downloads",
        content: [
          "**O Olla é instalado por script, executado como imagem Docker ou extraído de um arquivo de versão.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Script de instalação",
            "Como obter": "[Comando no README](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "Opção": "Docker",
            "Como obter": "`ghcr.io/thushan/olla`, [comando](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "Opção": "Arquivos",
            "Como obter": "[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)"
          },
          {
            "Opção": "Ferramentas Go",
            "Como obter": "`go install`, sem a interface do painel"
          },
          {
            "Opção": "Site",
            "Como obter": "[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[cobre o site](https://tensorfoundry.io/legal/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0"
          }
        ],
        note: "Segundo as notas da v0.2.0, os binários de macOS exigem macOS 13 ou mais novo."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Olla",
        content: [
          "**A ordem segue o [guia de instalação](https://thushan.github.io/olla/getting-started/installation/) e o [início rápido](https://thushan.github.io/olla/getting-started/quickstart/).**"
        ],
        numberedItems: [
          "Instale o Olla pelo script, pela imagem Docker ou por um arquivo de versão.",
          "Crie `config/config.local.yaml` apenas com os ajustes que quiser mudar.",
          "Liste cada servidor de modelos em `discovery.static.endpoints` com endereço, nome, tipo e prioridade.",
          "Rode `olla --validate-config` para conferir os arquivos sem iniciar o servidor.",
          "Inicie o Olla. No Docker, publique a porta como `127.0.0.1:40114:40114`, a menos que outras máquinas precisem.",
          "Verifique `http://localhost:40114/internal/health` e abra `/internal/ui/` para ver seus servidores.",
          "Aponte seu app para `http://localhost:40114/olla/proxy/v1`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**O Olla é leve porque só encaminha; os modelos rodam nas máquinas de backend.**"
        ],
        columns: [
          "Item",
          "Requisito"
        ],
        rows: [
          {
            Item: "Processador",
            Requisito: "Mínimo de 2 a 4 núcleos"
          },
          {
            Item: "Memória",
            Requisito: "Mínimo de 512 MB de RAM"
          },
          {
            Item: "Sistemas",
            Requisito: "Linux, macOS 13+, Windows"
          },
          {
            Item: "Chips",
            Requisito: "AMD64 e ARM64, incl. Raspberry Pi 4+"
          }
        ],
        note: "Números do [guia de instalação](https://thushan.github.io/olla/getting-started/installation/) e do [README](https://github.com/thushan/olla/blob/main/readme.md). O README também afirma que ele roda com menos de 50 MB de RAM."
      },
      localModels: {
        id: "local-models",
        title: "Servidores de modelos locais compatíveis",
        content: [
          "**O Olla não executa modelos: ele encaminha aos servidores que você opera.** O README cita Ollama, LM Studio, vLLM, vLLM-MLX, llama.cpp, SGLang, LMDeploy, Lemonade SDK, oMLX, Rapid-MLX, Docker Model Runner, Text Embeddings Inference e servidores genéricos compatíveis com OpenAI."
        ],
        items: [
          "Cada servidor é listado com um tipo, para o Olla saber verificar a saúde e ler a lista de modelos.",
          "Os modelos são reunidos num catálogo por tipo de provedor; `/olla/proxy/v1/models` os mostra.",
          "A estratégia de roteamento padrão é estrita: busca enviar a requisição apenas a backends que tenham o modelo pedido."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Segundo o README, as notas de versão e os arquivos de configuração.**"
        ],
        items: [
          "**Balanceamento de carga.** Menos conexões por padrão; também round-robin e prioridade.",
          "**Failover e saúde.** Verificações de saúde, circuit breakers e nova tentativa em outro backend quando a conexão falha.",
          "**Rotas de API.** Rotas no estilo OpenAI e uma rota Anthropic Messages que repassa ou traduz.",
          "**Chaves de backend.** O Olla pode enviar chave de API, token ou login básico a servidores que exijam.",
          "**Painel.** Visão somente leitura em `/internal/ui/`, restrita a endereços locais na configuração padrão."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        content: [
          "**Montagens típicas do README:**"
        ],
        items: [
          "Laboratório em casa: aponte um cliente no estilo OpenAI para `/olla/proxy/v1/chat/completions` e deixe o Olla escolher entre suas máquinas com Ollama.",
          "Claude Code ou OpenCode com modelos locais: use a rota Anthropic em `/olla/anthropic`.",
          "Open WebUI para casa ou equipe: o repositório traz um exemplo com Docker Compose em `examples/ollama-openwebui`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Pontos da documentação e do rastreador de issues:**"
        ],
        items: [
          "Instalar com `go install` e esperar o painel: essa compilação responde 503 em `/internal/ui/`, segundo o [guia de instalação](https://thushan.github.io/olla/getting-started/installation/).",
          "Usar `localhost` como backend dentro do Docker, onde significa o próprio contêiner; a configuração da imagem usa `host.docker.internal`.",
          "Manter a espera de 30 segundos pelo primeiro cabeçalho quando um backend carrega modelos sob demanda; aumente `response_header_timeout`.",
          "Esperar que a conversa fique no mesmo servidor: as sessões fixas vêm desligadas.",
          "Relato de usuário: a [issue 220](https://github.com/thushan/olla/issues/220), aberta contra a versão 0.0.28 e ainda não fechada, descreve requisições que às vezes chegam a um backend sem o modelo pedido."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Exposição e fluxo de dados",
        content: [
          "**Os prompts passam pelo Olla até o backend escolhido, então o destino depende dos servidores listados.** Só com suas máquinas, o tráfego vai para elas; um endpoint LiteLLM ou outro remoto o envia para fora.",
          "Fora do Docker, a [configuração padrão](https://github.com/thushan/olla/blob/main/config/config.yaml) escuta em localhost, limita a 1000 requisições por minuto no total e 100 por endereço e mantém o CORS desligado. A [página do painel](https://thushan.github.io/olla/configuration/dashboard/) e a configuração descrevem as regras de acesso; um proxy reverso no mesmo host anula a verificação local."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Olla comparado a LiteLLM, ClawRouter e Plano",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença"
        ],
        rows: [
          {
            App: "[LiteLLM](/pt/power-local-llm/litellm-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Diferença": "Gateway para mais de 100 APIs na nuvem e locais"
          },
          {
            App: "[ClawRouter](/pt/power-local-llm/clawrouter-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Diferença": "Escolhe o modelo por requisição conforme o custo"
          },
          {
            App: "[Plano](/pt/power-local-llm/plano-review)",
            Plataformas: "Linux",
            "Preço / licença": "Freemium / Apache 2.0",
            "Diferença": "Proxy baseado em Envoy para apps com agentes"
          }
        ],
        note: "Últimas atualizações: LiteLLM 1º de janeiro de 2027, ClawRouter 1º de janeiro de 2027, Plano 13 de dezembro de 2026. Confira a versão atual de cada projeto antes de escolher."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Olla é o mesmo que Ollama?",
            a: "Não. O Ollama executa modelos numa máquina; o Olla é um proxy separado que pode enviar requisições a um ou vários servidores Ollama e a outros backends."
          },
          {
            q: "O Olla executa modelos?",
            a: "Não. Ele encaminha as requisições aos servidores de modelos configurados."
          },
          {
            q: "Clientes no estilo Claude podem usá-lo?",
            a: "O README mostra uma rota Anthropic Messages em /olla/anthropic/, repassada a backends com suporte nativo e traduzida para os demais."
          },
          {
            q: "O tamanho máximo de contexto aparece em todos os backends?",
            a: "Não segundo a [issue 288](https://github.com/thushan/olla/issues/288), que relata que endpoints llama.cpp o deixam vazio na versão 0.2.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Olla serve a quem já opera vários servidores de modelos e quer um só endereço com verificações de saúde e failover. Coloque controle de acesso à frente: ele não tem login de cliente próprio e a imagem Docker pede que a porta publicada seja escolhida com cuidado. A numeração ainda está abaixo de 1.0."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página do produto](https://tensorfoundry.io/products/olla) e [política de privacidade](https://tensorfoundry.io/legal/privacy) sobre fabricante e descrição, lidas em 1º de janeiro de 2027.",
          "[README](https://github.com/thushan/olla/blob/main/readme.md) sobre backends, rotas, plataformas e instalação.",
          "[Versão v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0), publicada em 24 de novembro de 2026.",
          "[Guia de instalação](https://thushan.github.io/olla/getting-started/installation/), [início rápido](https://thushan.github.io/olla/getting-started/quickstart/) e [página do painel](https://thushan.github.io/olla/configuration/dashboard/).",
          "[Guia de segurança](https://thushan.github.io/olla/configuration/practices/security/), [configuração padrão](https://github.com/thushan/olla/blob/main/config/config.yaml) e [script do contêiner](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).",
          "[Publicação de portas do Docker](https://docs.docker.com/engine/network/port-publishing/), endereços padrão.",
          "Issues [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220) e [288](https://github.com/thushan/olla/issues/288), relatos abertos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do LiteLLM](/pt/power-local-llm/litellm-review) — um gateway para várias APIs de modelos.",
          "[Análise do ClawRouter](/pt/power-local-llm/clawrouter-review) — roteamento por custo para agentes.",
          "[Análise do Plano](/pt/power-local-llm/plano-review) — proxy baseado em Envoy para agentes.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "مراجعة Olla: عنوان واحد لعدة خوادم LLM محلية",
    seoTitle: "مراجعة Olla: عنوان واحد لعدة خوادم LLM محلية",
    intro: "Olla (وليس Ollama) وسيط وموازن أحمال مفتوح المصدر من TensorFoundry يقف أمام خوادم النماذج الذاتية ويوجّه كل طلب إلى أحدها. ميزته جمع عدة أجهزة خلف عنوان واحد مع فحوص السلامة وإعادة المحاولة. تستند هذه المراجعة إلى صفحة المنتج وملف README والتوثيق وملفات الإعداد ومتتبّع المشكلات، وقد قُرئت في 1 يناير 2027.",
    metaDescription: "مراجعة Olla: وسيط مجاني برخصة Apache 2.0 يضع عنواناً واحداً أمام عدة خوادم LLM ويبدّل بينها عند العطل. دليل الإعداد والأمان.",
    twitterDescription: "Olla وسيط مجاني برخصة Apache 2.0: عنوان واحد أمام Ollama وvLLM وغيرهما من خوادم النماذج مع التبديل عند العطل. الإعداد والعتاد والحدود.",
    audience: "من يشغّل أكثر من خادم نماذج محلي ويريد عنواناً واحداً مع التبديل عند العطل، ويريد معرفة ما يجب تأمينه.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة olla",
    targetKeywords: [
      "مراجعة olla",
      "olla وسيط",
      "olla موازن أحمال",
      "olla llm",
      "olla ollama موازنة",
      "olla مقابل litellm",
      "وسيط نماذج محلي"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux",
      "Raspberry Pi"
    ],
    leadAnswerBlock: "**Olla وسيط مجاني برخصة Apache 2.0 يضع عنواناً واحداً أمام عدة خوادم نماذج ويبدّل بينها عند العطل.** **يقول دليل الأمان إنه لا يتضمن مصادقة ولا TLS، فحدّد من يصل إلى المنفذ 40114 قبل تشغيله.**",
    quickAnswerTop: {
      ar: {
        question: "ماذا يفعل Olla مع عدة أجهزة تشغّل Ollama؟",
        answer: "يوزّع الطلبات عليها. تدرج كل خادم في ملف إعداد، فيفحص Olla سلامتها ويختار خلفية (الأقل اتصالات افتراضياً) ويجرّب أخرى عند فشل الاتصال، وفق [ملف README](https://github.com/thushan/olla/blob/main/readme.md) و[الإعداد الافتراضي](https://github.com/thushan/olla/blob/main/config/config.yaml).",
        bullets: [
          "يعمل أيضاً مع خلفيات أخرى منها LM Studio وvLLM وllama.cpp وSGLang.",
          "الجلسات الملتصقة للمحادثات متعددة الأدوار متوقفة إلى أن تفعّلها.",
          "تُبلَغ الواجهات السحابية عبر LiteLLM الذي يوصي به ملف README جسراً."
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
        label: "قبل تثبيت Olla",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Olla؟",
        anchor: "what-is-olla"
      },
      {
        label: "البدء والتنزيل",
        anchor: "get-it"
      },
      {
        label: "كيف تُعدّ Olla",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "خوادم النماذج المحلية المدعومة",
        anchor: "local-models"
      },
      {
        label: "الميزات",
        anchor: "key-features"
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
        label: "التعرّض وتدفق البيانات",
        anchor: "privacy"
      },
      {
        label: "Olla مقارنة مع LiteLLM وClawRouter وPlano",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الحكم",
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
        title: "الخلاصة",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Olla وسيط مفتوح المصدر يستقبل طلبات تطبيقاتك ويحوّل كلاً منها إلى أحد خوادم النماذج التي أدرجتها."
          },
          {
            type: "plain-terms",
            text: "تتحدث تطبيقاتك مع عنوان واحد، وإذا توقف جهاز عن الرد يستطيع Olla إرسال الطلب إلى جهاز آخر يقدّم النموذج."
          }
        ],
        items: [
          "الإصدار: 0.2.0، نُشر في 24 نوفمبر 2026 على [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0).",
          "الخلفيات: Ollama وLM Studio وvLLM وllama.cpp وSGLang وLiteLLM وخوادم أخرى متوافقة مع OpenAI.",
          "الوصول: لا مصادقة عملاء ولا TLS مضمّنين؛ وينصح التوثيق بوسيط عكسي.",
          "الكلفة والرخصة: مجاني برخصة Apache 2.0؛ والعتاد أو مزوّد النماذج عليك.",
          "الشركة: TensorFoundry Pty Ltd في ملبورن بأستراليا، وفق [سياسة الخصوصية](https://tensorfoundry.io/legal/privacy)."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تجرّب PromptQuorum برنامج Olla عملياً؛ تستند هذه المراجعة إلى وثائق المشروع ومتتبّع المشكلات."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Olla",
        content: "**لا يسأل Olla نفسه من يتصل به، لذا على الشبكة المحيطة أن تتولى ذلك.**",
        items: [
          "لا تسجيل دخول: لا يذكر [دليل الأمان](https://thushan.github.io/olla/configuration/practices/security/) مصادقة مضمّنة ويقول إن Olla لا يتولى TLS؛ ضع أمامه وسيطاً عكسياً أو جداراً نارياً.",
          "Docker: إعداد الصورة [يستمع على جميع الواجهات](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)، و[Docker ينشر المنافذ على كل عناوين المضيف](https://docs.docker.com/engine/network/port-publishing/) افتراضياً. استخدم `-p 127.0.0.1:40114:40114` إن أردت أن يصل إليه هذا الجهاز فقط.",
          "بلاغ مفتوح: تقول [المشكلة 214](https://github.com/thushan/olla/issues/214) إن مسارات الحالة والسلامة والمقاييس لا تشملها سياسة الوصول للوحة التحكم.",
          "إعادة المحاولة: تقول [ملاحظات v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0) إن الطلب قد يُنفَّذ على خلفية ثانية إذا أغلقت الأولى قبل الرد؛ ويوقف ذلك `proxy.retry.non_idempotent: false`.",
          "بدائل: [LiteLLM](/ar/power-local-llm/litellm-review) لعدة واجهات سحابية خلف بوابة واحدة، و[ClawRouter](/ar/power-local-llm/clawrouter-review) لاختيار النموذج حسب الكلفة، و[Plano](/ar/power-local-llm/plano-review) لتطبيقات الوكلاء."
        ]
      },
      overview: {
        id: "what-is-olla",
        title: "ما هو Olla؟",
        content: [
          "**Olla مكتوب بلغة Go ويعمل برنامجاً واحداً بملف إعداد واحد.** يقدّم محركي وساطة: Sherpa الموصوف بالأبسط، وOlla الذي يضيف قواطع الدارة وتجميع الاتصالات.",
          "صُمم ليعمل إلى جانب بوابات الواجهات مثل LiteLLM لا ليحل محلها. الشيفرة في [github.com/thushan/olla](https://github.com/thushan/olla)، والتوثيق في [thushan.github.io/olla](https://thushan.github.io/olla/)، وصفحة المنتج في [tensorfoundry.io](https://tensorfoundry.io/products/olla)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "البدء والتنزيل",
        content: [
          "**يُثبَّت Olla بسكربت، أو يعمل كصورة Docker، أو يُستخرج من أرشيف الإصدار.**"
        ],
        columns: [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "سكربت التثبيت",
            "كيفية الحصول عليه": "[الأمر في README](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "الخيار": "Docker",
            "كيفية الحصول عليه": "`ghcr.io/thushan/olla`، [أمر التشغيل](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "الخيار": "الأرشيفات",
            "كيفية الحصول عليه": "[macOS وWindows وLinux وFreeBSD](https://github.com/thushan/olla/releases/latest)"
          },
          {
            "الخيار": "أدوات Go",
            "كيفية الحصول عليه": "`go install` دون واجهة لوحة التحكم"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[تخص الموقع](https://tensorfoundry.io/legal/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[github.com/thushan/olla](https://github.com/thushan/olla)، Apache 2.0"
          }
        ],
        note: "تقول ملاحظات v0.2.0 إن ملفات macOS التنفيذية تتطلب macOS 13 أو أحدث."
      },
      setup: {
        id: "setup",
        title: "كيف تُعدّ Olla",
        content: [
          "**يتبع هذا الترتيب [دليل التثبيت](https://thushan.github.io/olla/getting-started/installation/) و[البدء السريع](https://thushan.github.io/olla/getting-started/quickstart/).**"
        ],
        numberedItems: [
          "ثبّت Olla بالسكربت أو صورة Docker أو أرشيف الإصدار.",
          "أنشئ `config/config.local.yaml` بالإعدادات التي تريد تغييرها فقط.",
          "أدرج كل خادم نماذج تحت `discovery.static.endpoints` بعنوانه واسمه ونوعه وأولويته.",
          "نفّذ `olla --validate-config` لفحص الملفات دون تشغيل الخادم.",
          "شغّل Olla. ومع Docker انشر المنفذ هكذا `127.0.0.1:40114:40114` ما لم تحتجه أجهزة أخرى.",
          "تحقق من `http://localhost:40114/internal/health` ثم افتح `/internal/ui/` لرؤية خوادمك.",
          "وجّه تطبيقك إلى `http://localhost:40114/olla/proxy/v1`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**Olla خفيف لأنه يحوّل الطلبات فقط؛ أما النماذج فتعمل على أجهزة الخلفية.**"
        ],
        columns: [
          "العنصر",
          "المتطلب"
        ],
        rows: [
          {
            "العنصر": "المعالج",
            "المتطلب": "من 2 إلى 4 أنوية على الأقل"
          },
          {
            "العنصر": "الذاكرة",
            "المتطلب": "512 ميغابايت RAM على الأقل"
          },
          {
            "العنصر": "الأنظمة",
            "المتطلب": "Linux وmacOS 13 فأحدث وWindows"
          },
          {
            "العنصر": "الشرائح",
            "المتطلب": "AMD64 وARM64، ومنها Raspberry Pi 4+"
          }
        ],
        note: "الأرقام من [دليل التثبيت](https://thushan.github.io/olla/getting-started/installation/) و[ملف README](https://github.com/thushan/olla/blob/main/readme.md). ويذكر README أيضاً أنه يعمل بأقل من 50 ميغابايت من الذاكرة."
      },
      localModels: {
        id: "local-models",
        title: "خوادم النماذج المحلية المدعومة",
        content: [
          "**لا يشغّل Olla أي نموذج، بل يحوّل الطلبات إلى خوادمك.** يذكر README: Ollama, LM Studio, vLLM, vLLM-MLX, llama.cpp, SGLang, LMDeploy, Lemonade SDK, oMLX, Rapid-MLX, Docker Model Runner, Text Embeddings Inference والخوادم العامة المتوافقة مع OpenAI."
        ],
        items: [
          "يُدرج كل خادم بنوعه ليعرف Olla كيف يفحص سلامته ويقرأ قائمة نماذجه.",
          "تُدمج النماذج في فهرس لكل نوع مزوّد، وتعرضها `/olla/proxy/v1/models`.",
          "استراتيجية التوجيه الافتراضية صارمة: تهدف إلى إرسال الطلب إلى الخلفيات التي لديها النموذج المطلوب فقط."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**من README وملاحظات الإصدار وملفات الإعداد.**"
        ],
        items: [
          "**موازنة الأحمال.** الأقل اتصالات افتراضياً؛ وهناك التناوب والأولوية.",
          "**التبديل والسلامة.** فحوص سلامة وقواطع دارة وإعادة محاولة على خلفية أخرى عند فشل الاتصال.",
          "**مسارات API.** مسارات بأسلوب OpenAI ومسار Anthropic Messages يمرّر أو يترجم.",
          "**مفاتيح الخلفيات.** يستطيع Olla إرسال مفتاح API أو رمز أو دخول أساسي إلى الخوادم التي تطلبه.",
          "**لوحة التحكم.** عرض للقراءة فقط على `/internal/ui/`، مقصور على العناوين المحلية في الإعداد الافتراضي."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        content: [
          "**تركيبات نموذجية من README:**"
        ],
        items: [
          "مختبر منزلي: وجّه عميلاً بأسلوب OpenAI إلى `/olla/proxy/v1/chat/completions` ودع Olla يختار بين أجهزة Ollama لديك.",
          "Claude Code أو OpenCode بنماذج محلية: استخدم مسار Anthropic على `/olla/anthropic`.",
          "Open WebUI للمنزل أو الفريق: يوفّر المستودع مثال Docker Compose في `examples/ollama-openwebui`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**نقاط من التوثيق ومتتبّع المشكلات:**"
        ],
        items: [
          "التثبيت بـ `go install` وانتظار لوحة التحكم: يرد هذا البناء بالرمز 503 على `/internal/ui/` وفق [دليل التثبيت](https://thushan.github.io/olla/getting-started/installation/).",
          "وضع `localhost` خلفيةً داخل Docker حيث يعني الحاوية نفسها؛ يستخدم إعداد الصورة `host.docker.internal`.",
          "إبقاء مهلة 30 ثانية لأول ترويسة رد مع خلفية تحمّل النماذج عند الطلب؛ ارفع `response_header_timeout`.",
          "توقّع بقاء المحادثة على خادم واحد: الجلسات الملتصقة متوقفة افتراضياً.",
          "بلاغ مستخدم: تصف [المشكلة 220](https://github.com/thushan/olla/issues/220)، المقدَّمة على الإصدار 0.0.28 وما زالت مفتوحة، وصول طلبات أحياناً إلى خلفية لا تملك النموذج المطلوب."
        ]
      },
      privacy: {
        id: "privacy",
        title: "التعرّض وتدفق البيانات",
        content: [
          "**تمر الطلبات عبر Olla إلى الخلفية التي يختارها، فوجهتها تتوقف على الخوادم التي تدرجها.** إن أدرجت أجهزتك فقط ذهبت حركة النماذج إليها؛ أما نقطة LiteLLM أو أي نقطة بعيدة فترسلها إلى الخارج.",
          "خارج Docker يربط [الإعداد الافتراضي](https://github.com/thushan/olla/blob/main/config/config.yaml) على localhost ويحدّ الطلبات بـ 1000 في الدقيقة إجمالاً و100 لكل عنوان ويترك CORS متوقفاً. تصف [صفحة لوحة التحكم](https://thushan.github.io/olla/configuration/dashboard/) والإعداد قواعد الوصول؛ ووسيط عكسي على المضيف نفسه يُبطل فحص «المحلي فقط»."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Olla مقارنة مع LiteLLM وClawRouter وPlano",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق"
        ],
        rows: [
          {
            "التطبيق": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني جزئياً / MIT",
            "الفرق": "بوابة لأكثر من 100 واجهة سحابية ومحلية"
          },
          {
            "التطبيق": "[ClawRouter](/ar/power-local-llm/clawrouter-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني جزئياً / MIT",
            "الفرق": "يختار نموذجاً لكل طلب حسب الكلفة"
          },
          {
            "التطبيق": "[Plano](/ar/power-local-llm/plano-review)",
            "المنصات": "Linux",
            "السعر / الرخصة": "مجاني جزئياً / Apache 2.0",
            "الفرق": "وسيط مبني على Envoy لتطبيقات الوكلاء"
          }
        ],
        note: "آخر التحديثات: LiteLLM في 1 يناير 2027، وClawRouter في 1 يناير 2027، وPlano في 13 ديسمبر 2026. راجع الإصدار الحالي لكل مشروع قبل الاختيار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Olla هو نفسه Ollama؟",
            a: "لا. Ollama يشغّل النماذج على جهاز؛ أما Olla فوسيط منفصل يرسل الطلبات إلى خادم Ollama أو عدة خوادم وإلى خلفيات أخرى."
          },
          {
            q: "هل يشغّل Olla النماذج بنفسه؟",
            a: "لا. يحوّل الطلبات إلى خوادم النماذج التي تضبطها."
          },
          {
            q: "هل تستطيع العملاء بأسلوب Claude استخدامه؟",
            a: "يعرض README مسار Anthropic Messages على /olla/anthropic/، يُمرَّر للخلفيات الداعمة أصلاً ويُترجم لغيرها."
          },
          {
            q: "هل يظهر أقصى طول للسياق لكل خلفية؟",
            a: "ليس وفق [المشكلة 288](https://github.com/thushan/olla/issues/288) التي تذكر أن نقاط llama.cpp تتركه فارغاً في الإصدار 0.2.0."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "يناسب Olla من يشغّل بالفعل عدة خوادم نماذج ويريد عنواناً واحداً مع فحوص سلامة وتبديل عند العطل. ضع أمامه ضبطاً للوصول: فليس له تسجيل دخول للعملاء، وتحتاج صورة Docker إلى ربط منفذ تختاره عن قصد. ولا يزال رقم الإصدار دون 1.0."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[صفحة المنتج](https://tensorfoundry.io/products/olla) و[سياسة الخصوصية](https://tensorfoundry.io/legal/privacy) عن الشركة والوصف، قُرئتا في 1 يناير 2027.",
          "[ملف README](https://github.com/thushan/olla/blob/main/readme.md) عن الخلفيات والمسارات والمنصات والتثبيت.",
          "[الإصدار v0.2.0](https://github.com/thushan/olla/releases/tag/v0.2.0)، نُشر في 24 نوفمبر 2026.",
          "[دليل التثبيت](https://thushan.github.io/olla/getting-started/installation/) و[البدء السريع](https://thushan.github.io/olla/getting-started/quickstart/) و[صفحة لوحة التحكم](https://thushan.github.io/olla/configuration/dashboard/).",
          "[دليل الأمان](https://thushan.github.io/olla/configuration/practices/security/) و[الإعداد الافتراضي](https://github.com/thushan/olla/blob/main/config/config.yaml) و[سكربت الحاوية](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).",
          "[نشر المنافذ في Docker](https://docs.docker.com/engine/network/port-publishing/)، عناوين المضيف الافتراضية.",
          "المشكلات [214](https://github.com/thushan/olla/issues/214) و[220](https://github.com/thushan/olla/issues/220) و[288](https://github.com/thushan/olla/issues/288)، بلاغات مفتوحة."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة LiteLLM](/ar/power-local-llm/litellm-review) — بوابة واحدة لواجهات نماذج عديدة.",
          "[مراجعة ClawRouter](/ar/power-local-llm/clawrouter-review) — توجيه حسب الكلفة للوكلاء.",
          "[مراجعة Plano](/ar/power-local-llm/plano-review) — وسيط مبني على Envoy للوكلاء.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Olla 리뷰: 여러 LLM 서버를 하나의 주소로 묶기",
    seoTitle: "Olla 리뷰: 여러 LLM 서버를 하나의 주소로 묶기",
    intro: "Olla(Ollama가 아님)는 TensorFoundry의 오픈소스 프록시 겸 로드 밸런서로, 직접 운영하는 모델 서버들 앞에서 각 요청을 그중 하나로 보냅니다. 강점은 여러 대를 주소 하나로 묶고 상태 점검과 재시도를 한다는 것입니다. 이 리뷰는 제품 페이지, README, 문서, 설정 파일, 이슈 목록을 바탕으로 하며 2027년 1월 1일에 확인했습니다.",
    metaDescription: "Olla 리뷰: 여러 LLM 서버를 하나의 주소로 묶고 장애 시 전환하는 무료 Apache 2.0 프록시입니다. 설치 방법과 보안 주의 사항을 정리합니다.",
    twitterDescription: "Olla는 무료 Apache 2.0 프록시입니다. Ollama, vLLM 등 모델 서버 앞에 주소 하나를 두고 장애 시 전환합니다. 설치, 하드웨어, 제한을 정리합니다.",
    audience: "로컬 모델 서버를 두 대 이상 운영하며 하나의 주소와 장애 전환을 원하고, 무엇을 보호해야 하는지 알고 싶은 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "olla 리뷰",
    targetKeywords: [
      "olla 리뷰",
      "olla 프록시",
      "olla 로드 밸런서",
      "olla llm",
      "olla ollama 부하 분산",
      "olla litellm 비교",
      "로컬 llm 프록시"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Windows",
      "Linux",
      "Raspberry Pi"
    ],
    leadAnswerBlock: "**Olla는 여러 모델 서버를 하나의 주소로 묶고 장애 시 서로 전환하는 Apache 2.0 라이선스의 무료 프록시입니다.** **보안 안내서에 따르면 내장 인증과 TLS가 없으므로, 실행 전에 40114 포트에 누가 접근할 수 있는지 정하세요.**",
    quickAnswerTop: {
      ko: {
        question: "Ollama를 돌리는 컴퓨터가 여러 대면 Olla는 무엇을 하나요?",
        answer: "요청을 나누어 보냅니다. 설정 파일에 서버를 하나씩 등록하면 Olla가 상태를 점검하고 백엔드를 골라(기본은 연결 수가 가장 적은 곳) 연결에 실패하면 다른 곳을 시도합니다. [README](https://github.com/thushan/olla/blob/main/readme.md)와 [기본 설정](https://github.com/thushan/olla/blob/main/config/config.yaml)에 근거합니다.",
        bullets: [
          "LM Studio, vLLM, llama.cpp, SGLang 등 다른 백엔드도 지원합니다.",
          "여러 차례 이어지는 대화용 세션 고정은 켜기 전까지 꺼져 있습니다.",
          "클라우드 API는 LiteLLM을 통해 연결하며 README가 이를 다리로 권장합니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Olla 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Olla란?",
        anchor: "what-is-olla"
      },
      {
        label: "시작하기와 다운로드",
        anchor: "get-it"
      },
      {
        label: "Olla 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "지원하는 로컬 모델 서버",
        anchor: "local-models"
      },
      {
        label: "기능",
        anchor: "key-features"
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
        label: "노출 범위와 데이터 흐름",
        anchor: "privacy"
      },
      {
        label: "Olla와 LiteLLM, ClawRouter, Plano 비교",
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
        title: "요약",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Olla는 앱의 요청을 받아 등록해 둔 모델 서버 중 하나로 전달하는 오픈소스 프록시입니다."
          },
          {
            type: "plain-terms",
            text: "앱은 주소 하나와만 통신하고, 한 대가 응답을 멈추면 Olla가 그 모델을 제공하는 다른 컴퓨터로 요청을 보낼 수 있습니다."
          }
        ],
        items: [
          "릴리스: 0.2.0 버전, 2026년 11월 24일 [GitHub](https://github.com/thushan/olla/releases/tag/v0.2.0) 공개.",
          "백엔드: Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM 및 기타 OpenAI 호환 서버.",
          "접근: 클라이언트 인증과 TLS가 내장되어 있지 않으며, 문서는 리버스 프록시를 권합니다.",
          "비용과 라이선스: Apache 2.0으로 무료. 하드웨어나 모델 제공업체는 직접 마련합니다.",
          "개발사: [개인정보처리방침](https://tensorfoundry.io/legal/privacy)에 따르면 호주 멜버른의 TensorFoundry Pty Ltd."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Olla를 직접 사용해 검증하지 않았습니다. 이 리뷰는 프로젝트 문서와 이슈 목록에 근거합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Olla 설치 전에",
        content: "**Olla 자체는 호출자가 누구인지 묻지 않으므로 주변 네트워크가 그 역할을 해야 합니다.**",
        items: [
          "로그인 없음: [보안 안내서](https://thushan.github.io/olla/configuration/practices/security/)에는 내장 인증이 없고 Olla가 TLS를 처리하지 않는다고 되어 있으니, 앞에 리버스 프록시나 방화벽을 두세요.",
          "Docker: 이미지의 설정은 [모든 인터페이스에서 수신](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh)하고 [Docker는 기본적으로 호스트의 모든 주소에 포트를 공개](https://docs.docker.com/engine/network/port-publishing/)합니다. 이 컴퓨터만 접근해야 하면 `-p 127.0.0.1:40114:40114`를 쓰세요.",
          "미해결 보고: [이슈 214](https://github.com/thushan/olla/issues/214)는 상태, 헬스, 지표 경로가 대시보드 접근 정책의 보호를 받지 않는다고 합니다.",
          "재시도: [v0.2.0 노트](https://github.com/thushan/olla/releases/tag/v0.2.0)에 따르면 첫 백엔드가 응답 전에 연결을 끊으면 요청이 두 번째 백엔드에서 실행될 수 있으며 `proxy.retry.non_idempotent: false`로 끕니다.",
          "대안: 여러 클라우드 API를 게이트웨이 하나로 쓰려면 [LiteLLM](/ko/power-local-llm/litellm-review), 비용 기준 모델 선택은 [ClawRouter](/ko/power-local-llm/clawrouter-review), 에이전트 앱용은 [Plano](/ko/power-local-llm/plano-review)."
        ]
      },
      overview: {
        id: "what-is-olla",
        title: "Olla란?",
        content: [
          "**Olla는 Go로 작성되었고 설정 파일 하나와 프로그램 하나로 실행됩니다.** 프록시 엔진은 두 가지로, 더 단순하다는 Sherpa와 서킷 브레이커 및 연결 풀을 더한 Olla입니다.",
          "LiteLLM 같은 API 게이트웨이를 대체하지 않고 함께 쓰도록 만들어졌습니다. 코드는 [github.com/thushan/olla](https://github.com/thushan/olla), 문서는 [thushan.github.io/olla](https://thushan.github.io/olla/), 제품 페이지는 [tensorfoundry.io](https://tensorfoundry.io/products/olla)에 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "시작하기와 다운로드",
        content: [
          "**Olla는 스크립트로 설치하거나 Docker 이미지로 실행하거나 릴리스 압축 파일을 풀어 씁니다.**"
        ],
        columns: [
          "방법",
          "받는 곳"
        ],
        rows: [
          {
            "방법": "설치 스크립트",
            "받는 곳": "[README의 명령](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "방법": "Docker",
            "받는 곳": "`ghcr.io/thushan/olla`, [실행 명령](https://github.com/thushan/olla/blob/main/readme.md)"
          },
          {
            "방법": "압축 파일",
            "받는 곳": "[macOS, Windows, Linux, FreeBSD](https://github.com/thushan/olla/releases/latest)"
          },
          {
            "방법": "Go 도구",
            "받는 곳": "`go install`, 대시보드 화면 없음"
          },
          {
            "방법": "웹사이트",
            "받는 곳": "[tensorfoundry.io/products/olla](https://tensorfoundry.io/products/olla)"
          },
          {
            "방법": "개인정보처리방침",
            "받는 곳": "[웹사이트 대상](https://tensorfoundry.io/legal/privacy)"
          },
          {
            "방법": "소스 코드",
            "받는 곳": "[github.com/thushan/olla](https://github.com/thushan/olla), Apache 2.0"
          }
        ],
        note: "v0.2.0 노트에 따르면 macOS 바이너리는 macOS 13 이상이 필요합니다."
      },
      setup: {
        id: "setup",
        title: "Olla 설정 방법",
        content: [
          "**순서는 [설치 안내서](https://thushan.github.io/olla/getting-started/installation/)와 [빠른 시작](https://thushan.github.io/olla/getting-started/quickstart/)을 따릅니다.**"
        ],
        numberedItems: [
          "스크립트, Docker 이미지 또는 릴리스 압축 파일로 Olla를 설치합니다.",
          "바꾸려는 설정만 담아 `config/config.local.yaml`을 만듭니다.",
          "`discovery.static.endpoints`에 모델 서버마다 주소, 이름, 유형, 우선순위를 등록합니다.",
          "`olla --validate-config`로 서버를 시작하지 않고 설정을 점검합니다.",
          "Olla를 시작합니다. Docker에서는 다른 기기가 필요 없으면 `127.0.0.1:40114:40114`로 공개합니다.",
          "`http://localhost:40114/internal/health`를 확인한 뒤 `/internal/ui/`를 열어 서버를 봅니다.",
          "앱의 주소를 `http://localhost:40114/olla/proxy/v1`로 지정합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**Olla는 전달만 하므로 가볍고, 모델은 백엔드 컴퓨터에서 실행됩니다.**"
        ],
        columns: [
          "항목",
          "요구 사항"
        ],
        rows: [
          {
            "항목": "프로세서",
            "요구 사항": "최소 2~4코어"
          },
          {
            "항목": "메모리",
            "요구 사항": "RAM 512MB 이상"
          },
          {
            "항목": "운영체제",
            "요구 사항": "Linux, macOS 13 이상, Windows"
          },
          {
            "항목": "칩",
            "요구 사항": "AMD64와 ARM64(Raspberry Pi 4 이상 포함)"
          }
        ],
        note: "[설치 안내서](https://thushan.github.io/olla/getting-started/installation/)와 [README](https://github.com/thushan/olla/blob/main/readme.md)의 수치입니다. README는 50MB 미만의 RAM으로 실행된다고도 밝힙니다."
      },
      localModels: {
        id: "local-models",
        title: "지원하는 로컬 모델 서버",
        content: [
          "**Olla는 모델을 직접 실행하지 않고 운영 중인 서버로 전달합니다.** README는 Ollama, LM Studio, vLLM, vLLM-MLX, llama.cpp, SGLang, LMDeploy, Lemonade SDK, oMLX, Rapid-MLX, Docker Model Runner, Text Embeddings Inference, 일반 OpenAI 호환 서버를 나열합니다."
        ],
        items: [
          "서버마다 유형을 지정해 등록하며, Olla는 이에 맞춰 상태를 점검하고 모델 목록을 읽습니다.",
          "모델은 제공업체 유형별 목록으로 합쳐지며 `/olla/proxy/v1/models`에서 확인합니다.",
          "기본 라우팅 전략은 엄격 모드로, 해당 모델을 가진 백엔드에만 요청을 보내는 것을 목표로 합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**README, 릴리스 노트, 설정 파일에 근거합니다.**"
        ],
        items: [
          "**부하 분산.** 기본은 최소 연결이며 라운드 로빈과 우선순위도 있습니다.",
          "**장애 전환과 상태 점검.** 상태 점검, 서킷 브레이커, 연결 실패 시 다른 백엔드로 재시도.",
          "**API 경로.** OpenAI 방식 경로와, 그대로 전달하거나 변환하는 Anthropic Messages 경로.",
          "**백엔드 인증.** 인증이 필요한 서버에는 API 키, 베어러 토큰, 기본 인증을 보낼 수 있습니다.",
          "**대시보드.** `/internal/ui/`의 읽기 전용 화면으로, 기본 설정에서는 로컬 주소로 제한됩니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        content: [
          "**README의 대표 구성:**"
        ],
        items: [
          "홈 랩: OpenAI 방식 클라이언트를 `/olla/proxy/v1/chat/completions`로 지정하고 Ollama 컴퓨터 선택은 Olla에 맡깁니다.",
          "로컬 모델로 Claude Code나 OpenCode 사용: `/olla/anthropic`의 Anthropic 경로를 씁니다.",
          "가정이나 팀용 Open WebUI: 저장소의 `examples/ollama-openwebui`에 Docker Compose 예제가 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**문서와 이슈 목록에서 나온 주의점:**"
        ],
        items: [
          "`go install`로 설치하고 대시보드를 기대하는 것: [설치 안내서](https://thushan.github.io/olla/getting-started/installation/)에 따르면 이 빌드는 `/internal/ui/`에서 503을 반환합니다.",
          "Docker 안에서 백엔드를 `localhost`로 지정하는 것: 컨테이너 자신을 뜻합니다. 이미지 설정은 `host.docker.internal`을 씁니다.",
          "필요할 때 모델을 불러오는 백엔드에 첫 응답 헤더 대기 30초를 그대로 두는 것: `response_header_timeout`을 늘리세요.",
          "대화가 같은 서버에 유지되리라 기대하는 것: 세션 고정은 기본적으로 꺼져 있습니다.",
          "사용자 보고: [이슈 220](https://github.com/thushan/olla/issues/220)은 0.0.28 버전에 대해 제기되어 아직 열려 있으며, 요청이 때때로 해당 모델이 없는 백엔드에 도달한다고 설명합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "노출 범위와 데이터 흐름",
        content: [
          "**프롬프트는 Olla를 거쳐 선택된 백엔드로 가므로, 도착지는 등록한 서버에 달려 있습니다.** 자신의 컴퓨터만 등록하면 모델 트래픽은 그곳으로 가고, LiteLLM이나 다른 원격 엔드포인트는 외부로 보냅니다.",
          "Docker 밖에서는 [기본 설정](https://github.com/thushan/olla/blob/main/config/config.yaml)이 localhost에 바인딩하고, 요청을 전체 분당 1000건, 주소당 100건으로 제한하며 CORS를 꺼 둡니다. [대시보드 페이지](https://thushan.github.io/olla/configuration/dashboard/)와 설정에 접근 규칙이 설명되어 있으며, 같은 호스트의 리버스 프록시는 로컬 전용 검사를 무력화합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Olla와 LiteLLM, ClawRouter, Plano 비교",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "차이점"
        ],
        rows: [
          {
            "앱": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 무료 / MIT",
            "차이점": "100개 이상의 클라우드·로컬 API 게이트웨이"
          },
          {
            "앱": "[ClawRouter](/ko/power-local-llm/clawrouter-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 무료 / MIT",
            "차이점": "비용에 따라 요청마다 모델 선택"
          },
          {
            "앱": "[Plano](/ko/power-local-llm/plano-review)",
            "플랫폼": "Linux",
            "가격 / 라이선스": "부분 무료 / Apache 2.0",
            "차이점": "에이전트 앱용 Envoy 기반 프록시"
          }
        ],
        note: "최근 업데이트: LiteLLM 2027년 1월 1일, ClawRouter 2027년 1월 1일, Plano 2026년 12월 13일. 선택 전에 각 프로젝트의 현재 릴리스를 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Olla와 Ollama는 같은 것인가요?",
            a: "아닙니다. Ollama는 컴퓨터에서 모델을 실행하고, Olla는 하나 이상의 Ollama 서버와 다른 백엔드로 요청을 보내는 별도의 프록시입니다."
          },
          {
            q: "Olla가 직접 모델을 실행하나요?",
            a: "아니요. 설정한 모델 서버로 요청을 전달합니다."
          },
          {
            q: "Claude 방식 클라이언트도 쓸 수 있나요?",
            a: "README에는 /olla/anthropic/의 Anthropic Messages 경로가 있으며, 지원하는 백엔드에는 그대로, 나머지에는 변환해 전달합니다."
          },
          {
            q: "모든 백엔드에 최대 컨텍스트 길이가 표시되나요?",
            a: "[이슈 288](https://github.com/thushan/olla/issues/288)에 따르면 0.2.0 버전에서 llama.cpp 엔드포인트는 비어 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Olla는 이미 여러 모델 서버를 운영하며 상태 점검과 장애 전환이 있는 단일 주소를 원하는 사람에게 맞습니다. 자체 클라이언트 로그인이 없으므로 앞에 접근 제어를 두고, Docker 이미지는 포트 바인딩을 의도적으로 지정하세요. 버전 번호는 아직 1.0 미만입니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[제품 페이지](https://tensorfoundry.io/products/olla)와 [개인정보처리방침](https://tensorfoundry.io/legal/privacy): 개발사와 설명, 2027년 1월 1일 확인.",
          "[README](https://github.com/thushan/olla/blob/main/readme.md): 백엔드, 경로, 플랫폼, 설치.",
          "[v0.2.0 릴리스](https://github.com/thushan/olla/releases/tag/v0.2.0), 2026년 11월 24일 공개.",
          "[설치 안내서](https://thushan.github.io/olla/getting-started/installation/), [빠른 시작](https://thushan.github.io/olla/getting-started/quickstart/), [대시보드 페이지](https://thushan.github.io/olla/configuration/dashboard/).",
          "[보안 안내서](https://thushan.github.io/olla/configuration/practices/security/), [기본 설정](https://github.com/thushan/olla/blob/main/config/config.yaml), [컨테이너 스크립트](https://github.com/thushan/olla/blob/main/scripts/generate-container-config.sh).",
          "[Docker 포트 공개](https://docs.docker.com/engine/network/port-publishing/): 기본 호스트 주소.",
          "이슈 [214](https://github.com/thushan/olla/issues/214), [220](https://github.com/thushan/olla/issues/220), [288](https://github.com/thushan/olla/issues/288): 열려 있는 보고."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[LiteLLM 리뷰](/ko/power-local-llm/litellm-review) — 여러 모델 API를 위한 게이트웨이.",
          "[ClawRouter 리뷰](/ko/power-local-llm/clawrouter-review) — 에이전트용 비용 기반 라우팅.",
          "[Plano 리뷰](/ko/power-local-llm/plano-review) — 에이전트용 Envoy 기반 프록시.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
