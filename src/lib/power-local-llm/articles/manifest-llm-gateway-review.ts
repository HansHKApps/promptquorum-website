// Manifest LLM Gateway review — self-hosted LLM router by Buddyweb SARL (Manifest)
// Slug: manifest-llm-gateway-review
// Sources read 2026-12-25 and 2027-01-01, no hands-on testing: manifest.build (home, self-hosted, privacy, terms, legal notice, docs, blog),
// GitHub mnfst/manifest, formerly mnfst/llm-gateway (README, docker/DOCKER_README.md, compose file, app.config.ts, retention service, CHANGELOG, issues).
// Version 6.38.1, released 2026-12-31. Manifest Cloud closed to new accounts since 6.38.0, so no cloud price is stated.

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
    originalSource: "https://manifest.build/",
    nugget: {
      angle: "local models, API keys and subscriptions behind one self-hosted endpoint",
      fact: "Manifest is an MIT-licensed gateway you run in Docker that routes one OpenAI-compatible endpoint to local models such as Ollama, LM Studio and llama.cpp, to API keys and to subscriptions.",
      sourceUrl: "https://github.com/mnfst/manifest",
      readDate: "2027-01-01"
    },
    title: "Manifest Review: Self-Hosted LLM Gateway for Local Models",
    seoTitle: "Manifest Review: Self-Hosted LLM Gateway for Local Models",
    intro: "[Manifest](https://manifest.build/), also called Manifest LLM Gateway, is an open-source gateway from Buddyweb SARL in Paris. The latest release is 6.38.1 of 31 December 2026.",
    metaDescription: "Manifest review: one self-hosted address for local models, API keys and subscriptions. Docker setup, local servers, request logs and retention.",
    twitterDescription: "Manifest review: one self-hosted address for local models, API keys and subscriptions. Docker setup, local servers, request logs and retention.",
    audience: "People who run local models next to paid APIs and want one address, spending limits and logs on their own server.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Manifest LLM Gateway review",
    targetKeywords: [
      "manifest llm gateway",
      "manifest.build",
      "mnfst llm-gateway",
      "self-hosted llm gateway",
      "llm router ollama",
      "manifest router self-host"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Manifest is a free, MIT-licensed LLM gateway you run in Docker, putting local models, API keys and AI subscriptions behind one OpenAI-compatible address.** **Request logs are on for new keys, so set how long they are kept before you send it anything private.**",
    quickAnswerTop: {
      en: {
        question: "Can Manifest route to local models?",
        answer: "Yes: the self-hosted gateway works with Ollama, LM Studio, llama.cpp and any OpenAI-compatible server on your computer or network.",
        bullets: [
          "The self-hosted gateway is free under the MIT licence.",
          "It needs Docker; the bundled compose file includes PostgreSQL.",
          "The latest release is 6.38.1 of 31 December 2026."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is Manifest LLM Gateway?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Setup Steps",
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
        label: "Key Features",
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
            text: "Manifest LLM Gateway is an open-source server that receives AI requests from your agents and apps and forwards each one to a chosen model."
          },
          {
            type: "plain-terms",
            text: "You point your tools at one address on your own machine, and the gateway decides whether a local model or a cloud provider answers, while keeping a record of usage."
          }
        ],
        items: [
          "Latest release: 6.38.1 of 31 December 2026.",
          "Routing: custom rules, fallbacks when a model fails, spending limits and a model name \"auto\" that lets the gateway choose.",
          "Logs: new keys record full request and response bodies unless you switch this off.",
          "Outbound calls: a model catalog check, a deprecation list download and an anonymous usage report run until you disable them.",
          "Manifest Cloud no longer accepts new accounts, so self-hosting is the way in."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on official pages, documentation and source files read on 1 January 2027. PromptQuorum has not run the gateway, so routing quality, speed and savings are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Set log retention.** The [privacy policy](https://manifest.build/privacy/) and the [environment variable page](https://manifest.build/docs/reference/environment-variables) give 365 days, but the [code](https://github.com/mnfst/manifest/blob/main/packages/backend/src/database/request-recording-retention.service.ts) keeps recordings of a self-hosted install forever unless `REQUEST_RECORDING_RETENTION_DAYS` is set. Set it yourself.",
          "**Decide about logging per key.** The [request log docs](https://manifest.build/docs/request-logs) say new keys have it on, and recordings hold your prompts and completions.",
          "**Switch off outbound calls you do not want.** The [Docker guide](https://github.com/mnfst/manifest/blob/main/docker/DOCKER_README.md) lists `MODEL_CATALOG_DISABLED`, `MODEL_DEPRECATIONS_DISABLED` and `MANIFEST_TELEMETRY_DISABLED`; the usage report holds aggregates only.",
          "**Know Autofix.** It sends failed requests, including message content, to Manifest. It is off by default when self-hosted. In the cloud, which existing accounts still use, it is on by default, according to the [privacy policy](https://manifest.build/privacy/).",
          "**Check provider terms before connecting a subscription.** Manifest's [own blog post](https://manifest.build/blog/banned-from-chatgpt-subscriptions/) says subscriptions are personal, sharing one breaks OpenAI's terms and Anthropic has narrowed its subscriptions to first-party apps."
        ]
      },
      overview: {
        id: "what-is",
        title: "What Is Manifest LLM Gateway?",
        content: [
          "**Manifest is a proxy with a dashboard: your software sends a request to it, and it passes the request to a model you connected.** The project counts 700+ models through 34 built-in provider connections plus custom endpoints.",
          "Since release 6.37.0, provider and model lists come from Manifest's model catalog, so new models appear without an upgrade."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The quickest route is one install command that starts the gateway and its database in Docker.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[manifest.build](https://manifest.build/)"
          },
          {
            Option: "Install script (macOS, Linux)",
            "How to get it": "`bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`"
          },
          {
            Option: "Docker Compose or docker run",
            "How to get it": "[Self-hosting guide](https://manifest.build/docs/self-hosted); Windows commands for docker run are listed there"
          },
          {
            Option: "First start",
            "How to get it": "Open `http://localhost:2099`; the first account becomes the admin"
          },
          {
            Option: "Source code",
            "How to get it": "[mnfst/manifest](https://github.com/mnfst/manifest), MIT licence"
          },
          {
            Option: "Price",
            "How to get it": "Self-hosted: free. Manifest Cloud is closed to new accounts"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[manifest.build/privacy](https://manifest.build/privacy/)"
          }
        ],
        note: "A terminal and Docker are needed. The compose file listens only on 127.0.0.1 by default; the plain `docker run` example publishes port 2099 without that restriction. The old npm self-hosting route is no longer supported."
      },
      setup: {
        id: "setup",
        title: "Setup Steps",
        content: "**From install to first request takes five steps.**",
        numberedItems: [
          "With Docker and Compose v2 installed, run `bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`. You can download and read the script first.",
          "Open `http://localhost:2099` and create the admin account.",
          "Connect a provider under Providers: an API key, a subscription, or Ollama, LM Studio or llama.cpp under Local.",
          "Create a key for your agent and copy it; it starts with `mnfst_`.",
          "Point your tool at `http://localhost:2099/v1` with that key and use the model name `auto`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: "**The gateway runs no model, so a GPU matters only for your model server.**",
        items: [
          "Docker with Compose v2, and curl for the install script.",
          "Images for linux/amd64 and linux/arm64.",
          "PostgreSQL, included in the bundled compose file.",
          "Disk space for request recordings, if logging is on."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**The self-hosted gateway reaches model servers on your machine or LAN.**",
        items: [
          "Ollama: built-in tile, reached at `http://host.docker.internal:11434`; set `OLLAMA_HOST` for another machine.",
          "LM Studio: start its server bound to `0.0.0.0` on port 1234, which also makes it reachable from your network.",
          "llama.cpp: run `llama-server` with `--host 0.0.0.0 --port 8080`.",
          "vLLM and other OpenAI-compatible servers: add them as custom providers."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        items: [
          "**One endpoint.** OpenAI-compatible, with Anthropic-compatible connections also documented.",
          "**Local models.** Ollama, LM Studio and llama.cpp have built-in tiles.",
          "**Routing and fallback.** Rules per key, with another model taking over when one fails.",
          "**Cost control.** Spend tracking, limits, notifications and tags on keys.",
          "**Organisation features.** The website says single sign-on, roles and audit logs are set up by the Manifest team for an organisation, so do not assume they are in the free install."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Typical ways to use it.**",
        items: [
          "Send `\"model\": \"auto\"` and let your routing rules choose.",
          "Set a fallback model for when a request fails.",
          "Tag keys by user, project or client to split spend and cap budgets.",
          "Open the request log to see which model answered and what it cost."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Points from the Docker guide and release notes.**",
        items: [
          "A `BETTER_AUTH_URL` that differs from the address in your browser gives \"Invalid origin\".",
          "Set `MANIFEST_ENCRYPTION_KEY` before first boot; if the secret changes later, old recordings can no longer be decrypted.",
          "A PostgreSQL dump does not include request recordings; back up their volume too.",
          "With `docker run`, keep `PORT=2099`, or the image listens on 3001.",
          "Releases before 6.35.4 dropped hosted tools such as web search for custom Responses API providers ([issue](https://github.com/mnfst/manifest/issues/3218)); update."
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
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium (MIT)",
            "Key difference": "Proxy and Python library for many provider APIs, with a separate enterprise licence"
          },
          {
            App: "[New API](/power-local-llm/new-api-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free (AGPL-3.0)",
            "Key difference": "Key distribution and billing features for serving several users"
          },
          {
            App: "[Olla](/power-local-llm/olla-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free (Apache-2.0)",
            "Key difference": "Lightweight proxy in front of your own model servers, without client login"
          }
        ],
        note: "Choose by the job: subscriptions and spend limits point to Manifest, a code library to LiteLLM, handing out keys inside a team to New API, and several local servers to Olla."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Manifest need a GPU?",
            a: "No model runs inside the gateway. A GPU matters only for the local model server you connect to it."
          },
          {
            q: "Can I sign up for Manifest Cloud?",
            a: "No. Since release 6.38.0 the cloud no longer accepts new accounts; existing accounts sign in as before, and new users self-host."
          },
          {
            q: "How long are request logs kept?",
            a: "Set `REQUEST_RECORDING_RETENTION_DAYS` to decide it yourself: the documentation says 365 days, while the code keeps self-hosted recordings forever when the variable is unset."
          },
          {
            q: "Who is responsible for provider charges?",
            a: "The terms say you are: you connect your own keys or subscriptions and follow each provider's rules."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Manifest suits people who mix local models with paid APIs and want spending limits and readable logs on their own server. Plan for the stored prompts: set retention, switch off outbound calls you do not want and check provider terms. To only spread requests over your own machines, a smaller proxy is enough."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Manifest website](https://manifest.build/) and [legal notice](https://manifest.build/legal-notice/), read 1 January 2027",
          "[GitHub repository](https://github.com/mnfst/manifest): README, Docker guide, configuration code, changelog, release 6.38.1 (31 December 2026)",
          "[Privacy policy](https://manifest.build/privacy/) and [Terms of Service](https://manifest.build/terms/)",
          "[Request logs](https://manifest.build/docs/request-logs), [telemetry](https://manifest.build/docs/reference/telemetry) and [environment variables](https://manifest.build/docs/reference/environment-variables) documentation"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LiteLLM Review](/power-local-llm/litellm-review) — a widely used multi-provider proxy",
          "[New API Review](/power-local-llm/new-api-review) — a gateway with user and quota management",
          "[Olla Review](/power-local-llm/olla-review) — a proxy for your own inference servers",
          "[Local AI App Directory](/directory) — browse more local AI tools"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Manifest Review: Self-Hosted LLM Gateway for Local Models",
      description: "Manifest review: one self-hosted address for local models, API keys and subscriptions. Docker setup, local servers, request logs and retention.",
      url: "https://www.promptquorum.com/power-local-llm/manifest-llm-gateway-review",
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
      about: [
        {
          "@type": "Thing",
          name: "Manifest LLM Gateway"
        },
        {
          "@type": "Thing",
          name: "LLM gateway"
        },
        {
          "@type": "Thing",
          name: "Self-hosting"
        },
        {
          "@type": "Thing",
          name: "Buddyweb"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/manifest-llm-gateway-review"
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
          name: "Manifest LLM Gateway Review",
          item: "https://www.promptquorum.com/power-local-llm/manifest-llm-gateway-review"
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
    title: "Manifest Rezension: eigenes LLM-Gateway für lokale Modelle",
    seoTitle: "Manifest Rezension: eigenes LLM-Gateway für lokale Modelle",
    intro: "[Manifest](https://manifest.build/), auch Manifest LLM Gateway genannt, ist ein Open-Source-Gateway von Buddyweb SARL in Paris. Neueste Version ist 6.38.1 vom 31. Dezember 2026.",
    metaDescription: "Manifest Rezension: eine selbst gehostete Adresse für lokale Modelle, API-Schlüssel und Abos. Docker-Einrichtung, lokale Server, Protokolle und Fristen.",
    twitterDescription: "Manifest Rezension: eine selbst gehostete Adresse für lokale Modelle, API-Schlüssel und Abos. Docker-Einrichtung, lokale Server, Protokolle und Fristen.",
    audience: "Für alle, die lokale Modelle neben bezahlten APIs nutzen und eine Adresse, Ausgabenlimits und Protokolle auf dem eigenen Server wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Manifest LLM Gateway Test",
    targetKeywords: [
      "manifest llm gateway",
      "manifest.build",
      "llm gateway selbst hosten",
      "llm router ollama",
      "manifest llm router"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Manifest ist ein kostenloses LLM-Gateway unter MIT-Lizenz, das Sie per Docker betreiben und das lokale Modelle, API-Schlüssel und KI-Abos hinter eine OpenAI-kompatible Adresse legt.** **Anfrageprotokolle sind für neue Schlüssel aktiv; legen Sie die Aufbewahrungsfrist fest, bevor Sie Privates senden.**",
    quickAnswerTop: {
      de: {
        question: "Kann Manifest lokale Modelle ansprechen?",
        answer: "Ja: Das selbst gehostete Gateway arbeitet mit Ollama, LM Studio, llama.cpp und jedem OpenAI-kompatiblen Server auf Ihrem Rechner oder im Netz.",
        bullets: [
          "Selbst gehostet kostenlos unter MIT-Lizenz.",
          "Benötigt Docker; die Compose-Datei enthält PostgreSQL.",
          "Neueste Version: 6.38.1 vom 31. Dezember 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Manifest LLM Gateway?",
        anchor: "what-is"
      },
      {
        label: "Bezug und Installation",
        anchor: "get-it"
      },
      {
        label: "Einrichtung in Schritten",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Wichtige Funktionen",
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
            text: "Manifest LLM Gateway ist ein quelloffener Server, der KI-Anfragen Ihrer Agenten und Apps annimmt und jede an ein gewähltes Modell weiterleitet."
          },
          {
            type: "plain-terms",
            text: "Ihre Werkzeuge sprechen eine Adresse auf Ihrem Rechner an; das Gateway entscheidet, ob ein lokales Modell oder ein Cloud-Anbieter antwortet, und hält die Nutzung fest."
          }
        ],
        items: [
          "Neueste Version: 6.38.1 vom 31. Dezember 2026.",
          "Routing: eigene Regeln, Ausweichmodelle bei Fehlern, Ausgabenlimits und der Modellname „auto“, bei dem das Gateway wählt.",
          "Protokolle: Neue Schlüssel zeichnen vollständige Anfragen und Antworten auf, sofern Sie das nicht abschalten.",
          "Ausgehende Aufrufe: Modellkatalog, Abkündigungsliste und anonymer Nutzungsbericht laufen, bis Sie sie abschalten.",
          "Manifest Cloud nimmt keine neuen Konten mehr an; der Einstieg führt über Selbsthosting."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind offizielle Seiten, Dokumentation und Quelldateien, gelesen am 1. Januar 2027. PromptQuorum hat das Gateway nicht betrieben; Routing-Qualität, Tempo und Einsparungen sind nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Aufbewahrung festlegen.** [Datenschutzerklärung](https://manifest.build/privacy/) und [Seite zu Umgebungsvariablen](https://manifest.build/docs/reference/environment-variables) nennen 365 Tage, der [Code](https://github.com/mnfst/manifest/blob/main/packages/backend/src/database/request-recording-retention.service.ts) behält Aufzeichnungen einer selbst gehosteten Installation jedoch dauerhaft, wenn `REQUEST_RECORDING_RETENTION_DAYS` nicht gesetzt ist. Setzen Sie den Wert selbst.",
          "**Protokollierung je Schlüssel entscheiden.** Laut [Dokumentation](https://manifest.build/docs/request-logs) ist sie für neue Schlüssel aktiv, und die Aufzeichnungen enthalten Eingaben und Antworten.",
          "**Unerwünschte ausgehende Aufrufe abschalten.** Die [Docker-Anleitung](https://github.com/mnfst/manifest/blob/main/docker/DOCKER_README.md) nennt `MODEL_CATALOG_DISABLED`, `MODEL_DEPRECATIONS_DISABLED` und `MANIFEST_TELEMETRY_DISABLED`; der Nutzungsbericht enthält nur Summen.",
          "**Autofix kennen.** Es sendet fehlgeschlagene Anfragen samt Nachrichteninhalt an Manifest. Beim Selbsthosting ist es standardmäßig aus. In der Cloud, die Bestandskonten weiterhin nutzen, ist es laut [Datenschutzerklärung](https://manifest.build/privacy/) standardmäßig aktiv.",
          "**Vor dem Verbinden eines Abos die Anbieterbedingungen prüfen.** Der [eigene Blogbeitrag von Manifest](https://manifest.build/blog/banned-from-chatgpt-subscriptions/) sagt, Abos seien persönlich, das Teilen verstoße gegen die Bedingungen von OpenAI und Anthropic habe seine Abos auf eigene Apps eingeschränkt."
        ]
      },
      overview: {
        id: "what-is",
        title: "Was ist Manifest LLM Gateway?",
        content: [
          "**Manifest ist ein Proxy mit Dashboard: Ihre Software schickt eine Anfrage, und er reicht sie an ein verbundenes Modell weiter.** Das Projekt nennt 700+ Modelle über 34 eingebaute Anbieteranbindungen und eigene Endpunkte.",
          "Seit Version 6.37.0 stammen Anbieter- und Modelllisten aus dem Modellkatalog von Manifest, sodass neue Modelle ohne Update erscheinen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Installation",
        content: [
          "**Der schnellste Weg ist ein Installationsbefehl, der Gateway und Datenbank in Docker startet.**"
        ],
        columns: [
          "Option",
          "So geht es"
        ],
        rows: [
          {
            Option: "Website",
            "So geht es": "[manifest.build](https://manifest.build/)"
          },
          {
            Option: "Installationsskript (macOS, Linux)",
            "So geht es": "`bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`"
          },
          {
            Option: "Docker Compose oder docker run",
            "So geht es": "[Anleitung zum Selbsthosting](https://manifest.build/docs/self-hosted); dort stehen auch Windows-Befehle für docker run"
          },
          {
            Option: "Erster Start",
            "So geht es": "`http://localhost:2099` öffnen; das erste Konto wird Administrator"
          },
          {
            Option: "Quellcode",
            "So geht es": "[mnfst/manifest](https://github.com/mnfst/manifest), MIT-Lizenz"
          },
          {
            Option: "Preis",
            "So geht es": "Selbsthosting: kostenlos. Manifest Cloud nimmt keine neuen Konten an"
          },
          {
            Option: "Datenschutzerklärung",
            "So geht es": "[manifest.build/privacy](https://manifest.build/privacy/)"
          }
        ],
        note: "Nötig sind Terminal und Docker. Die Compose-Datei lauscht standardmäßig nur auf 127.0.0.1; das einfache `docker run`-Beispiel veröffentlicht Port 2099 ohne diese Beschränkung. Der alte npm-Weg wird nicht mehr unterstützt."
      },
      setup: {
        id: "setup",
        title: "Einrichtung in Schritten",
        content: "**Von der Installation zur ersten Anfrage sind es fünf Schritte.**",
        numberedItems: [
          "Mit Docker und Compose v2 `bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)` ausführen. Das Skript lässt sich vorher herunterladen und lesen.",
          "`http://localhost:2099` öffnen und das Administratorkonto anlegen.",
          "Unter Providers einen Anbieter verbinden: API-Schlüssel, Abo oder unter Local Ollama, LM Studio bzw. llama.cpp.",
          "Einen Schlüssel für Ihren Agenten anlegen und kopieren; er beginnt mit `mnfst_`.",
          "Ihr Werkzeug mit diesem Schlüssel auf `http://localhost:2099/v1` richten und den Modellnamen `auto` verwenden."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardwareanforderungen",
        content: "**Das Gateway rechnet kein Modell; eine GPU zählt nur für Ihren Modellserver.**",
        items: [
          "Docker mit Compose v2 sowie curl für das Installationsskript.",
          "Images für linux/amd64 und linux/arm64.",
          "PostgreSQL, in der Compose-Datei enthalten.",
          "Speicherplatz für Aufzeichnungen, wenn die Protokollierung aktiv ist."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Das selbst gehostete Gateway erreicht Modellserver auf Ihrem Rechner oder im LAN.**",
        items: [
          "Ollama: eingebaute Kachel über `http://host.docker.internal:11434`; für einen anderen Rechner `OLLAMA_HOST` setzen.",
          "LM Studio: Server an `0.0.0.0` auf Port 1234 starten; damit ist er auch aus dem Netz erreichbar.",
          "llama.cpp: `llama-server` mit `--host 0.0.0.0 --port 8080` starten.",
          "vLLM und andere OpenAI-kompatible Server als eigene Anbieter hinzufügen."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        items: [
          "**Ein Endpunkt.** OpenAI-kompatibel; Anthropic-kompatible Anbindungen sind ebenfalls dokumentiert.",
          "**Lokale Modelle.** Ollama, LM Studio und llama.cpp haben eingebaute Kacheln.",
          "**Routing und Fallback.** Regeln je Schlüssel; fällt ein Modell aus, übernimmt ein anderes.",
          "**Kostenkontrolle.** Ausgabenverfolgung, Limits, Benachrichtigungen und Markierungen an Schlüsseln.",
          "**Funktionen für Organisationen.** Laut Website richtet das Manifest-Team Single Sign-on, Rollen und Audit-Logs für Organisationen ein; setzen Sie sie nicht in der freien Installation voraus."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Typische Nutzung.**",
        items: [
          "`\"model\": \"auto\"` senden und die Routing-Regeln wählen lassen.",
          "Ein Ausweichmodell für fehlgeschlagene Anfragen festlegen.",
          "Schlüssel nach Nutzer, Projekt oder Kunde markieren, um Kosten aufzuteilen und Budgets zu deckeln.",
          "Im Anfrageprotokoll sehen, welches Modell geantwortet hat und was es kostete."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Hinweise aus Docker-Anleitung und Release Notes.**",
        items: [
          "Weicht `BETTER_AUTH_URL` von der Adresse im Browser ab, erscheint „Invalid origin“.",
          "`MANIFEST_ENCRYPTION_KEY` vor dem ersten Start setzen; ändert sich das Geheimnis später, lassen sich alte Aufzeichnungen nicht mehr entschlüsseln.",
          "Ein PostgreSQL-Dump enthält die Aufzeichnungen nicht; sichern Sie auch deren Volume.",
          "Bei `docker run` `PORT=2099` beibehalten, sonst lauscht das Image auf 3001.",
          "Vor 6.35.4 gingen gehostete Werkzeuge wie die Websuche bei eigenen Responses-API-Anbietern verloren ([Issue](https://github.com/mnfst/manifest/issues/3218)); aktualisieren."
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
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[LiteLLM](/de/power-local-llm/litellm-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium (MIT)",
            "Wichtigster Unterschied": "Proxy und Python-Bibliothek für viele Anbieter-APIs, mit separater Enterprise-Lizenz"
          },
          {
            App: "[New API](/de/power-local-llm/new-api-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos (AGPL-3.0)",
            "Wichtigster Unterschied": "Schlüsselvergabe und Abrechnung für mehrere Nutzer"
          },
          {
            App: "[Olla](/de/power-local-llm/olla-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos (Apache-2.0)",
            "Wichtigster Unterschied": "Schlanker Proxy vor eigenen Modellservern, ohne Client-Anmeldung"
          }
        ],
        note: "Nach Aufgabe wählen: Abos und Ausgabenlimits sprechen für Manifest, eine Programmbibliothek für LiteLLM, Schlüsselverteilung im Team für New API, mehrere lokale Server für Olla."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Braucht Manifest eine GPU?",
            a: "Im Gateway läuft kein Modell. Eine GPU zählt nur für den lokalen Modellserver, den Sie anbinden."
          },
          {
            q: "Kann ich mich bei Manifest Cloud registrieren?",
            a: "Nein. Seit Version 6.38.0 nimmt die Cloud keine neuen Konten an; bestehende Konten melden sich wie bisher an, neue Nutzer hosten selbst."
          },
          {
            q: "Wie lange bleiben Anfrageprotokolle erhalten?",
            a: "Das legen Sie mit `REQUEST_RECORDING_RETENTION_DAYS` fest: Die Dokumentation nennt 365 Tage, der Code behält selbst gehostete Aufzeichnungen ohne diese Variable dauerhaft."
          },
          {
            q: "Wer haftet für Anbieterkosten?",
            a: "Laut Nutzungsbedingungen Sie selbst: Sie verbinden eigene Schlüssel oder Abos und halten die Regeln jedes Anbieters ein."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Manifest passt zu allen, die lokale Modelle mit bezahlten APIs mischen und Ausgabenlimits und lesbare Protokolle auf eigenem Server wollen. Planen Sie die gespeicherten Eingaben ein: Frist setzen, unerwünschte Aufrufe abschalten und Anbieterbedingungen prüfen. Wer nur Anfragen auf eigene Rechner verteilen will, kommt mit einem kleineren Proxy aus."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website von Manifest](https://manifest.build/) und [rechtliche Angaben](https://manifest.build/legal-notice/), gelesen am 1. Januar 2027",
          "[GitHub-Repository](https://github.com/mnfst/manifest): README, Docker-Anleitung, Konfigurationscode, Änderungsprotokoll, Version 6.38.1 (31. Dezember 2026)",
          "[Datenschutzerklärung](https://manifest.build/privacy/) und [Nutzungsbedingungen](https://manifest.build/terms/)",
          "Dokumentation zu [Anfrageprotokollen](https://manifest.build/docs/request-logs), [Telemetrie](https://manifest.build/docs/reference/telemetry) und [Umgebungsvariablen](https://manifest.build/docs/reference/environment-variables)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[LiteLLM Rezension](/de/power-local-llm/litellm-review) — verbreiteter Proxy für viele Anbieter",
          "[New API Rezension](/de/power-local-llm/new-api-review) — Gateway mit Nutzer- und Kontingentverwaltung",
          "[Olla Rezension](/de/power-local-llm/olla-review) — Proxy für eigene Inferenzserver",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI"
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
    title: "Manifest Avis : votre passerelle LLM pour modèles locaux",
    seoTitle: "Manifest Avis : votre passerelle LLM pour modèles locaux",
    intro: "[Manifest](https://manifest.build/), aussi appelée Manifest LLM Gateway, est une passerelle open source de Buddyweb SARL à Paris. La dernière version est la 6.38.1 du 31 décembre 2026.",
    metaDescription: "Avis Manifest : une seule adresse pour modèles locaux, clés API et abonnements. Installation avec Docker, serveurs locaux, journaux et conservation.",
    twitterDescription: "Avis Manifest : une seule adresse pour modèles locaux, clés API et abonnements. Installation avec Docker, serveurs locaux, journaux et conservation.",
    audience: "Pour qui combine modèles locaux et API payantes et veut une adresse unique, des plafonds de dépense et des journaux sur son serveur.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Manifest LLM Gateway avis",
    targetKeywords: [
      "manifest llm gateway",
      "manifest.build",
      "passerelle llm auto-hébergée",
      "routeur llm ollama",
      "manifest routeur llm"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Manifest est une passerelle LLM gratuite sous licence MIT, lancée avec Docker, qui réunit modèles locaux, clés API et abonnements IA derrière une adresse compatible OpenAI.** **Les journaux de requêtes sont actifs pour les nouvelles clés : fixez leur durée de conservation avant d’envoyer des données privées.**",
    quickAnswerTop: {
      fr: {
        question: "Manifest peut-il utiliser des modèles locaux ?",
        answer: "Oui : la passerelle auto-hébergée fonctionne avec Ollama, LM Studio, llama.cpp et tout serveur compatible OpenAI sur votre machine ou votre réseau.",
        bullets: [
          "Auto-hébergée gratuitement sous licence MIT.",
          "Il faut Docker ; le fichier Compose inclut PostgreSQL.",
          "Dernière version : 6.38.1 du 31 décembre 2026."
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
        label: "Avant d'installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que Manifest LLM Gateway ?",
        anchor: "what-is"
      },
      {
        label: "Obtenir l'outil",
        anchor: "get-it"
      },
      {
        label: "Installation pas à pas",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions principales",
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
            text: "Manifest LLM Gateway est un serveur open source qui reçoit les requêtes IA de vos agents et applications et les transmet au modèle choisi."
          },
          {
            type: "plain-terms",
            text: "Vos outils visent une seule adresse sur votre machine ; la passerelle décide si un modèle local ou un fournisseur cloud répond et enregistre l’usage."
          }
        ],
        items: [
          "Dernière version : 6.38.1 du 31 décembre 2026.",
          "Routage : règles personnalisées, modèles de repli, plafonds de dépense et le nom de modèle « auto » qui laisse choisir la passerelle.",
          "Journaux : les nouvelles clés enregistrent requêtes et réponses complètes tant que vous ne désactivez pas l’option.",
          "Appels sortants : catalogue de modèles, liste des retraits et rapport d’usage anonyme restent actifs jusqu’à désactivation.",
          "Manifest Cloud n’accepte plus de nouveaux comptes : l’accès passe par l’auto-hébergement."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après les pages officielles, la documentation et le code lus le 1 janvier 2027. PromptQuorum n’a pas exécuté la passerelle : qualité du routage, vitesse et économies ne sont pas évaluées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer",
        items: [
          "**Fixez la conservation.** La [politique de confidentialité](https://manifest.build/privacy/) et la [page des variables](https://manifest.build/docs/reference/environment-variables) indiquent 365 jours, mais le [code](https://github.com/mnfst/manifest/blob/main/packages/backend/src/database/request-recording-retention.service.ts) garde indéfiniment les enregistrements d’une installation auto-hébergée si `REQUEST_RECORDING_RETENTION_DAYS` n’est pas défini. Définissez-le vous-même.",
          "**Choisissez la journalisation par clé.** Selon la [documentation](https://manifest.build/docs/request-logs), elle est active pour les nouvelles clés, et les enregistrements contiennent vos requêtes et les réponses.",
          "**Coupez les appels sortants non souhaités.** Le [guide Docker](https://github.com/mnfst/manifest/blob/main/docker/DOCKER_README.md) cite `MODEL_CATALOG_DISABLED`, `MODEL_DEPRECATIONS_DISABLED` et `MANIFEST_TELEMETRY_DISABLED` ; le rapport d’usage ne contient que des agrégats.",
          "**Connaissez Autofix.** Il envoie à Manifest les requêtes en échec, contenu des messages compris. Il est désactivé par défaut en auto-hébergement. Dans le cloud, que les comptes existants utilisent toujours, il est activé par défaut, selon la [politique de confidentialité](https://manifest.build/privacy/).",
          "**Vérifiez les conditions du fournisseur avant de relier un abonnement.** Le [billet de Manifest](https://manifest.build/blog/banned-from-chatgpt-subscriptions/) indique que les abonnements sont personnels, que les partager enfreint les conditions d’OpenAI et qu’Anthropic a restreint les siens à ses propres applications."
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu'est-ce que Manifest LLM Gateway ?",
        content: [
          "**Manifest est un proxy avec tableau de bord : votre logiciel lui envoie une requête, qu’il transmet à un modèle connecté.** Le projet annonce plus de 700 modèles via 34 connexions de fournisseurs intégrées et des points d’accès personnalisés.",
          "Depuis la version 6.37.0, les listes de fournisseurs et de modèles viennent du catalogue de Manifest : les nouveaux modèles apparaissent sans mise à jour."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir l'outil",
        content: [
          "**La voie la plus rapide est une commande d’installation qui lance la passerelle et sa base de données dans Docker.**"
        ],
        columns: [
          "Option",
          "Comment faire"
        ],
        rows: [
          {
            Option: "Site officiel",
            "Comment faire": "[manifest.build](https://manifest.build/)"
          },
          {
            Option: "Script d’installation (macOS, Linux)",
            "Comment faire": "`bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`"
          },
          {
            Option: "Docker Compose ou docker run",
            "Comment faire": "[Guide d’auto-hébergement](https://manifest.build/docs/self-hosted) ; les commandes Windows pour docker run y figurent"
          },
          {
            Option: "Premier démarrage",
            "Comment faire": "Ouvrez `http://localhost:2099` ; le premier compte devient administrateur"
          },
          {
            Option: "Code source",
            "Comment faire": "[mnfst/manifest](https://github.com/mnfst/manifest), licence MIT"
          },
          {
            Option: "Prix",
            "Comment faire": "Auto-hébergement : gratuit. Manifest Cloud n’accepte plus de nouveaux comptes"
          },
          {
            Option: "Politique de confidentialité",
            "Comment faire": "[manifest.build/privacy](https://manifest.build/privacy/)"
          }
        ],
        note: "Il faut un terminal et Docker. Le fichier Compose n’écoute par défaut que sur 127.0.0.1 ; l’exemple `docker run` publie le port 2099 sans cette restriction. L’ancienne voie npm n’est plus prise en charge."
      },
      setup: {
        id: "setup",
        title: "Installation pas à pas",
        content: "**De l’installation à la première requête, cinq étapes.**",
        numberedItems: [
          "Avec Docker et Compose v2, lancez `bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`. Vous pouvez d’abord télécharger et lire le script.",
          "Ouvrez `http://localhost:2099` et créez le compte administrateur.",
          "Reliez un fournisseur dans Providers : clé API, abonnement, ou Ollama, LM Studio ou llama.cpp sous Local.",
          "Créez et copiez une clé pour votre agent ; elle commence par `mnfst_`.",
          "Pointez votre outil vers `http://localhost:2099/v1` avec cette clé et le nom de modèle `auto`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle",
        content: "**La passerelle n’exécute aucun modèle : le GPU ne compte que pour votre serveur de modèles.**",
        items: [
          "Docker avec Compose v2, et curl pour le script d’installation.",
          "Images pour linux/amd64 et linux/arm64.",
          "PostgreSQL, inclus dans le fichier Compose.",
          "De l’espace disque pour les enregistrements si la journalisation est active."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: "**La passerelle auto-hébergée joint les serveurs de modèles de votre machine ou de votre réseau.**",
        items: [
          "Ollama : tuile intégrée via `http://host.docker.internal:11434` ; définissez `OLLAMA_HOST` pour une autre machine.",
          "LM Studio : lancez son serveur sur `0.0.0.0`, port 1234, ce qui le rend aussi accessible depuis le réseau.",
          "llama.cpp : lancez `llama-server` avec `--host 0.0.0.0 --port 8080`.",
          "vLLM et autres serveurs compatibles OpenAI : ajoutez-les comme fournisseurs personnalisés."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        items: [
          "**Un seul point d’accès.** Compatible OpenAI ; des connexions compatibles Anthropic sont aussi documentées.",
          "**Modèles locaux.** Ollama, LM Studio et llama.cpp ont des tuiles intégrées.",
          "**Routage et repli.** Règles par clé ; un autre modèle prend le relais en cas d’échec.",
          "**Maîtrise des coûts.** Suivi des dépenses, plafonds, alertes et étiquettes sur les clés.",
          "**Fonctions pour les organisations.** Le site indique que l’équipe Manifest met en place authentification unique, rôles et journaux d’audit ; ne les supposez pas présents dans l’installation gratuite."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: "**Usages courants.**",
        items: [
          "Envoyez `\"model\": \"auto\"` et laissez les règles de routage choisir.",
          "Définissez un modèle de repli en cas d’échec.",
          "Étiquetez les clés par utilisateur, projet ou client pour répartir et plafonner les dépenses.",
          "Consultez le journal pour voir quel modèle a répondu et à quel coût."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Points tirés du guide Docker et des notes de version.**",
        items: [
          "Un `BETTER_AUTH_URL` différent de l’adresse du navigateur donne « Invalid origin ».",
          "Définissez `MANIFEST_ENCRYPTION_KEY` avant le premier démarrage ; si le secret change ensuite, les anciens enregistrements ne se déchiffrent plus.",
          "Un export PostgreSQL ne contient pas les enregistrements : sauvegardez aussi leur volume.",
          "Avec `docker run`, gardez `PORT=2099`, sinon l’image écoute sur 3001.",
          "Avant la 6.35.4, les outils hébergés comme la recherche web étaient perdus avec les fournisseurs Responses API personnalisés ([ticket](https://github.com/mnfst/manifest/issues/3218)) : mettez à jour."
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
          "Différence principale"
        ],
        rows: [
          {
            Application: "[LiteLLM](/fr/power-local-llm/litellm-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium (MIT)",
            "Différence principale": "Proxy et bibliothèque Python pour de nombreuses API, avec licence entreprise séparée"
          },
          {
            Application: "[New API](/fr/power-local-llm/new-api-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit (AGPL-3.0)",
            "Différence principale": "Distribution de clés et facturation pour plusieurs utilisateurs"
          },
          {
            Application: "[Olla](/fr/power-local-llm/olla-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit (Apache-2.0)",
            "Différence principale": "Proxy léger devant vos serveurs de modèles, sans connexion client"
          }
        ],
        note: "Choisissez selon le besoin : abonnements et plafonds orientent vers Manifest, une bibliothèque de code vers LiteLLM, la distribution de clés en équipe vers New API, plusieurs serveurs locaux vers Olla."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Manifest a-t-il besoin d’un GPU ?",
            a: "Aucun modèle ne tourne dans la passerelle. Le GPU ne compte que pour le serveur de modèles que vous y reliez."
          },
          {
            q: "Puis-je créer un compte Manifest Cloud ?",
            a: "Non. Depuis la 6.38.0, le cloud n’accepte plus de nouveaux comptes ; les comptes existants se connectent comme avant et les nouveaux utilisateurs auto-hébergent."
          },
          {
            q: "Combien de temps les journaux sont-ils conservés ?",
            a: "Fixez-le avec `REQUEST_RECORDING_RETENTION_DAYS` : la documentation indique 365 jours, tandis que le code garde indéfiniment les enregistrements auto-hébergés si la variable est absente."
          },
          {
            q: "Qui paie les frais des fournisseurs ?",
            a: "Selon les conditions, vous : vous reliez vos propres clés ou abonnements et suivez les règles de chaque fournisseur."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Manifest convient à ceux qui mêlent modèles locaux et API payantes et veulent des plafonds de dépense et des journaux lisibles sur leur propre serveur. Prévoyez les requêtes stockées : fixez la durée, coupez les appels non souhaités et vérifiez les conditions des fournisseurs. Pour seulement répartir des requêtes entre vos machines, un proxy plus petit suffit."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Manifest](https://manifest.build/fr/) et [mentions légales](https://manifest.build/fr/mentions-legales/), lus le 1 janvier 2027",
          "[Dépôt GitHub](https://github.com/mnfst/manifest) : README, guide Docker, code de configuration, journal des modifications, version 6.38.1 (31 décembre 2026)",
          "[Politique de confidentialité](https://manifest.build/privacy/) et [conditions d’utilisation](https://manifest.build/terms/)",
          "Documentation des [journaux de requêtes](https://manifest.build/docs/request-logs), de la [télémétrie](https://manifest.build/docs/reference/telemetry) et des [variables d’environnement](https://manifest.build/docs/reference/environment-variables)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur LiteLLM](/fr/power-local-llm/litellm-review) — un proxy multi-fournisseurs répandu",
          "[Avis sur New API](/fr/power-local-llm/new-api-review) — une passerelle avec utilisateurs et quotas",
          "[Avis sur Olla](/fr/power-local-llm/olla-review) — un proxy pour vos serveurs d’inférence",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale"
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
    title: "Manifest Reseña: tu pasarela LLM para modelos locales",
    seoTitle: "Manifest Reseña: tu pasarela LLM para modelos locales",
    intro: "[Manifest](https://manifest.build/), también llamada Manifest LLM Gateway, es una pasarela de código abierto de Buddyweb SARL, en París. La versión más reciente es la 6.38.1, del 31 de diciembre de 2026.",
    metaDescription: "Reseña de Manifest: una sola dirección para modelos locales, claves API y suscripciones. Instalación con Docker, servidores locales y registros.",
    twitterDescription: "Reseña de Manifest: una sola dirección para modelos locales, claves API y suscripciones. Instalación con Docker, servidores locales y registros.",
    audience: "Para quien usa modelos locales junto a API de pago y quiere una dirección, límites de gasto y registros en su propio servidor.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Manifest LLM Gateway opinión",
    targetKeywords: [
      "manifest llm gateway",
      "manifest.build",
      "pasarela llm autoalojada",
      "enrutador llm ollama",
      "manifest router llm"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Manifest es una pasarela LLM gratuita con licencia MIT que ejecutas con Docker y que reúne modelos locales, claves API y suscripciones de IA tras una sola dirección compatible con OpenAI.** **Los registros de peticiones están activos en las claves nuevas: fija su plazo de conservación antes de enviar datos privados.**",
    quickAnswerTop: {
      es: {
        question: "¿Puede Manifest usar modelos locales?",
        answer: "Sí: la pasarela autoalojada funciona con Ollama, LM Studio, llama.cpp y cualquier servidor compatible con OpenAI en tu equipo o tu red.",
        bullets: [
          "Gratis en autoalojamiento, con licencia MIT.",
          "Requiere Docker; el archivo Compose incluye PostgreSQL.",
          "Última versión: 6.38.1, del 31 de diciembre de 2026."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Manifest LLM Gateway?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Instalación paso a paso",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones principales",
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
            text: "Manifest LLM Gateway es un servidor de código abierto que recibe las peticiones de IA de tus agentes y aplicaciones y envía cada una al modelo elegido."
          },
          {
            type: "plain-terms",
            text: "Tus herramientas apuntan a una dirección en tu equipo y la pasarela decide si responde un modelo local o un proveedor en la nube, dejando constancia del uso."
          }
        ],
        items: [
          "Última versión: 6.38.1, del 31 de diciembre de 2026.",
          "Enrutamiento: reglas propias, modelos de respaldo, límites de gasto y el nombre de modelo «auto» para que elija la pasarela.",
          "Registros: las claves nuevas guardan peticiones y respuestas completas mientras no lo desactives.",
          "Llamadas salientes: catálogo de modelos, lista de retiradas e informe de uso anónimo siguen activos hasta que los apagues.",
          "Manifest Cloud ya no admite cuentas nuevas, así que la vía es el autoalojamiento."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en páginas oficiales, documentación y código leídos el 1 de enero de 2027. PromptQuorum no ha ejecutado la pasarela, así que no se valoran la calidad del enrutamiento, la velocidad ni el ahorro."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Fija la conservación.** La [política de privacidad](https://manifest.build/privacy/) y la [página de variables](https://manifest.build/docs/reference/environment-variables) indican 365 días, pero el [código](https://github.com/mnfst/manifest/blob/main/packages/backend/src/database/request-recording-retention.service.ts) conserva indefinidamente las grabaciones de una instalación propia si no se define `REQUEST_RECORDING_RETENTION_DAYS`. Defínela tú.",
          "**Decide el registro por clave.** Según la [documentación](https://manifest.build/docs/request-logs), está activo en las claves nuevas y las grabaciones contienen tus peticiones y las respuestas.",
          "**Apaga las llamadas salientes que no quieras.** La [guía de Docker](https://github.com/mnfst/manifest/blob/main/docker/DOCKER_README.md) cita `MODEL_CATALOG_DISABLED`, `MODEL_DEPRECATIONS_DISABLED` y `MANIFEST_TELEMETRY_DISABLED`; el informe de uso solo lleva cifras agregadas.",
          "**Conoce Autofix.** Envía a Manifest las peticiones fallidas, con el contenido de los mensajes. En autoalojamiento está desactivado por defecto. En la nube, que las cuentas existentes siguen usando, está activado por defecto, según la [política de privacidad](https://manifest.build/privacy/).",
          "**Revisa las condiciones del proveedor antes de conectar una suscripción.** El [blog de Manifest](https://manifest.build/blog/banned-from-chatgpt-subscriptions/) dice que las suscripciones son personales, que compartirlas incumple las condiciones de OpenAI y que Anthropic ha limitado las suyas a sus propias apps."
        ]
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Manifest LLM Gateway?",
        content: [
          "**Manifest es un proxy con panel: tu software le envía una petición y él la pasa a un modelo conectado.** El proyecto cifra más de 700 modelos mediante 34 conexiones de proveedores integradas y puntos de acceso propios.",
          "Desde la versión 6.37.0, las listas de proveedores y modelos salen del catálogo de Manifest, así que los modelos nuevos aparecen sin actualizar."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**La vía más rápida es una orden de instalación que arranca la pasarela y su base de datos en Docker.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[manifest.build](https://manifest.build/)"
          },
          {
            "Opción": "Script de instalación (macOS, Linux)",
            "Cómo obtenerlo": "`bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`"
          },
          {
            "Opción": "Docker Compose o docker run",
            "Cómo obtenerlo": "[Guía de autoalojamiento](https://manifest.build/docs/self-hosted); allí están las órdenes de Windows para docker run"
          },
          {
            "Opción": "Primer arranque",
            "Cómo obtenerlo": "Abre `http://localhost:2099`; la primera cuenta es la administradora"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[mnfst/manifest](https://github.com/mnfst/manifest), licencia MIT"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Autoalojada: gratis. Manifest Cloud no admite cuentas nuevas"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[manifest.build/privacy](https://manifest.build/privacy/)"
          }
        ],
        note: "Hacen falta terminal y Docker. El archivo Compose solo escucha en 127.0.0.1 por defecto; el ejemplo de `docker run` publica el puerto 2099 sin esa restricción. La antigua vía por npm ya no se admite."
      },
      setup: {
        id: "setup",
        title: "Instalación paso a paso",
        content: "**De la instalación a la primera petición hay cinco pasos.**",
        numberedItems: [
          "Con Docker y Compose v2, ejecuta `bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`. Puedes descargar y leer antes el script.",
          "Abre `http://localhost:2099` y crea la cuenta de administrador.",
          "Conecta un proveedor en Providers: clave API, suscripción, u Ollama, LM Studio o llama.cpp en Local.",
          "Crea y copia una clave para tu agente; empieza por `mnfst_`.",
          "Apunta tu herramienta a `http://localhost:2099/v1` con esa clave y usa el nombre de modelo `auto`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**La pasarela no ejecuta modelos: la GPU solo importa para tu servidor de modelos.**",
        items: [
          "Docker con Compose v2, y curl para el script de instalación.",
          "Imágenes para linux/amd64 y linux/arm64.",
          "PostgreSQL, incluido en el archivo Compose.",
          "Espacio en disco para las grabaciones si el registro está activo."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: "**La pasarela autoalojada llega a servidores de modelos de tu equipo o tu red.**",
        items: [
          "Ollama: ficha integrada mediante `http://host.docker.internal:11434`; define `OLLAMA_HOST` para otro equipo.",
          "LM Studio: arranca su servidor en `0.0.0.0`, puerto 1234, con lo que también queda accesible desde la red.",
          "llama.cpp: ejecuta `llama-server` con `--host 0.0.0.0 --port 8080`.",
          "vLLM y otros servidores compatibles con OpenAI: añádelos como proveedores propios."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        items: [
          "**Un solo punto de acceso.** Compatible con OpenAI; también se documentan conexiones compatibles con Anthropic.",
          "**Modelos locales.** Ollama, LM Studio y llama.cpp tienen fichas integradas.",
          "**Enrutamiento y respaldo.** Reglas por clave; si un modelo falla, toma el relevo otro.",
          "**Control de costes.** Seguimiento del gasto, límites, avisos y etiquetas en las claves.",
          "**Funciones para organizaciones.** La web dice que el equipo de Manifest configura inicio de sesión único, roles y registros de auditoría; no los des por incluidos en la instalación gratuita."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Usos habituales.**",
        items: [
          "Envía `\"model\": \"auto\"` y deja que decidan tus reglas.",
          "Define un modelo de respaldo para cuando falle una petición.",
          "Etiqueta las claves por usuario, proyecto o cliente para repartir y limitar el gasto.",
          "Consulta el registro para ver qué modelo respondió y cuánto costó."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Puntos de la guía de Docker y las notas de versión.**",
        items: [
          "Un `BETTER_AUTH_URL` distinto de la dirección del navegador produce «Invalid origin».",
          "Define `MANIFEST_ENCRYPTION_KEY` antes del primer arranque; si el secreto cambia después, las grabaciones antiguas ya no se descifran.",
          "Un volcado de PostgreSQL no incluye las grabaciones: copia también su volumen.",
          "Con `docker run`, conserva `PORT=2099` o la imagen escuchará en 3001.",
          "Antes de la 6.35.4 se perdían herramientas alojadas como la búsqueda web con proveedores propios de Responses API ([incidencia](https://github.com/mnfst/manifest/issues/3218)); actualiza."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[LiteLLM](/es/power-local-llm/litellm-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium (MIT)",
            "Diferencia principal": "Proxy y biblioteca de Python para muchas API, con licencia empresarial aparte"
          },
          {
            "Aplicación": "[New API](/es/power-local-llm/new-api-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis (AGPL-3.0)",
            "Diferencia principal": "Reparto de claves y facturación para varios usuarios"
          },
          {
            "Aplicación": "[Olla](/es/power-local-llm/olla-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis (Apache-2.0)",
            "Diferencia principal": "Proxy ligero delante de tus servidores de modelos, sin inicio de sesión de clientes"
          }
        ],
        note: "Elige según la tarea: suscripciones y límites de gasto apuntan a Manifest, una biblioteca de código a LiteLLM, repartir claves en un equipo a New API y varios servidores locales a Olla."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Manifest necesita una GPU?",
            a: "En la pasarela no se ejecuta ningún modelo. La GPU solo importa para el servidor de modelos que conectes."
          },
          {
            q: "¿Puedo registrarme en Manifest Cloud?",
            a: "No. Desde la 6.38.0 la nube no admite cuentas nuevas; las existentes entran como antes y los nuevos usuarios autoalojan."
          },
          {
            q: "¿Cuánto tiempo se guardan los registros?",
            a: "Fíjalo con `REQUEST_RECORDING_RETENTION_DAYS`: la documentación dice 365 días, pero el código conserva indefinidamente las grabaciones propias si la variable no existe."
          },
          {
            q: "¿Quién responde por los cargos del proveedor?",
            a: "Según las condiciones, tú: conectas tus claves o suscripciones y cumples las normas de cada proveedor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Manifest encaja con quien mezcla modelos locales y API de pago y quiere límites de gasto y registros legibles en su propio servidor. Cuenta con las peticiones guardadas: fija el plazo, apaga las llamadas que no quieras y revisa las condiciones de los proveedores. Para solo repartir peticiones entre tus equipos, basta un proxy más pequeño."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Manifest](https://manifest.build/) y [aviso legal](https://manifest.build/legal-notice/), leídos el 1 de enero de 2027",
          "[Repositorio en GitHub](https://github.com/mnfst/manifest): README, guía de Docker, código de configuración, historial de cambios, versión 6.38.1 (31 de diciembre de 2026)",
          "[Política de privacidad](https://manifest.build/privacy/) y [condiciones del servicio](https://manifest.build/terms/)",
          "Documentación de [registros de peticiones](https://manifest.build/docs/request-logs), [telemetría](https://manifest.build/docs/reference/telemetry) y [variables de entorno](https://manifest.build/docs/reference/environment-variables)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de LiteLLM](/es/power-local-llm/litellm-review) — un proxy multiproveedor muy usado",
          "[Reseña de New API](/es/power-local-llm/new-api-review) — pasarela con usuarios y cuotas",
          "[Reseña de Olla](/es/power-local-llm/olla-review) — proxy para tus propios servidores de inferencia",
          "[Directorio de aplicaciones de IA local](/es/directory) — más herramientas de IA local"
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
    title: "Manifest Análise: seu gateway LLM para modelos locais",
    seoTitle: "Manifest Análise: seu gateway LLM para modelos locais",
    intro: "[Manifest](https://manifest.build/), também chamado Manifest LLM Gateway, é um gateway de código aberto da Buddyweb SARL, de Paris. A versão mais recente é a 6.38.1, de 31 de dezembro de 2026.",
    metaDescription: "Análise do Manifest: um só endereço para modelos locais, chaves de API e assinaturas. Instalação com Docker, servidores locais e os registros.",
    twitterDescription: "Análise do Manifest: um só endereço para modelos locais, chaves de API e assinaturas. Instalação com Docker, servidores locais e os registros.",
    audience: "Para quem usa modelos locais junto de APIs pagas e quer um endereço, limites de gasto e registros no próprio servidor.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Manifest LLM Gateway análise",
    targetKeywords: [
      "manifest llm gateway",
      "manifest.build",
      "gateway llm auto-hospedado",
      "roteador llm ollama",
      "manifest roteador llm"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Manifest é um gateway LLM gratuito sob licença MIT, executado com Docker, que reúne modelos locais, chaves de API e assinaturas de IA atrás de um só endereço compatível com OpenAI.** **Os registros de requisições ficam ativos em chaves novas: defina o prazo de guarda antes de enviar dados privados.**",
    quickAnswerTop: {
      pt: {
        question: "O Manifest funciona com modelos locais?",
        answer: "Sim: o gateway auto-hospedado funciona com Ollama, LM Studio, llama.cpp e qualquer servidor compatível com OpenAI no seu computador ou rede.",
        bullets: [
          "Gratuito na versão auto-hospedada, licença MIT.",
          "Precisa de Docker; o arquivo Compose inclui o PostgreSQL.",
          "Versão mais recente: 6.38.1, de 31 de dezembro de 2026."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Manifest LLM Gateway?",
        anchor: "what-is"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Configuração passo a passo",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "Principais recursos",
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
            text: "O Manifest LLM Gateway é um servidor de código aberto que recebe as requisições de IA dos seus agentes e aplicativos e envia cada uma ao modelo escolhido."
          },
          {
            type: "plain-terms",
            text: "Suas ferramentas apontam para um endereço na sua máquina, e o gateway decide se responde um modelo local ou um provedor na nuvem, registrando o uso."
          }
        ],
        items: [
          "Versão mais recente: 6.38.1, de 31 de dezembro de 2026.",
          "Roteamento: regras próprias, modelos reserva, limites de gasto e o nome de modelo \"auto\" para o gateway escolher.",
          "Registros: chaves novas gravam requisições e respostas completas até você desativar.",
          "Chamadas de saída: catálogo de modelos, lista de descontinuações e relatório de uso anônimo seguem ativos até você desligar.",
          "O Manifest Cloud não aceita mais contas novas; o caminho é auto-hospedar."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base em páginas oficiais, documentação e código lidos em 1 de janeiro de 2027. A PromptQuorum não executou o gateway; qualidade do roteamento, velocidade e economia não são avaliadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Defina a retenção.** A [política de privacidade](https://manifest.build/privacy/) e a [página de variáveis](https://manifest.build/docs/reference/environment-variables) informam 365 dias, mas o [código](https://github.com/mnfst/manifest/blob/main/packages/backend/src/database/request-recording-retention.service.ts) mantém para sempre as gravações de uma instalação própria se `REQUEST_RECORDING_RETENTION_DAYS` não for definida. Defina você mesmo.",
          "**Decida o registro por chave.** Segundo a [documentação](https://manifest.build/docs/request-logs), ele vem ativo em chaves novas, e as gravações guardam seus prompts e as respostas.",
          "**Desligue as chamadas de saída que não quiser.** O [guia Docker](https://github.com/mnfst/manifest/blob/main/docker/DOCKER_README.md) cita `MODEL_CATALOG_DISABLED`, `MODEL_DEPRECATIONS_DISABLED` e `MANIFEST_TELEMETRY_DISABLED`; o relatório de uso traz apenas totais.",
          "**Conheça o Autofix.** Ele envia à Manifest requisições que falharam, com o conteúdo das mensagens. Na instalação própria vem desligado. Na nuvem, ainda usada pelas contas existentes, ele vem ativado por padrão, segundo a [política de privacidade](https://manifest.build/privacy/).",
          "**Confira os termos do provedor antes de conectar uma assinatura.** O [blog da própria Manifest](https://manifest.build/blog/banned-from-chatgpt-subscriptions/) diz que assinaturas são pessoais, que compartilhá-las viola os termos da OpenAI e que a Anthropic restringiu as dela aos próprios apps."
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o Manifest LLM Gateway?",
        content: [
          "**O Manifest é um proxy com painel: seu software envia uma requisição e ele a repassa a um modelo conectado.** O projeto cita mais de 700 modelos por 34 conexões de provedores integradas e endpoints próprios.",
          "Desde a versão 6.37.0, as listas de provedores e modelos vêm do catálogo da Manifest, então modelos novos aparecem sem atualizar."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O caminho mais rápido é um comando de instalação que sobe o gateway e o banco de dados no Docker.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[manifest.build](https://manifest.build/)"
          },
          {
            "Opção": "Script de instalação (macOS, Linux)",
            "Como obter": "`bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`"
          },
          {
            "Opção": "Docker Compose ou docker run",
            "Como obter": "[Guia de auto-hospedagem](https://manifest.build/docs/self-hosted); os comandos de Windows para docker run estão lá"
          },
          {
            "Opção": "Primeiro acesso",
            "Como obter": "Abra `http://localhost:2099`; a primeira conta vira administradora"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[mnfst/manifest](https://github.com/mnfst/manifest), licença MIT"
          },
          {
            "Opção": "Preço",
            "Como obter": "Auto-hospedado: grátis. O Manifest Cloud não aceita contas novas"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[manifest.build/privacy](https://manifest.build/privacy/)"
          }
        ],
        note: "São necessários terminal e Docker. O arquivo Compose escuta só em 127.0.0.1 por padrão; o exemplo de `docker run` publica a porta 2099 sem essa restrição. O antigo caminho por npm não é mais suportado."
      },
      setup: {
        id: "setup",
        title: "Configuração passo a passo",
        content: "**Da instalação à primeira requisição são cinco passos.**",
        numberedItems: [
          "Com Docker e Compose v2, rode `bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`. É possível baixar e ler o script antes.",
          "Abra `http://localhost:2099` e crie a conta de administrador.",
          "Conecte um provedor em Providers: chave de API, assinatura, ou Ollama, LM Studio ou llama.cpp em Local.",
          "Crie e copie uma chave para o seu agente; ela começa com `mnfst_`.",
          "Aponte sua ferramenta para `http://localhost:2099/v1` com essa chave e use o nome de modelo `auto`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**O gateway não executa modelos: a GPU só importa para o seu servidor de modelos.**",
        items: [
          "Docker com Compose v2, e curl para o script de instalação.",
          "Imagens para linux/amd64 e linux/arm64.",
          "PostgreSQL, incluído no arquivo Compose.",
          "Espaço em disco para as gravações, se o registro estiver ativo."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: "**O gateway auto-hospedado alcança servidores de modelos no seu computador ou na rede local.**",
        items: [
          "Ollama: bloco integrado em `http://host.docker.internal:11434`; defina `OLLAMA_HOST` para outra máquina.",
          "LM Studio: inicie o servidor em `0.0.0.0`, porta 1234, o que também o deixa acessível pela rede.",
          "llama.cpp: rode `llama-server` com `--host 0.0.0.0 --port 8080`.",
          "vLLM e outros servidores compatíveis com OpenAI: adicione como provedores próprios."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        items: [
          "**Um só endpoint.** Compatível com OpenAI; conexões compatíveis com Anthropic também são documentadas.",
          "**Modelos locais.** Ollama, LM Studio e llama.cpp têm blocos integrados.",
          "**Roteamento e reserva.** Regras por chave; se um modelo falha, outro assume.",
          "**Controle de custos.** Acompanhamento de gastos, limites, avisos e marcações nas chaves.",
          "**Recursos para organizações.** O site diz que a equipe da Manifest configura login único, papéis e logs de auditoria; não presuma que estão na instalação gratuita."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Usos comuns.**",
        items: [
          "Envie `\"model\": \"auto\"` e deixe suas regras escolherem.",
          "Defina um modelo reserva para quando uma requisição falhar.",
          "Marque as chaves por usuário, projeto ou cliente para dividir e limitar gastos.",
          "Veja no registro qual modelo respondeu e quanto custou."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Pontos do guia Docker e das notas de versão.**",
        items: [
          "Um `BETTER_AUTH_URL` diferente do endereço no navegador gera \"Invalid origin\".",
          "Defina `MANIFEST_ENCRYPTION_KEY` antes da primeira inicialização; se o segredo mudar depois, gravações antigas não são mais descriptografadas.",
          "Um dump do PostgreSQL não inclui as gravações: faça backup do volume delas também.",
          "Com `docker run`, mantenha `PORT=2099`, ou a imagem escuta na 3001.",
          "Antes da 6.35.4, ferramentas hospedadas como busca na web se perdiam em provedores próprios da Responses API ([issue](https://github.com/mnfst/manifest/issues/3218)); atualize."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[LiteLLM](/pt/power-local-llm/litellm-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium (MIT)",
            "Principal diferença": "Proxy e biblioteca Python para muitas APIs, com licença empresarial à parte"
          },
          {
            Aplicativo: "[New API](/pt/power-local-llm/new-api-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis (AGPL-3.0)",
            "Principal diferença": "Distribuição de chaves e cobrança para vários usuários"
          },
          {
            Aplicativo: "[Olla](/pt/power-local-llm/olla-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis (Apache-2.0)",
            "Principal diferença": "Proxy leve na frente dos seus servidores de modelos, sem login de clientes"
          }
        ],
        note: "Escolha pela tarefa: assinaturas e limites de gasto indicam o Manifest, uma biblioteca de código o LiteLLM, distribuir chaves em uma equipe o New API e vários servidores locais o Olla."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Manifest precisa de GPU?",
            a: "Nenhum modelo roda dentro do gateway. A GPU só importa para o servidor de modelos que você conectar."
          },
          {
            q: "Posso criar conta no Manifest Cloud?",
            a: "Não. Desde a 6.38.0 a nuvem não aceita contas novas; as existentes entram como antes, e novos usuários auto-hospedam."
          },
          {
            q: "Por quanto tempo os registros são guardados?",
            a: "Defina com `REQUEST_RECORDING_RETENTION_DAYS`: a documentação diz 365 dias, mas o código mantém para sempre as gravações próprias sem essa variável."
          },
          {
            q: "Quem responde pelas cobranças do provedor?",
            a: "Pelos termos, você: conecta suas chaves ou assinaturas e segue as regras de cada provedor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Manifest combina com quem mistura modelos locais e APIs pagas e quer limites de gasto e registros legíveis no próprio servidor. Planeje os prompts armazenados: defina o prazo, desligue as chamadas que não quiser e confira os termos dos provedores. Para só distribuir requisições entre suas máquinas, um proxy menor basta."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site da Manifest](https://manifest.build/) e [aviso legal](https://manifest.build/legal-notice/), lidos em 1 de janeiro de 2027",
          "[Repositório no GitHub](https://github.com/mnfst/manifest): README, guia Docker, código de configuração, histórico de mudanças, versão 6.38.1 (31 de dezembro de 2026)",
          "[Política de privacidade](https://manifest.build/privacy/) e [termos de serviço](https://manifest.build/terms/)",
          "Documentação sobre [registros de requisições](https://manifest.build/docs/request-logs), [telemetria](https://manifest.build/docs/reference/telemetry) e [variáveis de ambiente](https://manifest.build/docs/reference/environment-variables)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do LiteLLM](/pt/power-local-llm/litellm-review) — proxy multiprovedor bastante usado",
          "[Análise do New API](/pt/power-local-llm/new-api-review) — gateway com usuários e cotas",
          "[Análise do Olla](/pt/power-local-llm/olla-review) — proxy para seus servidores de inferência",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local"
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
    title: "Manifestレビュー：ローカル対応の自前LLMゲートウェイ",
    seoTitle: "Manifestレビュー：ローカル対応の自前LLMゲートウェイ",
    intro: "[Manifest](https://manifest.build/)（Manifest LLM Gatewayとも呼ばれます）は、パリのBuddyweb SARLによるオープンソースのゲートウェイです。最新版は2026年12月31日公開の6.38.1です。",
    metaDescription: "Manifestレビュー。ローカルモデル、APIキー、サブスクを1つの自己ホスト型アドレスにまとめます。Docker導入、ローカル接続、ログ保存期間を解説。",
    twitterDescription: "Manifestレビュー。ローカルモデル、APIキー、サブスクを1つの自己ホスト型アドレスにまとめます。Docker導入、ローカル接続、ログ保存期間を解説。",
    audience: "ローカルモデルと有料APIを併用し、接続先の一本化、支出上限、自分のサーバー上のログを求める方向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Manifest LLM Gateway レビュー",
    targetKeywords: [
      "manifest llm gateway",
      "manifest.build",
      "llm ゲートウェイ セルフホスト",
      "llm ルーター ollama",
      "mnfst llm-gateway"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Manifestは、Dockerで動かすMITライセンスの無料LLMゲートウェイで、ローカルモデル、APIキー、AIサブスクを1つのOpenAI互換アドレスにまとめます。** **新しいキーではリクエストログが有効なので、個人情報を送る前に保存期間を設定してください。**",
    quickAnswerTop: {
      ja: {
        question: "Manifestはローカルモデルを使えますか？",
        answer: "はい。自己ホスト版はOllama、LM Studio、llama.cpp、そしてPCやネットワーク上のOpenAI互換サーバーに対応します。",
        bullets: [
          "自己ホスト版はMITライセンスで無料。",
          "Dockerが必要。同梱のComposeファイルにPostgreSQLが含まれます。",
          "最新版は2026年12月31日公開の6.38.1。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる答え",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "Manifest LLM Gatewayとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "セットアップ手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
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
        label: "競合と代替ツール",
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
            text: "Manifest LLM Gatewayは、エージェントやアプリのAIリクエストを受け取り、選んだモデルへ転送するオープンソースのサーバーです。"
          },
          {
            type: "plain-terms",
            text: "手元の一つのアドレスにツールを向けると、ローカルモデルとクラウドのどちらが答えるかをゲートウェイが決め、利用状況を記録します。"
          }
        ],
        items: [
          "最新版：6.38.1（2026年12月31日公開）。",
          "ルーティング：独自ルール、失敗時の代替モデル、支出上限、ゲートウェイに選ばせるモデル名「auto」。",
          "ログ：新しいキーは、オフにしない限りリクエストと応答の全文を記録します。",
          "外部通信：モデルカタログ確認、廃止予定一覧の取得、匿名の利用報告は、無効にするまで動きます。",
          "Manifest Cloudは新規登録を終了したため、利用は自己ホストから始めます。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式ページ、ドキュメント、ソースコードを2027年1月1日に確認して作成しました。PromptQuorumはこのゲートウェイを実行しておらず、振り分けの質、速度、節約効果は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前の確認",
        items: [
          "**保存期間を決める。** [プライバシーポリシー](https://manifest.build/privacy/)と[環境変数のページ](https://manifest.build/docs/reference/environment-variables)は365日としていますが、[コード](https://github.com/mnfst/manifest/blob/main/packages/backend/src/database/request-recording-retention.service.ts)上、自己ホストでは`REQUEST_RECORDING_RETENTION_DAYS`を設定しないと記録が無期限に残ります。自分で設定してください。",
          "**キーごとにログを決める。** [ログの説明](https://manifest.build/docs/request-logs)によると新しいキーでは有効で、記録にはプロンプトと応答が含まれます。",
          "**不要な外部通信を止める。** [Docker手順](https://github.com/mnfst/manifest/blob/main/docker/DOCKER_README.md)は`MODEL_CATALOG_DISABLED`、`MODEL_DEPRECATIONS_DISABLED`、`MANIFEST_TELEMETRY_DISABLED`を挙げています。利用報告は集計値のみです。",
          "**Autofixを知る。** 失敗したリクエストを本文ごとManifestへ送ります。自己ホストでは初期状態でオフです。既存アカウントが引き続き使うクラウド版では、[プライバシーポリシー](https://manifest.build/privacy/)によると初期状態でオンです。",
          "**サブスクを接続する前に提供元の規約を確認する。** Manifestの[公式ブログ](https://manifest.build/blog/banned-from-chatgpt-subscriptions/)は、サブスクは個人向けで、共有はOpenAIの規約違反、Anthropicは自社アプリに限定したと説明しています。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Manifest LLM Gatewayとは",
        content: [
          "**Manifestはダッシュボード付きのプロキシです。ソフトがリクエストを送ると、接続済みのモデルへ中継します。** プロジェクトによると、34の内蔵プロバイダー接続と独自エンドポイントで700以上のモデルを扱えます。",
          "6.37.0以降、提供元とモデルの一覧はManifestのモデルカタログから届くため、更新しなくても新しいモデルが現れます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**最短の方法は、ゲートウェイとデータベースをDockerで起動するインストールコマンドです。**"
        ],
        columns: [
          "項目",
          "入手・利用方法"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "入手・利用方法": "[manifest.build](https://manifest.build/)"
          },
          {
            "項目": "インストールスクリプト（macOS、Linux）",
            "入手・利用方法": "`bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`"
          },
          {
            "項目": "Docker Compose または docker run",
            "入手・利用方法": "[自己ホスト手順](https://manifest.build/docs/self-hosted)。Windows用のdocker runコマンドも掲載"
          },
          {
            "項目": "初回起動",
            "入手・利用方法": "`http://localhost:2099`を開くと、最初のアカウントが管理者になります"
          },
          {
            "項目": "ソースコード",
            "入手・利用方法": "[mnfst/manifest](https://github.com/mnfst/manifest)、MITライセンス"
          },
          {
            "項目": "価格",
            "入手・利用方法": "自己ホストは無料。Manifest Cloudは新規登録を受け付けていません"
          },
          {
            "項目": "プライバシーポリシー",
            "入手・利用方法": "[manifest.build/privacy](https://manifest.build/privacy/)"
          }
        ],
        note: "ターミナルとDockerが必要です。Composeファイルは初期状態で127.0.0.1のみで待ち受けます。単純な`docker run`の例は、この制限なしでポート2099を公開します。旧npm方式はサポート終了です。"
      },
      setup: {
        id: "setup",
        title: "セットアップ手順",
        content: "**導入から最初のリクエストまでは5ステップです。**",
        numberedItems: [
          "DockerとCompose v2を入れた状態で`bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`を実行します。スクリプトは先にダウンロードして読めます。",
          "`http://localhost:2099`を開き、管理者アカウントを作ります。",
          "Providersで提供元を接続します。APIキー、サブスク、またはLocalのOllama、LM Studio、llama.cppです。",
          "エージェント用のキーを作ってコピーします。`mnfst_`で始まります。",
          "そのキーでツールを`http://localhost:2099/v1`に向け、モデル名`auto`を使います。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "ハードウェア要件",
        content: "**ゲートウェイはモデルを実行しないため、GPUが関係するのはモデルサーバーだけです。**",
        items: [
          "Compose v2付きのDockerと、インストールスクリプト用のcurl。",
          "linux/amd64とlinux/arm64向けのイメージ。",
          "PostgreSQL（同梱のComposeファイルに含まれます）。",
          "ログを有効にする場合は記録用の空き容量。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**自己ホスト版は、PCやLAN上のモデルサーバーに接続できます。**",
        items: [
          "Ollama：内蔵タイルから`http://host.docker.internal:11434`に接続。別のPCなら`OLLAMA_HOST`を設定します。",
          "LM Studio：`0.0.0.0`のポート1234でサーバーを起動します。ネットワークからも届くようになります。",
          "llama.cpp：`llama-server`を`--host 0.0.0.0 --port 8080`で起動します。",
          "vLLMなどのOpenAI互換サーバーはカスタム提供元として追加します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**1つのエンドポイント。** OpenAI互換で、Anthropic互換の接続も文書化されています。",
          "**ローカルモデル。** Ollama、LM Studio、llama.cppには内蔵タイルがあります。",
          "**ルーティングと代替。** キーごとのルールがあり、失敗時は別のモデルが引き継ぎます。",
          "**コスト管理。** 支出の追跡、上限、通知、キーのタグ。",
          "**組織向け機能。** 公式サイトでは、SSO、ロール、監査ログはManifestのチームが組織向けに設定するとしています。無料版に含まれるとは考えないでください。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**よくある使い方。**",
        items: [
          "`\"model\": \"auto\"`を送り、ルールに選ばせます。",
          "失敗に備えて代替モデルを設定します。",
          "キーに利用者、プロジェクト、顧客のタグを付け、支出を分けて上限を設けます。",
          "ログで、どのモデルがいくらで応答したかを確認します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**Docker手順とリリースノートから分かる注意点。**",
        items: [
          "`BETTER_AUTH_URL`がブラウザーのアドレスと違うと「Invalid origin」になります。",
          "`MANIFEST_ENCRYPTION_KEY`は初回起動前に設定します。後で秘密値を変えると、古い記録は復号できません。",
          "PostgreSQLのダンプに記録は含まれません。記録用ボリュームもバックアップします。",
          "`docker run`では`PORT=2099`を保ちます。なければイメージは3001で待ち受けます。",
          "6.35.4より前は、独自のResponses API提供元でウェブ検索などのホスト型ツールが落ちていました（[Issue](https://github.com/mnfst/manifest/issues/3218)）。更新してください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "ツール",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "一部有料 (MIT)",
            "主な違い": "多数のAPIに対応するプロキシ兼Pythonライブラリ。企業向けライセンスは別"
          },
          {
            "ツール": "[New API](/ja/power-local-llm/new-api-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料 (AGPL-3.0)",
            "主な違い": "複数ユーザー向けのキー配布と課金機能"
          },
          {
            "ツール": "[Olla](/ja/power-local-llm/olla-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料 (Apache-2.0)",
            "主な違い": "自前のモデルサーバー前段の軽量プロキシ。クライアント認証はなし"
          }
        ],
        note: "用途で選びます。サブスクと支出上限ならManifest、コードのライブラリならLiteLLM、チーム内のキー配布ならNew API、複数のローカルサーバーならOllaです。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "ManifestにGPUは必要ですか？",
            a: "ゲートウェイ内でモデルは動きません。GPUが関係するのは接続するローカルのモデルサーバーだけです。"
          },
          {
            q: "Manifest Cloudに新規登録できますか？",
            a: "できません。6.38.0以降、クラウドは新しいアカウントを受け付けません。既存のアカウントは従来どおりで、新しい利用者は自己ホストします。"
          },
          {
            q: "リクエストログはどのくらい残りますか？",
            a: "`REQUEST_RECORDING_RETENTION_DAYS`で自分で決めてください。ドキュメントは365日としていますが、コード上は未設定だと自己ホストの記録が無期限に残ります。"
          },
          {
            q: "提供元の料金は誰が負担しますか？",
            a: "利用規約ではあなたです。自分のキーやサブスクを接続し、各社の規約に従います。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Manifestは、ローカルモデルと有料APIを併用し、自分のサーバーで支出上限と読めるログがほしい人に向きます。保存されるプロンプトを前提に、保存期間を設定し、不要な通信を止め、提供元の規約を確認してください。自分の複数台に振り分けるだけなら、より小さなプロキシで足ります。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Manifest公式サイト](https://manifest.build/)と[法的表記](https://manifest.build/legal-notice/)（2027年1月1日閲覧）",
          "[GitHubリポジトリ](https://github.com/mnfst/manifest)：README、Docker手順、設定コード、変更履歴、バージョン6.38.1（2026年12月31日）",
          "[プライバシーポリシー](https://manifest.build/privacy/)と[利用規約](https://manifest.build/terms/)",
          "[リクエストログ](https://manifest.build/docs/request-logs)、[テレメトリ](https://manifest.build/docs/reference/telemetry)、[環境変数](https://manifest.build/docs/reference/environment-variables)のドキュメント"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LiteLLMのレビュー](/ja/power-local-llm/litellm-review) — 広く使われるマルチプロバイダープロキシ",
          "[New APIのレビュー](/ja/power-local-llm/new-api-review) — ユーザーと割り当てを管理できるゲートウェイ",
          "[Ollaのレビュー](/ja/power-local-llm/olla-review) — 自前の推論サーバー向けプロキシ",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール"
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
    title: "Manifest 评测：支持本地模型的自托管 LLM 网关",
    seoTitle: "Manifest 评测：支持本地模型的自托管 LLM 网关",
    intro: "[Manifest](https://manifest.build/)（也称 Manifest LLM Gateway）是巴黎 Buddyweb SARL 推出的开源网关。最新版本是 2026年12月31日发布的 6.38.1。",
    metaDescription: "Manifest 评测：用一个自托管地址汇集本地模型、API 密钥和订阅。介绍 Docker 安装、本地模型服务器连接、请求日志与保存期限设置。",
    twitterDescription: "Manifest 评测：用一个自托管地址汇集本地模型、API 密钥和订阅。介绍 Docker 安装、本地模型服务器连接、请求日志与保存期限设置。",
    audience: "适合同时使用本地模型和付费 API、希望在自有服务器上统一入口、设置支出上限并查看日志的人。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Manifest LLM Gateway 评测",
    targetKeywords: [
      "manifest llm gateway",
      "manifest.build",
      "自托管 llm 网关",
      "llm 路由 ollama",
      "mnfst llm-gateway"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Manifest 是免费的 MIT 许可 LLM 网关，用 Docker 运行，把本地模型、API 密钥和 AI 订阅汇集到一个兼容 OpenAI 的地址。** **新密钥默认记录请求日志，发送隐私数据前请先设置保存期限。**",
    quickAnswerTop: {
      zh: {
        question: "Manifest 能使用本地模型吗？",
        answer: "能：自托管网关支持 Ollama、LM Studio、llama.cpp，以及本机或网络中任何兼容 OpenAI 的服务器。",
        bullets: [
          "自托管版按 MIT 许可免费使用。",
          "需要 Docker；自带的 Compose 文件包含 PostgreSQL。",
          "最新版本：2026年12月31日发布的 6.38.1。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "Manifest LLM Gateway 是什么？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装步骤",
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
        label: "延伸阅读",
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
            text: "Manifest LLM Gateway 是一个开源服务器，接收智能体和应用的 AI 请求，并转发给选定的模型。"
          },
          {
            type: "plain-terms",
            text: "把工具指向本机的一个地址，由网关决定让本地模型还是云端服务商来回答，并记录用量。"
          }
        ],
        items: [
          "最新版本：6.38.1（2026年12月31日发布）。",
          "路由：自定义规则、失败时的备用模型、支出上限，以及让网关自行选择的模型名“auto”。",
          "日志：新密钥会记录完整的请求与响应内容，除非你关闭。",
          "对外调用：模型目录检查、停用清单下载和匿名使用报告会一直运行，直到你关闭。",
          "Manifest Cloud 已不接受新账号，需通过自托管使用。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日读取的官方页面、文档和源代码整理。PromptQuorum 没有运行过该网关，因此不评价路由质量、速度和节省效果。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**设置日志保存期限。** [隐私政策](https://manifest.build/privacy/)和[环境变量页面](https://manifest.build/docs/reference/environment-variables)写的是 365 天，但按[代码](https://github.com/mnfst/manifest/blob/main/packages/backend/src/database/request-recording-retention.service.ts)，自托管安装若未设置 `REQUEST_RECORDING_RETENTION_DAYS`，记录会永久保留。请自行设置。",
          "**按密钥决定是否记录。** [请求日志文档](https://manifest.build/docs/request-logs)称新密钥默认开启，记录中包含你的提示词和回复。",
          "**关闭不需要的对外调用。** [Docker 指南](https://github.com/mnfst/manifest/blob/main/docker/DOCKER_README.md)列出 `MODEL_CATALOG_DISABLED`、`MODEL_DEPRECATIONS_DISABLED` 和 `MANIFEST_TELEMETRY_DISABLED`；使用报告只含汇总数据。",
          "**了解 Autofix。** 它会把失败的请求连同消息内容发给 Manifest。自托管时默认关闭。在现有账户仍在使用的云端版本中，据[隐私政策](https://manifest.build/privacy/)，它默认开启。",
          "**连接订阅前查看服务商条款。** Manifest 的[官方博客](https://manifest.build/blog/banned-from-chatgpt-subscriptions/)称订阅仅限个人使用，共享会违反 OpenAI 条款，Anthropic 已把订阅限定在自家应用。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Manifest LLM Gateway 是什么？",
        content: [
          "**Manifest 是带仪表盘的代理：软件把请求发给它，它再转给你接入的模型。** 项目称通过 34 个内置服务商连接和自定义端点可使用 700 多个模型。",
          "从 6.37.0 起，服务商和模型列表来自 Manifest 的模型目录，新模型无需升级即可出现。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**最快的方式是一条安装命令，在 Docker 中启动网关及其数据库。**"
        ],
        columns: [
          "项目",
          "获取方法"
        ],
        rows: [
          {
            "项目": "官方网站",
            "获取方法": "[manifest.build](https://manifest.build/)"
          },
          {
            "项目": "安装脚本（macOS、Linux）",
            "获取方法": "`bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`"
          },
          {
            "项目": "Docker Compose 或 docker run",
            "获取方法": "[自托管指南](https://manifest.build/docs/self-hosted)；其中列有 Windows 的 docker run 命令"
          },
          {
            "项目": "首次启动",
            "获取方法": "打开 `http://localhost:2099`；第一个账号即管理员"
          },
          {
            "项目": "源代码",
            "获取方法": "[mnfst/manifest](https://github.com/mnfst/manifest)，MIT 许可"
          },
          {
            "项目": "价格",
            "获取方法": "自托管：免费。Manifest Cloud 不接受新账号"
          },
          {
            "项目": "隐私政策",
            "获取方法": "[manifest.build/privacy](https://manifest.build/privacy/)"
          }
        ],
        note: "需要终端和 Docker。Compose 文件默认只监听 127.0.0.1；普通的 `docker run` 示例发布 2099 端口时没有这一限制。旧的 npm 自托管方式已停止支持。"
      },
      setup: {
        id: "setup",
        title: "安装步骤",
        content: "**从安装到发出第一个请求共五步。**",
        numberedItems: [
          "装好 Docker 和 Compose v2 后运行 `bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`。也可以先下载脚本查看。",
          "打开 `http://localhost:2099` 创建管理员账号。",
          "在 Providers 中接入服务商：API 密钥、订阅，或在 Local 下选择 Ollama、LM Studio、llama.cpp。",
          "为智能体创建并复制密钥，它以 `mnfst_` 开头。",
          "用该密钥把工具指向 `http://localhost:2099/v1`，模型名填 `auto`。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: "**网关本身不运行模型，GPU 只与你的模型服务器有关。**",
        items: [
          "带 Compose v2 的 Docker，安装脚本需要 curl。",
          "提供 linux/amd64 和 linux/arm64 镜像。",
          "PostgreSQL，已包含在自带的 Compose 文件中。",
          "如开启日志，需要存放记录的磁盘空间。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**自托管网关可连接本机或局域网中的模型服务器。**",
        items: [
          "Ollama：内置卡片，通过 `http://host.docker.internal:11434` 连接；其他机器请设置 `OLLAMA_HOST`。",
          "LM Studio：让其服务器监听 `0.0.0.0` 的 1234 端口，这样网络中的设备也能访问它。",
          "llama.cpp：用 `--host 0.0.0.0 --port 8080` 启动 `llama-server`。",
          "vLLM 等兼容 OpenAI 的服务器：作为自定义服务商添加。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        items: [
          "**统一端点。** 兼容 OpenAI，文档中也有兼容 Anthropic 的连接方式。",
          "**本地模型。** Ollama、LM Studio 和 llama.cpp 有内置卡片。",
          "**路由与备用。** 按密钥设置规则，模型失败时由另一个接手。",
          "**成本控制。** 支出跟踪、上限、通知和密钥标签。",
          "**组织功能。** 官网称单点登录、角色和审计日志由 Manifest 团队为组织配置，不要默认免费安装版包含这些功能。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**常见用法。**",
        items: [
          "发送 `\"model\": \"auto\"`，由路由规则选择模型。",
          "设置请求失败时的备用模型。",
          "按用户、项目或客户给密钥打标签，分摊并限制支出。",
          "在请求日志中查看哪个模型作答、花费多少。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: "**来自 Docker 指南和版本说明的注意事项。**",
        items: [
          "`BETTER_AUTH_URL` 与浏览器地址不一致会出现“Invalid origin”。",
          "首次启动前设置 `MANIFEST_ENCRYPTION_KEY`；之后更换密钥会导致旧记录无法解密。",
          "PostgreSQL 导出不包含请求记录，请一并备份其数据卷。",
          "使用 `docker run` 时保留 `PORT=2099`，否则镜像监听 3001。",
          "6.35.4 之前，自定义 Responses API 服务商会丢失网页搜索等托管工具（[问题](https://github.com/mnfst/manifest/issues/3218)），请更新。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "工具",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费增值 (MIT)",
            "主要区别": "面向众多 API 的代理和 Python 库，企业功能另行授权"
          },
          {
            "工具": "[New API](/zh/power-local-llm/new-api-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 (AGPL-3.0)",
            "主要区别": "面向多用户的密钥分发和计费功能"
          },
          {
            "工具": "[Olla](/zh/power-local-llm/olla-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 (Apache-2.0)",
            "主要区别": "置于自有模型服务器前的轻量代理，无客户端登录"
          }
        ],
        note: "按任务选择：订阅和支出上限选 Manifest，代码库选 LiteLLM，团队内分发密钥选 New API，多台本地服务器选 Olla。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Manifest 需要 GPU 吗？",
            a: "网关内不运行模型。GPU 只与你接入的本地模型服务器有关。"
          },
          {
            q: "还能注册 Manifest Cloud 吗？",
            a: "不能。从 6.38.0 起云端不再接受新账号；已有账号照常登录，新用户需自托管。"
          },
          {
            q: "请求日志保存多久？",
            a: "用 `REQUEST_RECORDING_RETENTION_DAYS` 自行决定：文档写 365 天，而按代码，未设置该变量时自托管记录会永久保留。"
          },
          {
            q: "服务商费用由谁承担？",
            a: "按服务条款由你承担：你接入自己的密钥或订阅，并遵守各服务商规则。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Manifest 适合混用本地模型与付费 API、希望在自己服务器上设置支出上限并查看日志的人。请为保存的提示词做好安排：设置期限、关闭不需要的调用、查看服务商条款。如果只是把请求分配到自己的几台机器，更小的代理就够了。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Manifest 官网](https://manifest.build/)和[法律声明](https://manifest.build/legal-notice/)，读取于 2027年1月1日",
          "[GitHub 仓库](https://github.com/mnfst/manifest)：README、Docker 指南、配置代码、更新日志、版本 6.38.1（2026年12月31日）",
          "[隐私政策](https://manifest.build/privacy/)和[服务条款](https://manifest.build/terms/)",
          "[请求日志](https://manifest.build/docs/request-logs)、[遥测](https://manifest.build/docs/reference/telemetry)和[环境变量](https://manifest.build/docs/reference/environment-variables)文档"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[LiteLLM 评测](/zh/power-local-llm/litellm-review)——常用的多服务商代理",
          "[New API 评测](/zh/power-local-llm/new-api-review)——带用户和配额管理的网关",
          "[Olla 评测](/zh/power-local-llm/olla-review)——面向自有推理服务器的代理",
          "[本地 AI 应用目录](/zh/directory)——更多本地 AI 工具"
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
    title: "مراجعة Manifest: بوابة LLM خاصة بك للنماذج المحلية",
    seoTitle: "مراجعة Manifest: بوابة LLM خاصة بك للنماذج المحلية",
    intro: "[Manifest](https://manifest.build/)، وتسمى أيضًا Manifest LLM Gateway، بوابة مفتوحة المصدر من Buddyweb SARL في باريس. أحدث إصدار هو 6.38.1 بتاريخ 31 ديسمبر 2026.",
    metaDescription: "مراجعة Manifest: عنوان واحد ذاتي الاستضافة للنماذج المحلية ومفاتيح API والاشتراكات، مع إعداد Docker وربط الخوادم المحلية وسجلات الطلبات ومدة حفظها.",
    twitterDescription: "مراجعة Manifest: عنوان واحد ذاتي الاستضافة للنماذج المحلية ومفاتيح API والاشتراكات، مع إعداد Docker وربط الخوادم المحلية وسجلات الطلبات ومدة حفظها.",
    audience: "لمن يجمع بين النماذج المحلية وواجهات API المدفوعة ويريد عنواناً واحداً وحدوداً للإنفاق وسجلات على خادمه.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Manifest LLM Gateway",
    targetKeywords: [
      "manifest llm gateway",
      "manifest.build",
      "بوابة llm ذاتية الاستضافة",
      "موجّه llm ollama",
      "mnfst llm-gateway"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Manifest بوابة LLM مجانية بترخيص MIT تشغّلها عبر Docker، وتجمع النماذج المحلية ومفاتيح API واشتراكات الذكاء الاصطناعي خلف عنوان واحد متوافق مع OpenAI.** **سجلات الطلبات مفعّلة للمفاتيح الجديدة، فحدّد مدة حفظها قبل إرسال أي بيانات خاصة.**",
    quickAnswerTop: {
      ar: {
        question: "هل تعمل Manifest مع النماذج المحلية؟",
        answer: "نعم: تعمل البوابة ذاتية الاستضافة مع Ollama وLM Studio وllama.cpp وأي خادم متوافق مع OpenAI على حاسوبك أو شبكتك.",
        bullets: [
          "النسخة ذاتية الاستضافة مجانية بترخيص MIT.",
          "تحتاج إلى Docker، ويتضمن ملف Compose المرفق PostgreSQL.",
          "أحدث إصدار: 6.38.1 بتاريخ 31 ديسمبر 2026."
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
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Manifest LLM Gateway؟",
        anchor: "what-is"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "خطوات الإعداد",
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
        label: "أهم الميزات",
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
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "أسئلة شائعة",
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
            text: "Manifest LLM Gateway خادم مفتوح المصدر يستقبل طلبات الذكاء الاصطناعي من وكلائك وتطبيقاتك ويمرر كلاً منها إلى النموذج المختار."
          },
          {
            type: "plain-terms",
            text: "توجّه أدواتك إلى عنوان واحد على جهازك، فتقرر البوابة هل يجيب نموذج محلي أم مزوّد سحابي، وتسجّل الاستخدام."
          }
        ],
        items: [
          "أحدث إصدار: 6.38.1 بتاريخ 31 ديسمبر 2026.",
          "التوجيه: قواعد مخصصة ونماذج بديلة عند الفشل وحدود إنفاق واسم النموذج \"auto\" ليختار النظام.",
          "السجلات: المفاتيح الجديدة تسجّل نص الطلبات والردود كاملًا ما لم توقف ذلك.",
          "الاتصالات الصادرة: فحص فهرس النماذج وتنزيل قائمة الإيقاف وتقرير استخدام مجهول تعمل حتى تعطّلها.",
          "لم يعد Manifest Cloud يقبل حسابات جديدة، فالطريق هو الاستضافة الذاتية."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى الصفحات الرسمية والتوثيق والشيفرة المصدرية كما قُرئت في 1 يناير 2027. لم تشغّل PromptQuorum البوابة، لذا لا تُقيَّم جودة التوجيه والسرعة والتوفير."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**حدّد مدة الاحتفاظ.** تذكر [سياسة الخصوصية](https://manifest.build/privacy/) و[صفحة متغيرات البيئة](https://manifest.build/docs/reference/environment-variables) 365 يومًا، لكن [الشيفرة](https://github.com/mnfst/manifest/blob/main/packages/backend/src/database/request-recording-retention.service.ts) تحتفظ بتسجيلات التثبيت الذاتي إلى الأبد ما لم يُضبط `REQUEST_RECORDING_RETENTION_DAYS`. اضبطه بنفسك.",
          "**قرّر التسجيل لكل مفتاح.** بحسب [توثيق السجلات](https://manifest.build/docs/request-logs) هو مفعّل للمفاتيح الجديدة، وتتضمن التسجيلات أوامرك والردود.",
          "**أوقف الاتصالات الصادرة التي لا تريدها.** يذكر [دليل Docker](https://github.com/mnfst/manifest/blob/main/docker/DOCKER_README.md) المتغيرات `MODEL_CATALOG_DISABLED` و`MODEL_DEPRECATIONS_DISABLED` و`MANIFEST_TELEMETRY_DISABLED`، ولا يحوي تقرير الاستخدام سوى أرقام مجمّعة.",
          "**اعرف Autofix.** يرسل الطلبات الفاشلة مع محتوى الرسائل إلى Manifest، وهو متوقف افتراضيًا في الاستضافة الذاتية. أما في السحابة، التي لا تزال الحسابات الحالية تستخدمها، فهو مفعّل افتراضيًا وفق [سياسة الخصوصية](https://manifest.build/privacy/).",
          "**راجع شروط المزوّد قبل ربط اشتراك.** تقول [مدونة Manifest](https://manifest.build/blog/banned-from-chatgpt-subscriptions/) إن الاشتراكات شخصية وإن مشاركتها تخالف شروط OpenAI وإن Anthropic حصرت اشتراكاتها في تطبيقاتها."
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو Manifest LLM Gateway؟",
        content: [
          "**Manifest وسيط بلوحة تحكم: يرسل برنامجك الطلب إليه فيمرره إلى نموذج ربطته.** يذكر المشروع أكثر من 700 نموذج عبر 34 اتصالًا مدمجًا بالمزوّدين ونقاط وصول مخصصة.",
          "منذ الإصدار 6.37.0 تأتي قوائم المزوّدين والنماذج من فهرس Manifest، فتظهر النماذج الجديدة دون ترقية."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**أسرع طريق أمر تثبيت واحد يشغّل البوابة وقاعدة بياناتها في Docker.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[manifest.build](https://manifest.build/)"
          },
          {
            "الخيار": "سكربت التثبيت (macOS وLinux)",
            "طريقة الحصول": "`bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`"
          },
          {
            "الخيار": "Docker Compose أو docker run",
            "طريقة الحصول": "[دليل الاستضافة الذاتية](https://manifest.build/docs/self-hosted)، وفيه أوامر Windows لـ docker run"
          },
          {
            "الخيار": "التشغيل الأول",
            "طريقة الحصول": "افتح `http://localhost:2099`، ويصبح أول حساب هو المدير"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[mnfst/manifest](https://github.com/mnfst/manifest)، ترخيص MIT"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "الاستضافة الذاتية: مجانية. لا يقبل Manifest Cloud حسابات جديدة"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[manifest.build/privacy](https://manifest.build/privacy/)"
          }
        ],
        note: "تحتاج إلى طرفية وDocker. يستمع ملف Compose افتراضيًا على 127.0.0.1 فقط، أما مثال `docker run` البسيط فينشر المنفذ 2099 دون هذا القيد. لم يعد طريق npm القديم مدعومًا."
      },
      setup: {
        id: "setup",
        title: "خطوات الإعداد",
        content: "**خمس خطوات من التثبيت إلى أول طلب.**",
        numberedItems: [
          "مع تثبيت Docker وCompose v2 شغّل `bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`. ويمكنك تنزيل السكربت وقراءته أولًا.",
          "افتح `http://localhost:2099` وأنشئ حساب المدير.",
          "اربط مزوّدًا من Providers: مفتاح API أو اشتراك، أو Ollama أو LM Studio أو llama.cpp ضمن Local.",
          "أنشئ مفتاحًا لوكيلك وانسخه، ويبدأ بـ `mnfst_`.",
          "وجّه أداتك إلى `http://localhost:2099/v1` بذلك المفتاح واستخدم اسم النموذج `auto`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: "**البوابة لا تشغّل أي نموذج، فبطاقة الرسومات تهم خادم النماذج فقط.**",
        items: [
          "Docker مع Compose v2، وcurl لسكربت التثبيت.",
          "صور لمعماريتي linux/amd64 وlinux/arm64.",
          "PostgreSQL، وهو مضمّن في ملف Compose.",
          "مساحة على القرص للتسجيلات إن كان التسجيل مفعّلًا."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**تصل البوابة ذاتية الاستضافة إلى خوادم النماذج على حاسوبك أو شبكتك المحلية.**",
        items: [
          "Ollama: بطاقة مدمجة عبر `http://host.docker.internal:11434`، واضبط `OLLAMA_HOST` لجهاز آخر.",
          "LM Studio: شغّل خادمه على `0.0.0.0` والمنفذ 1234، وبذلك يصبح متاحًا من الشبكة أيضًا.",
          "llama.cpp: شغّل `llama-server` مع `--host 0.0.0.0 --port 8080`.",
          "vLLM وغيره من الخوادم المتوافقة مع OpenAI: أضفها كمزوّدين مخصصين."
        ]
      },
      features: {
        id: "key-features",
        title: "أهم الميزات",
        items: [
          "**نقطة وصول واحدة.** متوافقة مع OpenAI، وتُوثَّق أيضًا اتصالات متوافقة مع Anthropic.",
          "**النماذج المحلية.** لدى Ollama وLM Studio وllama.cpp بطاقات مدمجة.",
          "**التوجيه والبديل.** قواعد لكل مفتاح، ويتولى نموذج آخر المهمة عند الفشل.",
          "**ضبط التكلفة.** تتبع الإنفاق والحدود والتنبيهات ووسوم المفاتيح.",
          "**ميزات المؤسسات.** يقول الموقع إن فريق Manifest يُعدّ الدخول الموحد والأدوار وسجلات التدقيق للمؤسسات، فلا تفترض وجودها في التثبيت المجاني."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**استخدامات شائعة.**",
        items: [
          "أرسل `\"model\": \"auto\"` ودع قواعدك تختار.",
          "حدّد نموذجًا بديلًا عند فشل الطلب.",
          "ضع وسومًا على المفاتيح بحسب المستخدم أو المشروع أو العميل لتقسيم الإنفاق وتحديده.",
          "راجع السجل لمعرفة النموذج الذي أجاب وكلفته."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**نقاط من دليل Docker وملاحظات الإصدارات.**",
        items: [
          "اختلاف `BETTER_AUTH_URL` عن العنوان في المتصفح يُظهر \"Invalid origin\".",
          "اضبط `MANIFEST_ENCRYPTION_KEY` قبل أول تشغيل، فإن تغيّر السر لاحقًا تعذّر فك التسجيلات القديمة.",
          "نسخة PostgreSQL لا تتضمن التسجيلات، فانسخ مجلدها احتياطيًا أيضًا.",
          "مع `docker run` أبقِ `PORT=2099` وإلا استمعت الصورة على 3001.",
          "قبل 6.35.4 كانت أدوات مستضافة مثل بحث الويب تسقط مع مزوّدي Responses API المخصصين ([المشكلة](https://github.com/mnfst/manifest/issues/3218))، فحدّث."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "الأداة",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "الأداة": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني جزئياً (MIT)",
            "الفرق الرئيسي": "وسيط ومكتبة Python لواجهات كثيرة، مع ترخيص مؤسسي منفصل"
          },
          {
            "الأداة": "[New API](/ar/power-local-llm/new-api-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني (AGPL-3.0)",
            "الفرق الرئيسي": "توزيع مفاتيح وفوترة لعدة مستخدمين"
          },
          {
            "الأداة": "[Olla](/ar/power-local-llm/olla-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني (Apache-2.0)",
            "الفرق الرئيسي": "وسيط خفيف أمام خوادم نماذجك دون تسجيل دخول للعملاء"
          }
        ],
        note: "اختر بحسب المهمة: الاشتراكات وحدود الإنفاق تشير إلى Manifest، ومكتبة برمجية إلى LiteLLM، وتوزيع المفاتيح داخل فريق إلى New API، وعدة خوادم محلية إلى Olla."
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل تحتاج Manifest إلى بطاقة رسومات؟",
            a: "لا يعمل أي نموذج داخل البوابة. تهم البطاقة خادم النماذج المحلي الذي تربطه بها فقط."
          },
          {
            q: "هل يمكنني التسجيل في Manifest Cloud؟",
            a: "لا. منذ 6.38.0 لا تقبل السحابة حسابات جديدة، وتدخل الحسابات القائمة كما كانت، ويستضيف المستخدمون الجدد ذاتيًا."
          },
          {
            q: "كم تُحفظ سجلات الطلبات؟",
            a: "حدّد ذلك عبر `REQUEST_RECORDING_RETENTION_DAYS`: يذكر التوثيق 365 يومًا، بينما تحتفظ الشيفرة بتسجيلات الاستضافة الذاتية إلى الأبد إن لم يُضبط المتغير."
          },
          {
            q: "من يتحمل رسوم المزوّدين؟",
            a: "بحسب الشروط أنت: تربط مفاتيحك أو اشتراكاتك وتلتزم بقواعد كل مزوّد."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "تناسب Manifest من يمزج النماذج المحلية بواجهات مدفوعة ويريد حدود إنفاق وسجلات مقروءة على خادمه. خطط للأوامر المخزنة: حدّد المدة وأوقف الاتصالات غير المرغوبة وراجع شروط المزوّدين. ولتوزيع الطلبات على أجهزتك فقط يكفي وسيط أصغر."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Manifest](https://manifest.build/) و[الإشعار القانوني](https://manifest.build/legal-notice/)، قُرئا في 1 يناير 2027",
          "[مستودع GitHub](https://github.com/mnfst/manifest): ملف README ودليل Docker وشيفرة الإعداد وسجل التغييرات والإصدار 6.38.1 (31 ديسمبر 2026)",
          "[سياسة الخصوصية](https://manifest.build/privacy/) و[شروط الخدمة](https://manifest.build/terms/)",
          "وثائق [سجلات الطلبات](https://manifest.build/docs/request-logs) و[القياس عن بُعد](https://manifest.build/docs/reference/telemetry) و[متغيرات البيئة](https://manifest.build/docs/reference/environment-variables)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة LiteLLM](/ar/power-local-llm/litellm-review) — وسيط شائع لمزوّدين كثيرين",
          "[مراجعة New API](/ar/power-local-llm/new-api-review) — بوابة بإدارة المستخدمين والحصص",
          "[مراجعة Olla](/ar/power-local-llm/olla-review) — وسيط لخوادم الاستدلال الخاصة بك",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي"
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
    title: "Manifest 리뷰: 로컬 모델용 자체 호스팅 LLM 게이트웨이",
    seoTitle: "Manifest 리뷰: 로컬 모델용 자체 호스팅 LLM 게이트웨이",
    intro: "[Manifest](https://manifest.build/)(Manifest LLM Gateway로도 불림)는 파리의 Buddyweb SARL이 만든 오픈소스 게이트웨이입니다. 최신 버전은 2026년 12월 31일에 나온 6.38.1입니다.",
    metaDescription: "Manifest 리뷰: 로컬 모델, API 키, 구독을 하나의 자체 호스팅 주소로 묶습니다. Docker 설치, 로컬 모델 서버 연결, 요청 로그와 보관 기간을 정리했습니다.",
    twitterDescription: "Manifest 리뷰: 로컬 모델, API 키, 구독을 하나의 자체 호스팅 주소로 묶습니다. Docker 설치, 로컬 모델 서버 연결, 요청 로그와 보관 기간을 정리했습니다.",
    audience: "로컬 모델과 유료 API를 함께 쓰며 하나의 주소, 지출 한도, 자기 서버의 로그를 원하는 분에게 맞습니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Manifest LLM Gateway 리뷰",
    targetKeywords: [
      "manifest llm gateway",
      "manifest.build",
      "llm 게이트웨이 자체 호스팅",
      "llm 라우터 ollama",
      "mnfst llm-gateway"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Manifest는 Docker로 실행하는 MIT 라이선스의 무료 LLM 게이트웨이로, 로컬 모델, API 키, AI 구독을 하나의 OpenAI 호환 주소로 묶습니다.** **새 키는 요청 로그가 켜져 있으므로, 개인정보를 보내기 전에 보관 기간을 정하십시오.**",
    quickAnswerTop: {
      ko: {
        question: "Manifest에서 로컬 모델을 쓸 수 있습니까?",
        answer: "네. 자체 호스팅 게이트웨이는 Ollama, LM Studio, llama.cpp와 내 컴퓨터나 네트워크의 모든 OpenAI 호환 서버를 지원합니다.",
        bullets: [
          "자체 호스팅은 MIT 라이선스로 무료입니다.",
          "Docker가 필요하며, 함께 제공되는 Compose 파일에 PostgreSQL이 있습니다.",
          "최신 버전은 2026년 12월 31일의 6.38.1입니다."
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
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Manifest LLM Gateway란?",
        anchor: "what-is"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "설정 단계",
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
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 도구와 대안",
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
            text: "Manifest LLM Gateway는 에이전트와 앱의 AI 요청을 받아 선택한 모델로 전달하는 오픈소스 서버입니다."
          },
          {
            type: "plain-terms",
            text: "도구가 내 컴퓨터의 주소 하나를 가리키면, 게이트웨이가 로컬 모델과 클라우드 중 누가 답할지 정하고 사용 기록을 남깁니다."
          }
        ],
        items: [
          "최신 버전: 6.38.1(2026년 12월 31일 공개).",
          "라우팅: 사용자 규칙, 실패 시 대체 모델, 지출 한도, 게이트웨이가 고르는 모델 이름 \"auto\".",
          "로그: 새 키는 끄지 않으면 요청과 응답 전문을 기록합니다.",
          "외부 통신: 모델 카탈로그 확인, 지원 종료 목록 내려받기, 익명 사용 보고는 끌 때까지 동작합니다.",
          "Manifest Cloud는 신규 가입을 받지 않으므로 자체 호스팅으로 시작합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 공식 페이지, 문서, 소스 코드를 바탕으로 했습니다. PromptQuorum은 게이트웨이를 실행하지 않았으므로 라우팅 품질, 속도, 절감 효과는 평가하지 않습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        items: [
          "**로그 보관 기간을 정하십시오.** [개인정보 처리방침](https://manifest.build/privacy/)과 [환경 변수 페이지](https://manifest.build/docs/reference/environment-variables)는 365일이라고 하지만, [코드](https://github.com/mnfst/manifest/blob/main/packages/backend/src/database/request-recording-retention.service.ts)상 자체 호스팅 설치는 `REQUEST_RECORDING_RETENTION_DAYS`를 설정하지 않으면 기록을 계속 보관합니다. 직접 설정하십시오.",
          "**키별로 기록 여부를 정하십시오.** [요청 로그 문서](https://manifest.build/docs/request-logs)에 따르면 새 키는 켜져 있으며, 기록에는 프롬프트와 응답이 담깁니다.",
          "**원치 않는 외부 통신을 끄십시오.** [Docker 안내](https://github.com/mnfst/manifest/blob/main/docker/DOCKER_README.md)에 `MODEL_CATALOG_DISABLED`, `MODEL_DEPRECATIONS_DISABLED`, `MANIFEST_TELEMETRY_DISABLED`가 있으며, 사용 보고에는 합계만 담깁니다.",
          "**Autofix를 알아 두십시오.** 실패한 요청을 메시지 내용까지 Manifest로 보냅니다. 자체 호스팅에서는 기본적으로 꺼져 있습니다. 기존 계정이 계속 사용하는 클라우드에서는 [개인정보 처리방침](https://manifest.build/privacy/)에 따르면 기본적으로 켜져 있습니다.",
          "**구독을 연결하기 전에 제공업체 약관을 확인하십시오.** Manifest의 [공식 블로그](https://manifest.build/blog/banned-from-chatgpt-subscriptions/)는 구독이 개인용이며, 공유하면 OpenAI 약관에 어긋나고 Anthropic은 구독을 자사 앱으로 제한했다고 설명합니다."
        ]
      },
      overview: {
        id: "what-is",
        title: "Manifest LLM Gateway란?",
        content: [
          "**Manifest는 대시보드를 갖춘 프록시입니다. 소프트웨어가 요청을 보내면 연결해 둔 모델로 전달합니다.** 프로젝트는 내장 제공업체 연결 34개와 사용자 지정 엔드포인트로 700개가 넘는 모델을 쓸 수 있다고 밝힙니다.",
          "6.37.0부터 제공업체와 모델 목록이 Manifest의 모델 카탈로그에서 오므로, 업데이트 없이 새 모델이 나타납니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**가장 빠른 방법은 게이트웨이와 데이터베이스를 Docker에서 시작하는 설치 명령 하나입니다.**"
        ],
        columns: [
          "항목",
          "방법"
        ],
        rows: [
          {
            "항목": "공식 사이트",
            "방법": "[manifest.build](https://manifest.build/)"
          },
          {
            "항목": "설치 스크립트(macOS, Linux)",
            "방법": "`bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`"
          },
          {
            "항목": "Docker Compose 또는 docker run",
            "방법": "[자체 호스팅 안내](https://manifest.build/docs/self-hosted). Windows용 docker run 명령도 있습니다"
          },
          {
            "항목": "첫 실행",
            "방법": "`http://localhost:2099`를 열면 첫 계정이 관리자가 됩니다"
          },
          {
            "항목": "소스 코드",
            "방법": "[mnfst/manifest](https://github.com/mnfst/manifest), MIT 라이선스"
          },
          {
            "항목": "가격",
            "방법": "자체 호스팅: 무료. Manifest Cloud는 신규 계정을 받지 않습니다"
          },
          {
            "항목": "개인정보 처리방침",
            "방법": "[manifest.build/privacy](https://manifest.build/privacy/)"
          }
        ],
        note: "터미널과 Docker가 필요합니다. Compose 파일은 기본적으로 127.0.0.1에서만 대기하며, 단순한 `docker run` 예시는 이 제한 없이 2099 포트를 공개합니다. 예전 npm 방식은 더 이상 지원되지 않습니다."
      },
      setup: {
        id: "setup",
        title: "설정 단계",
        content: "**설치부터 첫 요청까지 다섯 단계입니다.**",
        numberedItems: [
          "Docker와 Compose v2가 설치된 상태에서 `bash <(curl -sSL https://raw.githubusercontent.com/mnfst/manifest/main/docker/install.sh)`를 실행합니다. 스크립트를 먼저 내려받아 읽을 수 있습니다.",
          "`http://localhost:2099`를 열고 관리자 계정을 만듭니다.",
          "Providers에서 제공업체를 연결합니다. API 키, 구독, 또는 Local의 Ollama, LM Studio, llama.cpp입니다.",
          "에이전트용 키를 만들어 복사합니다. `mnfst_`로 시작합니다.",
          "그 키로 도구를 `http://localhost:2099/v1`에 연결하고 모델 이름 `auto`를 씁니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: "**게이트웨이는 모델을 실행하지 않으므로 GPU는 모델 서버에만 관련됩니다.**",
        items: [
          "Compose v2가 포함된 Docker와 설치 스크립트용 curl.",
          "linux/amd64 및 linux/arm64 이미지.",
          "PostgreSQL(Compose 파일에 포함).",
          "로그를 켜면 기록을 저장할 디스크 공간."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**자체 호스팅 게이트웨이는 내 컴퓨터나 LAN의 모델 서버에 연결합니다.**",
        items: [
          "Ollama: 내장 타일로 `http://host.docker.internal:11434`에 연결하며, 다른 컴퓨터는 `OLLAMA_HOST`를 설정합니다.",
          "LM Studio: 서버를 `0.0.0.0`의 1234 포트로 시작합니다. 네트워크에서도 접근할 수 있게 됩니다.",
          "llama.cpp: `llama-server`를 `--host 0.0.0.0 --port 8080`으로 실행합니다.",
          "vLLM 등 OpenAI 호환 서버는 사용자 지정 제공업체로 추가합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        items: [
          "**하나의 엔드포인트.** OpenAI 호환이며 Anthropic 호환 연결도 문서화되어 있습니다.",
          "**로컬 모델.** Ollama, LM Studio, llama.cpp는 내장 타일이 있습니다.",
          "**라우팅과 대체.** 키별 규칙이 있고, 모델이 실패하면 다른 모델이 이어받습니다.",
          "**비용 관리.** 지출 추적, 한도, 알림, 키 태그.",
          "**조직용 기능.** 공식 사이트는 SSO, 역할, 감사 로그를 Manifest 팀이 조직에 맞춰 설정한다고 하므로, 무료 설치판에 있다고 여기지 마십시오."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        content: "**자주 쓰는 방법.**",
        items: [
          "`\"model\": \"auto\"`를 보내고 라우팅 규칙이 고르게 합니다.",
          "요청이 실패할 때 쓸 대체 모델을 정합니다.",
          "사용자, 프로젝트, 고객별로 키에 태그를 붙여 지출을 나누고 한도를 둡니다.",
          "요청 로그에서 어떤 모델이 얼마에 답했는지 확인합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**Docker 안내와 릴리스 노트에서 나온 주의점.**",
        items: [
          "`BETTER_AUTH_URL`이 브라우저 주소와 다르면 \"Invalid origin\"이 나옵니다.",
          "`MANIFEST_ENCRYPTION_KEY`는 첫 실행 전에 설정하십시오. 나중에 비밀값이 바뀌면 이전 기록을 복호화할 수 없습니다.",
          "PostgreSQL 덤프에는 요청 기록이 없으므로 해당 볼륨도 백업하십시오.",
          "`docker run`에서는 `PORT=2099`를 유지하십시오. 없으면 이미지는 3001에서 대기합니다.",
          "6.35.4 이전에는 사용자 지정 Responses API 제공업체에서 웹 검색 같은 호스팅 도구가 누락되었습니다([이슈](https://github.com/mnfst/manifest/issues/3218)). 업데이트하십시오."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "도구",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "도구": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 (MIT)",
            "주요 차이": "여러 API를 위한 프록시 겸 Python 라이브러리, 기업용 라이선스는 별도"
          },
          {
            "도구": "[New API](/ko/power-local-llm/new-api-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 (AGPL-3.0)",
            "주요 차이": "다수 사용자를 위한 키 배포와 과금 기능"
          },
          {
            "도구": "[Olla](/ko/power-local-llm/olla-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 (Apache-2.0)",
            "주요 차이": "자체 모델 서버 앞의 가벼운 프록시, 클라이언트 로그인 없음"
          }
        ],
        note: "용도에 따라 고르십시오. 구독과 지출 한도는 Manifest, 코드 라이브러리는 LiteLLM, 팀 안에서 키 배포는 New API, 여러 로컬 서버는 Olla입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Manifest에 GPU가 필요합니까?",
            a: "게이트웨이 안에서는 모델이 실행되지 않습니다. GPU는 연결하는 로컬 모델 서버에만 관련됩니다."
          },
          {
            q: "Manifest Cloud에 가입할 수 있습니까?",
            a: "아니요. 6.38.0부터 클라우드는 신규 계정을 받지 않습니다. 기존 계정은 그대로 로그인하며, 새 사용자는 자체 호스팅합니다."
          },
          {
            q: "요청 로그는 얼마나 보관됩니까?",
            a: "`REQUEST_RECORDING_RETENTION_DAYS`로 직접 정하십시오. 문서는 365일이라고 하지만, 코드상 이 변수가 없으면 자체 호스팅 기록은 계속 남습니다."
          },
          {
            q: "제공업체 요금은 누가 부담합니까?",
            a: "약관상 사용자입니다. 자신의 키나 구독을 연결하고 각 제공업체의 규칙을 따릅니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Manifest는 로컬 모델과 유료 API를 함께 쓰며 자기 서버에서 지출 한도와 읽기 쉬운 로그를 원하는 사람에게 맞습니다. 저장되는 프롬프트에 대비해 보관 기간을 정하고, 원치 않는 통신을 끄고, 제공업체 약관을 확인하십시오. 내 컴퓨터 여러 대에 요청을 나누기만 한다면 더 작은 프록시로 충분합니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Manifest 공식 사이트](https://manifest.build/)와 [법적 고지](https://manifest.build/legal-notice/), 2027년 1월 1일 확인",
          "[GitHub 저장소](https://github.com/mnfst/manifest): README, Docker 안내, 설정 코드, 변경 기록, 버전 6.38.1(2026년 12월 31일)",
          "[개인정보 처리방침](https://manifest.build/privacy/)과 [서비스 약관](https://manifest.build/terms/)",
          "[요청 로그](https://manifest.build/docs/request-logs), [텔레메트리](https://manifest.build/docs/reference/telemetry), [환경 변수](https://manifest.build/docs/reference/environment-variables) 문서"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[LiteLLM 리뷰](/ko/power-local-llm/litellm-review) — 널리 쓰이는 다중 제공사 프록시",
          "[New API 리뷰](/ko/power-local-llm/new-api-review) — 사용자와 할당량을 관리하는 게이트웨이",
          "[Olla 리뷰](/ko/power-local-llm/olla-review) — 자체 추론 서버용 프록시",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구"
        ]
      }
    }
  }
}
