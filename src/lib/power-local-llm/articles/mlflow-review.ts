// MLflow review — added 2026-12-25. Facts and sources: docs/name-search-facts/mlflow.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "originalSource": "https://mlflow.org",
    "nugget": {
      "angle": "no login by default",
      "fact": "The MLflow security policy says mlflow server does not authenticate callers by default, so anyone who can reach it can read, change and delete its data.",
      "sourceUrl": "https://github.com/mlflow/mlflow/blob/master/SECURITY.md",
      "readDate": "2026-12-25"
    },
    "title": "MLflow Has No Login by Default: Check Before Sharing",
    "seoTitle": "MLflow Has No Login by Default: Check Before Sharing",
    "intro": "MLflow is an open-source platform for tracing, evaluating and managing LLM applications and machine-learning models that you can run on your own machine. This review is based on the project site, its documentation, the GitHub repository and published security advisories, read on 25 December 2026; PromptQuorum has not installed or tested MLflow.",
    "metaDescription": "The MLflow server does not ask who you are unless you turn authentication on. What to set first, what telemetry sends and how to use local Ollama models.",
    "twitterDescription": "The MLflow server does not ask who you are unless you turn authentication on. What to set first, what telemetry sends and how to use local Ollama models.",
    "audience": "Developers and teams who want LLM traces and evaluations on their own server and need to know the security and data defaults first.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MLflow Review",
    "targetKeywords": [
      "mlflow review",
      "mlflow authentication",
      "mlflow ollama",
      "mlflow self hosted",
      "mlflow telemetry opt out",
      "mlflow llm tracing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MLflow records traces and evaluations for LLM apps on a server you run.** **That server has no login until you enable one, so decide who can reach it before you log real prompts.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is a self-hosted MLflow server protected by default?",
        "answer": "No. The security policy says callers are not authenticated by default; basic authentication is an option you switch on.",
        "bullets": [
          "Free under Apache 2.0.",
          "Starts with one command, Python 3.11 or newer.",
          "Can trace Ollama models."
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
        "label": "Before You Install MLflow",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is MLflow?",
        "anchor": "what-is-mlflow"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features and Local Models",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It, and Who Should Not",
        "anchor": "who-should-use"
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
            "text": "MLflow is a free platform you host yourself to see what your AI app did, score its answers and keep versions of prompts and models."
          },
          {
            "type": "plain-terms",
            "text": "You start a small web server, add a few lines to your code, and each model call appears in the browser."
          }
        ],
        "items": [
          "Maintenance: version 3.19.0 was released on 21 December 2026, so no stale-project warning applies.",
          "Scope: tracing, evaluation, prompt management, an AI gateway and classic experiment tracking.",
          "Storage: SQLite by default, with PostgreSQL and object storage for larger setups.",
          "Project: a series of LF Projects, the Linux Foundation structure."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Read on 25 December 2026; speed and evaluation quality were not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install MLflow",
        "content": "**Three defaults matter more than any feature.**",
        "items": [
          "No authentication: the [security policy](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) says anyone who can reach the server can read, change and delete what it manages.",
          "Upgrade old servers: a [critical advisory](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) describes remote code execution on unauthenticated servers from 3.12.0rc0 up to before 3.17.0, fixed in 3.17.0.",
          "Telemetry is on: open-source MLflow [collects anonymized usage data](https://mlflow.org/docs/latest/community/usage-tracking/) unless you set MLFLOW_DISABLE_TELEMETRY=true or DO_NOT_TRACK=true.",
          "Judges are not local unless you choose it: outside Databricks, the [default judge model](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) is an OpenAI model."
        ],
        "note": "PromptQuorum did not reproduce the advisory."
      },
      "overview": {
        "id": "what-is-mlflow",
        "title": "What Is MLflow?",
        "content": [
          "**MLflow began as experiment tracking for machine learning and now also covers LLM and agent work.** A tracking server stores traces, runs, prompts and registered models and shows them in a web UI.",
          "The code is published at [mlflow/mlflow](https://github.com/mlflow/mlflow) under Apache 2.0, and the project site is [mlflow.org](https://mlflow.org/). Cloud providers also sell managed MLflow; this review covers the open-source server."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The shortest path is one terminal command; there is no desktop installer.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[mlflow.org](https://mlflow.org/)"
          },
          {
            "Option": "Quick start",
            "How to get it": "uvx mlflow server"
          },
          {
            "Option": "pip",
            "How to get it": "pip install mlflow, then mlflow server"
          },
          {
            "Option": "Docker Compose and Helm",
            "How to get it": "[Self-hosting guide](https://mlflow.org/docs/latest/self-hosting/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/mlflow/mlflow)"
          },
          {
            "Option": "License",
            "How to get it": "Apache 2.0"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[LF Projects privacy policy](https://lfprojects.org/policies/privacy-policy/)"
          }
        ],
        "note": "Version 3.19.0 needs Python 3.11 or newer. SQL-backed servers need a database upgrade step, so back up first."
      },
      "features": {
        "id": "key-features",
        "title": "Features and Local Models",
        "content": [
          "**The list below comes from the project documentation.**"
        ],
        "items": [
          "Tracing built on OpenTelemetry, with automatic capture for many LLM libraries.",
          "Evaluation with built-in metrics, LLM judges and your own scorers.",
          "Versioned prompts and an AI gateway with an OpenAI-compatible interface; Ollama is a listed gateway provider.",
          "[Ollama tracing](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) works through the OpenAI integration: point the client at your local address and turn on autologging.",
          "For local scoring, set a judge to an [ollama model](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx); direct providers cannot be run from the web UI."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Traces stay in the database you configure.** They include prompts and responses, so treat that database like the source data.",
          "Text leaves your machine when your app, a judge or a gateway endpoint calls a hosted model. The maintainers state that telemetry holds no personal data, prompts or model content; it includes version, operating system and event names. See [Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These points are taken from the documentation; PromptQuorum did not inspect network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It, and Who Should Not",
        "items": [
          "**Good fit:** teams already using MLflow for model training that want LLM traces in the same place.",
          "**Good fit:** developers who want an Apache 2.0 server with no paid edition of the software itself.",
          "**Think twice:** anyone who wants to double-click an app; setup assumes a terminal and Python or Docker.",
          "**Think twice:** anyone about to open the port to a network without [authentication](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) and a reverse proxy or firewall."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Langfuse](/power-local-llm/langfuse-review)",
            "Platforms": "Self-hosted",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Focused on LLM traces and prompts"
          },
          {
            "App": "[Agenta](/power-local-llm/agenta-review)",
            "Platforms": "Self-hosted, web",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Shared agents and prompt work for teams"
          },
          {
            "App": "[Torrix](/power-local-llm/torrix-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / source-available",
            "Key difference": "Agent traces with spend caps"
          },
          {
            "App": "[Kiln](/power-local-llm/kiln-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / mixed",
            "Key difference": "Desktop app for evals and fine-tuning"
          }
        ],
        "note": "Check current terms on each project; none was tested against MLflow."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does MLflow ship a default admin password?",
            "a": "No. With authentication enabled, the first start needs a password of at least 12 characters set through MLFLOW_AUTH_ADMIN_PASSWORD, or the server refuses to start."
          },
          {
            "q": "Which database does MLflow use out of the box?",
            "a": "SQLite in a local file. Older folders under ./mlruns are still detected, but the security policy says that file store gets no security fixes."
          },
          {
            "q": "Does MLflow charge for the software?",
            "a": "No paid tier of the open-source project is listed. Managed services and hosted model APIs are billed by their providers."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "MLflow is a sensible pick if you want one free server for both classic ML runs and LLM traces. Treat the defaults as a single-user setup: update to a current release, switch on authentication before sharing, decide on telemetry and name a local judge model if your data must not leave your network."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[MLflow](https://mlflow.org/) — project site and quick start",
          "[MLflow Security Policy](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) — default authentication and trust model",
          "[GHSA-26p8-2jq9-3vq9](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) — critical advisory",
          "[MLflow Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/) — telemetry and opt-out",
          "[MLflow Authentication](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) — basic authentication",
          "[MLflow Self-Hosting](https://mlflow.org/docs/latest/self-hosting/) — deployment options and storage",
          "[Tracing Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) — local model tracing",
          "[Judge models](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) — judge model providers",
          "[MLflow 3.19.0](https://github.com/mlflow/mlflow/releases/tag/v3.19.0) — release notes"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Langfuse Review](/power-local-llm/langfuse-review) — LLM observability you can self-host.",
          "[Agenta Review](/power-local-llm/agenta-review) — prompt and agent management.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "MLflow Has No Login by Default: Check Before Sharing",
      "description": "The MLflow server does not ask who you are unless you turn authentication on. What to set first, what telemetry sends and how to use local Ollama models.",
      "url": "https://www.promptquorum.com/power-local-llm/mlflow-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who run their own LLM tracing and evaluation server"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "MLflow",
          "url": "https://mlflow.org",
          "operatingSystem": "macOS, Windows, Linux",
          "softwareVersion": "3.19.0"
        },
        {
          "@type": "Thing",
          "name": "LLM tracing"
        },
        {
          "@type": "Thing",
          "name": "LLM evaluation"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/mlflow-review"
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
          "name": "MLflow Review",
          "item": "https://www.promptquorum.com/power-local-llm/mlflow-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "MLflow ohne Login: Vor dem Teilen unbedingt prüfen",
    "seoTitle": "MLflow ohne Login: Vor dem Teilen unbedingt prüfen",
    "intro": "MLflow ist eine quelloffene Plattform zum Tracen, Bewerten und Verwalten von LLM-Anwendungen und ML-Modellen, die Sie auf dem eigenen Rechner betreiben können. Dieser Testbericht stützt sich auf Projektseite, Dokumentation, GitHub-Repository und veröffentlichte Sicherheitsmeldungen, gelesen am 25. Dezember 2026; PromptQuorum hat MLflow nicht installiert oder getestet.",
    "metaDescription": "Der MLflow-Server fragt nicht, wer Sie sind, solange keine Anmeldung aktiv ist. Was zuerst zu setzen ist, was Telemetrie sendet und wie Ollama mitläuft.",
    "twitterDescription": "Der MLflow-Server fragt nicht, wer Sie sind, solange keine Anmeldung aktiv ist. Was zuerst zu setzen ist, was Telemetrie sendet und wie Ollama mitläuft.",
    "audience": "Für Entwickler und Teams, die LLM-Traces und Bewertungen auf dem eigenen Server wollen und zuerst die Sicherheits- und Datenvoreinstellungen kennen müssen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MLflow Test",
    "targetKeywords": [
      "mlflow test",
      "mlflow anmeldung",
      "mlflow ollama",
      "mlflow selbst hosten",
      "mlflow telemetrie abschalten",
      "mlflow llm tracing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MLflow zeichnet Traces und Bewertungen von LLM-Apps auf einem Server auf, den Sie selbst betreiben.** **Dieser Server hat keine Anmeldung, bis Sie eine aktivieren; klären Sie den Zugriff, bevor Sie echte Prompts protokollieren.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist ein selbst gehosteter MLflow-Server von Haus aus geschützt?",
        "answer": "Nein. Laut Sicherheitsrichtlinie werden Aufrufer standardmäßig nicht authentifiziert; die Basic-Anmeldung müssen Sie einschalten.",
        "bullets": [
          "Kostenlos unter Apache 2.0.",
          "Start mit einem Befehl, Python 3.11 oder neuer.",
          "Kann Ollama-Modelle tracen."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie MLflow installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist MLflow?",
        "anchor": "what-is-mlflow"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen und lokale Modelle",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt und für wen nicht",
        "anchor": "who-should-use"
      },
      {
        "label": "Konkurrenz und Alternativen",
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
            "text": "MLflow ist eine kostenlose, selbst gehostete Plattform, um zu sehen, was Ihre KI-App getan hat, Antworten zu bewerten und Prompts und Modelle zu versionieren."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten einen kleinen Webserver, ergänzen ein paar Codezeilen, und jeder Modellaufruf erscheint im Browser."
          }
        ],
        "items": [
          "Pflege: Version 3.19.0 erschien am 21. Dezember 2026, daher gilt keine Warnung vor einem verwaisten Projekt.",
          "Umfang: Tracing, Evaluierung, Prompt-Verwaltung, ein AI Gateway und klassisches Experiment-Tracking.",
          "Speicher: standardmäßig SQLite, für größere Setups PostgreSQL und Objektspeicher.",
          "Träger: eine Series von LF Projects, der Struktur der Linux Foundation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Gelesen am 25. Dezember 2026; Tempo und Bewertungsqualität wurden nicht geprüft."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie MLflow installieren",
        "content": "**Drei Voreinstellungen zählen mehr als jede Funktion.**",
        "items": [
          "Keine Anmeldung: Laut [Sicherheitsrichtlinie](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) kann jeder, der den Server erreicht, dessen Daten lesen, ändern und löschen.",
          "Alte Server aktualisieren: Eine [kritische Meldung](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) beschreibt Remote-Codeausführung auf Servern ohne Anmeldung ab 3.12.0rc0 bis vor 3.17.0, behoben in 3.17.0.",
          "Telemetrie ist an: Das quelloffene MLflow [sammelt anonymisierte Nutzungsdaten](https://mlflow.org/docs/latest/community/usage-tracking/), solange Sie nicht MLFLOW_DISABLE_TELEMETRY=true oder DO_NOT_TRACK=true setzen.",
          "Bewertungsmodelle sind nicht automatisch lokal: Außerhalb von Databricks ist das [Standard-Judge-Modell](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) ein OpenAI-Modell."
        ],
        "note": "PromptQuorum hat die Schwachstelle nicht nachgestellt."
      },
      "overview": {
        "id": "what-is-mlflow",
        "title": "Was ist MLflow?",
        "content": [
          "**MLflow begann als Experiment-Tracking für Machine Learning und deckt heute auch LLM- und Agenten-Arbeit ab.** Ein Tracking-Server speichert Traces, Runs, Prompts und registrierte Modelle und zeigt sie in einer Weboberfläche.",
          "Der Code liegt unter Apache 2.0 bei [mlflow/mlflow](https://github.com/mlflow/mlflow), die Projektseite ist [mlflow.org](https://mlflow.org/). Cloud-Anbieter verkaufen auch verwaltetes MLflow; dieser Bericht behandelt den quelloffenen Server."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Am kürzesten ist ein Befehl im Terminal; einen Desktop-Installer gibt es nicht.**"
        ],
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "Website",
            "Bezugsweg": "[mlflow.org](https://mlflow.org/)"
          },
          {
            "Option": "Schnellstart",
            "Bezugsweg": "uvx mlflow server"
          },
          {
            "Option": "pip",
            "Bezugsweg": "pip install mlflow, danach mlflow server"
          },
          {
            "Option": "Docker Compose und Helm",
            "Bezugsweg": "[Anleitung zum Selbsthosten](https://mlflow.org/docs/latest/self-hosting/)"
          },
          {
            "Option": "Quellcode",
            "Bezugsweg": "[GitHub](https://github.com/mlflow/mlflow)"
          },
          {
            "Option": "Lizenz",
            "Bezugsweg": "Apache 2.0"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezugsweg": "[Datenschutzerklärung von LF Projects](https://lfprojects.org/policies/privacy-policy/)"
          }
        ],
        "note": "Version 3.19.0 verlangt Python 3.11 oder neuer. Server mit SQL-Datenbank brauchen ein Datenbank-Upgrade, also vorher sichern."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen und lokale Modelle",
        "content": [
          "**Die folgende Liste stammt aus der Projektdokumentation.**"
        ],
        "items": [
          "Tracing auf Basis von OpenTelemetry mit automatischer Erfassung für viele LLM-Bibliotheken.",
          "Bewertung mit eingebauten Metriken, LLM-Judges und eigenen Scorern.",
          "Versionierte Prompts und ein AI Gateway mit OpenAI-kompatibler Schnittstelle; Ollama ist als Gateway-Anbieter gelistet.",
          "[Ollama-Tracing](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) läuft über die OpenAI-Integration: Client auf die lokale Adresse richten und Autologging einschalten.",
          "Für lokales Bewerten setzen Sie als Judge ein [Ollama-Modell](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx); direkte Anbieter lassen sich nicht aus der Weboberfläche starten."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Traces bleiben in der Datenbank, die Sie konfigurieren.** Sie enthalten Prompts und Antworten, behandeln Sie die Datenbank also wie die Ausgangsdaten.",
          "Text verlässt Ihren Rechner, wenn App, Judge oder Gateway-Endpunkt ein gehostetes Modell aufrufen. Laut den Maintainern enthält die Telemetrie keine personenbezogenen Daten, Prompts oder Modellinhalte, aber Version, Betriebssystem und Ereignisnamen. Siehe [Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Punkte stammen aus der Dokumentation; PromptQuorum hat den Netzverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt und für wen nicht",
        "items": [
          "**Passt:** Teams, die MLflow schon beim Modelltraining nutzen und LLM-Traces am selben Ort wollen.",
          "**Passt:** Entwickler, die einen Apache-2.0-Server ohne Bezahlversion der Software suchen.",
          "**Eher nicht:** Wer eine App per Doppelklick will; die Einrichtung setzt Terminal und Python oder Docker voraus.",
          "**Vorsicht:** Wer den Port ins Netz öffnen will, ohne [Anmeldung](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) sowie Reverse Proxy oder Firewall."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenz und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Langfuse](/de/power-local-llm/langfuse-review)",
            "Plattformen": "Selbst gehostet",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Auf LLM-Traces und Prompts ausgerichtet"
          },
          {
            "App": "[Agenta](/de/power-local-llm/agenta-review)",
            "Plattformen": "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Gemeinsame Agenten und Prompt-Arbeit im Team"
          },
          {
            "App": "[Torrix](/de/power-local-llm/torrix-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / Quellcode einsehbar",
            "Wichtigster Unterschied": "Agenten-Traces mit Ausgabenlimits"
          },
          {
            "App": "[Kiln](/de/power-local-llm/kiln-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / gemischt",
            "Wichtigster Unterschied": "Desktop-App für Evals und Fine-Tuning"
          }
        ],
        "note": "Prüfen Sie die aktuellen Bedingungen je Projekt; keines wurde gegen MLflow getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Gibt es ein voreingestelltes Admin-Passwort?",
            "a": "Nein. Mit aktiver Anmeldung braucht der erste Start ein Passwort mit mindestens 12 Zeichen in MLFLOW_AUTH_ADMIN_PASSWORD, sonst startet der Server nicht."
          },
          {
            "q": "Welche Datenbank nutzt MLflow ohne Konfiguration?",
            "a": "SQLite in einer lokalen Datei. Alte Ordner unter ./mlruns werden weiter erkannt, erhalten laut Sicherheitsrichtlinie aber keine Sicherheitskorrekturen."
          },
          {
            "q": "Kostet die Software etwas?",
            "a": "Eine Bezahlstufe des quelloffenen Projekts ist nicht aufgeführt. Verwaltete Dienste und gehostete Modell-APIs rechnen ihre Anbieter ab."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "MLflow ist eine vernünftige Wahl, wenn Sie einen kostenlosen Server für klassische ML-Runs und LLM-Traces wollen. Behandeln Sie die Voreinstellungen als Einzelplatz-Setup: aktuelle Version einspielen, Anmeldung vor dem Teilen aktivieren, über Telemetrie entscheiden und ein lokales Judge-Modell wählen, wenn Daten im Netz bleiben müssen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[MLflow](https://mlflow.org/) — Projektseite und Schnellstart",
          "[MLflow Security Policy](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) — Anmeldung und Vertrauensmodell",
          "[GHSA-26p8-2jq9-3vq9](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) — kritische Meldung",
          "[MLflow Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/) — Telemetrie und Abschalten",
          "[MLflow Authentication](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) — Basic-Anmeldung",
          "[MLflow Self-Hosting](https://mlflow.org/docs/latest/self-hosting/) — Betriebsvarianten und Speicher",
          "[Tracing Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) — Tracing lokaler Modelle",
          "[Judge models](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) — Anbieter für Judge-Modelle",
          "[MLflow 3.19.0](https://github.com/mlflow/mlflow/releases/tag/v3.19.0) — Versionshinweise"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Langfuse Test](/de/power-local-llm/langfuse-review) — LLM-Observability zum Selbsthosten.",
          "[Agenta Test](/de/power-local-llm/agenta-review) — Verwaltung von Prompts und Agenten.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — alle Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "MLflow sans connexion : à vérifier avant de partager",
    "seoTitle": "MLflow sans connexion : à vérifier avant de partager",
    "intro": "MLflow est une plateforme open source de traçage, d’évaluation et de gestion d’applications LLM et de modèles de machine learning, que vous pouvez faire tourner sur votre machine. Cet avis s’appuie sur le site du projet, sa documentation, le dépôt GitHub et les alertes de sécurité publiées, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé MLflow.",
    "metaDescription": "Le serveur MLflow ne vous demande aucune identité tant que l’authentification est désactivée. Réglages à faire, télémétrie envoyée et modèles Ollama.",
    "twitterDescription": "Le serveur MLflow ne vous demande aucune identité tant que l’authentification est désactivée. Réglages à faire, télémétrie envoyée et modèles Ollama.",
    "audience": "Développeurs et équipes qui veulent des traces et des évaluations LLM sur leur propre serveur et connaître d’abord les réglages par défaut.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis sur MLflow",
    "targetKeywords": [
      "avis mlflow",
      "mlflow authentification",
      "mlflow ollama",
      "mlflow auto-hébergé",
      "désactiver télémétrie mlflow",
      "traçage llm mlflow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MLflow enregistre les traces et les évaluations d’applications LLM sur un serveur que vous gérez.** **Ce serveur n’a pas de connexion tant que vous ne l’activez pas : décidez qui peut l’atteindre avant d’y consigner de vrais prompts.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Un serveur MLflow auto-hébergé est-il protégé par défaut ?",
        "answer": "Non. La politique de sécurité indique que les appelants ne sont pas authentifiés par défaut ; l’authentification basique doit être activée.",
        "bullets": [
          "Gratuit sous Apache 2.0.",
          "Démarrage en une commande, Python 3.11 ou plus récent.",
          "Peut tracer des modèles Ollama."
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
        "label": "Avant d’installer MLflow",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que MLflow ?",
        "anchor": "what-is-mlflow"
      },
      {
        "label": "Comment l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions et modèles locaux",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui, et pour qui non",
        "anchor": "who-should-use"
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
            "text": "MLflow est une plateforme gratuite que vous hébergez pour voir ce que votre application d’IA a fait, noter ses réponses et versionner prompts et modèles."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez un petit serveur web, ajoutez quelques lignes à votre code et chaque appel au modèle apparaît dans le navigateur."
          }
        ],
        "items": [
          "Maintenance : la version 3.19.0 date du 21 décembre 2026, aucun avertissement de projet abandonné.",
          "Périmètre : traçage, évaluation, gestion des prompts, passerelle IA et suivi d’expériences classique.",
          "Stockage : SQLite par défaut, PostgreSQL et stockage objet pour les déploiements plus grands.",
          "Projet : une série de LF Projects, la structure de la Linux Foundation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lu le 25 décembre 2026 ; ni la vitesse ni la qualité des évaluations n’ont été mesurées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer MLflow",
        "content": "**Trois réglages par défaut comptent plus que n’importe quelle fonction.**",
        "items": [
          "Pas d’authentification : selon la [politique de sécurité](https://github.com/mlflow/mlflow/blob/master/SECURITY.md), toute personne atteignant le serveur peut lire, modifier et supprimer ses données.",
          "Mettez à jour les anciens serveurs : une [alerte critique](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) décrit une exécution de code à distance sur les serveurs sans authentification, de 3.12.0rc0 à avant 3.17.0, corrigée en 3.17.0.",
          "La télémétrie est active : le MLflow open source [collecte des données d’usage anonymisées](https://mlflow.org/docs/latest/community/usage-tracking/), sauf si vous définissez MLFLOW_DISABLE_TELEMETRY=true ou DO_NOT_TRACK=true.",
          "Les juges ne sont pas locaux sans choix explicite : hors Databricks, le [modèle juge par défaut](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) est un modèle OpenAI."
        ],
        "note": "PromptQuorum n’a pas reproduit la faille."
      },
      "overview": {
        "id": "what-is-mlflow",
        "title": "Qu’est-ce que MLflow ?",
        "content": [
          "**Né comme outil de suivi d’expériences de machine learning, MLflow couvre aussi les LLM et les agents.** Un serveur de suivi stocke traces, exécutions, prompts et modèles enregistrés et les affiche dans une interface web.",
          "Le code est publié sous Apache 2.0 sur [mlflow/mlflow](https://github.com/mlflow/mlflow) et le site du projet est [mlflow.org](https://mlflow.org/). Des fournisseurs cloud vendent aussi MLflow géré ; cet avis porte sur le serveur open source."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Comment l’obtenir",
        "content": [
          "**Le chemin le plus court est une commande de terminal ; il n’existe pas d’installateur de bureau.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[mlflow.org](https://mlflow.org/)"
          },
          {
            "Option": "Démarrage rapide",
            "Comment l’obtenir": "uvx mlflow server"
          },
          {
            "Option": "pip",
            "Comment l’obtenir": "pip install mlflow, puis mlflow server"
          },
          {
            "Option": "Docker Compose et Helm",
            "Comment l’obtenir": "[Guide d’auto-hébergement](https://mlflow.org/docs/latest/self-hosting/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/mlflow/mlflow)"
          },
          {
            "Option": "Licence",
            "Comment l’obtenir": "Apache 2.0"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Politique de LF Projects](https://lfprojects.org/policies/privacy-policy/)"
          }
        ],
        "note": "La version 3.19.0 exige Python 3.11 ou plus récent. Les serveurs sur base SQL demandent une mise à niveau : sauvegardez d’abord."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions et modèles locaux",
        "content": [
          "**La liste suivante vient de la documentation du projet.**"
        ],
        "items": [
          "Traçage fondé sur OpenTelemetry, avec capture automatique pour de nombreuses bibliothèques LLM.",
          "Évaluation avec métriques intégrées, juges LLM et vos propres évaluateurs.",
          "Prompts versionnés et passerelle IA à interface compatible OpenAI ; Ollama figure parmi les fournisseurs de la passerelle.",
          "Le [traçage d’Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) passe par l’intégration OpenAI : pointez le client vers l’adresse locale et activez l’autologging.",
          "Pour noter en local, choisissez un [modèle Ollama](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) comme juge ; les fournisseurs directs ne peuvent pas être lancés depuis l’interface web."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les traces restent dans la base que vous configurez.** Elles contiennent prompts et réponses : traitez cette base comme les données d’origine.",
          "Du texte quitte votre machine quand l’application, un juge ou un point d’accès de la passerelle appelle un modèle hébergé. Les mainteneurs indiquent que la télémétrie ne contient ni données personnelles, ni prompts, ni contenu de modèle, mais la version, le système et les noms d’événements. Voir [Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ces points proviennent de la documentation ; PromptQuorum n’a pas inspecté le trafic réseau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui, et pour qui non",
        "items": [
          "**Adapté :** les équipes qui utilisent déjà MLflow pour l’entraînement et veulent les traces LLM au même endroit.",
          "**Adapté :** les développeurs qui veulent un serveur Apache 2.0 sans édition payante du logiciel.",
          "**À éviter :** si vous voulez une application à double-clic ; l’installation suppose un terminal et Python ou Docker.",
          "**Prudence :** n’ouvrez pas le port au réseau sans [authentification](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) ni proxy inverse ou pare-feu."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Langfuse](/fr/power-local-llm/langfuse-review)",
            "Plateformes": "Auto-hébergé",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence principale": "Centré sur les traces LLM et les prompts"
          },
          {
            "Application": "[Agenta](/fr/power-local-llm/agenta-review)",
            "Plateformes": "Auto-hébergé, web",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence principale": "Agents et prompts partagés en équipe"
          },
          {
            "Application": "[Torrix](/fr/power-local-llm/torrix-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / source disponible",
            "Différence principale": "Traces d’agents avec plafonds de dépense"
          },
          {
            "Application": "[Kiln](/fr/power-local-llm/kiln-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / mixte",
            "Différence principale": "Application de bureau pour évaluations et fine-tuning"
          }
        ],
        "note": "Vérifiez les conditions actuelles de chaque projet ; aucun n’a été comparé en test à MLflow."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Existe-t-il un mot de passe administrateur par défaut ?",
            "a": "Non. Avec l’authentification activée, le premier démarrage exige un mot de passe d’au moins 12 caractères dans MLFLOW_AUTH_ADMIN_PASSWORD, sinon le serveur refuse de démarrer."
          },
          {
            "q": "Quelle base de données est utilisée sans configuration ?",
            "a": "SQLite dans un fichier local. Les anciens dossiers ./mlruns sont encore détectés, mais la politique de sécurité précise que ce stockage ne reçoit plus de correctifs."
          },
          {
            "q": "Le logiciel est-il payant ?",
            "a": "Aucune offre payante du projet open source n’est indiquée. Les services gérés et les API de modèles sont facturés par leurs fournisseurs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "MLflow est un choix raisonnable pour réunir sur un serveur gratuit les exécutions ML classiques et les traces LLM. Considérez les réglages par défaut comme un usage individuel : installez une version actuelle, activez l’authentification avant de partager, décidez pour la télémétrie et nommez un juge local si les données doivent rester sur votre réseau."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[MLflow](https://mlflow.org/) — site et démarrage rapide",
          "[MLflow Security Policy](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) — authentification par défaut et modèle de confiance",
          "[GHSA-26p8-2jq9-3vq9](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) — alerte critique",
          "[MLflow Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/) — télémétrie et désactivation",
          "[MLflow Authentication](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) — authentification basique",
          "[MLflow Self-Hosting](https://mlflow.org/docs/latest/self-hosting/) — déploiement et stockage",
          "[Tracing Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) — traçage des modèles locaux",
          "[Judge models](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) — fournisseurs de juges",
          "[MLflow 3.19.0](https://github.com/mlflow/mlflow/releases/tag/v3.19.0) — notes de version"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Langfuse](/fr/power-local-llm/langfuse-review) — observabilité LLM à héberger.",
          "[Avis sur Agenta](/fr/power-local-llm/agenta-review) — gestion des prompts et agents.",
          "[Annuaire des applications d’IA locale](/fr/directory) — tous les outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "MLflow no pide login: revísalo antes de compartirlo",
    "seoTitle": "MLflow no pide login: revísalo antes de compartirlo",
    "intro": "MLflow es una plataforma de código abierto para trazar, evaluar y gestionar aplicaciones LLM y modelos de aprendizaje automático que puedes ejecutar en tu propio equipo. Este análisis se basa en la web del proyecto, su documentación, el repositorio de GitHub y los avisos de seguridad publicados, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado MLflow.",
    "metaDescription": "El servidor MLflow no pregunta quién eres mientras no actives la autenticación. Qué ajustar primero, qué envía la telemetría y cómo usar Ollama en local.",
    "twitterDescription": "El servidor MLflow no pregunta quién eres mientras no actives la autenticación. Qué ajustar primero, qué envía la telemetría y cómo usar Ollama en local.",
    "audience": "Para desarrolladores y equipos que quieren trazas y evaluaciones LLM en su propio servidor y conocer antes los ajustes por defecto.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de MLflow",
    "targetKeywords": [
      "análisis mlflow",
      "mlflow autenticación",
      "mlflow ollama",
      "mlflow autoalojado",
      "desactivar telemetría mlflow",
      "trazas llm mlflow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MLflow registra trazas y evaluaciones de apps LLM en un servidor que tú gestionas.** **Ese servidor no tiene inicio de sesión hasta que lo activas: decide quién puede llegar a él antes de registrar prompts reales.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Un servidor MLflow propio está protegido por defecto?",
        "answer": "No. La política de seguridad dice que no se autentica a quien llama; la autenticación básica es una opción que debes activar.",
        "bullets": [
          "Gratis bajo Apache 2.0.",
          "Arranca con un comando, Python 3.11 o superior.",
          "Puede trazar modelos de Ollama."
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
        "label": "Antes de instalar MLflow",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es MLflow?",
        "anchor": "what-is-mlflow"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones y modelos locales",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es y para quién no",
        "anchor": "who-should-use"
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
            "text": "MLflow es una plataforma gratuita que alojas tú para ver qué hizo tu app de IA, puntuar sus respuestas y versionar prompts y modelos."
          },
          {
            "type": "plain-terms",
            "text": "Arrancas un pequeño servidor web, añades unas líneas a tu código y cada llamada al modelo aparece en el navegador."
          }
        ],
        "items": [
          "Mantenimiento: la versión 3.19.0 salió el 21 de diciembre de 2026, así que no hay aviso de proyecto abandonado.",
          "Alcance: trazas, evaluación, gestión de prompts, una pasarela de IA y el seguimiento clásico de experimentos.",
          "Almacenamiento: SQLite por defecto; PostgreSQL y almacenamiento de objetos en instalaciones mayores.",
          "Proyecto: una serie de LF Projects, la estructura de la Linux Foundation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Leído el 25 de diciembre de 2026; no se evaluaron velocidad ni calidad de las evaluaciones."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar MLflow",
        "content": "**Tres ajustes por defecto pesan más que cualquier función.**",
        "items": [
          "Sin autenticación: según la [política de seguridad](https://github.com/mlflow/mlflow/blob/master/SECURITY.md), cualquiera que llegue al servidor puede leer, cambiar y borrar sus datos.",
          "Actualiza servidores antiguos: un [aviso crítico](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) describe ejecución remota de código en servidores sin autenticación desde 3.12.0rc0 hasta antes de 3.17.0, corregida en 3.17.0.",
          "La telemetría viene activada: el MLflow de código abierto [recoge datos de uso anonimizados](https://mlflow.org/docs/latest/community/usage-tracking/) salvo que definas MLFLOW_DISABLE_TELEMETRY=true o DO_NOT_TRACK=true.",
          "Los jueces no son locales si no lo eliges: fuera de Databricks, el [modelo juez por defecto](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) es de OpenAI."
        ],
        "note": "PromptQuorum no ha reproducido el fallo."
      },
      "overview": {
        "id": "what-is-mlflow",
        "title": "¿Qué es MLflow?",
        "content": [
          "**MLflow nació para el seguimiento de experimentos de aprendizaje automático y hoy cubre también LLM y agentes.** Un servidor guarda trazas, ejecuciones, prompts y modelos registrados y los muestra en una interfaz web.",
          "El código está en [mlflow/mlflow](https://github.com/mlflow/mlflow) bajo Apache 2.0 y la web del proyecto es [mlflow.org](https://mlflow.org/). Proveedores de nube venden MLflow gestionado; aquí se analiza el servidor de código abierto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**El camino más corto es un comando de terminal; no hay instalador de escritorio.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[mlflow.org](https://mlflow.org/)"
          },
          {
            "Opción": "Inicio rápido",
            "Cómo obtenerlo": "uvx mlflow server"
          },
          {
            "Opción": "pip",
            "Cómo obtenerlo": "pip install mlflow y después mlflow server"
          },
          {
            "Opción": "Docker Compose y Helm",
            "Cómo obtenerlo": "[Guía de autoalojamiento](https://mlflow.org/docs/latest/self-hosting/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/mlflow/mlflow)"
          },
          {
            "Opción": "Licencia",
            "Cómo obtenerlo": "Apache 2.0"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[Política de LF Projects](https://lfprojects.org/policies/privacy-policy/)"
          }
        ],
        "note": "La versión 3.19.0 requiere Python 3.11 o superior. Los servidores con base SQL necesitan actualizar la base: haz copia antes."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones y modelos locales",
        "content": [
          "**La lista sale de la documentación del proyecto.**"
        ],
        "items": [
          "Trazas basadas en OpenTelemetry, con captura automática para muchas bibliotecas LLM.",
          "Evaluación con métricas integradas, jueces LLM y tus propios evaluadores.",
          "Prompts versionados y una pasarela de IA compatible con OpenAI; Ollama figura como proveedor de la pasarela.",
          "El [trazado de Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) usa la integración de OpenAI: apunta el cliente a tu dirección local y activa el autologging.",
          "Para puntuar en local, elige un [modelo de Ollama](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) como juez; los proveedores directos no se pueden ejecutar desde la interfaz web."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Las trazas quedan en la base de datos que configures.** Incluyen prompts y respuestas, así que trátala como los datos originales.",
          "El texto sale de tu equipo cuando la app, un juez o un endpoint de la pasarela llaman a un modelo alojado. Los mantenedores dicen que la telemetría no lleva datos personales, prompts ni contenido de modelos, pero sí versión, sistema operativo y nombres de eventos. Consulta [Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Estos puntos proceden de la documentación; PromptQuorum no ha inspeccionado el tráfico de red."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es y para quién no",
        "items": [
          "**Encaja:** equipos que ya usan MLflow al entrenar modelos y quieren las trazas LLM en el mismo sitio.",
          "**Encaja:** desarrolladores que quieren un servidor Apache 2.0 sin edición de pago del propio software.",
          "**No encaja:** quien quiera una app de doble clic; la instalación presupone terminal y Python o Docker.",
          "**Cuidado:** no abras el puerto a la red sin [autenticación](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) y un proxy inverso o cortafuegos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Langfuse](/es/power-local-llm/langfuse-review)",
            "Plataformas": "Autoalojado",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Centrado en trazas LLM y prompts"
          },
          {
            "Aplicación": "[Agenta](/es/power-local-llm/agenta-review)",
            "Plataformas": "Autoalojado, web",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Agentes y prompts compartidos en equipo"
          },
          {
            "Aplicación": "[Torrix](/es/power-local-llm/torrix-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / código visible",
            "Diferencia principal": "Trazas de agentes con topes de gasto"
          },
          {
            "Aplicación": "[Kiln](/es/power-local-llm/kiln-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / mixta",
            "Diferencia principal": "App de escritorio para evaluaciones y fine-tuning"
          }
        ],
        "note": "Comprueba las condiciones actuales de cada proyecto; ninguno se ha probado frente a MLflow."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Trae MLflow una contraseña de administrador por defecto?",
            "a": "No. Con la autenticación activada, el primer arranque exige una contraseña de al menos 12 caracteres en MLFLOW_AUTH_ADMIN_PASSWORD o el servidor no arranca."
          },
          {
            "q": "¿Qué base de datos usa sin configurar nada?",
            "a": "SQLite en un archivo local. Las carpetas antiguas ./mlruns se siguen detectando, pero la política de seguridad indica que no reciben parches."
          },
          {
            "q": "¿Cuesta dinero el software?",
            "a": "No figura ningún plan de pago del proyecto abierto. Los servicios gestionados y las API de modelos los cobran sus proveedores."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "MLflow es una elección razonable si quieres un servidor gratuito para ejecuciones de ML y trazas LLM. Trata los valores por defecto como un uso individual: instala una versión actual, activa la autenticación antes de compartir, decide sobre la telemetría y elige un juez local si los datos no pueden salir de tu red."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[MLflow](https://mlflow.org/) — web del proyecto e inicio rápido",
          "[MLflow Security Policy](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) — autenticación por defecto y modelo de confianza",
          "[GHSA-26p8-2jq9-3vq9](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) — aviso crítico",
          "[MLflow Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/) — telemetría y desactivación",
          "[MLflow Authentication](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) — autenticación básica",
          "[MLflow Self-Hosting](https://mlflow.org/docs/latest/self-hosting/) — despliegue y almacenamiento",
          "[Tracing Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) — trazado de modelos locales",
          "[Judge models](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) — proveedores de jueces",
          "[MLflow 3.19.0](https://github.com/mlflow/mlflow/releases/tag/v3.19.0) — notas de la versión"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Langfuse](/es/power-local-llm/langfuse-review) — observabilidad LLM autoalojada.",
          "[Análisis de Agenta](/es/power-local-llm/agenta-review) — gestión de prompts y agentes.",
          "[Directorio de apps de IA local](/es/directory) — todas las herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "MLflow não pede login: confira antes de compartilhar",
    "seoTitle": "MLflow não pede login: confira antes de compartilhar",
    "intro": "O MLflow é uma plataforma de código aberto para rastrear, avaliar e gerenciar aplicações de LLM e modelos de machine learning, que você pode rodar na própria máquina. Esta análise se baseia no site do projeto, na documentação, no repositório no GitHub e em avisos de segurança publicados, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o MLflow.",
    "metaDescription": "O servidor MLflow não pergunta quem você é enquanto a autenticação está desligada. O que ajustar primeiro, o que a telemetria envia e como usar Ollama.",
    "twitterDescription": "O servidor MLflow não pergunta quem você é enquanto a autenticação está desligada. O que ajustar primeiro, o que a telemetria envia e como usar Ollama.",
    "audience": "Para desenvolvedores e equipes que querem rastros e avaliações de LLM no próprio servidor e precisam conhecer antes os padrões de segurança.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do MLflow",
    "targetKeywords": [
      "análise mlflow",
      "mlflow autenticação",
      "mlflow ollama",
      "mlflow self hosted",
      "desativar telemetria mlflow",
      "rastreamento llm mlflow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O MLflow registra rastros e avaliações de apps de LLM em um servidor que você mantém.** **Esse servidor não tem login até você ativar um: defina quem pode acessá-lo antes de gravar prompts reais.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Um servidor MLflow próprio é protegido por padrão?",
        "answer": "Não. A política de segurança diz que quem chama não é autenticado por padrão; a autenticação básica precisa ser ligada.",
        "bullets": [
          "Grátis sob Apache 2.0.",
          "Sobe com um comando, Python 3.11 ou mais novo.",
          "Rastreia modelos do Ollama."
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
        "label": "Antes de instalar o MLflow",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o MLflow?",
        "anchor": "what-is-mlflow"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos e modelos locais",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve e para quem não",
        "anchor": "who-should-use"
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
            "text": "O MLflow é uma plataforma gratuita que você hospeda para ver o que seu app de IA fez, pontuar respostas e versionar prompts e modelos."
          },
          {
            "type": "plain-terms",
            "text": "Você inicia um pequeno servidor web, acrescenta algumas linhas ao código e cada chamada ao modelo aparece no navegador."
          }
        ],
        "items": [
          "Manutenção: a versão 3.19.0 saiu em 21 de dezembro de 2026, portanto não há aviso de projeto parado.",
          "Escopo: rastreamento, avaliação, gestão de prompts, gateway de IA e o clássico acompanhamento de experimentos.",
          "Armazenamento: SQLite por padrão; PostgreSQL e armazenamento de objetos em instalações maiores.",
          "Projeto: uma série da LF Projects, estrutura da Linux Foundation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lido em 25 de dezembro de 2026; velocidade e qualidade das avaliações não foram medidas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o MLflow",
        "content": "**Três padrões importam mais do que qualquer recurso.**",
        "items": [
          "Sem autenticação: segundo a [política de segurança](https://github.com/mlflow/mlflow/blob/master/SECURITY.md), quem alcançar o servidor pode ler, alterar e apagar os dados.",
          "Atualize servidores antigos: um [aviso crítico](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) descreve execução remota de código em servidores sem autenticação da 3.12.0rc0 até antes da 3.17.0, corrigida na 3.17.0.",
          "A telemetria vem ligada: o MLflow de código aberto [coleta dados de uso anonimizados](https://mlflow.org/docs/latest/community/usage-tracking/), a menos que você defina MLFLOW_DISABLE_TELEMETRY=true ou DO_NOT_TRACK=true.",
          "Os juízes não são locais se você não escolher: fora do Databricks, o [modelo juiz padrão](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) é da OpenAI."
        ],
        "note": "A PromptQuorum não reproduziu a falha."
      },
      "overview": {
        "id": "what-is-mlflow",
        "title": "O que é o MLflow?",
        "content": [
          "**O MLflow começou como registro de experimentos de machine learning e hoje também cobre LLMs e agentes.** Um servidor guarda rastros, execuções, prompts e modelos registrados e os mostra em uma interface web.",
          "O código está em [mlflow/mlflow](https://github.com/mlflow/mlflow) sob Apache 2.0 e o site do projeto é [mlflow.org](https://mlflow.org/). Provedores de nuvem vendem MLflow gerenciado; esta análise trata do servidor aberto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O caminho mais curto é um comando no terminal; não há instalador para desktop.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[mlflow.org](https://mlflow.org/)"
          },
          {
            "Opção": "Início rápido",
            "Como obter": "uvx mlflow server"
          },
          {
            "Opção": "pip",
            "Como obter": "pip install mlflow e depois mlflow server"
          },
          {
            "Opção": "Docker Compose e Helm",
            "Como obter": "[Guia de auto-hospedagem](https://mlflow.org/docs/latest/self-hosting/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/mlflow/mlflow)"
          },
          {
            "Opção": "Licença",
            "Como obter": "Apache 2.0"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Política da LF Projects](https://lfprojects.org/policies/privacy-policy/)"
          }
        ],
        "note": "A versão 3.19.0 exige Python 3.11 ou mais novo. Servidores com banco SQL precisam atualizar o banco, então faça backup antes."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos e modelos locais",
        "content": [
          "**A lista vem da documentação do projeto.**"
        ],
        "items": [
          "Rastreamento baseado em OpenTelemetry, com captura automática para muitas bibliotecas de LLM.",
          "Avaliação com métricas prontas, juízes LLM e avaliadores próprios.",
          "Prompts versionados e um gateway de IA compatível com OpenAI; o Ollama aparece como provedor do gateway.",
          "O [rastreamento do Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) usa a integração da OpenAI: aponte o cliente para o endereço local e ligue o autologging.",
          "Para pontuar localmente, escolha um [modelo do Ollama](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) como juiz; provedores diretos não rodam pela interface web."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Os rastros ficam no banco que você configurar.** Eles contêm prompts e respostas; trate o banco como os dados originais.",
          "O texto sai da sua máquina quando o app, um juiz ou um endpoint do gateway chama um modelo hospedado. Os mantenedores afirmam que a telemetria não tem dados pessoais, prompts nem conteúdo de modelos, mas inclui versão, sistema operacional e nomes de eventos. Veja [Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esses pontos vêm da documentação; a PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve e para quem não",
        "items": [
          "**Serve:** equipes que já usam MLflow no treinamento e querem os rastros de LLM no mesmo lugar.",
          "**Serve:** desenvolvedores que querem um servidor Apache 2.0 sem edição paga do próprio software.",
          "**Não serve:** quem quer um app de duplo clique; a instalação pressupõe terminal e Python ou Docker.",
          "**Atenção:** não abra a porta na rede sem [autenticação](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) e proxy reverso ou firewall."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Langfuse](/pt/power-local-llm/langfuse-review)",
            "Plataformas": "Auto-hospedado",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Voltado a rastros de LLM e prompts"
          },
          {
            "Aplicativo": "[Agenta](/pt/power-local-llm/agenta-review)",
            "Plataformas": "Auto-hospedado, web",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Agentes e prompts compartilhados em equipe"
          },
          {
            "Aplicativo": "[Torrix](/pt/power-local-llm/torrix-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / código visível",
            "Principal diferença": "Rastros de agentes com limite de gasto"
          },
          {
            "Aplicativo": "[Kiln](/pt/power-local-llm/kiln-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / mista",
            "Principal diferença": "App de desktop para avaliações e fine-tuning"
          }
        ],
        "note": "Confira as condições atuais de cada projeto; nenhum foi testado contra o MLflow."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Existe senha padrão de administrador?",
            "a": "Não. Com a autenticação ativada, a primeira execução exige uma senha de pelo menos 12 caracteres em MLFLOW_AUTH_ADMIN_PASSWORD, ou o servidor não sobe."
          },
          {
            "q": "Qual banco é usado sem configuração?",
            "a": "SQLite em um arquivo local. Pastas antigas ./mlruns ainda são detectadas, mas a política de segurança diz que esse armazenamento não recebe correções."
          },
          {
            "q": "O software é pago?",
            "a": "Não há plano pago do projeto aberto. Serviços gerenciados e APIs de modelos são cobrados pelos respectivos provedores."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O MLflow é uma escolha sensata para quem quer um servidor gratuito para execuções de ML e rastros de LLM. Trate os padrões como uso individual: instale uma versão atual, ligue a autenticação antes de compartilhar, decida sobre a telemetria e indique um juiz local se os dados não puderem sair da sua rede."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[MLflow](https://mlflow.org/) — site do projeto e início rápido",
          "[MLflow Security Policy](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) — autenticação padrão e modelo de confiança",
          "[GHSA-26p8-2jq9-3vq9](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) — aviso crítico",
          "[MLflow Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/) — telemetria e desativação",
          "[MLflow Authentication](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) — autenticação básica",
          "[MLflow Self-Hosting](https://mlflow.org/docs/latest/self-hosting/) — implantação e armazenamento",
          "[Tracing Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) — rastreamento de modelos locais",
          "[Judge models](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) — provedores de juízes",
          "[MLflow 3.19.0](https://github.com/mlflow/mlflow/releases/tag/v3.19.0) — notas da versão"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Langfuse](/pt/power-local-llm/langfuse-review) — observabilidade de LLM auto-hospedada.",
          "[Análise do Agenta](/pt/power-local-llm/agenta-review) — gestão de prompts e agentes.",
          "[Diretório de apps de IA local](/pt/directory) — todas as ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "MLflowは初期状態で認証なし：共有前の確認点",
    "seoTitle": "MLflowは初期状態で認証なし：共有前の確認点",
    "intro": "MLflowは、LLMアプリと機械学習モデルのトレース、評価、管理を行うオープンソース基盤で、自分のマシンで動かせます。本記事は公式サイト、ドキュメント、GitHubリポジトリ、公開されたセキュリティ勧告を2026年12月25日に読んでまとめたもので、PromptQuorumはMLflowをインストールも検証もしていません。",
    "metaDescription": "MLflowサーバーは認証を有効にしない限り利用者を確認しません。公開前に設定すべき点、テレメトリで送られる情報、Ollamaのローカルモデルを使う方法をまとめます。",
    "twitterDescription": "MLflowサーバーは認証を有効にしない限り利用者を確認しません。公開前に設定すべき点、テレメトリで送られる情報、Ollamaのローカルモデルを使う方法をまとめます。",
    "audience": "自前のサーバーでLLMのトレースと評価を行いたい開発者・チーム向け。初期設定の注意点を先に知りたい人向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MLflowレビュー",
    "targetKeywords": [
      "mlflow レビュー",
      "mlflow 認証",
      "mlflow ollama",
      "mlflow セルフホスト",
      "mlflow テレメトリ 無効化",
      "mlflow llm トレース"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MLflowは、自分で運用するサーバーにLLMアプリのトレースと評価を記録します。** **このサーバーは認証を有効にするまでログインがないため、実際のプロンプトを記録する前にアクセス範囲を決めてください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "セルフホストしたMLflowサーバーは初期状態で保護されますか？",
        "answer": "いいえ。セキュリティポリシーによると、初期状態では呼び出し元を認証しません。Basic認証は自分で有効にします。",
        "bullets": [
          "Apache 2.0で無料。",
          "コマンド1つで起動、Python 3.11以上。",
          "Ollamaのモデルをトレース可能。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "MLflowを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "MLflowとは",
        "anchor": "what-is-mlflow"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能とローカルモデル",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人・向かない人",
        "anchor": "who-should-use"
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
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "参考資料",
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
            "text": "MLflowは、AIアプリの動作を確認し、回答を採点し、プロンプトやモデルを版管理できる無料のセルフホスト基盤です。"
          },
          {
            "type": "plain-terms",
            "text": "小さなWebサーバーを起動し、コードに数行足すと、モデル呼び出しがブラウザに表示されます。"
          }
        ],
        "items": [
          "保守状況：バージョン3.19.0は2026年12月21日公開のため、放置プロジェクトの警告は対象外です。",
          "範囲：トレース、評価、プロンプト管理、AIゲートウェイ、従来の実験管理。",
          "保存先：初期設定はSQLite。大規模構成ではPostgreSQLとオブジェクトストレージ。",
          "運営：Linux Foundationの枠組みであるLF Projectsのシリーズ。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日時点の情報で、速度や評価品質は検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "MLflowを入れる前に",
        "content": "**機能より先に確認したい初期設定が3つあります。**",
        "items": [
          "認証なし：[セキュリティポリシー](https://github.com/mlflow/mlflow/blob/master/SECURITY.md)によると、サーバーに到達できる人は誰でもデータを閲覧・変更・削除できます。",
          "古いサーバーは更新を：[重大な勧告](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9)は、3.12.0rc0以上3.17.0未満の認証なしサーバーでのリモートコード実行を説明しています。3.17.0で修正済みです。",
          "テレメトリは有効：オープンソース版は[匿名化した利用データを収集](https://mlflow.org/docs/latest/community/usage-tracking/)します。MLFLOW_DISABLE_TELEMETRY=trueかDO_NOT_TRACK=trueで停止できます。",
          "評価モデルは指定しないとローカルになりません：Databricks以外の[既定の評価モデル](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx)はOpenAIのモデルです。"
        ],
        "note": "PromptQuorumは脆弱性を再現していません。"
      },
      "overview": {
        "id": "what-is-mlflow",
        "title": "MLflowとは",
        "content": [
          "**MLflowは機械学習の実験管理から始まり、現在はLLMやエージェントにも対応します。** トラッキングサーバーがトレース、実行、プロンプト、登録モデルを保存し、Web画面に表示します。",
          "コードはApache 2.0で[mlflow/mlflow](https://github.com/mlflow/mlflow)に公開され、公式サイトは[mlflow.org](https://mlflow.org/)です。クラウド各社のマネージド版もありますが、本記事はオープンソース版を扱います。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**最短はターミナルでのコマンド1つで、デスクトップ用インストーラーはありません。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[mlflow.org](https://mlflow.org/)"
          },
          {
            "項目": "クイックスタート",
            "入手方法": "uvx mlflow server"
          },
          {
            "項目": "pip",
            "入手方法": "pip install mlflow の後に mlflow server"
          },
          {
            "項目": "Docker ComposeとHelm",
            "入手方法": "[セルフホストガイド](https://mlflow.org/docs/latest/self-hosting/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/mlflow/mlflow)"
          },
          {
            "項目": "ライセンス",
            "入手方法": "Apache 2.0"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[LF Projectsのポリシー](https://lfprojects.org/policies/privacy-policy/)"
          }
        ],
        "note": "3.19.0はPython 3.11以上が必要です。SQLデータベースを使うサーバーは移行作業があるため、先にバックアップしてください。"
      },
      "features": {
        "id": "key-features",
        "title": "機能とローカルモデル",
        "content": [
          "**以下は公式ドキュメントに基づきます。**"
        ],
        "items": [
          "OpenTelemetryベースのトレースで、多くのLLMライブラリを自動記録。",
          "組み込み指標、LLM評価者、独自スコアラーによる評価。",
          "プロンプトの版管理とOpenAI互換のAIゲートウェイ。Ollamaもゲートウェイの提供元に含まれます。",
          "[Ollamaのトレース](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/)はOpenAI連携を利用します。接続先をローカルにして自動記録を有効にします。",
          "ローカルで採点するには評価モデルに[Ollamaのモデル](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx)を指定します。直接指定した提供元はWeb画面から実行できません。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**トレースは設定したデータベースに残ります。** プロンプトと回答を含むため、元データと同じ扱いが必要です。",
          "アプリ、評価モデル、ゲートウェイがクラウドのモデルを呼ぶと、テキストは外部に送られます。開発チームは、テレメトリに個人情報、プロンプト、モデルの内容は含まれず、バージョン、OS、イベント名などを含むと説明しています。詳細は[Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/)を参照してください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ドキュメントに基づく説明で、通信内容は調査していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人・向かない人",
        "items": [
          "**向いている：** モデル学習ですでにMLflowを使い、LLMのトレースも一か所にまとめたいチーム。",
          "**向いている：** ソフト本体に有料版がないApache 2.0のサーバーを求める開発者。",
          "**向かない：** ダブルクリックで使いたい人。端末とPythonかDockerが前提です。",
          "**注意：** [認証](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/)とリバースプロキシやファイアウォールなしでネットワークに公開しないでください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Langfuse](/ja/power-local-llm/langfuse-review)",
            "対応環境": "セルフホスト",
            "価格 / ライセンス": "フリーミアム / MITコア",
            "主な違い": "LLMのトレースとプロンプトが中心"
          },
          {
            "アプリ": "[Agenta](/ja/power-local-llm/agenta-review)",
            "対応環境": "セルフホスト、Web",
            "価格 / ライセンス": "フリーミアム / MITコア",
            "主な違い": "チームで共有するエージェントとプロンプト"
          },
          {
            "アプリ": "[Torrix](/ja/power-local-llm/torrix-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "フリーミアム / ソース公開型",
            "主な違い": "支出上限付きのエージェント追跡"
          },
          {
            "アプリ": "[Kiln](/ja/power-local-llm/kiln-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "フリーミアム / 混在",
            "主な違い": "評価とファインチューニング用デスクトップアプリ"
          }
        ],
        "note": "各プロジェクトの最新条件を確認してください。MLflowとの比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "管理者の初期パスワードはありますか？",
            "a": "ありません。認証を有効にした初回起動では、MLFLOW_AUTH_ADMIN_PASSWORDに12文字以上を設定しないと起動しません。"
          },
          {
            "q": "設定なしではどのデータベースを使いますか？",
            "a": "ローカルファイルのSQLiteです。以前の./mlrunsも検出されますが、セキュリティ修正の対象外とされています。"
          },
          {
            "q": "ソフトは有料ですか？",
            "a": "オープンソース版の有料プランは掲載されていません。マネージドサービスやモデルAPIは各社が課金します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "従来のML実行記録とLLMトレースを無料の1台のサーバーにまとめたいなら、MLflowは妥当な選択肢です。初期設定は個人利用向けと考え、最新版への更新、共有前の認証有効化、テレメトリの判断、データを外に出せない場合のローカル評価モデル指定を行ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "参考資料",
        "items": [
          "[MLflow](https://mlflow.org/) — 公式サイトとクイックスタート",
          "[MLflow Security Policy](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) — 既定の認証と信頼モデル",
          "[GHSA-26p8-2jq9-3vq9](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) — 重大な勧告",
          "[MLflow Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/) — テレメトリと停止方法",
          "[MLflow Authentication](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) — Basic認証",
          "[MLflow Self-Hosting](https://mlflow.org/docs/latest/self-hosting/) — 構成と保存先",
          "[Tracing Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) — ローカルモデルのトレース",
          "[Judge models](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) — 評価モデルの提供元",
          "[MLflow 3.19.0](https://github.com/mlflow/mlflow/releases/tag/v3.19.0) — リリースノート"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Langfuseレビュー](/ja/power-local-llm/langfuse-review) — セルフホストできるLLM可観測性。",
          "[Agentaレビュー](/ja/power-local-llm/agenta-review) — プロンプトとエージェント管理。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "MLflow 默认无需登录：团队共享前先检查这几项",
    "seoTitle": "MLflow 默认无需登录：团队共享前先检查这几项",
    "intro": "MLflow 是一个开源平台，用于追踪、评估和管理 LLM 应用与机器学习模型，可以在自己的电脑上运行。本文依据项目官网、文档、GitHub 仓库和公开的安全公告整理，阅读日期为2026年12月25日；PromptQuorum 未安装也未测试 MLflow。",
    "metaDescription": "MLflow 服务器在未开启认证时不会核实访问者身份。本文说明上线前应先设置什么、遥测会发送哪些信息，以及如何接入本地 Ollama 模型进行追踪和评分。",
    "twitterDescription": "MLflow 服务器在未开启认证时不会核实访问者身份。本文说明上线前应先设置什么、遥测会发送哪些信息，以及如何接入本地 Ollama 模型进行追踪和评分。",
    "audience": "适合想在自有服务器上做 LLM 追踪和评估、并希望先了解安全与数据默认设置的开发者和团队。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MLflow 评测",
    "targetKeywords": [
      "mlflow 评测",
      "mlflow 认证",
      "mlflow ollama",
      "mlflow 自托管",
      "关闭 mlflow 遥测",
      "mlflow llm 追踪"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MLflow 在你自己运行的服务器上记录 LLM 应用的追踪和评估。** **该服务器在启用认证前没有登录，请在记录真实提示词之前确定谁能访问它。**",
    "quickAnswerTop": {
      "zh": {
        "question": "自托管的 MLflow 服务器默认有保护吗？",
        "answer": "没有。安全策略说明默认不对调用方做认证，基本认证需要你自行开启。",
        "bullets": [
          "Apache 2.0 许可，免费。",
          "一条命令启动，需 Python 3.11 及以上。",
          "可追踪 Ollama 模型。"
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
        "label": "安装 MLflow 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "MLflow 是什么？",
        "anchor": "what-is-mlflow"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能与本地模型",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合与不适合的人群",
        "anchor": "who-should-use"
      },
      {
        "label": "竞品与替代方案",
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
        "label": "参考来源",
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
            "text": "MLflow 是一个免费的自托管平台，用来查看 AI 应用做了什么、给回答打分，并管理提示词和模型版本。"
          },
          {
            "type": "plain-terms",
            "text": "启动一个小型网页服务器，在代码里加几行，每次模型调用都会显示在浏览器中。"
          }
        ],
        "items": [
          "维护状态：3.19.0 版于2026年12月21日发布，因此不需要停更警告。",
          "功能范围：追踪、评估、提示词管理、AI 网关和传统实验跟踪。",
          "存储：默认使用 SQLite，大型部署可用 PostgreSQL 和对象存储。",
          "项目归属：LF Projects 旗下系列项目，即 Linux 基金会的架构。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "信息读取于2026年12月25日，未评估速度和评分质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 MLflow 之前",
        "content": "**有三项默认设置比任何功能都重要。**",
        "items": [
          "没有认证：[安全策略](https://github.com/mlflow/mlflow/blob/master/SECURITY.md)说明，任何能访问服务器的人都可以读取、修改和删除其中的数据。",
          "旧版本需升级：一份[严重级别公告](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9)描述了 3.12.0rc0 至 3.17.0 之前版本的无认证服务器存在远程代码执行，3.17.0 已修复。",
          "遥测默认开启：开源版 MLflow 会[收集匿名使用数据](https://mlflow.org/docs/latest/community/usage-tracking/)，设置 MLFLOW_DISABLE_TELEMETRY=true 或 DO_NOT_TRACK=true 可关闭。",
          "评判模型默认不是本地的：在 Databricks 之外，[默认评判模型](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx)是 OpenAI 模型。"
        ],
        "note": "PromptQuorum 未复现该漏洞。"
      },
      "overview": {
        "id": "what-is-mlflow",
        "title": "MLflow 是什么？",
        "content": [
          "**MLflow 最初用于机器学习实验跟踪，如今也覆盖 LLM 和智能体。** 跟踪服务器保存追踪、运行、提示词和注册模型，并在网页界面中展示。",
          "代码以 Apache 2.0 发布在 [mlflow/mlflow](https://github.com/mlflow/mlflow)，官网是 [mlflow.org](https://mlflow.org/)。云厂商也提供托管版，本文只讨论开源服务器。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**最短路径是一条终端命令，没有桌面安装程序。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[mlflow.org](https://mlflow.org/)"
          },
          {
            "项目": "快速开始",
            "获取方式": "uvx mlflow server"
          },
          {
            "项目": "pip",
            "获取方式": "pip install mlflow，然后 mlflow server"
          },
          {
            "项目": "Docker Compose 与 Helm",
            "获取方式": "[自托管指南](https://mlflow.org/docs/latest/self-hosting/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/mlflow/mlflow)"
          },
          {
            "项目": "许可证",
            "获取方式": "Apache 2.0"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[LF Projects 隐私政策](https://lfprojects.org/policies/privacy-policy/)"
          }
        ],
        "note": "3.19.0 版要求 Python 3.11 及以上。使用 SQL 数据库的服务器需要升级数据库，请先备份。"
      },
      "features": {
        "id": "key-features",
        "title": "功能与本地模型",
        "content": [
          "**以下内容来自项目文档。**"
        ],
        "items": [
          "基于 OpenTelemetry 的追踪，可自动记录多种 LLM 库。",
          "使用内置指标、LLM 评判和自定义评分器进行评估。",
          "提示词版本管理和兼容 OpenAI 的 AI 网关；Ollama 是网关支持的提供方之一。",
          "[Ollama 追踪](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/)通过 OpenAI 集成实现：把客户端指向本地地址并开启自动记录。",
          "本地评分时，把评判模型设为 [Ollama 模型](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx)；直连提供方无法从网页界面运行。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**追踪数据保存在你配置的数据库中。** 其中包含提示词和回答，应按原始数据的标准保护。",
          "当应用、评判模型或网关端点调用云端模型时，文本会离开本机。维护者表示遥测不含个人数据、提示词或模型内容，但包含版本、操作系统和事件名称。详见 [Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/)。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上依据文档整理，未检查实际网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合与不适合的人群",
        "items": [
          "**适合：** 已在模型训练中使用 MLflow、希望在同一处查看 LLM 追踪的团队。",
          "**适合：** 想要一个软件本身没有付费版的 Apache 2.0 服务器的开发者。",
          "**不适合：** 想双击即用的人；安装需要终端以及 Python 或 Docker。",
          "**注意：** 未启用[认证](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/)并配置反向代理或防火墙前，不要向网络开放端口。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Langfuse](/zh/power-local-llm/langfuse-review)",
            "平台": "自托管",
            "价格 / 许可证": "免费增值 / MIT 核心",
            "主要区别": "聚焦 LLM 追踪与提示词"
          },
          {
            "应用": "[Agenta](/zh/power-local-llm/agenta-review)",
            "平台": "自托管、网页",
            "价格 / 许可证": "免费增值 / MIT 核心",
            "主要区别": "团队共享智能体与提示词"
          },
          {
            "应用": "[Torrix](/zh/power-local-llm/torrix-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费增值 / 源码可见",
            "主要区别": "带支出上限的智能体追踪"
          },
          {
            "应用": "[Kiln](/zh/power-local-llm/kiln-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费增值 / 混合",
            "主要区别": "用于评估和微调的桌面应用"
          }
        ],
        "note": "请以各项目当前条款为准；未与 MLflow 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "有默认的管理员密码吗？",
            "a": "没有。开启认证后，首次启动必须在 MLFLOW_AUTH_ADMIN_PASSWORD 中设置至少12个字符的密码，否则服务器拒绝启动。"
          },
          {
            "q": "不做配置时使用什么数据库？",
            "a": "本地文件形式的 SQLite。旧的 ./mlruns 目录仍会被识别，但安全策略说明该存储不再获得安全修复。"
          },
          {
            "q": "软件收费吗？",
            "a": "开源项目没有列出付费版本。托管服务和模型 API 由各自提供商收费。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果希望用一个免费服务器同时管理传统机器学习运行和 LLM 追踪，MLflow 是合理的选择。请把默认设置视为单人使用：升级到当前版本，共享前开启认证，决定是否保留遥测，数据不能外传时指定本地评判模型。"
      },
      "sources": {
        "id": "sources",
        "title": "参考来源",
        "items": [
          "[MLflow](https://mlflow.org/) — 官网与快速开始",
          "[MLflow Security Policy](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) — 默认认证与信任模型",
          "[GHSA-26p8-2jq9-3vq9](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) — 严重级别公告",
          "[MLflow Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/) — 遥测与关闭方法",
          "[MLflow Authentication](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) — 基本认证",
          "[MLflow Self-Hosting](https://mlflow.org/docs/latest/self-hosting/) — 部署方式与存储",
          "[Tracing Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) — 本地模型追踪",
          "[Judge models](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) — 评判模型提供方",
          "[MLflow 3.19.0](https://github.com/mlflow/mlflow/releases/tag/v3.19.0) — 版本说明"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Langfuse 评测](/zh/power-local-llm/langfuse-review) — 可自托管的 LLM 可观测性工具。",
          "[Agenta 评测](/zh/power-local-llm/agenta-review) — 提示词与智能体管理。",
          "[本地 AI 应用目录](/zh/directory) — 本地 AI 工具总览。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "MLflow بلا تسجيل دخول افتراضيًا: تحقّق قبل المشاركة",
    "seoTitle": "MLflow بلا تسجيل دخول افتراضيًا: تحقّق قبل المشاركة",
    "intro": "MLflow منصة مفتوحة المصدر لتتبع تطبيقات LLM ونماذج تعلم الآلة وتقييمها وإدارتها، ويمكن تشغيلها على جهازك. تستند هذه المراجعة إلى موقع المشروع ووثائقه ومستودع GitHub والتنبيهات الأمنية المنشورة، وقد قُرئت في 25 ديسمبر 2026؛ لم تقم PromptQuorum بتثبيت MLflow أو اختباره.",
    "metaDescription": "لا يتحقق خادم MLflow من هوية المتصل ما لم تفعّل المصادقة. إليك ما يجب ضبطه أولًا وما ترسله بيانات القياس وكيف تستخدم نماذج Ollama المحلية.",
    "twitterDescription": "لا يتحقق خادم MLflow من هوية المتصل ما لم تفعّل المصادقة. إليك ما يجب ضبطه أولًا وما ترسله بيانات القياس وكيف تستخدم نماذج Ollama المحلية.",
    "audience": "للمطورين والفرق الذين يريدون تتبعًا وتقييمًا لتطبيقات LLM على خادمهم ومعرفة الإعدادات الافتراضية أولًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة MLflow",
    "targetKeywords": [
      "مراجعة mlflow",
      "مصادقة mlflow",
      "mlflow ollama",
      "استضافة mlflow ذاتيًا",
      "تعطيل قياس mlflow",
      "تتبع llm mlflow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يسجّل MLflow آثار التنفيذ والتقييمات لتطبيقات LLM على خادم تديره بنفسك.** **ولا يوجد تسجيل دخول على هذا الخادم حتى تفعّله، فحدّد من يمكنه الوصول قبل تسجيل أوامر حقيقية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل خادم MLflow المستضاف ذاتيًا محمي افتراضيًا؟",
        "answer": "لا. تنص سياسة الأمان على أنه لا يصادق المتصلين افتراضيًا، والمصادقة الأساسية خيار عليك تفعيله.",
        "bullets": [
          "مجاني بترخيص Apache 2.0.",
          "يبدأ بأمر واحد مع Python 3.11 أو أحدث.",
          "يمكنه تتبع نماذج Ollama."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت MLflow",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو MLflow؟",
        "anchor": "what-is-mlflow"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات والنماذج المحلية",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب ولمن لا يناسب",
        "anchor": "who-should-use"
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
            "text": "MLflow منصة مجانية تستضيفها بنفسك لمعرفة ما فعله تطبيق الذكاء الاصطناعي وتقييم إجاباته وحفظ إصدارات الأوامر والنماذج."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل خادم ويب صغيرًا وتضيف بضعة أسطر إلى شيفرتك فيظهر كل استدعاء للنموذج في المتصفح."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 3.19.0 في 21 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "النطاق: التتبع والتقييم وإدارة الأوامر وبوابة AI وتتبع التجارب التقليدي.",
          "التخزين: SQLite افتراضيًا، وPostgreSQL وتخزين الكائنات للإعدادات الأكبر.",
          "المشروع: سلسلة ضمن LF Projects التابعة لهيكل Linux Foundation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قُرئت المعلومات في 25 ديسمبر 2026، ولم تُقيَّم السرعة أو جودة التقييم."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت MLflow",
        "content": "**ثلاثة إعدادات افتراضية أهم من أي ميزة.**",
        "items": [
          "لا توجد مصادقة: وفق [سياسة الأمان](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) يستطيع كل من يصل إلى الخادم قراءة بياناته وتعديلها وحذفها.",
          "حدّث الخوادم القديمة: يصف [تنبيه حرج](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) تنفيذ شيفرة عن بُعد على الخوادم غير المصادَقة من 3.12.0rc0 إلى ما قبل 3.17.0، وقد أُصلح في 3.17.0.",
          "القياس عن بُعد مفعّل: يجمع MLflow مفتوح المصدر [بيانات استخدام مجهّلة](https://mlflow.org/docs/latest/community/usage-tracking/) ما لم تضبط MLFLOW_DISABLE_TELEMETRY=true أو DO_NOT_TRACK=true.",
          "نماذج التحكيم ليست محلية إلا إذا اخترت ذلك: خارج Databricks يكون [نموذج التحكيم الافتراضي](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) من OpenAI."
        ],
        "note": "لم تُعِد PromptQuorum إنتاج الثغرة."
      },
      "overview": {
        "id": "what-is-mlflow",
        "title": "ما هو MLflow؟",
        "content": [
          "**بدأ MLflow أداةً لتتبع تجارب تعلم الآلة وصار يغطي أيضًا نماذج LLM والوكلاء.** يحفظ خادم التتبع الآثار وعمليات التشغيل والأوامر والنماذج المسجّلة ويعرضها في واجهة ويب.",
          "الشيفرة منشورة بترخيص Apache 2.0 في [mlflow/mlflow](https://github.com/mlflow/mlflow) وموقع المشروع [mlflow.org](https://mlflow.org/). تبيع شركات سحابية نسخًا مُدارة، وتتناول هذه المراجعة الخادم مفتوح المصدر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**أقصر طريق أمر واحد في الطرفية، ولا يوجد مثبّت لسطح المكتب.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[mlflow.org](https://mlflow.org/)"
          },
          {
            "الخيار": "البدء السريع",
            "طريقة الحصول عليه": "uvx mlflow server"
          },
          {
            "الخيار": "pip",
            "طريقة الحصول عليه": "pip install mlflow ثم mlflow server"
          },
          {
            "الخيار": "Docker Compose وHelm",
            "طريقة الحصول عليه": "[دليل الاستضافة الذاتية](https://mlflow.org/docs/latest/self-hosting/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/mlflow/mlflow)"
          },
          {
            "الخيار": "الترخيص",
            "طريقة الحصول عليه": "Apache 2.0"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[سياسة LF Projects](https://lfprojects.org/policies/privacy-policy/)"
          }
        ],
        "note": "يتطلب الإصدار 3.19.0 لغة Python 3.11 أو أحدث. الخوادم المعتمدة على SQL تحتاج ترقية قاعدة البيانات، فخذ نسخة احتياطية أولًا."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات والنماذج المحلية",
        "content": [
          "**القائمة التالية مأخوذة من وثائق المشروع.**"
        ],
        "items": [
          "تتبع قائم على OpenTelemetry مع التقاط تلقائي لكثير من مكتبات LLM.",
          "تقييم بمقاييس مدمجة ونماذج تحكيم ومقيِّمين خاصين بك.",
          "إدارة إصدارات الأوامر وبوابة AI متوافقة مع OpenAI، وOllama من مزوّدي البوابة المذكورين.",
          "يعمل [تتبع Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) عبر تكامل OpenAI: وجّه العميل إلى العنوان المحلي وفعّل التسجيل التلقائي.",
          "للتقييم محليًا اختر [نموذج Ollama](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) حَكَمًا، ولا يمكن تشغيل المزوّدين المباشرين من واجهة الويب."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تبقى الآثار في قاعدة البيانات التي تضبطها.** وهي تحتوي على الأوامر والردود، فعاملها كالبيانات الأصلية.",
          "يغادر النص جهازك عندما يستدعي التطبيق أو نموذج التحكيم أو نقطة البوابة نموذجًا مستضافًا. يذكر القائمون على المشروع أن القياس لا يتضمن بيانات شخصية أو أوامر أو محتوى نماذج، لكنه يشمل الإصدار ونظام التشغيل وأسماء الأحداث. راجع [Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه النقاط من الوثائق، ولم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب ولمن لا يناسب",
        "items": [
          "**مناسب:** للفرق التي تستخدم MLflow في تدريب النماذج وتريد آثار LLM في المكان نفسه.",
          "**مناسب:** للمطورين الذين يريدون خادمًا بترخيص Apache 2.0 دون نسخة مدفوعة من البرنامج نفسه.",
          "**غير مناسب:** لمن يريد تطبيقًا بنقرتين؛ فالإعداد يفترض طرفية وPython أو Docker.",
          "**تنبيه:** لا تفتح المنفذ للشبكة دون [مصادقة](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) ووكيل عكسي أو جدار ناري."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Langfuse](/ar/power-local-llm/langfuse-review)",
            "المنصات": "مستضاف ذاتيًا",
            "السعر / الترخيص": "مجاني جزئيًا / نواة MIT",
            "الفرق الرئيسي": "يركز على آثار LLM والأوامر"
          },
          {
            "التطبيق": "[Agenta](/ar/power-local-llm/agenta-review)",
            "المنصات": "مستضاف ذاتيًا، ويب",
            "السعر / الترخيص": "مجاني جزئيًا / نواة MIT",
            "الفرق الرئيسي": "وكلاء وأوامر مشتركة للفرق"
          },
          {
            "التطبيق": "[Torrix](/ar/power-local-llm/torrix-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / شيفرة متاحة",
            "الفرق الرئيسي": "تتبع الوكلاء مع حدود للإنفاق"
          },
          {
            "التطبيق": "[Kiln](/ar/power-local-llm/kiln-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / مختلط",
            "الفرق الرئيسي": "تطبيق مكتبي للتقييم والضبط الدقيق"
          }
        ],
        "note": "تحقّق من الشروط الحالية لكل مشروع، فلم يُختبر أي منها مقابل MLflow."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل توجد كلمة مرور افتراضية للمدير؟",
            "a": "لا. عند تفعيل المصادقة يتطلب التشغيل الأول كلمة مرور من 12 حرفًا على الأقل في MLFLOW_AUTH_ADMIN_PASSWORD وإلا رفض الخادم العمل."
          },
          {
            "q": "ما قاعدة البيانات المستخدمة دون إعداد؟",
            "a": "SQLite في ملف محلي. ما زالت مجلدات ./mlruns القديمة تُكتشف، لكن سياسة الأمان تنص على أنها لا تتلقى إصلاحات أمنية."
          },
          {
            "q": "هل البرنامج مدفوع؟",
            "a": "لا توجد فئة مدفوعة للمشروع مفتوح المصدر. الخدمات المُدارة وواجهات النماذج يحاسب عليها مزوّدوها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "MLflow خيار معقول إذا أردت خادمًا مجانيًا يجمع تشغيلات تعلم الآلة وآثار LLM. تعامل مع الإعدادات الافتراضية على أنها لمستخدم واحد: ثبّت إصدارًا حديثًا، وفعّل المصادقة قبل المشاركة، وقرّر بشأن القياس، واختر نموذج تحكيم محليًا إذا وجب بقاء البيانات في شبكتك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[MLflow](https://mlflow.org/) — موقع المشروع والبدء السريع",
          "[MLflow Security Policy](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) — المصادقة الافتراضية ونموذج الثقة",
          "[GHSA-26p8-2jq9-3vq9](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) — التنبيه الحرج",
          "[MLflow Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/) — القياس عن بُعد وتعطيله",
          "[MLflow Authentication](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) — المصادقة الأساسية",
          "[MLflow Self-Hosting](https://mlflow.org/docs/latest/self-hosting/) — خيارات النشر والتخزين",
          "[Tracing Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) — تتبع النماذج المحلية",
          "[Judge models](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) — مزوّدو نماذج التحكيم",
          "[MLflow 3.19.0](https://github.com/mlflow/mlflow/releases/tag/v3.19.0) — ملاحظات الإصدار"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Langfuse](/ar/power-local-llm/langfuse-review) — مراقبة LLM باستضافة ذاتية.",
          "[مراجعة Agenta](/ar/power-local-llm/agenta-review) — إدارة الأوامر والوكلاء.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "MLflow는 기본 로그인 없음: 공유 전 확인할 것",
    "seoTitle": "MLflow는 기본 로그인 없음: 공유 전 확인할 것",
    "intro": "MLflow는 LLM 애플리케이션과 머신러닝 모델을 추적·평가·관리하는 오픈소스 플랫폼으로, 자신의 컴퓨터에서 실행할 수 있습니다. 이 리뷰는 프로젝트 웹사이트, 문서, GitHub 저장소, 공개된 보안 권고를 2026년 12월 25일에 읽고 작성했으며, PromptQuorum은 MLflow를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "MLflow 서버는 인증을 켜기 전까지 접속자를 확인하지 않습니다. 먼저 설정할 항목, 텔레메트리가 보내는 정보, 로컬 Ollama 모델 연결 방법을 정리했습니다.",
    "twitterDescription": "MLflow 서버는 인증을 켜기 전까지 접속자를 확인하지 않습니다. 먼저 설정할 항목, 텔레메트리가 보내는 정보, 로컬 Ollama 모델 연결 방법을 정리했습니다.",
    "audience": "자체 서버에서 LLM 추적과 평가를 하려는 개발자와 팀 가운데 보안과 데이터 기본값을 먼저 알고 싶은 분을 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MLflow 리뷰",
    "targetKeywords": [
      "mlflow 리뷰",
      "mlflow 인증",
      "mlflow ollama",
      "mlflow 셀프 호스팅",
      "mlflow 텔레메트리 끄기",
      "mlflow llm 추적"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MLflow는 직접 운영하는 서버에 LLM 앱의 추적과 평가를 기록합니다.** **인증을 켜기 전까지 이 서버에는 로그인이 없으므로, 실제 프롬프트를 기록하기 전에 접근 범위를 정해야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "셀프 호스팅한 MLflow 서버는 기본으로 보호됩니까?",
        "answer": "아닙니다. 보안 정책에 따르면 기본 상태에서는 호출자를 인증하지 않으며, 기본 인증은 직접 켜야 합니다.",
        "bullets": [
          "Apache 2.0으로 무료입니다.",
          "명령 하나로 시작하며 Python 3.11 이상이 필요합니다.",
          "Ollama 모델을 추적할 수 있습니다."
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
        "label": "MLflow를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "MLflow란 무엇입니까?",
        "anchor": "what-is-mlflow"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능과 로컬 모델",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사람과 그렇지 않은 사람",
        "anchor": "who-should-use"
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
        "label": "관련 글",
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
            "text": "MLflow는 AI 앱이 한 일을 확인하고 답변에 점수를 매기며 프롬프트와 모델 버전을 관리하는 무료 셀프 호스팅 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "작은 웹 서버를 띄우고 코드에 몇 줄을 더하면 모델 호출이 브라우저에 나타납니다."
          }
        ],
        "items": [
          "유지보수: 3.19.0 버전이 2026년 12월 21일에 출시되어 방치 프로젝트 경고는 해당하지 않습니다.",
          "범위: 추적, 평가, 프롬프트 관리, AI 게이트웨이, 기존 실험 추적.",
          "저장소: 기본은 SQLite이며 큰 구성에서는 PostgreSQL과 객체 스토리지를 씁니다.",
          "프로젝트: Linux Foundation 구조인 LF Projects의 시리즈입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 내용이며 속도와 평가 품질은 확인하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "MLflow를 설치하기 전에",
        "content": "**기능보다 먼저 확인할 기본값이 세 가지 있습니다.**",
        "items": [
          "인증 없음: [보안 정책](https://github.com/mlflow/mlflow/blob/master/SECURITY.md)에 따르면 서버에 접근할 수 있는 누구나 데이터를 읽고 바꾸고 지울 수 있습니다.",
          "오래된 서버는 업데이트하십시오. [치명적 권고](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9)는 3.12.0rc0 이상 3.17.0 미만의 인증 없는 서버에서 원격 코드 실행이 가능했다고 설명하며, 3.17.0에서 수정되었습니다.",
          "텔레메트리는 켜져 있습니다. 오픈소스 MLflow는 MLFLOW_DISABLE_TELEMETRY=true 또는 DO_NOT_TRACK=true를 설정하지 않으면 [익명화된 사용 데이터를 수집](https://mlflow.org/docs/latest/community/usage-tracking/)합니다.",
          "평가 모델은 직접 지정해야 로컬이 됩니다. Databricks 밖의 [기본 평가 모델](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx)은 OpenAI 모델입니다."
        ],
        "note": "PromptQuorum은 이 취약점을 재현하지 않았습니다."
      },
      "overview": {
        "id": "what-is-mlflow",
        "title": "MLflow란 무엇입니까?",
        "content": [
          "**MLflow는 머신러닝 실험 추적에서 출발해 지금은 LLM과 에이전트 작업도 다룹니다.** 추적 서버가 추적 기록, 실행, 프롬프트, 등록 모델을 저장하고 웹 화면에 보여 줍니다.",
          "코드는 Apache 2.0으로 [mlflow/mlflow](https://github.com/mlflow/mlflow)에 공개되어 있고 프로젝트 웹사이트는 [mlflow.org](https://mlflow.org/)입니다. 클라우드 업체의 관리형 서비스도 있지만 이 글은 오픈소스 서버를 다룹니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**가장 짧은 방법은 터미널 명령 하나이며 데스크톱 설치 파일은 없습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[mlflow.org](https://mlflow.org/)"
          },
          {
            "항목": "빠른 시작",
            "받는 방법": "uvx mlflow server"
          },
          {
            "항목": "pip",
            "받는 방법": "pip install mlflow 후 mlflow server"
          },
          {
            "항목": "Docker Compose와 Helm",
            "받는 방법": "[셀프 호스팅 안내](https://mlflow.org/docs/latest/self-hosting/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/mlflow/mlflow)"
          },
          {
            "항목": "라이선스",
            "받는 방법": "Apache 2.0"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[LF Projects 처리방침](https://lfprojects.org/policies/privacy-policy/)"
          }
        ],
        "note": "3.19.0은 Python 3.11 이상이 필요합니다. SQL 데이터베이스를 쓰는 서버는 업그레이드 절차가 있으므로 먼저 백업하십시오."
      },
      "features": {
        "id": "key-features",
        "title": "기능과 로컬 모델",
        "content": [
          "**아래 목록은 프로젝트 문서에 근거합니다.**"
        ],
        "items": [
          "OpenTelemetry 기반 추적으로 여러 LLM 라이브러리를 자동 기록합니다.",
          "내장 지표, LLM 평가자, 직접 만든 채점기로 평가합니다.",
          "프롬프트 버전 관리와 OpenAI 호환 AI 게이트웨이를 제공하며 Ollama도 게이트웨이 제공자에 포함됩니다.",
          "[Ollama 추적](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/)은 OpenAI 연동을 사용합니다. 클라이언트를 로컬 주소로 향하게 하고 자동 기록을 켜십시오.",
          "로컬에서 채점하려면 평가 모델을 [Ollama 모델](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx)로 지정하십시오. 직접 지정한 제공자는 웹 화면에서 실행할 수 없습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**추적 기록은 설정한 데이터베이스에 남습니다.** 프롬프트와 응답이 들어 있으므로 원본 데이터처럼 관리해야 합니다.",
          "앱, 평가 모델, 게이트웨이가 외부 호스팅 모델을 호출하면 텍스트가 컴퓨터 밖으로 나갑니다. 관리자들은 텔레메트리에 개인정보, 프롬프트, 모델 내용이 없고 버전, 운영체제, 이벤트 이름이 포함된다고 밝힙니다. [Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/)을 참고하십시오."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "문서에 근거한 설명이며 네트워크 트래픽은 조사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사람과 그렇지 않은 사람",
        "items": [
          "**적합:** 모델 학습에 이미 MLflow를 쓰고 LLM 추적도 한곳에 두려는 팀.",
          "**적합:** 소프트웨어 자체에 유료판이 없는 Apache 2.0 서버를 원하는 개발자.",
          "**부적합:** 더블클릭 앱을 원하는 사람. 터미널과 Python 또는 Docker가 필요합니다.",
          "**주의:** [인증](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/)과 리버스 프록시나 방화벽 없이 포트를 네트워크에 열지 마십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Langfuse](/ko/power-local-llm/langfuse-review)",
            "플랫폼": "셀프 호스팅",
            "가격 / 라이선스": "부분 유료 / MIT 코어",
            "주요 차이": "LLM 추적과 프롬프트 중심"
          },
          {
            "앱": "[Agenta](/ko/power-local-llm/agenta-review)",
            "플랫폼": "셀프 호스팅, 웹",
            "가격 / 라이선스": "부분 유료 / MIT 코어",
            "주요 차이": "팀이 공유하는 에이전트와 프롬프트"
          },
          {
            "앱": "[Torrix](/ko/power-local-llm/torrix-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / 소스 공개",
            "주요 차이": "지출 한도가 있는 에이전트 추적"
          },
          {
            "앱": "[Kiln](/ko/power-local-llm/kiln-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / 혼합",
            "주요 차이": "평가와 파인튜닝용 데스크톱 앱"
          }
        ],
        "note": "각 프로젝트의 최신 조건을 확인하십시오. MLflow와 비교 테스트한 것은 아닙니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "기본 관리자 비밀번호가 있습니까?",
            "a": "없습니다. 인증을 켠 첫 실행에는 MLFLOW_AUTH_ADMIN_PASSWORD에 12자 이상 비밀번호를 지정해야 하며, 없으면 서버가 시작되지 않습니다."
          },
          {
            "q": "설정 없이 어떤 데이터베이스를 씁니까?",
            "a": "로컬 파일 SQLite입니다. 예전 ./mlruns 폴더도 감지되지만 보안 정책상 보안 수정은 제공되지 않습니다."
          },
          {
            "q": "소프트웨어는 유료입니까?",
            "a": "오픈소스 프로젝트의 유료 요금제는 안내되어 있지 않습니다. 관리형 서비스와 모델 API는 각 업체가 과금합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "기존 머신러닝 실행 기록과 LLM 추적을 무료 서버 하나에 모으려면 MLflow는 합리적인 선택입니다. 기본값은 개인용으로 간주하고 최신 버전으로 올리며, 공유 전에 인증을 켜고 텔레메트리 사용 여부를 정하고, 데이터가 밖으로 나가면 안 되면 로컬 평가 모델을 지정하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[MLflow](https://mlflow.org/) — 프로젝트 웹사이트와 빠른 시작",
          "[MLflow Security Policy](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) — 기본 인증과 신뢰 모델",
          "[GHSA-26p8-2jq9-3vq9](https://github.com/mlflow/mlflow/security/advisories/GHSA-26p8-2jq9-3vq9) — 치명적 권고",
          "[MLflow Usage Tracking](https://mlflow.org/docs/latest/community/usage-tracking/) — 텔레메트리와 끄는 방법",
          "[MLflow Authentication](https://mlflow.org/docs/latest/self-hosting/security/basic-http-auth/) — 기본 인증",
          "[MLflow Self-Hosting](https://mlflow.org/docs/latest/self-hosting/) — 배포 방식과 저장소",
          "[Tracing Ollama](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/ollama/) — 로컬 모델 추적",
          "[Judge models](https://github.com/mlflow/mlflow/blob/master/docs/docs/genai/eval-monitor/scorers/llm-judge/custom-judges/supported-models.mdx) — 평가 모델 제공자",
          "[MLflow 3.19.0](https://github.com/mlflow/mlflow/releases/tag/v3.19.0) — 릴리스 노트"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Langfuse 리뷰](/ko/power-local-llm/langfuse-review) — 셀프 호스팅 LLM 관측 도구.",
          "[Agenta 리뷰](/ko/power-local-llm/agenta-review) — 프롬프트와 에이전트 관리.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
