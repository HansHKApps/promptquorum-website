// Phoenix review
// Slug: phoenix-review
// Sources read 2026-12-25 (no hands-on testing): https://arize.com/docs/phoenix, https://arize.com/docs/phoenix/self-hosting, https://arize.com/docs/phoenix/self-hosting/features/authentication, https://arize.com/docs/phoenix/self-hosting/security/privacy, https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal, https://arize.com/docs/phoenix/self-hosting/license, https://arize.com/docs/phoenix/pxi, https://github.com/Arize-ai/phoenix, https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0
// No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://arize.com/docs/phoenix",
    "nugget": {
      "angle": "authentication is off by default",
      "fact": "The authentication page says authentication is disabled by default, and the privacy page says the web UI collects basic analytics by default unless PHOENIX_TELEMETRY_ENABLED=false.",
      "sourceUrl": "https://arize.com/docs/phoenix/self-hosting/features/authentication",
      "readDate": "2026-12-25"
    },
    "theme": "Overview & Reference",
    "title": "Arize Phoenix Docs: Login Is Off and Analytics On",
    "seoTitle": "Arize Phoenix Docs: Login Is Off and Analytics On",
    "intro": "[Arize Phoenix](https://arize.com/docs/phoenix) is a self-hostable tool for tracing and evaluating LLM applications, published by Arize AI under the Elastic License 2.0. This review is based on the official documentation, the repository and the release notes.",
    "metaDescription": "Arize Phoenix review: self-hosted LLM tracing and evals. Its docs say login is off and UI analytics on by default. How to change both, plus license.",
    "twitterDescription": "Phoenix traces and evaluates LLM apps on your own server. Login is off and UI analytics on by default: how to change that.",
    "audience": "Developers who build LLM applications or agents and want to see and score what happens inside them.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "arize phoenix review",
    "targetKeywords": [
      "arize phoenix review",
      "arize phoenix self hosted",
      "arize phoenix authentication",
      "phoenix llm tracing",
      "arize phoenix ollama",
      "llm observability local",
      "arize phoenix license"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arize Phoenix records traces of an LLM application and lets you evaluate them on a server you run.** **Its documentation says authentication is disabled by default, so switch it on before others can reach the server.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Arize Phoenix run on my own machine?",
        "answer": "Yes. The [terminal guide](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal) installs it with pip or uvx and serves the interface at localhost port 6006; Docker and Kubernetes are documented too.",
        "bullets": [
          "Traces arrive through OpenTelemetry.",
          "Authentication is off until you enable it.",
          "The license is Elastic License 2.0, not an OSI license."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Phoenix",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Phoenix?",
        "anchor": "what-is-phoenix"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and What We Could Not Verify",
        "anchor": "limits"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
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
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Arize Phoenix is a self-hosted tool that records what an LLM application does and helps you evaluate the results."
          },
          {
            "type": "plain-terms",
            "text": "It is a logbook for your AI app: every model call and step is recorded, so you can find where an answer went wrong."
          }
        ],
        "items": [
          "Login: disabled by default; enable it with PHOENIX_ENABLE_AUTH=True.",
          "Analytics: the web UI collects basic analytics by default; it can be switched off.",
          "Features: tracing, evaluations, datasets, experiments and a prompt playground.",
          "Version: 23.3.0 of 23 December 2026, also the last update counted here.",
          "License: Elastic License 2.0; Python 3.11 to 3.15."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 25 December 2026. PromptQuorum has not installed or tested Phoenix."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Phoenix",
        "content": "**Change two defaults and read the license before you put it on a shared machine.**",
        "items": [
          "What a quick start does not show: the [authentication page](https://arize.com/docs/phoenix/self-hosting/features/authentication) says login is disabled by default.",
          "Known limit: the [privacy page](https://arize.com/docs/phoenix/self-hosting/security/privacy) says the web UI collects basic analytics by default and loads some third-party scripts in the browser.",
          "Be careful: set PHOENIX_ENABLE_AUTH=True, and PHOENIX_TELEMETRY_ENABLED=false if you do not want analytics.",
          "Alternatives: [Langfuse](/power-local-llm/langfuse-review), [Opik](/power-local-llm/opik-review) or [MLflow](/power-local-llm/mlflow-review).",
          "What this page adds: the defaults, the offline switch and the license terms in one place."
        ],
        "note": "Read on 25 December 2026. PromptQuorum has not installed or tested Phoenix."
      },
      "overview": {
        "id": "what-is-phoenix",
        "title": "What Is Phoenix?",
        "content": [
          "**Phoenix shows what happened inside a request to an LLM application.** It receives traces through OpenTelemetry with the OpenInference conventions and shows calls, sessions and cost.",
          "On top of traces it offers evaluations with LLM or code evaluators, human annotation, datasets and experiments, prompt versioning and a playground. There is also a built-in MCP server and a px command-line tool."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Phoenix is free to self-host; Arize sells a separate managed product called Arize AX.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "`pip install arize-phoenix` then `phoenix serve`, or `uvx arize-phoenix serve`"
          },
          {
            "Item": "Website",
            "Details": "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            "Item": "Source code",
            "Details": "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix), Elastic License 2.0"
          },
          {
            "Item": "Version",
            "Details": "[23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0), 23 December 2026"
          },
          {
            "Item": "Last update",
            "Details": "23 December 2026 (release)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        "note": "The [license page](https://arize.com/docs/phoenix/self-hosting/license) explains the Elastic License 2.0: you may not offer Phoenix to third parties as a hosted or managed service."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "items": [
          "**Tracing.** OpenTelemetry and OpenInference, with an integration for Ollama.",
          "**Evaluation.** LLM and code evaluators, human annotation, datasets and experiments.",
          "**Prompts.** A playground and prompt versioning.",
          "**Assistant.** The optional [PXI agent](https://arize.com/docs/phoenix/pxi) needs credentials for a model provider and asks for approval before acting."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the maker, a self-hosted Phoenix does not send your trace data to Arize.** The web interface does collect basic analytics by default.",
          "The [privacy page](https://arize.com/docs/phoenix/self-hosting/security/privacy) says PHOENIX_ALLOW_EXTERNAL_RESOURCES=false is meant for air-gapped use: it disables telemetry, external fonts, web access of the assistant, an update check and a daily model price download. Prompts you send from the playground or assistant go to whichever model provider you configure."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers debugging agents or retrieval pipelines** who need to see each step.",
          "**Teams comparing prompt or model changes** with datasets and experiments.",
          "**Users with local models** who want traces to stay on their own server."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**Open by default.** Without authentication, anyone who can reach the port can use the interface.",
          "**Source-available.** Elastic License 2.0 restricts offering it as a service, although the documentation calls it open source.",
          "**You run the models.** Phoenix records and scores; it does not include a language model.",
          "**No testing.** PromptQuorum did not deploy Phoenix; performance and ease of use are not assessed."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Langfuse](/power-local-llm/langfuse-review)",
            "Platforms": "Docker / Kubernetes",
            "License": "MIT + commercial ee/",
            "Key difference": "Tracing, prompts and evaluation on a self-hosted server with Docker or Kubernetes"
          },
          {
            "App": "[Opik](/power-local-llm/opik-review)",
            "Platforms": "macOS / Windows / Linux / Docker",
            "License": "Apache-2.0",
            "Key difference": "Tracing and evaluation; the self-hosted version has no user management"
          },
          {
            "App": "[MLflow](/power-local-llm/mlflow-review)",
            "Platforms": "macOS / Windows / Linux / Docker",
            "License": "Apache-2.0",
            "Key difference": "Experiment tracking and LLM tracing; no login unless you enable it"
          }
        ],
        "note": "The tools overlap in part; none was tested against Phoenix."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Arize Phoenix free?",
            "a": "Self-hosting is free under the Elastic License 2.0. Model provider calls are billed by the provider."
          },
          {
            "q": "Does Phoenix send data to Arize?",
            "a": "The [privacy page](https://arize.com/docs/phoenix/self-hosting/security/privacy) says self-hosted trace data is not sent to Arize, while the web UI collects basic analytics unless you disable it."
          },
          {
            "q": "Is Phoenix open source?",
            "a": "The documentation calls it open source, but the Elastic License 2.0 is not an OSI-approved license and limits offering it as a hosted service."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Phoenix suits developers who want tracing and evaluation on their own server and already use OpenTelemetry or plan to. Enable authentication, decide on analytics and check the license terms before a team or a customer depends on it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Phoenix documentation](https://arize.com/docs/phoenix)",
          "[Self-hosting](https://arize.com/docs/phoenix/self-hosting)",
          "[Authentication](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[Privacy](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[Terminal deployment](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[License](https://arize.com/docs/phoenix/self-hosting/license)",
          "[PXI assistant](https://arize.com/docs/phoenix/pxi)",
          "[Repository and README](https://github.com/Arize-ai/phoenix)",
          "[Release 23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Langfuse Review](/power-local-llm/langfuse-review) — self-hosted tracing and evaluation",
          "[Opik Review](/power-local-llm/opik-review) — LLM tracing and evals",
          "[MLflow Review](/power-local-llm/mlflow-review) — experiment tracking with tracing",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "Arize Phoenix Docs: Login Is Off and Analytics On",
      "description": "Arize Phoenix review: self-hosted LLM tracing and evals. Its docs say login is off and UI analytics on by default. How to change both, plus license.",
      "url": "https://www.promptquorum.com/power-local-llm/phoenix-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Phoenix",
          "url": "https://arize.com/docs/phoenix"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/phoenix-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Phoenix Review",
          "item": "https://www.promptquorum.com/power-local-llm/phoenix-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Arize Phoenix laut Doku: Login ab Werk ausgeschaltet",
    "seoTitle": "Arize Phoenix laut Doku: Login ab Werk ausgeschaltet",
    "intro": "[Arize Phoenix](https://arize.com/docs/phoenix) ist ein selbst hostbares Werkzeug zum Tracing und Bewerten von LLM-Anwendungen, veröffentlicht von Arize AI unter der Elastic License 2.0. Grundlage dieser Rezension sind die offizielle Dokumentation, das Repository und die Release Notes.",
    "metaDescription": "Arize-Phoenix-Rezension: LLM-Tracing auf eigenem Server. Laut Doku Login aus und UI-Analytik an. So ändern Sie beides, dazu die Lizenzregeln.",
    "twitterDescription": "Phoenix verfolgt und bewertet LLM-Apps auf dem eigenen Server. Login aus, UI-Analytik an: so ändern Sie das.",
    "audience": "Für Entwickler von LLM-Anwendungen oder Agenten, die sehen und bewerten wollen, was darin passiert.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arize Phoenix Rezension",
    "targetKeywords": [
      "Arize Phoenix Rezension",
      "Arize Phoenix selbst hosten",
      "Arize Phoenix Authentifizierung",
      "Phoenix LLM Tracing",
      "Arize Phoenix Ollama",
      "LLM Observability lokal",
      "Arize Phoenix Lizenz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arize Phoenix zeichnet Traces einer LLM-Anwendung auf und lässt Sie sie auf Ihrem eigenen Server bewerten.** **Laut Dokumentation ist die Authentifizierung standardmäßig aus; schalten Sie sie ein, bevor andere den Server erreichen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Arize Phoenix auf dem eigenen Rechner?",
        "answer": "Ja. Die [Terminal-Anleitung](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal) installiert es mit pip oder uvx und stellt die Oberfläche auf localhost, Port 6006, bereit; Docker und Kubernetes sind ebenfalls dokumentiert.",
        "bullets": [
          "Traces kommen per OpenTelemetry an.",
          "Die Authentifizierung ist aus, bis Sie sie aktivieren.",
          "Die Lizenz ist die Elastic License 2.0, keine OSI-Lizenz."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Phoenix installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Phoenix?",
        "anchor": "what-is-phoenix"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Von den Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und Ungeprüftes",
        "anchor": "limits"
      },
      {
        "label": "Mitbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Arize Phoenix ist ein selbst gehostetes Werkzeug, das aufzeichnet, was eine LLM-Anwendung tut, und bei der Bewertung hilft."
          },
          {
            "type": "plain-terms",
            "text": "Es ist ein Logbuch für Ihre KI-App: Jeder Modellaufruf und jeder Schritt wird festgehalten, damit Sie Fehlerquellen finden."
          }
        ],
        "items": [
          "Login: standardmäßig aus; aktivieren mit PHOENIX_ENABLE_AUTH=True.",
          "Analytik: Die Weboberfläche erfasst ab Werk Basisdaten; abschaltbar.",
          "Funktionen: Tracing, Bewertungen, Datensätze, Experimente, Prompt-Playground.",
          "Version: 23.3.0 vom 23. Dezember 2026, zugleich das letzte hier gezählte Update.",
          "Lizenz: Elastic License 2.0; Python 3.11 bis 3.15."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat Phoenix nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Phoenix installieren",
        "content": "**Ändern Sie zwei Voreinstellungen und lesen Sie die Lizenz, bevor es auf einen gemeinsam genutzten Rechner kommt.**",
        "items": [
          "Was der Schnellstart nicht zeigt: Laut [Seite zur Authentifizierung](https://arize.com/docs/phoenix/self-hosting/features/authentication) ist der Login standardmäßig deaktiviert.",
          "Bekannte Grenze: Laut [Datenschutzseite](https://arize.com/docs/phoenix/self-hosting/security/privacy) erfasst die Weboberfläche ab Werk Basisanalytik und lädt im Browser Skripte von Dritten.",
          "Vorsicht: Setzen Sie PHOENIX_ENABLE_AUTH=True und, wenn Sie keine Analytik wollen, PHOENIX_TELEMETRY_ENABLED=false.",
          "Alternativen: [Langfuse](/de/power-local-llm/langfuse-review), [Opik](/de/power-local-llm/opik-review) oder [MLflow](/de/power-local-llm/mlflow-review).",
          "Was diese Seite ergänzt: Voreinstellungen, Offline-Schalter und Lizenzbedingungen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026. PromptQuorum hat Phoenix nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-phoenix",
        "title": "Was ist Phoenix?",
        "content": [
          "**Phoenix zeigt, was innerhalb einer Anfrage an eine LLM-Anwendung passiert ist.** Es empfängt Traces über OpenTelemetry mit den OpenInference-Konventionen und zeigt Aufrufe, Sitzungen und Kosten.",
          "Darauf aufbauend gibt es Bewertungen mit LLM- oder Code-Evaluatoren, menschliche Annotation, Datensätze und Experimente, Prompt-Versionierung und einen Playground, außerdem einen eingebauten MCP-Server und das Kommandozeilenwerkzeug px."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Phoenix lässt sich kostenlos selbst hosten; Arize verkauft daneben das verwaltete Produkt Arize AX.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Angaben": "`pip install arize-phoenix`, dann `phoenix serve`, oder `uvx arize-phoenix serve`"
          },
          {
            "Punkt": "Website",
            "Angaben": "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix), Elastic License 2.0"
          },
          {
            "Punkt": "Version",
            "Angaben": "[23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0), 23. Dezember 2026"
          },
          {
            "Punkt": "Letztes Update",
            "Angaben": "23. Dezember 2026 (Release)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        "note": "Die [Lizenzseite](https://arize.com/docs/phoenix/self-hosting/license) erklärt die Elastic License 2.0: Sie dürfen Phoenix Dritten nicht als gehosteten oder verwalteten Dienst anbieten."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen belegte Funktionen",
        "items": [
          "**Tracing.** OpenTelemetry und OpenInference, mit Ollama-Integration.",
          "**Bewertung.** LLM- und Code-Evaluatoren, menschliche Annotation, Datensätze und Experimente.",
          "**Prompts.** Playground und Versionierung.",
          "**Assistent.** Der optionale [PXI-Agent](https://arize.com/docs/phoenix/pxi) braucht Zugangsdaten eines Modellanbieters und fragt vor Aktionen um Erlaubnis."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Nach Angaben des Anbieters sendet ein selbst gehostetes Phoenix keine Trace-Daten an Arize.** Die Weboberfläche erfasst allerdings ab Werk Basisanalytik.",
          "Laut [Datenschutzseite](https://arize.com/docs/phoenix/self-hosting/security/privacy) ist PHOENIX_ALLOW_EXTERNAL_RESOURCES=false für abgeschottete Umgebungen gedacht: Es schaltet Telemetrie, externe Schriften, Webzugriff des Assistenten, Update-Prüfung und den täglichen Abruf von Modellpreisen ab. Prompts aus Playground oder Assistent gehen an den Anbieter, den Sie konfigurieren."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Entwickler, die Agenten oder Retrieval-Pipelines debuggen,** und jeden Schritt sehen müssen.",
          "**Teams, die Prompt- oder Modelländerungen** mit Datensätzen und Experimenten vergleichen.",
          "**Nutzer lokaler Modelle,** bei denen Traces auf dem eigenen Server bleiben sollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Ab Werk offen.** Ohne Authentifizierung kann jeder, der den Port erreicht, die Oberfläche nutzen.",
          "**Quelloffen einsehbar.** Die Elastic License 2.0 beschränkt das Anbieten als Dienst, auch wenn die Dokumentation von Open Source spricht.",
          "**Modelle stellen Sie.** Phoenix zeichnet auf und bewertet, ein Sprachmodell ist nicht enthalten.",
          "**Keine Tests.** PromptQuorum hat Phoenix nicht bereitgestellt; Leistung und Bedienung bleiben offen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mitbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Langfuse](/de/power-local-llm/langfuse-review)",
            "Plattformen": "Docker / Kubernetes",
            "Lizenz": "MIT + commercial ee/",
            "Wichtigster Unterschied": "Tracing, Prompts und Bewertung auf eigenem Server mit Docker oder Kubernetes"
          },
          {
            "App": "[Opik](/de/power-local-llm/opik-review)",
            "Plattformen": "macOS / Windows / Linux / Docker",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Tracing und Bewertung; die selbst gehostete Version hat keine Benutzerverwaltung"
          },
          {
            "App": "[MLflow](/de/power-local-llm/mlflow-review)",
            "Plattformen": "macOS / Windows / Linux / Docker",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Experiment-Tracking und LLM-Tracing; Login nur, wenn aktiviert"
          }
        ],
        "note": "Die Werkzeuge überschneiden sich teilweise; keines wurde gegen Phoenix getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Arize Phoenix kostenlos?",
            "a": "Das Selbsthosting ist unter der Elastic License 2.0 kostenlos. Aufrufe bei Modellanbietern rechnet der Anbieter ab."
          },
          {
            "q": "Sendet Phoenix Daten an Arize?",
            "a": "Laut [Datenschutzseite](https://arize.com/docs/phoenix/self-hosting/security/privacy) gehen selbst gehostete Trace-Daten nicht an Arize, die Weboberfläche erfasst aber Basisanalytik, solange Sie das nicht abschalten."
          },
          {
            "q": "Ist Phoenix Open Source?",
            "a": "Die Dokumentation nennt es Open Source, die Elastic License 2.0 ist aber keine OSI-anerkannte Lizenz und beschränkt das Angebot als gehosteten Dienst."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Phoenix passt zu Entwicklern, die Tracing und Bewertung auf eigenem Server wollen und OpenTelemetry nutzen oder planen. Aktivieren Sie die Authentifizierung, entscheiden Sie über die Analytik und prüfen Sie die Lizenz, bevor ein Team oder Kunden davon abhängen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Phoenix-Dokumentation](https://arize.com/docs/phoenix)",
          "[Selbsthosting](https://arize.com/docs/phoenix/self-hosting)",
          "[Authentifizierung](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[Datenschutz](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[Bereitstellung per Terminal](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[Lizenz](https://arize.com/docs/phoenix/self-hosting/license)",
          "[PXI-Assistent](https://arize.com/docs/phoenix/pxi)",
          "[Repository und README](https://github.com/Arize-ai/phoenix)",
          "[Release 23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Langfuse Rezension](/de/power-local-llm/langfuse-review) — selbst gehostetes Tracing und Bewerten",
          "[Opik Rezension](/de/power-local-llm/opik-review) — LLM-Tracing und Evals",
          "[MLflow Rezension](/de/power-local-llm/mlflow-review) — Experiment-Tracking mit Tracing",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Arize Phoenix: sin login por defecto, según su doc",
    "seoTitle": "Arize Phoenix: sin login por defecto, según su doc",
    "intro": "[Arize Phoenix](https://arize.com/docs/phoenix) es una herramienta autoalojable para trazar y evaluar aplicaciones LLM, publicada por Arize AI con licencia Elastic License 2.0. Este análisis se basa en la documentación oficial, el repositorio y las notas de versión.",
    "metaDescription": "Arize Phoenix, análisis: trazas de LLM en tu servidor. Según su documentación, sin login y con analítica activa. Cómo cambiarlo y qué licencia.",
    "twitterDescription": "Phoenix traza y evalúa apps LLM en tu servidor. Login desactivado y analítica activa: así se cambia.",
    "audience": "Desarrolladores de aplicaciones o agentes LLM que quieren ver y puntuar lo que ocurre dentro.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arize Phoenix análisis",
    "targetKeywords": [
      "Arize Phoenix análisis",
      "Arize Phoenix autoalojado",
      "autenticación Arize Phoenix",
      "Phoenix trazas LLM",
      "Arize Phoenix Ollama",
      "observabilidad LLM local",
      "licencia Arize Phoenix"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arize Phoenix registra trazas de una aplicación LLM y permite evaluarlas en un servidor tuyo.** **Su documentación dice que la autenticación está desactivada por defecto; actívala antes de que otros alcancen el servidor.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Arize Phoenix funciona en mi propio equipo?",
        "answer": "Sí. La [guía de terminal](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal) lo instala con pip o uvx y sirve la interfaz en localhost, puerto 6006; también hay Docker y Kubernetes.",
        "bullets": [
          "Las trazas llegan por OpenTelemetry.",
          "La autenticación está desactivada hasta que la actives.",
          "La licencia es Elastic License 2.0, no una licencia OSI."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Phoenix",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Phoenix?",
        "anchor": "what-is-phoenix"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y lo que no pudimos verificar",
        "anchor": "limits"
      },
      {
        "label": "Competidores y alternativas",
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Arize Phoenix es una herramienta autoalojada que registra lo que hace una aplicación LLM y ayuda a evaluar los resultados."
          },
          {
            "type": "plain-terms",
            "text": "Es un cuaderno de bitácora de tu app de IA: cada llamada y paso queda anotado para ver dónde falló una respuesta."
          }
        ],
        "items": [
          "Login: desactivado por defecto; se activa con PHOENIX_ENABLE_AUTH=True.",
          "Analítica: la interfaz web recoge datos básicos por defecto; se puede apagar.",
          "Funciones: trazas, evaluaciones, conjuntos de datos, experimentos y playground de prompts.",
          "Versión: 23.3.0 del 23 de diciembre de 2026, también la última actualización contada aquí.",
          "Licencia: Elastic License 2.0; Python de 3.11 a 3.15."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en las fuentes que se citan abajo, consultadas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Phoenix."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Phoenix",
        "content": "**Cambia dos valores por defecto y lee la licencia antes de ponerlo en una máquina compartida.**",
        "items": [
          "Lo que el inicio rápido no muestra: La [página de autenticación](https://arize.com/docs/phoenix/self-hosting/features/authentication) indica que el login viene desactivado.",
          "Límite conocido: La [página de privacidad](https://arize.com/docs/phoenix/self-hosting/security/privacy) dice que la interfaz recoge analítica básica por defecto y carga scripts de terceros en el navegador.",
          "Ten cuidado: Define PHOENIX_ENABLE_AUTH=True y, si no quieres analítica, PHOENIX_TELEMETRY_ENABLED=false.",
          "Alternativas: [Langfuse](/es/power-local-llm/langfuse-review), [Opik](/es/power-local-llm/opik-review) o [MLflow](/es/power-local-llm/mlflow-review).",
          "Lo que aporta esta página: Valores por defecto, modo sin conexión y licencia en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Phoenix."
      },
      "overview": {
        "id": "what-is-phoenix",
        "title": "¿Qué es Phoenix?",
        "content": [
          "**Phoenix muestra qué pasó dentro de una petición a una aplicación LLM.** Recibe trazas por OpenTelemetry con las convenciones OpenInference y muestra llamadas, sesiones y coste.",
          "Sobre ellas ofrece evaluaciones con LLM o código, anotación humana, conjuntos de datos y experimentos, versiones de prompts y un playground, además de un servidor MCP integrado y la herramienta px."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Phoenix se puede autoalojar gratis; Arize vende aparte el producto gestionado Arize AX.**"
        ],
        "columns": [
          "Elemento",
          "Detalle"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalle": "`pip install arize-phoenix` y `phoenix serve`, o `uvx arize-phoenix serve`"
          },
          {
            "Elemento": "Sitio web",
            "Detalle": "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            "Elemento": "Código fuente",
            "Detalle": "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix), Elastic License 2.0"
          },
          {
            "Elemento": "Versión",
            "Detalle": "[23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0), 23 de diciembre de 2026"
          },
          {
            "Elemento": "Última actualización",
            "Detalle": "23 de diciembre de 2026 (lanzamiento)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalle": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        "note": "La [página de licencia](https://arize.com/docs/phoenix/self-hosting/license) explica Elastic License 2.0: no puedes ofrecer Phoenix a terceros como servicio alojado o gestionado."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "items": [
          "**Trazas.** OpenTelemetry y OpenInference, con integración para Ollama.",
          "**Evaluación.** Evaluadores LLM y de código, anotación humana, datos y experimentos.",
          "**Prompts.** Playground y control de versiones.",
          "**Asistente.** El [agente PXI](https://arize.com/docs/phoenix/pxi) opcional necesita credenciales de un proveedor de modelos y pide permiso antes de actuar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el autor, un Phoenix autoalojado no envía tus trazas a Arize.** La interfaz web sí recoge analítica básica por defecto.",
          "La [página de privacidad](https://arize.com/docs/phoenix/self-hosting/security/privacy) dice que PHOENIX_ALLOW_EXTERNAL_RESOURCES=false está pensado para entornos aislados: desactiva telemetría, fuentes externas, acceso web del asistente, comprobación de versiones y la descarga diaria de precios. Los prompts del playground o del asistente van al proveedor que configures."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que depuran agentes o sistemas RAG** y necesitan ver cada paso.",
          "**Equipos que comparan cambios** de prompts o modelos con datos y experimentos.",
          "**Usuarios de modelos locales** que quieren las trazas en su servidor."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**Abierto por defecto.** Sin autenticación, quien llegue al puerto puede usar la interfaz.",
          "**Código disponible.** Elastic License 2.0 limita ofrecerlo como servicio, aunque la documentación lo llame código abierto.",
          "**Los modelos son tuyos.** Phoenix registra y puntúa; no incluye un modelo de lenguaje.",
          "**Sin pruebas.** PromptQuorum no desplegó Phoenix; no valoramos rendimiento ni uso."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Langfuse](/es/power-local-llm/langfuse-review)",
            "Plataformas": "Docker / Kubernetes",
            "Licencia": "MIT + commercial ee/",
            "Diferencia principal": "Trazas, prompts y evaluación en servidor propio con Docker o Kubernetes"
          },
          {
            "App": "[Opik](/es/power-local-llm/opik-review)",
            "Plataformas": "macOS / Windows / Linux / Docker",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Trazas y evaluación; la versión autoalojada no gestiona usuarios"
          },
          {
            "App": "[MLflow](/es/power-local-llm/mlflow-review)",
            "Plataformas": "macOS / Windows / Linux / Docker",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Seguimiento de experimentos y trazas LLM; sin login salvo que lo actives"
          }
        ],
        "note": "Las herramientas coinciden en parte; ninguna se probó frente a Phoenix."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Arize Phoenix es gratis?",
            "a": "El autoalojamiento es gratuito bajo Elastic License 2.0. Las llamadas a proveedores de modelos las cobra el proveedor."
          },
          {
            "q": "¿Phoenix envía datos a Arize?",
            "a": "La [página de privacidad](https://arize.com/docs/phoenix/self-hosting/security/privacy) dice que las trazas autoalojadas no van a Arize, pero la interfaz recoge analítica básica si no la desactivas."
          },
          {
            "q": "¿Phoenix es código abierto?",
            "a": "La documentación lo llama así, pero Elastic License 2.0 no está aprobada por la OSI y limita ofrecerlo como servicio alojado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Phoenix encaja con quien quiere trazas y evaluación en su servidor y usa o planea usar OpenTelemetry. Activa la autenticación, decide sobre la analítica y revisa la licencia antes de que un equipo o un cliente dependa de él."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Documentación de Phoenix](https://arize.com/docs/phoenix)",
          "[Autoalojamiento](https://arize.com/docs/phoenix/self-hosting)",
          "[Autenticación](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[Privacidad](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[Despliegue en terminal](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[Licencia](https://arize.com/docs/phoenix/self-hosting/license)",
          "[Asistente PXI](https://arize.com/docs/phoenix/pxi)",
          "[Repositorio y README](https://github.com/Arize-ai/phoenix)",
          "[Versión 23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Langfuse análisis](/es/power-local-llm/langfuse-review) — trazas y evaluación autoalojadas",
          "[Opik análisis](/es/power-local-llm/opik-review) — trazas y evaluaciones de LLM",
          "[MLflow análisis](/es/power-local-llm/mlflow-review) — experimentos con trazas",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Arize Phoenix : connexion désactivée, selon sa doc",
    "seoTitle": "Arize Phoenix : connexion désactivée, selon sa doc",
    "intro": "[Arize Phoenix](https://arize.com/docs/phoenix) est un outil auto-hébergeable de traçage et d’évaluation d’applications LLM, publié par Arize AI sous Elastic License 2.0. Cette analyse repose sur la documentation officielle, le dépôt et les notes de version.",
    "metaDescription": "Arize Phoenix, notre avis : traçage LLM sur votre serveur. Selon sa doc, pas de login et analytique active. Comment les changer, et la licence.",
    "twitterDescription": "Phoenix trace et évalue vos applications LLM. Connexion désactivée et analytique active par défaut : comment changer.",
    "audience": "Développeurs d’applications ou d’agents LLM qui veulent voir et noter ce qui s’y passe.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arize Phoenix avis",
    "targetKeywords": [
      "Arize Phoenix avis",
      "Arize Phoenix auto-hébergé",
      "authentification Arize Phoenix",
      "Phoenix traçage LLM",
      "Arize Phoenix Ollama",
      "observabilité LLM locale",
      "licence Arize Phoenix"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arize Phoenix enregistre les traces d’une application LLM et permet de les évaluer sur un serveur que vous gérez.** **Sa documentation indique que l’authentification est désactivée par défaut ; activez-la avant que d’autres accèdent au serveur.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Arize Phoenix tourne-t-il sur ma machine ?",
        "answer": "Oui. Le [guide terminal](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal) l’installe avec pip ou uvx et sert l’interface sur localhost, port 6006 ; Docker et Kubernetes sont aussi documentés.",
        "bullets": [
          "Les traces arrivent via OpenTelemetry.",
          "L’authentification reste désactivée tant que vous ne l’activez pas.",
          "La licence est Elastic License 2.0, pas une licence OSI."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Phoenix",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Phoenix ?",
        "anchor": "what-is-phoenix"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points non vérifiés",
        "anchor": "limits"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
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
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Arize Phoenix est un outil auto-hébergé qui enregistre ce que fait une application LLM et aide à évaluer les résultats."
          },
          {
            "type": "plain-terms",
            "text": "C’est un journal de bord de votre application d’IA : chaque appel et chaque étape sont notés pour retrouver l’origine d’une mauvaise réponse."
          }
        ],
        "items": [
          "Connexion : désactivée par défaut ; à activer avec PHOENIX_ENABLE_AUTH=True.",
          "Analytique : l’interface collecte des données de base par défaut ; désactivable.",
          "Fonctions : traçage, évaluations, jeux de données, expériences, playground de prompts.",
          "Version : 23.3.0 du 23 décembre 2026, aussi la dernière mise à jour retenue ici.",
          "Licence : Elastic License 2.0 ; Python 3.11 à 3.15."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette analyse repose sur les sources citées plus bas, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Phoenix."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Phoenix",
        "content": "**Modifiez deux réglages et lisez la licence avant de l’installer sur une machine partagée.**",
        "items": [
          "Ce que le démarrage rapide ne montre pas : La [page authentification](https://arize.com/docs/phoenix/self-hosting/features/authentication) indique que la connexion est désactivée par défaut.",
          "Limite connue : La [page confidentialité](https://arize.com/docs/phoenix/self-hosting/security/privacy) dit que l’interface collecte par défaut une analytique de base et charge des scripts tiers dans le navigateur.",
          "Prudence : Définissez PHOENIX_ENABLE_AUTH=True et, sans analytique, PHOENIX_TELEMETRY_ENABLED=false.",
          "Alternatives : [Langfuse](/fr/power-local-llm/langfuse-review), [Opik](/fr/power-local-llm/opik-review) ou [MLflow](/fr/power-local-llm/mlflow-review).",
          "Ce que cette page ajoute : Réglages par défaut, mode hors ligne et licence au même endroit."
        ],
        "note": "Lu le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Phoenix."
      },
      "overview": {
        "id": "what-is-phoenix",
        "title": "Qu’est-ce que Phoenix ?",
        "content": [
          "**Phoenix montre ce qui s’est passé à l’intérieur d’une requête à une application LLM.** Il reçoit des traces via OpenTelemetry avec les conventions OpenInference et affiche appels, sessions et coûts.",
          "Il ajoute des évaluations par LLM ou par code, l’annotation humaine, des jeux de données et expériences, le versionnage des prompts et un playground, ainsi qu’un serveur MCP intégré et l’outil px."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Phoenix s’auto-héberge gratuitement ; Arize vend à part le produit géré Arize AX.**"
        ],
        "columns": [
          "Élément",
          "Détail"
        ],
        "rows": [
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
            "Détail": "[23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0), 23 décembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détail": "23 décembre 2026 (version publiée)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détail": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        "note": "La [page licence](https://arize.com/docs/phoenix/self-hosting/license) explique l’Elastic License 2.0 : vous ne pouvez pas proposer Phoenix à des tiers comme service hébergé ou géré."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "items": [
          "**Traçage.** OpenTelemetry et OpenInference, avec une intégration Ollama.",
          "**Évaluation.** Évaluateurs LLM et code, annotation humaine, jeux de données et expériences.",
          "**Prompts.** Playground et versions.",
          "**Assistant.** L’[agent PXI](https://arize.com/docs/phoenix/pxi) optionnel demande des identifiants de fournisseur de modèles et votre accord avant d’agir."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon l’éditeur, un Phoenix auto-hébergé n’envoie pas vos traces à Arize.** L’interface web collecte toutefois une analytique de base par défaut.",
          "La [page confidentialité](https://arize.com/docs/phoenix/self-hosting/security/privacy) présente PHOENIX_ALLOW_EXTERNAL_RESOURCES=false comme le réglage pour les environnements isolés : télémétrie, polices externes, accès web de l’assistant, vérification de version et téléchargement quotidien des tarifs sont coupés. Les prompts du playground ou de l’assistant vont au fournisseur que vous configurez."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Développeurs qui déboguent des agents ou du RAG** et veulent voir chaque étape.",
          "**Équipes qui comparent des changements** de prompts ou de modèles avec jeux de données et expériences.",
          "**Utilisateurs de modèles locaux** qui veulent garder les traces sur leur serveur."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Ouvert par défaut.** Sans authentification, toute personne qui atteint le port peut utiliser l’interface.",
          "**Code consultable.** L’Elastic License 2.0 limite l’offre en service, même si la documentation parle d’open source.",
          "**Les modèles sont à vous.** Phoenix enregistre et note ; aucun modèle de langage n’est inclus.",
          "**Aucun essai.** PromptQuorum n’a pas déployé Phoenix ; performances et ergonomie ne sont pas évaluées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Langfuse](/fr/power-local-llm/langfuse-review)",
            "Plateformes": "Docker / Kubernetes",
            "Licence": "MIT + commercial ee/",
            "Différence principale": "Traçage, prompts et évaluation sur votre serveur avec Docker ou Kubernetes"
          },
          {
            "Application": "[Opik](/fr/power-local-llm/opik-review)",
            "Plateformes": "macOS / Windows / Linux / Docker",
            "Licence": "Apache-2.0",
            "Différence principale": "Traçage et évaluation ; la version auto-hébergée n’a pas de gestion des utilisateurs"
          },
          {
            "Application": "[MLflow](/fr/power-local-llm/mlflow-review)",
            "Plateformes": "macOS / Windows / Linux / Docker",
            "Licence": "Apache-2.0",
            "Différence principale": "Suivi d’expériences et traçage LLM ; pas de connexion sans activation"
          }
        ],
        "note": "Ces outils se recoupent en partie ; aucun n’a été testé face à Phoenix."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Arize Phoenix est-il gratuit ?",
            "a": "L’auto-hébergement est gratuit sous Elastic License 2.0. Les appels aux fournisseurs de modèles sont facturés par eux."
          },
          {
            "q": "Phoenix envoie-t-il des données à Arize ?",
            "a": "La [page confidentialité](https://arize.com/docs/phoenix/self-hosting/security/privacy) indique que les traces auto-hébergées ne sont pas envoyées, mais l’interface collecte une analytique de base tant que vous ne la coupez pas."
          },
          {
            "q": "Phoenix est-il open source ?",
            "a": "La documentation l’appelle ainsi, mais l’Elastic License 2.0 n’est pas approuvée par l’OSI et limite l’offre en service hébergé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Phoenix convient à qui veut tracer et évaluer sur son propre serveur et utilise ou prévoit OpenTelemetry. Activez l’authentification, tranchez la question de l’analytique et vérifiez la licence avant qu’une équipe ou un client en dépende."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Documentation de Phoenix](https://arize.com/docs/phoenix)",
          "[Auto-hébergement](https://arize.com/docs/phoenix/self-hosting)",
          "[Authentification](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[Confidentialité](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[Déploiement en terminal](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[Licence](https://arize.com/docs/phoenix/self-hosting/license)",
          "[Assistant PXI](https://arize.com/docs/phoenix/pxi)",
          "[Dépôt et README](https://github.com/Arize-ai/phoenix)",
          "[Version 23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Langfuse avis](/fr/power-local-llm/langfuse-review) — traçage et évaluation auto-hébergés",
          "[Opik avis](/fr/power-local-llm/opik-review) — traçage et évals de LLM",
          "[MLflow avis](/fr/power-local-llm/mlflow-review) — suivi d’expériences avec traces",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Arize Phoenix：公式はログインが既定で無効",
    "seoTitle": "Arize Phoenix：公式はログインが既定で無効",
    "intro": "[Arize Phoenix](https://arize.com/docs/phoenix)は、LLMアプリのトレースと評価を自分でホストできるツールで、Arize AIがElastic License 2.0で公開しています。公式ドキュメント、リポジトリ、リリースノートに基づきます。",
    "metaDescription": "Arize Phoenixレビュー：自社サーバーで使うLLMのトレースと評価。公式はログイン無効・UI解析有効が既定と説明。変更方法とライセンスも解説。",
    "twitterDescription": "PhoenixはLLMアプリのトレースと評価を自分のサーバーで行います。ログインは無効、UI解析は有効が既定です。",
    "audience": "LLMアプリやエージェントの内部の動きを確認して採点したい開発者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arize Phoenix レビュー",
    "targetKeywords": [
      "Arize Phoenix レビュー",
      "Arize Phoenix 自己ホスト",
      "Arize Phoenix 認証",
      "Phoenix LLM トレース",
      "Arize Phoenix Ollama",
      "LLM 可観測性 ローカル",
      "Arize Phoenix ライセンス"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arize PhoenixはLLMアプリのトレースを記録し、自分で運用するサーバー上で評価できるツールです。** **公式ドキュメントは認証が既定で無効と説明しています。他の人が接続できる前に有効にしてください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Arize Phoenixは自分のPCで動きますか？",
        "answer": "はい。[ターミナル導入ガイド](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)はpipかuvxで入れ、localhostのポート6006で画面を提供します。DockerとKubernetesも記載されています。",
        "bullets": [
          "トレースはOpenTelemetryで受け取ります。",
          "認証は有効にするまで無効です。",
          "ライセンスはElastic License 2.0で、OSI認定ではありません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Phoenixをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Phoenixとは？",
        "anchor": "what-is-phoenix"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制限と未確認の点",
        "anchor": "limits"
      },
      {
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Arize PhoenixはLLMアプリの動きを記録し、結果の評価を助ける自己ホスト型ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "AIアプリの業務日誌のようなもので、各呼び出しと手順が残り、回答がおかしくなった箇所を探せます。"
          }
        ],
        "items": [
          "ログイン：既定で無効。PHOENIX_ENABLE_AUTH=Trueで有効化します。",
          "解析：Web画面は既定で基本的な解析情報を収集します。停止できます。",
          "機能：トレース、評価、データセット、実験、プロンプトのプレイグラウンド。",
          "バージョン：2026年12月23日の23.3.0。本記事が数えた最終更新でもあります。",
          "ライセンス：Elastic License 2.0、Python 3.11から3.15。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は2026年12月25日に読んだ下記の情報源に基づきます。PromptQuorumはPhoenixをインストールも検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Phoenixをインストールする前に",
        "content": "**共有マシンに置く前に、2つの既定値を変えてライセンスを読んでください。**",
        "items": [
          "クイックスタートでは分からない点：[認証のページ](https://arize.com/docs/phoenix/self-hosting/features/authentication)は、ログインが既定で無効と述べています。",
          "既知の制限：[プライバシーのページ](https://arize.com/docs/phoenix/self-hosting/security/privacy)は、Web画面が既定で基本的な解析を収集し、ブラウザーで第三者のスクリプトを読み込むと述べています。",
          "注意点：PHOENIX_ENABLE_AUTH=Trueを設定し、解析が不要ならPHOENIX_TELEMETRY_ENABLED=falseも設定してください。",
          "代替ツール：[Langfuse](/ja/power-local-llm/langfuse-review)、[Opik](/ja/power-local-llm/opik-review)、[MLflow](/ja/power-local-llm/mlflow-review)があります。",
          "このページで補う点：既定値、オフライン設定、ライセンス条件をまとめました。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはPhoenixをインストールも検証もしていません。"
      },
      "overview": {
        "id": "what-is-phoenix",
        "title": "Phoenixとは？",
        "content": [
          "**PhoenixはLLMアプリへのリクエストの中で何が起きたかを示します。** OpenInference規約に沿ったトレースをOpenTelemetryで受け取り、呼び出し、セッション、コストを表示します。",
          "その上で、LLMやコードによる評価、人手の注釈、データセットと実験、プロンプトの版管理、プレイグラウンドを提供します。MCPサーバーとpxコマンドも内蔵しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Phoenixは無料で自己ホストできます。Arizeは別に管理型製品のArize AXを販売しています。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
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
            "内容": "[23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)、2026年12月23日"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月23日（リリース）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        "note": "[ライセンスのページ](https://arize.com/docs/phoenix/self-hosting/license)によると、Elastic License 2.0では第三者にホスト型や管理型サービスとして提供できません。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "items": [
          "**トレース。** OpenTelemetryとOpenInference。Ollama連携があります。",
          "**評価。** LLM評価器とコード評価器、人手の注釈、データセットと実験。",
          "**プロンプト。** プレイグラウンドと版管理。",
          "**アシスタント。** 任意の[PXIエージェント](https://arize.com/docs/phoenix/pxi)はモデル提供元の認証情報が必要で、実行前に承認を求めます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**作者によると、自己ホストのPhoenixはトレースをArizeに送りません。** ただしWeb画面は既定で基本的な解析を収集します。",
          "[プライバシーのページ](https://arize.com/docs/phoenix/self-hosting/security/privacy)はPHOENIX_ALLOW_EXTERNAL_RESOURCES=falseを外部接続のない環境向けとしており、テレメトリ、外部フォント、アシスタントのWeb接続、更新確認、モデル価格の日次取得を止めます。プレイグラウンドやアシスタントの入力は設定した提供元に送られます。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**エージェントや検索拡張をデバッグする開発者**で、各手順を見たい方。",
          "**プロンプトやモデルの変更を**データセットと実験で比べるチーム。",
          "**ローカルモデルの利用者**で、トレースを自分のサーバーに置きたい方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制限と未確認の点",
        "items": [
          "**既定では開放状態です。** 認証がなければ、ポートに届く人は誰でも使えます。",
          "**ソース公開型。** 文書はオープンソースと呼びますが、Elastic License 2.0はサービス提供を制限します。",
          "**モデルは別途必要です。** 記録と評価のためのツールで、言語モデルは含みません。",
          "**未検証。** PromptQuorumは導入しておらず、性能と使い勝手は評価していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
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
        "note": "重なる範囲は一部です。Phoenixとの比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Arize Phoenixは無料ですか？",
            "a": "Elastic License 2.0の下で自己ホストは無料です。モデル提供元の呼び出し料金は別です。"
          },
          {
            "q": "Arizeにデータは送られますか？",
            "a": "[プライバシーのページ](https://arize.com/docs/phoenix/self-hosting/security/privacy)は、自己ホストのトレースは送らないとし、Web画面は停止しない限り基本的な解析を収集するとしています。"
          },
          {
            "q": "オープンソースですか？",
            "a": "文書はそう呼びますが、Elastic License 2.0はOSI認定ではなく、ホスト型サービスとしての提供を制限します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Phoenixは、自分のサーバーでトレースと評価を行い、OpenTelemetryを使う予定の開発者に向きます。チームや顧客が頼る前に、認証を有効にし、解析の扱いを決め、ライセンスを確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Phoenixドキュメント](https://arize.com/docs/phoenix)",
          "[自己ホスト](https://arize.com/docs/phoenix/self-hosting)",
          "[認証](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[プライバシー](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[ターミナル導入](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[ライセンス](https://arize.com/docs/phoenix/self-hosting/license)",
          "[PXIアシスタント](https://arize.com/docs/phoenix/pxi)",
          "[リポジトリとREADME](https://github.com/Arize-ai/phoenix)",
          "[リリース23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Langfuse レビュー](/ja/power-local-llm/langfuse-review) — 自己ホストのトレースと評価",
          "[Opik レビュー](/ja/power-local-llm/opik-review) — LLMのトレースと評価",
          "[MLflow レビュー](/ja/power-local-llm/mlflow-review) — トレース付き実験管理",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Arize Phoenix: login desligado por padrão, diz a doc",
    "seoTitle": "Arize Phoenix: login desligado por padrão, diz a doc",
    "intro": "O [Arize Phoenix](https://arize.com/docs/phoenix) é uma ferramenta auto-hospedável para rastrear e avaliar aplicações LLM, publicada pela Arize AI sob a Elastic License 2.0. A análise se baseia na documentação oficial, no repositório e nas notas de versão.",
    "metaDescription": "Arize Phoenix, análise: rastreamento de LLM no seu servidor. Pela documentação, sem login e com analytics ligado. Como mudar os dois e o que diz a licença.",
    "twitterDescription": "O Phoenix rastreia e avalia apps LLM no seu servidor. Login desligado e analytics ligado: veja como mudar.",
    "audience": "Desenvolvedores de aplicações ou agentes LLM que querem ver e pontuar o que acontece por dentro.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arize Phoenix análise",
    "targetKeywords": [
      "Arize Phoenix análise",
      "Arize Phoenix auto-hospedado",
      "autenticação Arize Phoenix",
      "Phoenix tracing LLM",
      "Arize Phoenix Ollama",
      "observabilidade LLM local",
      "licença Arize Phoenix"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Arize Phoenix registra traces de uma aplicação LLM e permite avaliá-los em um servidor seu.** **A documentação diz que a autenticação vem desativada; ative-a antes que outras pessoas alcancem o servidor.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Arize Phoenix roda no meu computador?",
        "answer": "Sim. O [guia de terminal](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal) instala com pip ou uvx e serve a interface em localhost, porta 6006; Docker e Kubernetes também são documentados.",
        "bullets": [
          "Os traces chegam por OpenTelemetry.",
          "A autenticação fica desligada até você ativar.",
          "A licença é a Elastic License 2.0, que não é OSI."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Phoenix",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Phoenix?",
        "anchor": "what-is-phoenix"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e o que não verificamos",
        "anchor": "limits"
      },
      {
        "label": "Concorrentes e alternativas",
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
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Arize Phoenix é uma ferramenta auto-hospedada que registra o que uma aplicação LLM faz e ajuda a avaliar os resultados."
          },
          {
            "type": "plain-terms",
            "text": "É um diário de bordo do seu app de IA: cada chamada e etapa fica anotada para achar onde a resposta deu errado."
          }
        ],
        "items": [
          "Login: desativado por padrão; ative com PHOENIX_ENABLE_AUTH=True.",
          "Analytics: a interface web coleta dados básicos por padrão; dá para desligar.",
          "Funções: tracing, avaliações, conjuntos de dados, experimentos e playground de prompts.",
          "Versão: 23.3.0 de 23 de dezembro de 2026, também a última atualização considerada aqui.",
          "Licença: Elastic License 2.0; Python 3.11 a 3.15."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o Phoenix."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Phoenix",
        "content": "**Mude dois padrões e leia a licença antes de colocá-lo em uma máquina compartilhada.**",
        "items": [
          "O que o início rápido não mostra: A [página de autenticação](https://arize.com/docs/phoenix/self-hosting/features/authentication) diz que o login vem desativado.",
          "Limite conhecido: A [página de privacidade](https://arize.com/docs/phoenix/self-hosting/security/privacy) diz que a interface coleta analytics básico por padrão e carrega scripts de terceiros no navegador.",
          "Tenha cuidado: Defina PHOENIX_ENABLE_AUTH=True e, sem analytics, PHOENIX_TELEMETRY_ENABLED=false.",
          "Alternativas: [Langfuse](/pt/power-local-llm/langfuse-review), [Opik](/pt/power-local-llm/opik-review) ou [MLflow](/pt/power-local-llm/mlflow-review).",
          "O que esta página acrescenta: Padrões, modo offline e licença em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o Phoenix."
      },
      "overview": {
        "id": "what-is-phoenix",
        "title": "O que é o Phoenix?",
        "content": [
          "**O Phoenix mostra o que aconteceu dentro de uma requisição a uma aplicação LLM.** Recebe traces via OpenTelemetry com as convenções OpenInference e exibe chamadas, sessões e custo.",
          "Sobre eles há avaliações com LLM ou código, anotação humana, conjuntos de dados e experimentos, versionamento de prompts e um playground, além de um servidor MCP embutido e a ferramenta px."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Phoenix pode ser auto-hospedado de graça; a Arize vende à parte o produto gerenciado Arize AX.**"
        ],
        "columns": [
          "Item",
          "Detalhe"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhe": "`pip install arize-phoenix` e depois `phoenix serve`, ou `uvx arize-phoenix serve`"
          },
          {
            "Item": "Site",
            "Detalhe": "[arize.com/docs/phoenix](https://arize.com/docs/phoenix)"
          },
          {
            "Item": "Código-fonte",
            "Detalhe": "[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix), Elastic License 2.0"
          },
          {
            "Item": "Versão",
            "Detalhe": "[23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0), 23 de dezembro de 2026"
          },
          {
            "Item": "Última atualização",
            "Detalhe": "23 de dezembro de 2026 (release)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhe": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        "note": "A [página de licença](https://arize.com/docs/phoenix/self-hosting/license) explica a Elastic License 2.0: não é permitido oferecer o Phoenix a terceiros como serviço hospedado ou gerenciado."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "items": [
          "**Tracing.** OpenTelemetry e OpenInference, com integração para Ollama.",
          "**Avaliação.** Avaliadores LLM e de código, anotação humana, dados e experimentos.",
          "**Prompts.** Playground e versões.",
          "**Assistente.** O [agente PXI](https://arize.com/docs/phoenix/pxi) opcional exige credenciais de um provedor de modelos e pede aprovação antes de agir."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o fornecedor, um Phoenix auto-hospedado não envia seus traces à Arize.** A interface web, porém, coleta analytics básico por padrão.",
          "A [página de privacidade](https://arize.com/docs/phoenix/self-hosting/security/privacy) diz que PHOENIX_ALLOW_EXTERNAL_RESOURCES=false é para ambientes isolados: desliga telemetria, fontes externas, acesso web do assistente, checagem de versão e o download diário de preços. Prompts do playground ou do assistente vão ao provedor que você configurar."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Desenvolvedores que depuram agentes ou RAG** e precisam ver cada etapa.",
          "**Equipes que comparam mudanças** de prompts ou modelos com dados e experimentos.",
          "**Usuários de modelos locais** que querem manter os traces no próprio servidor."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não verificamos",
        "items": [
          "**Aberto por padrão.** Sem autenticação, quem alcançar a porta usa a interface.",
          "**Código disponível.** A Elastic License 2.0 limita oferecê-lo como serviço, embora a documentação o chame de código aberto.",
          "**Os modelos são seus.** O Phoenix registra e pontua; não inclui um modelo de linguagem.",
          "**Sem testes.** O PromptQuorum não implantou o Phoenix; desempenho e uso não foram avaliados."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Langfuse](/pt/power-local-llm/langfuse-review)",
            "Plataformas": "Docker / Kubernetes",
            "Licença": "MIT + commercial ee/",
            "Principal diferença": "Tracing, prompts e avaliação em servidor próprio com Docker ou Kubernetes"
          },
          {
            "App": "[Opik](/pt/power-local-llm/opik-review)",
            "Plataformas": "macOS / Windows / Linux / Docker",
            "Licença": "Apache-2.0",
            "Principal diferença": "Tracing e avaliação; a versão auto-hospedada não tem gestão de usuários"
          },
          {
            "App": "[MLflow](/pt/power-local-llm/mlflow-review)",
            "Plataformas": "macOS / Windows / Linux / Docker",
            "Licença": "Apache-2.0",
            "Principal diferença": "Registro de experimentos e tracing de LLM; sem login se não for ativado"
          }
        ],
        "note": "As ferramentas se sobrepõem em parte; nenhuma foi testada contra o Phoenix."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Arize Phoenix é gratuito?",
            "a": "A auto-hospedagem é gratuita sob a Elastic License 2.0. Chamadas a provedores de modelos são cobradas por eles."
          },
          {
            "q": "O Phoenix envia dados à Arize?",
            "a": "A [página de privacidade](https://arize.com/docs/phoenix/self-hosting/security/privacy) diz que traces auto-hospedados não vão para a Arize, mas a interface coleta analytics básico se você não desligar."
          },
          {
            "q": "O Phoenix é código aberto?",
            "a": "A documentação o chama assim, mas a Elastic License 2.0 não é aprovada pela OSI e limita oferecê-lo como serviço hospedado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Phoenix serve a quem quer tracing e avaliação no próprio servidor e usa ou pretende usar OpenTelemetry. Ative a autenticação, decida sobre o analytics e confira a licença antes que uma equipe ou um cliente dependa dele."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Documentação do Phoenix](https://arize.com/docs/phoenix)",
          "[Auto-hospedagem](https://arize.com/docs/phoenix/self-hosting)",
          "[Autenticação](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[Privacidade](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[Implantação via terminal](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[Licença](https://arize.com/docs/phoenix/self-hosting/license)",
          "[Assistente PXI](https://arize.com/docs/phoenix/pxi)",
          "[Repositório e README](https://github.com/Arize-ai/phoenix)",
          "[Versão 23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Langfuse análise](/pt/power-local-llm/langfuse-review) — tracing e avaliação auto-hospedados",
          "[Opik análise](/pt/power-local-llm/opik-review) — tracing e evals de LLM",
          "[MLflow análise](/pt/power-local-llm/mlflow-review) — experimentos com traces",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "توثيق Arize Phoenix: تسجيل الدخول معطّل افتراضياً",
    "seoTitle": "توثيق Arize Phoenix: تسجيل الدخول معطّل افتراضياً",
    "intro": "[Arize Phoenix](https://arize.com/docs/phoenix) أداة يمكن استضافتها ذاتياً لتتبّع تطبيقات LLM وتقييمها، تنشرها Arize AI برخصة Elastic License 2.0. تستند المراجعة إلى التوثيق الرسمي والمستودع وملاحظات الإصدار.",
    "metaDescription": "مراجعة Arize Phoenix: تتبّع LLM على خادمك. يقول توثيقها إن الدخول معطّل والتحليلات مفعّلة افتراضياً. كيف تغيّرهما، مع الرخصة.",
    "twitterDescription": "تتتبّع Phoenix تطبيقات LLM وتقيّمها على خادمك. الدخول معطّل والتحليلات مفعّلة افتراضياً.",
    "audience": "مطورو تطبيقات أو وكلاء LLM الذين يريدون رؤية ما يجري داخلها وتقييمه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Arize Phoenix",
    "targetKeywords": [
      "مراجعة Arize Phoenix",
      "استضافة Arize Phoenix ذاتياً",
      "مصادقة Arize Phoenix",
      "تتبّع LLM بأداة Phoenix",
      "Arize Phoenix Ollama",
      "مراقبة LLM محلياً",
      "رخصة Arize Phoenix"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**تسجّل Arize Phoenix آثار تطبيق LLM وتتيح تقييمها على خادم تديره.** **يقول توثيقها إن المصادقة معطّلة افتراضياً، ففعّلها قبل أن يصل آخرون إلى الخادم.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تعمل Arize Phoenix على جهازي؟",
        "answer": "نعم. يثبّتها [دليل الطرفية](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal) بـ pip أو uvx ويقدّم الواجهة على localhost بالمنفذ 6006، كما يوثّق Docker وKubernetes.",
        "bullets": [
          "تصل الآثار عبر OpenTelemetry.",
          "المصادقة معطّلة حتى تفعّلها.",
          "الرخصة Elastic License 2.0 وليست معتمدة من OSI."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Phoenix",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Phoenix؟",
        "anchor": "what-is-phoenix"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود وما لم نتحقق منه",
        "anchor": "limits"
      },
      {
        "label": "المنافسون والبدائل",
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Arize Phoenix أداة ذاتية الاستضافة تسجّل ما يفعله تطبيق LLM وتساعد على تقييم النتائج."
          },
          {
            "type": "plain-terms",
            "text": "هي سجل يوميات لتطبيق الذكاء الاصطناعي: يُدوَّن كل استدعاء وخطوة لتجد أين فسد الجواب."
          }
        ],
        "items": [
          "الدخول: معطّل افتراضياً ويُفعّل بـ PHOENIX_ENABLE_AUTH=True.",
          "التحليلات: تجمع واجهة الويب بيانات أساسية افتراضياً ويمكن إيقافها.",
          "الوظائف: التتبّع والتقييم ومجموعات البيانات والتجارب وساحة تجربة الأوامر.",
          "الإصدار: 23.3.0 بتاريخ 23 ديسمبر 2026، وهو أيضاً آخر تحديث محتسب هنا.",
          "الرخصة: Elastic License 2.0 وPython من 3.11 إلى 3.15."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المذكورة أدناه التي قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة Phoenix ولم يختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Phoenix",
        "content": "**غيّر إعدادين افتراضيين واقرأ الرخصة قبل وضعها على جهاز مشترك.**",
        "items": [
          "ما لا يظهره البدء السريع: تقول [صفحة المصادقة](https://arize.com/docs/phoenix/self-hosting/features/authentication) إن تسجيل الدخول معطّل افتراضياً.",
          "حد معروف: تقول [صفحة الخصوصية](https://arize.com/docs/phoenix/self-hosting/security/privacy) إن الواجهة تجمع تحليلات أساسية افتراضياً وتحمّل نصوصاً برمجية لأطراف ثالثة في المتصفح.",
          "انتبه: اضبط PHOENIX_ENABLE_AUTH=True، وPHOENIX_TELEMETRY_ENABLED=false إن لم ترد التحليلات.",
          "البدائل: [Langfuse](/ar/power-local-llm/langfuse-review) أو [Opik](/ar/power-local-llm/opik-review) أو [MLflow](/ar/power-local-llm/mlflow-review).",
          "ما تضيفه هذه الصفحة: الإعدادات الافتراضية ووضع العزل وشروط الرخصة في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة Phoenix ولم يختبرها."
      },
      "overview": {
        "id": "what-is-phoenix",
        "title": "ما هو Phoenix؟",
        "content": [
          "**تُظهر Phoenix ما جرى داخل طلب إلى تطبيق LLM.** تستقبل الآثار عبر OpenTelemetry وفق اصطلاحات OpenInference وتعرض الاستدعاءات والجلسات والكلفة.",
          "وتضيف تقييمات بنماذج أو بشيفرة، وتعليقاً بشرياً، ومجموعات بيانات وتجارب، وإصدارات للأوامر وساحة تجربة، إضافة إلى خادم MCP مدمج وأداة px."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**استضافة Phoenix ذاتياً مجانية، وتبيع Arize منتجاً مُداراً منفصلاً باسم Arize AX.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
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
            "التفاصيل": "[23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)، 23 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "التفاصيل": "23 ديسمبر 2026 (إصدار)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        "note": "تشرح [صفحة الرخصة](https://arize.com/docs/phoenix/self-hosting/license) Elastic License 2.0: لا يجوز تقديم Phoenix لأطراف أخرى خدمةً مستضافة أو مُدارة."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات أكدتها المصادر",
        "items": [
          "**التتبّع.** OpenTelemetry وOpenInference مع تكامل لـ Ollama.",
          "**التقييم.** مقيّمات بنماذج وبشيفرة، وتعليق بشري، وبيانات وتجارب.",
          "**الأوامر.** ساحة تجربة وإدارة إصدارات.",
          "**المساعد.** يحتاج [وكيل PXI](https://arize.com/docs/phoenix/pxi) الاختياري إلى بيانات اعتماد مزوّد نماذج ويطلب موافقتك قبل التنفيذ."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب الشركة، لا ترسل Phoenix المستضافة ذاتياً آثارك إلى Arize.** لكن واجهة الويب تجمع تحليلات أساسية افتراضياً.",
          "تذكر [صفحة الخصوصية](https://arize.com/docs/phoenix/self-hosting/security/privacy) أن PHOENIX_ALLOW_EXTERNAL_RESOURCES=false مخصّص للبيئات المعزولة: يعطّل القياس والخطوط الخارجية ووصول المساعد إلى الويب وفحص التحديثات والتنزيل اليومي لأسعار النماذج. وتذهب أوامر ساحة التجربة والمساعد إلى المزوّد الذي تضبطه."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مطورون يصحّحون وكلاء أو أنظمة استرجاع** ويحتاجون رؤية كل خطوة.",
          "**فرق تقارن تغييرات** الأوامر أو النماذج بمجموعات بيانات وتجارب.",
          "**مستخدمو النماذج المحلية** الراغبون في بقاء الآثار على خادمهم."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما لم نتحقق منه",
        "items": [
          "**مفتوحة افتراضياً.** دون مصادقة يستطيع من يصل إلى المنفذ استخدام الواجهة.",
          "**شيفرة متاحة.** تقيّد Elastic License 2.0 تقديمها خدمةً رغم أن التوثيق يسميها مفتوحة المصدر.",
          "**النماذج عليك.** تسجّل Phoenix وتقيّم ولا تتضمن نموذجاً لغوياً.",
          "**لا اختبارات.** لم ينشر PromptQuorum الأداة، فلا تقييم للأداء أو سهولة الاستخدام."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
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
        "note": "تتقاطع هذه الأدوات جزئياً، ولم يُختبر أي منها مقابل Phoenix."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Arize Phoenix مجانية؟",
            "a": "الاستضافة الذاتية مجانية برخصة Elastic License 2.0، ويتقاضى مزوّدو النماذج ثمن استدعاءاتهم."
          },
          {
            "q": "هل ترسل Phoenix بيانات إلى Arize؟",
            "a": "تقول [صفحة الخصوصية](https://arize.com/docs/phoenix/self-hosting/security/privacy) إن آثار الاستضافة الذاتية لا تُرسل، لكن الواجهة تجمع تحليلات أساسية ما لم توقفها."
          },
          {
            "q": "هل Phoenix مفتوحة المصدر؟",
            "a": "يسميها التوثيق كذلك، لكن Elastic License 2.0 غير معتمدة من OSI وتقيّد تقديمها خدمة مستضافة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب Phoenix من يريد التتبّع والتقييم على خادمه ويستخدم OpenTelemetry أو ينوي ذلك. فعّل المصادقة وقرر أمر التحليلات وراجع الرخصة قبل أن يعتمد عليها فريق أو عميل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[توثيق Phoenix](https://arize.com/docs/phoenix)",
          "[الاستضافة الذاتية](https://arize.com/docs/phoenix/self-hosting)",
          "[المصادقة](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[الخصوصية](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[النشر عبر الطرفية](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[الرخصة](https://arize.com/docs/phoenix/self-hosting/license)",
          "[مساعد PXI](https://arize.com/docs/phoenix/pxi)",
          "[المستودع وREADME](https://github.com/Arize-ai/phoenix)",
          "[الإصدار 23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Langfuse مراجعة](/ar/power-local-llm/langfuse-review) — تتبّع وتقييم ذاتي الاستضافة",
          "[Opik مراجعة](/ar/power-local-llm/opik-review) — تتبّع LLM وتقييمه",
          "[MLflow مراجعة](/ar/power-local-llm/mlflow-review) — تتبّع التجارب مع الآثار",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Arize Phoenix 官方文档：登录默认关闭，使用前请开启",
    "seoTitle": "Arize Phoenix 官方文档：登录默认关闭，使用前请开启",
    "intro": "[Arize Phoenix](https://arize.com/docs/phoenix) 是可自行部署的 LLM 应用追踪与评估工具，由 Arize AI 以 Elastic License 2.0 发布。本评测依据官方文档、代码仓库和版本说明。",
    "metaDescription": "Arize Phoenix 评测：在自己的服务器上追踪和评估 LLM。官方称登录默认关闭、界面分析默认开启，本文说明如何修改以及许可证限制。",
    "twitterDescription": "Phoenix 在你的服务器上追踪和评估 LLM 应用，登录默认关闭、界面分析默认开启。",
    "audience": "想看清并评分 LLM 应用或智能体内部过程的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arize Phoenix 评测",
    "targetKeywords": [
      "Arize Phoenix 评测",
      "Arize Phoenix 自托管",
      "Arize Phoenix 身份验证",
      "Phoenix LLM 追踪",
      "Arize Phoenix Ollama",
      "本地大模型可观测性",
      "Arize Phoenix 许可证"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arize Phoenix 记录 LLM 应用的追踪数据，并让你在自己运行的服务器上评估。** **其文档称身份验证默认关闭，请在他人能访问服务器之前开启。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Arize Phoenix 能在自己的电脑上运行吗？",
        "answer": "可以。[终端部署指南](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)用 pip 或 uvx 安装，在 localhost 的 6006 端口提供界面；也有 Docker 和 Kubernetes 说明。",
        "bullets": [
          "追踪数据通过 OpenTelemetry 传入。",
          "身份验证在启用前是关闭的。",
          "许可证是 Elastic License 2.0，并非 OSI 认可许可证。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Phoenix 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Phoenix 是什么？",
        "anchor": "what-is-phoenix"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "局限与未能核实的内容",
        "anchor": "limits"
      },
      {
        "label": "同类工具与替代方案",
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
        "label": "资料来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Arize Phoenix 是记录 LLM 应用行为并帮助评估结果的自托管工具。"
          },
          {
            "type": "plain-terms",
            "text": "它像 AI 应用的行车记录仪：每次模型调用和步骤都有记录，便于找出回答出错的位置。"
          }
        ],
        "items": [
          "登录：默认关闭，设置 PHOENIX_ENABLE_AUTH=True 开启。",
          "分析：网页界面默认收集基础分析数据，可关闭。",
          "功能：追踪、评估、数据集、实验和提示词演练场。",
          "版本：2026年12月23日 发布的 23.3.0，也是本文计入的最近更新。",
          "许可证：Elastic License 2.0；Python 3.11 至 3.15。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据文末列出的资料，查阅日期为2026年12月25日。PromptQuorum 没有安装或测试过 Phoenix。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Phoenix 之前",
        "content": "**放到共享机器上之前，请改两个默认值并读一下许可证。**",
        "items": [
          "快速上手没有告诉你的：[身份验证页面](https://arize.com/docs/phoenix/self-hosting/features/authentication)称登录默认关闭。",
          "已知限制：[隐私页面](https://arize.com/docs/phoenix/self-hosting/security/privacy)称网页界面默认收集基础分析数据，并在浏览器中加载部分第三方脚本。",
          "请注意：设置 PHOENIX_ENABLE_AUTH=True，如不需要分析再设置 PHOENIX_TELEMETRY_ENABLED=false。",
          "替代方案：[Langfuse](/zh/power-local-llm/langfuse-review)、[Opik](/zh/power-local-llm/opik-review) 或 [MLflow](/zh/power-local-llm/mlflow-review)。",
          "本页补充的内容：把默认值、离线开关和许可证条款集中在一处。"
        ],
        "note": "查阅于2026年12月25日。PromptQuorum 没有安装或测试过 Phoenix。"
      },
      "overview": {
        "id": "what-is-phoenix",
        "title": "Phoenix 是什么？",
        "content": [
          "**Phoenix 展示一次 LLM 应用请求内部发生了什么。** 它按 OpenInference 约定经 OpenTelemetry 接收追踪数据，显示调用、会话和成本。",
          "在此之上提供基于 LLM 或代码的评估、人工标注、数据集与实验、提示词版本管理和演练场，还内置 MCP 服务器和 px 命令行工具。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Phoenix 可免费自托管；Arize 另售托管产品 Arize AX。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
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
            "说明": "[23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)，2026年12月23日"
          },
          {
            "项目": "最近更新",
            "说明": "2026年12月23日（版本发布）"
          },
          {
            "项目": "隐私政策",
            "说明": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        "note": "[许可证页面](https://arize.com/docs/phoenix/self-hosting/license)说明 Elastic License 2.0：不得把 Phoenix 作为托管服务提供给第三方。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中确认的功能",
        "items": [
          "**追踪。** OpenTelemetry 与 OpenInference，带 Ollama 集成。",
          "**评估。** LLM 和代码评估器、人工标注、数据集与实验。",
          "**提示词。** 演练场与版本管理。",
          "**助手。** 可选的 [PXI 智能体](https://arize.com/docs/phoenix/pxi)需要模型服务商凭据，执行前会请求批准。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据厂商称，自托管的 Phoenix 不会把追踪数据发给 Arize。** 但网页界面默认收集基础分析数据。",
          "[隐私页面](https://arize.com/docs/phoenix/self-hosting/security/privacy)称 PHOENIX_ALLOW_EXTERNAL_RESOURCES=false 用于隔离网络：关闭遥测、外部字体、助手的联网、更新检查和每日模型价格下载。演练场或助手中的提示词会发往你配置的服务商。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**调试智能体或检索流程的开发者**，需要看到每一步。",
          "**用数据集和实验比较**提示词或模型改动的团队。",
          "**本地模型用户**，希望追踪数据留在自己的服务器。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**默认开放。** 未启用身份验证时，能访问端口的人即可使用界面。",
          "**源码可见。** 文档称其开源，但 Elastic License 2.0 限制将其作为服务提供。",
          "**模型需自备。** Phoenix 只做记录和评分，不含语言模型。",
          "**未做测试。** PromptQuorum 未部署 Phoenix，性能和易用性未评估。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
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
        "note": "这些工具只有部分重叠，本文未将它们与 Phoenix 做实测对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Arize Phoenix 免费吗？",
            "a": "按 Elastic License 2.0 自托管免费，模型服务商的调用费用另计。"
          },
          {
            "q": "Phoenix 会向 Arize 发送数据吗？",
            "a": "[隐私页面](https://arize.com/docs/phoenix/self-hosting/security/privacy)称自托管的追踪数据不会发送，但不关闭的话网页界面会收集基础分析数据。"
          },
          {
            "q": "Phoenix 是开源的吗？",
            "a": "文档如此称呼，但 Elastic License 2.0 未获 OSI 认可，并限制作为托管服务提供。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想在自己的服务器上做追踪和评估，并已使用或打算使用 OpenTelemetry，Phoenix 很合适。在团队或客户依赖它之前，请开启身份验证、决定是否关闭分析并核对许可证。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Phoenix 文档](https://arize.com/docs/phoenix)",
          "[自托管](https://arize.com/docs/phoenix/self-hosting)",
          "[身份验证](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[隐私](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[终端部署](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[许可证](https://arize.com/docs/phoenix/self-hosting/license)",
          "[PXI 助手](https://arize.com/docs/phoenix/pxi)",
          "[代码仓库与 README](https://github.com/Arize-ai/phoenix)",
          "[23.3.0 版本发布](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Langfuse 评测](/zh/power-local-llm/langfuse-review) — 自托管追踪与评估",
          "[Opik 评测](/zh/power-local-llm/opik-review) — LLM 追踪与评测",
          "[MLflow 评测](/zh/power-local-llm/mlflow-review) — 带追踪的实验管理",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Arize Phoenix 공식 문서: 로그인은 기본 꺼짐",
    "seoTitle": "Arize Phoenix 공식 문서: 로그인은 기본 꺼짐",
    "intro": "[Arize Phoenix](https://arize.com/docs/phoenix)는 LLM 애플리케이션을 추적하고 평가하는 자체 호스팅 도구로, Arize AI가 Elastic License 2.0으로 배포합니다. 공식 문서, 저장소, 릴리스 노트를 바탕으로 정리했습니다.",
    "metaDescription": "Arize Phoenix 리뷰: 내 서버에서 LLM을 추적하고 평가합니다. 공식 문서상 로그인은 꺼짐, 화면 분석은 켜짐이 기본입니다. 변경법과 라이선스를 봅니다.",
    "twitterDescription": "Phoenix는 내 서버에서 LLM 앱을 추적하고 평가합니다. 로그인은 꺼짐, 화면 분석은 켜짐이 기본입니다.",
    "audience": "LLM 앱이나 에이전트 내부에서 일어나는 일을 보고 평가하려는 개발자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Arize Phoenix 리뷰",
    "targetKeywords": [
      "Arize Phoenix 리뷰",
      "Arize Phoenix 자체 호스팅",
      "Arize Phoenix 인증",
      "Phoenix LLM 추적",
      "Arize Phoenix Ollama",
      "로컬 LLM 관측",
      "Arize Phoenix 라이선스"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Arize Phoenix는 LLM 애플리케이션의 추적 기록을 남기고 직접 운영하는 서버에서 평가하게 해 줍니다.** **공식 문서는 인증이 기본으로 꺼져 있다고 밝히므로, 다른 사람이 접속할 수 있기 전에 켜십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Arize Phoenix는 내 컴퓨터에서 실행됩니까?",
        "answer": "가능합니다. [터미널 안내](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)는 pip나 uvx로 설치해 localhost 6006 포트에서 화면을 제공합니다. Docker와 Kubernetes도 문서화되어 있습니다.",
        "bullets": [
          "추적 데이터는 OpenTelemetry로 들어옵니다.",
          "인증은 켜기 전까지 꺼져 있습니다.",
          "라이선스는 Elastic License 2.0이며 OSI 승인 라이선스가 아닙니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Phoenix 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Phoenix, 어떤 도구입니까?",
        "anchor": "what-is-phoenix"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 확인하지 못한 내용",
        "anchor": "limits"
      },
      {
        "label": "경쟁 도구와 대안",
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
        "label": "함께 읽기",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Arize Phoenix는 LLM 애플리케이션의 동작을 기록하고 결과 평가를 돕는 자체 호스팅 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "AI 앱의 업무 일지처럼 모든 모델 호출과 단계가 남아 답이 잘못된 지점을 찾을 수 있습니다."
          }
        ],
        "items": [
          "로그인: 기본 꺼짐, PHOENIX_ENABLE_AUTH=True로 켭니다.",
          "분석: 웹 화면이 기본 분석 정보를 수집하며 끌 수 있습니다.",
          "기능: 추적, 평가, 데이터셋, 실험, 프롬프트 플레이그라운드.",
          "버전: 2026년 12월 23일의 23.3.0, 이 글이 반영한 최근 업데이트입니다.",
          "라이선스: Elastic License 2.0, Python 3.11~3.15."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 아래 출처를 바탕으로 합니다. PromptQuorum은 Phoenix 도구를 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Phoenix 설치 전에 확인할 것",
        "content": "**공용 장비에 올리기 전에 기본값 두 가지를 바꾸고 라이선스를 읽으십시오.**",
        "items": [
          "빠른 시작에서 보이지 않는 점: [인증 페이지](https://arize.com/docs/phoenix/self-hosting/features/authentication)는 로그인이 기본으로 꺼져 있다고 밝힙니다.",
          "알려진 한계: [개인정보 페이지](https://arize.com/docs/phoenix/self-hosting/security/privacy)는 웹 화면이 기본 분석 정보를 수집하고 브라우저에서 일부 제3자 스크립트를 불러온다고 밝힙니다.",
          "주의할 점: PHOENIX_ENABLE_AUTH=True를 설정하고, 분석을 원치 않으면 PHOENIX_TELEMETRY_ENABLED=false도 설정하십시오.",
          "대안: [Langfuse](/ko/power-local-llm/langfuse-review), [Opik](/ko/power-local-llm/opik-review), [MLflow](/ko/power-local-llm/mlflow-review)가 있습니다.",
          "이 페이지가 더하는 것: 기본값, 오프라인 설정, 라이선스 조건을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Phoenix 도구를 설치하거나 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-phoenix",
        "title": "Phoenix, 어떤 도구입니까?",
        "content": [
          "**Phoenix는 LLM 앱 요청 안에서 일어난 일을 보여 줍니다.** OpenInference 규약의 추적 데이터를 OpenTelemetry로 받아 호출, 세션, 비용을 표시합니다.",
          "여기에 LLM이나 코드 기반 평가, 사람의 주석, 데이터셋과 실험, 프롬프트 버전 관리, 플레이그라운드를 제공하며 MCP 서버와 px 명령줄 도구도 내장합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Phoenix는 무료로 자체 호스팅할 수 있고, Arize는 별도의 관리형 제품 Arize AX를 판매합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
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
            "내용": "[23.3.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0), 2026년 12월 23일"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 23일 (릴리스)"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[arize.com/privacy-policy](https://arize.com/privacy-policy/)"
          }
        ],
        "note": "[라이선스 페이지](https://arize.com/docs/phoenix/self-hosting/license)에 따르면 Elastic License 2.0에서는 Phoenix를 제3자에게 호스팅 또는 관리형 서비스로 제공할 수 없습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인한 기능",
        "items": [
          "**추적.** OpenTelemetry와 OpenInference, Ollama 연동 제공.",
          "**평가.** LLM과 코드 평가기, 사람의 주석, 데이터셋과 실험.",
          "**프롬프트.** 플레이그라운드와 버전 관리.",
          "**어시스턴트.** 선택 기능인 [PXI 에이전트](https://arize.com/docs/phoenix/pxi)는 모델 업체 자격 증명이 필요하며 실행 전 승인을 요청합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**업체에 따르면 자체 호스팅 Phoenix는 추적 데이터를 Arize로 보내지 않습니다.** 다만 웹 화면은 기본 분석 정보를 수집합니다.",
          "[개인정보 페이지](https://arize.com/docs/phoenix/self-hosting/security/privacy)는 PHOENIX_ALLOW_EXTERNAL_RESOURCES=false를 폐쇄망용으로 설명합니다. 원격 측정, 외부 글꼴, 어시스턴트의 웹 접근, 업데이트 확인, 매일의 모델 가격 내려받기가 꺼집니다. 플레이그라운드와 어시스턴트의 프롬프트는 설정한 업체로 갑니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**에이전트나 검색 파이프라인을 디버깅하는 개발자**로 각 단계를 봐야 하는 경우.",
          "**프롬프트나 모델 변경을** 데이터셋과 실험으로 비교하는 팀.",
          "**로컬 모델 사용자**로 추적 기록을 자체 서버에 두려는 경우."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 내용",
        "items": [
          "**기본 개방.** 인증이 없으면 포트에 접근하는 누구나 화면을 쓸 수 있습니다.",
          "**소스 공개형.** 문서는 오픈소스라고 하지만 Elastic License 2.0은 서비스 제공을 제한합니다.",
          "**모델은 별도.** Phoenix는 기록과 평가만 하며 언어 모델을 포함하지 않습니다.",
          "**시험하지 않음.** PromptQuorum은 Phoenix를 배포하지 않아 성능과 사용성은 평가하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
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
        "note": "일부만 겹치며 Phoenix와 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Arize Phoenix는 무료입니까?",
            "a": "Elastic License 2.0에 따라 자체 호스팅은 무료이며, 모델 업체 호출 비용은 별도입니다."
          },
          {
            "q": "Phoenix가 Arize로 데이터를 보냅니까?",
            "a": "[개인정보 페이지](https://arize.com/docs/phoenix/self-hosting/security/privacy)는 자체 호스팅 추적 데이터는 보내지 않지만, 끄지 않으면 웹 화면이 기본 분석 정보를 수집한다고 밝힙니다."
          },
          {
            "q": "Phoenix는 오픈소스입니까?",
            "a": "문서는 그렇게 부르지만 Elastic License 2.0은 OSI 승인이 아니며 호스팅 서비스 제공을 제한합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Phoenix는 자체 서버에서 추적과 평가를 하고 OpenTelemetry를 쓰거나 쓸 개발자에게 맞습니다. 팀이나 고객이 의존하기 전에 인증을 켜고 분석 설정을 결정하며 라이선스를 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Phoenix 문서](https://arize.com/docs/phoenix)",
          "[자체 호스팅](https://arize.com/docs/phoenix/self-hosting)",
          "[인증](https://arize.com/docs/phoenix/self-hosting/features/authentication)",
          "[개인정보](https://arize.com/docs/phoenix/self-hosting/security/privacy)",
          "[터미널 배포](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal)",
          "[라이선스](https://arize.com/docs/phoenix/self-hosting/license)",
          "[PXI 어시스턴트](https://arize.com/docs/phoenix/pxi)",
          "[저장소와 README](https://github.com/Arize-ai/phoenix)",
          "[23.3.0 릴리스](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.3.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Langfuse 리뷰](/ko/power-local-llm/langfuse-review) — 자체 호스팅 추적과 평가",
          "[Opik 리뷰](/ko/power-local-llm/opik-review) — LLM 추적과 평가",
          "[MLflow 리뷰](/ko/power-local-llm/mlflow-review) — 추적을 갖춘 실험 관리",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  },
}
