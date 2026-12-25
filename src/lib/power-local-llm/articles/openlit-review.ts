// OpenLIT Review
// Slug: openlit-review
// Sources (read 2026-12-25, no hands-on testing): README, LICENSE, docker-compose.yml, src/client/prisma/seed.js, entrypoint script, docs/ (installation, configuration,
// anonymous-telemetry, quickstart, Ollama integration), releases and commits of openlit/openlit. openlit.io answered our request for robots.txt with 403, so no page of the site was read.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenLIT: Every Self-Host Starts With a Default Login",
    "seoTitle": "OpenLIT: Every Self-Host Starts With a Default Login",
    "intro": "OpenLIT is an open-source platform for tracing, evaluating and guarding AI agents, built on OpenTelemetry and run on your own servers. Its repository shows that a new install creates the same default account every time and ships with anonymous usage telemetry on. This review rests on the GitHub repository and the documentation inside it; PromptQuorum has not installed or tested OpenLIT.",
    "metaDescription": "OpenLIT review: Apache 2.0 tracing and evals for AI agents. A new install has a published default login and anonymous usage telemetry switched on.",
    "twitterDescription": "OpenLIT review: Apache 2.0 tracing and evals for AI agents. A new install has a published default login and anonymous usage telemetry switched on.",
    "audience": "Developers who want to know what to change in a fresh OpenLIT install before other people can reach it.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenLIT review",
    "targetKeywords": [
      "openlit review",
      "openlit self-host",
      "openlit default password",
      "opentelemetry llm observability"
    ],
    "originalSource": "https://github.com/openlit/openlit",
    "nugget": {
      "angle": "Every Self-Host Starts With a Default Login",
      "fact": "The database seed script creates the account user@openlit.io with the password openlituser on a new install, and the shipped Docker Compose file sets anonymous usage telemetry to on.",
      "sourceUrl": "https://github.com/openlit/openlit/blob/main/src/client/prisma/seed.js",
      "readDate": "2026-12-25"
    },
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenLIT is an Apache 2.0 platform that records what your AI applications do over OpenTelemetry and scores the results.** **Change the default password and review the Docker Compose file before anyone else can reach the server.**",
    "quickAnswerTop": {
      "en": {
        "question": "What is the default login of a self-hosted OpenLIT?",
        "answer": "The seed script and the quickstart give `user@openlit.io` with the password `openlituser`. The profile page has a form to change the password.",
        "bullets": [
          "The account is created by the database seed that runs when the container starts.",
          "The Compose file publishes the web app, the OTLP ports and ClickHouse.",
          "Anonymous usage telemetry is on until `TELEMETRY_ENABLED=false`."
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
        "label": "Before You Install OpenLIT",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OpenLIT?",
        "anchor": "what-is-openlit"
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
        "label": "Data Flow and Licence",
        "anchor": "privacy"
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
            "text": "OpenLIT collects traces and metrics from AI applications over OpenTelemetry and adds evaluations, guardrails, prompt management and cost and GPU monitoring."
          },
          {
            "type": "plain-terms",
            "text": "It is a dashboard on your own server that shows what your AI programs asked, what came back, how long it took and what it cost."
          }
        ],
        "items": [
          "Latest platform release openlit-2.3.0, dated 24 December 2026; code changes continued on 25 December 2026.",
          "Docker Compose starts OpenLIT, ClickHouse and NATS; a Helm chart covers Kubernetes.",
          "The community edition is Apache 2.0 with no license key; some governance features belong to OpenLIT Enterprise.",
          "Ollama and vLLM calls can be traced, and the code lists an OpenAI-compatible local server as a provider without a stored key."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenLIT",
        "content": "**The shipped settings suit a test on your own computer, not a server others can reach.**",
        "items": [
          "Default login: `user@openlit.io` / `openlituser` on a new install. Change the password first.",
          "Database ports: the Compose file publishes ClickHouse on 9000 and 8123 with the default password `OPENLIT`. Set `OPENLIT_DB_PASSWORD` or remove the port lines. The NATS passwords are placeholders too.",
          "Telemetry: anonymous usage metrics go to PostHog. The Compose file sets `TELEMETRY_ENABLED: \"true\"`, so change that line to `\"false\"` and restart.",
          "Content: the SDK records prompts and answers by default; `capture_message_content=False` turns that off.",
          "What this page adds: these shipped defaults in one place, next to other observability tools."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested OpenLIT."
      },
      "overview": {
        "id": "what-is-openlit",
        "title": "What Is OpenLIT?",
        "content": [
          "**OpenLIT is an observability platform for AI agents and applications that uses OpenTelemetry instead of its own data format.** The dashboard and the OTLP receiver run in one container, and ClickHouse stores traces, metrics and logs.",
          "The README also lists monitoring for coding agents such as Claude Code, Codex and Cursor, a prompt hub, a secrets vault and a GPU collector for NVIDIA, AMD and Intel cards."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Clone the repository, start Docker Compose and add the SDK to your application.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "How to get it": "`git clone https://github.com/openlit/openlit.git`, `docker compose up -d`; Compose 2.24 or later; app at 127.0.0.1:3000"
          },
          {
            "Option": "SDK",
            "How to get it": "`pip install openlit` / `npm install openlit`"
          },
          {
            "Option": "Price",
            "How to get it": "Community edition free under Apache 2.0; Enterprise tier for governance features"
          },
          {
            "Option": "Website",
            "How to get it": "[openlit.io](https://openlit.io)"
          },
          {
            "Option": "Source code",
            "How to get it": "[openlit/openlit](https://github.com/openlit/openlit)"
          }
        ],
        "note": "Release openlit-2.3.0 is dated 24 December 2026 and the repository’s last code change seen here is dated 25 December 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These functions are described in the project’s own documents and were not tested.**"
        ],
        "items": [
          "**Tracing:** LLM calls, tool calls, MCP requests and retrieval steps as OpenTelemetry data.",
          "**Evaluations:** model-as-judge, programmatic checks and human feedback.",
          "**Guardrails:** checks in the SDK, for example for prompt injection and sensitive topics.",
          "**Prompt management:** prompts stored and versioned in a hub.",
          "**Costs and GPUs:** spending per model and GPU load, memory, power and temperature."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Licence",
        "content": [
          "**According to the project, your traces stay in the infrastructure you run.** Its telemetry page says the usage metrics carry no email, names, keys, prompts or trace content, but do include page visits, ids, counts and approximate location.",
          "Model calls go to the providers you configure. For a local judge model, the code lists an OpenAI-compatible provider for servers such as Ollama, vLLM or LM Studio that needs no key in the vault.",
          "The repository is licensed Apache 2.0; the documentation marks custom roles, audit logs and event alerts as Enterprise features."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "Tool",
          "Licence",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[Langfuse](/power-local-llm/langfuse-review)",
            "Licence": "MIT + ee",
            "Key difference": "Tracing, evals and prompt management; enterprise parts are licensed separately"
          },
          {
            "Tool": "[Arize Phoenix](/power-local-llm/phoenix-review)",
            "Licence": "Elastic License 2.0",
            "Key difference": "Installable with pip; login stays off until you enable it"
          },
          {
            "Tool": "[Opik](/power-local-llm/opik-review)",
            "Licence": "Apache-2.0",
            "Key difference": "By Comet; the self-hosted edition has no user management"
          },
          {
            "Tool": "[Helicone](/power-local-llm/helicone-review)",
            "Licence": "Apache-2.0",
            "Key difference": "Request logging and analytics; the project now belongs to Experiential Labs"
          }
        ],
        "note": "Licence and features come from each tool’s own review on this site; none was tested against OpenLIT."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I turn off the usage telemetry?",
            "a": "Yes. Set `TELEMETRY_ENABLED=false` on the OpenLIT service and restart. There is no switch in the interface."
          },
          {
            "q": "Does it need the internet or an account?",
            "a": "You run it yourself and sign in with a local account. Calls to hosted models and the telemetry still leave the machine unless you change them."
          },
          {
            "q": "Does it work with Ollama?",
            "a": "Yes, the SDK instruments the Ollama clients for Python and JavaScript."
          },
          {
            "q": "Do I need an OpenTelemetry Collector?",
            "a": "No. The documentation says the receiver is built into the OpenLIT container."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenLIT fits teams that already use OpenTelemetry and want tracing, evaluations and GPU monitoring in one self-hosted tool. Before sharing a server, change the default password and database passwords and decide about telemetry."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/openlit/openlit#readme), [Self-Host OpenLIT](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/installation.mdx) — features, licence and installation, read 25 December 2026",
          "[seed.js](https://github.com/openlit/openlit/blob/main/src/client/prisma/seed.js), [docker-compose.yml](https://github.com/openlit/openlit/blob/main/docker-compose.yml) — the default account, ports and compose settings",
          "[Anonymous Usage Metrics](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/developer-resources/anonymous-telemetry.mdx) — what the usage metrics collect",
          "[Quickstart](https://github.com/openlit/openlit/blob/main/docs/snippets/quickstart-observability.mdx), [default-models.ts](https://github.com/openlit/openlit/blob/main/src/client/src/lib/platform/providers/default-models.ts) — quickstart login, content capture and local providers",
          "[Release openlit-2.3.0](https://github.com/openlit/openlit/releases/tag/openlit-2.3.0) — platform version and date"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Langfuse Review](/power-local-llm/langfuse-review) — Tracing, evals and prompt management; enterprise parts are licensed separately",
          "[Arize Phoenix Review](/power-local-llm/phoenix-review) — Installable with pip; login stays off until you enable it",
          "[Opik Review](/power-local-llm/opik-review) — By Comet; the self-hosted edition has no user management",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "OpenLIT: Every Self-Host Starts With a Default Login",
      "description": "OpenLIT review: Apache 2.0 tracing and evals for AI agents. A new install has a published default login and anonymous usage telemetry switched on.",
      "url": "https://www.promptquorum.com/power-local-llm/openlit-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "OpenLIT"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openlit-review"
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
          "name": "OpenLIT Review",
          "item": "https://www.promptquorum.com/power-local-llm/openlit-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenLIT: Jede Installation startet mit Standard-Login",
    "seoTitle": "OpenLIT: Jede Installation startet mit Standard-Login",
    "intro": "OpenLIT ist eine quelloffene Plattform zum Nachverfolgen, Bewerten und Absichern von KI-Agenten, die auf OpenTelemetry aufbaut und auf eigenen Servern läuft. Laut Repository legt jede neue Installation dasselbe Standardkonto an und liefert anonyme Nutzungstelemetrie eingeschaltet aus. Grundlage sind das GitHub-Repository und die dortige Dokumentation; PromptQuorum hat OpenLIT weder installiert noch getestet.",
    "metaDescription": "OpenLIT-Rezension: Apache-2.0-Tracing und Evals für KI-Agenten. Eine neue Installation hat einen bekannten Standard-Login und aktive anonyme Telemetrie.",
    "twitterDescription": "OpenLIT-Rezension: Apache-2.0-Tracing und Evals für KI-Agenten. Eine neue Installation hat einen bekannten Standard-Login und aktive anonyme Telemetrie.",
    "audience": "Entwickler, die wissen wollen, was sie an einer frischen OpenLIT-Installation ändern sollten, bevor andere darauf zugreifen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenLIT Rezension",
    "targetKeywords": [
      "openlit rezension",
      "openlit selbst hosten",
      "openlit standardpasswort",
      "llm observability opentelemetry"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenLIT ist eine Apache-2.0-Plattform, die über OpenTelemetry aufzeichnet, was Ihre KI-Anwendungen tun, und die Ergebnisse bewertet.** **Ändern Sie das Standardpasswort und prüfen Sie die Docker-Compose-Datei, bevor andere den Server erreichen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Wie lautet der Standard-Login eines selbst gehosteten OpenLIT?",
        "answer": "Das Seed-Skript und die Schnellanleitung nennen `user@openlit.io` mit dem Passwort `openlituser`. Auf der Profilseite gibt es ein Formular zum Ändern des Passworts.",
        "bullets": [
          "Das Konto entsteht durch den Datenbank-Seed, der beim Containerstart läuft.",
          "Die Compose-Datei veröffentlicht die Web-Oberfläche, die OTLP-Ports und ClickHouse.",
          "Anonyme Nutzungstelemetrie läuft, bis `TELEMETRY_ENABLED=false` gesetzt ist."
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
        "label": "Bevor Sie OpenLIT installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenLIT?",
        "anchor": "what-is-openlit"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Laut den Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Lizenz",
        "anchor": "privacy"
      },
      {
        "label": "Vergleichbare Werkzeuge und Alternativen",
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
            "text": "OpenLIT sammelt Traces und Metriken von KI-Anwendungen über OpenTelemetry und ergänzt Bewertungen, Schutzregeln, Prompt-Verwaltung sowie Kosten- und GPU-Überwachung."
          },
          {
            "type": "plain-terms",
            "text": "Es ist ein Dashboard auf Ihrem eigenen Server, das zeigt, was Ihre KI-Programme gefragt haben, was zurückkam, wie lange es dauerte und was es kostete."
          }
        ],
        "items": [
          "Neuestes Plattform-Release openlit-2.3.0 vom 24. Dezember 2026; Codeänderungen liefen am 25. Dezember 2026 weiter.",
          "Docker Compose startet OpenLIT, ClickHouse und NATS; für Kubernetes gibt es ein Helm-Chart.",
          "Die Community-Ausgabe steht unter Apache 2.0 ohne Lizenzschlüssel; einige Verwaltungsfunktionen gehören zu OpenLIT Enterprise.",
          "Aufrufe an Ollama und vLLM lassen sich nachverfolgen, und der Code führt einen OpenAI-kompatiblen lokalen Server als Anbieter ohne hinterlegten Schlüssel."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie OpenLIT installieren",
        "content": "**Die ausgelieferten Einstellungen eignen sich für einen Test am eigenen Rechner, nicht für einen erreichbaren Server.**",
        "items": [
          "Standard-Login: `user@openlit.io` / `openlituser` bei einer neuen Installation. Ändern Sie zuerst das Passwort.",
          "Datenbankports: Die Compose-Datei veröffentlicht ClickHouse auf 9000 und 8123 mit dem Standardpasswort `OPENLIT`. Setzen Sie `OPENLIT_DB_PASSWORD` oder entfernen Sie die Portzeilen. Auch die NATS-Passwörter sind Platzhalter.",
          "Telemetrie: Anonyme Nutzungsdaten gehen an PostHog. Die Compose-Datei setzt `TELEMETRY_ENABLED: \"true\"`; ändern Sie diese Zeile auf `\"false\"` und starten Sie neu.",
          "Inhalte: Das SDK zeichnet Prompts und Antworten standardmäßig auf; `capture_message_content=False` schaltet das ab.",
          "Was diese Seite ergänzt: diese Voreinstellungen an einer Stelle, neben anderen Observability-Werkzeugen."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat OpenLIT weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-openlit",
        "title": "Was ist OpenLIT?",
        "content": [
          "**OpenLIT ist eine Observability-Plattform für KI-Agenten und -Anwendungen, die OpenTelemetry statt eines eigenen Datenformats nutzt.** Dashboard und OTLP-Empfänger laufen in einem Container, ClickHouse speichert Traces, Metriken und Logs.",
          "Die README nennt außerdem die Überwachung von Coding-Agenten wie Claude Code, Codex und Cursor, einen Prompt-Hub, einen Secrets-Tresor und einen GPU-Collector für NVIDIA-, AMD- und Intel-Karten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Repository klonen, Docker Compose starten und das SDK in die Anwendung einbauen.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "So erhalten Sie es": "`git clone https://github.com/openlit/openlit.git`, `docker compose up -d`; Compose ab 2.24; Oberfläche unter 127.0.0.1:3000"
          },
          {
            "Option": "SDK",
            "So erhalten Sie es": "`pip install openlit` / `npm install openlit`"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Community-Ausgabe kostenlos unter Apache 2.0; Enterprise-Stufe für Verwaltungsfunktionen"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[openlit.io](https://openlit.io)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[openlit/openlit](https://github.com/openlit/openlit)"
          }
        ],
        "note": "Das Release openlit-2.3.0 trägt das Datum 24. Dezember 2026, die letzte hier gesehene Codeänderung im Repository den 25. Dezember 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Laut den Quellen belegte Funktionen",
        "content": [
          "**Diese Funktionen beschreibt das Projekt selbst; sie wurden nicht getestet.**"
        ],
        "items": [
          "**Tracing:** LLM-Aufrufe, Tool-Aufrufe, MCP-Anfragen und Retrieval-Schritte als OpenTelemetry-Daten.",
          "**Bewertungen:** Modell als Juror, programmatische Prüfungen und menschliches Feedback.",
          "**Schutzregeln:** Prüfungen im SDK, etwa gegen Prompt-Injection und heikle Themen.",
          "**Prompt-Verwaltung:** Prompts in einem Hub speichern und versionieren.",
          "**Kosten und GPUs:** Ausgaben je Modell sowie GPU-Last, Speicher, Leistung und Temperatur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Lizenz",
        "content": [
          "**Laut Projekt bleiben Ihre Traces in der Infrastruktur, die Sie betreiben.** Die Telemetrieseite sagt, die Nutzungsdaten enthielten keine E-Mails, Namen, Schlüssel, Prompts oder Trace-Inhalte, wohl aber Seitenaufrufe, Kennungen, Zählwerte und den ungefähren Standort.",
          "Modellaufrufe gehen an die von Ihnen eingerichteten Anbieter. Für ein lokales Bewertungsmodell führt der Code einen OpenAI-kompatiblen Anbieter für Server wie Ollama, vLLM oder LM Studio, der keinen Schlüssel im Tresor braucht.",
          "Das Repository steht unter Apache 2.0; die Dokumentation kennzeichnet eigene Rollen, Audit-Logs und Ereignisalarme als Enterprise-Funktionen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Vergleichbare Werkzeuge und Alternativen",
        "itemHeadings": true,
        "columns": [
          "Werkzeug",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[Langfuse](/de/power-local-llm/langfuse-review)",
            "Lizenz": "MIT + ee",
            "Wichtigster Unterschied": "Tracing, Bewertungen und Prompt-Verwaltung; Enterprise-Teile sind separat lizenziert"
          },
          {
            "Werkzeug": "[Arize Phoenix](/de/power-local-llm/phoenix-review)",
            "Lizenz": "Elastic License 2.0",
            "Wichtigster Unterschied": "Per pip installierbar; die Anmeldung ist aus, bis Sie sie aktivieren"
          },
          {
            "Werkzeug": "[Opik](/de/power-local-llm/opik-review)",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Von Comet; die selbst gehostete Ausgabe hat keine Benutzerverwaltung"
          },
          {
            "Werkzeug": "[Helicone](/de/power-local-llm/helicone-review)",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Protokollierung und Auswertung von Anfragen; gehört inzwischen zu Experiential Labs"
          }
        ],
        "note": "Lizenz und Funktionen stammen aus der jeweiligen Rezension auf dieser Website; keines wurde im Vergleich mit OpenLIT getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Lässt sich die Telemetrie abschalten?",
            "a": "Ja. Setzen Sie `TELEMETRY_ENABLED=false` beim OpenLIT-Dienst und starten Sie neu. Einen Schalter in der Oberfläche gibt es nicht."
          },
          {
            "q": "Braucht es Internet oder ein Konto?",
            "a": "Sie betreiben es selbst und melden sich mit einem lokalen Konto an. Aufrufe an gehostete Modelle und die Telemetrie verlassen den Rechner, solange Sie das nicht ändern."
          },
          {
            "q": "Funktioniert es mit Ollama?",
            "a": "Ja, das SDK instrumentiert die Ollama-Clients für Python und JavaScript."
          },
          {
            "q": "Brauche ich einen OpenTelemetry Collector?",
            "a": "Nein. Laut Dokumentation ist der Empfänger im OpenLIT-Container eingebaut."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenLIT passt zu Teams, die OpenTelemetry bereits nutzen und Tracing, Bewertungen und GPU-Überwachung in einem selbst gehosteten Werkzeug wollen. Ändern Sie vor der gemeinsamen Nutzung Standard- und Datenbankpasswörter und entscheiden Sie über die Telemetrie."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/openlit/openlit#readme), [Self-Host OpenLIT](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/installation.mdx) — Funktionen, Lizenz und Installation, gelesen am 25. Dezember 2026",
          "[seed.js](https://github.com/openlit/openlit/blob/main/src/client/prisma/seed.js), [docker-compose.yml](https://github.com/openlit/openlit/blob/main/docker-compose.yml) — Standardkonto, Ports und Compose-Einstellungen",
          "[Anonymous Usage Metrics](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/developer-resources/anonymous-telemetry.mdx) — Inhalt der Nutzungsdaten",
          "[Quickstart](https://github.com/openlit/openlit/blob/main/docs/snippets/quickstart-observability.mdx), [default-models.ts](https://github.com/openlit/openlit/blob/main/src/client/src/lib/platform/providers/default-models.ts) — Login der Schnellanleitung, Inhaltserfassung und lokale Anbieter",
          "[Release openlit-2.3.0](https://github.com/openlit/openlit/releases/tag/openlit-2.3.0) — Plattformversion und Datum"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Langfuse Rezension](/de/power-local-llm/langfuse-review) — Tracing, Bewertungen und Prompt-Verwaltung; Enterprise-Teile sind separat lizenziert",
          "[Arize Phoenix Rezension](/de/power-local-llm/phoenix-review) — Per pip installierbar; die Anmeldung ist aus, bis Sie sie aktivieren",
          "[Opik Rezension](/de/power-local-llm/opik-review) — Von Comet; die selbst gehostete Ausgabe hat keine Benutzerverwaltung",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenLIT : chaque installation démarre avec un login type",
    "seoTitle": "OpenLIT : chaque installation démarre avec un login type",
    "intro": "OpenLIT est une plateforme open source pour tracer, évaluer et protéger des agents IA, fondée sur OpenTelemetry et exécutée sur vos serveurs. Son dépôt montre que chaque installation neuve crée le même compte par défaut et livre la télémétrie d’usage anonyme activée. Cet avis repose sur le dépôt GitHub et sa documentation ; PromptQuorum n’a ni installé ni testé OpenLIT.",
    "metaDescription": "Avis sur OpenLIT : traçage et évaluations d’agents IA sous Apache 2.0. Une installation neuve a un identifiant par défaut public et une télémétrie active.",
    "twitterDescription": "Avis sur OpenLIT : traçage et évaluations d’agents IA sous Apache 2.0. Une installation neuve a un identifiant par défaut public et une télémétrie active.",
    "audience": "Les développeurs qui veulent savoir quoi modifier dans une installation neuve d’OpenLIT avant que d’autres y accèdent.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis OpenLIT",
    "targetKeywords": [
      "avis openlit",
      "openlit auto-hébergement",
      "openlit mot de passe par défaut",
      "observabilité llm opentelemetry"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenLIT est une plateforme Apache 2.0 qui enregistre via OpenTelemetry ce que font vos applications d’IA et note les résultats.** **Changez le mot de passe par défaut et relisez le fichier Docker Compose avant d’ouvrir le serveur à d’autres.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Quel est l’identifiant par défaut d’un OpenLIT auto-hébergé ?",
        "answer": "Le script d’amorçage et le guide de démarrage indiquent `user@openlit.io` avec le mot de passe `openlituser`. La page de profil propose un formulaire pour le changer.",
        "bullets": [
          "Le compte est créé par l’amorçage de la base au démarrage du conteneur.",
          "Le fichier Compose publie l’application web, les ports OTLP et ClickHouse.",
          "La télémétrie anonyme reste active jusqu’à `TELEMETRY_ENABLED=false`."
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
        "label": "Avant d’installer OpenLIT",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OpenLIT ?",
        "anchor": "what-is-openlit"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et licence",
        "anchor": "privacy"
      },
      {
        "label": "Outils comparables et alternatives",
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
            "text": "OpenLIT collecte via OpenTelemetry les traces et métriques d’applications d’IA et ajoute évaluations, garde-fous, gestion des prompts et suivi des coûts et des GPU."
          },
          {
            "type": "plain-terms",
            "text": "C’est un tableau de bord sur votre serveur qui montre ce que vos programmes d’IA ont demandé, reçu, en combien de temps et à quel coût."
          }
        ],
        "items": [
          "Dernière version de la plateforme openlit-2.3.0 du 24 décembre 2026 ; le code évoluait encore le 25 décembre 2026.",
          "Docker Compose lance OpenLIT, ClickHouse et NATS ; un chart Helm couvre Kubernetes.",
          "L’édition communautaire est sous Apache 2.0 sans clé de licence ; certaines fonctions de gouvernance relèvent d’OpenLIT Enterprise.",
          "Les appels à Ollama et vLLM peuvent être tracés, et le code propose un serveur local compatible OpenAI comme fournisseur sans clé enregistrée."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenLIT",
        "content": "**Les réglages fournis conviennent à un essai sur votre ordinateur, pas à un serveur accessible à d’autres.**",
        "items": [
          "Identifiant : `user@openlit.io` / `openlituser` sur une installation neuve. Changez d’abord le mot de passe.",
          "Ports de la base : le fichier Compose publie ClickHouse sur 9000 et 8123 avec le mot de passe par défaut `OPENLIT`. Définissez `OPENLIT_DB_PASSWORD` ou retirez les lignes de ports. Les mots de passe NATS sont aussi provisoires.",
          "Télémétrie : des statistiques anonymes partent vers PostHog. Le fichier Compose fixe `TELEMETRY_ENABLED: \"true\"` ; remplacez par `\"false\"` et redémarrez.",
          "Contenu : le SDK enregistre par défaut prompts et réponses ; `capture_message_content=False` l’empêche.",
          "Apport de cette page : ces réglages par défaut réunis, à côté d’autres outils d’observabilité."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé OpenLIT."
      },
      "overview": {
        "id": "what-is-openlit",
        "title": "Qu’est-ce que OpenLIT ?",
        "content": [
          "**OpenLIT est une plateforme d’observabilité pour agents et applications d’IA qui utilise OpenTelemetry plutôt qu’un format propre.** Le tableau de bord et le récepteur OTLP tournent dans un conteneur, et ClickHouse conserve traces, métriques et journaux.",
          "Le README cite aussi le suivi d’agents de code comme Claude Code, Codex et Cursor, un hub de prompts, un coffre à secrets et un collecteur GPU pour cartes NVIDIA, AMD et Intel."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**Clonez le dépôt, lancez Docker Compose et ajoutez le SDK à votre application.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "Comment l’obtenir": "`git clone https://github.com/openlit/openlit.git`, `docker compose up -d` ; Compose 2.24 ou plus ; application sur 127.0.0.1:3000"
          },
          {
            "Option": "SDK",
            "Comment l’obtenir": "`pip install openlit` / `npm install openlit`"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Édition communautaire gratuite sous Apache 2.0 ; offre Enterprise pour la gouvernance"
          },
          {
            "Option": "Site",
            "Comment l’obtenir": "[openlit.io](https://openlit.io)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[openlit/openlit](https://github.com/openlit/openlit)"
          }
        ],
        "note": "La version openlit-2.3.0 est datée du 24 décembre 2026 et la dernière modification de code vue ici dans le dépôt du 25 décembre 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces fonctions sont décrites par le projet lui-même et n’ont pas été testées.**"
        ],
        "items": [
          "**Traçage :** appels aux modèles et aux outils, requêtes MCP et étapes de recherche en données OpenTelemetry.",
          "**Évaluations :** modèle juge, contrôles programmés et retours humains.",
          "**Garde-fous :** contrôles dans le SDK, par exemple contre l’injection de prompts et les sujets sensibles.",
          "**Gestion des prompts :** prompts stockés et versionnés dans un hub.",
          "**Coûts et GPU :** dépenses par modèle, charge, mémoire, puissance et température des GPU."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et licence",
        "content": [
          "**Selon le projet, vos traces restent dans l’infrastructure que vous exploitez.** Sa page de télémétrie indique que les statistiques ne contiennent ni e-mail, ni nom, ni clé, ni prompt, ni contenu de trace, mais des visites de pages, des identifiants, des compteurs et une localisation approximative.",
          "Les appels aux modèles vont aux fournisseurs que vous configurez. Pour un juge local, le code propose un fournisseur compatible OpenAI pour des serveurs comme Ollama, vLLM ou LM Studio, sans clé dans le coffre.",
          "Le dépôt est sous Apache 2.0 ; la documentation classe les rôles personnalisés, journaux d’audit et alertes d’événements parmi les fonctions Enterprise."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Outils comparables et alternatives",
        "itemHeadings": true,
        "columns": [
          "Outil",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[Langfuse](/fr/power-local-llm/langfuse-review)",
            "Licence": "MIT + ee",
            "Différence principale": "Traçage, évaluations et gestion des prompts ; parties entreprise sous licence à part"
          },
          {
            "Outil": "[Arize Phoenix](/fr/power-local-llm/phoenix-review)",
            "Licence": "Elastic License 2.0",
            "Différence principale": "Installable avec pip ; la connexion reste désactivée tant que vous ne l’activez pas"
          },
          {
            "Outil": "[Opik](/fr/power-local-llm/opik-review)",
            "Licence": "Apache-2.0",
            "Différence principale": "Par Comet ; l’édition auto-hébergée n’a pas de gestion des utilisateurs"
          },
          {
            "Outil": "[Helicone](/fr/power-local-llm/helicone-review)",
            "Licence": "Apache-2.0",
            "Différence principale": "Journalisation et analyse des requêtes ; le projet appartient désormais à Experiential Labs"
          }
        ],
        "note": "La licence et les fonctions viennent de l’avis consacré à chaque outil sur ce site ; aucun n’a été testé face à OpenLIT."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Peut-on couper la télémétrie ?",
            "a": "Oui. Définissez `TELEMETRY_ENABLED=false` sur le service OpenLIT et redémarrez. L’interface n’a pas d’interrupteur."
          },
          {
            "q": "Faut-il Internet ou un compte ?",
            "a": "Vous l’hébergez et vous connectez avec un compte local. Les appels aux modèles hébergés et la télémétrie sortent de la machine tant que vous ne changez rien."
          },
          {
            "q": "Fonctionne-t-il avec Ollama ?",
            "a": "Oui, le SDK instrumente les clients Ollama pour Python et JavaScript."
          },
          {
            "q": "Faut-il un OpenTelemetry Collector ?",
            "a": "Non. Selon la documentation, le récepteur est intégré au conteneur OpenLIT."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenLIT convient aux équipes déjà sous OpenTelemetry qui veulent traçage, évaluations et suivi GPU dans un seul outil auto-hébergé. Avant de partager le serveur, changez les mots de passe par défaut et de base, et tranchez la question de la télémétrie."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/openlit/openlit#readme), [Self-Host OpenLIT](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/installation.mdx) — fonctions, licence et installation, lus le 25 décembre 2026",
          "[seed.js](https://github.com/openlit/openlit/blob/main/src/client/prisma/seed.js), [docker-compose.yml](https://github.com/openlit/openlit/blob/main/docker-compose.yml) — compte par défaut, ports et réglages Compose",
          "[Anonymous Usage Metrics](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/developer-resources/anonymous-telemetry.mdx) — contenu des statistiques d’usage",
          "[Quickstart](https://github.com/openlit/openlit/blob/main/docs/snippets/quickstart-observability.mdx), [default-models.ts](https://github.com/openlit/openlit/blob/main/src/client/src/lib/platform/providers/default-models.ts) — identifiant du guide, capture de contenu et fournisseurs locaux",
          "[Release openlit-2.3.0](https://github.com/openlit/openlit/releases/tag/openlit-2.3.0) — version de la plateforme et date"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Langfuse](/fr/power-local-llm/langfuse-review) — Traçage, évaluations et gestion des prompts ; parties entreprise sous licence à part",
          "[Avis sur Arize Phoenix](/fr/power-local-llm/phoenix-review) — Installable avec pip ; la connexion reste désactivée tant que vous ne l’activez pas",
          "[Avis sur Opik](/fr/power-local-llm/opik-review) — Par Comet ; l’édition auto-hébergée n’a pas de gestion des utilisateurs",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenLIT: cada instalación trae el mismo acceso inicial",
    "seoTitle": "OpenLIT: cada instalación trae el mismo acceso inicial",
    "intro": "OpenLIT es una plataforma de código abierto para trazar, evaluar y proteger agentes de IA, basada en OpenTelemetry y ejecutada en tus servidores. Su repositorio muestra que cada instalación nueva crea la misma cuenta por defecto y llega con la telemetría anónima de uso activada. Esta reseña se basa en el repositorio de GitHub y su documentación; PromptQuorum no ha instalado ni probado OpenLIT.",
    "metaDescription": "Reseña de OpenLIT: trazas y evaluaciones de agentes de IA con Apache 2.0. Una instalación nueva trae un acceso por defecto público y telemetría activa.",
    "twitterDescription": "Reseña de OpenLIT: trazas y evaluaciones de agentes de IA con Apache 2.0. Una instalación nueva trae un acceso por defecto público y telemetría activa.",
    "audience": "Desarrolladores que quieren saber qué cambiar en una instalación nueva de OpenLIT antes de que otros accedan.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de OpenLIT",
    "targetKeywords": [
      "reseña openlit",
      "openlit autoalojado",
      "openlit contraseña por defecto",
      "observabilidad llm opentelemetry"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenLIT es una plataforma Apache 2.0 que registra mediante OpenTelemetry lo que hacen tus aplicaciones de IA y puntúa los resultados.** **Cambia la contraseña por defecto y revisa el archivo de Docker Compose antes de que otros lleguen al servidor.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Cuál es el acceso por defecto de un OpenLIT autoalojado?",
        "answer": "El script de siembra y la guía rápida indican `user@openlit.io` con la contraseña `openlituser`. La página de perfil tiene un formulario para cambiarla.",
        "bullets": [
          "La cuenta la crea la siembra de la base de datos al arrancar el contenedor.",
          "El archivo Compose publica la aplicación web, los puertos OTLP y ClickHouse.",
          "La telemetría anónima sigue activa hasta `TELEMETRY_ENABLED=false`."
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
        "label": "Antes de instalar OpenLIT",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OpenLIT?",
        "anchor": "what-is-openlit"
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
        "label": "Flujo de datos y licencia",
        "anchor": "privacy"
      },
      {
        "label": "Herramientas comparables y alternativas",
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
            "text": "OpenLIT recoge con OpenTelemetry trazas y métricas de aplicaciones de IA y añade evaluaciones, barreras de seguridad, gestión de prompts y control de costes y GPU."
          },
          {
            "type": "plain-terms",
            "text": "Es un panel en tu propio servidor que muestra qué preguntaron tus programas de IA, qué recibieron, cuánto tardó y cuánto costó."
          }
        ],
        "items": [
          "Última versión de la plataforma openlit-2.3.0, del 24 de diciembre de 2026; el código seguía cambiando el 25 de diciembre de 2026.",
          "Docker Compose arranca OpenLIT, ClickHouse y NATS; hay un chart de Helm para Kubernetes.",
          "La edición comunitaria es Apache 2.0 sin clave de licencia; algunas funciones de gobierno son de OpenLIT Enterprise.",
          "Las llamadas a Ollama y vLLM se pueden trazar, y el código incluye un servidor local compatible con OpenAI como proveedor sin clave guardada."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenLIT",
        "content": "**Los ajustes de fábrica sirven para probar en tu ordenador, no para un servidor al que lleguen otros.**",
        "items": [
          "Acceso: `user@openlit.io` / `openlituser` en una instalación nueva. Cambia primero la contraseña.",
          "Puertos de la base: el archivo Compose publica ClickHouse en 9000 y 8123 con la contraseña por defecto `OPENLIT`. Define `OPENLIT_DB_PASSWORD` o quita las líneas de puertos. Las contraseñas de NATS también son provisionales.",
          "Telemetría: métricas anónimas de uso van a PostHog. El archivo Compose fija `TELEMETRY_ENABLED: \"true\"`; cámbialo a `\"false\"` y reinicia.",
          "Contenido: el SDK registra prompts y respuestas por defecto; `capture_message_content=False` lo desactiva.",
          "Qué aporta esta página: estos valores de fábrica reunidos, junto a otras herramientas de observabilidad."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado OpenLIT."
      },
      "overview": {
        "id": "what-is-openlit",
        "title": "¿Qué es OpenLIT?",
        "content": [
          "**OpenLIT es una plataforma de observabilidad para agentes y aplicaciones de IA que usa OpenTelemetry en lugar de un formato propio.** El panel y el receptor OTLP van en un contenedor, y ClickHouse guarda trazas, métricas y registros.",
          "El README cita además el seguimiento de agentes de programación como Claude Code, Codex y Cursor, un hub de prompts, una bóveda de secretos y un recolector de GPU NVIDIA, AMD e Intel."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Clona el repositorio, arranca Docker Compose y añade el SDK a tu aplicación.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Docker Compose",
            "Cómo conseguirlo": "`git clone https://github.com/openlit/openlit.git`, `docker compose up -d`; Compose 2.24 o posterior; aplicación en 127.0.0.1:3000"
          },
          {
            "Opción": "SDK",
            "Cómo conseguirlo": "`pip install openlit` / `npm install openlit`"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Edición comunitaria gratuita con Apache 2.0; nivel Enterprise para funciones de gobierno"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[openlit.io](https://openlit.io)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[openlit/openlit](https://github.com/openlit/openlit)"
          }
        ],
        "note": "La versión openlit-2.3.0 es del 24 de diciembre de 2026 y el último cambio de código visto aquí en el repositorio, del 25 de diciembre de 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estas funciones las describe el propio proyecto y no se han probado.**"
        ],
        "items": [
          "**Trazas:** llamadas a modelos y herramientas, peticiones MCP y pasos de recuperación como datos OpenTelemetry.",
          "**Evaluaciones:** modelo como juez, comprobaciones programadas y valoración humana.",
          "**Barreras:** controles en el SDK, por ejemplo contra inyección de prompts y temas sensibles.",
          "**Gestión de prompts:** prompts guardados y versionados en un hub.",
          "**Costes y GPU:** gasto por modelo y carga, memoria, consumo y temperatura de la GPU."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y licencia",
        "content": [
          "**Según el proyecto, tus trazas quedan en la infraestructura que tú operas.** Su página de telemetría dice que las métricas no llevan correos, nombres, claves, prompts ni contenido de trazas, pero sí visitas de página, identificadores, recuentos y ubicación aproximada.",
          "Las llamadas a modelos van a los proveedores que configures. Para un juez local, el código incluye un proveedor compatible con OpenAI para servidores como Ollama, vLLM o LM Studio que no necesita clave en la bóveda.",
          "El repositorio tiene licencia Apache 2.0; la documentación marca roles personalizados, registros de auditoría y alertas de eventos como funciones Enterprise."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Herramientas comparables y alternativas",
        "itemHeadings": true,
        "columns": [
          "Herramienta",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[Langfuse](/es/power-local-llm/langfuse-review)",
            "Licencia": "MIT + ee",
            "Diferencia principal": "Trazas, evaluaciones y gestión de prompts; las partes empresariales tienen licencia aparte"
          },
          {
            "Herramienta": "[Arize Phoenix](/es/power-local-llm/phoenix-review)",
            "Licencia": "Elastic License 2.0",
            "Diferencia principal": "Se instala con pip; el inicio de sesión está desactivado hasta que lo actives"
          },
          {
            "Herramienta": "[Opik](/es/power-local-llm/opik-review)",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "De Comet; la edición autoalojada no tiene gestión de usuarios"
          },
          {
            "Herramienta": "[Helicone](/es/power-local-llm/helicone-review)",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Registro y análisis de peticiones; el proyecto pertenece ahora a Experiential Labs"
          }
        ],
        "note": "La licencia y las funciones salen de la reseña de cada herramienta en este sitio; ninguna se ha probado frente a OpenLIT."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Se puede desactivar la telemetría?",
            "a": "Sí. Define `TELEMETRY_ENABLED=false` en el servicio OpenLIT y reinicia. La interfaz no tiene interruptor."
          },
          {
            "q": "¿Necesita internet o una cuenta?",
            "a": "Lo alojas tú e inicias sesión con una cuenta local. Las llamadas a modelos alojados y la telemetría salen del equipo si no cambias nada."
          },
          {
            "q": "¿Funciona con Ollama?",
            "a": "Sí, el SDK instrumenta los clientes de Ollama para Python y JavaScript."
          },
          {
            "q": "¿Necesito un OpenTelemetry Collector?",
            "a": "No. Según la documentación, el receptor va integrado en el contenedor de OpenLIT."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OpenLIT encaja con equipos que ya usan OpenTelemetry y quieren trazas, evaluaciones y control de GPU en una sola herramienta autoalojada. Antes de compartir el servidor, cambia las contraseñas por defecto y de la base y decide sobre la telemetría."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/openlit/openlit#readme), [Self-Host OpenLIT](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/installation.mdx) — funciones, licencia e instalación, leídos el 25 de diciembre de 2026",
          "[seed.js](https://github.com/openlit/openlit/blob/main/src/client/prisma/seed.js), [docker-compose.yml](https://github.com/openlit/openlit/blob/main/docker-compose.yml) — cuenta por defecto, puertos y ajustes de Compose",
          "[Anonymous Usage Metrics](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/developer-resources/anonymous-telemetry.mdx) — qué recogen las métricas de uso",
          "[Quickstart](https://github.com/openlit/openlit/blob/main/docs/snippets/quickstart-observability.mdx), [default-models.ts](https://github.com/openlit/openlit/blob/main/src/client/src/lib/platform/providers/default-models.ts) — acceso de la guía, captura de contenido y proveedores locales",
          "[Release openlit-2.3.0](https://github.com/openlit/openlit/releases/tag/openlit-2.3.0) — versión de la plataforma y fecha"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Langfuse](/es/power-local-llm/langfuse-review) — Trazas, evaluaciones y gestión de prompts; las partes empresariales tienen licencia aparte",
          "[Reseña de Arize Phoenix](/es/power-local-llm/phoenix-review) — Se instala con pip; el inicio de sesión está desactivado hasta que lo actives",
          "[Reseña de Opik](/es/power-local-llm/opik-review) — De Comet; la edición autoalojada no tiene gestión de usuarios",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenLIT: toda instalação começa com o mesmo login",
    "seoTitle": "OpenLIT: toda instalação começa com o mesmo login",
    "intro": "O OpenLIT é uma plataforma de código aberto para rastrear, avaliar e proteger agentes de IA, baseada em OpenTelemetry e executada nos seus servidores. O repositório mostra que cada instalação nova cria a mesma conta padrão e vem com a telemetria anônima de uso ativada. Esta análise se baseia no repositório do GitHub e na documentação dele; a PromptQuorum não instalou nem testou o OpenLIT.",
    "metaDescription": "Análise do OpenLIT: rastreamento e avaliações de agentes de IA com Apache 2.0. Uma instalação nova traz um login padrão público e telemetria ativada.",
    "twitterDescription": "Análise do OpenLIT: rastreamento e avaliações de agentes de IA com Apache 2.0. Uma instalação nova traz um login padrão público e telemetria ativada.",
    "audience": "Desenvolvedores que querem saber o que mudar em uma instalação nova do OpenLIT antes que outras pessoas a acessem.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do OpenLIT",
    "targetKeywords": [
      "análise openlit",
      "openlit auto-hospedado",
      "openlit senha padrão",
      "observabilidade llm opentelemetry"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O OpenLIT é uma plataforma Apache 2.0 que registra via OpenTelemetry o que seus aplicativos de IA fazem e avalia os resultados.** **Troque a senha padrão e revise o arquivo do Docker Compose antes de abrir o servidor a outras pessoas.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Qual é o login padrão de um OpenLIT auto-hospedado?",
        "answer": "O script de seed e o guia rápido informam `user@openlit.io` com a senha `openlituser`. A página de perfil tem um formulário para trocar a senha.",
        "bullets": [
          "A conta é criada pelo seed do banco, que roda quando o contêiner inicia.",
          "O arquivo Compose publica o aplicativo web, as portas OTLP e o ClickHouse.",
          "A telemetria anônima fica ativa até `TELEMETRY_ENABLED=false`."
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
        "label": "Antes de instalar o OpenLIT",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OpenLIT?",
        "anchor": "what-is-openlit"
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
        "label": "Fluxo de dados e licença",
        "anchor": "privacy"
      },
      {
        "label": "Ferramentas comparáveis e alternativas",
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
            "text": "O OpenLIT coleta via OpenTelemetry traces e métricas de aplicativos de IA e acrescenta avaliações, proteções, gestão de prompts e monitoramento de custo e GPU."
          },
          {
            "type": "plain-terms",
            "text": "É um painel no seu próprio servidor que mostra o que seus programas de IA perguntaram, o que voltou, quanto demorou e quanto custou."
          }
        ],
        "items": [
          "Versão mais recente da plataforma openlit-2.3.0, de 24 de dezembro de 2026; o código continuava mudando em 25 de dezembro de 2026.",
          "O Docker Compose sobe OpenLIT, ClickHouse e NATS; há um chart Helm para Kubernetes.",
          "A edição da comunidade é Apache 2.0 sem chave de licença; alguns recursos de governança são do OpenLIT Enterprise.",
          "Chamadas a Ollama e vLLM podem ser rastreadas, e o código traz um servidor local compatível com OpenAI como provedor sem chave armazenada."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenLIT",
        "content": "**Os ajustes de fábrica servem para testar no seu computador, não em um servidor acessível a outros.**",
        "items": [
          "Login: `user@openlit.io` / `openlituser` em uma instalação nova. Troque a senha primeiro.",
          "Portas do banco: o arquivo Compose publica o ClickHouse em 9000 e 8123 com a senha padrão `OPENLIT`. Defina `OPENLIT_DB_PASSWORD` ou remova as linhas de portas. As senhas do NATS também são provisórias.",
          "Telemetria: métricas anônimas de uso vão para o PostHog. O arquivo Compose define `TELEMETRY_ENABLED: \"true\"`; mude para `\"false\"` e reinicie.",
          "Conteúdo: o SDK registra prompts e respostas por padrão; `capture_message_content=False` desliga isso.",
          "O que esta página acrescenta: esses padrões de fábrica reunidos, ao lado de outras ferramentas de observabilidade."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o OpenLIT."
      },
      "overview": {
        "id": "what-is-openlit",
        "title": "O que é o OpenLIT?",
        "content": [
          "**O OpenLIT é uma plataforma de observabilidade para agentes e aplicativos de IA que usa OpenTelemetry em vez de um formato próprio.** O painel e o receptor OTLP rodam em um contêiner, e o ClickHouse guarda traces, métricas e logs.",
          "O README cita ainda o monitoramento de agentes de programação como Claude Code, Codex e Cursor, um hub de prompts, um cofre de segredos e um coletor de GPUs NVIDIA, AMD e Intel."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Clone o repositório, suba o Docker Compose e adicione o SDK ao seu aplicativo.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Docker Compose",
            "Como obter": "`git clone https://github.com/openlit/openlit.git`, `docker compose up -d`; Compose 2.24 ou mais recente; aplicativo em 127.0.0.1:3000"
          },
          {
            "Opção": "SDK",
            "Como obter": "`pip install openlit` / `npm install openlit`"
          },
          {
            "Opção": "Preço",
            "Como obter": "Edição da comunidade gratuita sob Apache 2.0; plano Enterprise para recursos de governança"
          },
          {
            "Opção": "Site",
            "Como obter": "[openlit.io](https://openlit.io)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[openlit/openlit](https://github.com/openlit/openlit)"
          }
        ],
        "note": "A versão openlit-2.3.0 é de 24 de dezembro de 2026 e a última mudança de código vista aqui no repositório é de 25 de dezembro de 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Essas funções são descritas pelo próprio projeto e não foram testadas.**"
        ],
        "items": [
          "**Rastreamento:** chamadas a modelos e ferramentas, requisições MCP e etapas de recuperação como dados OpenTelemetry.",
          "**Avaliações:** modelo como juiz, verificações programadas e retorno humano.",
          "**Proteções:** verificações no SDK, por exemplo contra injeção de prompt e temas sensíveis.",
          "**Gestão de prompts:** prompts guardados e versionados em um hub.",
          "**Custos e GPUs:** gasto por modelo e carga, memória, consumo e temperatura da GPU."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e licença",
        "content": [
          "**Segundo o projeto, seus traces ficam na infraestrutura que você opera.** A página de telemetria diz que as métricas não levam e-mails, nomes, chaves, prompts nem conteúdo de traces, mas incluem visitas a páginas, identificadores, contagens e localização aproximada.",
          "As chamadas a modelos vão aos provedores que você configurar. Para um juiz local, o código traz um provedor compatível com OpenAI para servidores como Ollama, vLLM ou LM Studio que dispensa chave no cofre.",
          "O repositório tem licença Apache 2.0; a documentação marca funções personalizadas, logs de auditoria e alertas de eventos como recursos Enterprise."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Ferramentas comparáveis e alternativas",
        "itemHeadings": true,
        "columns": [
          "Ferramenta",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[Langfuse](/pt/power-local-llm/langfuse-review)",
            "Licença": "MIT + ee",
            "Principal diferença": "Rastreamento, avaliações e gestão de prompts; partes corporativas têm licença à parte"
          },
          {
            "Ferramenta": "[Arize Phoenix](/pt/power-local-llm/phoenix-review)",
            "Licença": "Elastic License 2.0",
            "Principal diferença": "Instalável com pip; o login fica desligado até você ativá-lo"
          },
          {
            "Ferramenta": "[Opik](/pt/power-local-llm/opik-review)",
            "Licença": "Apache-2.0",
            "Principal diferença": "Da Comet; a edição auto-hospedada não tem gestão de usuários"
          },
          {
            "Ferramenta": "[Helicone](/pt/power-local-llm/helicone-review)",
            "Licença": "Apache-2.0",
            "Principal diferença": "Registro e análise de requisições; o projeto agora pertence à Experiential Labs"
          }
        ],
        "note": "Licença e recursos vêm da análise de cada ferramenta neste site; nenhuma foi testada em comparação com o OpenLIT."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Dá para desligar a telemetria?",
            "a": "Sim. Defina `TELEMETRY_ENABLED=false` no serviço OpenLIT e reinicie. A interface não tem botão para isso."
          },
          {
            "q": "Precisa de internet ou de conta?",
            "a": "Você mesmo hospeda e entra com uma conta local. Chamadas a modelos hospedados e a telemetria saem da máquina se você não mudar nada."
          },
          {
            "q": "Funciona com Ollama?",
            "a": "Sim, o SDK instrumenta os clientes do Ollama para Python e JavaScript."
          },
          {
            "q": "Preciso de um OpenTelemetry Collector?",
            "a": "Não. Segundo a documentação, o receptor já vem no contêiner do OpenLIT."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OpenLIT serve a equipes que já usam OpenTelemetry e querem rastreamento, avaliações e monitoramento de GPU em uma única ferramenta auto-hospedada. Antes de compartilhar o servidor, troque as senhas padrão e do banco e decida sobre a telemetria."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/openlit/openlit#readme), [Self-Host OpenLIT](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/installation.mdx) — recursos, licença e instalação, lidos em 25 de dezembro de 2026",
          "[seed.js](https://github.com/openlit/openlit/blob/main/src/client/prisma/seed.js), [docker-compose.yml](https://github.com/openlit/openlit/blob/main/docker-compose.yml) — conta padrão, portas e ajustes do Compose",
          "[Anonymous Usage Metrics](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/developer-resources/anonymous-telemetry.mdx) — o que as métricas de uso coletam",
          "[Quickstart](https://github.com/openlit/openlit/blob/main/docs/snippets/quickstart-observability.mdx), [default-models.ts](https://github.com/openlit/openlit/blob/main/src/client/src/lib/platform/providers/default-models.ts) — login do guia, captura de conteúdo e provedores locais",
          "[Release openlit-2.3.0](https://github.com/openlit/openlit/releases/tag/openlit-2.3.0) — versão da plataforma e data"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Langfuse](/pt/power-local-llm/langfuse-review) — Rastreamento, avaliações e gestão de prompts; partes corporativas têm licença à parte",
          "[Análise do Arize Phoenix](/pt/power-local-llm/phoenix-review) — Instalável com pip; o login fica desligado até você ativá-lo",
          "[Análise do Opik](/pt/power-local-llm/opik-review) — Da Comet; a edição auto-hospedada não tem gestão de usuários",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenLIT：新規導入は既定ログイン付きで始まる",
    "seoTitle": "OpenLIT：新規導入は既定ログイン付きで始まる",
    "intro": "OpenLITは、AIエージェントを追跡、評価、保護するオープンソースの基盤です。OpenTelemetryを土台にし、自分のサーバーで動かします。リポジトリを見ると、新規導入のたびに同じ既定アカウントが作られ、匿名の利用統計が有効な状態で配布されています。本記事はGitHubリポジトリと内部の文書に基づきます。PromptQuorumはOpenLITを導入も試用もしていません。",
    "metaDescription": "AIエージェントを追跡・評価するApache 2.0の基盤OpenLITを整理しました。新規導入には公開済みの既定ログインがあり、匿名の利用統計が有効です。",
    "twitterDescription": "AIエージェントを追跡・評価するApache 2.0の基盤OpenLITを整理しました。新規導入には公開済みの既定ログインがあり、匿名の利用統計が有効です。",
    "audience": "他の人がアクセスできるようにする前に、新しいOpenLIT環境で何を変えるべきかを知りたい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenLIT レビュー",
    "targetKeywords": [
      "openlit レビュー",
      "openlit セルフホスト",
      "openlit 初期パスワード",
      "llm 可観測性 opentelemetry"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenLITは、AIアプリの動作をOpenTelemetryで記録し、結果を採点するApache 2.0の基盤です。** **他の人がサーバーに届く前に、既定パスワードを変え、Docker Composeファイルを確認してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "自前運用のOpenLITの既定ログインは何ですか。",
        "answer": "シードスクリプトとクイックスタートには、`user@openlit.io` とパスワード `openlituser` が記載されています。プロフィール画面に変更フォームがあります。",
        "bullets": [
          "アカウントはコンテナ起動時に実行されるデータベースのシードで作られます。",
          "ComposeファイルはWeb画面、OTLPポート、ClickHouseを公開します。",
          "匿名の利用統計は `TELEMETRY_ENABLED=false` にするまで有効です。"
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
        "label": "OpenLITを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenLITとは",
        "anchor": "what-is-openlit"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとライセンス",
        "anchor": "privacy"
      },
      {
        "label": "競合ツールと代替候補",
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
        "label": "出典",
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
            "text": "OpenLITはOpenTelemetryでAIアプリのトレースと指標を集め、評価、ガードレール、プロンプト管理、費用とGPUの監視を加えます。"
          },
          {
            "type": "plain-terms",
            "text": "AIプログラムが何を尋ね、何が返り、どれだけ時間と費用がかかったかを、自分のサーバー上の画面で確認できます。"
          }
        ],
        "items": [
          "プラットフォームの最新版openlit-2.3.0は2026年12月24日付で、2026年12月25日にもコードが更新されています。",
          "Docker ComposeでOpenLIT、ClickHouse、NATSが起動します。Kubernetes向けにはHelmチャートがあります。",
          "コミュニティ版はライセンスキー不要のApache 2.0で、一部の統制機能はOpenLIT Enterpriseに含まれます。",
          "OllamaやvLLMの呼び出しを追跡でき、コードにはキー保存が不要なOpenAI互換のローカル提供元があります。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenLITを導入する前に",
        "content": "**出荷時の設定は手元の試用向けで、他の人が接続できるサーバー向けではありません。**",
        "items": [
          "既定ログイン：新規導入では `user@openlit.io` / `openlituser` です。まずパスワードを変えてください。",
          "データベースのポート：ComposeファイルはClickHouseを9000と8123で公開し、既定パスワードは `OPENLIT` です。`OPENLIT_DB_PASSWORD` を設定するか、ポート行を削除してください。NATSのパスワードも仮の値です。",
          "利用統計：匿名の指標がPostHogに送られます。Composeファイルは `TELEMETRY_ENABLED: \"true\"` を指定しているため、この行を `\"false\"` にして再起動します。",
          "内容：SDKは既定でプロンプトと回答を記録します。`capture_message_content=False` で無効にできます。",
          "本ページの役割：こうした初期設定を、他の可観測性ツールと並べて一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはOpenLITを導入も試用もしていません。"
      },
      "overview": {
        "id": "what-is-openlit",
        "title": "OpenLITとは",
        "content": [
          "**OpenLITは、独自形式ではなくOpenTelemetryを使う、AIエージェントとアプリ向けの可観測性基盤です。** 画面とOTLP受信部は1つのコンテナで動き、ClickHouseがトレース、指標、ログを保存します。",
          "READMEには、Claude Code、Codex、Cursorなどのコーディングエージェント監視、プロンプトハブ、シークレット保管庫、NVIDIA、AMD、Intel向けGPUコレクターも挙げられています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**リポジトリを複製し、Docker Composeを起動して、アプリにSDKを追加します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Docker Compose",
            "入手方法": "`git clone https://github.com/openlit/openlit.git`, `docker compose up -d`。Compose 2.24以降、画面は127.0.0.1:3000"
          },
          {
            "項目": "SDK",
            "入手方法": "`pip install openlit` / `npm install openlit`"
          },
          {
            "項目": "料金",
            "入手方法": "コミュニティ版はApache 2.0で無料。統制機能はEnterprise版"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[openlit.io](https://openlit.io)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[openlit/openlit](https://github.com/openlit/openlit)"
          }
        ],
        "note": "openlit-2.3.0は2026年12月24日付で、リポジトリで確認できた直近のコード変更は2026年12月25日です。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**以下はプロジェクト自身の文書に記載された機能で、当サイトでは試していません。**"
        ],
        "items": [
          "**トレース：** モデルやツールの呼び出し、MCP要求、検索の手順をOpenTelemetryデータとして記録。",
          "**評価：** モデルによる採点、プログラムによる検査、人の評価。",
          "**ガードレール：** プロンプトインジェクションや扱いに注意が必要な話題などをSDKで検査。",
          "**プロンプト管理：** ハブに保存して版を管理。",
          "**費用とGPU：** モデルごとの費用と、GPUの負荷、メモリ、電力、温度。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとライセンス",
        "content": [
          "**プロジェクトによれば、トレースは利用者が運用する基盤内にとどまります。** 利用統計の説明ページでは、メール、氏名、キー、プロンプト、トレース内容は送らないとされますが、ページ閲覧、識別子、件数、おおよその位置は含まれます。",
          "モデル呼び出しは設定した提供元に送られます。ローカルの採点モデルには、Ollama、vLLM、LM StudioなどのOpenAI互換サーバー用の提供元がコードにあり、保管庫のキーは不要です。",
          "リポジトリはApache 2.0です。独自ロール、監査ログ、イベント通知は文書でEnterprise機能とされています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合ツールと代替候補",
        "itemHeadings": true,
        "columns": [
          "ツール",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[Langfuse](/ja/power-local-llm/langfuse-review)",
            "ライセンス": "MIT + ee",
            "主な違い": "トレース、評価、プロンプト管理。企業向け部分は別ライセンス"
          },
          {
            "ツール": "[Arize Phoenix](/ja/power-local-llm/phoenix-review)",
            "ライセンス": "Elastic License 2.0",
            "主な違い": "pipで導入可能。ログインは有効化するまでオフ"
          },
          {
            "ツール": "[Opik](/ja/power-local-llm/opik-review)",
            "ライセンス": "Apache-2.0",
            "主な違い": "Comet製。自前運用版にはユーザー管理がない"
          },
          {
            "ツール": "[Helicone](/ja/power-local-llm/helicone-review)",
            "ライセンス": "Apache-2.0",
            "主な違い": "リクエストの記録と分析。現在はExperiential Labs傘下"
          }
        ],
        "note": "ライセンスと機能は、当サイトの各ツールの紹介記事に基づきます。OpenLITとの比較試験は行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "利用統計は停止できますか。",
            "a": "できます。OpenLITサービスに `TELEMETRY_ENABLED=false` を設定して再起動します。画面上の切り替えはありません。"
          },
          {
            "q": "インターネットやアカウントは必要ですか。",
            "a": "自分で運用し、ローカルのアカウントでログインします。変更しない限り、外部モデルへの呼び出しと利用統計は端末の外に出ます。"
          },
          {
            "q": "Ollamaで使えますか。",
            "a": "はい。SDKはPythonとJavaScriptのOllamaクライアントを計装します。"
          },
          {
            "q": "OpenTelemetry Collectorは必要ですか。",
            "a": "不要です。文書によると受信部はOpenLITコンテナに内蔵されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "OpenLITは、すでにOpenTelemetryを使い、トレース、評価、GPU監視を1つの自前運用ツールにまとめたいチームに向いています。サーバーを共有する前に、既定とデータベースのパスワードを変え、利用統計の扱いを決めてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/openlit/openlit#readme), [Self-Host OpenLIT](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/installation.mdx) — 機能、ライセンス、導入手順。2026年12月25日確認",
          "[seed.js](https://github.com/openlit/openlit/blob/main/src/client/prisma/seed.js), [docker-compose.yml](https://github.com/openlit/openlit/blob/main/docker-compose.yml) — 既定アカウント、ポート、Compose設定",
          "[Anonymous Usage Metrics](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/developer-resources/anonymous-telemetry.mdx) — 利用統計の収集内容",
          "[Quickstart](https://github.com/openlit/openlit/blob/main/docs/snippets/quickstart-observability.mdx), [default-models.ts](https://github.com/openlit/openlit/blob/main/src/client/src/lib/platform/providers/default-models.ts) — クイックスタートのログイン、内容の記録、ローカル提供元",
          "[Release openlit-2.3.0](https://github.com/openlit/openlit/releases/tag/openlit-2.3.0) — プラットフォームの版と日付"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Langfuse レビュー](/ja/power-local-llm/langfuse-review) — トレース、評価、プロンプト管理。企業向け部分は別ライセンス",
          "[Arize Phoenix レビュー](/ja/power-local-llm/phoenix-review) — pipで導入可能。ログインは有効化するまでオフ",
          "[Opik レビュー](/ja/power-local-llm/opik-review) — Comet製。自前運用版にはユーザー管理がない",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenLIT:每次全新自托管安装都带默认登录账号",
    "seoTitle": "OpenLIT:每次全新自托管安装都带默认登录账号",
    "intro": "OpenLIT 是一个开源平台,用于追踪、评估和防护 AI 智能体,基于 OpenTelemetry,运行在自己的服务器上。从仓库可以看到,每次全新安装都会创建同一个默认账号,并默认开启匿名使用统计。本文依据 GitHub 仓库及其中的文档,PromptQuorum 没有安装或测试过 OpenLIT。",
    "metaDescription": "OpenLIT 是用于追踪和评估 AI 智能体的 Apache 2.0 平台。本文整理其公开资料:全新安装带有公开的默认登录账号,匿名使用统计默认开启,数据库端口对外发布,部署给他人访问之前应先修改密码和配置。",
    "twitterDescription": "OpenLIT 是用于追踪和评估 AI 智能体的 Apache 2.0 平台。本文整理其公开资料:全新安装带有公开的默认登录账号,匿名使用统计默认开启,数据库端口对外发布,部署给他人访问之前应先修改密码和配置。",
    "audience": "想知道在他人能够访问之前,新装的 OpenLIT 需要改哪些设置的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenLIT 评测",
    "targetKeywords": [
      "openlit 评测",
      "openlit 自托管",
      "openlit 默认密码",
      "大模型可观测性 opentelemetry"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenLIT 是一个 Apache 2.0 平台,通过 OpenTelemetry 记录 AI 应用的行为并对结果评分。** **在别人能访问服务器之前,请修改默认密码并检查 Docker Compose 文件。**",
    "quickAnswerTop": {
      "zh": {
        "question": "自托管 OpenLIT 的默认登录账号是什么?",
        "answer": "种子脚本和快速入门给出的是 `user@openlit.io`,密码 `openlituser`。个人资料页面提供修改密码的表单。",
        "bullets": [
          "该账号由容器启动时运行的数据库种子脚本创建。",
          "Compose 文件对外发布网页应用、OTLP 端口和 ClickHouse。",
          "匿名使用统计在设置 `TELEMETRY_ENABLED=false` 之前一直开启。"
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
        "label": "安装 OpenLIT 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenLIT 是什么?",
        "anchor": "what-is-openlit"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料可确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与许可证",
        "anchor": "privacy"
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
            "text": "OpenLIT 通过 OpenTelemetry 收集 AI 应用的追踪和指标,并提供评估、防护规则、提示词管理以及成本和 GPU 监控。"
          },
          {
            "type": "plain-terms",
            "text": "它是装在自己服务器上的仪表盘,显示 AI 程序问了什么、得到什么、用了多久、花了多少钱。"
          }
        ],
        "items": [
          "平台最新版本 openlit-2.3.0 发布于 2026年12月24日,2026年12月25日仍有代码更新。",
          "Docker Compose 启动 OpenLIT、ClickHouse 和 NATS;Kubernetes 可用 Helm chart。",
          "社区版采用 Apache 2.0,无需许可证密钥;部分治理功能属于 OpenLIT Enterprise。",
          "可追踪 Ollama 和 vLLM 调用,代码中还提供无需保存密钥的 OpenAI 兼容本地服务商。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenLIT 之前",
        "content": "**出厂设置适合在自己电脑上试用,不适合他人可访问的服务器。**",
        "items": [
          "默认登录:全新安装为 `user@openlit.io` / `openlituser`,请先改密码。",
          "数据库端口:Compose 文件在 9000 和 8123 端口发布 ClickHouse,默认密码为 `OPENLIT`。请设置 `OPENLIT_DB_PASSWORD` 或删除端口配置。NATS 密码同样是占位值。",
          "使用统计:匿名指标发送到 PostHog。Compose 文件写明 `TELEMETRY_ENABLED: \"true\"`,请改为 `\"false\"` 并重启。",
          "内容记录:SDK 默认记录提示词和回答,`capture_message_content=False` 可关闭。",
          "本页的作用:把这些默认设置集中列出,并与其他可观测性工具放在一起。"
        ],
        "note": "资料读取于 2026年12月25日;PromptQuorum 没有安装或测试过 OpenLIT。"
      },
      "overview": {
        "id": "what-is-openlit",
        "title": "OpenLIT 是什么?",
        "content": [
          "**OpenLIT 是面向 AI 智能体和应用的可观测性平台,使用 OpenTelemetry 而不是自有数据格式。** 仪表盘和 OTLP 接收器在同一个容器中运行,ClickHouse 存储追踪、指标和日志。",
          "README 还列出了对 Claude Code、Codex、Cursor 等编程智能体的监控、提示词中心、密钥保险库,以及支持 NVIDIA、AMD 和 Intel 显卡的 GPU 采集器。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**克隆仓库,启动 Docker Compose,再把 SDK 加入应用。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Docker Compose",
            "获取方式": "`git clone https://github.com/openlit/openlit.git`, `docker compose up -d`;需要 Compose 2.24 或更新版本,访问 127.0.0.1:3000"
          },
          {
            "项目": "SDK",
            "获取方式": "`pip install openlit` / `npm install openlit`"
          },
          {
            "项目": "价格",
            "获取方式": "社区版按 Apache 2.0 免费;治理功能属于 Enterprise 版"
          },
          {
            "项目": "官网",
            "获取方式": "[openlit.io](https://openlit.io)"
          },
          {
            "项目": "源代码",
            "获取方式": "[openlit/openlit](https://github.com/openlit/openlit)"
          }
        ],
        "note": "openlit-2.3.0 版本日期为 2026年12月24日,本次在仓库中看到的最近代码改动为 2026年12月25日。"
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的功能",
        "content": [
          "**以下功能来自项目自身的文档,本站未做测试。**"
        ],
        "items": [
          "**追踪:** 以 OpenTelemetry 数据记录模型调用、工具调用、MCP 请求和检索步骤。",
          "**评估:** 模型评审、程序化检查和人工反馈。",
          "**防护规则:** 在 SDK 中检查提示注入、敏感话题等。",
          "**提示词管理:** 在提示词中心保存并管理版本。",
          "**成本与 GPU:** 按模型统计花费,监控 GPU 负载、显存、功耗和温度。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与许可证",
        "content": [
          "**按项目说明,追踪数据保留在你自己运行的基础设施中。** 使用统计页面称不会发送邮箱、姓名、密钥、提示词或追踪内容,但包含页面访问、标识符、数量和大致位置。",
          "模型调用发送给你配置的服务商。若使用本地评审模型,代码中有 OpenAI 兼容服务商,适用于 Ollama、vLLM 或 LM Studio 等服务器,无需在保险库中存放密钥。",
          "仓库采用 Apache 2.0;文档将自定义角色、审计日志和事件告警标为 Enterprise 功能。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类工具与替代方案",
        "itemHeadings": true,
        "columns": [
          "工具",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[Langfuse](/zh/power-local-llm/langfuse-review)",
            "许可证": "MIT + ee",
            "主要区别": "追踪、评估与提示词管理；企业功能单独授权"
          },
          {
            "工具": "[Arize Phoenix](/zh/power-local-llm/phoenix-review)",
            "许可证": "Elastic License 2.0",
            "主要区别": "可用 pip 安装；登录功能需手动开启"
          },
          {
            "工具": "[Opik](/zh/power-local-llm/opik-review)",
            "许可证": "Apache-2.0",
            "主要区别": "由 Comet 开发；自托管版没有用户管理"
          },
          {
            "工具": "[Helicone](/zh/power-local-llm/helicone-review)",
            "许可证": "Apache-2.0",
            "主要区别": "请求日志与分析；项目现归属 Experiential Labs"
          }
        ],
        "note": "许可证和功能来自本站对各工具的介绍,未与 OpenLIT 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能关闭使用统计吗?",
            "a": "可以。在 OpenLIT 服务上设置 `TELEMETRY_ENABLED=false` 并重启。界面中没有开关。"
          },
          {
            "q": "需要联网或账号吗?",
            "a": "由你自行部署,用本地账号登录。若不修改设置,对云端模型的调用和使用统计仍会发出。"
          },
          {
            "q": "支持 Ollama 吗?",
            "a": "支持,SDK 可为 Python 和 JavaScript 的 Ollama 客户端自动埋点。"
          },
          {
            "q": "需要 OpenTelemetry Collector 吗?",
            "a": "不需要。文档称接收器已内置在 OpenLIT 容器中。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OpenLIT 适合已经使用 OpenTelemetry、希望在一个自托管工具中完成追踪、评估和 GPU 监控的团队。共享服务器之前,请修改默认账号和数据库密码,并决定是否保留使用统计。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[README](https://github.com/openlit/openlit#readme), [Self-Host OpenLIT](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/installation.mdx) — 功能、许可证和安装方法,读取于 2026年12月25日",
          "[seed.js](https://github.com/openlit/openlit/blob/main/src/client/prisma/seed.js), [docker-compose.yml](https://github.com/openlit/openlit/blob/main/docker-compose.yml) — 默认账号、端口和 Compose 设置",
          "[Anonymous Usage Metrics](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/developer-resources/anonymous-telemetry.mdx) — 使用统计收集的内容",
          "[Quickstart](https://github.com/openlit/openlit/blob/main/docs/snippets/quickstart-observability.mdx), [default-models.ts](https://github.com/openlit/openlit/blob/main/src/client/src/lib/platform/providers/default-models.ts) — 快速入门账号、内容记录和本地服务商",
          "[Release openlit-2.3.0](https://github.com/openlit/openlit/releases/tag/openlit-2.3.0) — 平台版本与日期"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Langfuse 介绍](/zh/power-local-llm/langfuse-review) — 追踪、评估与提示词管理；企业功能单独授权",
          "[Arize Phoenix 介绍](/zh/power-local-llm/phoenix-review) — 可用 pip 安装；登录功能需手动开启",
          "[Opik 介绍](/zh/power-local-llm/opik-review) — 由 Comet 开发；自托管版没有用户管理",
          "[本地 LLM 软件目录](/zh/directory) — 完整的本地 AI 工具清单。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenLIT: كل تثبيت ذاتي جديد يبدأ بحساب دخول افتراضي",
    "seoTitle": "OpenLIT: كل تثبيت ذاتي جديد يبدأ بحساب دخول افتراضي",
    "intro": "OpenLIT منصة مفتوحة المصدر لتتبع وكلاء الذكاء الاصطناعي وتقييمهم وحمايتهم، مبنية على OpenTelemetry وتعمل على خوادمك. يُظهر المستودع أن كل تثبيت جديد ينشئ الحساب الافتراضي نفسه ويأتي وإحصاءات الاستخدام المجهولة مفعّلة. تستند هذه المراجعة إلى مستودع GitHub والوثائق الموجودة فيه؛ ولم يثبّت PromptQuorum منصة OpenLIT ولم يختبرها.",
    "metaDescription": "مراجعة OpenLIT: تتبع وتقييم وكلاء الذكاء الاصطناعي بترخيص Apache 2.0. التثبيت الجديد يأتي بحساب دخول افتراضي منشور وإحصاءات استخدام مفعّلة.",
    "twitterDescription": "مراجعة OpenLIT: تتبع وتقييم وكلاء الذكاء الاصطناعي بترخيص Apache 2.0. التثبيت الجديد يأتي بحساب دخول افتراضي منشور وإحصاءات استخدام مفعّلة.",
    "audience": "المطورون الذين يريدون معرفة ما يجب تغييره في تثبيت OpenLIT جديد قبل أن يصل إليه آخرون.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة OpenLIT",
    "targetKeywords": [
      "مراجعة openlit",
      "openlit استضافة ذاتية",
      "openlit كلمة المرور الافتراضية",
      "مراقبة llm عبر opentelemetry"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenLIT منصة بترخيص Apache 2.0 تسجل عبر OpenTelemetry ما تفعله تطبيقات الذكاء الاصطناعي لديك وتقيّم النتائج.** **غيّر كلمة المرور الافتراضية وراجع ملف Docker Compose قبل أن يصل أحد إلى الخادم.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ما حساب الدخول الافتراضي في OpenLIT ذاتي الاستضافة؟",
        "answer": "يذكر سكربت التهيئة ودليل البدء `user@openlit.io` بكلمة المرور `openlituser`. وفي صفحة الملف الشخصي نموذج لتغيير كلمة المرور.",
        "bullets": [
          "ينشئ الحسابَ سكربتُ تهيئة قاعدة البيانات عند تشغيل الحاوية.",
          "ينشر ملف Compose تطبيق الويب ومنافذ OTLP وقاعدة ClickHouse.",
          "تبقى الإحصاءات المجهولة مفعّلة حتى ضبط `TELEMETRY_ENABLED=false`."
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
        "label": "قبل تثبيت OpenLIT",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OpenLIT؟",
        "anchor": "what-is-openlit"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والترخيص",
        "anchor": "privacy"
      },
      {
        "label": "أدوات مشابهة وبدائل",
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
            "text": "تجمع OpenLIT عبر OpenTelemetry تتبعات تطبيقات الذكاء الاصطناعي ومقاييسها، وتضيف التقييم وقواعد الحماية وإدارة الأوامر ومراقبة الكلفة ووحدات GPU."
          },
          {
            "type": "plain-terms",
            "text": "إنها لوحة على خادمك تعرض ما سألته برامج الذكاء الاصطناعي، وما عاد إليها، وكم استغرق وكم كلّف."
          }
        ],
        "items": [
          "أحدث إصدار للمنصة openlit-2.3.0 بتاريخ 24 ديسمبر 2026، واستمر تعديل الشيفرة في 25 ديسمبر 2026.",
          "يشغّل Docker Compose كلاً من OpenLIT وClickHouse وNATS، ولـ Kubernetes مخطط Helm.",
          "نسخة المجتمع بترخيص Apache 2.0 دون مفتاح ترخيص، وبعض ميزات الحوكمة تتبع OpenLIT Enterprise.",
          "يمكن تتبع استدعاءات Ollama وvLLM، وتذكر الشيفرة خادماً محلياً متوافقاً مع OpenAI كمزوّد دون مفتاح محفوظ."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenLIT",
        "content": "**الإعدادات المرفقة تناسب التجربة على حاسوبك، لا خادماً يصل إليه غيرك.**",
        "items": [
          "حساب الدخول: `user@openlit.io` / `openlituser` في التثبيت الجديد. غيّر كلمة المرور أولاً.",
          "منافذ قاعدة البيانات: ينشر ملف Compose قاعدة ClickHouse على 9000 و8123 بكلمة المرور الافتراضية `OPENLIT`. اضبط `OPENLIT_DB_PASSWORD` أو احذف أسطر المنافذ. وكلمات مرور NATS قيم مؤقتة أيضاً.",
          "الإحصاءات: تُرسل مقاييس استخدام مجهولة إلى PostHog. يضبط ملف Compose السطر `TELEMETRY_ENABLED: \"true\"`، فغيّره إلى `\"false\"` وأعد التشغيل.",
          "المحتوى: تسجل حزمة التطوير الأوامر والإجابات افتراضياً، ويوقف ذلك `capture_message_content=False`.",
          "ما تضيفه هذه الصفحة: جمع هذه الإعدادات الافتراضية في مكان واحد إلى جانب أدوات مراقبة أخرى."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum منصة OpenLIT ولم يختبرها."
      },
      "overview": {
        "id": "what-is-openlit",
        "title": "ما هو OpenLIT؟",
        "content": [
          "**OpenLIT منصة مراقبة لوكلاء الذكاء الاصطناعي وتطبيقاته تستخدم OpenTelemetry بدلاً من صيغة خاصة.** تعمل اللوحة ومستقبل OTLP في حاوية واحدة، وتحفظ ClickHouse التتبعات والمقاييس والسجلات.",
          "يذكر README أيضاً مراقبة وكلاء البرمجة مثل Claude Code وCodex وCursor، ومركزاً للأوامر، وخزنة للأسرار، وجامعاً لبيانات بطاقات NVIDIA وAMD وIntel."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**انسخ المستودع وشغّل Docker Compose ثم أضف حزمة التطوير إلى تطبيقك.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Docker Compose",
            "كيفية الحصول عليه": "`git clone https://github.com/openlit/openlit.git`, `docker compose up -d`؛ Compose 2.24 أو أحدث؛ التطبيق على 127.0.0.1:3000"
          },
          {
            "الخيار": "حزمة التطوير",
            "كيفية الحصول عليه": "`pip install openlit` / `npm install openlit`"
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "نسخة المجتمع مجانية بترخيص Apache 2.0؛ مستوى Enterprise لميزات الحوكمة"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[openlit.io](https://openlit.io)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[openlit/openlit](https://github.com/openlit/openlit)"
          }
        ],
        "note": "تاريخ الإصدار openlit-2.3.0 هو 24 ديسمبر 2026، وآخر تعديل للشيفرة رُصد هنا في المستودع بتاريخ 25 ديسمبر 2026."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**هذه الوظائف يصفها المشروع في وثائقه ولم تُختبر.**"
        ],
        "items": [
          "**التتبع:** استدعاءات النماذج والأدوات وطلبات MCP وخطوات الاسترجاع كبيانات OpenTelemetry.",
          "**التقييم:** نموذج حَكَم وفحوص برمجية وملاحظات بشرية.",
          "**قواعد الحماية:** فحوص في حزمة التطوير، مثلاً ضد حقن الأوامر والمواضيع الحساسة.",
          "**إدارة الأوامر:** حفظ الأوامر وإصداراتها في مركز واحد.",
          "**الكلفة ووحدات GPU:** الإنفاق لكل نموذج وحمل البطاقة وذاكرتها وطاقتها وحرارتها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والترخيص",
        "content": [
          "**بحسب المشروع تبقى تتبعاتك داخل البنية التي تشغّلها.** وتقول صفحة الإحصاءات إنها لا تتضمن بريداً أو أسماء أو مفاتيح أو أوامر أو محتوى تتبعات، لكنها تشمل زيارات الصفحات والمعرّفات والأعداد والموقع التقريبي.",
          "تذهب استدعاءات النماذج إلى المزوّدين الذين تضبطهم. وللحَكَم المحلي تذكر الشيفرة مزوّداً متوافقاً مع OpenAI لخوادم مثل Ollama وvLLM وLM Studio لا يحتاج مفتاحاً في الخزنة.",
          "المستودع بترخيص Apache 2.0، وتصنّف الوثائق الأدوار المخصصة وسجلات التدقيق وتنبيهات الأحداث ضمن ميزات Enterprise."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "أدوات مشابهة وبدائل",
        "itemHeadings": true,
        "columns": [
          "الأداة",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "الأداة": "[Langfuse](/ar/power-local-llm/langfuse-review)",
            "الترخيص": "MIT + ee",
            "الفرق الرئيسي": "التتبع والتقييم وإدارة الأوامر؛ أجزاء المؤسسات بترخيص منفصل"
          },
          {
            "الأداة": "[Arize Phoenix](/ar/power-local-llm/phoenix-review)",
            "الترخيص": "Elastic License 2.0",
            "الفرق الرئيسي": "يُثبَّت عبر pip، وتسجيل الدخول معطّل حتى تفعّله"
          },
          {
            "الأداة": "[Opik](/ar/power-local-llm/opik-review)",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "من Comet؛ النسخة ذاتية الاستضافة بلا إدارة مستخدمين"
          },
          {
            "الأداة": "[Helicone](/ar/power-local-llm/helicone-review)",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "تسجيل الطلبات وتحليلها؛ المشروع تابع الآن لشركة Experiential Labs"
          }
        ],
        "note": "التراخيص والميزات مأخوذة من مراجعة كل أداة على هذا الموقع، ولم تُختبر أي منها مقارنةً بـ OpenLIT."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكن إيقاف إحصاءات الاستخدام؟",
            "a": "نعم. اضبط `TELEMETRY_ENABLED=false` على خدمة OpenLIT وأعد التشغيل. لا يوجد مفتاح في الواجهة."
          },
          {
            "q": "هل تحتاج إلى الإنترنت أو حساب؟",
            "a": "تستضيفها بنفسك وتدخل بحساب محلي. وتخرج الاستدعاءات إلى النماذج السحابية والإحصاءات من الجهاز ما لم تغيّر ذلك."
          },
          {
            "q": "هل تعمل مع Ollama؟",
            "a": "نعم، تضيف حزمة التطوير التتبع إلى عملاء Ollama في Python وJavaScript."
          },
          {
            "q": "هل أحتاج إلى OpenTelemetry Collector؟",
            "a": "لا. تقول الوثائق إن المستقبل مدمج في حاوية OpenLIT."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب OpenLIT الفرق التي تستخدم OpenTelemetry وتريد التتبع والتقييم ومراقبة GPU في أداة واحدة ذاتية الاستضافة. قبل مشاركة الخادم غيّر كلمات المرور الافتراضية وكلمات مرور قاعدة البيانات وقرّر بشأن الإحصاءات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/openlit/openlit#readme), [Self-Host OpenLIT](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/installation.mdx) — الوظائف والترخيص والتثبيت، قُرئت في 25 ديسمبر 2026",
          "[seed.js](https://github.com/openlit/openlit/blob/main/src/client/prisma/seed.js), [docker-compose.yml](https://github.com/openlit/openlit/blob/main/docker-compose.yml) — الحساب الافتراضي والمنافذ وإعدادات Compose",
          "[Anonymous Usage Metrics](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/developer-resources/anonymous-telemetry.mdx) — ما تجمعه إحصاءات الاستخدام",
          "[Quickstart](https://github.com/openlit/openlit/blob/main/docs/snippets/quickstart-observability.mdx), [default-models.ts](https://github.com/openlit/openlit/blob/main/src/client/src/lib/platform/providers/default-models.ts) — حساب دليل البدء وتسجيل المحتوى والمزوّدون المحليون",
          "[Release openlit-2.3.0](https://github.com/openlit/openlit/releases/tag/openlit-2.3.0) — إصدار المنصة وتاريخه"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Langfuse](/ar/power-local-llm/langfuse-review) — التتبع والتقييم وإدارة الأوامر؛ أجزاء المؤسسات بترخيص منفصل",
          "[مراجعة Arize Phoenix](/ar/power-local-llm/phoenix-review) — يُثبَّت عبر pip، وتسجيل الدخول معطّل حتى تفعّله",
          "[مراجعة Opik](/ar/power-local-llm/opik-review) — من Comet؛ النسخة ذاتية الاستضافة بلا إدارة مستخدمين",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenLIT: 새 설치는 기본 로그인 계정으로 시작",
    "seoTitle": "OpenLIT: 새 설치는 기본 로그인 계정으로 시작",
    "intro": "OpenLIT는 AI 에이전트를 추적하고 평가하고 보호하는 오픈소스 플랫폼으로, OpenTelemetry를 기반으로 자체 서버에서 실행합니다. 저장소를 보면 새로 설치할 때마다 같은 기본 계정이 만들어지고 익명 사용 통계가 켜진 상태로 배포됩니다. 이 리뷰는 GitHub 저장소와 그 안의 문서를 근거로 하며, PromptQuorum은 OpenLIT를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "AI 에이전트를 추적하고 평가하는 Apache 2.0 플랫폼 OpenLIT를 정리했습니다. 새 설치에는 공개된 기본 로그인 계정이 있고 익명 사용 통계가 켜져 있습니다.",
    "twitterDescription": "AI 에이전트를 추적하고 평가하는 Apache 2.0 플랫폼 OpenLIT를 정리했습니다. 새 설치에는 공개된 기본 로그인 계정이 있고 익명 사용 통계가 켜져 있습니다.",
    "audience": "다른 사람이 접속하기 전에 새 OpenLIT 설치에서 무엇을 바꿔야 하는지 알고 싶은 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenLIT 리뷰",
    "targetKeywords": [
      "openlit 리뷰",
      "openlit 셀프호스팅",
      "openlit 기본 비밀번호",
      "llm 옵저버빌리티 opentelemetry"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenLIT는 AI 애플리케이션의 동작을 OpenTelemetry로 기록하고 결과에 점수를 매기는 Apache 2.0 플랫폼입니다.** **다른 사람이 서버에 접속하기 전에 기본 비밀번호를 바꾸고 Docker Compose 파일을 확인하세요.**",
    "quickAnswerTop": {
      "ko": {
        "question": "자체 호스팅 OpenLIT의 기본 로그인은 무엇입니까?",
        "answer": "시드 스크립트와 빠른 시작 문서에는 `user@openlit.io`와 비밀번호 `openlituser`가 적혀 있습니다. 프로필 화면에 비밀번호 변경 양식이 있습니다.",
        "bullets": [
          "이 계정은 컨테이너가 시작될 때 실행되는 데이터베이스 시드가 만듭니다.",
          "Compose 파일은 웹 화면, OTLP 포트, ClickHouse를 외부에 공개합니다.",
          "익명 사용 통계는 `TELEMETRY_ENABLED=false`로 바꾸기 전까지 켜져 있습니다."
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
        "label": "OpenLIT 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenLIT란?",
        "anchor": "what-is-openlit"
      },
      {
        "label": "설치 및 이용",
        "anchor": "get-it"
      },
      {
        "label": "자료에서 확인되는 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 라이선스",
        "anchor": "privacy"
      },
      {
        "label": "비슷한 도구와 대안",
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
            "text": "OpenLIT는 OpenTelemetry로 AI 애플리케이션의 트레이스와 지표를 모으고 평가, 가드레일, 프롬프트 관리, 비용 및 GPU 모니터링을 더합니다."
          },
          {
            "type": "plain-terms",
            "text": "AI 프로그램이 무엇을 물었고 무엇을 받았는지, 시간과 비용이 얼마나 들었는지 자체 서버의 화면에서 확인하는 도구입니다."
          }
        ],
        "items": [
          "플랫폼 최신 버전 openlit-2.3.0은 2026년 12월 24일자이며, 2026년 12월 25일에도 코드가 갱신되었습니다.",
          "Docker Compose로 OpenLIT, ClickHouse, NATS가 실행되며 Kubernetes용 Helm 차트도 있습니다.",
          "커뮤니티 에디션은 라이선스 키 없는 Apache 2.0이며, 일부 거버넌스 기능은 OpenLIT Enterprise에 속합니다.",
          "Ollama와 vLLM 호출을 추적할 수 있고, 코드에는 키 저장이 필요 없는 OpenAI 호환 로컬 공급자가 있습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenLIT 설치 전에 확인할 점",
        "content": "**기본 설정은 내 컴퓨터에서 시험하기에 맞고, 다른 사람이 접속하는 서버에는 맞지 않습니다.**",
        "items": [
          "기본 로그인: 새 설치에서는 `user@openlit.io` / `openlituser`입니다. 비밀번호부터 바꾸세요.",
          "데이터베이스 포트: Compose 파일은 ClickHouse를 9000과 8123 포트로 공개하며 기본 비밀번호는 `OPENLIT`입니다. `OPENLIT_DB_PASSWORD`를 설정하거나 포트 줄을 지우세요. NATS 비밀번호도 임시 값입니다.",
          "사용 통계: 익명 지표가 PostHog로 전송됩니다. Compose 파일이 `TELEMETRY_ENABLED: \"true\"`를 지정하므로 이 줄을 `\"false\"`로 바꾸고 다시 시작하세요.",
          "내용 기록: SDK는 기본으로 프롬프트와 답변을 기록합니다. `capture_message_content=False`로 끌 수 있습니다.",
          "이 페이지의 역할: 이런 기본 설정을 다른 관측 도구와 함께 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 OpenLIT를 설치하거나 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-openlit",
        "title": "OpenLIT란?",
        "content": [
          "**OpenLIT는 자체 데이터 형식 대신 OpenTelemetry를 사용하는 AI 에이전트 및 애플리케이션용 옵저버빌리티 플랫폼입니다.** 화면과 OTLP 수신기는 한 컨테이너에서 실행되고 ClickHouse가 트레이스, 지표, 로그를 저장합니다.",
          "README에는 Claude Code, Codex, Cursor 같은 코딩 에이전트 모니터링, 프롬프트 허브, 비밀 값 보관소, NVIDIA, AMD, Intel용 GPU 수집기도 나와 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 및 이용",
        "content": [
          "**저장소를 복제하고 Docker Compose를 실행한 뒤 애플리케이션에 SDK를 추가합니다.**"
        ],
        "columns": [
          "항목",
          "이용 방법"
        ],
        "rows": [
          {
            "항목": "Docker Compose",
            "이용 방법": "`git clone https://github.com/openlit/openlit.git`, `docker compose up -d`. Compose 2.24 이상, 화면은 127.0.0.1:3000"
          },
          {
            "항목": "SDK",
            "이용 방법": "`pip install openlit` / `npm install openlit`"
          },
          {
            "항목": "가격",
            "이용 방법": "커뮤니티 에디션은 Apache 2.0으로 무료, 거버넌스 기능은 Enterprise"
          },
          {
            "항목": "웹사이트",
            "이용 방법": "[openlit.io](https://openlit.io)"
          },
          {
            "항목": "소스 코드",
            "이용 방법": "[openlit/openlit](https://github.com/openlit/openlit)"
          }
        ],
        "note": "openlit-2.3.0은 2026년 12월 24일자이며, 저장소에서 확인한 최근 코드 변경일은 2026년 12월 25일입니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에서 확인되는 기능",
        "content": [
          "**아래 기능은 프로젝트 문서에 적힌 내용이며 시험하지 않았습니다.**"
        ],
        "items": [
          "**트레이싱:** 모델과 도구 호출, MCP 요청, 검색 단계를 OpenTelemetry 데이터로 기록합니다.",
          "**평가:** 모델 심사, 프로그램 검사, 사람의 피드백.",
          "**가드레일:** 프롬프트 인젝션이나 민감한 주제 등을 SDK에서 검사합니다.",
          "**프롬프트 관리:** 허브에 저장하고 버전을 관리합니다.",
          "**비용과 GPU:** 모델별 지출과 GPU 부하, 메모리, 전력, 온도."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 라이선스",
        "content": [
          "**프로젝트 설명에 따르면 트레이스는 직접 운영하는 인프라에 남습니다.** 사용 통계 문서는 이메일, 이름, 키, 프롬프트, 트레이스 내용은 보내지 않는다고 하지만 페이지 방문, 식별자, 개수, 대략적인 위치는 포함됩니다.",
          "모델 호출은 설정한 공급자에게 전송됩니다. 로컬 심사 모델을 위해 코드에는 Ollama, vLLM, LM Studio 같은 OpenAI 호환 서버용 공급자가 있으며 보관소에 키가 필요 없습니다.",
          "저장소는 Apache 2.0이며, 문서는 사용자 정의 역할, 감사 로그, 이벤트 알림을 Enterprise 기능으로 표시합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "비슷한 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "도구",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[Langfuse](/ko/power-local-llm/langfuse-review)",
            "라이선스": "MIT + ee",
            "주요 차이": "추적, 평가, 프롬프트 관리. 기업용 부분은 별도 라이선스"
          },
          {
            "도구": "[Arize Phoenix](/ko/power-local-llm/phoenix-review)",
            "라이선스": "Elastic License 2.0",
            "주요 차이": "pip로 설치 가능. 로그인은 켜기 전까지 꺼져 있음"
          },
          {
            "도구": "[Opik](/ko/power-local-llm/opik-review)",
            "라이선스": "Apache-2.0",
            "주요 차이": "Comet 제작. 자체 호스팅 버전에는 사용자 관리가 없음"
          },
          {
            "도구": "[Helicone](/ko/power-local-llm/helicone-review)",
            "라이선스": "Apache-2.0",
            "주요 차이": "요청 기록과 분석. 현재는 Experiential Labs 소속"
          }
        ],
        "note": "라이선스와 기능은 이 사이트의 각 도구 리뷰를 근거로 하며, OpenLIT와 비교 시험한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "사용 통계를 끌 수 있습니까?",
            "a": "가능합니다. OpenLIT 서비스에 `TELEMETRY_ENABLED=false`를 설정하고 다시 시작하세요. 화면에는 스위치가 없습니다."
          },
          {
            "q": "인터넷이나 계정이 필요합니까?",
            "a": "직접 호스팅하고 로컬 계정으로 로그인합니다. 설정을 바꾸지 않으면 외부 모델 호출과 사용 통계는 컴퓨터 밖으로 나갑니다."
          },
          {
            "q": "Ollama와 함께 쓸 수 있습니까?",
            "a": "네. SDK가 Python과 JavaScript용 Ollama 클라이언트를 계측합니다."
          },
          {
            "q": "OpenTelemetry Collector가 필요합니까?",
            "a": "필요 없습니다. 문서에 따르면 수신기가 OpenLIT 컨테이너에 내장되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OpenLIT는 이미 OpenTelemetry를 쓰면서 트레이싱, 평가, GPU 모니터링을 하나의 자체 호스팅 도구로 묶으려는 팀에 맞습니다. 서버를 함께 쓰기 전에 기본 비밀번호와 데이터베이스 비밀번호를 바꾸고 사용 통계 여부를 정하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/openlit/openlit#readme), [Self-Host OpenLIT](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/installation.mdx) — 기능, 라이선스, 설치 방법. 2026년 12월 25일 확인",
          "[seed.js](https://github.com/openlit/openlit/blob/main/src/client/prisma/seed.js), [docker-compose.yml](https://github.com/openlit/openlit/blob/main/docker-compose.yml) — 기본 계정, 포트, Compose 설정",
          "[Anonymous Usage Metrics](https://github.com/openlit/openlit/blob/main/docs/latest/openlit/developer-resources/anonymous-telemetry.mdx) — 사용 통계가 수집하는 항목",
          "[Quickstart](https://github.com/openlit/openlit/blob/main/docs/snippets/quickstart-observability.mdx), [default-models.ts](https://github.com/openlit/openlit/blob/main/src/client/src/lib/platform/providers/default-models.ts) — 빠른 시작 계정, 내용 기록, 로컬 공급자",
          "[Release openlit-2.3.0](https://github.com/openlit/openlit/releases/tag/openlit-2.3.0) — 플랫폼 버전과 날짜"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Langfuse 리뷰](/ko/power-local-llm/langfuse-review) — 추적, 평가, 프롬프트 관리. 기업용 부분은 별도 라이선스",
          "[Arize Phoenix 리뷰](/ko/power-local-llm/phoenix-review) — pip로 설치 가능. 로그인은 켜기 전까지 꺼져 있음",
          "[Opik 리뷰](/ko/power-local-llm/opik-review) — Comet 제작. 자체 호스팅 버전에는 사용자 관리가 없음",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
