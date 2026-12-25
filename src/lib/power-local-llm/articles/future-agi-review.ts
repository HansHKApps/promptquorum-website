// Future AGI Review
// Slug: future-agi-review
// Sources (read 2026-12-25, no hands-on testing): README, INSTALLATION.md, LICENSE-EE, NOTICE, .env.example, releases and commits of future-agi/future-agi;
// futureagi.com (home, pricing, privacy, terms). Self-host telemetry wording differs between README/.env.example and INSTALLATION.md; both are attributed.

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
    "title": "Future AGI: Self-Host Sends Admin Emails by Default",
    "seoTitle": "Future AGI: Self-Host Sends Admin Emails by Default",
    "intro": "Future AGI is a platform for tracing, scoring and testing AI agents that you can run yourself with Docker or use as a hosted cloud. Its README says self-hosted installs send telemetry by default, including the email addresses of administrator accounts. This review rests on the repository and website; PromptQuorum has not installed or tested the software.",
    "metaDescription": "Future AGI review: an Apache 2.0 platform for tracing and testing AI agents. Telemetry is on by default, and some self-hosted features need a paid key.",
    "twitterDescription": "Future AGI review: an Apache 2.0 platform for tracing and testing AI agents. Telemetry is on by default, and some self-hosted features need a paid key.",
    "audience": "Developers who want to know what a self-hosted Future AGI install sends out, what it needs and which features cost money.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Future AGI review",
    "targetKeywords": [
      "future agi review",
      "future agi self-host",
      "future agi telemetry",
      "llm tracing self-hosted"
    ],
    "originalSource": "https://futureagi.com/",
    "nugget": {
      "angle": "Self-Host Sends Admin Emails by Default",
      "fact": "Self-hosted installs send deployment telemetry by default, including a one-time registration with the email addresses and domains of owner, admin and staff accounts.",
      "sourceUrl": "https://github.com/future-agi/future-agi#telemetry",
      "readDate": "2026-12-25"
    },
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Future AGI is an open-source core for watching and testing AI agents, run on your own Docker host or in the maker’s cloud.** **If you self-host, decide about telemetry before the first account is created.**",
    "quickAnswerTop": {
      "en": {
        "question": "What does a self-hosted Future AGI send to the maker?",
        "answer": "Per the README, deployment telemetry is on by default: one registration with the email addresses and domains of owner, admin and staff accounts, then usage counts. It says traces, prompts, completions, datasets and API keys are never sent.",
        "bullets": [
          "Opt out at install time with `./bin/install --no-telemetry`.",
          "On a running install, set `FUTURE_AGI_TELEMETRY_DISABLED=true` in `.env`.",
          "To send nothing at all, the README says to block `api.futureagi.com`."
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
        "label": "Before You Install Future AGI",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Future AGI?",
        "anchor": "what-is-future-agi"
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
            "text": "Future AGI records what an AI agent does, scores the runs and replays failures as simulations, with a gateway that checks model traffic."
          },
          {
            "type": "plain-terms",
            "text": "It is a logbook and test bench for software that calls language models, which a developer can host on a single machine."
          }
        ],
        "items": [
          "Latest release v1.68.2, dated 25 December 2026.",
          "The core is Apache 2.0; code in `ee/` folders is under a separate Enterprise licence.",
          "The Standalone setup asks for 2 vCPUs and 4 GB of Docker memory.",
          "Models you host with Ollama or vLLM can be added to the gateway as providers."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Future AGI",
        "content": "**Several settings deserve a decision before real data goes in.**",
        "items": [
          "Telemetry: the README and the [installation guide](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) describe it as on by default. They differ on the opt-out: the README says an opted-out install still sends one registration without email addresses, the guide says containers that read the setting send nothing.",
          "Secrets: per the guide, without `bin/install` the compose files fall back to passwords published in the repository, ClickHouse has none, and ports 8000 and 8090 listen on all interfaces.",
          "Local models: private provider URLs are refused until you set `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`, and the guide warns that this opens those networks to anyone who can add a provider.",
          "Deployment mode: the guide lists no supported way to move Standalone data to the Distributed or Kubernetes setup later.",
          "What this page adds: these points in one place, next to other observability tools."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Future AGI."
      },
      "overview": {
        "id": "what-is-future-agi",
        "title": "What Is Future AGI?",
        "content": [
          "**Future AGI is a self-hostable platform for the loop of tracing an agent, evaluating its runs, simulating users and fixing failures.** The maker is Future AGI, Inc.; its [terms](https://futureagi.com/terms/) are governed by Delaware law.",
          "Its SDKs, called traceAI, send OpenTelemetry data from Python, TypeScript, Java, Go and C# applications. A gateway offers one OpenAI-compatible endpoint for several model providers."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Self-hosting starts from the GitHub repository and needs Docker 24 or newer with Compose 2.24 or newer.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Self-host",
            "How to get it": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            "Option": "Hardware",
            "How to get it": "Standalone: 2 vCPUs, 4 GB Docker memory, 10 GB free disk"
          },
          {
            "Option": "Cloud price",
            "How to get it": "Developer $0; Team from $29 and Business from $150 usage minimum per month"
          },
          {
            "Option": "Website",
            "How to get it": "[futureagi.com](https://futureagi.com)"
          },
          {
            "Option": "Source code",
            "How to get it": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        "note": "Version 1.68.2 and the last update are both dated 25 December 2026. Cloud prices are from the [pricing page](https://futureagi.com/pricing/) on the same day."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The following comes from the project’s own documents and has not been tested.**"
        ],
        "items": [
          "**Tracing:** model calls, tool calls and agent steps with tokens, cost and latency.",
          "**Evaluations:** the maker lists more than 130 built-in evals, plus your own in plain language or code.",
          "**Simulation:** simulated users play text or voice scenarios against your agent.",
          "**Gateway and guardrails:** routing, caching, budgets and scanners for personal data or prompt injection.",
          "**Prompts and datasets:** versioned templates and test tables filled from files or traces."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Licence",
        "content": [
          "**When you self-host, traces and datasets are stored in your own Postgres and ClickHouse per the README, while judge models receive whatever you send them.** The README says evals can run on your OpenAI, Anthropic, Bedrock or Vertex AI key, on the maker’s managed models or on your own endpoint.",
          "Not everything in the repository is free. Error Feed, Insights, Instant eval, the Turing and Protect models and Epoch need an Enterprise licence key on a self-hosted install, and the Falcon AI assistant needs an Enterprise plan. The pricing page lists self-hosted Enterprise from $30,000 a year."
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
        "note": "Licence and features come from each tool’s own review on this site; none was tested against Future AGI."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can Future AGI run without the cloud account?",
            "a": "Yes. The README gives a Docker install with its own administrator account at localhost:3000; the SDK is then pointed at your install."
          },
          {
            "q": "Does it include a language model?",
            "a": "No model is needed for tracing. Scoring with a model needs your own key, a hosted model from the maker or a server you run."
          },
          {
            "q": "How long does the first start take?",
            "a": "The README says typically 10 to 15 minutes and up to 20 on minimum hardware; the installation guide says slow hosts can take over half an hour."
          },
          {
            "q": "Is there a Windows install?",
            "a": "The README gives a PowerShell installer, run through Docker."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Future AGI suits teams that want tracing, evals, simulation and a gateway in one self-hosted stack and can run Docker services. Turn telemetry off first if account emails must not leave your network, check which features sit behind the Enterprise key, and look at a smaller tool if you only need request logs."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/future-agi/future-agi#readme) — features, telemetry and licences, read 25 December 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — requirements, secrets and local models",
          "[Pricing](https://futureagi.com/pricing/) — cloud and self-hosted prices",
          "[Release v1.68.2](https://github.com/future-agi/future-agi/releases/tag/v1.68.2) — version and date",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — licence split and telemetry fields"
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
      "headline": "Future AGI: Self-Host Sends Admin Emails by Default",
      "description": "Future AGI review: an Apache 2.0 platform for tracing and testing AI agents. Telemetry is on by default, and some self-hosted features need a paid key.",
      "url": "https://www.promptquorum.com/power-local-llm/future-agi-review",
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
          "name": "Future AGI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/future-agi-review"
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
          "name": "Future AGI Review",
          "item": "https://www.promptquorum.com/power-local-llm/future-agi-review"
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
    "title": "Future AGI: Admin-E-Mails gehen standardmäßig raus",
    "seoTitle": "Future AGI: Admin-E-Mails gehen standardmäßig raus",
    "intro": "Future AGI ist eine Plattform, mit der Sie KI-Agenten nachverfolgen, bewerten und testen, entweder selbst per Docker betrieben oder als Cloud. Laut README senden selbst gehostete Installationen standardmäßig Telemetrie, darunter die E-Mail-Adressen der Administratorkonten. Diese Rezension stützt sich auf Repository und Website; PromptQuorum hat die Software weder installiert noch getestet.",
    "metaDescription": "Future-AGI-Rezension: Apache-2.0-Plattform für Tracing und Tests von KI-Agenten. Telemetrie ist voreingestellt, manche Funktionen brauchen einen Schlüssel.",
    "twitterDescription": "Future-AGI-Rezension: Apache-2.0-Plattform für Tracing und Tests von KI-Agenten. Telemetrie ist voreingestellt, manche Funktionen brauchen einen Schlüssel.",
    "audience": "Entwickler, die wissen möchten, was eine selbst gehostete Future-AGI-Installation nach außen sendet, was sie braucht und welche Funktionen Geld kosten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Future AGI Rezension",
    "targetKeywords": [
      "future agi rezension",
      "future agi selbst hosten",
      "future agi telemetrie",
      "llm tracing selbst hosten"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Future AGI ist ein quelloffener Kern zum Beobachten und Testen von KI-Agenten, auf dem eigenen Docker-Host oder in der Cloud des Herstellers.** **Wer selbst hostet, sollte vor dem ersten Konto über die Telemetrie entscheiden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was sendet ein selbst gehostetes Future AGI an den Hersteller?",
        "answer": "Laut README ist die Bereitstellungs-Telemetrie voreingestellt: eine Registrierung mit E-Mail-Adressen und Domains der Owner-, Admin- und Mitarbeiterkonten, danach Nutzungszahlen. Traces, Prompts, Antworten, Datensätze und API-Schlüssel werden demnach nie übertragen.",
        "bullets": [
          "Bei der Installation abschalten mit `./bin/install --no-telemetry`.",
          "Bei laufender Installation `FUTURE_AGI_TELEMETRY_DISABLED=true` in `.env` setzen.",
          "Damit gar nichts gesendet wird, soll man laut README `api.futureagi.com` sperren."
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
        "label": "Bevor Sie Future AGI installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Future AGI?",
        "anchor": "what-is-future-agi"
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
            "text": "Future AGI zeichnet auf, was ein KI-Agent tut, bewertet die Läufe und spielt Fehlerfälle als Simulationen nach, ergänzt um ein Gateway, das den Modellverkehr prüft."
          },
          {
            "type": "plain-terms",
            "text": "Es ist Logbuch und Prüfstand für Software, die Sprachmodelle aufruft, und lässt sich auf einem einzelnen Rechner betreiben."
          }
        ],
        "items": [
          "Neueste Version v1.68.2 vom 25. Dezember 2026.",
          "Der Kern steht unter Apache 2.0; Code in `ee/`-Ordnern fällt unter eine eigene Enterprise-Lizenz.",
          "Die Standalone-Variante verlangt 2 vCPUs und 4 GB Docker-Speicher.",
          "Mit Ollama oder vLLM selbst betriebene Modelle lassen sich im Gateway als Anbieter eintragen."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Future AGI installieren",
        "content": "**Einige Einstellungen sollten geklärt sein, bevor echte Daten hineinkommen.**",
        "items": [
          "Telemetrie: README und [Installationsanleitung](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) beschreiben sie als voreingestellt. Beim Abschalten widersprechen sie sich: Laut README sendet eine abgemeldete Installation noch eine Registrierung ohne E-Mail-Adressen, laut Anleitung senden Container, die die Einstellung lesen, nichts.",
          "Geheimnisse: Ohne `bin/install` greifen die Compose-Dateien laut Anleitung auf im Repository veröffentlichte Passwörter zurück, ClickHouse hat keines, und die Ports 8000 und 8090 lauschen auf allen Schnittstellen.",
          "Lokale Modelle: Private Anbieter-URLs werden abgelehnt, bis `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true` gesetzt ist; die Anleitung warnt, dass dann jeder, der Anbieter anlegen darf, diese Netze erreicht.",
          "Betriebsart: Die Anleitung nennt keinen unterstützten Weg, Standalone-Daten später in die verteilte oder die Kubernetes-Variante zu übernehmen.",
          "Was diese Seite ergänzt: diese Punkte an einer Stelle, neben anderen Observability-Werkzeugen."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Future AGI nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-future-agi",
        "title": "Was ist Future AGI?",
        "content": [
          "**Future AGI ist eine selbst hostbare Plattform für den Kreislauf aus Agenten-Tracing, Bewertung der Läufe, simulierten Nutzern und Fehlerbehebung.** Anbieter ist die Future AGI, Inc.; für ihre [Nutzungsbedingungen](https://futureagi.com/terms/) gilt das Recht von Delaware.",
          "Die SDKs namens traceAI senden OpenTelemetry-Daten aus Anwendungen in Python, TypeScript, Java, Go und C#. Ein Gateway bietet eine OpenAI-kompatible Schnittstelle für mehrere Modellanbieter."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Das Selbsthosting beginnt beim GitHub-Repository und braucht Docker 24 oder neuer mit Compose 2.24 oder neuer.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Selbst hosten",
            "So erhalten Sie es": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            "Option": "Hardware",
            "So erhalten Sie es": "Standalone: 2 vCPUs, 4 GB Docker-Speicher, 10 GB freier Plattenplatz"
          },
          {
            "Option": "Cloud-Preis",
            "So erhalten Sie es": "Developer $0; Team ab $29 und Business ab $150 Mindestumsatz pro Monat"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[futureagi.com](https://futureagi.com)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        "note": "Version 1.68.2 und das letzte Update stammen beide vom 25. Dezember 2026. Die Cloud-Preise stehen auf der [Preisseite](https://futureagi.com/pricing/), Stand desselben Tages. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "features": {
        "id": "key-features",
        "title": "Laut den Quellen belegte Funktionen",
        "content": [
          "**Die folgenden Angaben stammen aus den Unterlagen des Projekts und wurden nicht getestet.**"
        ],
        "items": [
          "**Tracing:** Modellaufrufe, Werkzeugaufrufe und Agentenschritte mit Tokens, Kosten und Latenz.",
          "**Bewertungen:** Der Hersteller nennt mehr als 130 eingebaute Evals, dazu eigene in Klartext oder Code.",
          "**Simulation:** Simulierte Nutzer spielen Text- oder Sprachszenarien mit Ihrem Agenten durch.",
          "**Gateway und Guardrails:** Routing, Caching, Budgets und Prüfungen auf personenbezogene Daten oder Prompt-Injection.",
          "**Prompts und Datensätze:** versionierte Vorlagen und Testtabellen aus Dateien oder Traces."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Lizenz",
        "content": [
          "**Beim Selbsthosting liegen Traces und Datensätze laut README in Ihrer eigenen Postgres- und ClickHouse-Datenbank, Bewertungsmodelle erhalten aber, was Sie ihnen schicken.** Laut README laufen Evals über Ihren Schlüssel für OpenAI, Anthropic, Bedrock oder Vertex AI, über verwaltete Modelle des Herstellers oder über Ihren eigenen Endpunkt.",
          "Nicht alles im Repository ist kostenlos. Error Feed, Insights, Instant Eval, die Turing- und Protect-Modelle sowie Epoch brauchen beim Selbsthosting einen Enterprise-Lizenzschlüssel, der Assistent Falcon AI einen Enterprise-Tarif. Die Preisseite führt selbst gehostetes Enterprise ab $30.000 pro Jahr."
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
        "note": "Lizenz und Funktionen stammen aus der jeweiligen Rezension auf dieser Website; keines wurde gegen Future AGI getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft Future AGI ohne Cloud-Konto?",
            "a": "Ja. Das README beschreibt eine Docker-Installation mit eigenem Administratorkonto unter localhost:3000; das SDK zeigt dann auf Ihre Installation."
          },
          {
            "q": "Ist ein Sprachmodell enthalten?",
            "a": "Fürs Tracing braucht es keines. Bewertungen mit Modell verlangen einen eigenen Schlüssel, ein gehostetes Modell des Herstellers oder Ihren eigenen Server."
          },
          {
            "q": "Wie lange dauert der erste Start?",
            "a": "Laut README meist 10 bis 15 Minuten, auf Mindesthardware bis zu 20; die Anleitung nennt für langsame Rechner über eine halbe Stunde."
          },
          {
            "q": "Gibt es eine Installation unter Windows?",
            "a": "Das README nennt ein PowerShell-Skript, das über Docker läuft."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Future AGI passt zu Teams, die Tracing, Evals, Simulation und Gateway in einem selbst gehosteten Paket wollen und Docker-Dienste betreiben können. Schalten Sie zuerst die Telemetrie ab, wenn Konto-E-Mails Ihr Netz nicht verlassen dürfen, prüfen Sie, was hinter dem Enterprise-Schlüssel liegt, und wählen Sie ein kleineres Werkzeug, wenn Ihnen Anfrageprotokolle genügen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/future-agi/future-agi#readme) — Funktionen, Telemetrie und Lizenzen, gelesen am 25. Dezember 2026",
          "[README (de)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.de.md) — Funktionen, Telemetrie und Lizenzen, gelesen am 25. Dezember 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — Anforderungen, Geheimnisse und lokale Modelle",
          "[Pricing](https://futureagi.com/pricing/) — Preise für Cloud und Selbsthosting",
          "[Release v1.68.2](https://github.com/future-agi/future-agi/releases/tag/v1.68.2) — Version und Datum",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — Lizenzaufteilung und Telemetriefelder"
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
    "title": "Future AGI auto-hébergé : e-mails admin par défaut",
    "seoTitle": "Future AGI auto-hébergé : e-mails admin par défaut",
    "intro": "Future AGI est une plateforme pour tracer, noter et tester des agents IA, à héberger vous-même avec Docker ou à utiliser en cloud. D’après son README, les installations auto-hébergées envoient par défaut une télémétrie qui inclut les adresses e-mail des comptes administrateurs. Cet avis s’appuie sur le dépôt et le site ; PromptQuorum n’a ni installé ni testé le logiciel.",
    "metaDescription": "Avis sur Future AGI : plateforme Apache 2.0 pour tracer et tester des agents IA. Télémétrie active par défaut, certaines fonctions exigent une clé payante.",
    "twitterDescription": "Avis sur Future AGI : plateforme Apache 2.0 pour tracer et tester des agents IA. Télémétrie active par défaut, certaines fonctions exigent une clé payante.",
    "audience": "Les développeurs qui veulent savoir ce qu’une installation auto-hébergée de Future AGI transmet, ce qu’elle exige et quelles fonctions sont payantes.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Future AGI",
    "targetKeywords": [
      "avis future agi",
      "future agi auto-hébergé",
      "future agi télémétrie",
      "traçage llm auto-hébergé"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Future AGI est un socle open source pour surveiller et tester des agents IA, sur votre propre hôte Docker ou dans le cloud de l’éditeur.** **En auto-hébergement, tranchez la question de la télémétrie avant de créer le premier compte.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Que transmet à l’éditeur un Future AGI auto-hébergé ?",
        "answer": "Selon le README, la télémétrie de déploiement est active par défaut : un enregistrement avec les adresses et domaines e-mail des comptes propriétaire, administrateur et staff, puis des compteurs d’usage. Traces, prompts, réponses, jeux de données et clés d’API ne seraient jamais envoyés.",
        "bullets": [
          "Désactivation à l’installation avec `./bin/install --no-telemetry`.",
          "Sur une installation en service, `FUTURE_AGI_TELEMETRY_DISABLED=true` dans `.env`.",
          "Pour ne rien envoyer du tout, le README conseille de bloquer `api.futureagi.com`."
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
        "label": "Avant d’installer Future AGI",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Future AGI ?",
        "anchor": "what-is-future-agi"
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
            "text": "Future AGI enregistre ce que fait un agent IA, note les exécutions et rejoue les échecs en simulation, avec une passerelle qui contrôle le trafic vers les modèles."
          },
          {
            "type": "plain-terms",
            "text": "C’est un journal de bord et un banc d’essai pour les logiciels qui appellent des modèles de langage, hébergeable sur une seule machine."
          }
        ],
        "items": [
          "Dernière version v1.68.2, datée du 25 décembre 2026.",
          "Le cœur est sous Apache 2.0 ; le code des dossiers `ee/` relève d’une licence Enterprise distincte.",
          "La configuration Standalone demande 2 vCPU et 4 Go de mémoire Docker.",
          "Des modèles servis par Ollama ou vLLM peuvent être ajoutés à la passerelle comme fournisseurs."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Future AGI",
        "content": "**Quelques réglages méritent une décision avant d’y mettre de vraies données.**",
        "items": [
          "Télémétrie : le README et le [guide d’installation](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) la disent active par défaut. Ils divergent sur la désactivation : selon le README, une installation désinscrite envoie encore un enregistrement sans adresse e-mail ; selon le guide, les conteneurs qui lisent le réglage n’envoient rien.",
          "Secrets : d’après le guide, sans `bin/install`, les fichiers compose reprennent des mots de passe publiés dans le dépôt, ClickHouse n’en a aucun, et les ports 8000 et 8090 écoutent sur toutes les interfaces.",
          "Modèles locaux : les URL privées de fournisseurs sont refusées tant que `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true` n’est pas défini ; le guide prévient que quiconque peut ajouter un fournisseur atteindra alors ces réseaux.",
          "Mode de déploiement : le guide n’indique aucune méthode prise en charge pour migrer les données Standalone vers la version distribuée ou Kubernetes.",
          "Ce que cette page apporte : ces points réunis, à côté d’autres outils d’observabilité."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Future AGI."
      },
      "overview": {
        "id": "what-is-future-agi",
        "title": "Qu’est-ce que Future AGI ?",
        "content": [
          "**Future AGI est une plateforme auto-hébergeable qui boucle traçage d’agent, évaluation des exécutions, utilisateurs simulés et correction des échecs.** L’éditeur est Future AGI, Inc. ; ses [conditions](https://futureagi.com/terms/) relèvent du droit du Delaware.",
          "Ses SDK, nommés traceAI, envoient des données OpenTelemetry depuis des applications Python, TypeScript, Java, Go et C#. Une passerelle offre un point d’accès compatible OpenAI vers plusieurs fournisseurs."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**L’auto-hébergement part du dépôt GitHub et demande Docker 24 ou plus avec Compose 2.24 ou plus.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Auto-hébergement",
            "Comment l’obtenir": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            "Option": "Matériel",
            "Comment l’obtenir": "Standalone : 2 vCPU, 4 Go de mémoire Docker, 10 Go de disque libre"
          },
          {
            "Option": "Prix cloud",
            "Comment l’obtenir": "Developer $0 ; Team dès $29 et Business dès $150 de minimum mensuel"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[futureagi.com](https://futureagi.com)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        "note": "La version 1.68.2 et la dernière mise à jour datent toutes deux du 25 décembre 2026. Les prix cloud viennent de la [page des tarifs](https://futureagi.com/pricing/) à la même date. Prix en dollars US ; les prix en France peuvent varier."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ce qui suit provient des documents du projet et n’a pas été testé.**"
        ],
        "items": [
          "**Traçage :** appels de modèles, appels d’outils et étapes d’agent avec tokens, coût et latence.",
          "**Évaluations :** l’éditeur annonce plus de 130 évaluations intégrées, plus les vôtres en langage courant ou en code.",
          "**Simulation :** des utilisateurs simulés jouent des scénarios texte ou voix face à votre agent.",
          "**Passerelle et garde-fous :** routage, cache, budgets et contrôles des données personnelles ou de l’injection de prompt.",
          "**Prompts et jeux de données :** modèles versionnés et tableaux de tests tirés de fichiers ou de traces."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et licence",
        "content": [
          "**En auto-hébergement, selon le README, traces et jeux de données restent dans vos bases Postgres et ClickHouse, mais les modèles juges reçoivent ce que vous leur envoyez.** Selon le README, les évaluations passent par votre clé OpenAI, Anthropic, Bedrock ou Vertex AI, par les modèles gérés de l’éditeur ou par votre propre point d’accès.",
          "Tout le dépôt n’est pas gratuit. Error Feed, Insights, Instant eval, les modèles Turing et Protect ainsi qu’Epoch exigent une clé de licence Enterprise en auto-hébergement, et l’assistant Falcon AI une offre Enterprise. La page des tarifs affiche l’Enterprise auto-hébergé à partir de $30 000 par an."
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
        "note": "Licences et fonctions viennent de l’avis consacré à chaque outil sur ce site ; aucun n’a été testé face à Future AGI."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Future AGI fonctionne-t-il sans compte cloud ?",
            "a": "Oui. Le README décrit une installation Docker avec son propre compte administrateur sur localhost:3000 ; le SDK pointe ensuite vers votre installation."
          },
          {
            "q": "Un modèle de langage est-il inclus ?",
            "a": "Le traçage n’en demande aucun. La notation par modèle exige votre clé, un modèle hébergé par l’éditeur ou votre serveur."
          },
          {
            "q": "Combien de temps dure le premier démarrage ?",
            "a": "Selon le README, 10 à 15 minutes en général et jusqu’à 20 sur le matériel minimal ; le guide évoque plus d’une demi-heure sur une machine lente."
          },
          {
            "q": "Existe-t-il une installation sous Windows ?",
            "a": "Le README fournit un script PowerShell, qui s’appuie sur Docker."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Future AGI convient aux équipes qui veulent traçage, évaluations, simulation et passerelle dans un seul ensemble auto-hébergé et savent exploiter des services Docker. Coupez d’abord la télémétrie si les e-mails des comptes ne doivent pas sortir de votre réseau, vérifiez ce que réserve la clé Enterprise, et prenez un outil plus léger si des journaux de requêtes suffisent."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/future-agi/future-agi#readme) — fonctions, télémétrie et licences, lu le 25 décembre 2026",
          "[README (fr)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.fr.md) — fonctions, télémétrie et licences, lu le 25 décembre 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — prérequis, secrets et modèles locaux",
          "[Pricing](https://futureagi.com/pricing/) — tarifs cloud et auto-hébergé",
          "[Release v1.68.2](https://github.com/future-agi/future-agi/releases/tag/v1.68.2) — version et date",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — partage des licences et champs de télémétrie"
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
    "title": "Future AGI autoalojado envía correos por defecto",
    "seoTitle": "Future AGI autoalojado envía correos por defecto",
    "intro": "Future AGI es una plataforma para trazar, puntuar y probar agentes de IA que puedes alojar tú con Docker o usar en la nube. Según su README, las instalaciones autoalojadas envían telemetría por defecto, incluidas las direcciones de correo de las cuentas de administrador. Esta reseña se basa en el repositorio y la web; PromptQuorum no ha instalado ni probado el software.",
    "metaDescription": "Reseña de Future AGI: plataforma Apache 2.0 para trazar y probar agentes de IA. La telemetría viene activada y algunas funciones exigen una clave de pago.",
    "twitterDescription": "Reseña de Future AGI: plataforma Apache 2.0 para trazar y probar agentes de IA. La telemetría viene activada y algunas funciones exigen una clave de pago.",
    "audience": "Desarrolladores que quieren saber qué envía una instalación propia de Future AGI, qué necesita y qué funciones cuestan dinero.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Future AGI",
    "targetKeywords": [
      "reseña future agi",
      "future agi autoalojado",
      "future agi telemetría",
      "trazas llm autoalojadas"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Future AGI es un núcleo de código abierto para vigilar y probar agentes de IA, en tu propio host Docker o en la nube del fabricante.** **Si lo alojas tú, decide sobre la telemetría antes de crear la primera cuenta.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué envía al fabricante un Future AGI autoalojado?",
        "answer": "Según el README, la telemetría de despliegue está activada por defecto: un registro con las direcciones y dominios de correo de las cuentas propietaria, de administrador y de personal, y después recuentos de uso. Afirma que nunca se envían trazas, prompts, respuestas, conjuntos de datos ni claves de API.",
        "bullets": [
          "Se desactiva al instalar con `./bin/install --no-telemetry`.",
          "En una instalación en marcha, pon `FUTURE_AGI_TELEMETRY_DISABLED=true` en `.env`.",
          "Para que no salga nada, el README indica bloquear `api.futureagi.com`."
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
        "label": "Antes de instalar Future AGI",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Future AGI?",
        "anchor": "what-is-future-agi"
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
            "text": "Future AGI registra lo que hace un agente de IA, puntúa las ejecuciones y repite los fallos como simulaciones, con una pasarela que revisa el tráfico hacia los modelos."
          },
          {
            "type": "plain-terms",
            "text": "Es un cuaderno de bitácora y un banco de pruebas para software que llama a modelos de lenguaje, y cabe en una sola máquina."
          }
        ],
        "items": [
          "Última versión v1.68.2, del 25 de diciembre de 2026.",
          "El núcleo es Apache 2.0; el código de las carpetas `ee/` tiene una licencia Enterprise aparte.",
          "La modalidad Standalone pide 2 vCPU y 4 GB de memoria para Docker.",
          "Los modelos que sirvas con Ollama o vLLM se pueden añadir a la pasarela como proveedores."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Future AGI",
        "content": "**Varios ajustes merecen una decisión antes de meter datos reales.**",
        "items": [
          "Telemetría: el README y la [guía de instalación](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) la describen como activada por defecto. Difieren sobre la baja: según el README, una instalación dada de baja aún envía un registro sin correos; según la guía, los contenedores que leen el ajuste no envían nada.",
          "Secretos: según la guía, sin `bin/install` los archivos compose recurren a contraseñas publicadas en el repositorio, ClickHouse no tiene ninguna y los puertos 8000 y 8090 escuchan en todas las interfaces.",
          "Modelos locales: las URL privadas de proveedor se rechazan hasta definir `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`; la guía advierte que entonces cualquiera que pueda añadir proveedores llega a esas redes.",
          "Modalidad: la guía no ofrece una vía admitida para pasar después los datos de Standalone a la versión distribuida o a Kubernetes.",
          "Lo que añade esta página: estos puntos juntos, al lado de otras herramientas de observabilidad."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Future AGI."
      },
      "overview": {
        "id": "what-is-future-agi",
        "title": "¿Qué es Future AGI?",
        "content": [
          "**Future AGI es una plataforma autoalojable para el ciclo de trazar un agente, evaluar sus ejecuciones, simular usuarios y corregir fallos.** La desarrolla Future AGI, Inc.; sus [condiciones](https://futureagi.com/terms/) se rigen por el derecho de Delaware.",
          "Sus SDK, llamados traceAI, envían datos OpenTelemetry desde aplicaciones en Python, TypeScript, Java, Go y C#. Una pasarela ofrece un punto de acceso compatible con OpenAI para varios proveedores."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**El autoalojamiento parte del repositorio de GitHub y necesita Docker 24 o posterior con Compose 2.24 o posterior.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Autoalojado",
            "Cómo conseguirlo": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            "Opción": "Hardware",
            "Cómo conseguirlo": "Standalone: 2 vCPU, 4 GB de memoria Docker, 10 GB de disco libre"
          },
          {
            "Opción": "Precio en la nube",
            "Cómo conseguirlo": "Developer $0; Team desde $29 y Business desde $150 de consumo mínimo al mes"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[futureagi.com](https://futureagi.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        "note": "La versión 1.68.2 y la última actualización son del 25 de diciembre de 2026. Los precios en la nube salen de la [página de precios](https://futureagi.com/pricing/) a esa fecha. Los precios en tu país pueden variar según impuestos locales."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Lo siguiente procede de los documentos del proyecto y no se ha probado.**"
        ],
        "items": [
          "**Trazas:** llamadas a modelos, a herramientas y pasos del agente con tokens, coste y latencia.",
          "**Evaluaciones:** el fabricante cita más de 130 evaluaciones incluidas, además de las tuyas en lenguaje natural o código.",
          "**Simulación:** usuarios simulados recorren escenarios de texto o voz contra tu agente.",
          "**Pasarela y barreras:** enrutado, caché, presupuestos y filtros de datos personales o inyección de prompts.",
          "**Prompts y conjuntos de datos:** plantillas versionadas y tablas de prueba creadas desde archivos o trazas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y licencia",
        "content": [
          "**Al autoalojar, según el README, las trazas y los datos quedan en tu Postgres y ClickHouse, pero los modelos juez reciben lo que les envíes.** Según el README, las evaluaciones usan tu clave de OpenAI, Anthropic, Bedrock o Vertex AI, los modelos gestionados del fabricante o tu propio punto de acceso.",
          "No todo el repositorio es gratuito. Error Feed, Insights, Instant eval, los modelos Turing y Protect y Epoch exigen una clave de licencia Enterprise en una instalación propia, y el asistente Falcon AI un plan Enterprise. La página de precios sitúa el Enterprise autoalojado desde $30.000 al año."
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
        "note": "Las licencias y funciones salen de la reseña de cada herramienta en este sitio; ninguna se ha probado frente a Future AGI."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona Future AGI sin cuenta en la nube?",
            "a": "Sí. El README describe una instalación con Docker y cuenta de administrador propia en localhost:3000; el SDK se apunta luego a tu instalación."
          },
          {
            "q": "¿Incluye un modelo de lenguaje?",
            "a": "Para las trazas no hace falta. Puntuar con un modelo requiere tu clave, un modelo alojado por el fabricante o tu servidor."
          },
          {
            "q": "¿Cuánto tarda el primer arranque?",
            "a": "Según el README, normalmente de 10 a 15 minutos y hasta 20 con el hardware mínimo; la guía habla de más de media hora en equipos lentos."
          },
          {
            "q": "¿Se puede instalar en Windows?",
            "a": "El README ofrece un instalador de PowerShell que funciona sobre Docker."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Future AGI encaja en equipos que quieren trazas, evaluaciones, simulación y pasarela en un solo conjunto autoalojado y saben operar servicios Docker. Desactiva primero la telemetría si los correos de las cuentas no deben salir de tu red, revisa qué queda tras la clave Enterprise y elige algo más pequeño si solo necesitas registros de peticiones."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/future-agi/future-agi#readme) — funciones, telemetría y licencias, leído el 25 de diciembre de 2026",
          "[README (es)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.es.md) — funciones, telemetría y licencias, leído el 25 de diciembre de 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — requisitos, secretos y modelos locales",
          "[Pricing](https://futureagi.com/pricing/) — precios en la nube y autoalojado",
          "[Release v1.68.2](https://github.com/future-agi/future-agi/releases/tag/v1.68.2) — versión y fecha",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — reparto de licencias y campos de telemetría"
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
    "title": "Future AGI auto-hospedado envia e-mails por padrão",
    "seoTitle": "Future AGI auto-hospedado envia e-mails por padrão",
    "intro": "O Future AGI é uma plataforma para rastrear, pontuar e testar agentes de IA, que você pode hospedar com Docker ou usar na nuvem. Segundo o README, instalações próprias enviam telemetria por padrão, inclusive os endereços de e-mail das contas de administrador. Esta análise se baseia no repositório e no site; o PromptQuorum não instalou nem testou o software.",
    "metaDescription": "Análise do Future AGI: plataforma Apache 2.0 para rastrear e testar agentes de IA. A telemetria vem ligada e alguns recursos exigem uma chave paga à parte.",
    "twitterDescription": "Análise do Future AGI: plataforma Apache 2.0 para rastrear e testar agentes de IA. A telemetria vem ligada e alguns recursos exigem uma chave paga à parte.",
    "audience": "Desenvolvedores que querem saber o que uma instalação própria do Future AGI envia, do que ela precisa e quais recursos são pagos.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Future AGI",
    "targetKeywords": [
      "análise future agi",
      "future agi auto-hospedado",
      "future agi telemetria",
      "rastreamento llm auto-hospedado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Future AGI é um núcleo de código aberto para acompanhar e testar agentes de IA, no seu próprio host Docker ou na nuvem do fabricante.** **Se for hospedar, decida sobre a telemetria antes de criar a primeira conta.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que um Future AGI auto-hospedado envia ao fabricante?",
        "answer": "Segundo o README, a telemetria de implantação vem ligada: um registro com endereços e domínios de e-mail das contas de proprietário, administrador e equipe e, depois, contagens de uso. Ele afirma que traces, prompts, respostas, conjuntos de dados e chaves de API nunca são enviados.",
        "bullets": [
          "Desligue na instalação com `./bin/install --no-telemetry`.",
          "Em uma instalação ativa, defina `FUTURE_AGI_TELEMETRY_DISABLED=true` no `.env`.",
          "Para não enviar nada, o README manda bloquear `api.futureagi.com`."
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
        "label": "Antes de instalar o Future AGI",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Future AGI?",
        "anchor": "what-is-future-agi"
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
            "text": "O Future AGI registra o que um agente de IA faz, pontua as execuções e repete as falhas em simulações, com um gateway que verifica o tráfego para os modelos."
          },
          {
            "type": "plain-terms",
            "text": "É um diário de bordo e uma bancada de testes para software que chama modelos de linguagem, e roda em uma única máquina."
          }
        ],
        "items": [
          "Versão mais recente v1.68.2, de 25 de dezembro de 2026.",
          "O núcleo é Apache 2.0; o código nas pastas `ee/` tem licença Enterprise separada.",
          "O modo Standalone pede 2 vCPUs e 4 GB de memória para o Docker.",
          "Modelos servidos com Ollama ou vLLM podem ser adicionados ao gateway como provedores."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Future AGI",
        "content": "**Alguns ajustes pedem uma decisão antes de entrar com dados reais.**",
        "items": [
          "Telemetria: o README e o [guia de instalação](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) dizem que vem ligada. Eles divergem sobre a desativação: pelo README, uma instalação desativada ainda envia um registro sem e-mails; pelo guia, os contêineres que leem a configuração não enviam nada.",
          "Segredos: segundo o guia, sem o `bin/install` os arquivos compose recorrem a senhas publicadas no repositório, o ClickHouse não tem nenhuma e as portas 8000 e 8090 escutam em todas as interfaces.",
          "Modelos locais: URLs privadas de provedor são recusadas até você definir `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`; o guia avisa que então quem puder adicionar provedores alcança essas redes.",
          "Modo de implantação: o guia não traz caminho suportado para levar depois os dados do Standalone para a versão distribuída ou Kubernetes.",
          "O que esta página acrescenta: esses pontos juntos, ao lado de outras ferramentas de observabilidade."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Future AGI."
      },
      "overview": {
        "id": "what-is-future-agi",
        "title": "O que é o Future AGI?",
        "content": [
          "**O Future AGI é uma plataforma auto-hospedável para o ciclo de rastrear um agente, avaliar execuções, simular usuários e corrigir falhas.** A desenvolvedora é a Future AGI, Inc.; seus [termos](https://futureagi.com/terms/) seguem a lei de Delaware.",
          "Os SDKs, chamados traceAI, enviam dados OpenTelemetry de aplicações em Python, TypeScript, Java, Go e C#. Um gateway oferece um endpoint compatível com OpenAI para vários provedores."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**A hospedagem própria começa no repositório do GitHub e exige Docker 24 ou superior com Compose 2.24 ou superior.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Auto-hospedagem",
            "Como obter": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            "Opção": "Hardware",
            "Como obter": "Standalone: 2 vCPUs, 4 GB de memória Docker, 10 GB de disco livre"
          },
          {
            "Opção": "Preço na nuvem",
            "Como obter": "Developer $0; Team a partir de $29 e Business a partir de $150 de consumo mínimo por mês"
          },
          {
            "Opção": "Site",
            "Como obter": "[futureagi.com](https://futureagi.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        "note": "A versão 1.68.2 e a última atualização são de 25 de dezembro de 2026. Os preços da nuvem vêm da [página de preços](https://futureagi.com/pricing/) na mesma data. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**O que segue vem dos documentos do projeto e não foi testado.**"
        ],
        "items": [
          "**Rastreamento:** chamadas de modelos, de ferramentas e passos do agente com tokens, custo e latência.",
          "**Avaliações:** o fabricante cita mais de 130 avaliações prontas, além das suas em linguagem comum ou código.",
          "**Simulação:** usuários simulados percorrem cenários de texto ou voz contra o seu agente.",
          "**Gateway e proteções:** roteamento, cache, orçamentos e verificações de dados pessoais ou injeção de prompt.",
          "**Prompts e conjuntos de dados:** modelos versionados e tabelas de teste criadas de arquivos ou traces."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e licença",
        "content": [
          "**Na hospedagem própria, segundo o README, traces e dados ficam no seu Postgres e ClickHouse, mas os modelos avaliadores recebem o que você enviar.** Segundo o README, as avaliações usam sua chave da OpenAI, Anthropic, Bedrock ou Vertex AI, os modelos gerenciados do fabricante ou o seu próprio endpoint.",
          "Nem tudo no repositório é gratuito. Error Feed, Insights, Instant eval, os modelos Turing e Protect e o Epoch exigem chave de licença Enterprise em instalação própria, e o assistente Falcon AI exige um plano Enterprise. A página de preços lista o Enterprise auto-hospedado a partir de $30.000 por ano."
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
        "note": "Licenças e recursos vêm da análise de cada ferramenta neste site; nenhuma foi testada contra o Future AGI."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Future AGI funciona sem conta na nuvem?",
            "a": "Sim. O README descreve uma instalação com Docker e conta de administrador própria em localhost:3000; o SDK passa a apontar para ela."
          },
          {
            "q": "Vem com um modelo de linguagem?",
            "a": "Para rastrear não precisa. Pontuar com modelo exige sua chave, um modelo hospedado pelo fabricante ou seu servidor."
          },
          {
            "q": "Quanto demora a primeira inicialização?",
            "a": "Pelo README, em geral de 10 a 15 minutos e até 20 no hardware mínimo; o guia fala em mais de meia hora em máquinas lentas."
          },
          {
            "q": "Dá para instalar no Windows?",
            "a": "O README traz um instalador em PowerShell que funciona sobre o Docker."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Future AGI serve a equipes que querem rastreamento, avaliações, simulação e gateway em um só conjunto auto-hospedado e sabem operar serviços Docker. Desligue antes a telemetria se os e-mails das contas não podem sair da sua rede, confira o que fica atrás da chave Enterprise e escolha algo menor se logs de requisições bastarem."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/future-agi/future-agi#readme) — recursos, telemetria e licenças, lido em 25 de dezembro de 2026",
          "[README (pt)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.pt-BR.md) — recursos, telemetria e licenças, lido em 25 de dezembro de 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — requisitos, segredos e modelos locais",
          "[Pricing](https://futureagi.com/pricing/) — preços na nuvem e auto-hospedado",
          "[Release v1.68.2](https://github.com/future-agi/future-agi/releases/tag/v1.68.2) — versão e data",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — divisão de licenças e campos de telemetria"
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
    "title": "Future AGI：管理者メールを既定で送信する",
    "seoTitle": "Future AGI：管理者メールを既定で送信する",
    "intro": "Future AGIは、AIエージェントの追跡・採点・テストを行う基盤です。Dockerで自分で運用することも、クラウドで使うこともできます。READMEによると、自前運用では管理者アカウントのメールアドレスを含むテレメトリが初期状態で送信されます。本レビューはリポジトリと公式サイトに基づくもので、PromptQuorumは導入もテストもしていません。",
    "metaDescription": "AIエージェントの追跡と検証を行うApache 2.0基盤のFuture AGIを解説。テレメトリは初期状態で有効、一部機能は有料キーが必要です。",
    "twitterDescription": "AIエージェントの追跡と検証を行うApache 2.0基盤のFuture AGIを解説。テレメトリは初期状態で有効、一部機能は有料キーが必要です。",
    "audience": "自前運用のFuture AGIが何を外部へ送るのか、何が必要か、どの機能が有料かを知りたい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Future AGI レビュー",
    "targetKeywords": [
      "future agi レビュー",
      "future agi セルフホスト",
      "future agi テレメトリ",
      "llm トレース 自前運用"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Future AGIはAIエージェントを観測・検証するオープンソースの中核で、自分のDockerホストか開発元のクラウドで動きます。** **自前で運用するなら、最初のアカウント作成前にテレメトリの扱いを決めてください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "自前運用のFuture AGIは開発元に何を送りますか。",
        "answer": "READMEによると、導入テレメトリは初期状態で有効です。オーナー、管理者、スタッフのメールアドレスとドメインを含む登録を一度送り、その後は利用件数を送ります。トレース、プロンプト、応答、データセット、APIキーは送らないとしています。",
        "bullets": [
          "導入時は `./bin/install --no-telemetry` で無効化できます。",
          "稼働中なら `.env` に `FUTURE_AGI_TELEMETRY_DISABLED=true` を設定します。",
          "何も送らせない場合、READMEは `api.futureagi.com` の遮断を案内しています。"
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
        "label": "Future AGIを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Future AGIとは",
        "anchor": "what-is-future-agi"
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
            "text": "Future AGIはAIエージェントの動作を記録して採点し、失敗をシミュレーションで再現します。モデル通信を検査するゲートウェイも備えます。"
          },
          {
            "type": "plain-terms",
            "text": "言語モデルを呼び出すソフトの記録帳兼テスト台で、1台のマシンに置けます。"
          }
        ],
        "items": [
          "最新版は2026年12月25日付のv1.68.2です。",
          "中核はApache 2.0で、`ee/` フォルダのコードは別のEnterpriseライセンスです。",
          "Standalone構成の要件は2 vCPUとDocker用メモリ4 GBです。",
          "OllamaやvLLMで動かすモデルは、ゲートウェイの接続先として追加できます。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Future AGIを導入する前に",
        "content": "**本番データを入れる前に、次の設定を確認してください。**",
        "items": [
          "テレメトリ：READMEと[導入ガイド](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md)はいずれも初期状態で有効と説明しています。無効化後の扱いは食い違い、READMEはメールを含まない登録が一度送られるとし、ガイドは設定を読むコンテナは何も送らないとしています。",
          "秘密情報：ガイドによると、`bin/install` を使わない場合はリポジトリで公開されている既定パスワードが使われ、ClickHouseにはパスワードがなく、8000番と8090番ポートは全インターフェースで待ち受けます。",
          "ローカルモデル：プライベートURLの接続先は `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true` を設定するまで拒否されます。設定すると接続先を追加できる人がそのネットワークに到達できる、とガイドは注意しています。",
          "構成：Standaloneのデータを後から分散構成やKubernetesへ移す公式な方法は、ガイドに示されていません。",
          "本ページの役割：これらの点を、他の観測ツールと並べて1か所にまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはFuture AGIを導入もテストもしていません。"
      },
      "overview": {
        "id": "what-is-future-agi",
        "title": "Future AGIとは",
        "content": [
          "**Future AGIは、エージェントの追跡、実行の評価、模擬ユーザー、失敗の修正を一巡させる、自前運用できる基盤です。** 開発元はFuture AGI, Inc.で、[利用規約](https://futureagi.com/terms/)の準拠法はデラウェア州法です。",
          "traceAIというSDKが、Python、TypeScript、Java、Go、C#のアプリからOpenTelemetryデータを送ります。ゲートウェイはOpenAI互換の窓口で複数の事業者に接続します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**自前運用はGitHubリポジトリから始め、Docker 24以降とCompose 2.24以降が必要です。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "セルフホスト",
            "入手方法": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            "項目": "ハードウェア",
            "入手方法": "Standalone：2 vCPU、Dockerメモリ4 GB、空き容量10 GB"
          },
          {
            "項目": "クラウド料金",
            "入手方法": "Developerは$0、Teamは月$29から、Businessは月$150からの利用下限"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[futureagi.com](https://futureagi.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        "note": "バージョン1.68.2と最終更新はいずれも2026年12月25日です。クラウド料金は同日の[料金ページ](https://futureagi.com/pricing/)によります。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**以下はプロジェクトの資料に基づく内容で、テストはしていません。**"
        ],
        "items": [
          "**トレース：**モデル呼び出し、ツール呼び出し、エージェントの手順をトークン、費用、遅延とともに記録します。",
          "**評価：**開発元は130以上の組み込み評価を挙げ、自然文やコードで独自の評価も作れます。",
          "**シミュレーション：**模擬ユーザーがテキストや音声のシナリオでエージェントを試します。",
          "**ゲートウェイとガードレール：**経路制御、キャッシュ、予算管理、個人情報やプロンプトインジェクションの検査です。",
          "**プロンプトとデータセット：**版管理できるテンプレートと、ファイルやトレースから作るテスト表です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとライセンス",
        "content": [
          "**READMEによると、自前運用ではトレースとデータは手元のPostgresとClickHouseに残りますが、評価用モデルには送った内容が渡ります。** READMEによると、評価にはOpenAI、Anthropic、Bedrock、Vertex AIの自分のキー、開発元の管理モデル、自分のエンドポイントを使えます。",
          "リポジトリのすべてが無料ではありません。自前運用でError Feed、Insights、Instant eval、TuringとProtectのモデル、Epochを使うにはEnterpriseライセンスキーが必要で、Falcon AIにはEnterpriseプランが必要です。料金ページは自前運用のEnterpriseを年$30,000からとしています。"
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
        "note": "ライセンスと機能は当サイトの各レビューに基づきます。Future AGIとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "クラウドアカウントなしで使えますか。",
            "a": "使えます。READMEはlocalhost:3000に独自の管理者アカウントを持つDocker導入を説明しており、SDKの接続先を自分の環境にします。"
          },
          {
            "q": "言語モデルは付属しますか。",
            "a": "トレースには不要です。モデルによる採点には自分のキー、開発元のホスト型モデル、または自分のサーバーが必要です。"
          },
          {
            "q": "初回起動はどのくらいかかりますか。",
            "a": "READMEは通常10～15分、最小構成で最大20分としています。導入ガイドは低速な環境では30分を超える場合があるとしています。"
          },
          {
            "q": "Windowsにも導入できますか。",
            "a": "READMEにDocker上で動くPowerShell用インストーラーがあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "トレース、評価、シミュレーション、ゲートウェイを一式で自前運用し、Dockerサービスを管理できるチームに向きます。アカウントのメールを社外に出せない場合は先にテレメトリを無効にし、Enterpriseキーが必要な機能を確認してください。リクエスト記録だけでよければ、より小さなツールを選ぶ方法があります。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/future-agi/future-agi#readme) — 機能、テレメトリ、ライセンス（2026年12月25日確認）",
          "[README (ja)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.ja.md) — 機能、テレメトリ、ライセンス（2026年12月25日確認）",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — 要件、秘密情報、ローカルモデル",
          "[Pricing](https://futureagi.com/pricing/) — クラウドと自前運用の料金",
          "[Release v1.68.2](https://github.com/future-agi/future-agi/releases/tag/v1.68.2) — バージョンと日付",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — ライセンスの区分とテレメトリ項目"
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
    "title": "Future AGI：自托管默认发送管理员的邮箱",
    "seoTitle": "Future AGI：自托管默认发送管理员的邮箱",
    "intro": "Future AGI 是一个追踪、评分和测试 AI 智能体的平台，可以用 Docker 自行部署，也可以使用云服务。其 README 写明，自托管安装默认发送遥测数据，其中包括管理员账户的邮箱地址。本文依据代码仓库和官网整理，PromptQuorum 未安装或测试该软件。",
    "metaDescription": "Future AGI 是用于追踪和测试 AI 智能体的 Apache 2.0 平台。自托管默认开启遥测，部分功能需要付费企业密钥，安装前请先确认。",
    "twitterDescription": "Future AGI 是用于追踪和测试 AI 智能体的 Apache 2.0 平台。自托管默认开启遥测，部分功能需要付费企业密钥，安装前请先确认。",
    "audience": "想了解自托管的 Future AGI 会向外发送什么、需要什么环境以及哪些功能收费的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Future AGI 评测",
    "targetKeywords": [
      "future agi 评测",
      "future agi 自托管",
      "future agi 遥测",
      "llm 追踪 私有部署"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Future AGI 是用于观察和测试 AI 智能体的开源核心,可运行在自己的 Docker 主机或厂商云端。** **自行部署时,请在创建第一个账户之前决定是否关闭遥测。**",
    "quickAnswerTop": {
      "zh": {
        "question": "自托管的 Future AGI 会向厂商发送什么?",
        "answer": "README 称部署遥测默认开启:先发送一次注册信息,包含所有者、管理员和员工账户的邮箱地址及域名,之后定期发送使用计数。README 称追踪记录、提示词、回复、数据集和 API 密钥从不发送。",
        "bullets": [
          "安装时可用 `./bin/install --no-telemetry` 关闭。",
          "已运行的实例可在 `.env` 中设置 `FUTURE_AGI_TELEMETRY_DISABLED=true`。",
          "若要完全不发送,README 建议屏蔽 `api.futureagi.com`。"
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
        "label": "安装 Future AGI 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Future AGI 是什么?",
        "anchor": "what-is-future-agi"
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
            "text": "Future AGI 记录 AI 智能体的行为、给每次运行打分,并用模拟重现失败场景,还带有检查模型流量的网关。"
          },
          {
            "type": "plain-terms",
            "text": "它是给调用大语言模型的软件用的记录本和测试台,一台机器即可部署。"
          }
        ],
        "items": [
          "最新版本 v1.68.2,发布于 2026年12月25日。",
          "核心采用 Apache 2.0;`ee/` 目录中的代码另受企业许可证约束。",
          "Standalone 模式要求 2 个 vCPU 和 4 GB Docker 内存。",
          "用 Ollama 或 vLLM 自行运行的模型可作为提供商添加到网关。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Future AGI 之前",
        "content": "**放入真实数据前,有几项设置需要先做决定。**",
        "items": [
          "遥测:README 和[安装指南](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md)都说明默认开启。两者对关闭后的描述不一致:README 称关闭后仍会发送一次不含邮箱的注册,指南称读取该设置的容器不发送任何内容。",
          "密钥:指南称,若不使用 `bin/install`,compose 文件会退回到仓库中公开的默认密码,ClickHouse 没有密码,8000 和 8090 端口监听所有网络接口。",
          "本地模型:私有网络的提供商地址默认被拒绝,需设置 `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`;指南提醒,之后能添加提供商的人即可访问这些网络。",
          "部署模式:指南没有给出把 Standalone 数据迁移到分布式或 Kubernetes 版本的受支持方法。",
          "本页的作用:把这些要点与其他可观测性工具放在一起说明。"
        ],
        "note": "查阅于 2026年12月25日;PromptQuorum 未安装或测试 Future AGI。"
      },
      "overview": {
        "id": "what-is-future-agi",
        "title": "Future AGI 是什么?",
        "content": [
          "**Future AGI 是可自托管的平台,覆盖追踪智能体、评估运行结果、模拟用户和修复故障的完整循环。** 开发方为 Future AGI, Inc.,其[服务条款](https://futureagi.com/terms/)适用美国特拉华州法律。",
          "名为 traceAI 的 SDK 可从 Python、TypeScript、Java、Go 和 C# 应用发送 OpenTelemetry 数据。网关提供兼容 OpenAI 的统一接口,对接多家模型提供商。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**自托管从 GitHub 仓库开始,需要 Docker 24 以上和 Compose 2.24 以上。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "自行部署",
            "获取方式": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            "项目": "硬件",
            "获取方式": "Standalone:2 vCPU、4 GB Docker 内存、10 GB 可用磁盘"
          },
          {
            "项目": "云服务价格",
            "获取方式": "Developer $0;Team 每月最低消费 $29 起,Business 每月最低消费 $150 起"
          },
          {
            "项目": "官网",
            "获取方式": "[futureagi.com](https://futureagi.com)"
          },
          {
            "项目": "源代码",
            "获取方式": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        "note": "版本 1.68.2 和最近一次更新的日期均为 2026年12月25日。云服务价格取自当日的[定价页面](https://futureagi.com/pricing/)。"
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的功能",
        "content": [
          "**以下内容来自项目自身文档,未经测试。**"
        ],
        "items": [
          "**追踪:**记录模型调用、工具调用和智能体步骤,包括 token 数、费用和延迟。",
          "**评估:**厂商称内置 130 多项评估,也可用自然语言或代码自定义。",
          "**模拟:**由模拟用户用文字或语音场景测试你的智能体。",
          "**网关与护栏:**路由、缓存、预算,以及对个人信息和提示词注入的检查。",
          "**提示词与数据集:**带版本管理的模板,以及从文件或追踪记录生成的测试表。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与许可证",
        "content": [
          "**据 README,自托管时追踪记录和数据集保存在自己的 Postgres 和 ClickHouse 中,但评判模型会收到你发给它的内容。** README 称评估可使用你自己的 OpenAI、Anthropic、Bedrock 或 Vertex AI 密钥、厂商托管模型,或自己的接口。",
          "仓库中的内容并非全部免费。自托管时使用 Error Feed、Insights、Instant eval、Turing 与 Protect 模型以及 Epoch 需要企业许可证密钥,Falcon AI 助手需要企业套餐。定价页面列出的自托管企业版起价为每年 $30,000。"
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
        "note": "许可证和功能信息来自本站各工具的介绍文章,均未与 Future AGI 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "不注册云账户能用吗?",
            "a": "可以。README 介绍了用 Docker 安装、在 localhost:3000 使用独立管理员账户的方式,再把 SDK 指向自己的实例。"
          },
          {
            "q": "是否自带大语言模型?",
            "a": "追踪功能不需要模型。用模型打分则需要自己的密钥、厂商托管模型或自建服务器。"
          },
          {
            "q": "首次启动要多久?",
            "a": "README 称通常 10 到 15 分钟,最低配置最长 20 分钟;安装指南称较慢的主机可能超过半小时。"
          },
          {
            "q": "能在 Windows 上安装吗?",
            "a": "README 提供基于 Docker 运行的 PowerShell 安装脚本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Future AGI 适合希望把追踪、评估、模拟和网关整合在一套自托管系统中、并能维护 Docker 服务的团队。如果账户邮箱不能离开内网,请先关闭遥测,再确认哪些功能需要企业密钥;若只需请求日志,可以选更轻量的工具。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[README](https://github.com/future-agi/future-agi#readme) — 功能、遥测与许可证,查阅于 2026年12月25日",
          "[README (zh)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.zh-CN.md) — 功能、遥测与许可证,查阅于 2026年12月25日",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — 环境要求、密钥与本地模型",
          "[Pricing](https://futureagi.com/pricing/) — 云服务与自托管价格",
          "[Release v1.68.2](https://github.com/future-agi/future-agi/releases/tag/v1.68.2) — 版本与日期",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — 许可证划分与遥测字段"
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
    "title": "Future AGI: بريد المشرفين يُرسل افتراضياً من نسختك",
    "seoTitle": "Future AGI: بريد المشرفين يُرسل افتراضياً من نسختك",
    "intro": "Future AGI منصة لتتبع وكلاء الذكاء الاصطناعي وتقييمهم واختبارهم، ويمكنك تشغيلها بنفسك عبر Docker أو استخدامها سحابياً. يذكر ملف README أن التثبيتات ذاتية الاستضافة ترسل قياساً عن بُعد بشكل افتراضي، ومنه عناوين بريد حسابات المشرفين. تستند هذه المراجعة إلى المستودع والموقع؛ ولم يثبّت PromptQuorum البرنامج ولم يختبره.",
    "metaDescription": "مراجعة Future AGI: منصة بترخيص Apache 2.0 لتتبع وكلاء الذكاء الاصطناعي واختبارهم، مع قياس عن بُعد مفعّل افتراضياً وميزات تحتاج مفتاحاً مدفوعاً.",
    "twitterDescription": "مراجعة Future AGI: منصة بترخيص Apache 2.0 لتتبع وكلاء الذكاء الاصطناعي واختبارهم، مع قياس عن بُعد مفعّل افتراضياً وميزات تحتاج مفتاحاً مدفوعاً.",
    "audience": "المطورون الذين يريدون معرفة ما ترسله نسخة Future AGI ذاتية الاستضافة، وما تحتاجه، وأي الميزات مدفوعة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Future AGI",
    "targetKeywords": [
      "مراجعة future agi",
      "future agi استضافة ذاتية",
      "future agi القياس عن بعد",
      "تتبع llm ذاتي الاستضافة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Future AGI نواة مفتوحة المصدر لمراقبة وكلاء الذكاء الاصطناعي واختبارهم، على مضيف Docker لديك أو في سحابة الشركة.** **إذا استضفتها بنفسك فاحسم أمر القياس عن بُعد قبل إنشاء أول حساب.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا ترسل نسخة Future AGI ذاتية الاستضافة إلى الشركة؟",
        "answer": "بحسب README، القياس عن بُعد مفعّل افتراضياً: تسجيل واحد يتضمن عناوين البريد ونطاقاتها لحسابات المالك والمشرفين والموظفين، ثم أعداد الاستخدام. ويقول إن التتبعات والأوامر والردود ومجموعات البيانات ومفاتيح API لا تُرسل أبداً.",
        "bullets": [
          "أوقفه عند التثبيت بالأمر `./bin/install --no-telemetry`.",
          "في نسخة قيد التشغيل، اضبط `FUTURE_AGI_TELEMETRY_DISABLED=true` في `.env`.",
          "لمنع إرسال أي شيء، يوصي README بحجب `api.futureagi.com`."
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
        "label": "قبل تثبيت Future AGI",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Future AGI؟",
        "anchor": "what-is-future-agi"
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
            "text": "تسجل Future AGI ما يفعله وكيل الذكاء الاصطناعي وتقيّم التشغيلات وتعيد إنتاج الإخفاقات بالمحاكاة، مع بوابة تفحص حركة النماذج."
          },
          {
            "type": "plain-terms",
            "text": "إنها سجل ومنصة اختبار للبرامج التي تستدعي النماذج اللغوية، ويمكن تشغيلها على جهاز واحد."
          }
        ],
        "items": [
          "أحدث إصدار v1.68.2 بتاريخ 25 ديسمبر 2026.",
          "النواة بترخيص Apache 2.0، أما شيفرة مجلدات `ee/` فلها ترخيص مؤسسات منفصل.",
          "يتطلب وضع Standalone معالجين افتراضيين و4 GB من ذاكرة Docker.",
          "يمكن إضافة النماذج التي تشغّلها عبر Ollama أو vLLM إلى البوابة كمزوّدين."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Future AGI",
        "content": "**هناك إعدادات ينبغي حسمها قبل إدخال بيانات حقيقية.**",
        "items": [
          "القياس عن بُعد: يصفه README و[دليل التثبيت](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) بأنه مفعّل افتراضياً، لكنهما يختلفان بشأن إيقافه: يقول README إن تسجيلاً واحداً بلا عناوين بريد يُرسل رغم ذلك، ويقول الدليل إن الحاويات التي تقرأ الإعداد لا ترسل شيئاً.",
          "الأسرار: بحسب الدليل، من دون `bin/install` تعود ملفات compose إلى كلمات مرور منشورة في المستودع، ولا كلمة مرور لـ ClickHouse، ويستمع المنفذان 8000 و8090 على كل الواجهات.",
          "النماذج المحلية: تُرفض عناوين المزوّدين الخاصة حتى تضبط `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`، ويحذّر الدليل من أن من يستطيع إضافة مزوّد يصل حينها إلى تلك الشبكات.",
          "وضع النشر: لا يذكر الدليل طريقة مدعومة لنقل بيانات Standalone لاحقاً إلى النسخة الموزعة أو Kubernetes.",
          "ما تضيفه هذه الصفحة: جمع هذه النقاط في مكان واحد إلى جانب أدوات مراقبة أخرى."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum منصة Future AGI ولم يختبرها."
      },
      "overview": {
        "id": "what-is-future-agi",
        "title": "ما هو Future AGI؟",
        "content": [
          "**Future AGI منصة قابلة للاستضافة الذاتية تغطي دورة تتبع الوكيل وتقييم تشغيلاته ومحاكاة المستخدمين وإصلاح الإخفاقات.** تطورها شركة Future AGI, Inc.، وتخضع [شروطها](https://futureagi.com/terms/) لقانون ولاية ديلاوير.",
          "ترسل حزم التطوير traceAI بيانات OpenTelemetry من تطبيقات Python وTypeScript وJava وGo وC#. وتوفر البوابة نقطة وصول واحدة متوافقة مع OpenAI لعدة مزوّدين."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**تبدأ الاستضافة الذاتية من مستودع GitHub وتتطلب Docker 24 أو أحدث مع Compose 2.24 أو أحدث.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الاستضافة الذاتية",
            "كيفية الحصول عليه": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            "الخيار": "العتاد",
            "كيفية الحصول عليه": "Standalone: معالجان افتراضيان و4 GB ذاكرة Docker و10 GB مساحة حرة"
          },
          {
            "الخيار": "سعر السحابة",
            "كيفية الحصول عليه": "Developer $0، وTeam بحد أدنى للاستهلاك من $29 وBusiness من $150 شهرياً"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[futureagi.com](https://futureagi.com)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        "note": "الإصدار 1.68.2 وآخر تحديث مؤرخان في 25 ديسمبر 2026. أسعار السحابة من [صفحة الأسعار](https://futureagi.com/pricing/) بالتاريخ نفسه."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**ما يلي مأخوذ من وثائق المشروع ولم يُختبر.**"
        ],
        "items": [
          "**التتبع:** استدعاءات النماذج والأدوات وخطوات الوكيل مع الرموز والتكلفة وزمن الاستجابة.",
          "**التقييم:** تذكر الشركة أكثر من 130 تقييماً مدمجاً، إضافة إلى تقييماتك بلغة عادية أو برمجياً.",
          "**المحاكاة:** مستخدمون محاكَون ينفذون سيناريوهات نصية أو صوتية مع وكيلك.",
          "**البوابة وحواجز الحماية:** توجيه وتخزين مؤقت وميزانيات وفحص للبيانات الشخصية وحقن الأوامر.",
          "**الأوامر ومجموعات البيانات:** قوالب بإصدارات وجداول اختبار من الملفات أو التتبعات."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والترخيص",
        "content": [
          "**بحسب README، عند الاستضافة الذاتية تبقى التتبعات والبيانات في Postgres وClickHouse لديك، لكن نماذج التقييم تتلقى ما ترسله إليها.** بحسب README تعمل التقييمات بمفتاحك لدى OpenAI أو Anthropic أو Bedrock أو Vertex AI، أو بنماذج الشركة المُدارة، أو بنقطة وصولك.",
          "ليس كل ما في المستودع مجانياً. تتطلب Error Feed وInsights وInstant eval ونماذج Turing وProtect وEpoch مفتاح ترخيص مؤسسات في التثبيت الذاتي، ويتطلب المساعد Falcon AI خطة مؤسسات. وتعرض صفحة الأسعار نسخة المؤسسات ذاتية الاستضافة ابتداءً من $30,000 سنوياً."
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
        "note": "التراخيص والميزات مأخوذة من مراجعة كل أداة على هذا الموقع، ولم تُختبر أي منها مقارنةً بـ Future AGI."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل تعمل Future AGI بلا حساب سحابي؟",
            "a": "نعم. يصف README تثبيتاً عبر Docker بحساب مشرف خاص على localhost:3000، ثم توجّه حزمة التطوير إلى نسختك."
          },
          {
            "q": "هل تتضمن نموذجاً لغوياً؟",
            "a": "التتبع لا يحتاج إلى نموذج. أما التقييم بنموذج فيتطلب مفتاحك أو نموذجاً تستضيفه الشركة أو خادمك."
          },
          {
            "q": "كم يستغرق التشغيل الأول؟",
            "a": "بحسب README من 10 إلى 15 دقيقة عادة وحتى 20 على الحد الأدنى من العتاد، ويذكر الدليل أن الأجهزة البطيئة قد تتجاوز نصف ساعة."
          },
          {
            "q": "هل يمكن تثبيتها على Windows؟",
            "a": "يوفر README مثبّت PowerShell يعمل عبر Docker."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب Future AGI الفرق التي تريد التتبع والتقييم والمحاكاة والبوابة في منظومة واحدة ذاتية الاستضافة وتستطيع تشغيل خدمات Docker. أوقف القياس عن بُعد أولاً إذا كان بريد الحسابات يجب ألا يغادر شبكتك، وتحقق مما يقع خلف مفتاح المؤسسات، واختر أداة أصغر إن كانت سجلات الطلبات تكفيك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/future-agi/future-agi#readme) — الميزات والقياس عن بُعد والتراخيص، قُرئ في 25 ديسمبر 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — المتطلبات والأسرار والنماذج المحلية",
          "[Pricing](https://futureagi.com/pricing/) — أسعار السحابة والاستضافة الذاتية",
          "[Release v1.68.2](https://github.com/future-agi/future-agi/releases/tag/v1.68.2) — الإصدار والتاريخ",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — تقسيم التراخيص وحقول القياس عن بُعد"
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
    "title": "Future AGI: 관리자 이메일이 기본 설정으로 전송",
    "seoTitle": "Future AGI: 관리자 이메일이 기본 설정으로 전송",
    "intro": "Future AGI는 AI 에이전트를 추적하고 채점하고 시험하는 플랫폼으로, Docker로 직접 운영하거나 클라우드로 사용할 수 있습니다. README에 따르면 자체 호스팅 설치는 관리자 계정의 이메일 주소를 포함한 원격 측정 데이터를 기본으로 전송합니다. 이 리뷰는 저장소와 웹사이트를 근거로 하며, PromptQuorum은 소프트웨어를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "AI 에이전트를 추적하고 시험하는 Apache 2.0 플랫폼 Future AGI를 정리했습니다. 원격 측정은 기본으로 켜져 있고 일부 기능은 유료 키가 필요합니다.",
    "twitterDescription": "AI 에이전트를 추적하고 시험하는 Apache 2.0 플랫폼 Future AGI를 정리했습니다. 원격 측정은 기본으로 켜져 있고 일부 기능은 유료 키가 필요합니다.",
    "audience": "자체 호스팅한 Future AGI가 무엇을 외부로 보내는지, 무엇이 필요한지, 어떤 기능이 유료인지 알고 싶은 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Future AGI 리뷰",
    "targetKeywords": [
      "future agi 리뷰",
      "future agi 셀프호스팅",
      "future agi 텔레메트리",
      "llm 트레이싱 자체 구축"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Future AGI는 AI 에이전트를 관찰하고 시험하는 오픈소스 코어로, 자신의 Docker 호스트나 개발사 클라우드에서 실행합니다.** **직접 운영한다면 첫 계정을 만들기 전에 원격 측정 설정부터 결정해야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "자체 호스팅한 Future AGI는 개발사에 무엇을 보냅니까?",
        "answer": "README에 따르면 배포 원격 측정은 기본으로 켜져 있습니다. 소유자, 관리자, 직원 계정의 이메일 주소와 도메인이 담긴 등록 정보를 한 번 보내고 이후 사용량 수치를 보냅니다. 트레이스, 프롬프트, 응답, 데이터세트, API 키는 보내지 않는다고 설명합니다.",
        "bullets": [
          "설치할 때 `./bin/install --no-telemetry`로 끌 수 있습니다.",
          "운영 중이라면 `.env`에 `FUTURE_AGI_TELEMETRY_DISABLED=true`를 설정합니다.",
          "아무것도 보내지 않으려면 README는 `api.futureagi.com` 차단을 안내합니다."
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
        "label": "Future AGI 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Future AGI란?",
        "anchor": "what-is-future-agi"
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
            "text": "Future AGI는 AI 에이전트의 동작을 기록해 채점하고 실패 사례를 시뮬레이션으로 재현하며, 모델 트래픽을 검사하는 게이트웨이를 갖추고 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "언어 모델을 호출하는 소프트웨어를 위한 기록장이자 시험대이며, 컴퓨터 한 대에 설치할 수 있습니다."
          }
        ],
        "items": [
          "최신 버전은 2026년 12월 25일자 v1.68.2입니다.",
          "코어는 Apache 2.0이며 `ee/` 폴더의 코드는 별도 Enterprise 라이선스입니다.",
          "Standalone 구성은 vCPU 2개와 Docker 메모리 4 GB를 요구합니다.",
          "Ollama나 vLLM으로 직접 실행하는 모델을 게이트웨이 공급자로 추가할 수 있습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Future AGI 설치 전에 확인할 점",
        "content": "**실제 데이터를 넣기 전에 다음 설정을 먼저 확인하세요.**",
        "items": [
          "원격 측정: README와 [설치 안내서](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) 모두 기본으로 켜져 있다고 설명합니다. 끈 뒤의 동작 설명은 서로 다릅니다. README는 이메일 없는 등록이 한 번 전송된다고 하고, 안내서는 설정을 읽는 컨테이너는 아무것도 보내지 않는다고 합니다.",
          "비밀 값: 안내서에 따르면 `bin/install` 없이 실행하면 저장소에 공개된 기본 비밀번호가 쓰이고, ClickHouse는 비밀번호가 없으며, 8000번과 8090번 포트는 모든 인터페이스에서 대기합니다.",
          "로컬 모델: 사설 공급자 URL은 `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`를 설정하기 전까지 거부됩니다. 설정하면 공급자를 추가할 수 있는 사람이 해당 네트워크에 접근할 수 있다고 안내서는 경고합니다.",
          "배포 방식: Standalone 데이터를 나중에 분산형이나 Kubernetes 구성으로 옮기는 지원 방법은 안내서에 없습니다.",
          "이 페이지의 역할: 이런 사항을 다른 관측 도구와 함께 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Future AGI를 설치하거나 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-future-agi",
        "title": "Future AGI란?",
        "content": [
          "**Future AGI는 에이전트 추적, 실행 평가, 가상 사용자 시뮬레이션, 실패 수정의 순환을 다루는 자체 호스팅 가능한 플랫폼입니다.** 개발사는 Future AGI, Inc.이며 [약관](https://futureagi.com/terms/)의 준거법은 델라웨어주 법입니다.",
          "traceAI라는 SDK가 Python, TypeScript, Java, Go, C# 애플리케이션에서 OpenTelemetry 데이터를 보냅니다. 게이트웨이는 OpenAI 호환 단일 엔드포인트로 여러 모델 공급자를 연결합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 및 이용",
        "content": [
          "**자체 호스팅은 GitHub 저장소에서 시작하며 Docker 24 이상과 Compose 2.24 이상이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "이용 방법"
        ],
        "rows": [
          {
            "항목": "자체 호스팅",
            "이용 방법": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            "항목": "하드웨어",
            "이용 방법": "Standalone: vCPU 2개, Docker 메모리 4 GB, 여유 디스크 10 GB"
          },
          {
            "항목": "클라우드 요금",
            "이용 방법": "Developer $0, Team은 월 최소 사용액 $29부터, Business는 $150부터"
          },
          {
            "항목": "웹사이트",
            "이용 방법": "[futureagi.com](https://futureagi.com)"
          },
          {
            "항목": "소스 코드",
            "이용 방법": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            "항목": "개인정보 처리방침",
            "이용 방법": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        "note": "버전 1.68.2와 최근 업데이트 날짜는 모두 2026년 12월 25일입니다. 클라우드 요금은 같은 날 [가격 페이지](https://futureagi.com/pricing/) 기준입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에서 확인되는 기능",
        "content": [
          "**아래 내용은 프로젝트 자체 문서에서 가져왔으며 시험하지 않았습니다.**"
        ],
        "items": [
          "**트레이싱:** 모델 호출, 도구 호출, 에이전트 단계를 토큰, 비용, 지연 시간과 함께 기록합니다.",
          "**평가:** 개발사는 내장 평가 130개 이상을 내세우며, 일상 언어나 코드로 직접 만들 수도 있습니다.",
          "**시뮬레이션:** 가상 사용자가 텍스트나 음성 시나리오로 에이전트를 시험합니다.",
          "**게이트웨이와 가드레일:** 라우팅, 캐싱, 예산 관리, 개인정보와 프롬프트 인젝션 검사를 제공합니다.",
          "**프롬프트와 데이터세트:** 버전 관리되는 템플릿과 파일이나 트레이스로 만든 시험 표를 제공합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 라이선스",
        "content": [
          "**README에 따르면 자체 호스팅에서는 트레이스와 데이터세트가 자신의 Postgres와 ClickHouse에 남지만, 평가 모델은 보낸 내용을 전달받습니다.** README에 따르면 평가는 자신의 OpenAI, Anthropic, Bedrock, Vertex AI 키나 개발사의 관리형 모델, 자신의 엔드포인트로 실행합니다.",
          "저장소의 모든 기능이 무료는 아닙니다. 자체 호스팅에서 Error Feed, Insights, Instant eval, Turing·Protect 모델, Epoch를 쓰려면 Enterprise 라이선스 키가, Falcon AI 도우미에는 Enterprise 요금제가 필요합니다. 가격 페이지는 자체 호스팅 Enterprise를 연 $30,000부터로 안내합니다."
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
        "note": "라이선스와 기능은 이 사이트의 각 리뷰를 근거로 하며, Future AGI와 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "클라우드 계정 없이 쓸 수 있습니까?",
            "a": "가능합니다. README는 localhost:3000에 자체 관리자 계정을 두는 Docker 설치를 설명하며, SDK가 자신의 설치를 가리키게 하면 됩니다."
          },
          {
            "q": "언어 모델이 포함되어 있습니까?",
            "a": "트레이싱에는 필요 없습니다. 모델로 채점하려면 자신의 키, 개발사의 호스팅 모델, 또는 자체 서버가 필요합니다."
          },
          {
            "q": "첫 실행은 얼마나 걸립니까?",
            "a": "README는 보통 10~15분, 최소 사양에서는 최대 20분이라고 합니다. 설치 안내서는 느린 컴퓨터에서 30분을 넘길 수 있다고 합니다."
          },
          {
            "q": "Windows에도 설치할 수 있습니까?",
            "a": "README에 Docker를 이용하는 PowerShell 설치 스크립트가 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Future AGI는 트레이싱, 평가, 시뮬레이션, 게이트웨이를 하나의 자체 호스팅 구성으로 원하고 Docker 서비스를 운영할 수 있는 팀에 맞습니다. 계정 이메일이 내부망을 벗어나면 안 된다면 원격 측정을 먼저 끄고, Enterprise 키가 필요한 기능을 확인하세요. 요청 로그만 필요하다면 더 작은 도구가 낫습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/future-agi/future-agi#readme) — 기능, 원격 측정, 라이선스(2026년 12월 25일 확인)",
          "[README (ko)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.ko.md) — 기능, 원격 측정, 라이선스(2026년 12월 25일 확인)",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — 요구 사항, 비밀 값, 로컬 모델",
          "[Pricing](https://futureagi.com/pricing/) — 클라우드 및 자체 호스팅 가격",
          "[Release v1.68.2](https://github.com/future-agi/future-agi/releases/tag/v1.68.2) — 버전과 날짜",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — 라이선스 구분과 원격 측정 항목"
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
