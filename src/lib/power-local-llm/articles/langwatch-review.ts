// LangWatch Review
// Slug: langwatch-review
// Sources (read 2026-12-25, no hands-on testing): README, LICENSE.md, .env.example, docs/ (retention, licensing, data-and-telemetry, docker-compose, custom models,
// pricing), releases and commits of langwatch/langwatch. langwatch.ai answered our request for robots.txt with 403, so no page of the site was read.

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
    "title": "LangWatch: Free Self-Host Deletes Traces After 49 Days",
    "seoTitle": "LangWatch: Free Self-Host Deletes Traces After 49 Days",
    "intro": "LangWatch is a platform for tracing, testing and evaluating AI agents, offered as a cloud service and for your own servers. Its documentation says that without a license, stored traces are kept for 49 days and the period cannot be changed. This review rests on the GitHub repository and the documentation inside it; PromptQuorum has not installed or tested LangWatch.",
    "metaDescription": "LangWatch review: Apache 2.0 tracing and testing for AI agents. Without a license the 49-day retention is fixed, and a daily usage report is on by default.",
    "twitterDescription": "LangWatch review: Apache 2.0 tracing and testing for AI agents. Without a license the 49-day retention is fixed, and a daily usage report is on by default.",
    "audience": "Developers who want to know how long a free LangWatch install keeps data, what it reports to the maker and what it needs.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LangWatch review",
    "targetKeywords": [
      "langwatch review",
      "langwatch self-host",
      "langwatch data retention",
      "llm observability self-hosted"
    ],
    "originalSource": "https://github.com/langwatch/langwatch",
    "nugget": {
      "angle": "Free Self-Host Deletes Traces After 49 Days",
      "fact": "Without a paid plan or license the retention period is the platform default of 49 days and cannot be changed; rows are then deleted.",
      "sourceUrl": "https://github.com/langwatch/langwatch/blob/main/docs/platform/data-retention.mdx",
      "readDate": "2026-12-25"
    },
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LangWatch is an Apache 2.0 platform that records what your AI agents do and tests them with evaluations and simulations.** **Export anything you need long term: the free self-hosted edition does not keep traces indefinitely.**",
    "quickAnswerTop": {
      "en": {
        "question": "How long does self-hosted LangWatch keep your data without a license?",
        "answer": "According to the retention documentation, 49 days. Setting another period, from 7 days up, needs a paid cloud plan or a self-hosted license, and deletion is permanent.",
        "bullets": [
          "The period covers traces, spans, scenario runs and experiment runs.",
          "Annotations, datasets and prompts are stored in Postgres and are not covered.",
          "A licensed self-hosted install can set up to 65,534 days."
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
        "label": "Before You Install LangWatch",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is LangWatch?",
        "anchor": "what-is-langwatch"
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
            "text": "LangWatch collects traces from AI applications over OpenTelemetry and adds evaluations, agent simulations, prompt management and an AI gateway."
          },
          {
            "type": "plain-terms",
            "text": "It is a flight recorder and test lab for software built on language models, which a team can run on its own machines."
          }
        ],
        "items": [
          "Latest platform release v3.37.0, dated 18 December 2026; code changes continued on 25 December 2026.",
          "The quick start is one command, `npx @langwatch/server`, on macOS or glibc Linux with Node.js 24 or newer.",
          "Unlicensed installs have no limit on members, projects or trace volume, per the licensing page.",
          "Ollama, vLLM and other OpenAI-compatible servers can be added as model providers."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install LangWatch",
        "content": "**Check retention, reporting and default passwords before a team depends on it.**",
        "items": [
          "Retention: without a license, data older than the default period is deleted, so plan exports if you need history.",
          "Usage report: per the telemetry page, a report goes to LangWatch once a day with counts, the release and optionally email domains and hostname, without traces or prompts. `DISABLE_USAGE_STATS=true` stops it.",
          "Passwords: if `CLICKHOUSE_PASSWORD` and `POSTGRES_PASSWORD` are unset, Docker Compose falls back to published values, and the app on port 5560 listens on every interface.",
          "Editions: single sign-on, role-based access, SCIM and audit logs need an Enterprise license.",
          "What this page adds: these limits in one place, next to other observability tools."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested LangWatch."
      },
      "overview": {
        "id": "what-is-langwatch",
        "title": "What Is LangWatch?",
        "content": [
          "**LangWatch is an observability and testing platform for AI agents, with a cloud edition and a self-hosted one that runs the same software.** Its documentation describes traces going to ClickHouse, with PostgreSQL for settings and Redis for the job queue.",
          "The README also lists cost tracking for coding assistants such as Claude Code and Codex, and a gateway with OpenAI and Anthropic compatible endpoints, virtual keys and budgets."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**You can try LangWatch with one command or run the full stack with Docker Compose or a Helm chart.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Quick start",
            "How to get it": "`npx @langwatch/server` (Node.js 24 or newer, macOS or glibc Linux)"
          },
          {
            "Option": "Docker Compose",
            "How to get it": "4 CPU cores, 8 GB RAM, 20 GB disk; app at localhost:5560"
          },
          {
            "Option": "Price",
            "How to get it": "Free to self-host without a license; cloud has a free plan and paid plans; Enterprise license per seat"
          },
          {
            "Option": "Website",
            "How to get it": "[langwatch.ai](https://langwatch.ai)"
          },
          {
            "Option": "Source code",
            "How to get it": "[langwatch/langwatch](https://github.com/langwatch/langwatch)"
          }
        ],
        "note": "Version 3.37.0 was released on 18 December 2026 and the repository’s last code change seen here is dated 25 December 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These functions are described in the project’s own documents and were not tested.**"
        ],
        "items": [
          "**Tracing:** collects LLM calls, tool calls and agent steps through OpenTelemetry.",
          "**Evaluations:** scores live traffic or datasets.",
          "**Agent simulations:** scripted test conversations, including voice agents.",
          "**Prompt management:** prompts stored and versioned on the platform.",
          "**Gateway:** one endpoint with virtual keys, budgets and routing."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Licence",
        "content": [
          "**Per the project’s documents, traces stay on your infrastructure in a self-hosted install, and model calls go to the providers you configure with your keys.** The telemetry page says the usage report carries no trace, prompt, dataset row or key.",
          "Two LangWatch-hosted services do receive content, Instant Evals and managed models; according to the same page they run only when a license names them, and an administrator can switch them off. For local models, add a custom OpenAI-compatible provider; the gateway blocks private addresses only when `BLOCK_LOCAL_HTTP_CALLS=true`.",
          "The platform is Apache 2.0, the SDKs are MIT and the modules under `enterprise/` need a commercial license in production."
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
        "note": "Licence and features come from each tool’s own review on this site; none was tested against LangWatch."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I shorten the retention period for free?",
            "a": "No. The documentation ties any change, shorter or longer, to a paid plan or a license."
          },
          {
            "q": "Can it run air-gapped?",
            "a": "The self-hosting overview names air-gapped use as a case; switch off the usage report and use local model providers."
          },
          {
            "q": "Who can sign up on a new install?",
            "a": "The first account is an ordinary organisation administrator, and others can sign up until you restrict sign-up."
          },
          {
            "q": "Do I need LangWatch Cloud?",
            "a": "No. The self-hosted edition is described as the same software as the cloud."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LangWatch fits teams that want tracing, evaluations and agent testing together and can operate ClickHouse, PostgreSQL and Redis. Do not rely on the free self-hosted edition as a long-term archive, and turn off the usage report if email domains or hostnames must stay private."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/langwatch/langwatch#readme) — features and licence summary, read 25 December 2026",
          "[Data retention](https://github.com/langwatch/langwatch/blob/main/docs/platform/data-retention.mdx), [Editions and licensing](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/licensing.mdx) — the 49-day default and what a license adds",
          "[Data and telemetry](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/data-and-telemetry.mdx) — the daily usage report and outbound connections",
          "[Docker Compose](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/deployment/docker-compose.mdx), [Custom OpenAI-compatible](https://github.com/langwatch/langwatch/blob/main/docs/ai-gateway/providers/custom-openai-compatible.mdx) — requirements, passwords and local model providers",
          "[Release v3.37.0](https://github.com/langwatch/langwatch/releases/tag/v3.37.0) — platform version and date"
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
      "headline": "LangWatch: Free Self-Host Deletes Traces After 49 Days",
      "description": "LangWatch review: Apache 2.0 tracing and testing for AI agents. Without a license the 49-day retention is fixed, and a daily usage report is on by default.",
      "url": "https://www.promptquorum.com/power-local-llm/langwatch-review",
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
          "name": "LangWatch"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/langwatch-review"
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
          "name": "LangWatch Review",
          "item": "https://www.promptquorum.com/power-local-llm/langwatch-review"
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
    "title": "LangWatch: Gratis-Selbsthosting löscht nach 49 Tagen",
    "seoTitle": "LangWatch: Gratis-Selbsthosting löscht nach 49 Tagen",
    "intro": "LangWatch ist eine Plattform zum Nachverfolgen, Testen und Bewerten von KI-Agenten, als Cloud-Dienst und für eigene Server. Laut Dokumentation werden gespeicherte Traces ohne Lizenz 49 Tage aufbewahrt, und dieser Zeitraum lässt sich nicht ändern. Diese Rezension stützt sich auf das GitHub-Repository und die dort liegende Dokumentation; PromptQuorum hat LangWatch weder installiert noch getestet.",
    "metaDescription": "LangWatch-Rezension: Apache-2.0-Tracing und Tests für KI-Agenten. Ohne Lizenz sind 49 Tage Speicherdauer fest, ein Nutzungsbericht ist voreingestellt.",
    "twitterDescription": "LangWatch-Rezension: Apache-2.0-Tracing und Tests für KI-Agenten. Ohne Lizenz sind 49 Tage Speicherdauer fest, ein Nutzungsbericht ist voreingestellt.",
    "audience": "Entwickler, die wissen möchten, wie lange eine kostenlose LangWatch-Installation Daten behält, was sie an den Hersteller meldet und was sie braucht.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LangWatch Rezension",
    "targetKeywords": [
      "langwatch rezension",
      "langwatch selbst hosten",
      "langwatch datenaufbewahrung",
      "llm observability selbst hosten"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LangWatch ist eine Apache-2.0-Plattform, die aufzeichnet, was Ihre KI-Agenten tun, und sie mit Evals und Simulationen prüft.** **Exportieren Sie, was Sie langfristig brauchen: Die kostenlose Selbsthosting-Variante behält Traces nicht unbegrenzt.**",
    "quickAnswerTop": {
      "de": {
        "question": "Wie lange behält ein selbst gehostetes LangWatch ohne Lizenz die Daten?",
        "answer": "Laut Dokumentation zur Aufbewahrung 49 Tage. Ein anderer Zeitraum ab 7 Tagen verlangt einen bezahlten Cloud-Tarif oder eine Lizenz fürs Selbsthosting, und das Löschen ist endgültig.",
        "bullets": [
          "Der Zeitraum gilt für Traces, Spans, Szenario- und Experimentläufe.",
          "Anmerkungen, Datensätze und Prompts liegen in Postgres und sind nicht betroffen.",
          "Eine lizenzierte eigene Installation kann bis zu 65.534 Tage einstellen."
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
        "label": "Bevor Sie LangWatch installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist LangWatch?",
        "anchor": "what-is-langwatch"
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
            "text": "LangWatch sammelt Traces aus KI-Anwendungen über OpenTelemetry und ergänzt Bewertungen, Agentensimulationen, Prompt-Verwaltung und ein KI-Gateway."
          },
          {
            "type": "plain-terms",
            "text": "Es ist Flugschreiber und Testlabor für Software auf Basis von Sprachmodellen, das ein Team auf eigenen Rechnern betreiben kann."
          }
        ],
        "items": [
          "Neueste Plattformversion v3.37.0 vom 18. Dezember 2026; Codeänderungen liefen am 25. Dezember 2026 weiter.",
          "Der Schnellstart ist ein Befehl, `npx @langwatch/server`, unter macOS oder glibc-Linux mit Node.js 24 oder neuer.",
          "Unlizenzierte Installationen haben laut Lizenzseite keine Grenze bei Mitgliedern, Projekten oder Trace-Menge.",
          "Ollama, vLLM und andere OpenAI-kompatible Server lassen sich als Modellanbieter eintragen."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie LangWatch installieren",
        "content": "**Klären Sie Aufbewahrung, Berichte und Standardpasswörter, bevor ein Team davon abhängt.**",
        "items": [
          "Aufbewahrung: Ohne Lizenz werden Daten nach Ablauf des Standardzeitraums gelöscht; planen Sie Exporte, wenn Sie die Historie brauchen.",
          "Nutzungsbericht: Laut Telemetrieseite geht einmal täglich ein Bericht mit Zählwerten, Version und optional E-Mail-Domains und Hostname an LangWatch, ohne Traces oder Prompts. `DISABLE_USAGE_STATS=true` stoppt ihn.",
          "Passwörter: Sind `CLICKHOUSE_PASSWORD` und `POSTGRES_PASSWORD` nicht gesetzt, nutzt Docker Compose veröffentlichte Werte, und die App auf Port 5560 lauscht auf allen Schnittstellen.",
          "Editionen: Single Sign-on, rollenbasierter Zugriff, SCIM und Audit-Logs brauchen eine Enterprise-Lizenz.",
          "Was diese Seite ergänzt: diese Grenzen an einer Stelle, neben anderen Observability-Werkzeugen."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat LangWatch nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-langwatch",
        "title": "Was ist LangWatch?",
        "content": [
          "**LangWatch ist eine Observability- und Testplattform für KI-Agenten mit einer Cloud-Ausgabe und einer selbst gehosteten, die dieselbe Software nutzt.** Laut Dokumentation landen Traces in ClickHouse, Einstellungen in PostgreSQL und die Warteschlange in Redis.",
          "Das README nennt außerdem eine Kostenverfolgung für Coding-Assistenten wie Claude Code und Codex sowie ein Gateway mit OpenAI- und Anthropic-kompatiblen Endpunkten, virtuellen Schlüsseln und Budgets."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**LangWatch lässt sich mit einem Befehl ausprobieren oder als vollständiger Stack per Docker Compose oder Helm-Chart betreiben.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Schnellstart",
            "So erhalten Sie es": "`npx @langwatch/server` (Node.js 24 oder neuer, macOS oder glibc-Linux)"
          },
          {
            "Option": "Docker Compose",
            "So erhalten Sie es": "4 CPU-Kerne, 8 GB RAM, 20 GB Platte; App unter localhost:5560"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Selbsthosting ohne Lizenz kostenlos; Cloud mit Gratis- und Bezahltarifen; Enterprise-Lizenz pro Sitz"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[langwatch.ai](https://langwatch.ai)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[langwatch/langwatch](https://github.com/langwatch/langwatch)"
          }
        ],
        "note": "Version 3.37.0 erschien am 18. Dezember 2026, die letzte hier gesehene Codeänderung im Repository stammt vom 25. Dezember 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Laut den Quellen belegte Funktionen",
        "content": [
          "**Diese Funktionen beschreibt das Projekt in eigenen Unterlagen; sie wurden nicht getestet.**"
        ],
        "items": [
          "**Tracing:** sammelt LLM-Aufrufe, Werkzeugaufrufe und Agentenschritte über OpenTelemetry.",
          "**Bewertungen:** benotet Live-Verkehr oder Datensätze.",
          "**Agentensimulationen:** geskriptete Testgespräche, auch für Sprachagenten.",
          "**Prompt-Verwaltung:** Prompts werden auf der Plattform gespeichert und versioniert.",
          "**Gateway:** ein Endpunkt mit virtuellen Schlüsseln, Budgets und Routing."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Lizenz",
        "content": [
          "**Laut den Projektunterlagen bleiben bei einer eigenen Installation Traces auf Ihrer Infrastruktur, Modellaufrufe gehen mit Ihren Schlüsseln an die von Ihnen eingerichteten Anbieter.** Laut Telemetrieseite enthält der Nutzungsbericht keine Traces, Prompts, Datensatzzeilen oder Schlüssel.",
          "Zwei von LangWatch betriebene Dienste erhalten Inhalte, Instant Evals und verwaltete Modelle; laut derselben Seite laufen sie nur, wenn eine Lizenz sie nennt, und Administratoren können sie abschalten. Für lokale Modelle legen Sie einen eigenen OpenAI-kompatiblen Anbieter an; das Gateway sperrt private Adressen nur bei `BLOCK_LOCAL_HTTP_CALLS=true`.",
          "Die Plattform steht unter Apache 2.0, die SDKs unter MIT, und die Module unter `enterprise/` brauchen produktiv eine kommerzielle Lizenz."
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
        "note": "Lizenz und Funktionen stammen aus der jeweiligen Rezension auf dieser Website; keines wurde gegen LangWatch getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ich die Aufbewahrung kostenlos verkürzen?",
            "a": "Nein. Die Dokumentation knüpft jede Änderung, kürzer oder länger, an einen bezahlten Tarif oder eine Lizenz."
          },
          {
            "q": "Läuft es ohne Internetverbindung?",
            "a": "Die Selbsthosting-Übersicht nennt abgeschottete Umgebungen; schalten Sie den Nutzungsbericht ab und verwenden Sie lokale Modellanbieter."
          },
          {
            "q": "Wer kann sich bei einer neuen Installation registrieren?",
            "a": "Das erste Konto ist ein normaler Organisationsadministrator, weitere Personen können sich registrieren, bis Sie die Anmeldung einschränken."
          },
          {
            "q": "Brauche ich die LangWatch-Cloud?",
            "a": "Nein. Die selbst gehostete Ausgabe wird als dieselbe Software wie in der Cloud beschrieben."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "LangWatch passt zu Teams, die Tracing, Bewertungen und Agententests zusammen wollen und ClickHouse, PostgreSQL und Redis betreiben können. Verlassen Sie sich bei der kostenlosen Selbsthosting-Variante nicht auf ein Langzeitarchiv, und schalten Sie den Nutzungsbericht ab, wenn E-Mail-Domains oder Hostnamen privat bleiben müssen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/langwatch/langwatch#readme) — Funktionen und Lizenzüberblick, gelesen am 25. Dezember 2026",
          "[Data retention](https://github.com/langwatch/langwatch/blob/main/docs/platform/data-retention.mdx), [Editions and licensing](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/licensing.mdx) — Standard von 49 Tagen und Umfang der Lizenz",
          "[Data and telemetry](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/data-and-telemetry.mdx) — täglicher Nutzungsbericht und ausgehende Verbindungen",
          "[Docker Compose](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/deployment/docker-compose.mdx), [Custom OpenAI-compatible](https://github.com/langwatch/langwatch/blob/main/docs/ai-gateway/providers/custom-openai-compatible.mdx) — Anforderungen, Passwörter und lokale Modellanbieter",
          "[Release v3.37.0](https://github.com/langwatch/langwatch/releases/tag/v3.37.0) — Plattformversion und Datum"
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
    "title": "LangWatch : sans licence, traces gardées 49 jours",
    "seoTitle": "LangWatch : sans licence, traces gardées 49 jours",
    "intro": "LangWatch est une plateforme pour tracer, tester et évaluer des agents IA, proposée en cloud et pour vos propres serveurs. D’après sa documentation, sans licence les traces sont conservées 49 jours et cette durée n’est pas modifiable. Cet avis s’appuie sur le dépôt GitHub et la documentation qu’il contient ; PromptQuorum n’a ni installé ni testé LangWatch.",
    "metaDescription": "Avis sur LangWatch : traçage et tests d’agents IA sous Apache 2.0. Sans licence, la conservation est figée à 49 jours et un rapport d’usage est actif.",
    "twitterDescription": "Avis sur LangWatch : traçage et tests d’agents IA sous Apache 2.0. Sans licence, la conservation est figée à 49 jours et un rapport d’usage est actif.",
    "audience": "Les développeurs qui veulent savoir combien de temps une installation gratuite de LangWatch garde les données, ce qu’elle remonte à l’éditeur et ce qu’elle exige.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis LangWatch",
    "targetKeywords": [
      "avis langwatch",
      "langwatch auto-hébergé",
      "langwatch conservation des données",
      "observabilité llm auto-hébergée"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LangWatch est une plateforme Apache 2.0 qui enregistre l’activité de vos agents IA et les teste par évaluations et simulations.** **Exportez ce que vous devez garder : l’édition auto-hébergée gratuite ne conserve pas les traces indéfiniment.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Combien de temps un LangWatch auto-hébergé sans licence garde-t-il les données ?",
        "answer": "Selon la documentation sur la conservation, 49 jours. Fixer une autre durée, à partir de 7 jours, exige une offre cloud payante ou une licence, et la suppression est définitive.",
        "bullets": [
          "La durée couvre traces, spans, scénarios et expériences.",
          "Annotations, jeux de données et prompts sont dans Postgres et ne sont pas concernés.",
          "Une installation sous licence peut aller jusqu’à 65 534 jours."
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
        "label": "Avant d’installer LangWatch",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que LangWatch ?",
        "anchor": "what-is-langwatch"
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
            "text": "LangWatch collecte les traces d’applications d’IA via OpenTelemetry et ajoute évaluations, simulations d’agents, gestion des prompts et passerelle IA."
          },
          {
            "type": "plain-terms",
            "text": "C’est une boîte noire et un laboratoire de test pour les logiciels bâtis sur des modèles de langage, qu’une équipe peut faire tourner chez elle."
          }
        ],
        "items": [
          "Dernière version de la plateforme v3.37.0, du 18 décembre 2026 ; le code évoluait encore le 25 décembre 2026.",
          "Le démarrage rapide tient en une commande, `npx @langwatch/server`, sur macOS ou Linux glibc avec Node.js 24 ou plus.",
          "Sans licence, ni les membres, ni les projets, ni le volume de traces ne sont plafonnés, selon la page des licences.",
          "Ollama, vLLM et d’autres serveurs compatibles OpenAI peuvent être ajoutés comme fournisseurs."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer LangWatch",
        "content": "**Vérifiez la conservation, les rapports et les mots de passe par défaut avant qu’une équipe en dépende.**",
        "items": [
          "Conservation : sans licence, les données plus anciennes que la durée par défaut sont supprimées ; prévoyez des exports si l’historique compte.",
          "Rapport d’usage : selon la page de télémétrie, un rapport part chaque jour vers LangWatch avec des compteurs, la version et, en option, les domaines e-mail et le nom d’hôte, sans traces ni prompts. `DISABLE_USAGE_STATS=true` l’arrête.",
          "Mots de passe : si `CLICKHOUSE_PASSWORD` et `POSTGRES_PASSWORD` sont vides, Docker Compose reprend des valeurs publiées, et l’application sur le port 5560 écoute sur toutes les interfaces.",
          "Éditions : authentification unique, rôles, SCIM et journaux d’audit demandent une licence Enterprise.",
          "Ce que cette page apporte : ces limites réunies, à côté d’autres outils d’observabilité."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé LangWatch."
      },
      "overview": {
        "id": "what-is-langwatch",
        "title": "Qu’est-ce que LangWatch ?",
        "content": [
          "**LangWatch est une plateforme d’observabilité et de test pour agents IA, avec une édition cloud et une édition auto-hébergée issues du même logiciel.** La documentation indique que les traces vont dans ClickHouse, les réglages dans PostgreSQL et la file d’attente dans Redis.",
          "Le README cite aussi le suivi des coûts d’assistants de code comme Claude Code et Codex, et une passerelle aux points d’accès compatibles OpenAI et Anthropic, avec clés virtuelles et budgets."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**LangWatch s’essaie avec une commande ou s’installe en entier avec Docker Compose ou un chart Helm.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Démarrage rapide",
            "Comment l’obtenir": "`npx @langwatch/server` (Node.js 24 ou plus, macOS ou Linux glibc)"
          },
          {
            "Option": "Docker Compose",
            "Comment l’obtenir": "4 cœurs, 8 Go de RAM, 20 Go de disque ; application sur localhost:5560"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Auto-hébergement gratuit sans licence ; cloud avec offre gratuite et payantes ; licence Enterprise par siège"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[langwatch.ai](https://langwatch.ai)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[langwatch/langwatch](https://github.com/langwatch/langwatch)"
          }
        ],
        "note": "La version 3.37.0 est sortie le 18 décembre 2026 et le dernier changement de code constaté dans le dépôt date du 25 décembre 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces fonctions sont décrites par le projet et n’ont pas été testées.**"
        ],
        "items": [
          "**Traçage :** appels de LLM, d’outils et étapes d’agent collectés via OpenTelemetry.",
          "**Évaluations :** notation du trafic réel ou de jeux de données.",
          "**Simulations d’agents :** conversations de test scénarisées, y compris vocales.",
          "**Gestion des prompts :** prompts stockés et versionnés sur la plateforme.",
          "**Passerelle :** un point d’accès avec clés virtuelles, budgets et routage."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et licence",
        "content": [
          "**En auto-hébergement, les traces restent sur votre infrastructure et les appels de modèles vont aux fournisseurs que vous configurez, avec vos clés.** Selon la page de télémétrie, le rapport d’usage ne contient ni trace, ni prompt, ni ligne de données, ni clé.",
          "Deux services hébergés par LangWatch reçoivent du contenu, Instant Evals et les modèles gérés ; d’après la même page, ils ne tournent que si une licence les désigne, et un administrateur peut les couper. Pour des modèles locaux, ajoutez un fournisseur compatible OpenAI ; la passerelle ne bloque les adresses privées qu’avec `BLOCK_LOCAL_HTTP_CALLS=true`.",
          "La plateforme est sous Apache 2.0, les SDK sous MIT, et les modules de `enterprise/` exigent une licence commerciale en production."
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
        "note": "Licences et fonctions viennent de l’avis consacré à chaque outil sur ce site ; aucun n’a été testé face à LangWatch."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Peut-on raccourcir gratuitement la conservation ?",
            "a": "Non. La documentation réserve tout changement, plus court ou plus long, à une offre payante ou à une licence."
          },
          {
            "q": "Fonctionne-t-il sans Internet ?",
            "a": "La présentation de l’auto-hébergement cite les environnements isolés ; coupez le rapport d’usage et utilisez des modèles locaux."
          },
          {
            "q": "Qui peut s’inscrire sur une nouvelle installation ?",
            "a": "Le premier compte est un administrateur d’organisation ordinaire, et d’autres peuvent s’inscrire tant que vous ne limitez pas l’inscription."
          },
          {
            "q": "Faut-il le cloud LangWatch ?",
            "a": "Non. L’édition auto-hébergée est décrite comme le même logiciel que le cloud."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LangWatch convient aux équipes qui veulent traçage, évaluations et tests d’agents ensemble et savent exploiter ClickHouse, PostgreSQL et Redis. N’en faites pas une archive longue durée dans l’édition gratuite, et coupez le rapport d’usage si domaines e-mail ou noms d’hôte doivent rester privés."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/langwatch/langwatch#readme) — fonctions et licence, lu le 25 décembre 2026",
          "[Data retention](https://github.com/langwatch/langwatch/blob/main/docs/platform/data-retention.mdx), [Editions and licensing](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/licensing.mdx) — durée par défaut de 49 jours et apports de la licence",
          "[Data and telemetry](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/data-and-telemetry.mdx) — rapport quotidien et connexions sortantes",
          "[Docker Compose](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/deployment/docker-compose.mdx), [Custom OpenAI-compatible](https://github.com/langwatch/langwatch/blob/main/docs/ai-gateway/providers/custom-openai-compatible.mdx) — prérequis, mots de passe et modèles locaux",
          "[Release v3.37.0](https://github.com/langwatch/langwatch/releases/tag/v3.37.0) — version de la plateforme et date"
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
    "title": "LangWatch sin licencia borra las trazas a los 49 días",
    "seoTitle": "LangWatch sin licencia borra las trazas a los 49 días",
    "intro": "LangWatch es una plataforma para trazar, probar y evaluar agentes de IA, en la nube y en tus propios servidores. Según su documentación, sin licencia las trazas se conservan 49 días y ese plazo no se puede cambiar. Esta reseña se basa en el repositorio de GitHub y la documentación que contiene; PromptQuorum no ha instalado ni probado LangWatch.",
    "metaDescription": "Reseña de LangWatch: trazas y pruebas de agentes de IA con Apache 2.0. Sin licencia la retención queda en 49 días y hay un informe de uso diario activo.",
    "twitterDescription": "Reseña de LangWatch: trazas y pruebas de agentes de IA con Apache 2.0. Sin licencia la retención queda en 49 días y hay un informe de uso diario activo.",
    "audience": "Desarrolladores que quieren saber cuánto tiempo guarda datos una instalación gratuita de LangWatch, qué informa al fabricante y qué necesita.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de LangWatch",
    "targetKeywords": [
      "reseña langwatch",
      "langwatch autoalojado",
      "langwatch retención de datos",
      "observabilidad llm autoalojada"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LangWatch es una plataforma Apache 2.0 que registra lo que hacen tus agentes de IA y los pone a prueba con evaluaciones y simulaciones.** **Exporta lo que necesites a largo plazo: la edición autoalojada gratuita no guarda las trazas indefinidamente.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Cuánto tiempo guarda los datos un LangWatch autoalojado sin licencia?",
        "answer": "Según la documentación de retención, 49 días. Fijar otro plazo, desde 7 días, exige un plan de pago en la nube o una licencia propia, y el borrado es permanente.",
        "bullets": [
          "El plazo abarca trazas, spans, escenarios y experimentos.",
          "Anotaciones, conjuntos de datos y prompts están en Postgres y no se ven afectados.",
          "Una instalación con licencia puede llegar a 65.534 días."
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
        "label": "Antes de instalar LangWatch",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es LangWatch?",
        "anchor": "what-is-langwatch"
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
            "text": "LangWatch recoge trazas de aplicaciones de IA mediante OpenTelemetry y añade evaluaciones, simulación de agentes, gestión de prompts y una pasarela de IA."
          },
          {
            "type": "plain-terms",
            "text": "Es una caja negra y un laboratorio de pruebas para software basado en modelos de lenguaje que un equipo puede alojar por su cuenta."
          }
        ],
        "items": [
          "Última versión de la plataforma v3.37.0, del 18 de diciembre de 2026; el código seguía cambiando el 25 de diciembre de 2026.",
          "El inicio rápido es una orden, `npx @langwatch/server`, en macOS o Linux con glibc y Node.js 24 o posterior.",
          "Sin licencia no hay límite de miembros, proyectos ni volumen de trazas, según la página de licencias.",
          "Ollama, vLLM y otros servidores compatibles con OpenAI se pueden añadir como proveedores."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar LangWatch",
        "content": "**Revisa la retención, los informes y las contraseñas por defecto antes de que un equipo dependa de él.**",
        "items": [
          "Retención: sin licencia, los datos que superan el plazo por defecto se borran; planifica exportaciones si necesitas el historial.",
          "Informe de uso: según la página de telemetría, cada día se envía a LangWatch un informe con recuentos, versión y, opcionalmente, dominios de correo y nombre de host, sin trazas ni prompts. `DISABLE_USAGE_STATS=true` lo detiene.",
          "Contraseñas: si `CLICKHOUSE_PASSWORD` y `POSTGRES_PASSWORD` quedan sin definir, Docker Compose usa valores publicados, y la aplicación en el puerto 5560 escucha en todas las interfaces.",
          "Ediciones: el inicio de sesión único, los roles, SCIM y los registros de auditoría requieren licencia Enterprise.",
          "Lo que añade esta página: estos límites juntos, al lado de otras herramientas de observabilidad."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LangWatch."
      },
      "overview": {
        "id": "what-is-langwatch",
        "title": "¿Qué es LangWatch?",
        "content": [
          "**LangWatch es una plataforma de observabilidad y pruebas para agentes de IA, con una edición en la nube y otra autoalojada que usan el mismo software.** La documentación indica que las trazas van a ClickHouse, los ajustes a PostgreSQL y la cola a Redis.",
          "El README cita además el seguimiento de costes de asistentes de código como Claude Code y Codex, y una pasarela con puntos de acceso compatibles con OpenAI y Anthropic, claves virtuales y presupuestos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Puedes probar LangWatch con una orden o ejecutar todo el conjunto con Docker Compose o un chart de Helm.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Inicio rápido",
            "Cómo conseguirlo": "`npx @langwatch/server` (Node.js 24 o posterior, macOS o Linux glibc)"
          },
          {
            "Opción": "Docker Compose",
            "Cómo conseguirlo": "4 núcleos, 8 GB de RAM, 20 GB de disco; app en localhost:5560"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Autoalojar sin licencia es gratis; la nube tiene plan gratuito y de pago; licencia Enterprise por puesto"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[langwatch.ai](https://langwatch.ai)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[langwatch/langwatch](https://github.com/langwatch/langwatch)"
          }
        ],
        "note": "La versión 3.37.0 salió el 18 de diciembre de 2026 y el último cambio de código visto en el repositorio es del 25 de diciembre de 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estas funciones las describe el propio proyecto y no se han probado.**"
        ],
        "items": [
          "**Trazas:** recoge llamadas a LLM, a herramientas y pasos del agente vía OpenTelemetry.",
          "**Evaluaciones:** puntúa tráfico real o conjuntos de datos.",
          "**Simulación de agentes:** conversaciones de prueba guionizadas, también por voz.",
          "**Gestión de prompts:** prompts guardados y versionados en la plataforma.",
          "**Pasarela:** un punto de acceso con claves virtuales, presupuestos y enrutado."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y licencia",
        "content": [
          "**En una instalación propia las trazas se quedan en tu infraestructura y las llamadas a modelos van a los proveedores que configures con tus claves.** Según la página de telemetría, el informe de uso no lleva trazas, prompts, filas de datos ni claves.",
          "Dos servicios alojados por LangWatch sí reciben contenido, Instant Evals y los modelos gestionados; según la misma página solo funcionan si una licencia los incluye, y un administrador puede apagarlos. Para modelos locales, añade un proveedor compatible con OpenAI; la pasarela solo bloquea direcciones privadas con `BLOCK_LOCAL_HTTP_CALLS=true`.",
          "La plataforma es Apache 2.0, los SDK son MIT y los módulos de `enterprise/` necesitan licencia comercial en producción."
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
        "note": "Las licencias y funciones salen de la reseña de cada herramienta en este sitio; ninguna se ha probado frente a LangWatch."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo acortar la retención gratis?",
            "a": "No. La documentación reserva cualquier cambio, más corto o más largo, a un plan de pago o una licencia."
          },
          {
            "q": "¿Funciona sin conexión a Internet?",
            "a": "La guía de autoalojamiento cita entornos aislados; desactiva el informe de uso y usa proveedores de modelos locales."
          },
          {
            "q": "¿Quién puede registrarse en una instalación nueva?",
            "a": "La primera cuenta es un administrador de organización corriente y otras personas pueden registrarse hasta que restrinjas el alta."
          },
          {
            "q": "¿Necesito la nube de LangWatch?",
            "a": "No. La edición autoalojada se describe como el mismo software que la nube."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "LangWatch encaja en equipos que quieren trazas, evaluaciones y pruebas de agentes juntas y saben operar ClickHouse, PostgreSQL y Redis. No uses la edición gratuita autoalojada como archivo a largo plazo y desactiva el informe de uso si los dominios de correo o nombres de host deben ser privados."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/langwatch/langwatch#readme) — funciones y licencia, leído el 25 de diciembre de 2026",
          "[Data retention](https://github.com/langwatch/langwatch/blob/main/docs/platform/data-retention.mdx), [Editions and licensing](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/licensing.mdx) — plazo por defecto de 49 días y qué añade la licencia",
          "[Data and telemetry](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/data-and-telemetry.mdx) — informe diario y conexiones salientes",
          "[Docker Compose](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/deployment/docker-compose.mdx), [Custom OpenAI-compatible](https://github.com/langwatch/langwatch/blob/main/docs/ai-gateway/providers/custom-openai-compatible.mdx) — requisitos, contraseñas y modelos locales",
          "[Release v3.37.0](https://github.com/langwatch/langwatch/releases/tag/v3.37.0) — versión de la plataforma y fecha"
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
    "title": "LangWatch sem licença apaga os traces após 49 dias",
    "seoTitle": "LangWatch sem licença apaga os traces após 49 dias",
    "intro": "O LangWatch é uma plataforma para rastrear, testar e avaliar agentes de IA, na nuvem e nos seus próprios servidores. Segundo a documentação, sem licença os traces são guardados por 49 dias e esse prazo não pode ser alterado. Esta análise se baseia no repositório do GitHub e na documentação dentro dele; o PromptQuorum não instalou nem testou o LangWatch.",
    "metaDescription": "Análise do LangWatch: rastreamento e testes de agentes de IA sob Apache 2.0. Sem licença a retenção fica em 49 dias e há um relatório de uso diário ligado.",
    "twitterDescription": "Análise do LangWatch: rastreamento e testes de agentes de IA sob Apache 2.0. Sem licença a retenção fica em 49 dias e há um relatório de uso diário ligado.",
    "audience": "Desenvolvedores que querem saber por quanto tempo uma instalação gratuita do LangWatch guarda dados, o que informa ao fabricante e do que precisa.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do LangWatch",
    "targetKeywords": [
      "análise langwatch",
      "langwatch auto-hospedado",
      "langwatch retenção de dados",
      "observabilidade llm auto-hospedada"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O LangWatch é uma plataforma Apache 2.0 que registra o que seus agentes de IA fazem e os testa com avaliações e simulações.** **Exporte o que precisar no longo prazo: a edição gratuita auto-hospedada não guarda traces para sempre.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Por quanto tempo um LangWatch auto-hospedado sem licença guarda os dados?",
        "answer": "Segundo a documentação de retenção, 49 dias. Definir outro prazo, a partir de 7 dias, exige plano pago na nuvem ou licença própria, e a exclusão é permanente.",
        "bullets": [
          "O prazo vale para traces, spans, execuções de cenários e experimentos.",
          "Anotações, conjuntos de dados e prompts ficam no Postgres e não são afetados.",
          "Uma instalação licenciada pode chegar a 65.534 dias."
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
        "label": "Antes de instalar o LangWatch",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o LangWatch?",
        "anchor": "what-is-langwatch"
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
            "text": "O LangWatch coleta traces de aplicações de IA via OpenTelemetry e acrescenta avaliações, simulação de agentes, gestão de prompts e um gateway de IA."
          },
          {
            "type": "plain-terms",
            "text": "É uma caixa-preta e um laboratório de testes para software baseado em modelos de linguagem, que uma equipe pode rodar por conta própria."
          }
        ],
        "items": [
          "Versão mais recente da plataforma v3.37.0, de 18 de dezembro de 2026; o código ainda mudava em 25 de dezembro de 2026.",
          "O início rápido é um comando, `npx @langwatch/server`, no macOS ou Linux com glibc e Node.js 24 ou superior.",
          "Sem licença não há limite de membros, projetos ou volume de traces, segundo a página de licenças.",
          "Ollama, vLLM e outros servidores compatíveis com OpenAI podem ser adicionados como provedores."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o LangWatch",
        "content": "**Confira retenção, relatórios e senhas padrão antes que uma equipe dependa dele.**",
        "items": [
          "Retenção: sem licença, os dados além do prazo padrão são apagados; planeje exportações se o histórico importa.",
          "Relatório de uso: segundo a página de telemetria, uma vez por dia vai ao LangWatch um relatório com contagens, versão e, opcionalmente, domínios de e-mail e nome do host, sem traces nem prompts. `DISABLE_USAGE_STATS=true` interrompe o envio.",
          "Senhas: se `CLICKHOUSE_PASSWORD` e `POSTGRES_PASSWORD` ficarem vazias, o Docker Compose usa valores publicados, e o app na porta 5560 escuta em todas as interfaces.",
          "Edições: login único, papéis, SCIM e logs de auditoria exigem licença Enterprise.",
          "O que esta página acrescenta: esses limites juntos, ao lado de outras ferramentas de observabilidade."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o LangWatch."
      },
      "overview": {
        "id": "what-is-langwatch",
        "title": "O que é o LangWatch?",
        "content": [
          "**O LangWatch é uma plataforma de observabilidade e testes para agentes de IA, com edição na nuvem e edição auto-hospedada que usam o mesmo software.** A documentação informa que os traces vão para o ClickHouse, as configurações para o PostgreSQL e a fila para o Redis.",
          "O README cita ainda o acompanhamento de custos de assistentes de código como Claude Code e Codex, e um gateway com endpoints compatíveis com OpenAI e Anthropic, chaves virtuais e orçamentos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Dá para experimentar o LangWatch com um comando ou rodar o conjunto completo com Docker Compose ou um chart Helm.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Início rápido",
            "Como obter": "`npx @langwatch/server` (Node.js 24 ou superior, macOS ou Linux glibc)"
          },
          {
            "Opção": "Docker Compose",
            "Como obter": "4 núcleos, 8 GB de RAM, 20 GB de disco; app em localhost:5560"
          },
          {
            "Opção": "Preço",
            "Como obter": "Auto-hospedar sem licença é gratuito; a nuvem tem plano grátis e pagos; licença Enterprise por usuário"
          },
          {
            "Opção": "Site",
            "Como obter": "[langwatch.ai](https://langwatch.ai)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[langwatch/langwatch](https://github.com/langwatch/langwatch)"
          }
        ],
        "note": "A versão 3.37.0 saiu em 18 de dezembro de 2026 e a última mudança de código vista no repositório é de 25 de dezembro de 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Estas funções são descritas pelo próprio projeto e não foram testadas.**"
        ],
        "items": [
          "**Rastreamento:** coleta chamadas de LLM, de ferramentas e passos do agente via OpenTelemetry.",
          "**Avaliações:** pontua tráfego real ou conjuntos de dados.",
          "**Simulação de agentes:** conversas de teste roteirizadas, inclusive por voz.",
          "**Gestão de prompts:** prompts guardados e versionados na plataforma.",
          "**Gateway:** um endpoint com chaves virtuais, orçamentos e roteamento."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e licença",
        "content": [
          "**Em uma instalação própria, os traces ficam na sua infraestrutura e as chamadas de modelos vão aos provedores que você configurar com suas chaves.** Segundo a página de telemetria, o relatório de uso não leva traces, prompts, linhas de dados nem chaves.",
          "Dois serviços hospedados pelo LangWatch recebem conteúdo, Instant Evals e modelos gerenciados; pela mesma página, só rodam quando uma licença os inclui, e o administrador pode desligá-los. Para modelos locais, adicione um provedor compatível com OpenAI; o gateway só bloqueia endereços privados com `BLOCK_LOCAL_HTTP_CALLS=true`.",
          "A plataforma é Apache 2.0, os SDKs são MIT e os módulos em `enterprise/` exigem licença comercial em produção."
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
        "note": "Licenças e recursos vêm da análise de cada ferramenta neste site; nenhuma foi testada contra o LangWatch."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso encurtar a retenção de graça?",
            "a": "Não. A documentação reserva qualquer mudança, menor ou maior, a um plano pago ou a uma licença."
          },
          {
            "q": "Funciona sem internet?",
            "a": "A visão geral de auto-hospedagem cita ambientes isolados; desligue o relatório de uso e use modelos locais."
          },
          {
            "q": "Quem pode se cadastrar em uma instalação nova?",
            "a": "A primeira conta é um administrador de organização comum, e outras pessoas podem se cadastrar até você restringir o cadastro."
          },
          {
            "q": "Preciso da nuvem do LangWatch?",
            "a": "Não. A edição auto-hospedada é descrita como o mesmo software da nuvem."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O LangWatch serve a equipes que querem rastreamento, avaliações e testes de agentes juntos e sabem operar ClickHouse, PostgreSQL e Redis. Não trate a edição gratuita como arquivo de longo prazo e desligue o relatório de uso se domínios de e-mail ou nomes de host precisarem ficar privados."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/langwatch/langwatch#readme) — recursos e licença, lido em 25 de dezembro de 2026",
          "[Data retention](https://github.com/langwatch/langwatch/blob/main/docs/platform/data-retention.mdx), [Editions and licensing](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/licensing.mdx) — prazo padrão de 49 dias e o que a licença acrescenta",
          "[Data and telemetry](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/data-and-telemetry.mdx) — relatório diário e conexões de saída",
          "[Docker Compose](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/deployment/docker-compose.mdx), [Custom OpenAI-compatible](https://github.com/langwatch/langwatch/blob/main/docs/ai-gateway/providers/custom-openai-compatible.mdx) — requisitos, senhas e modelos locais",
          "[Release v3.37.0](https://github.com/langwatch/langwatch/releases/tag/v3.37.0) — versão da plataforma e data"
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
    "title": "LangWatch：無償運用の記録は49日で削除",
    "seoTitle": "LangWatch：無償運用の記録は49日で削除",
    "intro": "LangWatchはAIエージェントの追跡・テスト・評価を行う基盤で、クラウドでも自分のサーバーでも使えます。ドキュメントによると、ライセンスがない場合トレースの保存期間は49日で、変更できません。本レビューはGitHubリポジトリと同梱のドキュメントに基づくもので、PromptQuorumは導入もテストもしていません。",
    "metaDescription": "AIエージェントの追跡と検証を行うApache 2.0基盤LangWatchを解説。ライセンスなしでは保存期間が49日固定で、日次の利用報告も初期状態で有効です。",
    "twitterDescription": "AIエージェントの追跡と検証を行うApache 2.0基盤LangWatchを解説。ライセンスなしでは保存期間が49日固定で、日次の利用報告も初期状態で有効です。",
    "audience": "無償のLangWatchがデータをどれだけ保持し、開発元に何を報告し、何を必要とするかを知りたい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LangWatch レビュー",
    "targetKeywords": [
      "langwatch レビュー",
      "langwatch セルフホスト",
      "langwatch データ保存期間",
      "llm オブザーバビリティ 自前運用"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LangWatchはAIエージェントの動作を記録し、評価とシミュレーションで検証するApache 2.0の基盤です。** **長く残すデータは書き出してください。無償の自前運用版はトレースを無期限には保存しません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "ライセンスなしの自前運用LangWatchはデータをいつまで保持しますか。",
        "answer": "保存期間のドキュメントによると49日です。7日以上で別の期間を設定するには有料クラウドプランか自前運用ライセンスが必要で、削除は元に戻せません。",
        "bullets": [
          "対象はトレース、スパン、シナリオ実行、実験実行です。",
          "注釈、データセット、プロンプトはPostgresにあり対象外です。",
          "ライセンス付きの自前運用では最大65,534日まで設定できます。"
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
        "label": "LangWatchを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "LangWatchとは",
        "anchor": "what-is-langwatch"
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
            "text": "LangWatchはOpenTelemetryでAIアプリのトレースを集め、評価、エージェントのシミュレーション、プロンプト管理、AIゲートウェイを加えます。"
          },
          {
            "type": "plain-terms",
            "text": "言語モデルを使うソフト向けの記録装置兼テスト環境で、チームが自分のマシンで運用できます。"
          }
        ],
        "items": [
          "プラットフォームの最新版は2026年12月18日のv3.37.0で、12月25日にもコードが更新されています。",
          "クイックスタートは `npx @langwatch/server` の1コマンドで、Node.js 24以降のmacOSかglibc系Linuxで動きます。",
          "ライセンスページによると、無償でもメンバー数、プロジェクト数、トレース量に上限はありません。",
          "Ollama、vLLMなどOpenAI互換サーバーをモデル提供元に追加できます。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LangWatchを導入する前に",
        "content": "**チームで使う前に、保存期間、利用報告、初期パスワードを確認してください。**",
        "items": [
          "保存期間：ライセンスがないと既定期間を過ぎたデータは削除されます。履歴が必要なら書き出しを計画してください。",
          "利用報告：テレメトリのページによると、件数、バージョン、任意でメールドメインとホスト名を含む報告が1日1回LangWatchに送られます。トレースやプロンプトは含みません。`DISABLE_USAGE_STATS=true` で停止できます。",
          "パスワード：`CLICKHOUSE_PASSWORD` と `POSTGRES_PASSWORD` が未設定だとDocker Composeは公開済みの値を使い、5560番ポートのアプリは全インターフェースで待ち受けます。",
          "エディション：シングルサインオン、ロール管理、SCIM、監査ログはEnterpriseライセンスが必要です。",
          "本ページの役割：これらの制限を、他の観測ツールと並べてまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはLangWatchを導入もテストもしていません。"
      },
      "overview": {
        "id": "what-is-langwatch",
        "title": "LangWatchとは",
        "content": [
          "**LangWatchはAIエージェントの観測とテストの基盤で、クラウド版と自前運用版は同じソフトウェアです。** ドキュメントでは、トレースはClickHouse、設定はPostgreSQL、ジョブ待ち行列はRedisに置かれます。",
          "READMEはClaude CodeやCodexなどのコーディング支援ツールの費用追跡と、OpenAIおよびAnthropic互換の窓口、仮想キー、予算を備えるゲートウェイも挙げています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**1コマンドで試すことも、Docker ComposeやHelmチャートで全体を運用することもできます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "クイックスタート",
            "入手方法": "`npx @langwatch/server`（Node.js 24以降、macOSかglibc系Linux）"
          },
          {
            "項目": "Docker Compose",
            "入手方法": "CPU 4コア、RAM 8 GB、ディスク20 GB。アプリはlocalhost:5560"
          },
          {
            "項目": "料金",
            "入手方法": "自前運用はライセンスなしで無料。クラウドは無料と有料のプラン。Enterpriseは席単位"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[langwatch.ai](https://langwatch.ai)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[langwatch/langwatch](https://github.com/langwatch/langwatch)"
          }
        ],
        "note": "バージョン3.37.0は2026年12月18日公開、リポジトリで確認した直近のコード変更は2026年12月25日です。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**以下はプロジェクトの資料にある機能で、テストはしていません。**"
        ],
        "items": [
          "**トレース：**LLM呼び出し、ツール呼び出し、エージェントの手順をOpenTelemetryで収集します。",
          "**評価：**本番トラフィックやデータセットを採点します。",
          "**エージェントのシミュレーション：**音声エージェントも含む台本型のテスト会話です。",
          "**プロンプト管理：**プロンプトを基盤上で保存し版管理します。",
          "**ゲートウェイ：**仮想キー、予算、経路制御を備えた単一の窓口です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとライセンス",
        "content": [
          "**自前運用ではトレースは手元の環境に残り、モデル呼び出しは設定した提供元に自分のキーで送られます。** テレメトリのページによると、利用報告にトレース、プロンプト、データ行、キーは含まれません。",
          "内容を受け取るLangWatch側のサービスはInstant Evalsと管理モデルの2つで、同ページによるとライセンスで指定された場合にのみ動き、管理者が停止できます。ローカルモデルはOpenAI互換の提供元として追加します。ゲートウェイがプライベートアドレスを拒むのは `BLOCK_LOCAL_HTTP_CALLS=true` のときだけです。",
          "本体はApache 2.0、SDKはMITで、`enterprise/` のモジュールを本番で使うには商用ライセンスが必要です。"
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
        "note": "ライセンスと機能は当サイトの各レビューに基づきます。LangWatchとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "無償で保存期間を短くできますか。",
            "a": "できません。ドキュメントは短縮も延長も、有料プランかライセンスに結び付けています。"
          },
          {
            "q": "インターネットなしで動きますか。",
            "a": "自前運用の概要は隔離環境を用途に挙げています。利用報告を止め、ローカルのモデル提供元を使ってください。"
          },
          {
            "q": "新規導入では誰が登録できますか。",
            "a": "最初のアカウントは通常の組織管理者で、登録を制限するまで他の人も登録できます。"
          },
          {
            "q": "LangWatch Cloudは必須ですか。",
            "a": "不要です。自前運用版はクラウドと同じソフトウェアと説明されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "トレース、評価、エージェントのテストをまとめて扱い、ClickHouse、PostgreSQL、Redisを運用できるチームに向きます。無償の自前運用版を長期の記録保管庫にせず、メールドメインやホスト名を出せない場合は利用報告を停止してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/langwatch/langwatch#readme) — 機能とライセンス概要（2026年12月25日確認）",
          "[Data retention](https://github.com/langwatch/langwatch/blob/main/docs/platform/data-retention.mdx), [Editions and licensing](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/licensing.mdx) — 49日の既定値とライセンスで増える機能",
          "[Data and telemetry](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/data-and-telemetry.mdx) — 日次の利用報告と外部接続",
          "[Docker Compose](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/deployment/docker-compose.mdx), [Custom OpenAI-compatible](https://github.com/langwatch/langwatch/blob/main/docs/ai-gateway/providers/custom-openai-compatible.mdx) — 要件、パスワード、ローカルモデル",
          "[Release v3.37.0](https://github.com/langwatch/langwatch/releases/tag/v3.37.0) — プラットフォームの版と日付"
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
    "title": "LangWatch：免费自托管数据仅保留 49 天",
    "seoTitle": "LangWatch：免费自托管数据仅保留 49 天",
    "intro": "LangWatch 是追踪、测试和评估 AI 智能体的平台,既有云服务,也可部署在自己的服务器上。其文档写明,没有许可证时追踪记录保留 49 天,且无法更改。本文依据 GitHub 仓库及其中的文档整理,PromptQuorum 未安装或测试 LangWatch。",
    "metaDescription": "LangWatch 是追踪和测试 AI 智能体的 Apache 2.0 平台。没有许可证时数据固定保留 49 天,每日使用情况报告默认开启,部署前请先确认。",
    "twitterDescription": "LangWatch 是追踪和测试 AI 智能体的 Apache 2.0 平台。没有许可证时数据固定保留 49 天,每日使用情况报告默认开启,部署前请先确认。",
    "audience": "想了解免费版 LangWatch 数据保留多久、向厂商报告什么以及需要什么环境的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LangWatch 评测",
    "targetKeywords": [
      "langwatch 评测",
      "langwatch 自托管",
      "langwatch 数据保留",
      "llm 可观测性 私有部署"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LangWatch 是采用 Apache 2.0 的平台,记录 AI 智能体的行为,并通过评估和模拟进行测试。** **需要长期保存的数据请及时导出:免费自托管版不会无限期保留追踪记录。**",
    "quickAnswerTop": {
      "zh": {
        "question": "没有许可证的自托管 LangWatch 数据能保留多久?",
        "answer": "根据数据保留文档为 49 天。若要设置其他期限(最短 7 天),需要付费云套餐或自托管许可证;删除后无法恢复。",
        "bullets": [
          "该期限适用于追踪记录、span、场景运行和实验运行。",
          "标注、数据集和提示词存于 Postgres,不受影响。",
          "持许可证的自托管安装最长可设 65,534 天。"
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
        "label": "安装 LangWatch 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "LangWatch 是什么?",
        "anchor": "what-is-langwatch"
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
            "text": "LangWatch 通过 OpenTelemetry 收集 AI 应用的追踪记录,并提供评估、智能体模拟、提示词管理和 AI 网关。"
          },
          {
            "type": "plain-terms",
            "text": "它是基于大语言模型软件的记录仪和测试场,团队可以在自己的机器上运行。"
          }
        ],
        "items": [
          "平台最新版本 v3.37.0 发布于 2026年12月18日;2026年12月25日仍有代码更新。",
          "快速启动只需一条命令 `npx @langwatch/server`,支持 macOS 或 glibc Linux,需 Node.js 24 以上。",
          "许可页面称,无许可证时成员数、项目数和追踪量没有上限。",
          "可将 Ollama、vLLM 等兼容 OpenAI 的服务器添加为模型提供商。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 LangWatch 之前",
        "content": "**团队依赖它之前,请先确认数据保留、使用报告和默认密码。**",
        "items": [
          "数据保留:没有许可证时,超过默认期限的数据会被删除,需要历史记录请安排导出。",
          "使用报告:遥测页面称每天向 LangWatch 发送一次报告,包含计数、版本号,以及可选的邮箱域名和主机名,不含追踪记录和提示词。设置 `DISABLE_USAGE_STATS=true` 可停止。",
          "密码:若未设置 `CLICKHOUSE_PASSWORD` 和 `POSTGRES_PASSWORD`,Docker Compose 会使用公开的默认值,且 5560 端口的应用监听所有网络接口。",
          "版本差异:单点登录、基于角色的权限、SCIM 和审计日志需要企业许可证。",
          "本页的作用:把这些限制与其他可观测性工具放在一起说明。"
        ],
        "note": "查阅于 2026年12月25日;PromptQuorum 未安装或测试 LangWatch。"
      },
      "overview": {
        "id": "what-is-langwatch",
        "title": "LangWatch 是什么?",
        "content": [
          "**LangWatch 是面向 AI 智能体的可观测性与测试平台,云版和自托管版是同一套软件。** 文档称追踪记录写入 ClickHouse,配置存于 PostgreSQL,任务队列用 Redis。",
          "README 还列出对 Claude Code、Codex 等编程助手的费用追踪,以及提供兼容 OpenAI 和 Anthropic 接口、虚拟密钥和预算的网关。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可以用一条命令试用,也可用 Docker Compose 或 Helm 运行完整系统。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "快速启动",
            "获取方式": "`npx @langwatch/server`(Node.js 24 以上,macOS 或 glibc Linux)"
          },
          {
            "项目": "Docker Compose",
            "获取方式": "4 核 CPU、8 GB 内存、20 GB 磁盘;应用位于 localhost:5560"
          },
          {
            "项目": "价格",
            "获取方式": "无许可证自托管免费;云服务有免费和付费套餐;企业许可证按席位计费"
          },
          {
            "项目": "官网",
            "获取方式": "[langwatch.ai](https://langwatch.ai)"
          },
          {
            "项目": "源代码",
            "获取方式": "[langwatch/langwatch](https://github.com/langwatch/langwatch)"
          }
        ],
        "note": "版本 3.37.0 发布于 2026年12月18日,仓库中本文查到的最近代码改动为 2026年12月25日。"
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的功能",
        "content": [
          "**以下功能来自项目自身文档,未经测试。**"
        ],
        "items": [
          "**追踪:**通过 OpenTelemetry 收集模型调用、工具调用和智能体步骤。",
          "**评估:**对线上流量或数据集打分。",
          "**智能体模拟:**按脚本进行测试对话,包括语音智能体。",
          "**提示词管理:**在平台上保存提示词并做版本管理。",
          "**网关:**带虚拟密钥、预算和路由的统一接口。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与许可证",
        "content": [
          "**自托管时追踪记录保留在自己的环境中,模型调用用你的密钥发往你配置的提供商。** 遥测页面称使用报告不含追踪记录、提示词、数据行或密钥。",
          "有两项 LangWatch 托管服务会接收内容:Instant Evals 和托管模型;该页面称仅当许可证指定时才运行,管理员可关闭。本地模型可添加为兼容 OpenAI 的自定义提供商;仅当 `BLOCK_LOCAL_HTTP_CALLS=true` 时网关才拒绝私有地址。",
          "平台采用 Apache 2.0,SDK 采用 MIT,`enterprise/` 目录下的模块用于生产需要商业许可证。"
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
        "note": "许可证和功能信息来自本站各工具的介绍文章,均未与 LangWatch 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能免费缩短保留期限吗?",
            "a": "不能。文档规定缩短或延长都需要付费套餐或许可证。"
          },
          {
            "q": "能在无网络环境运行吗?",
            "a": "自托管概览把隔离环境列为适用场景;请关闭使用报告并使用本地模型提供商。"
          },
          {
            "q": "新安装后谁可以注册?",
            "a": "第一个账户是普通的组织管理员,在限制注册之前其他人也能注册。"
          },
          {
            "q": "必须用 LangWatch Cloud 吗?",
            "a": "不必。文档称自托管版与云版是同一套软件。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "LangWatch 适合希望把追踪、评估和智能体测试放在一起、并能运维 ClickHouse、PostgreSQL 和 Redis 的团队。不要把免费自托管版当作长期档案;若邮箱域名或主机名需要保密,请关闭使用报告。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[README](https://github.com/langwatch/langwatch#readme) — 功能与许可证概述,查阅于 2026年12月25日",
          "[Data retention](https://github.com/langwatch/langwatch/blob/main/docs/platform/data-retention.mdx), [Editions and licensing](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/licensing.mdx) — 49 天默认期限及许可证新增内容",
          "[Data and telemetry](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/data-and-telemetry.mdx) — 每日使用报告与出站连接",
          "[Docker Compose](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/deployment/docker-compose.mdx), [Custom OpenAI-compatible](https://github.com/langwatch/langwatch/blob/main/docs/ai-gateway/providers/custom-openai-compatible.mdx) — 环境要求、密码与本地模型",
          "[Release v3.37.0](https://github.com/langwatch/langwatch/releases/tag/v3.37.0) — 平台版本与日期"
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
    "title": "LangWatch: دون ترخيص تُحذف التتبعات بعد 49 يوماً",
    "seoTitle": "LangWatch: دون ترخيص تُحذف التتبعات بعد 49 يوماً",
    "intro": "LangWatch منصة لتتبع وكلاء الذكاء الاصطناعي واختبارهم وتقييمهم، سحابياً أو على خوادمك. تذكر وثائقها أن التتبعات دون ترخيص تُحفظ 49 يوماً ولا يمكن تغيير هذه المدة. تستند هذه المراجعة إلى مستودع GitHub والوثائق الموجودة فيه؛ ولم يثبّت PromptQuorum منصة LangWatch ولم يختبرها.",
    "metaDescription": "مراجعة LangWatch: تتبع واختبار وكلاء الذكاء الاصطناعي بترخيص Apache 2.0. دون ترخيص تبقى مدة الاحتفاظ 49 يوماً، وتقرير استخدام يومي مفعّل افتراضياً.",
    "twitterDescription": "مراجعة LangWatch: تتبع واختبار وكلاء الذكاء الاصطناعي بترخيص Apache 2.0. دون ترخيص تبقى مدة الاحتفاظ 49 يوماً، وتقرير استخدام يومي مفعّل افتراضياً.",
    "audience": "المطورون الذين يريدون معرفة مدة احتفاظ نسخة LangWatch المجانية بالبيانات، وما تبلغ به الشركة، وما تحتاجه.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة LangWatch",
    "targetKeywords": [
      "مراجعة langwatch",
      "langwatch استضافة ذاتية",
      "langwatch مدة الاحتفاظ بالبيانات",
      "مراقبة llm ذاتية الاستضافة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LangWatch منصة بترخيص Apache 2.0 تسجل ما يفعله وكلاء الذكاء الاصطناعي لديك وتختبرهم بالتقييم والمحاكاة.** **صدّر ما تحتاجه على المدى الطويل، فالنسخة المجانية ذاتية الاستضافة لا تحتفظ بالتتبعات بلا حد.**",
    "quickAnswerTop": {
      "ar": {
        "question": "كم تحتفظ نسخة LangWatch ذاتية الاستضافة بلا ترخيص بالبيانات؟",
        "answer": "بحسب وثيقة الاحتفاظ بالبيانات 49 يوماً. تحديد مدة أخرى ابتداءً من 7 أيام يتطلب خطة سحابية مدفوعة أو ترخيصاً ذاتياً، والحذف نهائي.",
        "bullets": [
          "تشمل المدة التتبعات والمقاطع وتشغيلات السيناريوهات والتجارب.",
          "التعليقات ومجموعات البيانات والأوامر محفوظة في Postgres ولا تشملها المدة.",
          "يمكن للنسخة المرخصة ذاتية الاستضافة ضبط حتى 65,534 يوماً."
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
        "label": "قبل تثبيت LangWatch",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو LangWatch؟",
        "anchor": "what-is-langwatch"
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
            "text": "تجمع LangWatch تتبعات تطبيقات الذكاء الاصطناعي عبر OpenTelemetry، وتضيف التقييم ومحاكاة الوكلاء وإدارة الأوامر وبوابة للنماذج."
          },
          {
            "type": "plain-terms",
            "text": "إنها مسجل أحداث ومختبر اختبار للبرامج المبنية على النماذج اللغوية، ويمكن لفريق تشغيلها على أجهزته."
          }
        ],
        "items": [
          "أحدث إصدار للمنصة v3.37.0 بتاريخ 18 ديسمبر 2026، واستمر تعديل الشيفرة في 25 ديسمبر 2026.",
          "البدء السريع أمر واحد `npx @langwatch/server` على macOS أو Linux بمكتبة glibc مع Node.js 24 أو أحدث.",
          "بحسب صفحة التراخيص، لا حد لعدد الأعضاء أو المشاريع أو حجم التتبعات دون ترخيص.",
          "يمكن إضافة Ollama وvLLM وغيرها من الخوادم المتوافقة مع OpenAI كمزوّدي نماذج."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت LangWatch",
        "content": "**تحقق من مدة الاحتفاظ والتقارير وكلمات المرور الافتراضية قبل أن يعتمد عليها فريق.**",
        "items": [
          "الاحتفاظ: دون ترخيص تُحذف البيانات الأقدم من المدة الافتراضية، فخطط للتصدير إن احتجت السجل.",
          "تقرير الاستخدام: بحسب صفحة القياس عن بُعد يُرسل يومياً إلى LangWatch تقرير بالأعداد والإصدار، واختيارياً نطاقات البريد واسم المضيف، دون تتبعات أو أوامر. يوقفه `DISABLE_USAGE_STATS=true`.",
          "كلمات المرور: إذا لم تُضبط `CLICKHOUSE_PASSWORD` و`POSTGRES_PASSWORD` يستخدم Docker Compose قيماً منشورة، ويستمع التطبيق على المنفذ 5560 على كل الواجهات.",
          "النسخ: الدخول الموحد والأدوار وSCIM وسجلات التدقيق تتطلب ترخيص مؤسسات.",
          "ما تضيفه هذه الصفحة: جمع هذه الحدود في مكان واحد إلى جانب أدوات مراقبة أخرى."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum منصة LangWatch ولم يختبرها."
      },
      "overview": {
        "id": "what-is-langwatch",
        "title": "ما هو LangWatch؟",
        "content": [
          "**LangWatch منصة مراقبة واختبار لوكلاء الذكاء الاصطناعي، ونسختها السحابية وذاتية الاستضافة هما البرنامج نفسه.** تذكر الوثائق أن التتبعات تُحفظ في ClickHouse والإعدادات في PostgreSQL وقائمة المهام في Redis.",
          "يذكر README أيضاً تتبع تكلفة مساعدات البرمجة مثل Claude Code وCodex، وبوابة بنقاط وصول متوافقة مع OpenAI وAnthropic ومفاتيح افتراضية وميزانيات."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يمكنك تجربتها بأمر واحد أو تشغيل المنظومة كاملة عبر Docker Compose أو مخطط Helm.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "البدء السريع",
            "كيفية الحصول عليه": "`npx @langwatch/server` (Node.js 24 أو أحدث، macOS أو Linux بمكتبة glibc)"
          },
          {
            "الخيار": "Docker Compose",
            "كيفية الحصول عليه": "4 أنوية و8 GB ذاكرة و20 GB قرص؛ التطبيق على localhost:5560"
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "الاستضافة الذاتية بلا ترخيص مجانية؛ للسحابة خطة مجانية وخطط مدفوعة؛ ترخيص المؤسسات لكل مقعد"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[langwatch.ai](https://langwatch.ai)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[langwatch/langwatch](https://github.com/langwatch/langwatch)"
          }
        ],
        "note": "صدر الإصدار 3.37.0 في 18 ديسمبر 2026، وآخر تعديل للشيفرة رُصد هنا في المستودع بتاريخ 25 ديسمبر 2026."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**هذه الوظائف يصفها المشروع في وثائقه ولم تُختبر.**"
        ],
        "items": [
          "**التتبع:** يجمع استدعاءات النماذج والأدوات وخطوات الوكيل عبر OpenTelemetry.",
          "**التقييم:** يقيّم الحركة الحية أو مجموعات البيانات.",
          "**محاكاة الوكلاء:** محادثات اختبار مكتوبة مسبقاً تشمل الوكلاء الصوتيين.",
          "**إدارة الأوامر:** حفظ الأوامر وإصداراتها على المنصة.",
          "**البوابة:** نقطة وصول واحدة بمفاتيح افتراضية وميزانيات وتوجيه."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والترخيص",
        "content": [
          "**في النسخة ذاتية الاستضافة تبقى التتبعات على بنيتك، وتذهب استدعاءات النماذج إلى المزوّدين الذين تضبطهم بمفاتيحك.** وبحسب صفحة القياس عن بُعد لا يتضمن تقرير الاستخدام تتبعات أو أوامر أو صفوف بيانات أو مفاتيح.",
          "هناك خدمتان تستضيفهما LangWatch تتلقيان المحتوى، هما Instant Evals والنماذج المُدارة، وتقول الصفحة نفسها إنهما لا تعملان إلا إذا سمّاهما الترخيص، ويمكن للمشرف إيقافهما. للنماذج المحلية أضف مزوّداً متوافقاً مع OpenAI، ولا تحجب البوابة العناوين الخاصة إلا عند `BLOCK_LOCAL_HTTP_CALLS=true`.",
          "المنصة بترخيص Apache 2.0 وحزم التطوير MIT، ووحدات `enterprise/` تحتاج ترخيصاً تجارياً في الإنتاج."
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
        "note": "التراخيص والميزات مأخوذة من مراجعة كل أداة على هذا الموقع، ولم تُختبر أي منها مقارنةً بـ LangWatch."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكن تقصير مدة الاحتفاظ مجاناً؟",
            "a": "لا. تربط الوثائق أي تغيير، تقصيراً أو تمديداً، بخطة مدفوعة أو ترخيص."
          },
          {
            "q": "هل تعمل دون إنترنت؟",
            "a": "تذكر نظرة الاستضافة الذاتية البيئات المعزولة؛ أوقف تقرير الاستخدام واستخدم مزوّدي نماذج محليين."
          },
          {
            "q": "من يستطيع التسجيل في تثبيت جديد؟",
            "a": "الحساب الأول مشرف منظمة عادي، ويمكن لآخرين التسجيل إلى أن تقيّد التسجيل."
          },
          {
            "q": "هل أحتاج إلى سحابة LangWatch؟",
            "a": "لا. توصف النسخة ذاتية الاستضافة بأنها البرنامج نفسه المستخدم في السحابة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب LangWatch الفرق التي تريد التتبع والتقييم واختبار الوكلاء معاً وتستطيع تشغيل ClickHouse وPostgreSQL وRedis. لا تعتمد على النسخة المجانية أرشيفاً طويل الأمد، وأوقف تقرير الاستخدام إن كان يجب إبقاء نطاقات البريد أو أسماء المضيفين خاصة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/langwatch/langwatch#readme) — الوظائف وملخص الترخيص، قُرئ في 25 ديسمبر 2026",
          "[Data retention](https://github.com/langwatch/langwatch/blob/main/docs/platform/data-retention.mdx), [Editions and licensing](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/licensing.mdx) — المدة الافتراضية 49 يوماً وما يضيفه الترخيص",
          "[Data and telemetry](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/data-and-telemetry.mdx) — التقرير اليومي والاتصالات الصادرة",
          "[Docker Compose](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/deployment/docker-compose.mdx), [Custom OpenAI-compatible](https://github.com/langwatch/langwatch/blob/main/docs/ai-gateway/providers/custom-openai-compatible.mdx) — المتطلبات وكلمات المرور والنماذج المحلية",
          "[Release v3.37.0](https://github.com/langwatch/langwatch/releases/tag/v3.37.0) — إصدار المنصة وتاريخه"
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
    "title": "LangWatch: 무료 자체 호스팅은 49일 뒤 기록 삭제",
    "seoTitle": "LangWatch: 무료 자체 호스팅은 49일 뒤 기록 삭제",
    "intro": "LangWatch는 AI 에이전트를 추적하고 시험하고 평가하는 플랫폼으로, 클라우드와 자체 서버에서 사용할 수 있습니다. 문서에 따르면 라이선스가 없으면 트레이스는 49일 동안 보관되며 이 기간은 바꿀 수 없습니다. 이 리뷰는 GitHub 저장소와 그 안의 문서를 근거로 하며, PromptQuorum은 LangWatch를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "AI 에이전트를 추적하고 시험하는 Apache 2.0 플랫폼 LangWatch를 정리했습니다. 라이선스가 없으면 보존 기간이 49일로 고정되고 일일 사용 보고가 켜져 있습니다.",
    "twitterDescription": "AI 에이전트를 추적하고 시험하는 Apache 2.0 플랫폼 LangWatch를 정리했습니다. 라이선스가 없으면 보존 기간이 49일로 고정되고 일일 사용 보고가 켜져 있습니다.",
    "audience": "무료 LangWatch 설치가 데이터를 얼마나 보관하고, 개발사에 무엇을 보고하며, 무엇이 필요한지 알고 싶은 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LangWatch 리뷰",
    "targetKeywords": [
      "langwatch 리뷰",
      "langwatch 셀프호스팅",
      "langwatch 데이터 보존 기간",
      "llm 옵저버빌리티 자체 구축"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LangWatch는 AI 에이전트의 동작을 기록하고 평가와 시뮬레이션으로 시험하는 Apache 2.0 플랫폼입니다.** **오래 보관할 데이터는 내보내야 합니다. 무료 자체 호스팅 버전은 트레이스를 무기한 보관하지 않습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "라이선스 없는 자체 호스팅 LangWatch는 데이터를 얼마나 보관합니까?",
        "answer": "데이터 보존 문서에 따르면 49일입니다. 7일 이상의 다른 기간을 설정하려면 유료 클라우드 요금제나 자체 호스팅 라이선스가 필요하며, 삭제는 되돌릴 수 없습니다.",
        "bullets": [
          "이 기간은 트레이스, 스팬, 시나리오 실행, 실험 실행에 적용됩니다.",
          "주석, 데이터세트, 프롬프트는 Postgres에 저장되며 적용 대상이 아닙니다.",
          "라이선스가 있는 자체 호스팅은 최대 65,534일까지 설정할 수 있습니다."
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
        "label": "LangWatch 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "LangWatch란?",
        "anchor": "what-is-langwatch"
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
            "text": "LangWatch는 OpenTelemetry로 AI 애플리케이션의 트레이스를 모으고 평가, 에이전트 시뮬레이션, 프롬프트 관리, AI 게이트웨이를 더합니다."
          },
          {
            "type": "plain-terms",
            "text": "언어 모델 기반 소프트웨어를 위한 기록 장치이자 시험장이며, 팀이 자체 컴퓨터에서 운영할 수 있습니다."
          }
        ],
        "items": [
          "플랫폼 최신 버전은 2026년 12월 18일자 v3.37.0이며, 2026년 12월 25일에도 코드가 갱신되었습니다.",
          "빠른 시작은 `npx @langwatch/server` 한 줄이며, Node.js 24 이상의 macOS나 glibc Linux에서 동작합니다.",
          "라이선스 페이지에 따르면 라이선스가 없어도 구성원, 프로젝트, 트레이스 양에 제한이 없습니다.",
          "Ollama, vLLM 등 OpenAI 호환 서버를 모델 공급자로 추가할 수 있습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LangWatch 설치 전에 확인할 점",
        "content": "**팀이 의존하기 전에 보존 기간, 사용 보고, 기본 비밀번호를 확인하세요.**",
        "items": [
          "보존 기간: 라이선스가 없으면 기본 기간이 지난 데이터는 삭제됩니다. 이력이 필요하면 내보내기를 계획하세요.",
          "사용 보고: 원격 측정 페이지에 따르면 수치, 버전, 선택적으로 이메일 도메인과 호스트 이름이 담긴 보고가 하루 한 번 LangWatch로 전송되며 트레이스와 프롬프트는 없습니다. `DISABLE_USAGE_STATS=true`로 중지합니다.",
          "비밀번호: `CLICKHOUSE_PASSWORD`와 `POSTGRES_PASSWORD`를 설정하지 않으면 Docker Compose가 공개된 값을 사용하고, 5560 포트의 앱은 모든 인터페이스에서 대기합니다.",
          "에디션: 싱글 사인온, 역할 기반 권한, SCIM, 감사 로그는 Enterprise 라이선스가 필요합니다.",
          "이 페이지의 역할: 이런 제한을 다른 관측 도구와 함께 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 LangWatch를 설치하거나 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-langwatch",
        "title": "LangWatch란?",
        "content": [
          "**LangWatch는 AI 에이전트를 위한 관측 및 시험 플랫폼이며, 클라우드판과 자체 호스팅판은 같은 소프트웨어입니다.** 문서에 따르면 트레이스는 ClickHouse, 설정은 PostgreSQL, 작업 대기열은 Redis에 저장됩니다.",
          "README는 Claude Code, Codex 같은 코딩 도우미의 비용 추적과, OpenAI·Anthropic 호환 엔드포인트, 가상 키, 예산을 제공하는 게이트웨이도 안내합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 및 이용",
        "content": [
          "**명령 한 줄로 시험해 보거나 Docker Compose 또는 Helm 차트로 전체를 운영할 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "이용 방법"
        ],
        "rows": [
          {
            "항목": "빠른 시작",
            "이용 방법": "`npx @langwatch/server` (Node.js 24 이상, macOS 또는 glibc Linux)"
          },
          {
            "항목": "Docker Compose",
            "이용 방법": "CPU 4코어, RAM 8 GB, 디스크 20 GB, 앱은 localhost:5560"
          },
          {
            "항목": "가격",
            "이용 방법": "라이선스 없는 자체 호스팅은 무료, 클라우드는 무료·유료 요금제, Enterprise 라이선스는 좌석 단위"
          },
          {
            "항목": "웹사이트",
            "이용 방법": "[langwatch.ai](https://langwatch.ai)"
          },
          {
            "항목": "소스 코드",
            "이용 방법": "[langwatch/langwatch](https://github.com/langwatch/langwatch)"
          }
        ],
        "note": "버전 3.37.0은 2026년 12월 18일에 나왔고, 저장소에서 확인한 최근 코드 변경은 2026년 12월 25일입니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에서 확인되는 기능",
        "content": [
          "**아래 기능은 프로젝트 문서의 설명이며 시험하지 않았습니다.**"
        ],
        "items": [
          "**트레이싱:** LLM 호출, 도구 호출, 에이전트 단계를 OpenTelemetry로 수집합니다.",
          "**평가:** 실제 트래픽이나 데이터세트를 채점합니다.",
          "**에이전트 시뮬레이션:** 음성 에이전트를 포함한 대본 기반 시험 대화입니다.",
          "**프롬프트 관리:** 플랫폼에 프롬프트를 저장하고 버전을 관리합니다.",
          "**게이트웨이:** 가상 키, 예산, 라우팅을 갖춘 단일 엔드포인트입니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 라이선스",
        "content": [
          "**자체 호스팅에서는 트레이스가 자체 인프라에 남고, 모델 호출은 설정한 공급자에게 자신의 키로 전달됩니다.** 원격 측정 페이지에 따르면 사용 보고에는 트레이스, 프롬프트, 데이터 행, 키가 없습니다.",
          "LangWatch가 운영하는 두 서비스인 Instant Evals와 관리형 모델은 내용을 전달받습니다. 같은 페이지에 따르면 라이선스에 명시된 경우에만 동작하며 관리자가 끌 수 있습니다. 로컬 모델은 OpenAI 호환 공급자로 추가하며, 게이트웨이는 `BLOCK_LOCAL_HTTP_CALLS=true`일 때만 사설 주소를 차단합니다.",
          "플랫폼은 Apache 2.0, SDK는 MIT이며 `enterprise/` 모듈을 운영 환경에서 쓰려면 상용 라이선스가 필요합니다."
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
        "note": "라이선스와 기능은 이 사이트의 각 리뷰를 근거로 하며, LangWatch와 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "보존 기간을 무료로 줄일 수 있습니까?",
            "a": "불가능합니다. 문서는 단축이든 연장이든 유료 요금제나 라이선스를 조건으로 합니다."
          },
          {
            "q": "인터넷 없이 동작합니까?",
            "a": "자체 호스팅 개요는 격리 환경을 사용 사례로 듭니다. 사용 보고를 끄고 로컬 모델 공급자를 사용하세요."
          },
          {
            "q": "새 설치에서는 누가 가입할 수 있습니까?",
            "a": "첫 계정은 일반 조직 관리자이며, 가입을 제한하기 전까지 다른 사람도 가입할 수 있습니다."
          },
          {
            "q": "LangWatch Cloud가 꼭 필요합니까?",
            "a": "아닙니다. 자체 호스팅판은 클라우드와 같은 소프트웨어라고 설명합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "LangWatch는 트레이싱, 평가, 에이전트 시험을 함께 원하고 ClickHouse, PostgreSQL, Redis를 운영할 수 있는 팀에 맞습니다. 무료 자체 호스팅판을 장기 보관소로 쓰지 말고, 이메일 도메인이나 호스트 이름이 비공개여야 하면 사용 보고를 끄세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/langwatch/langwatch#readme) — 기능과 라이선스 요약(2026년 12월 25일 확인)",
          "[Data retention](https://github.com/langwatch/langwatch/blob/main/docs/platform/data-retention.mdx), [Editions and licensing](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/licensing.mdx) — 기본 49일과 라이선스가 더하는 기능",
          "[Data and telemetry](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/data-and-telemetry.mdx) — 일일 사용 보고와 외부 연결",
          "[Docker Compose](https://github.com/langwatch/langwatch/blob/main/docs/self-hosting/deployment/docker-compose.mdx), [Custom OpenAI-compatible](https://github.com/langwatch/langwatch/blob/main/docs/ai-gateway/providers/custom-openai-compatible.mdx) — 요구 사항, 비밀번호, 로컬 모델",
          "[Release v3.37.0](https://github.com/langwatch/langwatch/releases/tag/v3.37.0) — 플랫폼 버전과 날짜"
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
