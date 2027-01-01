// Phoenix review
// Slug: phoenix-review
// Sources read 2026-12-25 (no hands-on testing): https://arize.com/docs/phoenix, https://arize.com/docs/phoenix/self-hosting, https://arize.com/docs/phoenix/self-hosting/features/authentication, https://arize.com/docs/phoenix/self-hosting/security/privacy, https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal, https://arize.com/docs/phoenix/self-hosting/license, https://arize.com/docs/phoenix/pxi, https://github.com/Arize-ai/phoenix, https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0
// Updated 2027-01-01 (version 23.5.0, login behaviour from config.py, setup, hardware, local models); sources also: configuration, docker, ollama pages.
// No pictures (owner rule 2026-12-25).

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
    originalSource: "https://arize.com/docs/phoenix",
    nugget: {
      angle: "free self-hosted LLM tracing and evals with no feature limits, air-gap capable",
      fact: "The self-hosting page says Phoenix is free to self-host with no feature limitations and can run fully air-gapped.",
      sourceUrl: "https://arize.com/docs/phoenix/self-hosting",
      readDate: "2027-01-01"
    },
    theme: "Overview & Reference",
    title: "Arize Phoenix Review: Self-Hosted LLM Tracing and Evals",
    seoTitle: "Arize Phoenix Review: Self-Hosted LLM Tracing and Evals",
    intro: "[Arize Phoenix](https://arize.com/docs/phoenix) is a self-hostable tool for tracing and evaluating LLM applications, published by Arize AI under the Elastic License 2.0. This review is based on the official documentation, the repository and the release notes.",
    metaDescription: "Arize Phoenix review: LLM tracing, evals and a prompt playground on your own server. Setup with pip or Docker, login settings, Ollama and license.",
    twitterDescription: "Arize Phoenix review: LLM tracing, evals and a prompt playground on your own server. Setup with pip or Docker, login settings, Ollama and license.",
    audience: "Developers who build LLM applications or agents and want to see and score what happens inside them.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "arize phoenix review",
    targetKeywords: [
      "arize phoenix review",
      "arize phoenix self hosted",
      "arize phoenix authentication",
      "phoenix llm tracing",
      "arize phoenix ollama",
      "llm observability local",
      "arize phoenix license"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Arize Phoenix traces and evaluates LLM applications on your own server, and the maker says self-hosting is free with no feature limits.** **It can also run fully air-gapped.** Started with pip, it listens on your own machine.",
    quickAnswerTop: {
      en: {
        question: "Can Arize Phoenix run on my own machine?",
        answer: "Yes. `pip install arize-phoenix` and `phoenix serve` open the interface at localhost port 6006; Docker and Kubernetes are documented too.",
        bullets: [
          "Traces arrive through OpenTelemetry.",
          "On a network address it asks for a login by default.",
          "The license is Elastic License 2.0, not an OSI license."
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
        label: "Before You Install Phoenix",
        anchor: "before-you-install"
      },
      {
        label: "What Is Phoenix?",
        anchor: "what-is-phoenix"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set Up Phoenix",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Who Should Choose Something Else",
        anchor: "limits"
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
            text: "Arize Phoenix is a self-hosted tool that records what an LLM application does and helps you evaluate the results."
          },
          {
            type: "plain-terms",
            text: "It is a logbook for your AI app: every model call and step is recorded, so you can find where an answer went wrong."
          }
        ],
        items: [
          "Features: tracing, evaluations, datasets, experiments and a prompt playground.",
          "Login: off on localhost; on by default on network addresses.",
          "Analytics: the web UI collects basic analytics by default; it can be switched off.",
          "Version: 23.5.0 of 29 December 2026; last update 31 December 2026.",
          "License: Elastic License 2.0; Python 3.11 to 3.15."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not installed or run Phoenix. Based on the documentation, source code and release notes, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Phoenix",
        content: "**Check the login, analytics and license settings before others use your server.**",
        items: [
          "**Login:** the [configuration code](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py) requires it by default on network addresses, not on localhost. The [authentication page](https://arize.com/docs/phoenix/self-hosting/features/authentication) still says it is off by default, so set `PHOENIX_ENABLE_AUTH=True` yourself.",
          "**Analytics:** the [privacy page](https://arize.com/docs/phoenix/self-hosting/security/privacy) says the web UI collects basic analytics by default and loads some third-party scripts in the browser; `PHOENIX_TELEMETRY_ENABLED=false` switches this off.",
          "**License:** the [Elastic License 2.0](https://arize.com/docs/phoenix/self-hosting/license) does not allow offering Phoenix to third parties as a hosted or managed service.",
          "**Alternatives:** [Langfuse](/power-local-llm/langfuse-review), [Opik](/power-local-llm/opik-review) or [MLflow](/power-local-llm/mlflow-review)."
        ]
      },
      overview: {
        id: "what-is-phoenix",
        title: "What Is Phoenix?",
        content: [
          "**Phoenix shows what happened inside a request to an LLM application.** It receives traces through OpenTelemetry with the OpenInference conventions and shows calls, sessions and cost.",
          "On top of traces it offers evaluations with LLM or code evaluators, human annotation, datasets and experiments, prompt versioning and a playground. There is also a built-in MCP server and a px command-line tool."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Phoenix is free to self-host; Arize sells a separate managed product called Arize AX.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "Install",
            Details: "`pip install arize-phoenix` then `phoenix serve`, or `uvx arize-phoenix serve`"
          },
          {
            Item: "Website",
            Details: "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            Item: "Source code",
            Details: "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix), Elastic License 2.0"
          },
          {
            Item: "Version",
            Details: "[23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0), 29 December 2026"
          },
          {
            Item: "Last update",
            Details: "31 December 2026 (latest commit)"
          },
          {
            Item: "Privacy policy",
            Details: "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        note: "The [license page](https://arize.com/docs/phoenix/self-hosting/license) explains the Elastic License 2.0: you may not offer Phoenix to third parties as a hosted or managed service."
      },
      setup: {
        id: "setup",
        title: "Set Up Phoenix",
        content: [
          "**Install the package, start the server, then send your first trace.**"
        ],
        numberedItems: [
          "Use Python 3.11 to 3.15.",
          "Run `pip install arize-phoenix`, then `phoenix serve` (or `uvx arize-phoenix serve`).",
          "Open http://localhost:6006 in your browser.",
          "Instrument your application and send traces to http://localhost:6006/v1/traces (OTLP over HTTP) or port 4317 (gRPC).",
          "For a shared server use the [Docker image](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) with a pinned version and set `PHOENIX_ENABLE_AUTH=True` and `PHOENIX_SECRET`.",
          "Sign in as admin@localhost with the initial password admin, set a new password and create an API key."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**Phoenix runs no model itself; the documentation read for this review gives no minimum RAM or CPU.**"
        ],
        items: [
          "**Python:** 3.11 to 3.15 for the pip install.",
          "**Database:** SQLite by default; PostgreSQL 14 or later is supported.",
          "**Containers:** the Docker image is arizephoenix/phoenix; Kubernetes with Helm is documented.",
          "**Storage:** set `PHOENIX_WORKING_DIR` or `PHOENIX_SQL_DATABASE_URL`, because the [configuration page](https://arize.com/docs/phoenix/self-hosting/configuration) says the default database sits in a temporary folder."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Phoenix can trace models that run locally in Ollama.** The [Ollama guide](https://arize.com/docs/phoenix/integrations/llm-providers/ollama) uses the `openinference-instrumentation-ollama` package for the Python client and the OpenAI SDK for TypeScript and Go.",
          "The playground and evaluators call whichever model provider you configure; the models run there, not inside Phoenix."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        items: [
          "**Tracing.** OpenTelemetry and OpenInference, with an integration for Ollama.",
          "**Evaluation.** LLM and code evaluators, human annotation, datasets and experiments.",
          "**Prompts.** A playground and prompt versioning.",
          "**Assistant.** The optional [PXI agent](https://arize.com/docs/phoenix/pxi) needs credentials for a model provider and asks for approval before acting."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Find a bad answer:** open the trace and read every retrieval, tool and model call.",
          "**Score outputs:** run LLM or code evaluators over traces, or annotate by hand.",
          "**Compare prompts:** try versions in the playground and run them as experiments on a dataset."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**According to the maker, a self-hosted Phoenix does not send your trace data to Arize.** The web interface does collect basic analytics by default.",
          "The [privacy page](https://arize.com/docs/phoenix/self-hosting/security/privacy) says PHOENIX_ALLOW_EXTERNAL_RESOURCES=false is meant for air-gapped use: it disables telemetry, external fonts, web access of the assistant, an update check and a daily model price download. Prompts you send from the playground or assistant go to whichever model provider you configure."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers debugging agents or retrieval pipelines** who need to see each step.",
          "**Teams comparing prompt or model changes** with datasets and experiments.",
          "**Users with local models** who want traces to stay on their own server."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Who Should Choose Something Else",
        items: [
          "**You need an OSI-approved license:** Elastic License 2.0 is source-available and restricts offering Phoenix as a service.",
          "**You want the tool to run the model:** Phoenix records and scores; it does not include a language model.",
          "**You only need experiment tracking with an Apache-2.0 license:** look at MLflow."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Enabling login on a running server without a plan:** traces stop and API access is blocked until API keys are created.",
          "**Keeping data in the default location:** point the database to a persistent path before you rely on it.",
          "**Expecting automatic cleanup:** the default retention is 0, which keeps traces indefinitely.",
          "**Running an unpinned Docker image:** pin the version for production."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[Langfuse](/power-local-llm/langfuse-review)",
            Platforms: "Docker / Kubernetes",
            License: "MIT + commercial ee/",
            "Key difference": "Tracing, prompts and evaluation on a self-hosted server with Docker or Kubernetes"
          },
          {
            App: "[Opik](/power-local-llm/opik-review)",
            Platforms: "macOS / Windows / Linux / Docker",
            License: "Apache-2.0",
            "Key difference": "Tracing and evaluation; the self-hosted version has no user management"
          },
          {
            App: "[MLflow](/power-local-llm/mlflow-review)",
            Platforms: "macOS / Windows / Linux / Docker",
            License: "Apache-2.0",
            "Key difference": "Experiment tracking and LLM tracing; no login unless you enable it"
          }
        ],
        note: "The tools overlap in part; the license and login columns are the practical differences."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Arize Phoenix free?",
            a: "Self-hosting is free under the Elastic License 2.0. Model provider calls are billed by the provider."
          },
          {
            q: "Does Phoenix send data to Arize?",
            a: "The [privacy page](https://arize.com/docs/phoenix/self-hosting/security/privacy) says self-hosted trace data is not sent to Arize, while the web UI collects basic analytics unless you disable it."
          },
          {
            q: "Is Phoenix open source?",
            a: "The documentation calls it open source, but the Elastic License 2.0 is not an OSI-approved license and limits offering it as a hosted service."
          },
          {
            q: "Does Phoenix require a login?",
            a: "On localhost it does not. On network addresses, including the Docker image, login is required by default in the current code; set `PHOENIX_ENABLE_AUTH=True` to be explicit."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Phoenix suits developers who want tracing and evaluation on their own server and already use OpenTelemetry or plan to. Set the login, decide on analytics and check the license terms before a team or a customer depends on it."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Phoenix documentation](https://arize.com/docs/phoenix)",
          "[Self-hosting](https://arize.com/docs/phoenix/self-hosting)",
          "[Authentication](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[Privacy](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[Terminal deployment](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[License](https://arize.com/docs/phoenix/self-hosting/license)",
          "[PXI assistant](https://arize.com/docs/phoenix/pxi)",
          "[Repository and README](https://github.com/Arize-ai/phoenix)",
          "[Release 23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)",
          "[Configuration](https://arize.com/docs/phoenix/self-hosting/configuration) and [configuration code at 23.5.0](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py), read 1 January 2027",
          "[Docker deployment](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) and [Ollama integration](https://arize.com/docs/phoenix/integrations/llm-providers/ollama), read 1 January 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Langfuse Review](/power-local-llm/langfuse-review) — self-hosted tracing and evaluation",
          "[Opik Review](/power-local-llm/opik-review) — LLM tracing and evals",
          "[MLflow Review](/power-local-llm/mlflow-review) — experiment tracking with tracing",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Arize Phoenix Review: Self-Hosted LLM Tracing and Evals",
      description: "Arize Phoenix review: LLM tracing, evals and a prompt playground on your own server. Setup with pip or Docker, login settings, Ollama and license.",
      url: "https://www.promptquorum.com/power-local-llm/phoenix-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Phoenix",
          url: "https://arize.com/docs/phoenix"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/phoenix-review"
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
          name: "Phoenix Review",
          item: "https://www.promptquorum.com/power-local-llm/phoenix-review"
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
    title: "Arize Phoenix Rezension: LLM-Tracing auf eigenem Server",
    seoTitle: "Arize Phoenix Rezension: LLM-Tracing auf eigenem Server",
    intro: "[Arize Phoenix](https://arize.com/docs/phoenix) ist ein selbst hostbares Werkzeug zum Tracing und Bewerten von LLM-Anwendungen, veröffentlicht von Arize AI unter der Elastic License 2.0. Grundlage dieser Rezension sind die offizielle Dokumentation, das Repository und die Release Notes.",
    metaDescription: "Arize Phoenix Rezension: LLM-Tracing, Evals und Prompt-Playground auf eigenem Server. Einrichtung mit pip oder Docker, Login, Ollama und Lizenz.",
    twitterDescription: "Arize Phoenix Rezension: LLM-Tracing, Evals und Prompt-Playground auf eigenem Server. Einrichtung mit pip oder Docker, Login, Ollama und Lizenz.",
    audience: "Für Entwickler von LLM-Anwendungen oder Agenten, die sehen und bewerten wollen, was darin passiert.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Arize Phoenix Rezension",
    targetKeywords: [
      "Arize Phoenix Rezension",
      "Arize Phoenix selbst hosten",
      "Arize Phoenix Authentifizierung",
      "Phoenix LLM Tracing",
      "Arize Phoenix Ollama",
      "LLM Observability lokal",
      "Arize Phoenix Lizenz"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Arize Phoenix zeichnet LLM-Anwendungen auf Ihrem eigenen Server auf und bewertet sie; laut Hersteller ist das Selbsthosting kostenlos und ohne Funktionsgrenzen.** **Es lässt sich auch vollständig ohne Internet betreiben.** Per pip gestartet, lauscht es nur auf Ihrem Rechner.",
    quickAnswerTop: {
      de: {
        question: "Läuft Arize Phoenix auf dem eigenen Rechner?",
        answer: "Ja. Mit `pip install arize-phoenix` und `phoenix serve` öffnen Sie die Oberfläche auf localhost, Port 6006; Docker und Kubernetes sind ebenfalls dokumentiert.",
        bullets: [
          "Traces kommen über OpenTelemetry an.",
          "Auf einer Netzwerkadresse verlangt es ab Werk eine Anmeldung.",
          "Die Lizenz ist die Elastic License 2.0, keine OSI-Lizenz."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Phoenix installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Phoenix?",
        anchor: "what-is-phoenix"
      },
      {
        label: "Bezug und Installation",
        anchor: "get-it"
      },
      {
        label: "Phoenix einrichten",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen es sich eignet",
        anchor: "who-should-use"
      },
      {
        label: "Wann etwas anderes passt",
        anchor: "limits"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Mitbewerber und Alternativen",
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
            text: "Arize Phoenix ist ein selbst gehostetes Werkzeug, das aufzeichnet, was eine LLM-Anwendung tut, und bei der Bewertung hilft."
          },
          {
            type: "plain-terms",
            text: "Es ist ein Logbuch für Ihre KI-App: Jeder Modellaufruf und jeder Schritt wird festgehalten, damit Sie Fehlerquellen finden."
          }
        ],
        items: [
          "Funktionen: Tracing, Bewertungen, Datensätze, Experimente, Prompt-Playground.",
          "Login: auf localhost aus; auf Netzwerkadressen ab Werk an.",
          "Analytik: Die Weboberfläche erfasst ab Werk Basisdaten; abschaltbar.",
          "Version: 23.5.0 vom 29. Dezember 2026; letztes Update am 31. Dezember 2026.",
          "Lizenz: Elastic License 2.0; Python 3.11 bis 3.15."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst ausprobiert: PromptQuorum hat Phoenix weder installiert noch ausgeführt. Grundlage sind Dokumentation, Quellcode und Release Notes, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Phoenix installieren",
        content: "**Prüfen Sie Login, Analytik und Lizenz, bevor andere Ihren Server nutzen.**",
        items: [
          "**Login:** Laut [Konfigurationscode](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py) ist er auf Netzwerkadressen ab Werk Pflicht, auf localhost nicht. Die [Seite zur Authentifizierung](https://arize.com/docs/phoenix/self-hosting/features/authentication) nennt ihn noch als standardmäßig aus; setzen Sie deshalb selbst `PHOENIX_ENABLE_AUTH=True`.",
          "**Analytik:** Laut [Datenschutzseite](https://arize.com/docs/phoenix/self-hosting/security/privacy) erfasst die Weboberfläche ab Werk Basisdaten und lädt einige Drittanbieter-Skripte im Browser; `PHOENIX_TELEMETRY_ENABLED=false` schaltet das ab.",
          "**Lizenz:** Die [Elastic License 2.0](https://arize.com/docs/phoenix/self-hosting/license) erlaubt nicht, Phoenix Dritten als gehosteten oder verwalteten Dienst anzubieten.",
          "**Alternativen:** [Langfuse](/de/power-local-llm/langfuse-review), [Opik](/de/power-local-llm/opik-review) oder [MLflow](/de/power-local-llm/mlflow-review)."
        ]
      },
      overview: {
        id: "what-is-phoenix",
        title: "Was ist Phoenix?",
        content: [
          "**Phoenix zeigt, was innerhalb einer Anfrage an eine LLM-Anwendung passiert ist.** Es empfängt Traces über OpenTelemetry mit den OpenInference-Konventionen und zeigt Aufrufe, Sitzungen und Kosten.",
          "Darauf aufbauend gibt es Bewertungen mit LLM- oder Code-Evaluatoren, menschliche Annotation, Datensätze und Experimente, Prompt-Versionierung und einen Playground, außerdem einen eingebauten MCP-Server und das Kommandozeilenwerkzeug px."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Installation",
        content: [
          "**Phoenix lässt sich kostenlos selbst hosten; Arize verkauft daneben das verwaltete Produkt Arize AX.**"
        ],
        columns: [
          "Punkt",
          "Angaben"
        ],
        rows: [
          {
            Punkt: "Installation",
            Angaben: "`pip install arize-phoenix`, dann `phoenix serve`, oder `uvx arize-phoenix serve`"
          },
          {
            Punkt: "Website",
            Angaben: "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            Punkt: "Quellcode",
            Angaben: "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix), Elastic License 2.0"
          },
          {
            Punkt: "Version",
            Angaben: "[23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0), 29. Dezember 2026"
          },
          {
            Punkt: "Letztes Update",
            Angaben: "31. Dezember 2026 (letzter Commit)"
          },
          {
            Punkt: "Datenschutzerklärung",
            Angaben: "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        note: "Die [Lizenzseite](https://arize.com/docs/phoenix/self-hosting/license) erklärt die Elastic License 2.0: Sie dürfen Phoenix Dritten nicht als gehosteten oder verwalteten Dienst anbieten."
      },
      setup: {
        id: "setup",
        title: "Phoenix einrichten",
        content: [
          "**Paket installieren, Server starten, dann den ersten Trace senden.**"
        ],
        numberedItems: [
          "Verwenden Sie Python 3.11 bis 3.15.",
          "Führen Sie `pip install arize-phoenix` und danach `phoenix serve` aus (oder `uvx arize-phoenix serve`).",
          "Öffnen Sie http://localhost:6006 im Browser.",
          "Instrumentieren Sie Ihre Anwendung und senden Sie Traces an http://localhost:6006/v1/traces (OTLP über HTTP) oder Port 4317 (gRPC).",
          "Für einen gemeinsam genutzten Server nehmen Sie das [Docker-Image](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) mit fester Version und setzen `PHOENIX_ENABLE_AUTH=True` sowie `PHOENIX_SECRET`.",
          "Melden Sie sich als admin@localhost mit dem Startpasswort admin an, vergeben Sie ein neues Passwort und legen Sie einen API-Schlüssel an."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardwareanforderungen",
        content: [
          "**Phoenix führt selbst kein Modell aus; die für diese Rezension gelesene Dokumentation nennt kein Minimum für RAM oder CPU.**"
        ],
        items: [
          "**Python:** 3.11 bis 3.15 für die pip-Installation.",
          "**Datenbank:** standardmäßig SQLite; PostgreSQL ab Version 14 wird unterstützt.",
          "**Container:** Das Docker-Image heißt arizephoenix/phoenix; Kubernetes mit Helm ist dokumentiert.",
          "**Speicherort:** Setzen Sie `PHOENIX_WORKING_DIR` oder `PHOENIX_SQL_DATABASE_URL`, denn laut [Konfigurationsseite](https://arize.com/docs/phoenix/self-hosting/configuration) liegt die Standarddatenbank in einem temporären Ordner."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Phoenix kann Modelle aufzeichnen, die lokal in Ollama laufen.** Die [Ollama-Anleitung](https://arize.com/docs/phoenix/integrations/llm-providers/ollama) nutzt das Paket `openinference-instrumentation-ollama` für den Python-Client und das OpenAI-SDK für TypeScript und Go.",
          "Playground und Evaluatoren rufen den von Ihnen eingerichteten Modellanbieter auf; die Modelle laufen dort, nicht in Phoenix."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        items: [
          "**Tracing.** OpenTelemetry und OpenInference, mit Ollama-Integration.",
          "**Bewertung.** LLM- und Code-Evaluatoren, menschliche Annotation, Datensätze und Experimente.",
          "**Prompts.** Playground und Versionierung.",
          "**Assistent.** Der optionale [PXI-Agent](https://arize.com/docs/phoenix/pxi) braucht Zugangsdaten eines Modellanbieters und fragt vor Aktionen um Erlaubnis."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Schlechte Antwort finden:** Öffnen Sie den Trace und lesen Sie jeden Abruf-, Werkzeug- und Modellaufruf.",
          "**Ausgaben bewerten:** Lassen Sie LLM- oder Code-Evaluatoren über Traces laufen oder annotieren Sie von Hand.",
          "**Prompts vergleichen:** Testen Sie Varianten im Playground und führen Sie sie als Experimente auf einem Datensatz aus."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Nach Angaben des Anbieters sendet ein selbst gehostetes Phoenix keine Trace-Daten an Arize.** Die Weboberfläche erfasst allerdings ab Werk Basisanalytik.",
          "Laut [Datenschutzseite](https://arize.com/docs/phoenix/self-hosting/security/privacy) ist PHOENIX_ALLOW_EXTERNAL_RESOURCES=false für abgeschottete Umgebungen gedacht: Es schaltet Telemetrie, externe Schriften, Webzugriff des Assistenten, Update-Prüfung und den täglichen Abruf von Modellpreisen ab. Prompts aus Playground oder Assistent gehen an den Anbieter, den Sie konfigurieren."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es sich eignet",
        items: [
          "**Entwickler, die Agenten oder Retrieval-Pipelines debuggen,** und jeden Schritt sehen müssen.",
          "**Teams, die Prompt- oder Modelländerungen** mit Datensätzen und Experimenten vergleichen.",
          "**Nutzer lokaler Modelle,** bei denen Traces auf dem eigenen Server bleiben sollen."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Wann etwas anderes passt",
        items: [
          "**Sie brauchen eine OSI-Lizenz:** Die Elastic License 2.0 ist source-available und beschränkt das Anbieten von Phoenix als Dienst.",
          "**Das Werkzeug soll das Modell ausführen:** Phoenix zeichnet auf und bewertet; ein Sprachmodell ist nicht enthalten.",
          "**Sie brauchen nur Experiment-Tracking unter Apache-2.0:** Sehen Sie sich MLflow an."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Login auf einem laufenden Server ohne Plan einschalten:** Traces bleiben aus und der API-Zugriff ist gesperrt, bis API-Schlüssel angelegt sind.",
          "**Daten am Standardort lassen:** Legen Sie die Datenbank auf einen dauerhaften Pfad, bevor Sie sich darauf verlassen.",
          "**Automatisches Aufräumen erwarten:** Die Standard-Aufbewahrung ist 0, Traces bleiben also unbegrenzt.",
          "**Ein Docker-Image ohne feste Version betreiben:** Legen Sie für den Produktivbetrieb die Version fest."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Mitbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Langfuse](/de/power-local-llm/langfuse-review)",
            Plattformen: "Docker / Kubernetes",
            Lizenz: "MIT + commercial ee/",
            "Wichtigster Unterschied": "Tracing, Prompts und Bewertung auf eigenem Server mit Docker oder Kubernetes"
          },
          {
            App: "[Opik](/de/power-local-llm/opik-review)",
            Plattformen: "macOS / Windows / Linux / Docker",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Tracing und Bewertung; die selbst gehostete Version hat keine Benutzerverwaltung"
          },
          {
            App: "[MLflow](/de/power-local-llm/mlflow-review)",
            Plattformen: "macOS / Windows / Linux / Docker",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Experiment-Tracking und LLM-Tracing; Login nur, wenn aktiviert"
          }
        ],
        note: "Die Werkzeuge überschneiden sich teilweise; praktisch unterscheiden sie sich bei Lizenz und Anmeldung."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Arize Phoenix kostenlos?",
            a: "Das Selbsthosting ist unter der Elastic License 2.0 kostenlos. Aufrufe bei Modellanbietern rechnet der Anbieter ab."
          },
          {
            q: "Sendet Phoenix Daten an Arize?",
            a: "Laut [Datenschutzseite](https://arize.com/docs/phoenix/self-hosting/security/privacy) gehen selbst gehostete Trace-Daten nicht an Arize, die Weboberfläche erfasst aber Basisanalytik, solange Sie das nicht abschalten."
          },
          {
            q: "Ist Phoenix Open Source?",
            a: "Die Dokumentation nennt es Open Source, die Elastic License 2.0 ist aber keine OSI-anerkannte Lizenz und beschränkt das Angebot als gehosteten Dienst."
          },
          {
            q: "Verlangt Phoenix eine Anmeldung?",
            a: "Auf localhost nicht. Auf Netzwerkadressen, auch im Docker-Image, ist sie im aktuellen Code ab Werk Pflicht; mit `PHOENIX_ENABLE_AUTH=True` legen Sie es ausdrücklich fest."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Phoenix passt zu Entwicklern, die Tracing und Bewertung auf eigenem Server wollen und OpenTelemetry bereits nutzen oder einplanen. Legen Sie den Login fest, entscheiden Sie über die Analytik und prüfen Sie die Lizenz, bevor ein Team oder Kunde davon abhängt."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Phoenix-Dokumentation](https://arize.com/docs/phoenix)",
          "[Selbsthosting](https://arize.com/docs/phoenix/self-hosting)",
          "[Authentifizierung](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[Datenschutz](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[Bereitstellung per Terminal](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[Lizenz](https://arize.com/docs/phoenix/self-hosting/license)",
          "[PXI-Assistent](https://arize.com/docs/phoenix/pxi)",
          "[Repository und README](https://github.com/Arize-ai/phoenix)",
          "[Release 23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)",
          "[Konfiguration](https://arize.com/docs/phoenix/self-hosting/configuration) und [Konfigurationscode von 23.5.0](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py), gelesen am 1. Januar 2027",
          "[Docker-Bereitstellung](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) und [Ollama-Integration](https://arize.com/docs/phoenix/integrations/llm-providers/ollama), gelesen am 1. Januar 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Langfuse Rezension](/de/power-local-llm/langfuse-review) — selbst gehostetes Tracing und Bewerten",
          "[Opik Rezension](/de/power-local-llm/opik-review) — LLM-Tracing und Evals",
          "[MLflow Rezension](/de/power-local-llm/mlflow-review) — Experiment-Tracking mit Tracing",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge"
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
    title: "Reseña Arize Phoenix: trazas y evals LLM autoalojadas",
    seoTitle: "Reseña Arize Phoenix: trazas y evals LLM autoalojadas",
    intro: "[Arize Phoenix](https://arize.com/docs/phoenix) es una herramienta autoalojable para trazar y evaluar aplicaciones LLM, publicada por Arize AI con licencia Elastic License 2.0. Este análisis se basa en la documentación oficial, el repositorio y las notas de versión.",
    metaDescription: "Reseña de Arize Phoenix: trazas LLM, evaluaciones y playground de prompts en tu servidor. Instalación con pip o Docker, login, Ollama y licencia.",
    twitterDescription: "Reseña de Arize Phoenix: trazas LLM, evaluaciones y playground de prompts en tu servidor. Instalación con pip o Docker, login, Ollama y licencia.",
    audience: "Desarrolladores de aplicaciones o agentes LLM que quieren ver y puntuar lo que ocurre dentro.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Arize Phoenix análisis",
    targetKeywords: [
      "Arize Phoenix análisis",
      "Arize Phoenix autoalojado",
      "autenticación Arize Phoenix",
      "Phoenix trazas LLM",
      "Arize Phoenix Ollama",
      "observabilidad LLM local",
      "licencia Arize Phoenix"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Arize Phoenix registra y evalúa aplicaciones LLM en tu propio servidor, y según el fabricante el autoalojamiento es gratuito y sin límites de funciones.** **También puede funcionar totalmente aislado de internet.** Iniciado con pip, solo escucha en tu equipo.",
    quickAnswerTop: {
      es: {
        question: "¿Arize Phoenix funciona en mi propio equipo?",
        answer: "Sí. Con `pip install arize-phoenix` y `phoenix serve` abres la interfaz en localhost, puerto 6006; Docker y Kubernetes también están documentados.",
        bullets: [
          "Las trazas llegan mediante OpenTelemetry.",
          "En una dirección de red pide inicio de sesión por defecto.",
          "La licencia es Elastic License 2.0, no una licencia OSI."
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
        label: "Antes de instalar Phoenix",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Phoenix?",
        anchor: "what-is-phoenix"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Configurar Phoenix",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelos locales",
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
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Cuándo elegir otra cosa",
        anchor: "limits"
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
            text: "Arize Phoenix es una herramienta autoalojada que registra lo que hace una aplicación LLM y ayuda a evaluar los resultados."
          },
          {
            type: "plain-terms",
            text: "Es un cuaderno de bitácora de tu app de IA: cada llamada y paso queda anotado para ver dónde falló una respuesta."
          }
        ],
        items: [
          "Funciones: trazas, evaluaciones, conjuntos de datos, experimentos y playground de prompts.",
          "Login: desactivado en localhost; exigido por defecto en direcciones de red.",
          "Analítica: la interfaz web recoge datos básicos por defecto; se puede apagar.",
          "Versión: 23.5.0 del 29 de diciembre de 2026; última actualización el 31 de diciembre de 2026.",
          "Licencia: Elastic License 2.0; Python de 3.11 a 3.15."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba propia: PromptQuorum no ha instalado ni ejecutado Phoenix. Se basa en la documentación, el código y las notas de versión, leídos el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Phoenix",
        content: "**Revisa el login, la analítica y la licencia antes de que otros usen tu servidor.**",
        items: [
          "**Login:** según el [código de configuración](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py), es obligatorio por defecto en direcciones de red, no en localhost. La [página de autenticación](https://arize.com/docs/phoenix/self-hosting/features/authentication) aún dice que viene desactivado, así que define tú `PHOENIX_ENABLE_AUTH=True`.",
          "**Analítica:** según la [página de privacidad](https://arize.com/docs/phoenix/self-hosting/security/privacy), la interfaz recoge datos básicos por defecto y carga algunos scripts de terceros en el navegador; `PHOENIX_TELEMETRY_ENABLED=false` lo desactiva.",
          "**Licencia:** la [Elastic License 2.0](https://arize.com/docs/phoenix/self-hosting/license) no permite ofrecer Phoenix a terceros como servicio alojado o gestionado.",
          "**Alternativas:** [Langfuse](/es/power-local-llm/langfuse-review), [Opik](/es/power-local-llm/opik-review) o [MLflow](/es/power-local-llm/mlflow-review)."
        ]
      },
      overview: {
        id: "what-is-phoenix",
        title: "¿Qué es Phoenix?",
        content: [
          "**Phoenix muestra qué pasó dentro de una petición a una aplicación LLM.** Recibe trazas por OpenTelemetry con las convenciones OpenInference y muestra llamadas, sesiones y coste.",
          "Sobre ellas ofrece evaluaciones con LLM o código, anotación humana, conjuntos de datos y experimentos, versiones de prompts y un playground, además de un servidor MCP integrado y la herramienta px."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Phoenix se puede autoalojar gratis; Arize vende aparte el producto gestionado Arize AX.**"
        ],
        columns: [
          "Elemento",
          "Detalle"
        ],
        rows: [
          {
            Elemento: "Instalación",
            Detalle: "`pip install arize-phoenix` y `phoenix serve`, o `uvx arize-phoenix serve`"
          },
          {
            Elemento: "Sitio web",
            Detalle: "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            Elemento: "Código fuente",
            Detalle: "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix), Elastic License 2.0"
          },
          {
            Elemento: "Versión",
            Detalle: "[23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0), 29 de diciembre de 2026"
          },
          {
            Elemento: "Última actualización",
            Detalle: "31 de diciembre de 2026 (último commit)"
          },
          {
            Elemento: "Política de privacidad",
            Detalle: "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        note: "La [página de licencia](https://arize.com/docs/phoenix/self-hosting/license) explica Elastic License 2.0: no puedes ofrecer Phoenix a terceros como servicio alojado o gestionado."
      },
      setup: {
        id: "setup",
        title: "Configurar Phoenix",
        content: [
          "**Instala el paquete, inicia el servidor y envía tu primera traza.**"
        ],
        numberedItems: [
          "Usa Python de 3.11 a 3.15.",
          "Ejecuta `pip install arize-phoenix` y después `phoenix serve` (o `uvx arize-phoenix serve`).",
          "Abre http://localhost:6006 en el navegador.",
          "Instrumenta tu aplicación y envía las trazas a http://localhost:6006/v1/traces (OTLP por HTTP) o al puerto 4317 (gRPC).",
          "Para un servidor compartido usa la [imagen de Docker](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) con una versión fija y define `PHOENIX_ENABLE_AUTH=True` y `PHOENIX_SECRET`.",
          "Entra como admin@localhost con la contraseña inicial admin, cámbiala y crea una clave de API."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Phoenix no ejecuta ningún modelo; la documentación leída para esta reseña no indica un mínimo de RAM ni de CPU.**"
        ],
        items: [
          "**Python:** de 3.11 a 3.15 para la instalación con pip.",
          "**Base de datos:** SQLite por defecto; se admite PostgreSQL 14 o posterior.",
          "**Contenedores:** la imagen de Docker es arizephoenix/phoenix; Kubernetes con Helm está documentado.",
          "**Almacenamiento:** define `PHOENIX_WORKING_DIR` o `PHOENIX_SQL_DATABASE_URL`, porque la [página de configuración](https://arize.com/docs/phoenix/self-hosting/configuration) dice que la base de datos por defecto está en una carpeta temporal."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: [
          "**Phoenix puede registrar modelos que se ejecutan en local con Ollama.** La [guía de Ollama](https://arize.com/docs/phoenix/integrations/llm-providers/ollama) usa el paquete `openinference-instrumentation-ollama` para el cliente de Python y el SDK de OpenAI para TypeScript y Go.",
          "El playground y los evaluadores llaman al proveedor de modelos que configures; los modelos se ejecutan allí, no dentro de Phoenix."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        items: [
          "**Trazas.** OpenTelemetry y OpenInference, con integración para Ollama.",
          "**Evaluación.** Evaluadores LLM y de código, anotación humana, datos y experimentos.",
          "**Prompts.** Playground y control de versiones.",
          "**Asistente.** El [agente PXI](https://arize.com/docs/phoenix/pxi) opcional necesita credenciales de un proveedor de modelos y pide permiso antes de actuar."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Localizar una mala respuesta:** abre la traza y lee cada llamada de recuperación, herramienta y modelo.",
          "**Puntuar salidas:** ejecuta evaluadores LLM o de código sobre las trazas, o anota a mano.",
          "**Comparar prompts:** prueba versiones en el playground y ejecútalas como experimentos sobre un conjunto de datos."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según el autor, un Phoenix autoalojado no envía tus trazas a Arize.** La interfaz web sí recoge analítica básica por defecto.",
          "La [página de privacidad](https://arize.com/docs/phoenix/self-hosting/security/privacy) dice que PHOENIX_ALLOW_EXTERNAL_RESOURCES=false está pensado para entornos aislados: desactiva telemetría, fuentes externas, acceso web del asistente, comprobación de versiones y la descarga diaria de precios. Los prompts del playground o del asistente van al proveedor que configures."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores que depuran agentes o sistemas RAG** y necesitan ver cada paso.",
          "**Equipos que comparan cambios** de prompts o modelos con datos y experimentos.",
          "**Usuarios de modelos locales** que quieren las trazas en su servidor."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Cuándo elegir otra cosa",
        items: [
          "**Necesitas una licencia OSI:** la Elastic License 2.0 es «source-available» y limita ofrecer Phoenix como servicio.",
          "**Quieres que la herramienta ejecute el modelo:** Phoenix registra y puntúa; no incluye un modelo de lenguaje.",
          "**Solo necesitas seguimiento de experimentos con Apache-2.0:** mira MLflow."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Activar el login en un servidor en marcha sin preparación:** las trazas se detienen y el acceso por API queda bloqueado hasta crear claves de API.",
          "**Dejar los datos en la ubicación por defecto:** apunta la base de datos a una ruta persistente antes de depender de ella.",
          "**Esperar limpieza automática:** la retención por defecto es 0, así que las trazas se guardan sin límite.",
          "**Usar una imagen de Docker sin versión fija:** fija la versión en producción."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[Langfuse](/es/power-local-llm/langfuse-review)",
            Plataformas: "Docker / Kubernetes",
            Licencia: "MIT + commercial ee/",
            "Diferencia principal": "Trazas, prompts y evaluación en servidor propio con Docker o Kubernetes"
          },
          {
            App: "[Opik](/es/power-local-llm/opik-review)",
            Plataformas: "macOS / Windows / Linux / Docker",
            Licencia: "Apache-2.0",
            "Diferencia principal": "Trazas y evaluación; la versión autoalojada no gestiona usuarios"
          },
          {
            App: "[MLflow](/es/power-local-llm/mlflow-review)",
            Plataformas: "macOS / Windows / Linux / Docker",
            Licencia: "Apache-2.0",
            "Diferencia principal": "Seguimiento de experimentos y trazas LLM; sin login salvo que lo actives"
          }
        ],
        note: "Las herramientas se solapan en parte; la licencia y el login marcan la diferencia práctica."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Arize Phoenix es gratis?",
            a: "El autoalojamiento es gratuito bajo Elastic License 2.0. Las llamadas a proveedores de modelos las cobra el proveedor."
          },
          {
            q: "¿Phoenix envía datos a Arize?",
            a: "La [página de privacidad](https://arize.com/docs/phoenix/self-hosting/security/privacy) dice que las trazas autoalojadas no van a Arize, pero la interfaz recoge analítica básica si no la desactivas."
          },
          {
            q: "¿Phoenix es código abierto?",
            a: "La documentación lo llama así, pero Elastic License 2.0 no está aprobada por la OSI y limita ofrecerlo como servicio alojado."
          },
          {
            q: "¿Phoenix exige iniciar sesión?",
            a: "En localhost no. En direcciones de red, incluida la imagen de Docker, el código actual lo exige por defecto; define `PHOENIX_ENABLE_AUTH=True` para dejarlo explícito."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Phoenix encaja con quien quiere trazas y evaluación en su propio servidor y ya usa OpenTelemetry o piensa usarlo. Configura el login, decide sobre la analítica y revisa la licencia antes de que un equipo o un cliente dependa de él."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Documentación de Phoenix](https://arize.com/docs/phoenix)",
          "[Autoalojamiento](https://arize.com/docs/phoenix/self-hosting)",
          "[Autenticación](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[Privacidad](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[Despliegue en terminal](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[Licencia](https://arize.com/docs/phoenix/self-hosting/license)",
          "[Asistente PXI](https://arize.com/docs/phoenix/pxi)",
          "[Repositorio y README](https://github.com/Arize-ai/phoenix)",
          "[Versión 23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)",
          "[Configuración](https://arize.com/docs/phoenix/self-hosting/configuration) y [código de configuración de la 23.5.0](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py), leídos el 1 de enero de 2027",
          "[Despliegue con Docker](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) e [integración con Ollama](https://arize.com/docs/phoenix/integrations/llm-providers/ollama), leídos el 1 de enero de 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Langfuse análisis](/es/power-local-llm/langfuse-review) — trazas y evaluación autoalojadas",
          "[Opik análisis](/es/power-local-llm/opik-review) — trazas y evaluaciones de LLM",
          "[MLflow análisis](/es/power-local-llm/mlflow-review) — experimentos con trazas",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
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
    title: "Avis Arize Phoenix : traces et évals LLM auto-hébergées",
    seoTitle: "Avis Arize Phoenix : traces et évals LLM auto-hébergées",
    intro: "[Arize Phoenix](https://arize.com/docs/phoenix) est un outil auto-hébergeable de traçage et d’évaluation d’applications LLM, publié par Arize AI sous Elastic License 2.0. Cette analyse repose sur la documentation officielle, le dépôt et les notes de version.",
    metaDescription: "Avis Arize Phoenix : traçage LLM, évaluations et playground de prompts sur votre serveur. Installation pip ou Docker, connexion, Ollama et licence.",
    twitterDescription: "Avis Arize Phoenix : traçage LLM, évaluations et playground de prompts sur votre serveur. Installation pip ou Docker, connexion, Ollama et licence.",
    audience: "Développeurs d’applications ou d’agents LLM qui veulent voir et noter ce qui s’y passe.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Arize Phoenix avis",
    targetKeywords: [
      "Arize Phoenix avis",
      "Arize Phoenix auto-hébergé",
      "authentification Arize Phoenix",
      "Phoenix traçage LLM",
      "Arize Phoenix Ollama",
      "observabilité LLM locale",
      "licence Arize Phoenix"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Arize Phoenix trace et évalue des applications LLM sur votre propre serveur, et l’éditeur indique que l’auto-hébergement est gratuit, sans limite de fonctions.** **Il peut aussi fonctionner entièrement hors ligne.** Lancé avec pip, il n’écoute que sur votre machine.",
    quickAnswerTop: {
      fr: {
        question: "Arize Phoenix tourne-t-il sur ma machine ?",
        answer: "Oui. `pip install arize-phoenix` puis `phoenix serve` ouvrent l’interface sur localhost, port 6006 ; Docker et Kubernetes sont aussi documentés.",
        bullets: [
          "Les traces arrivent via OpenTelemetry.",
          "Sur une adresse réseau, il demande une connexion par défaut.",
          "La licence est l’Elastic License 2.0, qui n’est pas une licence OSI."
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
        label: "Avant d’installer Phoenix",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Phoenix ?",
        anchor: "what-is-phoenix"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer Phoenix",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Pour qui",
        anchor: "who-should-use"
      },
      {
        label: "Quand choisir autre chose",
        anchor: "limits"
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
            text: "Arize Phoenix est un outil auto-hébergé qui enregistre ce que fait une application LLM et aide à évaluer les résultats."
          },
          {
            type: "plain-terms",
            text: "C’est un journal de bord de votre application d’IA : chaque appel et chaque étape sont notés pour retrouver l’origine d’une mauvaise réponse."
          }
        ],
        items: [
          "Fonctions : traçage, évaluations, jeux de données, expériences, playground de prompts.",
          "Connexion : désactivée sur localhost ; exigée par défaut sur une adresse réseau.",
          "Analytique : l’interface collecte des données de base par défaut ; désactivable.",
          "Version : 23.5.0 du 29 décembre 2026 ; dernière mise à jour le 31 décembre 2026.",
          "Licence : Elastic License 2.0 ; Python 3.11 à 3.15."
        ],
        callouts: [
          {
            type: "note",
            text: "Pas essayé par nous : PromptQuorum n’a ni installé ni exécuté Phoenix. Sources : documentation, code et notes de version, lus le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Phoenix",
        content: "**Vérifiez la connexion, l’analytique et la licence avant que d’autres utilisent votre serveur.**",
        items: [
          "**Connexion :** selon le [code de configuration](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py), elle est exigée par défaut sur une adresse réseau, pas sur localhost. La [page sur l’authentification](https://arize.com/docs/phoenix/self-hosting/features/authentication) la dit encore désactivée par défaut : définissez vous-même `PHOENIX_ENABLE_AUTH=True`.",
          "**Analytique :** selon la [page de confidentialité](https://arize.com/docs/phoenix/self-hosting/security/privacy), l’interface collecte des données de base par défaut et charge des scripts tiers dans le navigateur ; `PHOENIX_TELEMETRY_ENABLED=false` le désactive.",
          "**Licence :** l’[Elastic License 2.0](https://arize.com/docs/phoenix/self-hosting/license) n’autorise pas à proposer Phoenix à des tiers comme service hébergé ou géré.",
          "**Alternatives :** [Langfuse](/fr/power-local-llm/langfuse-review), [Opik](/fr/power-local-llm/opik-review) ou [MLflow](/fr/power-local-llm/mlflow-review)."
        ]
      },
      overview: {
        id: "what-is-phoenix",
        title: "Qu’est-ce que Phoenix ?",
        content: [
          "**Phoenix montre ce qui s’est passé à l’intérieur d’une requête à une application LLM.** Il reçoit des traces via OpenTelemetry avec les conventions OpenInference et affiche appels, sessions et coûts.",
          "Il ajoute des évaluations par LLM ou par code, l’annotation humaine, des jeux de données et expériences, le versionnage des prompts et un playground, ainsi qu’un serveur MCP intégré et l’outil px."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Phoenix s’auto-héberge gratuitement ; Arize vend à part le produit géré Arize AX.**"
        ],
        columns: [
          "Élément",
          "Détail"
        ],
        rows: [
          {
            "Élément": "Installation",
            "Détail": "`pip install arize-phoenix` puis `phoenix serve`, ou `uvx arize-phoenix serve`"
          },
          {
            "Élément": "Site web",
            "Détail": "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            "Élément": "Code source",
            "Détail": "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix), Elastic License 2.0"
          },
          {
            "Élément": "Version",
            "Détail": "[23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0), 29 décembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détail": "31 décembre 2026 (dernier commit)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détail": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        note: "La [page licence](https://arize.com/docs/phoenix/self-hosting/license) explique l’Elastic License 2.0 : vous ne pouvez pas proposer Phoenix à des tiers comme service hébergé ou géré."
      },
      setup: {
        id: "setup",
        title: "Installer Phoenix",
        content: [
          "**Installez le paquet, lancez le serveur, puis envoyez votre première trace.**"
        ],
        numberedItems: [
          "Utilisez Python 3.11 à 3.15.",
          "Exécutez `pip install arize-phoenix`, puis `phoenix serve` (ou `uvx arize-phoenix serve`).",
          "Ouvrez http://localhost:6006 dans votre navigateur.",
          "Instrumentez votre application et envoyez les traces vers http://localhost:6006/v1/traces (OTLP sur HTTP) ou le port 4317 (gRPC).",
          "Pour un serveur partagé, utilisez l’[image Docker](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) avec une version fixée et définissez `PHOENIX_ENABLE_AUTH=True` et `PHOENIX_SECRET`.",
          "Connectez-vous avec admin@localhost et le mot de passe initial admin, changez-le et créez une clé API."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**Phoenix n’exécute aucun modèle ; la documentation lue pour cet avis ne donne pas de minimum de RAM ou de processeur.**"
        ],
        items: [
          "**Python :** 3.11 à 3.15 pour l’installation avec pip.",
          "**Base de données :** SQLite par défaut ; PostgreSQL 14 ou ultérieur est pris en charge.",
          "**Conteneurs :** l’image Docker est arizephoenix/phoenix ; Kubernetes avec Helm est documenté.",
          "**Stockage :** définissez `PHOENIX_WORKING_DIR` ou `PHOENIX_SQL_DATABASE_URL`, car la [page de configuration](https://arize.com/docs/phoenix/self-hosting/configuration) indique que la base par défaut se trouve dans un dossier temporaire."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: [
          "**Phoenix peut tracer des modèles qui tournent localement dans Ollama.** Le [guide Ollama](https://arize.com/docs/phoenix/integrations/llm-providers/ollama) utilise le paquet `openinference-instrumentation-ollama` pour le client Python et le SDK OpenAI pour TypeScript et Go.",
          "Le playground et les évaluateurs appellent le fournisseur de modèles que vous configurez ; les modèles s’y exécutent, pas dans Phoenix."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        items: [
          "**Traçage.** OpenTelemetry et OpenInference, avec une intégration Ollama.",
          "**Évaluation.** Évaluateurs LLM et code, annotation humaine, jeux de données et expériences.",
          "**Prompts.** Playground et versions.",
          "**Assistant.** L’[agent PXI](https://arize.com/docs/phoenix/pxi) optionnel demande des identifiants de fournisseur de modèles et votre accord avant d’agir."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**Trouver une mauvaise réponse :** ouvrez la trace et lisez chaque appel de recherche, d’outil et de modèle.",
          "**Noter les sorties :** lancez des évaluateurs LLM ou code sur les traces, ou annotez à la main.",
          "**Comparer des prompts :** essayez des versions dans le playground et exécutez-les en expériences sur un jeu de données."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon l’éditeur, un Phoenix auto-hébergé n’envoie pas vos traces à Arize.** L’interface web collecte toutefois une analytique de base par défaut.",
          "La [page confidentialité](https://arize.com/docs/phoenix/self-hosting/security/privacy) présente PHOENIX_ALLOW_EXTERNAL_RESOURCES=false comme le réglage pour les environnements isolés : télémétrie, polices externes, accès web de l’assistant, vérification de version et téléchargement quotidien des tarifs sont coupés. Les prompts du playground ou de l’assistant vont au fournisseur que vous configurez."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Développeurs qui déboguent des agents ou du RAG** et veulent voir chaque étape.",
          "**Équipes qui comparent des changements** de prompts ou de modèles avec jeux de données et expériences.",
          "**Utilisateurs de modèles locaux** qui veulent garder les traces sur leur serveur."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Quand choisir autre chose",
        items: [
          "**Il vous faut une licence OSI :** l’Elastic License 2.0 est « source-available » et limite l’offre de Phoenix en service.",
          "**Vous voulez que l’outil exécute le modèle :** Phoenix enregistre et note ; il ne contient pas de modèle de langage.",
          "**Il vous faut seulement un suivi d’expériences sous Apache-2.0 :** regardez MLflow."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Activer la connexion sur un serveur en service sans préparation :** les traces s’arrêtent et l’accès API est bloqué tant qu’aucune clé API n’existe.",
          "**Laisser les données à l’emplacement par défaut :** placez la base sur un chemin persistant avant de vous y fier.",
          "**Attendre un nettoyage automatique :** la rétention par défaut est 0, les traces sont donc gardées sans limite.",
          "**Lancer une image Docker sans version fixée :** fixez la version en production."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Langfuse](/fr/power-local-llm/langfuse-review)",
            Plateformes: "Docker / Kubernetes",
            Licence: "MIT + commercial ee/",
            "Différence principale": "Traçage, prompts et évaluation sur votre serveur avec Docker ou Kubernetes"
          },
          {
            Application: "[Opik](/fr/power-local-llm/opik-review)",
            Plateformes: "macOS / Windows / Linux / Docker",
            Licence: "Apache-2.0",
            "Différence principale": "Traçage et évaluation ; la version auto-hébergée n’a pas de gestion des utilisateurs"
          },
          {
            Application: "[MLflow](/fr/power-local-llm/mlflow-review)",
            Plateformes: "macOS / Windows / Linux / Docker",
            Licence: "Apache-2.0",
            "Différence principale": "Suivi d’expériences et traçage LLM ; pas de connexion sans activation"
          }
        ],
        note: "Les outils se recoupent en partie ; la licence et la connexion font la différence en pratique."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Arize Phoenix est-il gratuit ?",
            a: "L’auto-hébergement est gratuit sous Elastic License 2.0. Les appels aux fournisseurs de modèles sont facturés par eux."
          },
          {
            q: "Phoenix envoie-t-il des données à Arize ?",
            a: "La [page confidentialité](https://arize.com/docs/phoenix/self-hosting/security/privacy) indique que les traces auto-hébergées ne sont pas envoyées, mais l’interface collecte une analytique de base tant que vous ne la coupez pas."
          },
          {
            q: "Phoenix est-il open source ?",
            a: "La documentation l’appelle ainsi, mais l’Elastic License 2.0 n’est pas approuvée par l’OSI et limite l’offre en service hébergé."
          },
          {
            q: "Phoenix exige-t-il une connexion ?",
            a: "Pas sur localhost. Sur une adresse réseau, image Docker comprise, le code actuel l’exige par défaut ; définissez `PHOENIX_ENABLE_AUTH=True` pour le fixer explicitement."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Phoenix convient aux développeurs qui veulent tracer et évaluer sur leur propre serveur et utilisent déjà OpenTelemetry ou comptent le faire. Réglez la connexion, décidez pour l’analytique et vérifiez la licence avant qu’une équipe ou un client en dépende."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Documentation de Phoenix](https://arize.com/docs/phoenix)",
          "[Auto-hébergement](https://arize.com/docs/phoenix/self-hosting)",
          "[Authentification](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[Confidentialité](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[Déploiement en terminal](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[Licence](https://arize.com/docs/phoenix/self-hosting/license)",
          "[Assistant PXI](https://arize.com/docs/phoenix/pxi)",
          "[Dépôt et README](https://github.com/Arize-ai/phoenix)",
          "[Version 23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)",
          "[Configuration](https://arize.com/docs/phoenix/self-hosting/configuration) et [code de configuration de la 23.5.0](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py), lus le 1er janvier 2027",
          "[Déploiement Docker](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) et [intégration Ollama](https://arize.com/docs/phoenix/integrations/llm-providers/ollama), lus le 1er janvier 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Langfuse avis](/fr/power-local-llm/langfuse-review) — traçage et évaluation auto-hébergés",
          "[Opik avis](/fr/power-local-llm/opik-review) — traçage et évals de LLM",
          "[MLflow avis](/fr/power-local-llm/mlflow-review) — suivi d’expériences avec traces",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale"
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
    title: "Arize Phoenixレビュー：LLMトレースと評価を自前で",
    seoTitle: "Arize Phoenixレビュー：LLMトレースと評価を自前で",
    intro: "[Arize Phoenix](https://arize.com/docs/phoenix)は、LLMアプリのトレースと評価を自分でホストできるツールで、Arize AIがElastic License 2.0で公開しています。公式ドキュメント、リポジトリ、リリースノートに基づきます。",
    metaDescription: "Arize Phoenixレビュー：LLMのトレース、評価、プロンプト試行を自社サーバーで。pipやDockerでの導入、ログイン設定、Ollama対応、ライセンスを解説。",
    twitterDescription: "Arize Phoenixレビュー：LLMのトレース、評価、プロンプト試行を自社サーバーで。pipやDockerでの導入、ログイン設定、Ollama対応、ライセンスを解説。",
    audience: "LLMアプリやエージェントの内部の動きを確認して採点したい開発者向けです。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Arize Phoenix レビュー",
    targetKeywords: [
      "Arize Phoenix レビュー",
      "Arize Phoenix 自己ホスト",
      "Arize Phoenix 認証",
      "Phoenix LLM トレース",
      "Arize Phoenix Ollama",
      "LLM 可観測性 ローカル",
      "Arize Phoenix ライセンス"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Arize PhoenixはLLMアプリのトレースと評価を自分のサーバーで行うツールで、開発元は自己ホストが無料で機能制限もないと説明しています。** **完全なオフライン環境でも運用できます。** pipで起動した場合は自分のPC内だけで待ち受けます。",
    quickAnswerTop: {
      ja: {
        question: "Arize Phoenixは自分のPCで動きますか？",
        answer: "はい、動きます。`pip install arize-phoenix`と`phoenix serve`でlocalhostの6006番ポートに画面が開きます。DockerとKubernetesの手順も公開されています。",
        bullets: [
          "トレースはOpenTelemetryで受け取ります。",
          "ネットワーク向けのアドレスでは既定でログインを求めます。",
          "ライセンスはElastic License 2.0で、OSI承認のものではありません。"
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
        label: "Phoenixをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Phoenixとは？",
        anchor: "what-is-phoenix"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Phoenixのセットアップ",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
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
        anchor: "usage-examples"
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
        label: "別のツールが合う場合",
        anchor: "limits"
      },
      {
        label: "よくある失敗",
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
        label: "まとめ",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Arize PhoenixはLLMアプリの動きを記録し、結果の評価を助ける自己ホスト型ツールです。"
          },
          {
            type: "plain-terms",
            text: "AIアプリの業務日誌のようなもので、各呼び出しと手順が残り、回答がおかしくなった箇所を探せます。"
          }
        ],
        items: [
          "機能：トレース、評価、データセット、実験、プロンプトのプレイグラウンド。",
          "ログイン：localhostでは無効、ネットワーク向けアドレスでは既定で有効。",
          "解析：Web画面は既定で基本的な解析情報を収集します。停止できます。",
          "バージョン：2026年12月29日の23.5.0。最終更新は2026年12月31日。",
          "ライセンス：Elastic License 2.0、Python 3.11から3.15。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では試していません。PromptQuorumはPhoenixをインストールも実行もしていません。根拠は2027年1月1日に読んだ公式ドキュメント、ソースコード、リリースノートです。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Phoenixをインストールする前に",
        content: "**他の人がサーバーを使う前に、ログイン、解析、ライセンスを確認してください。**",
        items: [
          "**ログイン：**[設定のソースコード](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py)では、ネットワーク向けアドレスで既定で必須、localhostでは不要です。[認証のページ](https://arize.com/docs/phoenix/self-hosting/features/authentication)には今も既定で無効とあるため、`PHOENIX_ENABLE_AUTH=True`を自分で設定してください。",
          "**解析：**[プライバシーのページ](https://arize.com/docs/phoenix/self-hosting/security/privacy)によると、Web画面は既定で基本的な解析情報を収集し、ブラウザで一部の外部スクリプトを読み込みます。`PHOENIX_TELEMETRY_ENABLED=false`で停止できます。",
          "**ライセンス：**[Elastic License 2.0](https://arize.com/docs/phoenix/self-hosting/license)では、Phoenixを第三者向けのホスティング型・マネージド型サービスとして提供できません。",
          "**代替候補：**[Langfuse](/ja/power-local-llm/langfuse-review)、[Opik](/ja/power-local-llm/opik-review)、[MLflow](/ja/power-local-llm/mlflow-review)。"
        ]
      },
      overview: {
        id: "what-is-phoenix",
        title: "Phoenixとは？",
        content: [
          "**PhoenixはLLMアプリへのリクエストの中で何が起きたかを示します。** OpenInference規約に沿ったトレースをOpenTelemetryで受け取り、呼び出し、セッション、コストを表示します。",
          "その上で、LLMやコードによる評価、人手の注釈、データセットと実験、プロンプトの版管理、プレイグラウンドを提供します。MCPサーバーとpxコマンドも内蔵しています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Phoenixは無料で自己ホストできます。Arizeは別に管理型製品のArize AXを販売しています。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "インストール",
            "内容": "`pip install arize-phoenix`の後に`phoenix serve`、または`uvx arize-phoenix serve`"
          },
          {
            "項目": "公式サイト",
            "内容": "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            "項目": "ソースコード",
            "内容": "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix)、Elastic License 2.0"
          },
          {
            "項目": "バージョン",
            "内容": "[23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)、2026年12月29日"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月31日（最新コミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        note: "[ライセンスのページ](https://arize.com/docs/phoenix/self-hosting/license)によると、Elastic License 2.0では第三者にホスト型や管理型サービスとして提供できません。"
      },
      setup: {
        id: "setup",
        title: "Phoenixのセットアップ",
        content: [
          "**パッケージを入れてサーバーを起動し、最初のトレースを送ります。**"
        ],
        numberedItems: [
          "Python 3.11から3.15を用意します。",
          "`pip install arize-phoenix`のあと`phoenix serve`を実行します（`uvx arize-phoenix serve`でも可）。",
          "ブラウザでhttp://localhost:6006を開きます。",
          "アプリに計装を入れ、http://localhost:6006/v1/traces（OTLP/HTTP）または4317番ポート（gRPC）へトレースを送ります。",
          "共有サーバーではバージョンを固定した[Dockerイメージ](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker)を使い、`PHOENIX_ENABLE_AUTH=True`と`PHOENIX_SECRET`を設定します。",
          "admin@localhostと初期パスワードadminでログインし、パスワードを変更してAPIキーを作成します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        content: [
          "**Phoenix自体はモデルを実行しません。本レビューで読んだドキュメントに、RAMやCPUの最低要件は示されていません。**"
        ],
        items: [
          "**Python：**pipで入れる場合は3.11から3.15。",
          "**データベース：**既定はSQLite。PostgreSQL 14以降にも対応します。",
          "**コンテナ：**Dockerイメージはarizephoenix/phoenix。HelmによるKubernetes導入も案内されています。",
          "**保存先：**[設定のページ](https://arize.com/docs/phoenix/self-hosting/configuration)によると既定のデータベースは一時フォルダに作られるため、`PHOENIX_WORKING_DIR`か`PHOENIX_SQL_DATABASE_URL`を指定してください。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**Ollamaでローカル実行するモデルの呼び出しをトレースできます。**[Ollamaのガイド](https://arize.com/docs/phoenix/integrations/llm-providers/ollama)では、Pythonクライアントには`openinference-instrumentation-ollama`、TypeScriptとGoにはOpenAI SDKを使います。",
          "プレイグラウンドと評価機能は、設定したモデル提供元を呼び出します。モデルはPhoenixの中ではなく提供元側で動きます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**トレース。** OpenTelemetryとOpenInference。Ollama連携があります。",
          "**評価。** LLM評価器とコード評価器、人手の注釈、データセットと実験。",
          "**プロンプト。** プレイグラウンドと版管理。",
          "**アシスタント。** 任意の[PXIエージェント](https://arize.com/docs/phoenix/pxi)はモデル提供元の認証情報が必要で、実行前に承認を求めます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**おかしな回答を追う：**トレースを開き、検索、ツール、モデルの各呼び出しを確認します。",
          "**出力を採点する：**LLMやコードの評価器をトレースに適用するか、手作業で注釈を付けます。",
          "**プロンプトを比較する：**プレイグラウンドで複数の版を試し、データセット上の実験として実行します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**作者によると、自己ホストのPhoenixはトレースをArizeに送りません。** ただしWeb画面は既定で基本的な解析を収集します。",
          "[プライバシーのページ](https://arize.com/docs/phoenix/self-hosting/security/privacy)はPHOENIX_ALLOW_EXTERNAL_RESOURCES=falseを外部接続のない環境向けとしており、テレメトリ、外部フォント、アシスタントのWeb接続、更新確認、モデル価格の日次取得を止めます。プレイグラウンドやアシスタントの入力は設定した提供元に送られます。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**エージェントや検索拡張をデバッグする開発者**で、各手順を見たい方。",
          "**プロンプトやモデルの変更を**データセットと実験で比べるチーム。",
          "**ローカルモデルの利用者**で、トレースを自分のサーバーに置きたい方。"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "別のツールが合う場合",
        items: [
          "**OSI承認ライセンスが必要な場合：**Elastic License 2.0はソース公開型で、Phoenixのサービス提供を制限します。",
          "**ツール側でモデルも動かしたい場合：**Phoenixは記録と評価を担い、言語モデルは含みません。",
          "**Apache-2.0の実験管理だけが必要な場合：**MLflowを検討してください。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**稼働中のサーバーで準備なしにログインを有効にする：**APIキーを作るまでトレースの収集が止まり、APIアクセスも遮断されます。",
          "**データを既定の場所に置いたままにする：**頼る前に、永続的なパスへ保存先を移してください。",
          "**自動削除を期待する：**保持期間の既定値は0で、トレースは無期限に残ります。",
          "**版を固定せずにDockerイメージを使う：**本番ではバージョンを固定してください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Langfuse](/ja/power-local-llm/langfuse-review)",
            "対応環境": "Docker / Kubernetes",
            "ライセンス": "MIT + commercial ee/",
            "主な違い": "Docker・Kubernetesで自己ホストするトレース、プロンプト、評価"
          },
          {
            "アプリ": "[Opik](/ja/power-local-llm/opik-review)",
            "対応環境": "macOS / Windows / Linux / Docker",
            "ライセンス": "Apache-2.0",
            "主な違い": "トレースと評価。自己ホスト版にはユーザー管理がありません"
          },
          {
            "アプリ": "[MLflow](/ja/power-local-llm/mlflow-review)",
            "対応環境": "macOS / Windows / Linux / Docker",
            "ライセンス": "Apache-2.0",
            "主な違い": "実験管理とLLMトレース。有効にしない限りログインはありません"
          }
        ],
        note: "機能は一部重なります。実用上の違いはライセンスとログインの扱いです。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Arize Phoenixは無料ですか？",
            a: "Elastic License 2.0の下で自己ホストは無料です。モデル提供元の呼び出し料金は別です。"
          },
          {
            q: "Arizeにデータは送られますか？",
            a: "[プライバシーのページ](https://arize.com/docs/phoenix/self-hosting/security/privacy)は、自己ホストのトレースは送らないとし、Web画面は停止しない限り基本的な解析を収集するとしています。"
          },
          {
            q: "オープンソースですか？",
            a: "文書はそう呼びますが、Elastic License 2.0はOSI認定ではなく、ホスト型サービスとしての提供を制限します。"
          },
          {
            q: "Phoenixはログインが必要ですか？",
            a: "localhostでは不要です。Dockerイメージを含むネットワーク向けアドレスでは、現行コードで既定で必須です。明示するには`PHOENIX_ENABLE_AUTH=True`を設定します。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "Phoenixは、自分のサーバーでトレースと評価を行いたく、OpenTelemetryを使っている、または使う予定の開発者に向いています。チームや顧客が頼る前に、ログインを設定し、解析の扱いを決め、ライセンス条件を確認してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Phoenixドキュメント](https://arize.com/docs/phoenix)",
          "[自己ホスト](https://arize.com/docs/phoenix/self-hosting)",
          "[認証](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[プライバシー](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[ターミナル導入](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[ライセンス](https://arize.com/docs/phoenix/self-hosting/license)",
          "[PXIアシスタント](https://arize.com/docs/phoenix/pxi)",
          "[リポジトリとREADME](https://github.com/Arize-ai/phoenix)",
          "[リリース23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)",
          "[設定のページ](https://arize.com/docs/phoenix/self-hosting/configuration)と[23.5.0の設定コード](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py)（2027年1月1日閲覧）",
          "[Docker導入](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker)と[Ollama連携](https://arize.com/docs/phoenix/integrations/llm-providers/ollama)（2027年1月1日閲覧）"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Langfuse レビュー](/ja/power-local-llm/langfuse-review) — 自己ホストのトレースと評価",
          "[Opik レビュー](/ja/power-local-llm/opik-review) — LLMのトレースと評価",
          "[MLflow レビュー](/ja/power-local-llm/mlflow-review) — トレース付き実験管理",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ"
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
    title: "Análise Arize Phoenix: traces e evals de LLM próprios",
    seoTitle: "Análise Arize Phoenix: traces e evals de LLM próprios",
    intro: "O [Arize Phoenix](https://arize.com/docs/phoenix) é uma ferramenta auto-hospedável para rastrear e avaliar aplicações LLM, publicada pela Arize AI sob a Elastic License 2.0. A análise se baseia na documentação oficial, no repositório e nas notas de versão.",
    metaDescription: "Análise do Arize Phoenix: traces de LLM, avaliações e playground de prompts no seu servidor. Instalação com pip ou Docker, login, Ollama e licença.",
    twitterDescription: "Análise do Arize Phoenix: traces de LLM, avaliações e playground de prompts no seu servidor. Instalação com pip ou Docker, login, Ollama e licença.",
    audience: "Desenvolvedores de aplicações ou agentes LLM que querem ver e pontuar o que acontece por dentro.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Arize Phoenix análise",
    targetKeywords: [
      "Arize Phoenix análise",
      "Arize Phoenix auto-hospedado",
      "autenticação Arize Phoenix",
      "Phoenix tracing LLM",
      "Arize Phoenix Ollama",
      "observabilidade LLM local",
      "licença Arize Phoenix"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Arize Phoenix registra e avalia aplicações LLM no seu próprio servidor e, segundo o fabricante, a auto-hospedagem é gratuita e sem limite de recursos.** **Ele também pode rodar totalmente isolado da internet.** Iniciado com pip, ele só escuta no seu computador.",
    quickAnswerTop: {
      pt: {
        question: "O Arize Phoenix roda no meu computador?",
        answer: "Sim. Com `pip install arize-phoenix` e `phoenix serve` você abre a interface em localhost, porta 6006; Docker e Kubernetes também estão documentados.",
        bullets: [
          "Os traces chegam via OpenTelemetry.",
          "Em um endereço de rede, ele pede login por padrão.",
          "A licença é a Elastic License 2.0, que não é uma licença OSI."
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
        label: "Antes de instalar o Phoenix",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Phoenix?",
        anchor: "what-is-phoenix"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Configurar o Phoenix",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelos locais",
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Quando escolher outra coisa",
        anchor: "limits"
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
        label: "Leitura relacionada",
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
            text: "O Arize Phoenix é uma ferramenta auto-hospedada que registra o que uma aplicação LLM faz e ajuda a avaliar os resultados."
          },
          {
            type: "plain-terms",
            text: "É um diário de bordo do seu app de IA: cada chamada e etapa fica anotada para achar onde a resposta deu errado."
          }
        ],
        items: [
          "Funções: tracing, avaliações, conjuntos de dados, experimentos e playground de prompts.",
          "Login: desligado em localhost; exigido por padrão em endereços de rede.",
          "Analytics: a interface web coleta dados básicos por padrão; dá para desligar.",
          "Versão: 23.5.0 de 29 de dezembro de 2026; última atualização em 31 de dezembro de 2026.",
          "Licença: Elastic License 2.0; Python 3.11 a 3.15."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste próprio: o PromptQuorum não instalou nem executou o Phoenix. A base é a documentação, o código e as notas de versão, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Phoenix",
        content: "**Confira login, analytics e licença antes que outras pessoas usem o seu servidor.**",
        items: [
          "**Login:** segundo o [código de configuração](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py), ele é exigido por padrão em endereços de rede, não em localhost. A [página de autenticação](https://arize.com/docs/phoenix/self-hosting/features/authentication) ainda diz que vem desativado, então defina você mesmo `PHOENIX_ENABLE_AUTH=True`.",
          "**Analytics:** segundo a [página de privacidade](https://arize.com/docs/phoenix/self-hosting/security/privacy), a interface coleta dados básicos por padrão e carrega alguns scripts de terceiros no navegador; `PHOENIX_TELEMETRY_ENABLED=false` desliga isso.",
          "**Licença:** a [Elastic License 2.0](https://arize.com/docs/phoenix/self-hosting/license) não permite oferecer o Phoenix a terceiros como serviço hospedado ou gerenciado.",
          "**Alternativas:** [Langfuse](/pt/power-local-llm/langfuse-review), [Opik](/pt/power-local-llm/opik-review) ou [MLflow](/pt/power-local-llm/mlflow-review)."
        ]
      },
      overview: {
        id: "what-is-phoenix",
        title: "O que é o Phoenix?",
        content: [
          "**O Phoenix mostra o que aconteceu dentro de uma requisição a uma aplicação LLM.** Recebe traces via OpenTelemetry com as convenções OpenInference e exibe chamadas, sessões e custo.",
          "Sobre eles há avaliações com LLM ou código, anotação humana, conjuntos de dados e experimentos, versionamento de prompts e um playground, além de um servidor MCP embutido e a ferramenta px."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Phoenix pode ser auto-hospedado de graça; a Arize vende à parte o produto gerenciado Arize AX.**"
        ],
        columns: [
          "Item",
          "Detalhe"
        ],
        rows: [
          {
            Item: "Instalação",
            Detalhe: "`pip install arize-phoenix` e depois `phoenix serve`, ou `uvx arize-phoenix serve`"
          },
          {
            Item: "Site",
            Detalhe: "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            Item: "Código-fonte",
            Detalhe: "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix), Elastic License 2.0"
          },
          {
            Item: "Versão",
            Detalhe: "[23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0), 29 de dezembro de 2026"
          },
          {
            Item: "Última atualização",
            Detalhe: "31 de dezembro de 2026 (último commit)"
          },
          {
            Item: "Política de privacidade",
            Detalhe: "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        note: "A [página de licença](https://arize.com/docs/phoenix/self-hosting/license) explica a Elastic License 2.0: não é permitido oferecer o Phoenix a terceiros como serviço hospedado ou gerenciado."
      },
      setup: {
        id: "setup",
        title: "Configurar o Phoenix",
        content: [
          "**Instale o pacote, inicie o servidor e envie o primeiro trace.**"
        ],
        numberedItems: [
          "Use Python 3.11 a 3.15.",
          "Execute `pip install arize-phoenix` e depois `phoenix serve` (ou `uvx arize-phoenix serve`).",
          "Abra http://localhost:6006 no navegador.",
          "Instrumente a aplicação e envie os traces para http://localhost:6006/v1/traces (OTLP via HTTP) ou para a porta 4317 (gRPC).",
          "Para um servidor compartilhado, use a [imagem Docker](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) com versão fixada e defina `PHOENIX_ENABLE_AUTH=True` e `PHOENIX_SECRET`.",
          "Entre como admin@localhost com a senha inicial admin, troque a senha e crie uma chave de API."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**O Phoenix não executa nenhum modelo; a documentação lida para esta análise não informa um mínimo de RAM ou CPU.**"
        ],
        items: [
          "**Python:** 3.11 a 3.15 para a instalação com pip.",
          "**Banco de dados:** SQLite por padrão; PostgreSQL 14 ou mais recente é suportado.",
          "**Contêineres:** a imagem Docker é arizephoenix/phoenix; Kubernetes com Helm está documentado.",
          "**Armazenamento:** defina `PHOENIX_WORKING_DIR` ou `PHOENIX_SQL_DATABASE_URL`, pois a [página de configuração](https://arize.com/docs/phoenix/self-hosting/configuration) diz que o banco padrão fica em uma pasta temporária."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: [
          "**O Phoenix pode registrar modelos que rodam localmente no Ollama.** O [guia do Ollama](https://arize.com/docs/phoenix/integrations/llm-providers/ollama) usa o pacote `openinference-instrumentation-ollama` para o cliente Python e o SDK da OpenAI para TypeScript e Go.",
          "O playground e os avaliadores chamam o provedor de modelos que você configurar; os modelos rodam lá, não dentro do Phoenix."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        items: [
          "**Tracing.** OpenTelemetry e OpenInference, com integração para Ollama.",
          "**Avaliação.** Avaliadores LLM e de código, anotação humana, dados e experimentos.",
          "**Prompts.** Playground e versões.",
          "**Assistente.** O [agente PXI](https://arize.com/docs/phoenix/pxi) opcional exige credenciais de um provedor de modelos e pede aprovação antes de agir."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Achar uma resposta ruim:** abra o trace e leia cada chamada de busca, ferramenta e modelo.",
          "**Dar nota às saídas:** rode avaliadores LLM ou de código sobre os traces, ou anote à mão.",
          "**Comparar prompts:** teste versões no playground e execute-as como experimentos em um conjunto de dados."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo o fornecedor, um Phoenix auto-hospedado não envia seus traces à Arize.** A interface web, porém, coleta analytics básico por padrão.",
          "A [página de privacidade](https://arize.com/docs/phoenix/self-hosting/security/privacy) diz que PHOENIX_ALLOW_EXTERNAL_RESOURCES=false é para ambientes isolados: desliga telemetria, fontes externas, acesso web do assistente, checagem de versão e o download diário de preços. Prompts do playground ou do assistente vão ao provedor que você configurar."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Desenvolvedores que depuram agentes ou RAG** e precisam ver cada etapa.",
          "**Equipes que comparam mudanças** de prompts ou modelos com dados e experimentos.",
          "**Usuários de modelos locais** que querem manter os traces no próprio servidor."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Quando escolher outra coisa",
        items: [
          "**Você precisa de uma licença OSI:** a Elastic License 2.0 é “source-available” e limita oferecer o Phoenix como serviço.",
          "**Você quer que a ferramenta rode o modelo:** o Phoenix registra e pontua; não inclui um modelo de linguagem.",
          "**Você só precisa de acompanhamento de experimentos com Apache-2.0:** veja o MLflow."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Ligar o login em um servidor em uso sem planejar:** os traces param e o acesso à API fica bloqueado até criar chaves de API.",
          "**Deixar os dados no local padrão:** aponte o banco para um caminho persistente antes de depender dele.",
          "**Esperar limpeza automática:** a retenção padrão é 0, então os traces ficam guardados sem limite.",
          "**Rodar uma imagem Docker sem versão fixada:** fixe a versão em produção."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Langfuse](/pt/power-local-llm/langfuse-review)",
            Plataformas: "Docker / Kubernetes",
            "Licença": "MIT + commercial ee/",
            "Principal diferença": "Tracing, prompts e avaliação em servidor próprio com Docker ou Kubernetes"
          },
          {
            App: "[Opik](/pt/power-local-llm/opik-review)",
            Plataformas: "macOS / Windows / Linux / Docker",
            "Licença": "Apache-2.0",
            "Principal diferença": "Tracing e avaliação; a versão auto-hospedada não tem gestão de usuários"
          },
          {
            App: "[MLflow](/pt/power-local-llm/mlflow-review)",
            Plataformas: "macOS / Windows / Linux / Docker",
            "Licença": "Apache-2.0",
            "Principal diferença": "Registro de experimentos e tracing de LLM; sem login se não for ativado"
          }
        ],
        note: "As ferramentas se sobrepõem em parte; licença e login são as diferenças práticas."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Arize Phoenix é gratuito?",
            a: "A auto-hospedagem é gratuita sob a Elastic License 2.0. Chamadas a provedores de modelos são cobradas por eles."
          },
          {
            q: "O Phoenix envia dados à Arize?",
            a: "A [página de privacidade](https://arize.com/docs/phoenix/self-hosting/security/privacy) diz que traces auto-hospedados não vão para a Arize, mas a interface coleta analytics básico se você não desligar."
          },
          {
            q: "O Phoenix é código aberto?",
            a: "A documentação o chama assim, mas a Elastic License 2.0 não é aprovada pela OSI e limita oferecê-lo como serviço hospedado."
          },
          {
            q: "O Phoenix exige login?",
            a: "Em localhost, não. Em endereços de rede, inclusive na imagem Docker, o código atual exige login por padrão; defina `PHOENIX_ENABLE_AUTH=True` para deixar explícito."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Phoenix serve a quem quer tracing e avaliação no próprio servidor e já usa OpenTelemetry ou pretende usar. Configure o login, decida sobre o analytics e confira a licença antes que uma equipe ou um cliente dependa dele."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Documentação do Phoenix](https://arize.com/docs/phoenix)",
          "[Auto-hospedagem](https://arize.com/docs/phoenix/self-hosting)",
          "[Autenticação](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[Privacidade](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[Implantação via terminal](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[Licença](https://arize.com/docs/phoenix/self-hosting/license)",
          "[Assistente PXI](https://arize.com/docs/phoenix/pxi)",
          "[Repositório e README](https://github.com/Arize-ai/phoenix)",
          "[Versão 23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)",
          "[Configuração](https://arize.com/docs/phoenix/self-hosting/configuration) e [código de configuração da 23.5.0](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py), lidos em 1º de janeiro de 2027",
          "[Implantação com Docker](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) e [integração com Ollama](https://arize.com/docs/phoenix/integrations/llm-providers/ollama), lidos em 1º de janeiro de 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Langfuse análise](/pt/power-local-llm/langfuse-review) — tracing e avaliação auto-hospedados",
          "[Opik análise](/pt/power-local-llm/opik-review) — tracing e evals de LLM",
          "[MLflow análise](/pt/power-local-llm/mlflow-review) — experimentos com traces",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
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
    title: "مراجعة Arize Phoenix: تتبّع وتقييم LLM على خادمك",
    seoTitle: "مراجعة Arize Phoenix: تتبّع وتقييم LLM على خادمك",
    intro: "[Arize Phoenix](https://arize.com/docs/phoenix) أداة يمكن استضافتها ذاتياً لتتبّع تطبيقات LLM وتقييمها، تنشرها Arize AI برخصة Elastic License 2.0. تستند المراجعة إلى التوثيق الرسمي والمستودع وملاحظات الإصدار.",
    metaDescription: "مراجعة Arize Phoenix: تتبّع تطبيقات LLM وتقييمها وساحة للأوامر على خادمك. التثبيت عبر pip أو Docker، وإعدادات تسجيل الدخول، ودعم Ollama، والرخصة.",
    twitterDescription: "مراجعة Arize Phoenix: تتبّع تطبيقات LLM وتقييمها وساحة للأوامر على خادمك. التثبيت عبر pip أو Docker، وإعدادات تسجيل الدخول، ودعم Ollama، والرخصة.",
    audience: "مطورو تطبيقات أو وكلاء LLM الذين يريدون رؤية ما يجري داخلها وتقييمه.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Arize Phoenix",
    targetKeywords: [
      "مراجعة Arize Phoenix",
      "استضافة Arize Phoenix ذاتياً",
      "مصادقة Arize Phoenix",
      "تتبّع LLM بأداة Phoenix",
      "Arize Phoenix Ollama",
      "مراقبة LLM محلياً",
      "رخصة Arize Phoenix"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يتتبّع Arize Phoenix تطبيقات LLM ويقيّمها على خادمك، وتقول الشركة المطوِّرة إن الاستضافة الذاتية مجانية دون قيود على الميزات.** **ويمكنه أيضاً العمل معزولاً تماماً عن الإنترنت.** وعند تشغيله عبر pip لا يستمع إلا على جهازك.",
    quickAnswerTop: {
      ar: {
        question: "هل تعمل Arize Phoenix على جهازي؟",
        answer: "نعم. يفتح الأمران `pip install arize-phoenix` و`phoenix serve` الواجهة على localhost عبر المنفذ 6006، كما أن Docker وKubernetes موثّقان.",
        bullets: [
          "تصل بيانات التتبّع عبر OpenTelemetry.",
          "على عنوان شبكي يطلب تسجيل الدخول افتراضياً.",
          "الرخصة هي Elastic License 2.0 وليست رخصة معتمدة من OSI."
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
        label: "قبل تثبيت Phoenix",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Phoenix؟",
        anchor: "what-is-phoenix"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "إعداد Phoenix",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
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
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "متى تختار أداة أخرى",
        anchor: "limits"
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
            text: "Arize Phoenix أداة ذاتية الاستضافة تسجّل ما يفعله تطبيق LLM وتساعد على تقييم النتائج."
          },
          {
            type: "plain-terms",
            text: "هي سجل يوميات لتطبيق الذكاء الاصطناعي: يُدوَّن كل استدعاء وخطوة لتجد أين فسد الجواب."
          }
        ],
        items: [
          "الوظائف: التتبّع والتقييم ومجموعات البيانات والتجارب وساحة تجربة الأوامر.",
          "الدخول: معطّل على localhost ومطلوب افتراضياً على العناوين الشبكية.",
          "التحليلات: تجمع واجهة الويب بيانات أساسية افتراضياً ويمكن إيقافها.",
          "الإصدار: 23.5.0 بتاريخ 29 ديسمبر 2026، وآخر تحديث في 31 ديسمبر 2026.",
          "الرخصة: Elastic License 2.0 وPython من 3.11 إلى 3.15."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عملياً: لم يثبّت PromptQuorum أداة Phoenix ولم يشغّلها. المرجع هو التوثيق والشيفرة المصدرية وملاحظات الإصدار، وقد قُرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Phoenix",
        content: "**راجع إعدادات الدخول والتحليلات والرخصة قبل أن يستخدم الآخرون خادمك.**",
        items: [
          "**الدخول:** وفق [شيفرة الإعدادات](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py) يُطلب افتراضياً على العناوين الشبكية لا على localhost. وما زالت [صفحة المصادقة](https://arize.com/docs/phoenix/self-hosting/features/authentication) تذكر أنه معطّل افتراضياً، لذا اضبط `PHOENIX_ENABLE_AUTH=True` بنفسك.",
          "**التحليلات:** تقول [صفحة الخصوصية](https://arize.com/docs/phoenix/self-hosting/security/privacy) إن الواجهة تجمع بيانات أساسية افتراضياً وتحمّل بعض النصوص البرمجية الخارجية في المتصفح، ويوقف `PHOENIX_TELEMETRY_ENABLED=false` ذلك.",
          "**الرخصة:** لا تسمح [Elastic License 2.0](https://arize.com/docs/phoenix/self-hosting/license) بتقديم Phoenix لأطراف أخرى كخدمة مستضافة أو مُدارة.",
          "**البدائل:** [Langfuse](/ar/power-local-llm/langfuse-review) أو [Opik](/ar/power-local-llm/opik-review) أو [MLflow](/ar/power-local-llm/mlflow-review)."
        ]
      },
      overview: {
        id: "what-is-phoenix",
        title: "ما هو Phoenix؟",
        content: [
          "**تُظهر Phoenix ما جرى داخل طلب إلى تطبيق LLM.** تستقبل الآثار عبر OpenTelemetry وفق اصطلاحات OpenInference وتعرض الاستدعاءات والجلسات والكلفة.",
          "وتضيف تقييمات بنماذج أو بشيفرة، وتعليقاً بشرياً، ومجموعات بيانات وتجارب، وإصدارات للأوامر وساحة تجربة، إضافة إلى خادم MCP مدمج وأداة px."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**استضافة Phoenix ذاتياً مجانية، وتبيع Arize منتجاً مُداراً منفصلاً باسم Arize AX.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "التثبيت",
            "التفاصيل": "`pip install arize-phoenix` ثم `phoenix serve`، أو `uvx arize-phoenix serve`"
          },
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix)، Elastic License 2.0"
          },
          {
            "البند": "الإصدار",
            "التفاصيل": "[23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)، 29 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "التفاصيل": "31 ديسمبر 2026 (أحدث إيداع)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        note: "تشرح [صفحة الرخصة](https://arize.com/docs/phoenix/self-hosting/license) Elastic License 2.0: لا يجوز تقديم Phoenix لأطراف أخرى خدمةً مستضافة أو مُدارة."
      },
      setup: {
        id: "setup",
        title: "إعداد Phoenix",
        content: [
          "**ثبّت الحزمة وشغّل الخادم ثم أرسل أول أثر.**"
        ],
        numberedItems: [
          "استخدم Python من 3.11 إلى 3.15.",
          "نفّذ `pip install arize-phoenix` ثم `phoenix serve` (أو `uvx arize-phoenix serve`).",
          "افتح http://localhost:6006 في المتصفح.",
          "جهّز تطبيقك لإرسال الآثار إلى http://localhost:6006/v1/traces (بروتوكول OTLP عبر HTTP) أو إلى المنفذ 4317 (gRPC).",
          "للخادم المشترك استخدم [صورة Docker](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) بإصدار مثبّت واضبط `PHOENIX_ENABLE_AUTH=True` و`PHOENIX_SECRET`.",
          "ادخل بالحساب admin@localhost وكلمة المرور الأولية admin، ثم غيّرها وأنشئ مفتاح API."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**لا يشغّل Phoenix أي نموذج بنفسه، ولا يذكر التوثيق الذي قرأناه لهذه المراجعة حداً أدنى للذاكرة أو المعالج.**"
        ],
        items: [
          "**Python:** من 3.11 إلى 3.15 للتثبيت عبر pip.",
          "**قاعدة البيانات:** SQLite افتراضياً، ويُدعم PostgreSQL 14 أو أحدث.",
          "**الحاويات:** صورة Docker هي arizephoenix/phoenix، والتثبيت على Kubernetes عبر Helm موثّق.",
          "**التخزين:** اضبط `PHOENIX_WORKING_DIR` أو `PHOENIX_SQL_DATABASE_URL`، إذ تذكر [صفحة الإعدادات](https://arize.com/docs/phoenix/self-hosting/configuration) أن قاعدة البيانات الافتراضية تقع في مجلد مؤقت."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يستطيع Phoenix تتبّع النماذج التي تعمل محلياً في Ollama.** يستخدم [دليل Ollama](https://arize.com/docs/phoenix/integrations/llm-providers/ollama) الحزمة `openinference-instrumentation-ollama` لعميل Python، وحزمة OpenAI SDK للغتي TypeScript وGo.",
          "تستدعي ساحة الأوامر والمقيّمات مزوّد النماذج الذي تضبطه، فالنماذج تعمل هناك لا داخل Phoenix."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        items: [
          "**التتبّع.** OpenTelemetry وOpenInference مع تكامل لـ Ollama.",
          "**التقييم.** مقيّمات بنماذج وبشيفرة، وتعليق بشري، وبيانات وتجارب.",
          "**الأوامر.** ساحة تجربة وإدارة إصدارات.",
          "**المساعد.** يحتاج [وكيل PXI](https://arize.com/docs/phoenix/pxi) الاختياري إلى بيانات اعتماد مزوّد نماذج ويطلب موافقتك قبل التنفيذ."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**تتبّع إجابة خاطئة:** افتح الأثر واقرأ كل استدعاء للاسترجاع والأدوات والنموذج.",
          "**تقييم المخرجات:** شغّل مقيّمات LLM أو مقيّمات برمجية على الآثار، أو علّق يدوياً.",
          "**مقارنة الأوامر:** جرّب نسخاً في ساحة الأوامر وشغّلها كتجارب على مجموعة بيانات."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب الشركة، لا ترسل Phoenix المستضافة ذاتياً آثارك إلى Arize.** لكن واجهة الويب تجمع تحليلات أساسية افتراضياً.",
          "تذكر [صفحة الخصوصية](https://arize.com/docs/phoenix/self-hosting/security/privacy) أن PHOENIX_ALLOW_EXTERNAL_RESOURCES=false مخصّص للبيئات المعزولة: يعطّل القياس والخطوط الخارجية ووصول المساعد إلى الويب وفحص التحديثات والتنزيل اليومي لأسعار النماذج. وتذهب أوامر ساحة التجربة والمساعد إلى المزوّد الذي تضبطه."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مطورون يصحّحون وكلاء أو أنظمة استرجاع** ويحتاجون رؤية كل خطوة.",
          "**فرق تقارن تغييرات** الأوامر أو النماذج بمجموعات بيانات وتجارب.",
          "**مستخدمو النماذج المحلية** الراغبون في بقاء الآثار على خادمهم."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "متى تختار أداة أخرى",
        items: [
          "**تحتاج رخصة معتمدة من OSI:** رخصة Elastic License 2.0 متاحة المصدر وتقيّد تقديم Phoenix كخدمة.",
          "**تريد أن تشغّل الأداة النموذج:** يسجّل Phoenix ويقيّم ولا يتضمن نموذجاً لغوياً.",
          "**تحتاج تتبّع التجارب فقط برخصة Apache-2.0:** اطّلع على MLflow."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تفعيل الدخول على خادم عامل دون تخطيط:** يتوقف جمع الآثار ويُحجب الوصول عبر API إلى أن تُنشأ مفاتيح API.",
          "**ترك البيانات في الموقع الافتراضي:** وجّه قاعدة البيانات إلى مسار دائم قبل الاعتماد عليها.",
          "**توقّع تنظيف تلقائي:** مدة الاحتفاظ الافتراضية 0، أي تبقى الآثار دون حد زمني.",
          "**تشغيل صورة Docker دون إصدار مثبّت:** ثبّت الإصدار في بيئة الإنتاج."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[Langfuse](/ar/power-local-llm/langfuse-review)",
            "المنصات": "Docker / Kubernetes",
            "الترخيص": "MIT + commercial ee/",
            "الفرق الرئيسي": "تتبّع وأوامر وتقييم على خادمك عبر Docker أو Kubernetes"
          },
          {
            "التطبيق": "[Opik](/ar/power-local-llm/opik-review)",
            "المنصات": "macOS / Windows / Linux / Docker",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "تتبّع وتقييم، والنسخة المستضافة ذاتياً دون إدارة مستخدمين"
          },
          {
            "التطبيق": "[MLflow](/ar/power-local-llm/mlflow-review)",
            "المنصات": "macOS / Windows / Linux / Docker",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "تتبّع التجارب وآثار LLM، ولا دخول ما لم تفعّله"
          }
        ],
        note: "تتداخل الأدوات جزئياً، والفرق العملي في الرخصة وتسجيل الدخول."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Arize Phoenix مجانية؟",
            a: "الاستضافة الذاتية مجانية برخصة Elastic License 2.0، ويتقاضى مزوّدو النماذج ثمن استدعاءاتهم."
          },
          {
            q: "هل ترسل Phoenix بيانات إلى Arize؟",
            a: "تقول [صفحة الخصوصية](https://arize.com/docs/phoenix/self-hosting/security/privacy) إن آثار الاستضافة الذاتية لا تُرسل، لكن الواجهة تجمع تحليلات أساسية ما لم توقفها."
          },
          {
            q: "هل Phoenix مفتوحة المصدر؟",
            a: "يسميها التوثيق كذلك، لكن Elastic License 2.0 غير معتمدة من OSI وتقيّد تقديمها خدمة مستضافة."
          },
          {
            q: "هل يتطلب Phoenix تسجيل الدخول؟",
            a: "لا على localhost. أما على العناوين الشبكية، ومنها صورة Docker، فتطلبه الشيفرة الحالية افتراضياً، ويمكنك ضبط `PHOENIX_ENABLE_AUTH=True` صراحة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Phoenix المطورين الذين يريدون التتبّع والتقييم على خادمهم ويستخدمون OpenTelemetry أو ينوون ذلك. اضبط تسجيل الدخول وقرّر بشأن التحليلات وراجع شروط الرخصة قبل أن يعتمد عليه فريق أو عميل."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[توثيق Phoenix](https://arize.com/docs/phoenix)",
          "[الاستضافة الذاتية](https://arize.com/docs/phoenix/self-hosting)",
          "[المصادقة](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[الخصوصية](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[النشر عبر الطرفية](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[الرخصة](https://arize.com/docs/phoenix/self-hosting/license)",
          "[مساعد PXI](https://arize.com/docs/phoenix/pxi)",
          "[المستودع وREADME](https://github.com/Arize-ai/phoenix)",
          "[الإصدار 23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)",
          "[الإعدادات](https://arize.com/docs/phoenix/self-hosting/configuration) و[شيفرة الإعدادات في 23.5.0](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py)، قُرئتا في 1 يناير 2027",
          "[النشر عبر Docker](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker) و[تكامل Ollama](https://arize.com/docs/phoenix/integrations/llm-providers/ollama)، قُرئا في 1 يناير 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Langfuse مراجعة](/ar/power-local-llm/langfuse-review) — تتبّع وتقييم ذاتي الاستضافة",
          "[Opik مراجعة](/ar/power-local-llm/opik-review) — تتبّع LLM وتقييمه",
          "[MLflow مراجعة](/ar/power-local-llm/mlflow-review) — تتبّع التجارب مع الآثار",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي"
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
    title: "Arize Phoenix 评测：自托管的 LLM 追踪与评估",
    seoTitle: "Arize Phoenix 评测：自托管的 LLM 追踪与评估",
    intro: "[Arize Phoenix](https://arize.com/docs/phoenix) 是可自行部署的 LLM 应用追踪与评估工具，由 Arize AI 以 Elastic License 2.0 发布。本评测依据官方文档、代码仓库和版本说明。",
    metaDescription: "Arize Phoenix 评测：在自己的服务器上做 LLM 追踪、评估和提示词演练。介绍用 pip 或 Docker 安装、登录设置、Ollama 支持与许可证限制。",
    twitterDescription: "Arize Phoenix 评测：在自己的服务器上做 LLM 追踪、评估和提示词演练。介绍用 pip 或 Docker 安装、登录设置、Ollama 支持与许可证限制。",
    audience: "想看清并评分 LLM 应用或智能体内部过程的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Arize Phoenix 评测",
    targetKeywords: [
      "Arize Phoenix 评测",
      "Arize Phoenix 自托管",
      "Arize Phoenix 身份验证",
      "Phoenix LLM 追踪",
      "Arize Phoenix Ollama",
      "本地大模型可观测性",
      "Arize Phoenix 许可证"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Arize Phoenix 在你自己的服务器上追踪并评估 LLM 应用，开发方称自托管免费且没有功能限制。** **它也可以在完全离线的环境中运行。** 用 pip 启动时，它只监听本机。",
    quickAnswerTop: {
      zh: {
        question: "Arize Phoenix 能在自己的电脑上运行吗？",
        answer: "可以。执行 `pip install arize-phoenix` 和 `phoenix serve` 后，在 localhost 的 6006 端口打开界面；Docker 和 Kubernetes 部署也有文档。",
        bullets: [
          "追踪数据通过 OpenTelemetry 接收。",
          "监听网络地址时默认要求登录。",
          "许可证为 Elastic License 2.0，不是 OSI 许可证。"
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
        label: "安装 Phoenix 之前",
        anchor: "before-you-install"
      },
      {
        label: "Phoenix 是什么？",
        anchor: "what-is-phoenix"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装与配置 Phoenix",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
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
        anchor: "usage-examples"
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
        label: "哪些情况更适合别的工具",
        anchor: "limits"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "同类工具与替代方案",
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
            text: "Arize Phoenix 是记录 LLM 应用行为并帮助评估结果的自托管工具。"
          },
          {
            type: "plain-terms",
            text: "它像 AI 应用的行车记录仪：每次模型调用和步骤都有记录，便于找出回答出错的位置。"
          }
        ],
        items: [
          "功能：追踪、评估、数据集、实验和提示词演练场。",
          "登录：localhost 上关闭，网络地址上默认开启。",
          "分析：网页界面默认收集基础分析数据，可关闭。",
          "版本：2026年12月29日发布的 23.5.0；最近更新为 2026年12月31日。",
          "许可证：Elastic License 2.0；Python 3.11 至 3.15。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机试用：PromptQuorum 没有安装或运行 Phoenix。依据为 2027年1月1日阅读的文档、源代码和版本说明。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Phoenix 之前",
        content: "**在他人使用你的服务器之前，请检查登录、分析和许可证。**",
        items: [
          "**登录：**按[配置源代码](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py)，网络地址默认要求登录，localhost 不要求。[身份验证页面](https://arize.com/docs/phoenix/self-hosting/features/authentication)仍写着默认关闭，因此请自行设置 `PHOENIX_ENABLE_AUTH=True`。",
          "**分析：**[隐私页面](https://arize.com/docs/phoenix/self-hosting/security/privacy)称网页界面默认收集基础分析数据，并在浏览器中加载部分第三方脚本；`PHOENIX_TELEMETRY_ENABLED=false` 可关闭。",
          "**许可证：**[Elastic License 2.0](https://arize.com/docs/phoenix/self-hosting/license) 不允许把 Phoenix 作为托管服务提供给第三方。",
          "**替代方案：**[Langfuse](/zh/power-local-llm/langfuse-review)、[Opik](/zh/power-local-llm/opik-review) 或 [MLflow](/zh/power-local-llm/mlflow-review)。"
        ]
      },
      overview: {
        id: "what-is-phoenix",
        title: "Phoenix 是什么？",
        content: [
          "**Phoenix 展示一次 LLM 应用请求内部发生了什么。** 它按 OpenInference 约定经 OpenTelemetry 接收追踪数据，显示调用、会话和成本。",
          "在此之上提供基于 LLM 或代码的评估、人工标注、数据集与实验、提示词版本管理和演练场，还内置 MCP 服务器和 px 命令行工具。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Phoenix 可免费自托管；Arize 另售托管产品 Arize AX。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "安装",
            "说明": "`pip install arize-phoenix` 后执行 `phoenix serve`，或 `uvx arize-phoenix serve`"
          },
          {
            "项目": "官网",
            "说明": "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            "项目": "源代码",
            "说明": "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix)，Elastic License 2.0"
          },
          {
            "项目": "版本",
            "说明": "[23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)，2026年12月29日"
          },
          {
            "项目": "最近更新",
            "说明": "2026年12月31日（最新提交）"
          },
          {
            "项目": "隐私政策",
            "说明": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        note: "[许可证页面](https://arize.com/docs/phoenix/self-hosting/license)说明 Elastic License 2.0：不得把 Phoenix 作为托管服务提供给第三方。"
      },
      setup: {
        id: "setup",
        title: "安装与配置 Phoenix",
        content: [
          "**安装软件包，启动服务器，然后发送第一条追踪数据。**"
        ],
        numberedItems: [
          "使用 Python 3.11 至 3.15。",
          "执行 `pip install arize-phoenix`，再执行 `phoenix serve`（或 `uvx arize-phoenix serve`）。",
          "在浏览器中打开 http://localhost:6006。",
          "为应用加入埋点，将追踪发送到 http://localhost:6006/v1/traces（OTLP HTTP）或 4317 端口（gRPC）。",
          "共享服务器请使用固定版本的 [Docker 镜像](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker)，并设置 `PHOENIX_ENABLE_AUTH=True` 和 `PHOENIX_SECRET`。",
          "用 admin@localhost 和初始密码 admin 登录，修改密码并创建 API 密钥。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**Phoenix 本身不运行模型；本评测所读文档没有给出内存或 CPU 的最低要求。**"
        ],
        items: [
          "**Python：**pip 安装需要 3.11 至 3.15。",
          "**数据库：**默认 SQLite，支持 PostgreSQL 14 及以上。",
          "**容器：**Docker 镜像为 arizephoenix/phoenix，另有 Helm 部署 Kubernetes 的文档。",
          "**存储位置：**[配置页面](https://arize.com/docs/phoenix/self-hosting/configuration)称默认数据库位于临时文件夹，请设置 `PHOENIX_WORKING_DIR` 或 `PHOENIX_SQL_DATABASE_URL`。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**Phoenix 可以追踪在 Ollama 中本地运行的模型。**[Ollama 指南](https://arize.com/docs/phoenix/integrations/llm-providers/ollama)对 Python 客户端使用 `openinference-instrumentation-ollama`，对 TypeScript 和 Go 使用 OpenAI SDK。",
          "演练场和评估器调用你配置的模型提供方；模型在那里运行，而不是在 Phoenix 内。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        items: [
          "**追踪。** OpenTelemetry 与 OpenInference，带 Ollama 集成。",
          "**评估。** LLM 和代码评估器、人工标注、数据集与实验。",
          "**提示词。** 演练场与版本管理。",
          "**助手。** 可选的 [PXI 智能体](https://arize.com/docs/phoenix/pxi)需要模型服务商凭据，执行前会请求批准。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**定位错误回答：**打开追踪记录，逐一查看检索、工具和模型调用。",
          "**给输出打分：**对追踪记录运行 LLM 或代码评估器，或手工标注。",
          "**比较提示词：**在演练场尝试不同版本，并在数据集上作为实验运行。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据厂商称，自托管的 Phoenix 不会把追踪数据发给 Arize。** 但网页界面默认收集基础分析数据。",
          "[隐私页面](https://arize.com/docs/phoenix/self-hosting/security/privacy)称 PHOENIX_ALLOW_EXTERNAL_RESOURCES=false 用于隔离网络：关闭遥测、外部字体、助手的联网、更新检查和每日模型价格下载。演练场或助手中的提示词会发往你配置的服务商。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**调试智能体或检索流程的开发者**，需要看到每一步。",
          "**用数据集和实验比较**提示词或模型改动的团队。",
          "**本地模型用户**，希望追踪数据留在自己的服务器。"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "哪些情况更适合别的工具",
        items: [
          "**需要 OSI 认可的许可证：**Elastic License 2.0 属于源码可见许可，限制把 Phoenix 作为服务提供。",
          "**希望工具直接运行模型：**Phoenix 负责记录和打分，不包含语言模型。",
          "**只需要 Apache-2.0 的实验管理：**可以看看 MLflow。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**在运行中的服务器上直接开启登录：**在创建 API 密钥之前，追踪收集会停止，API 访问也被阻止。",
          "**让数据留在默认位置：**正式依赖之前，请把数据库放到持久化路径。",
          "**以为会自动清理：**默认保留期为 0，即追踪数据无限期保留。",
          "**使用未固定版本的 Docker 镜像：**生产环境请固定版本。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类工具与替代方案",
        columns: [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Langfuse](/zh/power-local-llm/langfuse-review)",
            "平台": "Docker / Kubernetes",
            "许可证": "MIT + commercial ee/",
            "主要区别": "用 Docker 或 Kubernetes 自托管的追踪、提示词和评估"
          },
          {
            "应用": "[Opik](/zh/power-local-llm/opik-review)",
            "平台": "macOS / Windows / Linux / Docker",
            "许可证": "Apache-2.0",
            "主要区别": "追踪与评估；自托管版没有用户管理"
          },
          {
            "应用": "[MLflow](/zh/power-local-llm/mlflow-review)",
            "平台": "macOS / Windows / Linux / Docker",
            "许可证": "Apache-2.0",
            "主要区别": "实验跟踪与 LLM 追踪；不启用则没有登录"
          }
        ],
        note: "这些工具部分重叠，实际差别主要在许可证和登录方式。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Arize Phoenix 免费吗？",
            a: "按 Elastic License 2.0 自托管免费，模型服务商的调用费用另计。"
          },
          {
            q: "Phoenix 会向 Arize 发送数据吗？",
            a: "[隐私页面](https://arize.com/docs/phoenix/self-hosting/security/privacy)称自托管的追踪数据不会发送，但不关闭的话网页界面会收集基础分析数据。"
          },
          {
            q: "Phoenix 是开源的吗？",
            a: "文档如此称呼，但 Elastic License 2.0 未获 OSI 认可，并限制作为托管服务提供。"
          },
          {
            q: "Phoenix 需要登录吗？",
            a: "在 localhost 上不需要。在网络地址上（包括 Docker 镜像），当前代码默认要求登录；可设置 `PHOENIX_ENABLE_AUTH=True` 明确开启。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Phoenix 适合想在自己的服务器上做追踪与评估、已经或打算使用 OpenTelemetry 的开发者。在团队或客户依赖它之前，请设置好登录、决定是否保留分析功能并核对许可证条款。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[Phoenix 文档](https://arize.com/docs/phoenix)",
          "[自托管](https://arize.com/docs/phoenix/self-hosting)",
          "[身份验证](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[隐私](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[终端部署](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[许可证](https://arize.com/docs/phoenix/self-hosting/license)",
          "[PXI 助手](https://arize.com/docs/phoenix/pxi)",
          "[代码仓库与 README](https://github.com/Arize-ai/phoenix)",
          "[版本 23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)",
          "[配置页面](https://arize.com/docs/phoenix/self-hosting/configuration)与 [23.5.0 配置代码](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py)，2027年1月1日阅读",
          "[Docker 部署](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker)与 [Ollama 集成](https://arize.com/docs/phoenix/integrations/llm-providers/ollama)，2027年1月1日阅读"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Langfuse 评测](/zh/power-local-llm/langfuse-review) — 自托管追踪与评估",
          "[Opik 评测](/zh/power-local-llm/opik-review) — LLM 追踪与评测",
          "[MLflow 评测](/zh/power-local-llm/mlflow-review) — 带追踪的实验管理",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录"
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
    title: "Arize Phoenix 리뷰: 내 서버에서 하는 LLM 추적과 평가",
    seoTitle: "Arize Phoenix 리뷰: 내 서버에서 하는 LLM 추적과 평가",
    intro: "[Arize Phoenix](https://arize.com/docs/phoenix)는 LLM 애플리케이션을 추적하고 평가하는 자체 호스팅 도구로, Arize AI가 Elastic License 2.0으로 배포합니다. 공식 문서, 저장소, 릴리스 노트를 바탕으로 정리했습니다.",
    metaDescription: "Arize Phoenix 리뷰: 내 서버에서 LLM 추적, 평가, 프롬프트 플레이그라운드를 씁니다. pip·Docker 설치, 로그인 설정, Ollama 지원, 라이선스를 정리합니다.",
    twitterDescription: "Arize Phoenix 리뷰: 내 서버에서 LLM 추적, 평가, 프롬프트 플레이그라운드를 씁니다. pip·Docker 설치, 로그인 설정, Ollama 지원, 라이선스를 정리합니다.",
    audience: "LLM 앱이나 에이전트 내부에서 일어나는 일을 보고 평가하려는 개발자를 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Arize Phoenix 리뷰",
    targetKeywords: [
      "Arize Phoenix 리뷰",
      "Arize Phoenix 자체 호스팅",
      "Arize Phoenix 인증",
      "Phoenix LLM 추적",
      "Arize Phoenix Ollama",
      "로컬 LLM 관측",
      "Arize Phoenix 라이선스"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Arize Phoenix는 직접 운영하는 서버에서 LLM 애플리케이션을 추적하고 평가하며, 개발사는 자체 호스팅이 무료이고 기능 제한이 없다고 밝힙니다.** **인터넷이 완전히 차단된 환경에서도 운영할 수 있습니다.** pip로 시작하면 내 컴퓨터에서만 접속을 받습니다.",
    quickAnswerTop: {
      ko: {
        question: "Arize Phoenix는 내 컴퓨터에서 실행됩니까?",
        answer: "실행됩니다. `pip install arize-phoenix`와 `phoenix serve`를 실행하면 localhost 6006 포트에서 화면이 열리며, Docker와 Kubernetes 설치도 문서화되어 있습니다.",
        bullets: [
          "추적 기록은 OpenTelemetry로 수신합니다.",
          "네트워크 주소에서는 기본으로 로그인을 요구합니다.",
          "라이선스는 Elastic License 2.0이며 OSI 승인 라이선스가 아닙니다."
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
        label: "Phoenix 설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "Phoenix, 어떤 도구입니까?",
        anchor: "what-is-phoenix"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "Phoenix 설정하기",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "다른 도구가 맞는 경우",
        anchor: "limits"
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
            text: "Arize Phoenix는 LLM 애플리케이션의 동작을 기록하고 결과 평가를 돕는 자체 호스팅 도구입니다."
          },
          {
            type: "plain-terms",
            text: "AI 앱의 업무 일지처럼 모든 모델 호출과 단계가 남아 답이 잘못된 지점을 찾을 수 있습니다."
          }
        ],
        items: [
          "기능: 추적, 평가, 데이터셋, 실험, 프롬프트 플레이그라운드.",
          "로그인: localhost에서는 꺼짐, 네트워크 주소에서는 기본 켜짐.",
          "분석: 웹 화면이 기본 분석 정보를 수집하며 끌 수 있습니다.",
          "버전: 2026년 12월 29일의 23.5.0, 최근 업데이트는 2026년 12월 31일.",
          "라이선스: Elastic License 2.0, Python 3.11~3.15."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. PromptQuorum은 Phoenix를 설치하거나 실행하지 않았으며, 2027년 1월 1일에 읽은 문서, 소스 코드, 릴리스 노트를 근거로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Phoenix 설치 전에 확인할 것",
        content: "**다른 사람이 서버를 쓰기 전에 로그인, 분석, 라이선스를 확인하십시오.**",
        items: [
          "**로그인:** [설정 소스 코드](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py)에 따르면 네트워크 주소에서는 기본으로 필수이고 localhost에서는 아닙니다. [인증 문서](https://arize.com/docs/phoenix/self-hosting/features/authentication)에는 아직 기본 꺼짐이라고 되어 있으므로 `PHOENIX_ENABLE_AUTH=True`를 직접 설정하십시오.",
          "**분석:** [개인정보 문서](https://arize.com/docs/phoenix/self-hosting/security/privacy)에 따르면 웹 화면은 기본으로 분석 정보를 수집하고 브라우저에서 일부 외부 스크립트를 불러옵니다. `PHOENIX_TELEMETRY_ENABLED=false`로 끕니다.",
          "**라이선스:** [Elastic License 2.0](https://arize.com/docs/phoenix/self-hosting/license)은 Phoenix를 제3자에게 호스팅·관리형 서비스로 제공하는 것을 허용하지 않습니다.",
          "**대안:** [Langfuse](/ko/power-local-llm/langfuse-review), [Opik](/ko/power-local-llm/opik-review), [MLflow](/ko/power-local-llm/mlflow-review)."
        ]
      },
      overview: {
        id: "what-is-phoenix",
        title: "Phoenix, 어떤 도구입니까?",
        content: [
          "**Phoenix는 LLM 앱 요청 안에서 일어난 일을 보여 줍니다.** OpenInference 규약의 추적 데이터를 OpenTelemetry로 받아 호출, 세션, 비용을 표시합니다.",
          "여기에 LLM이나 코드 기반 평가, 사람의 주석, 데이터셋과 실험, 프롬프트 버전 관리, 플레이그라운드를 제공하며 MCP 서버와 px 명령줄 도구도 내장합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**Phoenix는 무료로 자체 호스팅할 수 있고, Arize는 별도의 관리형 제품 Arize AX를 판매합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "설치",
            "내용": "`pip install arize-phoenix` 후 `phoenix serve`, 또는 `uvx arize-phoenix serve`"
          },
          {
            "항목": "공식 웹사이트",
            "내용": "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            "항목": "소스 코드",
            "내용": "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix), Elastic License 2.0"
          },
          {
            "항목": "버전",
            "내용": "[23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0), 2026년 12월 29일"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 31일(최신 커밋)"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        note: "[라이선스 페이지](https://arize.com/docs/phoenix/self-hosting/license)에 따르면 Elastic License 2.0에서는 Phoenix를 제3자에게 호스팅 또는 관리형 서비스로 제공할 수 없습니다."
      },
      setup: {
        id: "setup",
        title: "Phoenix 설정하기",
        content: [
          "**패키지를 설치하고 서버를 시작한 뒤 첫 추적 기록을 보냅니다.**"
        ],
        numberedItems: [
          "Python 3.11~3.15를 사용합니다.",
          "`pip install arize-phoenix` 후 `phoenix serve`를 실행합니다(`uvx arize-phoenix serve`도 가능).",
          "브라우저에서 http://localhost:6006을 엽니다.",
          "애플리케이션을 계측해 http://localhost:6006/v1/traces(OTLP HTTP) 또는 4317 포트(gRPC)로 추적 기록을 보냅니다.",
          "공유 서버에는 버전을 고정한 [Docker 이미지](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker)를 쓰고 `PHOENIX_ENABLE_AUTH=True`와 `PHOENIX_SECRET`을 설정합니다.",
          "admin@localhost와 초기 비밀번호 admin으로 로그인한 뒤 비밀번호를 바꾸고 API 키를 만듭니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**Phoenix는 모델을 직접 실행하지 않으며, 이 리뷰에서 읽은 문서에는 RAM이나 CPU 최소 사양이 없습니다.**"
        ],
        items: [
          "**Python:** pip 설치에는 3.11~3.15가 필요합니다.",
          "**데이터베이스:** 기본은 SQLite이며 PostgreSQL 14 이상을 지원합니다.",
          "**컨테이너:** Docker 이미지는 arizephoenix/phoenix이고 Helm을 이용한 Kubernetes 설치가 문서화되어 있습니다.",
          "**저장 위치:** [설정 문서](https://arize.com/docs/phoenix/self-hosting/configuration)에 따르면 기본 데이터베이스는 임시 폴더에 만들어지므로 `PHOENIX_WORKING_DIR` 또는 `PHOENIX_SQL_DATABASE_URL`을 지정하십시오."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**Ollama에서 로컬로 실행하는 모델의 호출을 추적할 수 있습니다.** [Ollama 가이드](https://arize.com/docs/phoenix/integrations/llm-providers/ollama)는 Python 클라이언트에 `openinference-instrumentation-ollama` 패키지를, TypeScript와 Go에 OpenAI SDK를 사용합니다.",
          "플레이그라운드와 평가기는 설정한 모델 제공자를 호출하며, 모델은 Phoenix 안이 아니라 제공자 쪽에서 실행됩니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        items: [
          "**추적.** OpenTelemetry와 OpenInference, Ollama 연동 제공.",
          "**평가.** LLM과 코드 평가기, 사람의 주석, 데이터셋과 실험.",
          "**프롬프트.** 플레이그라운드와 버전 관리.",
          "**어시스턴트.** 선택 기능인 [PXI 에이전트](https://arize.com/docs/phoenix/pxi)는 모델 업체 자격 증명이 필요하며 실행 전 승인을 요청합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**잘못된 답변 찾기:** 추적 기록을 열어 검색, 도구, 모델 호출을 하나씩 확인합니다.",
          "**출력 채점하기:** LLM 또는 코드 평가기를 추적 기록에 실행하거나 직접 주석을 답니다.",
          "**프롬프트 비교하기:** 플레이그라운드에서 여러 버전을 시험하고 데이터셋 실험으로 실행합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**업체에 따르면 자체 호스팅 Phoenix는 추적 데이터를 Arize로 보내지 않습니다.** 다만 웹 화면은 기본 분석 정보를 수집합니다.",
          "[개인정보 페이지](https://arize.com/docs/phoenix/self-hosting/security/privacy)는 PHOENIX_ALLOW_EXTERNAL_RESOURCES=false를 폐쇄망용으로 설명합니다. 원격 측정, 외부 글꼴, 어시스턴트의 웹 접근, 업데이트 확인, 매일의 모델 가격 내려받기가 꺼집니다. 플레이그라운드와 어시스턴트의 프롬프트는 설정한 업체로 갑니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**에이전트나 검색 파이프라인을 디버깅하는 개발자**로 각 단계를 봐야 하는 경우.",
          "**프롬프트나 모델 변경을** 데이터셋과 실험으로 비교하는 팀.",
          "**로컬 모델 사용자**로 추적 기록을 자체 서버에 두려는 경우."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "다른 도구가 맞는 경우",
        items: [
          "**OSI 승인 라이선스가 필요한 경우:** Elastic License 2.0은 소스 공개형이며 Phoenix를 서비스로 제공하는 것을 제한합니다.",
          "**도구가 모델까지 실행하기를 원하는 경우:** Phoenix는 기록과 채점을 담당하며 언어 모델은 포함하지 않습니다.",
          "**Apache-2.0 실험 관리만 필요한 경우:** MLflow를 살펴보십시오."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**운영 중인 서버에서 준비 없이 로그인 켜기:** API 키를 만들기 전까지 추적 수집이 멈추고 API 접근이 차단됩니다.",
          "**데이터를 기본 위치에 그대로 두기:** 의존하기 전에 영구 경로로 데이터베이스를 옮기십시오.",
          "**자동 정리를 기대하기:** 기본 보존 기간은 0이라 추적 기록이 무기한 남습니다.",
          "**버전을 고정하지 않은 Docker 이미지 쓰기:** 운영 환경에서는 버전을 고정하십시오."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Langfuse](/ko/power-local-llm/langfuse-review)",
            "플랫폼": "Docker / Kubernetes",
            "라이선스": "MIT + commercial ee/",
            "주요 차이": "Docker나 Kubernetes로 자체 호스팅하는 추적, 프롬프트, 평가"
          },
          {
            "앱": "[Opik](/ko/power-local-llm/opik-review)",
            "플랫폼": "macOS / Windows / Linux / Docker",
            "라이선스": "Apache-2.0",
            "주요 차이": "추적과 평가, 자체 호스팅판에는 사용자 관리가 없음"
          },
          {
            "앱": "[MLflow](/ko/power-local-llm/mlflow-review)",
            "플랫폼": "macOS / Windows / Linux / Docker",
            "라이선스": "Apache-2.0",
            "주요 차이": "실험 관리와 LLM 추적, 켜지 않으면 로그인 없음"
          }
        ],
        note: "도구들은 일부 겹치며, 실질적인 차이는 라이선스와 로그인 방식입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Arize Phoenix는 무료입니까?",
            a: "Elastic License 2.0에 따라 자체 호스팅은 무료이며, 모델 업체 호출 비용은 별도입니다."
          },
          {
            q: "Phoenix가 Arize로 데이터를 보냅니까?",
            a: "[개인정보 페이지](https://arize.com/docs/phoenix/self-hosting/security/privacy)는 자체 호스팅 추적 데이터는 보내지 않지만, 끄지 않으면 웹 화면이 기본 분석 정보를 수집한다고 밝힙니다."
          },
          {
            q: "Phoenix는 오픈소스입니까?",
            a: "문서는 그렇게 부르지만 Elastic License 2.0은 OSI 승인이 아니며 호스팅 서비스 제공을 제한합니다."
          },
          {
            q: "Phoenix는 로그인이 필요합니까?",
            a: "localhost에서는 필요 없습니다. Docker 이미지를 포함한 네트워크 주소에서는 현재 코드상 기본으로 필수이며, `PHOENIX_ENABLE_AUTH=True`로 명시할 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Phoenix는 자신의 서버에서 추적과 평가를 하려 하고 OpenTelemetry를 이미 쓰거나 쓸 계획인 개발자에게 맞습니다. 팀이나 고객이 의존하기 전에 로그인을 설정하고 분석 수집 여부를 정하며 라이선스 조건을 확인하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Phoenix 문서](https://arize.com/docs/phoenix)",
          "[자체 호스팅](https://arize.com/docs/phoenix/self-hosting)",
          "[인증](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[개인정보](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[터미널 배포](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[라이선스](https://arize.com/docs/phoenix/self-hosting/license)",
          "[PXI 어시스턴트](https://arize.com/docs/phoenix/pxi)",
          "[저장소와 README](https://github.com/Arize-ai/phoenix)",
          "[릴리스 23.5.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0)",
          "[설정 문서](https://arize.com/docs/phoenix/self-hosting/configuration)와 [23.5.0 설정 코드](https://github.com/Arize-ai/phoenix/blob/arize-phoenix-v23.5.0/src/phoenix/config.py), 2027년 1월 1일 열람",
          "[Docker 배포](https://arize.com/docs/phoenix/self-hosting/deployment-options/docker)와 [Ollama 연동](https://arize.com/docs/phoenix/integrations/llm-providers/ollama), 2027년 1월 1일 열람"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Langfuse 리뷰](/ko/power-local-llm/langfuse-review) — 자체 호스팅 추적과 평가",
          "[Opik 리뷰](/ko/power-local-llm/opik-review) — LLM 추적과 평가",
          "[MLflow 리뷰](/ko/power-local-llm/mlflow-review) — 추적을 갖춘 실험 관리",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  }
}
