// Future AGI Review
// Slug: future-agi-review
// Sources (read 2026-12-25, no hands-on testing): README, INSTALLATION.md, LICENSE-EE, NOTICE, .env.example, releases and commits of future-agi/future-agi;
// futureagi.com (home, pricing, privacy, terms). Self-host telemetry wording differs between README/.env.example and INSTALLATION.md; both are attributed.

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
    theme: "Local AI Agents & Tool Use",
    title: "Future AGI Review: Test Agents With Simulated Users",
    seoTitle: "Future AGI Review: Test AI Agents With Simulated Users",
    intro: "Future AGI is a platform for tracing, scoring and testing AI agents that you can run yourself with Docker or use as a hosted cloud.",
    metaDescription: "Future AGI plays simulated users, by text or voice, against your AI agent and grades every call. Apache 2.0 core, Docker self-hosting and setup.",
    twitterDescription: "Future AGI plays simulated users, by text or voice, against your AI agent and grades every call. Apache 2.0 core, Docker self-hosting and setup.",
    audience: "Developers who want to know what a self-hosted Future AGI install sends out, what it needs and which features cost money.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Future AGI review",
    targetKeywords: [
      "future agi review",
      "future agi self-host",
      "future agi telemetry",
      "llm tracing self-hosted"
    ],
    originalSource: "https://futureagi.com/",
    nugget: {
      angle: "simulated users against your agent",
      fact: "The README says simulated users play scenarios against your agent in text or voice, each with a persona, and every call is graded goal by goal.",
      sourceUrl: "https://github.com/future-agi/future-agi#simulate-and-test",
      readDate: "2027-01-01"
    },
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Per its README, Future AGI plays simulated users, in text or voice and each with a persona, against your AI agent and grades every call goal by goal.** The open-source core also traces runs and adds more than 130 built-in evals and a gateway, and you can host it with Docker. Self-hosted installs send telemetry by default, including the email addresses of administrator accounts, so decide about it before creating the first account.",
    quickAnswerTop: {
      en: {
        question: "Can Future AGI test my agent before real users do?",
        answer: "Yes. Per the README, simulated users play text or voice scenarios against your agent, and every call is graded.",
        bullets: [
          "Apache 2.0 core; `ee/` code has a separate licence.",
          "Telemetry is on by default; install with `--no-telemetry` to opt out.",
          "Standalone setup: 2 vCPUs, 4 GB Docker memory."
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
        label: "Before You Install Future AGI",
        anchor: "before-you-install"
      },
      {
        label: "What Is Future AGI?",
        anchor: "what-is-future-agi"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Future AGI",
        anchor: "setup"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "Data Flow and Licence",
        anchor: "privacy"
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
            text: "Future AGI records what an AI agent does, scores the runs and replays failures as simulations, with a gateway that checks model traffic."
          },
          {
            type: "plain-terms",
            text: "It is a logbook and test bench for software that calls language models, which a developer can host on a single machine."
          }
        ],
        items: [
          "Latest release v1.68.3, dated 28 December 2026.",
          "The core is Apache 2.0; code in `ee/` folders is under a separate Enterprise licence.",
          "The Standalone setup asks for 2 vCPUs and 4 GB of Docker memory.",
          "Models you host with Ollama or vLLM can be added to the gateway as providers."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested. This review rests on the repository and website, read on 1 January 2027 (cloud prices on 25 December 2026)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Future AGI",
        content: "**Several settings deserve a decision before real data goes in.**",
        items: [
          "Telemetry: the README and the [installation guide](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) describe it as on by default. They differ on the opt-out: the README says an opted-out install still sends one registration without email addresses, the guide says containers that read the setting send nothing. To opt out, install with `./bin/install --no-telemetry`, or set `FUTURE_AGI_TELEMETRY_DISABLED=true` in `.env` on a running install.",
          "Secrets: per the guide, without `bin/install` the compose files fall back to passwords published in the repository, ClickHouse has none, and ports 8000 and 8090 listen on all interfaces.",
          "Local models: private provider URLs are refused until you set `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`, and the guide warns that this opens those networks to anyone who can add a provider.",
          "Deployment mode: the guide lists no supported way to move Standalone data to the Distributed or Kubernetes setup later."
        ]
      },
      overview: {
        id: "what-is-future-agi",
        title: "What Is Future AGI?",
        content: [
          "**Future AGI is a self-hostable platform for the loop of tracing an agent, evaluating its runs, simulating users and fixing failures.** The maker is Future AGI, Inc.; its [terms](https://futureagi.com/terms/) are governed by Delaware law.",
          "Its SDKs, called traceAI, send OpenTelemetry data from Python, TypeScript, Java, Go and C# applications. A gateway offers one OpenAI-compatible endpoint for several model providers."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Self-hosting starts from the GitHub repository and needs Docker 24 or newer with Compose 2.24 or newer.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Self-host",
            "How to get it": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            Option: "Hardware",
            "How to get it": "Standalone: 2 vCPUs, 4 GB Docker memory, 10 GB free disk"
          },
          {
            Option: "Cloud price",
            "How to get it": "Developer $0; Team from $29 and Business from $150 usage minimum per month"
          },
          {
            Option: "Website",
            "How to get it": "[futureagi.com](https://futureagi.com)"
          },
          {
            Option: "Source code",
            "How to get it": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        note: "Version 1.68.3 is dated 28 December 2026, and commits continued to 1 January 2027. Cloud prices are from the [pricing page](https://futureagi.com/pricing/), read 25 December 2026."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Future AGI",
        content: [
          "**The order follows the [README](https://github.com/future-agi/future-agi#readme) and the [installation guide](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md).**"
        ],
        numberedItems: [
          "Install Docker 24 or newer with Compose 2.24 or newer and give it 4 GB of memory (3 GB minimum).",
          "Run `git clone https://github.com/future-agi/future-agi.git` and `cd future-agi`.",
          "Run `./bin/install --no-telemetry`, or `./bin/install` to keep telemetry (Windows: `.\\bin\\install.ps1`).",
          "Wait for the first start, typically 10 to 15 minutes, then sign in at http://localhost:3000.",
          "Open Keys, select Add API Key and copy both keys.",
          "Install the SDK with `pip install \"fi-instrumentation-otel>=1.5.0\" traceai-openai openai`, set `FI_BASE_URL=http://localhost:8000` and `FI_TRACES_URL=http://localhost:4318`, and start your app with `fi-instrument python app.py`."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Simulate a booking agent.** Let personas call it; an agent that says a booking is cancelled while it is still active fails the check.",
          "**Score real traces.** Run the built-in evals for hallucination, groundedness or PII on recorded runs.",
          "**Use a local model.** Set `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`, start Ollama with `OLLAMA_HOST=0.0.0.0` and add `http://host.docker.internal:11434/v1` as a provider."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        items: [
          "**Tracing:** model calls, tool calls and agent steps with tokens, cost and latency.",
          "**Evaluations:** the maker lists more than 130 built-in evals, plus your own in plain language or code.",
          "**Simulation:** simulated users play text or voice scenarios against your agent.",
          "**Gateway and guardrails:** routing, caching, budgets and scanners for personal data or prompt injection.",
          "**Prompts and datasets:** versioned templates and test tables filled from files or traces."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Licence",
        content: [
          "**When you self-host, traces and datasets are stored in your own Postgres and ClickHouse per the README, while judge models receive whatever you send them.** The README says evals can run on your OpenAI, Anthropic, Bedrock or Vertex AI key, on the maker’s managed models or on your own endpoint.",
          "Not everything in the repository is free. Error Feed, Insights, Instant eval, the Turing and Protect models and Epoch need an Enterprise licence key on a self-hosted install, and the Falcon AI assistant needs an Enterprise plan. The pricing page lists self-hosted Enterprise from $30,000 a year."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Too little Docker memory.** The limit is the Docker VM’s memory, not your computer’s.",
          "**Starting compose files without `bin/install`.** They fall back to passwords published in the repository.",
          "**Planning to move later.** There is no supported way to move Standalone data to Distributed or Helm.",
          "**Opting out of telemetry after the first account.** Use `--no-telemetry` at install time."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "Tool",
          "Licence",
          "Key difference"
        ],
        rows: [
          {
            Tool: "[Langfuse](/power-local-llm/langfuse-review)",
            Licence: "MIT + ee",
            "Key difference": "Tracing, evals and prompt management; enterprise parts are licensed separately"
          },
          {
            Tool: "[Arize Phoenix](/power-local-llm/phoenix-review)",
            Licence: "Elastic License 2.0",
            "Key difference": "Installable with pip; login stays off until you enable it"
          },
          {
            Tool: "[Opik](/power-local-llm/opik-review)",
            Licence: "Apache-2.0",
            "Key difference": "By Comet; the self-hosted edition has no user management"
          },
          {
            Tool: "[Helicone](/power-local-llm/helicone-review)",
            Licence: "Apache-2.0",
            "Key difference": "Request logging and analytics; the project now belongs to Experiential Labs"
          }
        ],
        note: "Licence and features come from each tool’s own review on this site."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can Future AGI run without the cloud account?",
            a: "Yes. The README gives a Docker install with its own administrator account at localhost:3000; the SDK is then pointed at your install."
          },
          {
            q: "Does it include a language model?",
            a: "No model is needed for tracing. Scoring with a model needs your own key, a hosted model from the maker or a server you run."
          },
          {
            q: "How long does the first start take?",
            a: "The README says typically 10 to 15 minutes and up to 20 on minimum hardware; the installation guide says slow hosts can take over half an hour."
          },
          {
            q: "Is there a Windows install?",
            a: "The README gives a PowerShell installer, run through Docker."
          },
          {
            q: "What does a self-hosted Future AGI send to the maker?",
            a: "Per the README, deployment telemetry is on by default: one registration with the email addresses and domains of owner, admin and staff accounts, then usage counts. It says traces, prompts, completions, datasets and API keys are never sent."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Future AGI suits teams that want tracing, evals, simulation and a gateway in one self-hosted stack and can run Docker services. Turn telemetry off first if account emails must not leave your network, check which features sit behind the Enterprise key, and look at a smaller tool if you only need request logs."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/future-agi/future-agi#readme) — features, telemetry and licences, read 25 December 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — requirements, secrets and local models",
          "[Pricing](https://futureagi.com/pricing/) — cloud and self-hosted prices",
          "[Release v1.68.3](https://github.com/future-agi/future-agi/releases/tag/v1.68.3) — version and date",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — licence split and telemetry fields"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Langfuse Review](/power-local-llm/langfuse-review) — Tracing, evals and prompt management; enterprise parts are licensed separately",
          "[Arize Phoenix Review](/power-local-llm/phoenix-review) — Installable with pip; login stays off until you enable it",
          "[Opik Review](/power-local-llm/opik-review) — By Comet; the self-hosted edition has no user management",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Future AGI Review: Test Agents With Simulated Users",
      description: "Future AGI plays simulated users, by text or voice, against your AI agent and grades every call. Apache 2.0 core, Docker self-hosting and setup.",
      url: "https://www.promptquorum.com/power-local-llm/future-agi-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "Future AGI"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/future-agi-review"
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
          name: "Future AGI Review",
          item: "https://www.promptquorum.com/power-local-llm/future-agi-review"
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
    theme: "Local AI Agents & Tool Use",
    title: "Future AGI Rezension: Agenten mit simulierten Nutzern prüfen",
    seoTitle: "Future AGI Rezension: Agenten mit simulierten Nutzern",
    intro: "Future AGI ist eine Plattform, mit der Sie KI-Agenten nachverfolgen, bewerten und testen, entweder selbst per Docker betrieben oder als Cloud.",
    metaDescription: "Future AGI lässt simulierte Nutzer per Text oder Sprache auf Ihren KI-Agenten los und bewertet jeden Anruf. Apache-2.0-Kern, Docker und Einrichtung.",
    twitterDescription: "Future AGI lässt simulierte Nutzer per Text oder Sprache auf Ihren KI-Agenten los und bewertet jeden Anruf. Apache-2.0-Kern, Docker und Einrichtung.",
    audience: "Entwickler, die wissen möchten, was eine selbst gehostete Future-AGI-Installation nach außen sendet, was sie braucht und welche Funktionen Geld kosten.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Future AGI Rezension",
    targetKeywords: [
      "future agi rezension",
      "future agi selbst hosten",
      "future agi telemetrie",
      "llm tracing selbst hosten"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Laut README spielt Future AGI simulierte Nutzer mit eigenem Profil per Text oder Sprache gegen Ihren KI-Agenten durch und bewertet jeden Anruf Ziel für Ziel.** Der quelloffene Kern zeichnet außerdem Läufe auf, bringt mehr als 130 eingebaute Evals und ein Gateway mit und lässt sich per Docker selbst hosten. Selbst gehostete Installationen senden standardmäßig Telemetrie, auch die E-Mail-Adressen der Administratorkonten, entscheiden Sie darüber also vor dem ersten Konto.",
    quickAnswerTop: {
      de: {
        question: "Kann Future AGI meinen Agenten prüfen, bevor echte Nutzer ihn verwenden?",
        answer: "Ja. Laut README spielen simulierte Nutzer Text- oder Sprachszenarien gegen Ihren Agenten durch, und jeder Anruf wird bewertet.",
        bullets: [
          "Kern unter Apache 2.0; `ee/`-Code hat eine eigene Lizenz.",
          "Telemetrie ist voreingestellt; mit `--no-telemetry` installieren.",
          "Standalone: 2 vCPUs, 4 GB Docker-Speicher."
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
        label: "Bevor Sie Future AGI installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Future AGI?",
        anchor: "what-is-future-agi"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Future AGI einrichten",
        anchor: "setup"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Datenfluss und Lizenz",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Vergleichbare Werkzeuge und Alternativen",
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
            text: "Future AGI zeichnet auf, was ein KI-Agent tut, bewertet die Läufe und spielt Fehlerfälle als Simulationen nach, ergänzt um ein Gateway, das den Modellverkehr prüft."
          },
          {
            type: "plain-terms",
            text: "Es ist Logbuch und Prüfstand für Software, die Sprachmodelle aufruft, und lässt sich auf einem einzelnen Rechner betreiben."
          }
        ],
        items: [
          "Neueste Version v1.68.3 vom 28. Dezember 2026.",
          "Der Kern steht unter Apache 2.0; Code in `ee/`-Ordnern fällt unter eine eigene Enterprise-Lizenz.",
          "Die Standalone-Variante verlangt 2 vCPUs und 4 GB Docker-Speicher.",
          "Mit Ollama oder vLLM selbst betriebene Modelle lassen sich im Gateway als Anbieter eintragen."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst ausprobiert. Grundlage sind Repository und Website, gelesen am 1. Januar 2027 (Cloud-Preise am 25. Dezember 2026)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Future AGI installieren",
        content: "**Einige Einstellungen sollten geklärt sein, bevor echte Daten hineinkommen.**",
        items: [
          "Telemetrie: README und [Installationsanleitung](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) beschreiben sie als voreingestellt. Beim Abschalten widersprechen sie sich: Laut README sendet eine abgemeldete Installation noch eine Registrierung ohne E-Mail-Adressen, laut Anleitung senden Container, die die Einstellung lesen, nichts. Zum Abschalten installieren Sie mit `./bin/install --no-telemetry` oder setzen bei einer laufenden Installation `FUTURE_AGI_TELEMETRY_DISABLED=true` in `.env`.",
          "Geheimnisse: Ohne `bin/install` greifen die Compose-Dateien laut Anleitung auf im Repository veröffentlichte Passwörter zurück, ClickHouse hat keines, und die Ports 8000 und 8090 lauschen auf allen Schnittstellen.",
          "Lokale Modelle: Private Anbieter-URLs werden abgelehnt, bis `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true` gesetzt ist; die Anleitung warnt, dass dann jeder, der Anbieter anlegen darf, diese Netze erreicht.",
          "Betriebsart: Die Anleitung nennt keinen unterstützten Weg, Standalone-Daten später in die verteilte oder die Kubernetes-Variante zu übernehmen."
        ]
      },
      overview: {
        id: "what-is-future-agi",
        title: "Was ist Future AGI?",
        content: [
          "**Future AGI ist eine selbst hostbare Plattform für den Kreislauf aus Agenten-Tracing, Bewertung der Läufe, simulierten Nutzern und Fehlerbehebung.** Anbieter ist die Future AGI, Inc.; für ihre [Nutzungsbedingungen](https://futureagi.com/terms/) gilt das Recht von Delaware.",
          "Die SDKs namens traceAI senden OpenTelemetry-Daten aus Anwendungen in Python, TypeScript, Java, Go und C#. Ein Gateway bietet eine OpenAI-kompatible Schnittstelle für mehrere Modellanbieter."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Das Selbsthosting beginnt beim GitHub-Repository und braucht Docker 24 oder neuer mit Compose 2.24 oder neuer.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Selbst hosten",
            "So erhalten Sie es": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            Option: "Hardware",
            "So erhalten Sie es": "Standalone: 2 vCPUs, 4 GB Docker-Speicher, 10 GB freier Plattenplatz"
          },
          {
            Option: "Cloud-Preis",
            "So erhalten Sie es": "Developer $0; Team ab $29 und Business ab $150 Mindestumsatz pro Monat"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[futureagi.com](https://futureagi.com)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        note: "Version 1.68.3 stammt vom 28. Dezember 2026, Commits liefen bis zum 1. Januar 2027. Die Cloud-Preise stehen auf der [Preisseite](https://futureagi.com/pricing/), gelesen am 25. Dezember 2026. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      setup: {
        id: "setup",
        title: "Future AGI einrichten",
        content: [
          "**Die Reihenfolge folgt [README](https://github.com/future-agi/future-agi#readme) und [Installationsanleitung](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md).**"
        ],
        numberedItems: [
          "Installieren Sie Docker ab Version 24 mit Compose ab 2.24 und geben Sie ihm 4 GB Speicher (mindestens 3 GB).",
          "Führen Sie `git clone https://github.com/future-agi/future-agi.git` und `cd future-agi` aus.",
          "Starten Sie `./bin/install --no-telemetry` oder `./bin/install`, um Telemetrie zu behalten (Windows: `.\\bin\\install.ps1`).",
          "Warten Sie den ersten Start ab, meist 10 bis 15 Minuten, und melden Sie sich unter http://localhost:3000 an.",
          "Öffnen Sie Keys, wählen Sie Add API Key und kopieren Sie beide Schlüssel.",
          "Installieren Sie das SDK mit `pip install \"fi-instrumentation-otel>=1.5.0\" traceai-openai openai`, setzen Sie `FI_BASE_URL=http://localhost:8000` und `FI_TRACES_URL=http://localhost:4318` und starten Sie Ihre App mit `fi-instrument python app.py`."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Buchungsagenten simulieren.** Personas rufen ihn an; meldet er eine Buchung als storniert, obwohl sie noch aktiv ist, fällt die Prüfung durch.",
          "**Echte Traces bewerten.** Eingebaute Evals zu Halluzination, Quellentreue oder personenbezogenen Daten auf aufgezeichnete Läufe anwenden.",
          "**Lokales Modell nutzen.** `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true` setzen, Ollama mit `OLLAMA_HOST=0.0.0.0` starten und `http://host.docker.internal:11434/v1` als Anbieter eintragen."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        items: [
          "**Tracing:** Modellaufrufe, Werkzeugaufrufe und Agentenschritte mit Tokens, Kosten und Latenz.",
          "**Bewertungen:** Der Hersteller nennt mehr als 130 eingebaute Evals, dazu eigene in Klartext oder Code.",
          "**Simulation:** Simulierte Nutzer spielen Text- oder Sprachszenarien mit Ihrem Agenten durch.",
          "**Gateway und Guardrails:** Routing, Caching, Budgets und Prüfungen auf personenbezogene Daten oder Prompt-Injection.",
          "**Prompts und Datensätze:** versionierte Vorlagen und Testtabellen aus Dateien oder Traces."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Lizenz",
        content: [
          "**Beim Selbsthosting liegen Traces und Datensätze laut README in Ihrer eigenen Postgres- und ClickHouse-Datenbank, Bewertungsmodelle erhalten aber, was Sie ihnen schicken.** Laut README laufen Evals über Ihren Schlüssel für OpenAI, Anthropic, Bedrock oder Vertex AI, über verwaltete Modelle des Herstellers oder über Ihren eigenen Endpunkt.",
          "Nicht alles im Repository ist kostenlos. Error Feed, Insights, Instant Eval, die Turing- und Protect-Modelle sowie Epoch brauchen beim Selbsthosting einen Enterprise-Lizenzschlüssel, der Assistent Falcon AI einen Enterprise-Tarif. Die Preisseite führt selbst gehostetes Enterprise ab $30.000 pro Jahr."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Zu wenig Docker-Speicher.** Es zählt der Speicher der Docker-VM, nicht der des Rechners.",
          "**Compose-Dateien ohne `bin/install` starten.** Dann gelten im Repository veröffentlichte Passwörter.",
          "**Auf späteren Umzug setzen.** Standalone-Daten lassen sich nicht unterstützt nach Distributed oder Helm übernehmen.",
          "**Telemetrie erst nach dem ersten Konto abschalten.** Nutzen Sie `--no-telemetry` schon bei der Installation."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Vergleichbare Werkzeuge und Alternativen",
        itemHeadings: true,
        columns: [
          "Werkzeug",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            Werkzeug: "[Langfuse](/de/power-local-llm/langfuse-review)",
            Lizenz: "MIT + ee",
            "Wichtigster Unterschied": "Tracing, Bewertungen und Prompt-Verwaltung; Enterprise-Teile sind separat lizenziert"
          },
          {
            Werkzeug: "[Arize Phoenix](/de/power-local-llm/phoenix-review)",
            Lizenz: "Elastic License 2.0",
            "Wichtigster Unterschied": "Per pip installierbar; die Anmeldung ist aus, bis Sie sie aktivieren"
          },
          {
            Werkzeug: "[Opik](/de/power-local-llm/opik-review)",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Von Comet; die selbst gehostete Ausgabe hat keine Benutzerverwaltung"
          },
          {
            Werkzeug: "[Helicone](/de/power-local-llm/helicone-review)",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Protokollierung und Auswertung von Anfragen; gehört inzwischen zu Experiential Labs"
          }
        ],
        note: "Lizenz und Funktionen stammen aus der jeweiligen Rezension auf dieser Website."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Läuft Future AGI ohne Cloud-Konto?",
            a: "Ja. Das README beschreibt eine Docker-Installation mit eigenem Administratorkonto unter localhost:3000; das SDK zeigt dann auf Ihre Installation."
          },
          {
            q: "Ist ein Sprachmodell enthalten?",
            a: "Fürs Tracing braucht es keines. Bewertungen mit Modell verlangen einen eigenen Schlüssel, ein gehostetes Modell des Herstellers oder Ihren eigenen Server."
          },
          {
            q: "Wie lange dauert der erste Start?",
            a: "Laut README meist 10 bis 15 Minuten, auf Mindesthardware bis zu 20; die Anleitung nennt für langsame Rechner über eine halbe Stunde."
          },
          {
            q: "Gibt es eine Installation unter Windows?",
            a: "Das README nennt ein PowerShell-Skript, das über Docker läuft."
          },
          {
            q: "Was sendet ein selbst gehostetes Future AGI an den Hersteller?",
            a: "Laut README ist die Bereitstellungs-Telemetrie voreingestellt: eine Registrierung mit E-Mail-Adressen und Domains der Owner-, Admin- und Mitarbeiterkonten, danach Nutzungszahlen. Traces, Prompts, Antworten, Datensätze und API-Schlüssel werden demnach nie übertragen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Future AGI passt zu Teams, die Tracing, Evals, Simulation und Gateway in einem selbst gehosteten Paket wollen und Docker-Dienste betreiben können. Schalten Sie zuerst die Telemetrie ab, wenn Konto-E-Mails Ihr Netz nicht verlassen dürfen, prüfen Sie, was hinter dem Enterprise-Schlüssel liegt, und wählen Sie ein kleineres Werkzeug, wenn Ihnen Anfrageprotokolle genügen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/future-agi/future-agi#readme) — Funktionen, Telemetrie und Lizenzen, gelesen am 25. Dezember 2026",
          "[README (de)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.de.md) — Funktionen, Telemetrie und Lizenzen, gelesen am 25. Dezember 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — Anforderungen, Geheimnisse und lokale Modelle",
          "[Pricing](https://futureagi.com/pricing/) — Preise für Cloud und Selbsthosting",
          "[Release v1.68.3](https://github.com/future-agi/future-agi/releases/tag/v1.68.3) — Version und Datum",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — Lizenzaufteilung und Telemetriefelder"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Langfuse Rezension](/de/power-local-llm/langfuse-review) — Tracing, Bewertungen und Prompt-Verwaltung; Enterprise-Teile sind separat lizenziert",
          "[Arize Phoenix Rezension](/de/power-local-llm/phoenix-review) — Per pip installierbar; die Anmeldung ist aus, bis Sie sie aktivieren",
          "[Opik Rezension](/de/power-local-llm/opik-review) — Von Comet; die selbst gehostete Ausgabe hat keine Benutzerverwaltung",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    theme: "Local AI Agents & Tool Use",
    title: "Avis Future AGI : des utilisateurs simulés face à vos agents",
    seoTitle: "Avis Future AGI : des utilisateurs simulés",
    intro: "Future AGI est une plateforme pour tracer, noter et éprouver des agents IA, à faire tourner vous-même avec Docker ou à utiliser en cloud.",
    metaDescription: "Future AGI confronte votre agent IA à des utilisateurs simulés, en texte ou en voix, et note chaque appel. Cœur Apache 2.0, Docker et installation.",
    twitterDescription: "Future AGI confronte votre agent IA à des utilisateurs simulés, en texte ou en voix, et note chaque appel. Cœur Apache 2.0, Docker et installation.",
    audience: "Les développeurs qui veulent savoir ce qu’une installation auto-hébergée de Future AGI transmet, ce qu’elle exige et quelles fonctions sont payantes.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Future AGI",
    targetKeywords: [
      "avis future agi",
      "future agi auto-hébergé",
      "future agi télémétrie",
      "traçage llm auto-hébergé"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selon son README, Future AGI confronte votre agent IA à des utilisateurs simulés, en texte ou en voix, chacun avec sa personnalité, et note chaque appel objectif par objectif.** Le cœur open source trace aussi les exécutions, propose plus de 130 évaluations intégrées et une passerelle, et s’auto-héberge avec Docker. Les installations auto-hébergées envoient par défaut de la télémétrie, dont les adresses e-mail des comptes administrateurs : décidez-en avant de créer le premier compte.",
    quickAnswerTop: {
      fr: {
        question: "Future AGI peut-il éprouver mon agent avant de vrais utilisateurs ?",
        answer: "Oui. Selon le README, des utilisateurs simulés jouent des scénarios en texte ou en voix face à votre agent, et chaque appel est noté.",
        bullets: [
          "Cœur Apache 2.0 ; le code `ee/` a une licence à part.",
          "Télémétrie active par défaut ; installez avec `--no-telemetry`.",
          "Standalone : 2 vCPU, 4 Go de mémoire Docker."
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
        label: "Avant d’installer Future AGI",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Future AGI ?",
        anchor: "what-is-future-agi"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Installer Future AGI",
        anchor: "setup"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Flux de données et licence",
        anchor: "privacy"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Outils comparables et alternatives",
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
            text: "Future AGI enregistre ce que fait un agent IA, note les exécutions et rejoue les échecs en simulation, avec une passerelle qui contrôle le trafic vers les modèles."
          },
          {
            type: "plain-terms",
            text: "C’est un journal de bord et un banc d’essai pour les logiciels qui appellent des modèles de langage, hébergeable sur une seule machine."
          }
        ],
        items: [
          "Dernière version v1.68.3, datée du 28 décembre 2026.",
          "Le cœur est sous Apache 2.0 ; le code des dossiers `ee/` relève d’une licence Enterprise distincte.",
          "La configuration Standalone demande 2 vCPU et 4 Go de mémoire Docker.",
          "Des modèles servis par Ollama ou vLLM peuvent être ajoutés à la passerelle comme fournisseurs."
        ],
        callouts: [
          {
            type: "note",
            text: "Pas d’essai pratique de notre part. Cet avis repose sur le dépôt et le site, lus le 1er janvier 2027 (tarifs cloud le 25 décembre 2026)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Future AGI",
        content: "**Quelques réglages méritent une décision avant d’y mettre de vraies données.**",
        items: [
          "Télémétrie : le README et le [guide d’installation](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) la disent active par défaut. Ils divergent sur la désactivation : selon le README, une installation désinscrite envoie encore un enregistrement sans adresse e-mail ; selon le guide, les conteneurs qui lisent le réglage n’envoient rien. Pour la désactiver, installez avec `./bin/install --no-telemetry` ou définissez `FUTURE_AGI_TELEMETRY_DISABLED=true` dans `.env` sur une installation en service.",
          "Secrets : d’après le guide, sans `bin/install`, les fichiers compose reprennent des mots de passe publiés dans le dépôt, ClickHouse n’en a aucun, et les ports 8000 et 8090 écoutent sur toutes les interfaces.",
          "Modèles locaux : les URL privées de fournisseurs sont refusées tant que `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true` n’est pas défini ; le guide prévient que quiconque peut ajouter un fournisseur atteindra alors ces réseaux.",
          "Mode de déploiement : le guide n’indique aucune méthode prise en charge pour migrer les données Standalone vers la version distribuée ou Kubernetes."
        ]
      },
      overview: {
        id: "what-is-future-agi",
        title: "Qu’est-ce que Future AGI ?",
        content: [
          "**Future AGI est une plateforme auto-hébergeable qui boucle traçage d’agent, évaluation des exécutions, utilisateurs simulés et correction des échecs.** L’éditeur est Future AGI, Inc. ; ses [conditions](https://futureagi.com/terms/) relèvent du droit du Delaware.",
          "Ses SDK, nommés traceAI, envoient des données OpenTelemetry depuis des applications Python, TypeScript, Java, Go et C#. Une passerelle offre un point d’accès compatible OpenAI vers plusieurs fournisseurs."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**L’auto-hébergement part du dépôt GitHub et demande Docker 24 ou plus avec Compose 2.24 ou plus.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Auto-hébergement",
            "Comment l’obtenir": "`git clone https://github.com/future-agi/future-agi.git`, `cd future-agi`, `./bin/install` (Windows: `.\\bin\\install.ps1`)"
          },
          {
            Option: "Matériel",
            "Comment l’obtenir": "Standalone : 2 vCPU, 4 Go de mémoire Docker, 10 Go de disque libre"
          },
          {
            Option: "Prix cloud",
            "Comment l’obtenir": "Developer $0 ; Team dès $29 et Business dès $150 de minimum mensuel"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[futureagi.com](https://futureagi.com)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[future-agi/future-agi](https://github.com/future-agi/future-agi)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[futureagi.com/privacy](https://futureagi.com/privacy/)"
          }
        ],
        note: "La version 1.68.3 date du 28 décembre 2026 et les commits se sont poursuivis jusqu’au 1er janvier 2027. Les tarifs cloud viennent de la [page des tarifs](https://futureagi.com/pricing/), lue le 25 décembre 2026. Prix en dollars US ; les prix en France peuvent varier."
      },
      setup: {
        id: "setup",
        title: "Installer Future AGI",
        content: [
          "**L’ordre suit le [README](https://github.com/future-agi/future-agi#readme) et le [guide d’installation](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md).**"
        ],
        numberedItems: [
          "Installez Docker 24 ou plus avec Compose 2.24 ou plus et accordez-lui 4 Go de mémoire (3 Go au minimum).",
          "Exécutez `git clone https://github.com/future-agi/future-agi.git` puis `cd future-agi`.",
          "Lancez `./bin/install --no-telemetry`, ou `./bin/install` pour garder la télémétrie (Windows : `.\\bin\\install.ps1`).",
          "Attendez le premier démarrage, en général 10 à 15 minutes, puis connectez-vous sur http://localhost:3000.",
          "Ouvrez Keys, choisissez Add API Key et copiez les deux clés.",
          "Installez le SDK avec `pip install \"fi-instrumentation-otel>=1.5.0\" traceai-openai openai`, définissez `FI_BASE_URL=http://localhost:8000` et `FI_TRACES_URL=http://localhost:4318`, puis lancez votre application avec `fi-instrument python app.py`."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Simuler un agent de réservation.** Des personas l’appellent ; s’il annonce une réservation annulée alors qu’elle est active, le contrôle échoue.",
          "**Noter des traces réelles.** Appliquez les évaluations intégrées (hallucination, fidélité aux sources, données personnelles) aux exécutions enregistrées.",
          "**Utiliser un modèle local.** Définissez `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`, lancez Ollama avec `OLLAMA_HOST=0.0.0.0` et ajoutez `http://host.docker.internal:11434/v1` comme fournisseur."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        items: [
          "**Traçage :** appels de modèles, appels d’outils et étapes d’agent avec tokens, coût et latence.",
          "**Évaluations :** l’éditeur annonce plus de 130 évaluations intégrées, plus les vôtres en langage courant ou en code.",
          "**Simulation :** des utilisateurs simulés jouent des scénarios texte ou voix face à votre agent.",
          "**Passerelle et garde-fous :** routage, cache, budgets et contrôles des données personnelles ou de l’injection de prompt.",
          "**Prompts et jeux de données :** modèles versionnés et tableaux de tests tirés de fichiers ou de traces."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et licence",
        content: [
          "**En auto-hébergement, selon le README, traces et jeux de données restent dans vos bases Postgres et ClickHouse, mais les modèles juges reçoivent ce que vous leur envoyez.** Selon le README, les évaluations passent par votre clé OpenAI, Anthropic, Bedrock ou Vertex AI, par les modèles gérés de l’éditeur ou par votre propre point d’accès.",
          "Tout le dépôt n’est pas gratuit. Error Feed, Insights, Instant eval, les modèles Turing et Protect ainsi qu’Epoch exigent une clé de licence Enterprise en auto-hébergement, et l’assistant Falcon AI une offre Enterprise. La page des tarifs affiche l’Enterprise auto-hébergé à partir de $30 000 par an."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Trop peu de mémoire Docker.** C’est la mémoire de la VM Docker qui compte, pas celle de la machine.",
          "**Lancer les fichiers compose sans `bin/install`.** Ils retombent sur des mots de passe publiés dans le dépôt.",
          "**Compter migrer plus tard.** Aucun passage pris en charge des données Standalone vers Distributed ou Helm.",
          "**Désactiver la télémétrie après le premier compte.** Utilisez `--no-telemetry` dès l’installation."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Outils comparables et alternatives",
        itemHeadings: true,
        columns: [
          "Outil",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[Langfuse](/fr/power-local-llm/langfuse-review)",
            Licence: "MIT + ee",
            "Différence principale": "Traçage, évaluations et gestion des prompts ; parties entreprise sous licence à part"
          },
          {
            Outil: "[Arize Phoenix](/fr/power-local-llm/phoenix-review)",
            Licence: "Elastic License 2.0",
            "Différence principale": "Installable avec pip ; la connexion reste désactivée tant que vous ne l’activez pas"
          },
          {
            Outil: "[Opik](/fr/power-local-llm/opik-review)",
            Licence: "Apache-2.0",
            "Différence principale": "Par Comet ; l’édition auto-hébergée n’a pas de gestion des utilisateurs"
          },
          {
            Outil: "[Helicone](/fr/power-local-llm/helicone-review)",
            Licence: "Apache-2.0",
            "Différence principale": "Journalisation et analyse des requêtes ; le projet appartient désormais à Experiential Labs"
          }
        ],
        note: "La licence et les fonctions viennent de l’avis de chaque outil sur ce site."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Future AGI fonctionne-t-il sans compte cloud ?",
            a: "Oui. Le README décrit une installation Docker avec son propre compte administrateur sur localhost:3000 ; le SDK pointe ensuite vers votre installation."
          },
          {
            q: "Un modèle de langage est-il inclus ?",
            a: "Le traçage n’en demande aucun. La notation par modèle exige votre clé, un modèle hébergé par l’éditeur ou votre serveur."
          },
          {
            q: "Combien de temps dure le premier démarrage ?",
            a: "Selon le README, 10 à 15 minutes en général et jusqu’à 20 sur le matériel minimal ; le guide évoque plus d’une demi-heure sur une machine lente."
          },
          {
            q: "Existe-t-il une installation sous Windows ?",
            a: "Le README fournit un script PowerShell, qui s’appuie sur Docker."
          },
          {
            q: "Que transmet à l’éditeur un Future AGI auto-hébergé ?",
            a: "Selon le README, la télémétrie de déploiement est active par défaut : un enregistrement avec les adresses et domaines e-mail des comptes propriétaire, administrateur et staff, puis des compteurs d’usage. Traces, prompts, réponses, jeux de données et clés d’API ne seraient jamais envoyés."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Future AGI convient aux équipes qui veulent traçage, évaluations, simulation et passerelle dans un seul ensemble auto-hébergé et savent exploiter des services Docker. Coupez d’abord la télémétrie si les e-mails des comptes ne doivent pas sortir de votre réseau, vérifiez ce que réserve la clé Enterprise, et prenez un outil plus léger si des journaux de requêtes suffisent."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/future-agi/future-agi#readme) — fonctions, télémétrie et licences, lu le 25 décembre 2026",
          "[README (fr)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.fr.md) — fonctions, télémétrie et licences, lu le 25 décembre 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — prérequis, secrets et modèles locaux",
          "[Pricing](https://futureagi.com/pricing/) — tarifs cloud et auto-hébergé",
          "[Release v1.68.3](https://github.com/future-agi/future-agi/releases/tag/v1.68.3) — version et date",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — partage des licences et champs de télémétrie"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Langfuse](/fr/power-local-llm/langfuse-review) — Traçage, évaluations et gestion des prompts ; parties entreprise sous licence à part",
          "[Avis sur Arize Phoenix](/fr/power-local-llm/phoenix-review) — Installable avec pip ; la connexion reste désactivée tant que vous ne l’activez pas",
          "[Avis sur Opik](/fr/power-local-llm/opik-review) — Par Comet ; l’édition auto-hébergée n’a pas de gestion des utilisateurs",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    theme: "Local AI Agents & Tool Use",
    title: "Reseña de Future AGI: usuarios simulados frente a tus agentes",
    seoTitle: "Reseña de Future AGI: usuarios simulados",
    intro: "Future AGI es una plataforma para trazar, puntuar y probar agentes de IA que puedes ejecutar tú con Docker o usar en la nube.",
    metaDescription: "Future AGI enfrenta tu agente de IA a usuarios simulados, por texto o voz, y califica cada llamada. Núcleo Apache 2.0, Docker e instalación.",
    twitterDescription: "Future AGI enfrenta tu agente de IA a usuarios simulados, por texto o voz, y califica cada llamada. Núcleo Apache 2.0, Docker e instalación.",
    audience: "Desarrolladores que quieren saber qué envía una instalación propia de Future AGI, qué necesita y qué funciones cuestan dinero.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Future AGI",
    targetKeywords: [
      "reseña future agi",
      "future agi autoalojado",
      "future agi telemetría",
      "trazas llm autoalojadas"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Según su README, Future AGI enfrenta tu agente de IA a usuarios simulados, por texto o voz y cada uno con su personalidad, y califica cada llamada objetivo por objetivo.** El núcleo de código abierto también traza ejecuciones, incluye más de 130 evaluaciones integradas y una pasarela, y puede autoalojarse con Docker. Las instalaciones autoalojadas envían telemetría por defecto, incluidos los correos de las cuentas de administrador, así que decídelo antes de crear la primera cuenta.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Future AGI probar mi agente antes que los usuarios reales?",
        answer: "Sí. Según el README, usuarios simulados ejecutan escenarios de texto o voz contra tu agente y cada llamada se califica.",
        bullets: [
          "Núcleo Apache 2.0; el código `ee/` tiene licencia aparte.",
          "Telemetría activa por defecto; instala con `--no-telemetry`.",
          "Standalone: 2 vCPU, 4 GB de memoria Docker."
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
        label: "Antes de instalar Future AGI",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Future AGI?",
        anchor: "what-is-future-agi"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Future AGI",
        anchor: "setup"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Flujo de datos y licencia",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Herramientas comparables y alternativas",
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
            text: "Future AGI registra lo que hace un agente de IA, puntúa las ejecuciones y repite los fallos como simulaciones, con una pasarela que revisa el tráfico hacia los modelos."
          },
          {
            type: "plain-terms",
            text: "Es un cuaderno de bitácora y un banco de pruebas para software que llama a modelos de lenguaje, y cabe en una sola máquina."
          }
        ],
        items: [
          "Última versión v1.68.3, con fecha 28 de diciembre de 2026.",
          "El núcleo es Apache 2.0; el código de las carpetas `ee/` tiene una licencia Enterprise aparte.",
          "La modalidad Standalone pide 2 vCPU y 4 GB de memoria para Docker.",
          "Los modelos que sirvas con Ollama o vLLM se pueden añadir a la pasarela como proveedores."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin pruebas prácticas propias. La reseña se basa en el repositorio y la web, leídos el 1 de enero de 2027 (precios de nube el 25 de diciembre de 2026)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Future AGI",
        content: "**Varios ajustes merecen una decisión antes de meter datos reales.**",
        items: [
          "Telemetría: el README y la [guía de instalación](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) la describen como activada por defecto. Difieren sobre la baja: según el README, una instalación dada de baja aún envía un registro sin correos; según la guía, los contenedores que leen el ajuste no envían nada. Para desactivarla, instala con `./bin/install --no-telemetry` o define `FUTURE_AGI_TELEMETRY_DISABLED=true` en `.env` en una instalación en marcha.",
          "Secretos: según la guía, sin `bin/install` los archivos compose recurren a contraseñas publicadas en el repositorio, ClickHouse no tiene ninguna y los puertos 8000 y 8090 escuchan en todas las interfaces.",
          "Modelos locales: las URL privadas de proveedor se rechazan hasta definir `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`; la guía advierte que entonces cualquiera que pueda añadir proveedores llega a esas redes.",
          "Modalidad: la guía no ofrece una vía admitida para pasar después los datos de Standalone a la versión distribuida o a Kubernetes."
        ]
      },
      overview: {
        id: "what-is-future-agi",
        title: "¿Qué es Future AGI?",
        content: [
          "**Future AGI es una plataforma autoalojable para el ciclo de trazar un agente, evaluar sus ejecuciones, simular usuarios y corregir fallos.** La desarrolla Future AGI, Inc.; sus [condiciones](https://futureagi.com/terms/) se rigen por el derecho de Delaware.",
          "Sus SDK, llamados traceAI, envían datos OpenTelemetry desde aplicaciones en Python, TypeScript, Java, Go y C#. Una pasarela ofrece un punto de acceso compatible con OpenAI para varios proveedores."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**El autoalojamiento parte del repositorio de GitHub y necesita Docker 24 o posterior con Compose 2.24 o posterior.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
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
        note: "La versión 1.68.3 es del 28 de diciembre de 2026 y los commits siguieron hasta el 1 de enero de 2027. Los precios de la nube proceden de la [página de precios](https://futureagi.com/pricing/), leída el 25 de diciembre de 2026. Los precios en tu país pueden variar según impuestos locales."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Future AGI",
        content: [
          "**El orden sigue el [README](https://github.com/future-agi/future-agi#readme) y la [guía de instalación](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md).**"
        ],
        numberedItems: [
          "Instala Docker 24 o posterior con Compose 2.24 o posterior y asígnale 4 GB de memoria (3 GB como mínimo).",
          "Ejecuta `git clone https://github.com/future-agi/future-agi.git` y `cd future-agi`.",
          "Ejecuta `./bin/install --no-telemetry`, o `./bin/install` para mantener la telemetría (Windows: `.\\bin\\install.ps1`).",
          "Espera el primer arranque, normalmente de 10 a 15 minutos, e inicia sesión en http://localhost:3000.",
          "Abre Keys, elige Add API Key y copia las dos claves.",
          "Instala el SDK con `pip install \"fi-instrumentation-otel>=1.5.0\" traceai-openai openai`, define `FI_BASE_URL=http://localhost:8000` y `FI_TRACES_URL=http://localhost:4318` y arranca tu app con `fi-instrument python app.py`."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Simular un agente de reservas.** Varias personas simuladas lo llaman; si dice que una reserva está cancelada cuando sigue activa, no supera la comprobación.",
          "**Puntuar trazas reales.** Aplica las evaluaciones integradas (alucinaciones, fidelidad a las fuentes, datos personales) a ejecuciones registradas.",
          "**Usar un modelo local.** Define `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`, arranca Ollama con `OLLAMA_HOST=0.0.0.0` y añade `http://host.docker.internal:11434/v1` como proveedor."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        items: [
          "**Trazas:** llamadas a modelos, a herramientas y pasos del agente con tokens, coste y latencia.",
          "**Evaluaciones:** el fabricante cita más de 130 evaluaciones incluidas, además de las tuyas en lenguaje natural o código.",
          "**Simulación:** usuarios simulados recorren escenarios de texto o voz contra tu agente.",
          "**Pasarela y barreras:** enrutado, caché, presupuestos y filtros de datos personales o inyección de prompts.",
          "**Prompts y conjuntos de datos:** plantillas versionadas y tablas de prueba creadas desde archivos o trazas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y licencia",
        content: [
          "**Al autoalojar, según el README, las trazas y los datos quedan en tu Postgres y ClickHouse, pero los modelos juez reciben lo que les envíes.** Según el README, las evaluaciones usan tu clave de OpenAI, Anthropic, Bedrock o Vertex AI, los modelos gestionados del fabricante o tu propio punto de acceso.",
          "No todo el repositorio es gratuito. Error Feed, Insights, Instant eval, los modelos Turing y Protect y Epoch exigen una clave de licencia Enterprise en una instalación propia, y el asistente Falcon AI un plan Enterprise. La página de precios sitúa el Enterprise autoalojado desde $30.000 al año."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Poca memoria en Docker.** Cuenta la memoria de la máquina virtual de Docker, no la del equipo.",
          "**Arrancar los compose sin `bin/install`.** Recurren a contraseñas publicadas en el repositorio.",
          "**Contar con migrar después.** No hay forma admitida de pasar los datos Standalone a Distributed o Helm.",
          "**Desactivar la telemetría tras la primera cuenta.** Usa `--no-telemetry` al instalar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Herramientas comparables y alternativas",
        itemHeadings: true,
        columns: [
          "Herramienta",
          "Licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            Herramienta: "[Langfuse](/es/power-local-llm/langfuse-review)",
            Licencia: "MIT + ee",
            "Diferencia principal": "Trazas, evaluaciones y gestión de prompts; las partes empresariales tienen licencia aparte"
          },
          {
            Herramienta: "[Arize Phoenix](/es/power-local-llm/phoenix-review)",
            Licencia: "Elastic License 2.0",
            "Diferencia principal": "Se instala con pip; el inicio de sesión está desactivado hasta que lo actives"
          },
          {
            Herramienta: "[Opik](/es/power-local-llm/opik-review)",
            Licencia: "Apache-2.0",
            "Diferencia principal": "De Comet; la edición autoalojada no tiene gestión de usuarios"
          },
          {
            Herramienta: "[Helicone](/es/power-local-llm/helicone-review)",
            Licencia: "Apache-2.0",
            "Diferencia principal": "Registro y análisis de peticiones; el proyecto pertenece ahora a Experiential Labs"
          }
        ],
        note: "La licencia y las funciones proceden de la reseña de cada herramienta en este sitio."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona Future AGI sin cuenta en la nube?",
            a: "Sí. El README describe una instalación con Docker y cuenta de administrador propia en localhost:3000; el SDK se apunta luego a tu instalación."
          },
          {
            q: "¿Incluye un modelo de lenguaje?",
            a: "Para las trazas no hace falta. Puntuar con un modelo requiere tu clave, un modelo alojado por el fabricante o tu servidor."
          },
          {
            q: "¿Cuánto tarda el primer arranque?",
            a: "Según el README, normalmente de 10 a 15 minutos y hasta 20 con el hardware mínimo; la guía habla de más de media hora en equipos lentos."
          },
          {
            q: "¿Se puede instalar en Windows?",
            a: "El README ofrece un instalador de PowerShell que funciona sobre Docker."
          },
          {
            q: "¿Qué envía al fabricante un Future AGI autoalojado?",
            a: "Según el README, la telemetría de despliegue está activada por defecto: un registro con las direcciones y dominios de correo de las cuentas propietaria, de administrador y de personal, y después recuentos de uso. Afirma que nunca se envían trazas, prompts, respuestas, conjuntos de datos ni claves de API."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Future AGI encaja en equipos que quieren trazas, evaluaciones, simulación y pasarela en un solo conjunto autoalojado y saben operar servicios Docker. Desactiva primero la telemetría si los correos de las cuentas no deben salir de tu red, revisa qué queda tras la clave Enterprise y elige algo más pequeño si solo necesitas registros de peticiones."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/future-agi/future-agi#readme) — funciones, telemetría y licencias, leído el 25 de diciembre de 2026",
          "[README (es)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.es.md) — funciones, telemetría y licencias, leído el 25 de diciembre de 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — requisitos, secretos y modelos locales",
          "[Pricing](https://futureagi.com/pricing/) — precios en la nube y autoalojado",
          "[Release v1.68.3](https://github.com/future-agi/future-agi/releases/tag/v1.68.3) — versión y fecha",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — reparto de licencias y campos de telemetría"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Langfuse](/es/power-local-llm/langfuse-review) — Trazas, evaluaciones y gestión de prompts; las partes empresariales tienen licencia aparte",
          "[Reseña de Arize Phoenix](/es/power-local-llm/phoenix-review) — Se instala con pip; el inicio de sesión está desactivado hasta que lo actives",
          "[Reseña de Opik](/es/power-local-llm/opik-review) — De Comet; la edición autoalojada no tiene gestión de usuarios",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    theme: "Local AI Agents & Tool Use",
    title: "Análise do Future AGI: usuários simulados contra seus agentes",
    seoTitle: "Análise do Future AGI: usuários simulados",
    intro: "O Future AGI é uma plataforma para rastrear, pontuar e testar agentes de IA, que você roda com Docker ou usa na nuvem.",
    metaDescription: "O Future AGI coloca usuários simulados, por texto ou voz, contra seu agente de IA e avalia cada chamada. Núcleo Apache 2.0, Docker e instalação.",
    twitterDescription: "O Future AGI coloca usuários simulados, por texto ou voz, contra seu agente de IA e avalia cada chamada. Núcleo Apache 2.0, Docker e instalação.",
    audience: "Desenvolvedores que querem saber o que uma instalação própria do Future AGI envia, do que ela precisa e quais recursos são pagos.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Future AGI",
    targetKeywords: [
      "análise future agi",
      "future agi auto-hospedado",
      "future agi telemetria",
      "rastreamento llm auto-hospedado"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Segundo o README, o Future AGI coloca usuários simulados, por texto ou voz e cada um com sua persona, contra seu agente de IA e avalia cada chamada objetivo por objetivo.** O núcleo de código aberto também rastreia execuções, traz mais de 130 avaliações embutidas e um gateway, e pode ser auto-hospedado com Docker. Instalações auto-hospedadas enviam telemetria por padrão, incluindo os e-mails das contas de administrador, então decida antes de criar a primeira conta.",
    quickAnswerTop: {
      pt: {
        question: "O Future AGI pode testar meu agente antes dos usuários reais?",
        answer: "Sim. Segundo o README, usuários simulados executam cenários de texto ou voz contra seu agente, e cada chamada é avaliada.",
        bullets: [
          "Núcleo Apache 2.0; o código `ee/` tem licença própria.",
          "Telemetria ativa por padrão; instale com `--no-telemetry`.",
          "Standalone: 2 vCPUs, 4 GB de memória no Docker."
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
        label: "Antes de instalar o Future AGI",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Future AGI?",
        anchor: "what-is-future-agi"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Future AGI",
        anchor: "setup"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Fluxo de dados e licença",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Ferramentas comparáveis e alternativas",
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
            text: "O Future AGI registra o que um agente de IA faz, pontua as execuções e repete as falhas em simulações, com um gateway que verifica o tráfego para os modelos."
          },
          {
            type: "plain-terms",
            text: "É um diário de bordo e uma bancada de testes para software que chama modelos de linguagem, e roda em uma única máquina."
          }
        ],
        items: [
          "Versão mais recente v1.68.3, de 28 de dezembro de 2026.",
          "O núcleo é Apache 2.0; o código nas pastas `ee/` tem licença Enterprise separada.",
          "O modo Standalone pede 2 vCPUs e 4 GB de memória para o Docker.",
          "Modelos servidos com Ollama ou vLLM podem ser adicionados ao gateway como provedores."
        ],
        callouts: [
          {
            type: "note",
            text: "Não foi usado na prática por nós. A análise se baseia no repositório e no site, lidos em 1º de janeiro de 2027 (preços da nuvem em 25 de dezembro de 2026)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Future AGI",
        content: "**Alguns ajustes pedem uma decisão antes de entrar com dados reais.**",
        items: [
          "Telemetria: o README e o [guia de instalação](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) dizem que vem ligada. Eles divergem sobre a desativação: pelo README, uma instalação desativada ainda envia um registro sem e-mails; pelo guia, os contêineres que leem a configuração não enviam nada. Para desativar, instale com `./bin/install --no-telemetry` ou defina `FUTURE_AGI_TELEMETRY_DISABLED=true` no `.env` de uma instalação em execução.",
          "Segredos: segundo o guia, sem o `bin/install` os arquivos compose recorrem a senhas publicadas no repositório, o ClickHouse não tem nenhuma e as portas 8000 e 8090 escutam em todas as interfaces.",
          "Modelos locais: URLs privadas de provedor são recusadas até você definir `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`; o guia avisa que então quem puder adicionar provedores alcança essas redes.",
          "Modo de implantação: o guia não traz caminho suportado para levar depois os dados do Standalone para a versão distribuída ou Kubernetes."
        ]
      },
      overview: {
        id: "what-is-future-agi",
        title: "O que é o Future AGI?",
        content: [
          "**O Future AGI é uma plataforma auto-hospedável para o ciclo de rastrear um agente, avaliar execuções, simular usuários e corrigir falhas.** A desenvolvedora é a Future AGI, Inc.; seus [termos](https://futureagi.com/terms/) seguem a lei de Delaware.",
          "Os SDKs, chamados traceAI, enviam dados OpenTelemetry de aplicações em Python, TypeScript, Java, Go e C#. Um gateway oferece um endpoint compatível com OpenAI para vários provedores."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**A hospedagem própria começa no repositório do GitHub e exige Docker 24 ou superior com Compose 2.24 ou superior.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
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
        note: "A versão 1.68.3 é de 28 de dezembro de 2026 e os commits seguiram até 1º de janeiro de 2027. Os preços da nuvem vêm da [página de preços](https://futureagi.com/pricing/), lida em 25 de dezembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Future AGI",
        content: [
          "**A ordem segue o [README](https://github.com/future-agi/future-agi#readme) e o [guia de instalação](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md).**"
        ],
        numberedItems: [
          "Instale o Docker 24 ou mais novo com Compose 2.24 ou mais novo e dê a ele 4 GB de memória (mínimo de 3 GB).",
          "Execute `git clone https://github.com/future-agi/future-agi.git` e `cd future-agi`.",
          "Execute `./bin/install --no-telemetry`, ou `./bin/install` para manter a telemetria (Windows: `.\\bin\\install.ps1`).",
          "Aguarde a primeira inicialização, em geral de 10 a 15 minutos, e entre em http://localhost:3000.",
          "Abra Keys, escolha Add API Key e copie as duas chaves.",
          "Instale o SDK com `pip install \"fi-instrumentation-otel>=1.5.0\" traceai-openai openai`, defina `FI_BASE_URL=http://localhost:8000` e `FI_TRACES_URL=http://localhost:4318` e inicie seu app com `fi-instrument python app.py`."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Simular um agente de reservas.** Personas ligam para ele; se ele disser que uma reserva foi cancelada e ela continuar ativa, a verificação falha.",
          "**Pontuar traces reais.** Aplique as avaliações embutidas (alucinação, fidelidade às fontes, dados pessoais) a execuções registradas.",
          "**Usar um modelo local.** Defina `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`, inicie o Ollama com `OLLAMA_HOST=0.0.0.0` e adicione `http://host.docker.internal:11434/v1` como provedor."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        items: [
          "**Rastreamento:** chamadas de modelos, de ferramentas e passos do agente com tokens, custo e latência.",
          "**Avaliações:** o fabricante cita mais de 130 avaliações prontas, além das suas em linguagem comum ou código.",
          "**Simulação:** usuários simulados percorrem cenários de texto ou voz contra o seu agente.",
          "**Gateway e proteções:** roteamento, cache, orçamentos e verificações de dados pessoais ou injeção de prompt.",
          "**Prompts e conjuntos de dados:** modelos versionados e tabelas de teste criadas de arquivos ou traces."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e licença",
        content: [
          "**Na hospedagem própria, segundo o README, traces e dados ficam no seu Postgres e ClickHouse, mas os modelos avaliadores recebem o que você enviar.** Segundo o README, as avaliações usam sua chave da OpenAI, Anthropic, Bedrock ou Vertex AI, os modelos gerenciados do fabricante ou o seu próprio endpoint.",
          "Nem tudo no repositório é gratuito. Error Feed, Insights, Instant eval, os modelos Turing e Protect e o Epoch exigem chave de licença Enterprise em instalação própria, e o assistente Falcon AI exige um plano Enterprise. A página de preços lista o Enterprise auto-hospedado a partir de $30.000 por ano."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Pouca memória no Docker.** Vale a memória da VM do Docker, não a do computador.",
          "**Subir os arquivos compose sem `bin/install`.** Eles usam senhas publicadas no repositório.",
          "**Contar com migração depois.** Não há caminho suportado para levar dados do Standalone para Distributed ou Helm.",
          "**Desligar a telemetria depois da primeira conta.** Use `--no-telemetry` já na instalação."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Ferramentas comparáveis e alternativas",
        itemHeadings: true,
        columns: [
          "Ferramenta",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[Langfuse](/pt/power-local-llm/langfuse-review)",
            "Licença": "MIT + ee",
            "Principal diferença": "Rastreamento, avaliações e gestão de prompts; partes corporativas têm licença à parte"
          },
          {
            Ferramenta: "[Arize Phoenix](/pt/power-local-llm/phoenix-review)",
            "Licença": "Elastic License 2.0",
            "Principal diferença": "Instalável com pip; o login fica desligado até você ativá-lo"
          },
          {
            Ferramenta: "[Opik](/pt/power-local-llm/opik-review)",
            "Licença": "Apache-2.0",
            "Principal diferença": "Da Comet; a edição auto-hospedada não tem gestão de usuários"
          },
          {
            Ferramenta: "[Helicone](/pt/power-local-llm/helicone-review)",
            "Licença": "Apache-2.0",
            "Principal diferença": "Registro e análise de requisições; o projeto agora pertence à Experiential Labs"
          }
        ],
        note: "Licença e recursos vêm da análise de cada ferramenta neste site."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Future AGI funciona sem conta na nuvem?",
            a: "Sim. O README descreve uma instalação com Docker e conta de administrador própria em localhost:3000; o SDK passa a apontar para ela."
          },
          {
            q: "Vem com um modelo de linguagem?",
            a: "Para rastrear não precisa. Pontuar com modelo exige sua chave, um modelo hospedado pelo fabricante ou seu servidor."
          },
          {
            q: "Quanto demora a primeira inicialização?",
            a: "Pelo README, em geral de 10 a 15 minutos e até 20 no hardware mínimo; o guia fala em mais de meia hora em máquinas lentas."
          },
          {
            q: "Dá para instalar no Windows?",
            a: "O README traz um instalador em PowerShell que funciona sobre o Docker."
          },
          {
            q: "O que um Future AGI auto-hospedado envia ao fabricante?",
            a: "Segundo o README, a telemetria de implantação vem ligada: um registro com endereços e domínios de e-mail das contas de proprietário, administrador e equipe e, depois, contagens de uso. Ele afirma que traces, prompts, respostas, conjuntos de dados e chaves de API nunca são enviados."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Future AGI serve a equipes que querem rastreamento, avaliações, simulação e gateway em um só conjunto auto-hospedado e sabem operar serviços Docker. Desligue antes a telemetria se os e-mails das contas não podem sair da sua rede, confira o que fica atrás da chave Enterprise e escolha algo menor se logs de requisições bastarem."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/future-agi/future-agi#readme) — recursos, telemetria e licenças, lido em 25 de dezembro de 2026",
          "[README (pt)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.pt-BR.md) — recursos, telemetria e licenças, lido em 25 de dezembro de 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — requisitos, segredos e modelos locais",
          "[Pricing](https://futureagi.com/pricing/) — preços na nuvem e auto-hospedado",
          "[Release v1.68.3](https://github.com/future-agi/future-agi/releases/tag/v1.68.3) — versão e data",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — divisão de licenças e campos de telemetria"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Langfuse](/pt/power-local-llm/langfuse-review) — Rastreamento, avaliações e gestão de prompts; partes corporativas têm licença à parte",
          "[Análise do Arize Phoenix](/pt/power-local-llm/phoenix-review) — Instalável com pip; o login fica desligado até você ativá-lo",
          "[Análise do Opik](/pt/power-local-llm/opik-review) — Da Comet; a edição auto-hospedada não tem gestão de usuários",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    theme: "Local AI Agents & Tool Use",
    title: "Future AGIレビュー：模擬ユーザーでAIエージェントを検証",
    seoTitle: "Future AGIレビュー：模擬ユーザーでエージェント検証",
    intro: "Future AGIは、AIエージェントの追跡・採点・検証を行うプラットフォームで、Dockerで自分で動かすかクラウドで使えます。",
    metaDescription: "Future AGIはテキストや音声の模擬ユーザーをAIエージェントにぶつけ、すべての通話を採点します。Apache 2.0のコア、Dockerでの導入手順を解説。",
    twitterDescription: "Future AGIはテキストや音声の模擬ユーザーをAIエージェントにぶつけ、すべての通話を採点します。Apache 2.0のコア、Dockerでの導入手順を解説。",
    audience: "自前運用のFuture AGIが何を外部へ送るのか、何が必要か、どの機能が有料かを知りたい開発者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Future AGI レビュー",
    targetKeywords: [
      "future agi レビュー",
      "future agi セルフホスト",
      "future agi テレメトリ",
      "llm トレース 自前運用"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**READMEによると、Future AGIはそれぞれ人物設定を持つ模擬ユーザーがテキストや音声でAIエージェントと対話し、すべての通話を目標ごとに採点します。** オープンソースのコアは実行の追跡、130を超える組み込み評価、ゲートウェイも備え、Dockerで自社ホストできます。自社ホストでは、管理者アカウントのメールアドレスを含むテレメトリが標準で送信されるため、最初のアカウントを作る前に判断してください。",
    quickAnswerTop: {
      ja: {
        question: "実際のユーザーより先にFuture AGIでエージェントを検証できますか？",
        answer: "はい。READMEによると、模擬ユーザーがテキストや音声のシナリオをエージェントに対して実行し、すべての通話が採点されます。",
        bullets: [
          "コアはApache 2.0。`ee/`のコードは別ライセンス。",
          "テレメトリは標準で有効。`--no-telemetry`で無効化。",
          "Standalone構成は2 vCPU、Dockerメモリ4 GB。"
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
        label: "Future AGIを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "Future AGIとは",
        anchor: "what-is-future-agi"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Future AGIの導入手順",
        anchor: "setup"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "データの流れとライセンス",
        anchor: "privacy"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "競合ツールと代替候補",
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
            text: "Future AGIはAIエージェントの動作を記録して採点し、失敗をシミュレーションで再現します。モデル通信を検査するゲートウェイも備えます。"
          },
          {
            type: "plain-terms",
            text: "言語モデルを呼び出すソフトの記録帳兼テスト台で、1台のマシンに置けます。"
          }
        ],
        items: [
          "最新版はv1.68.3（2026年12月28日）。",
          "中核はApache 2.0で、`ee/` フォルダのコードは別のEnterpriseライセンスです。",
          "Standalone構成の要件は2 vCPUとDocker用メモリ4 GBです。",
          "OllamaやvLLMで動かすモデルは、ゲートウェイの接続先として追加できます。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では使用していません。リポジトリとサイトを2027年1月1日に確認してまとめています（クラウド料金は2026年12月25日）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Future AGIを導入する前に",
        content: "**本番データを入れる前に、次の設定を確認してください。**",
        items: [
          "テレメトリ：READMEと[導入ガイド](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md)はいずれも初期状態で有効と説明しています。無効化後の扱いは食い違い、READMEはメールを含まない登録が一度送られるとし、ガイドは設定を読むコンテナは何も送らないとしています。無効にするには`./bin/install --no-telemetry`でインストールするか、稼働中の環境では`.env`に`FUTURE_AGI_TELEMETRY_DISABLED=true`を設定します。",
          "秘密情報：ガイドによると、`bin/install` を使わない場合はリポジトリで公開されている既定パスワードが使われ、ClickHouseにはパスワードがなく、8000番と8090番ポートは全インターフェースで待ち受けます。",
          "ローカルモデル：プライベートURLの接続先は `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true` を設定するまで拒否されます。設定すると接続先を追加できる人がそのネットワークに到達できる、とガイドは注意しています。",
          "構成：Standaloneのデータを後から分散構成やKubernetesへ移す公式な方法は、ガイドに示されていません。"
        ]
      },
      overview: {
        id: "what-is-future-agi",
        title: "Future AGIとは",
        content: [
          "**Future AGIは、エージェントの追跡、実行の評価、模擬ユーザー、失敗の修正を一巡させる、自前運用できる基盤です。** 開発元はFuture AGI, Inc.で、[利用規約](https://futureagi.com/terms/)の準拠法はデラウェア州法です。",
          "traceAIというSDKが、Python、TypeScript、Java、Go、C#のアプリからOpenTelemetryデータを送ります。ゲートウェイはOpenAI互換の窓口で複数の事業者に接続します。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**自前運用はGitHubリポジトリから始め、Docker 24以降とCompose 2.24以降が必要です。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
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
        note: "バージョン1.68.3は2026年12月28日付で、コミットは2027年1月1日まで続いています。クラウド料金は[料金ページ](https://futureagi.com/pricing/)を2026年12月25日に確認したものです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      setup: {
        id: "setup",
        title: "Future AGIの導入手順",
        content: [
          "**順序は[README](https://github.com/future-agi/future-agi#readme)と[インストールガイド](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md)に沿っています。**"
        ],
        numberedItems: [
          "Docker 24以降とCompose 2.24以降を入れ、メモリを4 GB（最低3 GB）割り当てます。",
          "`git clone https://github.com/future-agi/future-agi.git`と`cd future-agi`を実行します。",
          "`./bin/install --no-telemetry`を実行します。テレメトリを残すなら`./bin/install`です（Windows：`.\\bin\\install.ps1`）。",
          "初回起動（通常10〜15分）を待ち、http://localhost:3000 でサインインします。",
          "Keysを開き、Add API Keyを選んで2つのキーをコピーします。",
          "`pip install \"fi-instrumentation-otel>=1.5.0\" traceai-openai openai`でSDKを入れ、`FI_BASE_URL=http://localhost:8000`と`FI_TRACES_URL=http://localhost:4318`を設定し、`fi-instrument python app.py`でアプリを起動します。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**予約エージェントを模擬する。** 模擬ユーザーが通話し、予約が有効なのに取り消したと答えると不合格になります。",
          "**実際のトレースを採点する。** 記録した実行に、幻覚、根拠への忠実さ、個人情報の組み込み評価をかけます。",
          "**ローカルモデルを使う。** `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`を設定し、`OLLAMA_HOST=0.0.0.0`でOllamaを起動して`http://host.docker.internal:11434/v1`を提供元に追加します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**トレース：**モデル呼び出し、ツール呼び出し、エージェントの手順をトークン、費用、遅延とともに記録します。",
          "**評価：**開発元は130以上の組み込み評価を挙げ、自然文やコードで独自の評価も作れます。",
          "**シミュレーション：**模擬ユーザーがテキストや音声のシナリオでエージェントを試します。",
          "**ゲートウェイとガードレール：**経路制御、キャッシュ、予算管理、個人情報やプロンプトインジェクションの検査です。",
          "**プロンプトとデータセット：**版管理できるテンプレートと、ファイルやトレースから作るテスト表です。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとライセンス",
        content: [
          "**READMEによると、自前運用ではトレースとデータは手元のPostgresとClickHouseに残りますが、評価用モデルには送った内容が渡ります。** READMEによると、評価にはOpenAI、Anthropic、Bedrock、Vertex AIの自分のキー、開発元の管理モデル、自分のエンドポイントを使えます。",
          "リポジトリのすべてが無料ではありません。自前運用でError Feed、Insights、Instant eval、TuringとProtectのモデル、Epochを使うにはEnterpriseライセンスキーが必要で、Falcon AIにはEnterpriseプランが必要です。料金ページは自前運用のEnterpriseを年$30,000からとしています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Dockerのメモリ不足。** 対象はPC全体ではなくDockerのVMのメモリです。",
          "**`bin/install`なしでcomposeを起動する。** リポジトリに公開されたパスワードが使われます。",
          "**後で移行できると考える。** StandaloneのデータをDistributedやHelmへ移す公式の方法はありません。",
          "**最初のアカウント作成後にテレメトリを止める。** 導入時に`--no-telemetry`を使います。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合ツールと代替候補",
        itemHeadings: true,
        columns: [
          "ツール",
          "ライセンス",
          "主な違い"
        ],
        rows: [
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
        note: "ライセンスと機能は当サイトの各レビューに基づきます。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "クラウドアカウントなしで使えますか。",
            a: "使えます。READMEはlocalhost:3000に独自の管理者アカウントを持つDocker導入を説明しており、SDKの接続先を自分の環境にします。"
          },
          {
            q: "言語モデルは付属しますか。",
            a: "トレースには不要です。モデルによる採点には自分のキー、開発元のホスト型モデル、または自分のサーバーが必要です。"
          },
          {
            q: "初回起動はどのくらいかかりますか。",
            a: "READMEは通常10～15分、最小構成で最大20分としています。導入ガイドは低速な環境では30分を超える場合があるとしています。"
          },
          {
            q: "Windowsにも導入できますか。",
            a: "READMEにDocker上で動くPowerShell用インストーラーがあります。"
          },
          {
            q: "自前運用のFuture AGIは開発元に何を送りますか。",
            a: "READMEによると、導入テレメトリは初期状態で有効です。オーナー、管理者、スタッフのメールアドレスとドメインを含む登録を一度送り、その後は利用件数を送ります。トレース、プロンプト、応答、データセット、APIキーは送らないとしています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "トレース、評価、シミュレーション、ゲートウェイを一式で自前運用し、Dockerサービスを管理できるチームに向きます。アカウントのメールを社外に出せない場合は先にテレメトリを無効にし、Enterpriseキーが必要な機能を確認してください。リクエスト記録だけでよければ、より小さなツールを選ぶ方法があります。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[README](https://github.com/future-agi/future-agi#readme) — 機能、テレメトリ、ライセンス（2026年12月25日確認）",
          "[README (ja)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.ja.md) — 機能、テレメトリ、ライセンス（2026年12月25日確認）",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — 要件、秘密情報、ローカルモデル",
          "[Pricing](https://futureagi.com/pricing/) — クラウドと自前運用の料金",
          "[Release v1.68.3](https://github.com/future-agi/future-agi/releases/tag/v1.68.3) — バージョンと日付",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — ライセンスの区分とテレメトリ項目"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Langfuse レビュー](/ja/power-local-llm/langfuse-review) — トレース、評価、プロンプト管理。企業向け部分は別ライセンス",
          "[Arize Phoenix レビュー](/ja/power-local-llm/phoenix-review) — pipで導入可能。ログインは有効化するまでオフ",
          "[Opik レビュー](/ja/power-local-llm/opik-review) — Comet製。自前運用版にはユーザー管理がない",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。"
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
    theme: "Local AI Agents & Tool Use",
    title: "Future AGI 评测：用模拟用户检验 AI 代理",
    seoTitle: "Future AGI 评测：用模拟用户检验 AI 代理",
    intro: "Future AGI 是用于追踪、评分和检验 AI 代理的平台，可以用 Docker 自行运行，也可以使用云服务。",
    metaDescription: "Future AGI 让模拟用户用文字或语音与你的 AI 代理对话，并为每次通话评分。Apache 2.0 核心，可用 Docker 自托管，附安装步骤。",
    twitterDescription: "Future AGI 让模拟用户用文字或语音与你的 AI 代理对话，并为每次通话评分。Apache 2.0 核心，可用 Docker 自托管，附安装步骤。",
    audience: "想了解自托管的 Future AGI 会向外发送什么、需要什么环境以及哪些功能收费的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Future AGI 评测",
    targetKeywords: [
      "future agi 评测",
      "future agi 自托管",
      "future agi 遥测",
      "llm 追踪 私有部署"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据其 README，Future AGI 让带有人设的模拟用户用文字或语音与你的 AI 代理对话，并按目标逐项为每次通话评分。** 开源核心还能追踪运行过程，内置 130 多个评估器和一个网关，可用 Docker 自托管。自托管默认发送遥测数据（包括管理员账号的邮箱地址），请在创建首个账号前决定。",
    quickAnswerTop: {
      zh: {
        question: "Future AGI 能在真实用户之前检验我的代理吗？",
        answer: "可以。据 README，模拟用户会用文字或语音场景与你的代理对话，每次通话都会评分。",
        bullets: [
          "核心为 Apache 2.0；`ee/` 代码另有许可。",
          "遥测默认开启；安装时加 `--no-telemetry` 可关闭。",
          "Standalone 部署：2 个 vCPU、4 GB Docker 内存。"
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
        label: "安装 Future AGI 之前",
        anchor: "before-you-install"
      },
      {
        label: "Future AGI 是什么?",
        anchor: "what-is-future-agi"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装和设置 Future AGI",
        anchor: "setup"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "功能",
        anchor: "key-features"
      },
      {
        label: "数据流向与许可证",
        anchor: "privacy"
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
            text: "Future AGI 记录 AI 智能体的行为、给每次运行打分,并用模拟重现失败场景,还带有检查模型流量的网关。"
          },
          {
            type: "plain-terms",
            text: "它是给调用大语言模型的软件用的记录本和测试台,一台机器即可部署。"
          }
        ],
        items: [
          "最新版本 v1.68.3，日期为 2026 年 12 月 28 日。",
          "核心采用 Apache 2.0;`ee/` 目录中的代码另受企业许可证约束。",
          "Standalone 模式要求 2 个 vCPU 和 4 GB Docker 内存。",
          "用 Ollama 或 vLLM 自行运行的模型可作为提供商添加到网关。"
        ],
        callouts: [
          {
            type: "note",
            text: "我们未实际上手使用。本文依据代码库和网站（2027 年 1 月 1 日查阅；云端价格为 2026 年 12 月 25 日）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Future AGI 之前",
        content: "**放入真实数据前,有几项设置需要先做决定。**",
        items: [
          "遥测:README 和[安装指南](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md)都说明默认开启。两者对关闭后的描述不一致:README 称关闭后仍会发送一次不含邮箱的注册,指南称读取该设置的容器不发送任何内容。要关闭遥测，可用 `./bin/install --no-telemetry` 安装，或在运行中的实例的 `.env` 里设置 `FUTURE_AGI_TELEMETRY_DISABLED=true`。",
          "密钥:指南称,若不使用 `bin/install`,compose 文件会退回到仓库中公开的默认密码,ClickHouse 没有密码,8000 和 8090 端口监听所有网络接口。",
          "本地模型:私有网络的提供商地址默认被拒绝,需设置 `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`;指南提醒,之后能添加提供商的人即可访问这些网络。",
          "部署模式:指南没有给出把 Standalone 数据迁移到分布式或 Kubernetes 版本的受支持方法。"
        ]
      },
      overview: {
        id: "what-is-future-agi",
        title: "Future AGI 是什么?",
        content: [
          "**Future AGI 是可自托管的平台,覆盖追踪智能体、评估运行结果、模拟用户和修复故障的完整循环。** 开发方为 Future AGI, Inc.,其[服务条款](https://futureagi.com/terms/)适用美国特拉华州法律。",
          "名为 traceAI 的 SDK 可从 Python、TypeScript、Java、Go 和 C# 应用发送 OpenTelemetry 数据。网关提供兼容 OpenAI 的统一接口,对接多家模型提供商。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**自托管从 GitHub 仓库开始,需要 Docker 24 以上和 Compose 2.24 以上。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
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
        note: "1.68.3 版日期为 2026 年 12 月 28 日，提交持续到 2027 年 1 月 1 日。云端价格来自[价格页面](https://futureagi.com/pricing/)，2026 年 12 月 25 日查阅。"
      },
      setup: {
        id: "setup",
        title: "如何安装和设置 Future AGI",
        content: [
          "**步骤依据 [README](https://github.com/future-agi/future-agi#readme) 和[安装指南](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md)。**"
        ],
        numberedItems: [
          "安装 Docker 24 或更新版本及 Compose 2.24 或更新版本，分配 4 GB 内存（最低 3 GB）。",
          "运行 `git clone https://github.com/future-agi/future-agi.git` 和 `cd future-agi`。",
          "运行 `./bin/install --no-telemetry`；若保留遥测则运行 `./bin/install`（Windows：`.\\bin\\install.ps1`）。",
          "等待首次启动（通常 10 到 15 分钟），在 http://localhost:3000 登录。",
          "打开 Keys，选择 Add API Key，复制两个密钥。",
          "用 `pip install \"fi-instrumentation-otel>=1.5.0\" traceai-openai openai` 安装 SDK，设置 `FI_BASE_URL=http://localhost:8000` 和 `FI_TRACES_URL=http://localhost:4318`，用 `fi-instrument python app.py` 启动应用。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**模拟订票代理。** 让模拟用户与它对话；预订仍有效却说已取消，即判为不通过。",
          "**给真实追踪记录评分。** 对已记录的运行应用幻觉、依据忠实度或个人信息等内置评估。",
          "**使用本地模型。** 设置 `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`，以 `OLLAMA_HOST=0.0.0.0` 启动 Ollama，并把 `http://host.docker.internal:11434/v1` 添加为提供商。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        items: [
          "**追踪:**记录模型调用、工具调用和智能体步骤,包括 token 数、费用和延迟。",
          "**评估:**厂商称内置 130 多项评估,也可用自然语言或代码自定义。",
          "**模拟:**由模拟用户用文字或语音场景测试你的智能体。",
          "**网关与护栏:**路由、缓存、预算,以及对个人信息和提示词注入的检查。",
          "**提示词与数据集:**带版本管理的模板,以及从文件或追踪记录生成的测试表。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与许可证",
        content: [
          "**据 README,自托管时追踪记录和数据集保存在自己的 Postgres 和 ClickHouse 中,但评判模型会收到你发给它的内容。** README 称评估可使用你自己的 OpenAI、Anthropic、Bedrock 或 Vertex AI 密钥、厂商托管模型,或自己的接口。",
          "仓库中的内容并非全部免费。自托管时使用 Error Feed、Insights、Instant eval、Turing 与 Protect 模型以及 Epoch 需要企业许可证密钥,Falcon AI 助手需要企业套餐。定价页面列出的自托管企业版起价为每年 $30,000。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**Docker 内存不足。** 限制来自 Docker 虚拟机的内存，而不是整台电脑。",
          "**不经 `bin/install` 直接启动 compose 文件。** 会使用代码库中公开的默认密码。",
          "**指望以后迁移。** 没有受支持的方法把 Standalone 数据迁到 Distributed 或 Helm。",
          "**创建首个账号后才关闭遥测。** 请在安装时使用 `--no-telemetry`。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "同类工具与替代方案",
        itemHeadings: true,
        columns: [
          "工具",
          "许可证",
          "主要区别"
        ],
        rows: [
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
        note: "许可和功能信息来自本站对各工具的评测。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "不注册云账户能用吗?",
            a: "可以。README 介绍了用 Docker 安装、在 localhost:3000 使用独立管理员账户的方式,再把 SDK 指向自己的实例。"
          },
          {
            q: "是否自带大语言模型?",
            a: "追踪功能不需要模型。用模型打分则需要自己的密钥、厂商托管模型或自建服务器。"
          },
          {
            q: "首次启动要多久?",
            a: "README 称通常 10 到 15 分钟,最低配置最长 20 分钟;安装指南称较慢的主机可能超过半小时。"
          },
          {
            q: "能在 Windows 上安装吗?",
            a: "README 提供基于 Docker 运行的 PowerShell 安装脚本。"
          },
          {
            q: "自托管的 Future AGI 会向厂商发送什么?",
            a: "README 称部署遥测默认开启:先发送一次注册信息,包含所有者、管理员和员工账户的邮箱地址及域名,之后定期发送使用计数。README 称追踪记录、提示词、回复、数据集和 API 密钥从不发送。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Future AGI 适合希望把追踪、评估、模拟和网关整合在一套自托管系统中、并能维护 Docker 服务的团队。如果账户邮箱不能离开内网,请先关闭遥测,再确认哪些功能需要企业密钥;若只需请求日志,可以选更轻量的工具。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[README](https://github.com/future-agi/future-agi#readme) — 功能、遥测与许可证,查阅于 2026年12月25日",
          "[README (zh)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.zh-CN.md) — 功能、遥测与许可证,查阅于 2026年12月25日",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — 环境要求、密钥与本地模型",
          "[Pricing](https://futureagi.com/pricing/) — 云服务与自托管价格",
          "[Release v1.68.3](https://github.com/future-agi/future-agi/releases/tag/v1.68.3) — 版本与日期",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — 许可证划分与遥测字段"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Langfuse 介绍](/zh/power-local-llm/langfuse-review) — 追踪、评估与提示词管理；企业功能单独授权",
          "[Arize Phoenix 介绍](/zh/power-local-llm/phoenix-review) — 可用 pip 安装；登录功能需手动开启",
          "[Opik 介绍](/zh/power-local-llm/opik-review) — 由 Comet 开发；自托管版没有用户管理",
          "[本地 LLM 软件目录](/zh/directory) — 完整的本地 AI 工具清单。"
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
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة Future AGI: مستخدمون محاكَون أمام وكيلك الذكي",
    seoTitle: "مراجعة Future AGI: مستخدمون محاكَون",
    intro: "Future AGI منصة لتتبع وكلاء الذكاء الاصطناعي وتقييمهم وفحصهم، تشغّلها بنفسك عبر Docker أو تستخدمها سحابيًا.",
    metaDescription: "يضع Future AGI مستخدمين محاكَين، نصًا أو صوتًا، أمام وكيلك الذكي ويقيّم كل مكالمة. نواة Apache 2.0 مع Docker وخطوات الإعداد.",
    twitterDescription: "يضع Future AGI مستخدمين محاكَين، نصًا أو صوتًا، أمام وكيلك الذكي ويقيّم كل مكالمة. نواة Apache 2.0 مع Docker وخطوات الإعداد.",
    audience: "المطورون الذين يريدون معرفة ما ترسله نسخة Future AGI ذاتية الاستضافة، وما تحتاجه، وأي الميزات مدفوعة.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Future AGI",
    targetKeywords: [
      "مراجعة future agi",
      "future agi استضافة ذاتية",
      "future agi القياس عن بعد",
      "تتبع llm ذاتي الاستضافة"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**بحسب README، يضع Future AGI مستخدمين محاكَين، نصًا أو صوتًا ولكل منهم شخصية، أمام وكيلك الذكي ويقيّم كل مكالمة هدفًا بهدف.** وتتبّع نواته المفتوحة المصدر عمليات التشغيل، وتضم أكثر من 130 تقييمًا مدمجًا وبوابة، ويمكن استضافتها ذاتيًا عبر Docker. ترسل التثبيتات الذاتية القياس عن بُعد افتراضيًا، ومنه عناوين البريد الإلكتروني لحسابات المسؤولين، فقرّر بشأنه قبل إنشاء أول حساب.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع Future AGI فحص وكيلي قبل المستخدمين الحقيقيين؟",
        answer: "نعم. بحسب README، ينفّذ مستخدمون محاكَون سيناريوهات نصية أو صوتية أمام وكيلك، وتُقيَّم كل مكالمة.",
        bullets: [
          "النواة برخصة Apache 2.0، وشيفرة `ee/` برخصة منفصلة.",
          "القياس عن بُعد مفعّل افتراضيًا؛ ثبّت بـ `--no-telemetry` لإيقافه.",
          "إعداد Standalone: ‏2 vCPU و4 GB لذاكرة Docker."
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
        label: "قبل تثبيت Future AGI",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Future AGI؟",
        anchor: "what-is-future-agi"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Future AGI",
        anchor: "setup"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "تدفق البيانات والترخيص",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "أدوات مشابهة وبدائل",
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
            text: "تسجل Future AGI ما يفعله وكيل الذكاء الاصطناعي وتقيّم التشغيلات وتعيد إنتاج الإخفاقات بالمحاكاة، مع بوابة تفحص حركة النماذج."
          },
          {
            type: "plain-terms",
            text: "إنها سجل ومنصة اختبار للبرامج التي تستدعي النماذج اللغوية، ويمكن تشغيلها على جهاز واحد."
          }
        ],
        items: [
          "أحدث إصدار v1.68.3 بتاريخ 28 ديسمبر 2026.",
          "النواة بترخيص Apache 2.0، أما شيفرة مجلدات `ee/` فلها ترخيص مؤسسات منفصل.",
          "يتطلب وضع Standalone معالجين افتراضيين و4 GB من ذاكرة Docker.",
          "يمكن إضافة النماذج التي تشغّلها عبر Ollama أو vLLM إلى البوابة كمزوّدين."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عمليًا. تستند المراجعة إلى المستودع والموقع، وقد قُرئا في 1 يناير 2027 (أسعار السحابة في 25 ديسمبر 2026)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Future AGI",
        content: "**هناك إعدادات ينبغي حسمها قبل إدخال بيانات حقيقية.**",
        items: [
          "القياس عن بُعد: يصفه README و[دليل التثبيت](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) بأنه مفعّل افتراضياً، لكنهما يختلفان بشأن إيقافه: يقول README إن تسجيلاً واحداً بلا عناوين بريد يُرسل رغم ذلك، ويقول الدليل إن الحاويات التي تقرأ الإعداد لا ترسل شيئاً. لإيقافه، ثبّت باستخدام `./bin/install --no-telemetry` أو اضبط `FUTURE_AGI_TELEMETRY_DISABLED=true` في `.env` على تثبيت قيد التشغيل.",
          "الأسرار: بحسب الدليل، من دون `bin/install` تعود ملفات compose إلى كلمات مرور منشورة في المستودع، ولا كلمة مرور لـ ClickHouse، ويستمع المنفذان 8000 و8090 على كل الواجهات.",
          "النماذج المحلية: تُرفض عناوين المزوّدين الخاصة حتى تضبط `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`، ويحذّر الدليل من أن من يستطيع إضافة مزوّد يصل حينها إلى تلك الشبكات.",
          "وضع النشر: لا يذكر الدليل طريقة مدعومة لنقل بيانات Standalone لاحقاً إلى النسخة الموزعة أو Kubernetes."
        ]
      },
      overview: {
        id: "what-is-future-agi",
        title: "ما هو Future AGI؟",
        content: [
          "**Future AGI منصة قابلة للاستضافة الذاتية تغطي دورة تتبع الوكيل وتقييم تشغيلاته ومحاكاة المستخدمين وإصلاح الإخفاقات.** تطورها شركة Future AGI, Inc.، وتخضع [شروطها](https://futureagi.com/terms/) لقانون ولاية ديلاوير.",
          "ترسل حزم التطوير traceAI بيانات OpenTelemetry من تطبيقات Python وTypeScript وJava وGo وC#. وتوفر البوابة نقطة وصول واحدة متوافقة مع OpenAI لعدة مزوّدين."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**تبدأ الاستضافة الذاتية من مستودع GitHub وتتطلب Docker 24 أو أحدث مع Compose 2.24 أو أحدث.**"
        ],
        columns: [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        rows: [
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
        note: "الإصدار 1.68.3 بتاريخ 28 ديسمبر 2026، واستمرت التعديلات حتى 1 يناير 2027. أسعار السحابة من [صفحة الأسعار](https://futureagi.com/pricing/)، وقد قُرئت في 25 ديسمبر 2026."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Future AGI",
        content: [
          "**يتبع الترتيب [README](https://github.com/future-agi/future-agi#readme) و[دليل التثبيت](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md).**"
        ],
        numberedItems: [
          "ثبّت Docker 24 أو أحدث مع Compose 2.24 أو أحدث وخصّص له 4 GB من الذاكرة (3 GB على الأقل).",
          "نفّذ `git clone https://github.com/future-agi/future-agi.git` ثم `cd future-agi`.",
          "شغّل `./bin/install --no-telemetry`، أو `./bin/install` للإبقاء على القياس عن بُعد (Windows: ‏`.\\bin\\install.ps1`).",
          "انتظر التشغيل الأول، وعادةً 10 إلى 15 دقيقة، ثم سجّل الدخول على http://localhost:3000.",
          "افتح Keys واختر Add API Key وانسخ المفتاحين.",
          "ثبّت الحزمة بـ `pip install \"fi-instrumentation-otel>=1.5.0\" traceai-openai openai` واضبط `FI_BASE_URL=http://localhost:8000` و`FI_TRACES_URL=http://localhost:4318` وشغّل تطبيقك بـ `fi-instrument python app.py`."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**محاكاة وكيل حجوزات.** يتصل به مستخدمون محاكَون؛ فإن قال إن الحجز أُلغي وهو ما زال فعّالًا رسب في الفحص.",
          "**تقييم الآثار الحقيقية.** طبّق التقييمات المدمجة (الهلوسة والالتزام بالمصادر والبيانات الشخصية) على عمليات مسجّلة.",
          "**استخدام نموذج محلي.** اضبط `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true` وشغّل Ollama مع `OLLAMA_HOST=0.0.0.0` وأضف `http://host.docker.internal:11434/v1` مزوّدًا."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        items: [
          "**التتبع:** استدعاءات النماذج والأدوات وخطوات الوكيل مع الرموز والتكلفة وزمن الاستجابة.",
          "**التقييم:** تذكر الشركة أكثر من 130 تقييماً مدمجاً، إضافة إلى تقييماتك بلغة عادية أو برمجياً.",
          "**المحاكاة:** مستخدمون محاكَون ينفذون سيناريوهات نصية أو صوتية مع وكيلك.",
          "**البوابة وحواجز الحماية:** توجيه وتخزين مؤقت وميزانيات وفحص للبيانات الشخصية وحقن الأوامر.",
          "**الأوامر ومجموعات البيانات:** قوالب بإصدارات وجداول اختبار من الملفات أو التتبعات."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والترخيص",
        content: [
          "**بحسب README، عند الاستضافة الذاتية تبقى التتبعات والبيانات في Postgres وClickHouse لديك، لكن نماذج التقييم تتلقى ما ترسله إليها.** بحسب README تعمل التقييمات بمفتاحك لدى OpenAI أو Anthropic أو Bedrock أو Vertex AI، أو بنماذج الشركة المُدارة، أو بنقطة وصولك.",
          "ليس كل ما في المستودع مجانياً. تتطلب Error Feed وInsights وInstant eval ونماذج Turing وProtect وEpoch مفتاح ترخيص مؤسسات في التثبيت الذاتي، ويتطلب المساعد Falcon AI خطة مؤسسات. وتعرض صفحة الأسعار نسخة المؤسسات ذاتية الاستضافة ابتداءً من $30,000 سنوياً."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**ذاكرة Docker غير كافية.** المعتبر هو ذاكرة الآلة الافتراضية لـ Docker لا ذاكرة الجهاز.",
          "**تشغيل ملفات compose دون `bin/install`.** تعود عندها إلى كلمات مرور منشورة في المستودع.",
          "**الاعتماد على النقل لاحقًا.** لا طريقة مدعومة لنقل بيانات Standalone إلى Distributed أو Helm.",
          "**إيقاف القياس عن بُعد بعد أول حساب.** استخدم `--no-telemetry` عند التثبيت."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "أدوات مشابهة وبدائل",
        itemHeadings: true,
        columns: [
          "الأداة",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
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
        note: "الرخصة والميزات من مراجعة كل أداة في هذا الموقع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل تعمل Future AGI بلا حساب سحابي؟",
            a: "نعم. يصف README تثبيتاً عبر Docker بحساب مشرف خاص على localhost:3000، ثم توجّه حزمة التطوير إلى نسختك."
          },
          {
            q: "هل تتضمن نموذجاً لغوياً؟",
            a: "التتبع لا يحتاج إلى نموذج. أما التقييم بنموذج فيتطلب مفتاحك أو نموذجاً تستضيفه الشركة أو خادمك."
          },
          {
            q: "كم يستغرق التشغيل الأول؟",
            a: "بحسب README من 10 إلى 15 دقيقة عادة وحتى 20 على الحد الأدنى من العتاد، ويذكر الدليل أن الأجهزة البطيئة قد تتجاوز نصف ساعة."
          },
          {
            q: "هل يمكن تثبيتها على Windows؟",
            a: "يوفر README مثبّت PowerShell يعمل عبر Docker."
          },
          {
            q: "ماذا ترسل نسخة Future AGI ذاتية الاستضافة إلى الشركة؟",
            a: "بحسب README، القياس عن بُعد مفعّل افتراضياً: تسجيل واحد يتضمن عناوين البريد ونطاقاتها لحسابات المالك والمشرفين والموظفين، ثم أعداد الاستخدام. ويقول إن التتبعات والأوامر والردود ومجموعات البيانات ومفاتيح API لا تُرسل أبداً."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "تناسب Future AGI الفرق التي تريد التتبع والتقييم والمحاكاة والبوابة في منظومة واحدة ذاتية الاستضافة وتستطيع تشغيل خدمات Docker. أوقف القياس عن بُعد أولاً إذا كان بريد الحسابات يجب ألا يغادر شبكتك، وتحقق مما يقع خلف مفتاح المؤسسات، واختر أداة أصغر إن كانت سجلات الطلبات تكفيك."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/future-agi/future-agi#readme) — الميزات والقياس عن بُعد والتراخيص، قُرئ في 25 ديسمبر 2026",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — المتطلبات والأسرار والنماذج المحلية",
          "[Pricing](https://futureagi.com/pricing/) — أسعار السحابة والاستضافة الذاتية",
          "[Release v1.68.3](https://github.com/future-agi/future-agi/releases/tag/v1.68.3) — الإصدار والتاريخ",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — تقسيم التراخيص وحقول القياس عن بُعد"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Langfuse](/ar/power-local-llm/langfuse-review) — التتبع والتقييم وإدارة الأوامر؛ أجزاء المؤسسات بترخيص منفصل",
          "[مراجعة Arize Phoenix](/ar/power-local-llm/phoenix-review) — يُثبَّت عبر pip، وتسجيل الدخول معطّل حتى تفعّله",
          "[مراجعة Opik](/ar/power-local-llm/opik-review) — من Comet؛ النسخة ذاتية الاستضافة بلا إدارة مستخدمين",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Local AI Agents & Tool Use",
    title: "Future AGI 리뷰: 모의 사용자로 AI 에이전트 검증하기",
    seoTitle: "Future AGI 리뷰: 모의 사용자로 에이전트 검증",
    intro: "Future AGI는 AI 에이전트를 추적·채점·검증하는 플랫폼으로, Docker로 직접 운영하거나 클라우드로 사용할 수 있습니다.",
    metaDescription: "Future AGI는 텍스트나 음성의 모의 사용자를 AI 에이전트와 대화시키고 모든 통화를 채점합니다. Apache 2.0 코어, Docker 설치 방법.",
    twitterDescription: "Future AGI는 텍스트나 음성의 모의 사용자를 AI 에이전트와 대화시키고 모든 통화를 채점합니다. Apache 2.0 코어, Docker 설치 방법.",
    audience: "자체 호스팅한 Future AGI가 무엇을 외부로 보내는지, 무엇이 필요한지, 어떤 기능이 유료인지 알고 싶은 개발자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Future AGI 리뷰",
    targetKeywords: [
      "future agi 리뷰",
      "future agi 셀프호스팅",
      "future agi 텔레메트리",
      "llm 트레이싱 자체 구축"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**README에 따르면 Future AGI는 페르소나를 가진 모의 사용자가 텍스트나 음성으로 AI 에이전트와 대화하게 하고 모든 통화를 목표별로 채점합니다.** 오픈 소스 코어는 실행 추적, 130개가 넘는 내장 평가, 게이트웨이도 제공하며 Docker로 셀프 호스팅할 수 있습니다. 셀프 호스팅은 기본적으로 관리자 계정의 이메일 주소를 포함한 텔레메트리를 보내므로 첫 계정을 만들기 전에 결정하세요.",
    quickAnswerTop: {
      ko: {
        question: "실제 사용자보다 먼저 Future AGI로 에이전트를 검증할 수 있나요?",
        answer: "네. README에 따르면 모의 사용자가 텍스트나 음성 시나리오를 에이전트에 실행하고 모든 통화가 채점됩니다.",
        bullets: [
          "코어는 Apache 2.0, `ee/` 코드는 별도 라이선스.",
          "텔레메트리는 기본 활성화, `--no-telemetry`로 끕니다.",
          "Standalone 구성: 2 vCPU, Docker 메모리 4 GB."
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
        label: "Future AGI 설치 전에 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "Future AGI란?",
        anchor: "what-is-future-agi"
      },
      {
        label: "설치 및 이용",
        anchor: "get-it"
      },
      {
        label: "Future AGI 설치와 설정 방법",
        anchor: "setup"
      },
      {
        label: "활용 예시",
        anchor: "usage"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 라이선스",
        anchor: "privacy"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "비슷한 도구와 대안",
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
            text: "Future AGI는 AI 에이전트의 동작을 기록해 채점하고 실패 사례를 시뮬레이션으로 재현하며, 모델 트래픽을 검사하는 게이트웨이를 갖추고 있습니다."
          },
          {
            type: "plain-terms",
            text: "언어 모델을 호출하는 소프트웨어를 위한 기록장이자 시험대이며, 컴퓨터 한 대에 설치할 수 있습니다."
          }
        ],
        items: [
          "최신 버전 v1.68.3, 2026년 12월 28일.",
          "코어는 Apache 2.0이며 `ee/` 폴더의 코드는 별도 Enterprise 라이선스입니다.",
          "Standalone 구성은 vCPU 2개와 Docker 메모리 4 GB를 요구합니다.",
          "Ollama나 vLLM으로 직접 실행하는 모델을 게이트웨이 공급자로 추가할 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. 저장소와 웹사이트를 2027년 1월 1일에 확인해 작성했습니다(클라우드 가격은 2026년 12월 25일)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Future AGI 설치 전에 확인할 점",
        content: "**실제 데이터를 넣기 전에 다음 설정을 먼저 확인하세요.**",
        items: [
          "원격 측정: README와 [설치 안내서](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) 모두 기본으로 켜져 있다고 설명합니다. 끈 뒤의 동작 설명은 서로 다릅니다. README는 이메일 없는 등록이 한 번 전송된다고 하고, 안내서는 설정을 읽는 컨테이너는 아무것도 보내지 않는다고 합니다. 끄려면 `./bin/install --no-telemetry`로 설치하거나, 실행 중인 설치에서는 `.env`에 `FUTURE_AGI_TELEMETRY_DISABLED=true`를 설정하세요.",
          "비밀 값: 안내서에 따르면 `bin/install` 없이 실행하면 저장소에 공개된 기본 비밀번호가 쓰이고, ClickHouse는 비밀번호가 없으며, 8000번과 8090번 포트는 모든 인터페이스에서 대기합니다.",
          "로컬 모델: 사설 공급자 URL은 `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`를 설정하기 전까지 거부됩니다. 설정하면 공급자를 추가할 수 있는 사람이 해당 네트워크에 접근할 수 있다고 안내서는 경고합니다.",
          "배포 방식: Standalone 데이터를 나중에 분산형이나 Kubernetes 구성으로 옮기는 지원 방법은 안내서에 없습니다."
        ]
      },
      overview: {
        id: "what-is-future-agi",
        title: "Future AGI란?",
        content: [
          "**Future AGI는 에이전트 추적, 실행 평가, 가상 사용자 시뮬레이션, 실패 수정의 순환을 다루는 자체 호스팅 가능한 플랫폼입니다.** 개발사는 Future AGI, Inc.이며 [약관](https://futureagi.com/terms/)의 준거법은 델라웨어주 법입니다.",
          "traceAI라는 SDK가 Python, TypeScript, Java, Go, C# 애플리케이션에서 OpenTelemetry 데이터를 보냅니다. 게이트웨이는 OpenAI 호환 단일 엔드포인트로 여러 모델 공급자를 연결합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 및 이용",
        content: [
          "**자체 호스팅은 GitHub 저장소에서 시작하며 Docker 24 이상과 Compose 2.24 이상이 필요합니다.**"
        ],
        columns: [
          "항목",
          "이용 방법"
        ],
        rows: [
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
        note: "1.68.3 버전은 2026년 12월 28일자이며 커밋은 2027년 1월 1일까지 이어졌습니다. 클라우드 가격은 [가격 페이지](https://futureagi.com/pricing/)를 2026년 12월 25일에 확인한 것입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "Future AGI 설치와 설정 방법",
        content: [
          "**순서는 [README](https://github.com/future-agi/future-agi#readme)와 [설치 안내](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md)를 따릅니다.**"
        ],
        numberedItems: [
          "Docker 24 이상과 Compose 2.24 이상을 설치하고 메모리 4 GB(최소 3 GB)를 할당합니다.",
          "`git clone https://github.com/future-agi/future-agi.git`과 `cd future-agi`를 실행합니다.",
          "`./bin/install --no-telemetry`를 실행합니다. 텔레메트리를 유지하려면 `./bin/install`입니다(Windows: `.\\bin\\install.ps1`).",
          "첫 실행(보통 10~15분)을 기다린 뒤 http://localhost:3000 에 로그인합니다.",
          "Keys를 열고 Add API Key를 선택해 두 키를 복사합니다.",
          "`pip install \"fi-instrumentation-otel>=1.5.0\" traceai-openai openai`로 SDK를 설치하고 `FI_BASE_URL=http://localhost:8000`, `FI_TRACES_URL=http://localhost:4318`을 설정한 뒤 `fi-instrument python app.py`로 앱을 실행합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예시",
        items: [
          "**예약 에이전트 모의 실행.** 모의 사용자가 통화하며, 예약이 유효한데 취소됐다고 답하면 실패입니다.",
          "**실제 트레이스 채점.** 기록된 실행에 환각, 근거 충실도, 개인정보 같은 내장 평가를 적용합니다.",
          "**로컬 모델 사용.** `AGENTCC_ALLOW_PRIVATE_PROVIDER_URLS=true`를 설정하고 `OLLAMA_HOST=0.0.0.0`으로 Ollama를 실행한 뒤 `http://host.docker.internal:11434/v1`을 제공업체로 추가합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        items: [
          "**트레이싱:** 모델 호출, 도구 호출, 에이전트 단계를 토큰, 비용, 지연 시간과 함께 기록합니다.",
          "**평가:** 개발사는 내장 평가 130개 이상을 내세우며, 일상 언어나 코드로 직접 만들 수도 있습니다.",
          "**시뮬레이션:** 가상 사용자가 텍스트나 음성 시나리오로 에이전트를 시험합니다.",
          "**게이트웨이와 가드레일:** 라우팅, 캐싱, 예산 관리, 개인정보와 프롬프트 인젝션 검사를 제공합니다.",
          "**프롬프트와 데이터세트:** 버전 관리되는 템플릿과 파일이나 트레이스로 만든 시험 표를 제공합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 라이선스",
        content: [
          "**README에 따르면 자체 호스팅에서는 트레이스와 데이터세트가 자신의 Postgres와 ClickHouse에 남지만, 평가 모델은 보낸 내용을 전달받습니다.** README에 따르면 평가는 자신의 OpenAI, Anthropic, Bedrock, Vertex AI 키나 개발사의 관리형 모델, 자신의 엔드포인트로 실행합니다.",
          "저장소의 모든 기능이 무료는 아닙니다. 자체 호스팅에서 Error Feed, Insights, Instant eval, Turing·Protect 모델, Epoch를 쓰려면 Enterprise 라이선스 키가, Falcon AI 도우미에는 Enterprise 요금제가 필요합니다. 가격 페이지는 자체 호스팅 Enterprise를 연 $30,000부터로 안내합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Docker 메모리 부족.** 컴퓨터가 아니라 Docker VM의 메모리가 기준입니다.",
          "**`bin/install` 없이 compose 실행.** 저장소에 공개된 비밀번호가 사용됩니다.",
          "**나중에 옮길 수 있다고 기대하기.** Standalone 데이터를 Distributed나 Helm으로 옮기는 지원 방법은 없습니다.",
          "**첫 계정 생성 후 텔레메트리 끄기.** 설치할 때 `--no-telemetry`를 사용하세요."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "비슷한 도구와 대안",
        itemHeadings: true,
        columns: [
          "도구",
          "라이선스",
          "주요 차이"
        ],
        rows: [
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
        note: "라이선스와 기능은 이 사이트의 각 도구 리뷰에 근거합니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "클라우드 계정 없이 쓸 수 있습니까?",
            a: "가능합니다. README는 localhost:3000에 자체 관리자 계정을 두는 Docker 설치를 설명하며, SDK가 자신의 설치를 가리키게 하면 됩니다."
          },
          {
            q: "언어 모델이 포함되어 있습니까?",
            a: "트레이싱에는 필요 없습니다. 모델로 채점하려면 자신의 키, 개발사의 호스팅 모델, 또는 자체 서버가 필요합니다."
          },
          {
            q: "첫 실행은 얼마나 걸립니까?",
            a: "README는 보통 10~15분, 최소 사양에서는 최대 20분이라고 합니다. 설치 안내서는 느린 컴퓨터에서 30분을 넘길 수 있다고 합니다."
          },
          {
            q: "Windows에도 설치할 수 있습니까?",
            a: "README에 Docker를 이용하는 PowerShell 설치 스크립트가 있습니다."
          },
          {
            q: "자체 호스팅한 Future AGI는 개발사에 무엇을 보냅니까?",
            a: "README에 따르면 배포 원격 측정은 기본으로 켜져 있습니다. 소유자, 관리자, 직원 계정의 이메일 주소와 도메인이 담긴 등록 정보를 한 번 보내고 이후 사용량 수치를 보냅니다. 트레이스, 프롬프트, 응답, 데이터세트, API 키는 보내지 않는다고 설명합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Future AGI는 트레이싱, 평가, 시뮬레이션, 게이트웨이를 하나의 자체 호스팅 구성으로 원하고 Docker 서비스를 운영할 수 있는 팀에 맞습니다. 계정 이메일이 내부망을 벗어나면 안 된다면 원격 측정을 먼저 끄고, Enterprise 키가 필요한 기능을 확인하세요. 요청 로그만 필요하다면 더 작은 도구가 낫습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/future-agi/future-agi#readme) — 기능, 원격 측정, 라이선스(2026년 12월 25일 확인)",
          "[README (ko)](https://github.com/future-agi/future-agi/blob/main/docs/readme/README.ko.md) — 기능, 원격 측정, 라이선스(2026년 12월 25일 확인)",
          "[INSTALLATION.md](https://github.com/future-agi/future-agi/blob/main/INSTALLATION.md) — 요구 사항, 비밀 값, 로컬 모델",
          "[Pricing](https://futureagi.com/pricing/) — 클라우드 및 자체 호스팅 가격",
          "[Release v1.68.3](https://github.com/future-agi/future-agi/releases/tag/v1.68.3) — 버전과 날짜",
          "[LICENSE-EE](https://github.com/future-agi/future-agi/blob/main/LICENSE-EE), [.env.example](https://github.com/future-agi/future-agi/blob/main/.env.example) — 라이선스 구분과 원격 측정 항목"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Langfuse 리뷰](/ko/power-local-llm/langfuse-review) — 추적, 평가, 프롬프트 관리. 기업용 부분은 별도 라이선스",
          "[Arize Phoenix 리뷰](/ko/power-local-llm/phoenix-review) — pip로 설치 가능. 로그인은 켜기 전까지 꺼져 있음",
          "[Opik 리뷰](/ko/power-local-llm/opik-review) — Comet 제작. 자체 호스팅 버전에는 사용자 관리가 없음",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
