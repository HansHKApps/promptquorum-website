// MartinLoop Review: what is not finished yet on local models
// Slug: martinloop-review
// Companion to: opencode-review, goose-review, emdash-review, opcode-review
// Sources (all read 2026-12-25, no hands-on testing): martinloop.com (home, install, pricing, faq, about, privacy, terms),
// github.com/Keesan12/martin-loop (README, docs/reference/model-support.md, releases v1.0.0 of 2026-11-27), npm martin-loop 1.0.0.
// Research notes: docs/name-search-facts/martinloop.md. No founder badge.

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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://martinloop.com/",
    "nugget": {
      "angle": "local models",
      "fact": "The home page says full governed workspace editing on the OpenAI-compatible path (hosted and local endpoints) is still being hardened and is not claimed as a finished coding worker.",
      "sourceUrl": "https://martinloop.com/",
      "readDate": "2026-12-25"
    },
    "title": "MartinLoop and Local Models: What Is Not Finished Yet",
    "seoTitle": "MartinLoop and Local Models: What Is Not Finished Yet",
    "intro": "MartinLoop is an open-source command-line tool from [martinloop.com](https://martinloop.com) that wraps coding agents in budget caps, scope limits, verifier checks and run records. This review is based on the official website, the GitHub repository and the published npm package, read on 25 December 2026; PromptQuorum has not installed or tested MartinLoop.",
    "metaDescription": "MartinLoop review: its site does not yet claim local models as a finished coding worker. Telemetry default, Node.js version and cost before you install.",
    "twitterDescription": "MartinLoop review: what its own site says about local models, what the CLI sends by default, what it costs and what to check before installing.",
    "audience": "Developers who run coding agents and want to know whether MartinLoop fits a local-model setup, what it sends off the machine and what it costs.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MartinLoop review",
    "targetKeywords": [
      "martinloop review",
      "martin loop coding agents",
      "martinloop ollama",
      "martinloop local models",
      "martinloop telemetry",
      "martin-loop npm",
      "coding agent budget limit"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MartinLoop governs coding agents such as Claude Code, Codex and Gemini CLI instead of writing code itself.** **If you want it to drive a local model, note that its own site does not yet claim that route as a finished coding worker.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can MartinLoop run on local models?",
        "answer": "Yes, through its OpenAI-compatible engine, which the documentation lists for Ollama, LM Studio and llama.cpp-compatible servers. The maker treats that route as less mature than the three native agent CLIs.",
        "bullets": [
          "The core is free under the Apache 2.0 license.",
          "It runs on macOS, Linux and Windows through Node.js.",
          "Anonymous usage telemetry is on by default, with an opt-out."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is MartinLoop?",
        "anchor": "what-is-martinloop"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Local Models",
        "anchor": "local-models"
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
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "MartinLoop is a command-line layer that keeps a coding agent’s job bounded, checked and recorded."
          },
          {
            "type": "plain-terms",
            "text": "You state the task, a test command and a spending limit; the agent you already use writes the code, and MartinLoop decides whether the run finished, stopped or needs a human."
          }
        ],
        "items": [
          "Current release: version 1.0.0, published on 27 November 2026 on GitHub and npm.",
          "Outcomes: every run ends as VERIFIED, STOPPED or NEEDS REVIEW.",
          "Cost: the command-line tool is free; a hosted dashboard is a paid add-on.",
          "Maker: the project names Ontario, Canada as the governing law of its terms."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on published sources only, read on 25 December 2026. PromptQuorum ran no MartinLoop command, so reliability and savings are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install MartinLoop",
        "content": "**Check the Node.js version and the model route you plan to use before the first governed run.**",
        "items": [
          "Version conflict: the [install page](https://martinloop.com/install) says Node.js 18 or later, but the [npm package](https://www.npmjs.com/package/martin-loop) 1.0.0 requires Node.js 20 or later. Use 20 or later.",
          "Local models: see [Local Models](#local-models) for what that route does and does not do.",
          "Network use: see [Data Flow and Privacy](#privacy) for what is sent by default and how to switch it off.",
          "A green result is narrow: per the maker, VERIFIED means the checks you configured passed, not that the code is correct or safe to merge.",
          "What this page adds: the local-model limit, the privacy wording and four alternatives in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested MartinLoop."
      },
      "overview": {
        "id": "what-is-martinloop",
        "title": "What Is MartinLoop?",
        "content": [
          "**MartinLoop is not another coding agent: it sits around the job that an agent such as Claude Code, Codex CLI or Gemini CLI carries out.** It offers a command-line interface and a Model Context Protocol (MCP) server, and the [repository](https://github.com/Keesan12/martin-loop) publishes the source.",
          "According to the documentation, you set the objective, a verifier command such as your test suite, a budget, an iteration cap and allowed file paths. MartinLoop then tracks attempts and cost, stops runs that hit a limit and keeps a run record with the stop reason.",
          "The [About page](https://martinloop.com/about) names Vakeesan Mahalingam as founder and chief executive and says the project started after an unattended agent run cost 65 US dollars overnight."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**MartinLoop installs with one terminal command and needs Node.js; the documentation lists no graphical installer.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Install and start",
            "How to get it": "`npx -y martin-loop@latest start` (macOS, Linux, Windows)"
          },
          {
            "Option": "Global install",
            "How to get it": "`npm install -g martin-loop`"
          },
          {
            "Option": "Website",
            "How to get it": "[martinloop.com](https://martinloop.com)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/Keesan12/martin-loop), Apache 2.0"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[martinloop.com/privacy](https://martinloop.com/privacy)"
          },
          {
            "Option": "Command-line tool",
            "How to get it": "Free"
          },
          {
            "Option": "Developer Pro",
            "How to get it": "$49 per month: hosted dashboard, cost history, run receipts"
          }
        ],
        "note": "Plans and price per the [pricing page](https://martinloop.com/pricing); Growth is a waitlist and Enterprise is by contact. The hosted dashboard is proprietary. Usage charged by your model provider is separate."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Models",
        "content": [
          "**The maker’s own wording is the key fact for local AI users: \"Full governed workspace editing on this path is being hardened before we promote it, so we do not claim it as a finished coding worker yet.\"** It appears on the [home page](https://martinloop.com) under hosted and local OpenAI-compatible endpoints.",
          "The [model support page](https://github.com/Keesan12/martin-loop/blob/main/docs/reference/model-support.md) describes how that route works: MartinLoop sends a limited snapshot of the repository to the endpoint, accepts only structured text edits inside the allowed paths and then runs your verifier. You select it with `--engine openai` and set `MARTIN_OPENAI_BASE_URL` and `MARTIN_OPENAI_MODEL`."
        ],
        "items": [
          "A server on the same machine, for example Ollama on localhost, needs no API key.",
          "A server on another machine without a key must be authorised explicitly with `MARTIN_OPENAI_AUTH_POSTURE=remote_no_auth`, according to the code of the [published package](https://www.npmjs.com/package/martin-loop).",
          "If you use a key, the same code sends it to a remote server only over HTTPS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Run records are kept locally, but the command-line tool sends anonymous product telemetry unless you opt out.** The [README](https://github.com/Keesan12/martin-loop#telemetry--privacy) says it is enabled by default on a new interactive install and held back until a one-time notice has been shown.",
          "The README lists an installation ID, a session ID, versions, operating system, command category, duration and success or failure as sent data, and says source code, prompts, file paths and secrets are never sent.",
          "The [privacy policy](https://martinloop.com/privacy), dated 4 April 2026, says the core does not send data to MartinLoop servers unless you connect a hosted service or enable an optional integration. That wording does not mention the default telemetry, so go by your own settings.",
          "To switch it off, run `martin telemetry off` or set `DO_NOT_TRACK=1`. Separately, the coding agent underneath still talks to whatever model provider you configured for it."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers already running Claude Code, Codex or Gemini CLI** who want a hard stop on spend and attempts.",
          "**People who leave agents unattended** and want a stop reason and a record to read afterwards.",
          "**Teams with a reliable test command,** because the verifier is what decides the outcome."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Savings.** The website quotes a lower cost on one benchmark task of its own; PromptQuorum did not reproduce it.",
          "**Reliability of the limits.** No run was executed, so stop conditions and rollback evidence are untested.",
          "**Local-model results.** No local model was tried with it."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Type",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[opencode](/power-local-llm/opencode-review)",
            "Type": "Coding agent",
            "Key difference": "Writes the code itself and supports local model providers"
          },
          {
            "Tool": "[goose](/power-local-llm/goose-review)",
            "Type": "Local-first agent",
            "Key difference": "Runs tasks directly and connects to Ollama"
          },
          {
            "Tool": "[Emdash](/power-local-llm/emdash-review)",
            "Type": "Desktop app",
            "Key difference": "Runs several agent CLIs side by side"
          },
          {
            "Tool": "[opcode](/power-local-llm/opcode-review)",
            "Type": "Desktop interface",
            "Key difference": "Sessions and usage tracking for Claude Code"
          }
        ],
        "note": "Based on our reviews and the projects’ own descriptions; none of these was tested against MartinLoop."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I see my loop costs before changing anything?",
            "a": "The README offers `npx -y martin-loop@latest audit`, which reads Claude Code session history on your machine; add `--offline` to skip the public price lookup."
          },
          {
            "q": "Does it replace CI or code review?",
            "a": "No. The maker says existing CI, review tools and security scanners stay in place."
          },
          {
            "q": "Do I need an account?",
            "a": "Not for the command-line tool. An account matters only for the hosted dashboard and team features."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "MartinLoop is worth a try if you already hand jobs to a cloud-backed coding agent and want limits and a record around them. If your plan is a fully local coding setup, wait until the maker claims that route as finished, or start with an agent that runs local models directly. Either way, read the telemetry notice and test on a disposable repository first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[MartinLoop website](https://martinloop.com) — home, install, pricing, FAQ, About and Terms pages, read 25 December 2026.",
          "[Privacy policy](https://martinloop.com/privacy) — dated 4 April 2026.",
          "[GitHub repository](https://github.com/Keesan12/martin-loop) and [releases](https://github.com/Keesan12/martin-loop/releases) — README and documentation, read 25 December 2026.",
          "[npm package](https://www.npmjs.com/package/martin-loop) — version 1.0.0, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[opencode: Review](/power-local-llm/opencode-review) — an open-source coding agent for the terminal.",
          "[goose: Review](/power-local-llm/goose-review) — a local-first agent for coding and automation.",
          "[Emdash: Review](/power-local-llm/emdash-review) — parallel coding agents in one desktop app.",
          "[opcode: Review](/power-local-llm/opcode-review) — a desktop interface for Claude Code.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "MartinLoop and Local Models: What Is Not Finished Yet",
      "description": "MartinLoop review: its site does not yet claim local models as a finished coding worker. Telemetry default, Node.js version and cost before you install.",
      "url": "https://www.promptquorum.com/power-local-llm/martinloop-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who run coding agents"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "MartinLoop",
          "applicationCategory": "DeveloperApplication",
          "operatingSystem": "macOS, Windows, Linux",
          "softwareVersion": "1.0.0",
          "license": "https://www.apache.org/licenses/LICENSE-2.0",
          "url": "https://martinloop.com",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          }
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/martinloop-review"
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
          "name": "MartinLoop Review",
          "item": "https://www.promptquorum.com/power-local-llm/martinloop-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "MartinLoop und lokale Modelle: Was noch nicht fertig ist",
    "seoTitle": "MartinLoop und lokale Modelle: Was noch nicht fertig ist",
    "intro": "MartinLoop ist ein quelloffenes Kommandozeilenwerkzeug von [martinloop.com](https://martinloop.com), das Coding-Agenten mit Budgetgrenzen, Bereichslimits, Prüfschritten und Laufprotokollen umgibt. Diese Rezension stützt sich auf die offizielle Website, das GitHub-Repository und das veröffentlichte npm-Paket, gelesen am 25. Dezember 2026; PromptQuorum hat MartinLoop weder installiert noch getestet.",
    "metaDescription": "MartinLoop-Rezension: Lokale Modelle gelten laut Website noch nicht als fertiger Weg. Dazu Telemetrie, Node.js-Version und Kosten vor dem Start.",
    "twitterDescription": "MartinLoop-Rezension: was die Website zu lokalen Modellen sagt, was die CLI standardmäßig sendet, was sie kostet und was vorher zu prüfen ist.",
    "audience": "Entwickler mit Coding-Agenten, die wissen möchten, ob MartinLoop zu lokalen Modellen passt, was den Rechner verlässt und was es kostet.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MartinLoop Rezension",
    "targetKeywords": [
      "martinloop rezension",
      "martin loop coding agent",
      "martinloop ollama",
      "martinloop lokale modelle",
      "martinloop telemetrie",
      "martin-loop npm",
      "budgetgrenze coding agent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MartinLoop steuert Coding-Agenten wie Claude Code, Codex und Gemini CLI und schreibt selbst keinen Code.** **Wer damit ein lokales Modell antreiben will, sollte wissen: Die eigene Website führt diesen Weg noch nicht als fertigen Coding-Arbeiter.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft MartinLoop mit lokalen Modellen?",
        "answer": "Ja, über die OpenAI-kompatible Engine, die laut Dokumentation für Ollama, LM Studio und llama.cpp-kompatible Server gedacht ist. Der Hersteller behandelt diesen Weg als weniger ausgereift als die drei nativen Agenten-CLIs.",
        "bullets": [
          "Der Kern ist kostenlos und steht unter der Apache-2.0-Lizenz.",
          "Er läuft über Node.js unter macOS, Linux und Windows.",
          "Anonyme Nutzungstelemetrie ist standardmäßig aktiv und abschaltbar."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist MartinLoop?",
        "anchor": "what-is-martinloop"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich das eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
        "label": "Weiterführende Artikel",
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
            "text": "MartinLoop ist eine Kommandozeilenschicht, die den Auftrag eines Coding-Agenten begrenzt, prüft und protokolliert."
          },
          {
            "type": "plain-terms",
            "text": "Sie nennen Aufgabe, Testbefehl und Ausgabenlimit; Ihr gewohnter Agent schreibt den Code, und MartinLoop entscheidet, ob der Lauf fertig ist, gestoppt wurde oder einen Menschen braucht."
          }
        ],
        "items": [
          "Aktuelle Version: 1.0.0, am 27. November 2026 auf GitHub und npm veröffentlicht.",
          "Ergebnisse: Jeder Lauf endet als VERIFIED, STOPPED oder NEEDS REVIEW.",
          "Kosten: Das Kommandozeilenwerkzeug ist gratis; ein gehostetes Dashboard kostet extra.",
          "Anbieter: Die Nutzungsbedingungen nennen das Recht von Ontario, Kanada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nur auf Basis veröffentlichter Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat keinen MartinLoop-Befehl ausgeführt; Zuverlässigkeit und Einsparungen sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie MartinLoop installieren",
        "content": "**Prüfen Sie vor dem ersten gesteuerten Lauf die Node.js-Version und den geplanten Modellweg.**",
        "items": [
          "Widerspruch bei der Version: Die [Installationsseite](https://martinloop.com/install) nennt Node.js 18 oder neuer, das [npm-Paket](https://www.npmjs.com/package/martin-loop) 1.0.0 verlangt aber Node.js 20 oder neuer. Nutzen Sie 20 oder neuer.",
          "Lokale Modelle: Unter [Lokale Modelle](#local-models) steht, was dieser Weg leistet und was nicht.",
          "Netzwerk: Unter [Datenfluss und Datenschutz](#privacy) steht, was standardmäßig gesendet wird und wie Sie es abschalten.",
          "Ein grünes Ergebnis ist eng gefasst: Laut Hersteller bedeutet VERIFIED, dass Ihre Prüfungen bestanden wurden, nicht dass der Code korrekt oder freigabereif ist.",
          "Was diese Seite ergänzt: die Grenze bei lokalen Modellen, den Wortlaut zum Datenschutz und vier Alternativen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat MartinLoop nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-martinloop",
        "title": "Was ist MartinLoop?",
        "content": [
          "**MartinLoop ist kein weiterer Coding-Agent, sondern umschließt den Auftrag, den etwa Claude Code, Codex CLI oder Gemini CLI ausführt.** Es bietet eine Kommandozeile und einen Server für das Model Context Protocol (MCP); den Quellcode finden Sie im [Repository](https://github.com/Keesan12/martin-loop).",
          "Laut Dokumentation legen Sie Ziel, Prüfbefehl (etwa Ihre Tests), Budget, maximale Versuche und erlaubte Dateipfade fest. MartinLoop verfolgt dann Versuche und Kosten, stoppt Läufe an der Grenze und speichert ein Protokoll mit dem Stoppgrund.",
          "Die [About-Seite](https://martinloop.com/about) nennt Vakeesan Mahalingam als Gründer und Geschäftsführer und beschreibt als Anlass einen unbeaufsichtigten Agentenlauf, der über Nacht 65 US-Dollar gekostet hat."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**MartinLoop wird mit einem Terminalbefehl installiert und braucht Node.js; einen grafischen Installer nennt die Dokumentation nicht.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Installieren und starten",
            "Bezug": "`npx -y martin-loop@latest start` (macOS, Linux, Windows)"
          },
          {
            "Option": "Globale Installation",
            "Bezug": "`npm install -g martin-loop`"
          },
          {
            "Option": "Website",
            "Bezug": "[martinloop.com](https://martinloop.com)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[GitHub](https://github.com/Keesan12/martin-loop), Apache 2.0"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[martinloop.com/privacy](https://martinloop.com/privacy)"
          },
          {
            "Option": "Kommandozeilenwerkzeug",
            "Bezug": "Kostenlos"
          },
          {
            "Option": "Developer Pro",
            "Bezug": "49 $ pro Monat: gehostetes Dashboard, Kostenverlauf, Laufbelege"
          }
        ],
        "note": "Pläne und Preis laut [Preisseite](https://martinloop.com/pricing); Growth hat eine Warteliste, Enterprise läuft über Kontakt. Das gehostete Dashboard ist proprietär. Kosten Ihres Modellanbieters kommen hinzu. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "content": [
          "**Für Nutzer lokaler KI zählt vor allem der Wortlaut des Herstellers: \"Full governed workspace editing on this path is being hardened before we promote it, so we do not claim it as a finished coding worker yet.\"** (Sinngemäß: Das Bearbeiten im Arbeitsverzeichnis wird auf diesem Weg noch gehärtet und noch nicht als fertiger Coding-Arbeiter beworben.) Der Satz steht auf der [Startseite](https://martinloop.com) bei den gehosteten und lokalen OpenAI-kompatiblen Endpunkten.",
          "Die [Seite zur Modellunterstützung](https://github.com/Keesan12/martin-loop/blob/main/docs/reference/model-support.md) beschreibt den Ablauf: MartinLoop schickt einen begrenzten Ausschnitt des Repositorys an den Endpunkt, übernimmt nur strukturierte Textänderungen innerhalb der erlaubten Pfade und startet dann Ihre Prüfung. Sie wählen den Weg mit `--engine openai` und setzen `MARTIN_OPENAI_BASE_URL` und `MARTIN_OPENAI_MODEL`."
        ],
        "items": [
          "Ein Server auf demselben Rechner, etwa Ollama auf localhost, braucht keinen API-Schlüssel.",
          "Ein Server auf einem anderen Rechner ohne Schlüssel muss laut Code des [veröffentlichten Pakets](https://www.npmjs.com/package/martin-loop) ausdrücklich mit `MARTIN_OPENAI_AUTH_POSTURE=remote_no_auth` freigegeben werden.",
          "Mit Schlüssel sendet derselbe Code ihn nur über HTTPS an entfernte Server."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laufprotokolle bleiben lokal, doch die Kommandozeile sendet anonyme Produkttelemetrie, sofern Sie nicht widersprechen.** Laut [README](https://github.com/Keesan12/martin-loop#telemetry--privacy) ist sie bei neuen interaktiven Installationen standardmäßig aktiv und wird erst nach einem einmaligen Hinweis gesendet.",
          "Als gesendet nennt das README eine Installations- und eine Sitzungs-ID, Versionen, Betriebssystem, Befehlsart, Dauer sowie Erfolg oder Fehler; Quellcode, Prompts, Dateipfade und Geheimnisse würden nie gesendet.",
          "Die [Datenschutzerklärung](https://martinloop.com/privacy) vom 4. April 2026 sagt, der Kern sende keine Daten an MartinLoop-Server, solange Sie keinen gehosteten Dienst verbinden oder eine optionale Integration aktivieren. Die Standard-Telemetrie erwähnt dieser Wortlaut nicht; richten Sie sich nach Ihren Einstellungen.",
          "Zum Abschalten führen Sie `martin telemetry off` aus oder setzen `DO_NOT_TRACK=1`. Unabhängig davon spricht der darunterliegende Coding-Agent weiter mit dem Modellanbieter, den Sie dort eingestellt haben."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich das eignet",
        "items": [
          "**Entwickler, die bereits Claude Code, Codex oder Gemini CLI nutzen** und Ausgaben und Versuche hart begrenzen wollen.",
          "**Wer Agenten unbeaufsichtigt laufen lässt** und danach Stoppgrund und Protokoll lesen möchte.",
          "**Teams mit verlässlichem Testbefehl,** denn die Prüfung entscheidet über das Ergebnis."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Einsparungen.** Die Website nennt geringere Kosten bei einer eigenen Benchmark-Aufgabe; PromptQuorum hat das nicht nachgestellt.",
          "**Zuverlässigkeit der Grenzen.** Es wurde kein Lauf ausgeführt, Stoppbedingungen und Rollback-Belege sind ungetestet.",
          "**Ergebnisse mit lokalen Modellen.** Kein lokales Modell wurde damit ausprobiert."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Werkzeug",
          "Art",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[opencode](/de/power-local-llm/opencode-review)",
            "Art": "Coding-Agent",
            "Wichtigster Unterschied": "Schreibt den Code selbst, auch mit lokalen Modellanbietern"
          },
          {
            "Werkzeug": "[goose](/de/power-local-llm/goose-review)",
            "Art": "Lokal ausgerichteter Agent",
            "Wichtigster Unterschied": "Führt Aufgaben direkt aus und verbindet sich mit Ollama"
          },
          {
            "Werkzeug": "[Emdash](/de/power-local-llm/emdash-review)",
            "Art": "Desktop-App",
            "Wichtigster Unterschied": "Betreibt mehrere Agenten-CLIs nebeneinander"
          },
          {
            "Werkzeug": "[opcode](/de/power-local-llm/opcode-review)",
            "Art": "Desktop-Oberfläche",
            "Wichtigster Unterschied": "Sitzungen und Nutzungsübersicht für Claude Code"
          }
        ],
        "note": "Grundlage sind unsere Rezensionen und die Angaben der Projekte; keines wurde gegen MartinLoop getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann ich meine Schleifenkosten vorab ansehen?",
            "a": "Das README nennt `npx -y martin-loop@latest audit`, das den Sitzungsverlauf von Claude Code auf Ihrem Rechner liest; mit `--offline` entfällt die öffentliche Preisabfrage."
          },
          {
            "q": "Ersetzt es CI oder Code-Review?",
            "a": "Nein. Laut Hersteller bleiben vorhandene CI, Review-Werkzeuge und Sicherheitsscanner bestehen."
          },
          {
            "q": "Brauche ich ein Konto?",
            "a": "Für die Kommandozeile nicht. Ein Konto ist nur für das gehostete Dashboard und Teamfunktionen relevant."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "MartinLoop lohnt einen Versuch, wenn Sie Aufgaben bereits an einen cloudgestützten Coding-Agenten geben und Grenzen und Protokolle dazu wollen. Für ein vollständig lokales Coding-Setup sollten Sie warten, bis der Hersteller diesen Weg als fertig bezeichnet, oder mit einem Agenten beginnen, der lokale Modelle direkt nutzt. In beiden Fällen: Telemetrie-Hinweis lesen und zuerst an einem Wegwerf-Repository testen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[MartinLoop-Website](https://martinloop.com) — Start-, Installations-, Preis-, FAQ-, About- und Bedingungsseiten, gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://martinloop.com/privacy) — Stand 4. April 2026.",
          "[GitHub-Repository](https://github.com/Keesan12/martin-loop) und [Releases](https://github.com/Keesan12/martin-loop/releases) — README und Dokumentation, gelesen am 25. Dezember 2026.",
          "[npm-Paket](https://www.npmjs.com/package/martin-loop) — Version 1.0.0, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[opencode: Rezension](/de/power-local-llm/opencode-review) — ein quelloffener Coding-Agent fürs Terminal.",
          "[goose: Rezension](/de/power-local-llm/goose-review) — ein lokal ausgerichteter Agent für Code und Automatisierung.",
          "[Emdash: Rezension](/de/power-local-llm/emdash-review) — parallele Coding-Agenten in einer Desktop-App.",
          "[opcode: Rezension](/de/power-local-llm/opcode-review) — eine Desktop-Oberfläche für Claude Code.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "MartinLoop y modelos locales: lo que aún no está listo",
    "seoTitle": "MartinLoop y modelos locales: lo que aún no está listo",
    "intro": "MartinLoop es una herramienta de línea de comandos de código abierto de [martinloop.com](https://martinloop.com) que rodea a los agentes de programación con topes de gasto, límites de alcance, verificaciones y registros de ejecución. Esta reseña se basa en el sitio oficial, el repositorio de GitHub y el paquete npm publicado, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado MartinLoop.",
    "metaDescription": "Reseña de MartinLoop: su web aún no da por terminada la vía de modelos locales. Telemetría, versión de Node.js y coste que revisar antes de instalar.",
    "twitterDescription": "Reseña de MartinLoop: qué dice su web sobre modelos locales, qué envía la CLI por defecto, cuánto cuesta y qué revisar antes de instalar.",
    "audience": "Desarrolladores que usan agentes de programación y quieren saber si MartinLoop sirve con modelos locales, qué sale del equipo y cuánto cuesta.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de MartinLoop",
    "targetKeywords": [
      "reseña martinloop",
      "martin loop agente de programación",
      "martinloop ollama",
      "martinloop modelos locales",
      "martinloop telemetría",
      "martin-loop npm",
      "límite de gasto agente de programación"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MartinLoop gobierna agentes de programación como Claude Code, Codex y Gemini CLI en lugar de escribir código él mismo.** **Si quieres usarlo con un modelo local, ten en cuenta que su propia web aún no presenta esa vía como un ejecutor de código terminado.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona MartinLoop con modelos locales?",
        "answer": "Sí, mediante su motor compatible con OpenAI, que la documentación destina a Ollama, LM Studio y servidores compatibles con llama.cpp. El fabricante trata esa vía como menos madura que las tres CLI de agentes nativas.",
        "bullets": [
          "El núcleo es gratuito, con licencia Apache 2.0.",
          "Funciona con Node.js en macOS, Linux y Windows.",
          "La telemetría anónima de uso viene activada y se puede desactivar."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es MartinLoop?",
        "anchor": "what-is-martinloop"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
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
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "MartinLoop es una capa de línea de comandos que acota, comprueba y registra el trabajo de un agente de programación."
          },
          {
            "type": "plain-terms",
            "text": "Indicas la tarea, un comando de pruebas y un límite de gasto; tu agente habitual escribe el código y MartinLoop decide si la ejecución terminó, se detuvo o necesita a una persona."
          }
        ],
        "items": [
          "Versión actual: 1.0.0, publicada el 27 de noviembre de 2026 en GitHub y npm.",
          "Resultados: cada ejecución acaba como VERIFIED, STOPPED o NEEDS REVIEW.",
          "Coste: la herramienta de línea de comandos es gratis; hay un panel alojado de pago.",
          "Fabricante: sus condiciones se rigen por el derecho de Ontario, Canadá."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basada solo en fuentes publicadas, consultadas el 25 de diciembre de 2026. PromptQuorum no ejecutó ningún comando de MartinLoop, así que no se evalúan fiabilidad ni ahorro."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar MartinLoop",
        "content": "**Comprueba la versión de Node.js y la vía de modelo que vas a usar antes de la primera ejecución controlada.**",
        "items": [
          "Versiones que no coinciden: la [página de instalación](https://martinloop.com/install) dice Node.js 18 o posterior, pero el [paquete npm](https://www.npmjs.com/package/martin-loop) 1.0.0 exige Node.js 20 o posterior. Usa 20 o posterior.",
          "Modelos locales: en [Modelos locales](#local-models) se explica qué hace y qué no hace esa vía.",
          "Red: en [Flujo de datos y privacidad](#privacy) se indica qué se envía por defecto y cómo desactivarlo.",
          "Un resultado positivo es limitado: según el fabricante, VERIFIED significa que tus comprobaciones pasaron, no que el código sea correcto o esté listo para fusionar.",
          "Lo que añade esta página: el límite con modelos locales, la redacción sobre privacidad y cuatro alternativas en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado MartinLoop."
      },
      "overview": {
        "id": "what-is-martinloop",
        "title": "¿Qué es MartinLoop?",
        "content": [
          "**MartinLoop no es otro agente de programación: envuelve la tarea que ejecuta un agente como Claude Code, Codex CLI o Gemini CLI.** Ofrece línea de comandos y un servidor de Model Context Protocol (MCP), y el [repositorio](https://github.com/Keesan12/martin-loop) publica el código.",
          "Según la documentación, defines el objetivo, un comando verificador como tus pruebas, un presupuesto, un máximo de intentos y las rutas permitidas. MartinLoop sigue los intentos y el coste, detiene las ejecuciones que llegan al límite y guarda un registro con el motivo de parada.",
          "La [página About](https://martinloop.com/about) nombra a Vakeesan Mahalingam como fundador y director ejecutivo y sitúa el origen en una ejecución sin supervisión que costó 65 dólares en una noche."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**MartinLoop se instala con un comando en la terminal y necesita Node.js; la documentación no menciona ningún instalador gráfico.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Instalar e iniciar",
            "Cómo obtenerlo": "`npx -y martin-loop@latest start` (macOS, Linux, Windows)"
          },
          {
            "Opción": "Instalación global",
            "Cómo obtenerlo": "`npm install -g martin-loop`"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[martinloop.com](https://martinloop.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/Keesan12/martin-loop), Apache 2.0"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[martinloop.com/privacy](https://martinloop.com/privacy)"
          },
          {
            "Opción": "Herramienta de línea de comandos",
            "Cómo obtenerlo": "Gratis"
          },
          {
            "Opción": "Developer Pro",
            "Cómo obtenerlo": "49 $ al mes: panel alojado, historial de costes, recibos"
          }
        ],
        "note": "Planes y precio según la [página de precios](https://martinloop.com/pricing); Growth tiene lista de espera y Enterprise es por contacto. El panel alojado es propietario. El consumo que cobre tu proveedor de modelos va aparte. Los precios en tu país pueden variar según impuestos locales."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Para la IA local, lo decisivo es la redacción del propio fabricante: \"Full governed workspace editing on this path is being hardened before we promote it, so we do not claim it as a finished coding worker yet.\"** (Es decir: la edición controlada de archivos por esa vía aún se está reforzando y no se presenta como terminada.) La frase aparece en la [página principal](https://martinloop.com), sobre los puntos de conexión compatibles con OpenAI, alojados o locales.",
          "La [página de modelos compatibles](https://github.com/Keesan12/martin-loop/blob/main/docs/reference/model-support.md) describe el funcionamiento: MartinLoop envía al punto de conexión una muestra limitada del repositorio, acepta solo ediciones de texto estructuradas dentro de las rutas permitidas y después ejecuta tu verificación. Se elige con `--engine openai`, definiendo `MARTIN_OPENAI_BASE_URL` y `MARTIN_OPENAI_MODEL`."
        ],
        "items": [
          "Un servidor en el mismo equipo, por ejemplo Ollama en localhost, no necesita clave de API.",
          "Un servidor en otro equipo sin clave debe autorizarse expresamente con `MARTIN_OPENAI_AUTH_POSTURE=remote_no_auth`, según el código del [paquete publicado](https://www.npmjs.com/package/martin-loop).",
          "Con clave, ese mismo código solo la envía a un servidor remoto por HTTPS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Los registros de ejecución se guardan en local, pero la herramienta envía telemetría anónima de producto salvo que la desactives.** El [README](https://github.com/Keesan12/martin-loop#telemetry--privacy) dice que viene activada en una instalación interactiva nueva y se retiene hasta mostrar un aviso único.",
          "El README cita como datos enviados un identificador de instalación y de sesión, versiones, sistema operativo, categoría de comando, duración y éxito o fallo, y afirma que nunca se envían código, prompts, rutas ni secretos.",
          "La [política de privacidad](https://martinloop.com/privacy), fechada el 4 de abril de 2026, dice que el núcleo no envía datos a los servidores de MartinLoop salvo que conectes un servicio alojado o actives una integración. Ese texto no menciona la telemetría por defecto: guíate por tus ajustes.",
          "Para desactivarla, ejecuta `martin telemetry off` o define `DO_NOT_TRACK=1`. Aparte, el agente de programación que hay debajo sigue comunicándose con el proveedor de modelos que tengas configurado en él."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que ya usan Claude Code, Codex o Gemini CLI** y quieren un tope firme de gasto e intentos.",
          "**Quienes dejan agentes sin supervisión** y quieren leer después el motivo de parada y el registro.",
          "**Equipos con un comando de pruebas fiable,** porque la verificación decide el resultado."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**El ahorro.** La web cita un coste menor en una tarea de referencia propia; PromptQuorum no lo reprodujo.",
          "**La fiabilidad de los límites.** No se ejecutó nada: las condiciones de parada y las pruebas de reversión no están probadas.",
          "**Resultados en local.** No se probó con ningún modelo local."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Tipo",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[opencode](/es/power-local-llm/opencode-review)",
            "Tipo": "Agente de programación",
            "Diferencia principal": "Escribe el código y admite proveedores de modelos locales"
          },
          {
            "Herramienta": "[goose](/es/power-local-llm/goose-review)",
            "Tipo": "Agente orientado a lo local",
            "Diferencia principal": "Ejecuta tareas directamente y se conecta con Ollama"
          },
          {
            "Herramienta": "[Emdash](/es/power-local-llm/emdash-review)",
            "Tipo": "App de escritorio",
            "Diferencia principal": "Ejecuta varias CLI de agentes en paralelo"
          },
          {
            "Herramienta": "[opcode](/es/power-local-llm/opcode-review)",
            "Tipo": "Interfaz de escritorio",
            "Diferencia principal": "Sesiones y control de uso para Claude Code"
          }
        ],
        "note": "Basado en nuestras reseñas y en las descripciones de los proyectos; ninguno se probó frente a MartinLoop."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo ver el coste de mis bucles antes de cambiar nada?",
            "a": "El README ofrece `npx -y martin-loop@latest audit`, que lee en tu equipo el historial de sesiones de Claude Code; con `--offline` se evita la consulta pública de precios."
          },
          {
            "q": "¿Sustituye a la CI o a la revisión de código?",
            "a": "No. El fabricante dice que la CI, las herramientas de revisión y los escáneres de seguridad se mantienen."
          },
          {
            "q": "¿Necesito una cuenta?",
            "a": "No para la línea de comandos. La cuenta solo importa para el panel alojado y las funciones de equipo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "MartinLoop merece una prueba si ya encargas tareas a un agente de programación apoyado en la nube y quieres límites y un registro a su alrededor. Si buscas programar por completo en local, espera a que el fabricante dé esa vía por terminada o empieza con un agente que use modelos locales directamente. En ambos casos, lee el aviso de telemetría y prueba antes en un repositorio desechable."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de MartinLoop](https://martinloop.com) — inicio, instalación, precios, FAQ, About y condiciones, consultados el 25 de diciembre de 2026.",
          "[Política de privacidad](https://martinloop.com/privacy) — fechada el 4 de abril de 2026.",
          "[Repositorio de GitHub](https://github.com/Keesan12/martin-loop) y [versiones](https://github.com/Keesan12/martin-loop/releases) — README y documentación, consultados el 25 de diciembre de 2026.",
          "[Paquete npm](https://www.npmjs.com/package/martin-loop) — versión 1.0.0, consultado el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[opencode: Reseña](/es/power-local-llm/opencode-review) — un agente de programación abierto para la terminal.",
          "[goose: Reseña](/es/power-local-llm/goose-review) — un agente orientado a lo local para código y automatización.",
          "[Emdash: Reseña](/es/power-local-llm/emdash-review) — agentes de programación en paralelo en una app.",
          "[opcode: Reseña](/es/power-local-llm/opcode-review) — una interfaz de escritorio para Claude Code.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "MartinLoop et modèles locaux : ce qui reste inachevé",
    "seoTitle": "MartinLoop et modèles locaux : ce qui reste inachevé",
    "intro": "MartinLoop est un outil en ligne de commande open source de [martinloop.com](https://martinloop.com) qui entoure les agents de code de plafonds de budget, de limites de périmètre, de vérifications et de journaux d’exécution. Cet article s’appuie sur le site officiel, le dépôt GitHub et le paquet npm publié, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé MartinLoop.",
    "metaDescription": "Avis MartinLoop : son site ne présente pas encore la voie des modèles locaux comme aboutie. Télémétrie, version de Node.js et coût à vérifier avant.",
    "twitterDescription": "Avis MartinLoop : ce que dit son site sur les modèles locaux, ce que la CLI envoie par défaut, son prix et les points à vérifier avant l’installation.",
    "audience": "Développeurs utilisant des agents de code qui veulent savoir si MartinLoop convient aux modèles locaux, ce qui quitte la machine et ce qu’il coûte.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis MartinLoop",
    "targetKeywords": [
      "avis martinloop",
      "martin loop agent de code",
      "martinloop ollama",
      "martinloop modèles locaux",
      "martinloop télémétrie",
      "martin-loop npm",
      "limite de budget agent de code"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MartinLoop encadre des agents de code comme Claude Code, Codex et Gemini CLI au lieu d’écrire lui-même du code.** **Pour le brancher sur un modèle local, sachez que son propre site ne présente pas encore cette voie comme un exécutant de code abouti.**",
    "quickAnswerTop": {
      "fr": {
        "question": "MartinLoop fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui, via son moteur compatible OpenAI, que la documentation destine à Ollama, LM Studio et aux serveurs compatibles llama.cpp. L’éditeur considère cette voie comme moins mûre que les trois CLI d’agents natives.",
        "bullets": [
          "Le cœur est gratuit, sous licence Apache 2.0.",
          "Il fonctionne avec Node.js sur macOS, Linux et Windows.",
          "Une télémétrie d’usage anonyme est active par défaut et désactivable."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que MartinLoop ?",
        "anchor": "what-is-martinloop"
      },
      {
        "label": "Comment l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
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
        "label": "Ce que nous n’avons pas vérifié",
        "anchor": "who-should-not-use"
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
        "label": "Pour aller plus loin",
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
            "text": "MartinLoop est une couche en ligne de commande qui borne, vérifie et consigne le travail d’un agent de code."
          },
          {
            "type": "plain-terms",
            "text": "Vous indiquez la tâche, une commande de test et une limite de dépense ; votre agent habituel écrit le code, et MartinLoop décide si l’exécution est terminée, arrêtée ou à revoir par un humain."
          }
        ],
        "items": [
          "Version actuelle : 1.0.0, publiée le 27 novembre 2026 sur GitHub et npm.",
          "Résultats : chaque exécution se termine par VERIFIED, STOPPED ou NEEDS REVIEW.",
          "Coût : l’outil en ligne de commande est gratuit ; un tableau de bord hébergé est payant.",
          "Éditeur : ses conditions désignent le droit de l’Ontario, au Canada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé uniquement sur des sources publiées, consultées le 25 décembre 2026. PromptQuorum n’a exécuté aucune commande MartinLoop : fiabilité et économies ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer MartinLoop",
        "content": "**Vérifiez la version de Node.js et la voie de modèle prévue avant la première exécution encadrée.**",
        "items": [
          "Versions contradictoires : la [page d’installation](https://martinloop.com/install) indique Node.js 18 ou plus, mais le [paquet npm](https://www.npmjs.com/package/martin-loop) 1.0.0 exige Node.js 20 ou plus. Prenez 20 ou plus.",
          "Modèles locaux : voyez [Modèles locaux](#local-models) pour ce que cette voie fait et ne fait pas.",
          "Réseau : voyez [Flux de données et confidentialité](#privacy) pour ce qui part par défaut et comment le couper.",
          "Un résultat positif a une portée étroite : selon l’éditeur, VERIFIED signifie que vos vérifications ont réussi, pas que le code est correct ou prêt à fusionner.",
          "Ce que cette page ajoute : la limite côté modèles locaux, la formulation sur la confidentialité et quatre alternatives au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé MartinLoop."
      },
      "overview": {
        "id": "what-is-martinloop",
        "title": "Qu’est-ce que MartinLoop ?",
        "content": [
          "**MartinLoop n’est pas un agent de code de plus : il entoure la tâche qu’exécute un agent comme Claude Code, Codex CLI ou Gemini CLI.** Il propose une interface en ligne de commande et un serveur Model Context Protocol (MCP), et le [dépôt](https://github.com/Keesan12/martin-loop) publie le code.",
          "D’après la documentation, vous définissez l’objectif, une commande de vérification comme vos tests, un budget, un nombre maximal d’essais et les chemins autorisés. MartinLoop suit les essais et le coût, arrête les exécutions qui atteignent une limite et conserve un journal avec la raison de l’arrêt.",
          "La [page À propos](https://martinloop.com/about) désigne Vakeesan Mahalingam comme fondateur et directeur général et situe l’origine du projet dans une exécution sans surveillance qui a coûté 65 dollars en une nuit."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Comment l’obtenir",
        "content": [
          "**MartinLoop s’installe avec une commande dans le terminal et nécessite Node.js ; la documentation ne mentionne pas d’installateur graphique.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Installer et démarrer",
            "Comment l’obtenir": "`npx -y martin-loop@latest start` (macOS, Linux, Windows)"
          },
          {
            "Option": "Installation globale",
            "Comment l’obtenir": "`npm install -g martin-loop`"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[martinloop.com](https://martinloop.com)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/Keesan12/martin-loop), Apache 2.0"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[martinloop.com/privacy](https://martinloop.com/privacy)"
          },
          {
            "Option": "Outil en ligne de commande",
            "Comment l’obtenir": "Gratuit"
          },
          {
            "Option": "Developer Pro",
            "Comment l’obtenir": "49 $ par mois : tableau de bord hébergé, historique des coûts"
          }
        ],
        "note": "Offres et prix selon la [page des tarifs](https://martinloop.com/pricing) ; Growth est sur liste d’attente et Enterprise sur contact. Le tableau de bord hébergé est propriétaire. La consommation facturée par votre fournisseur de modèle s’ajoute. Prix en dollars US ; les prix en France peuvent varier."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Pour l’IA locale, le fait décisif est la formulation de l’éditeur : \"Full governed workspace editing on this path is being hardened before we promote it, so we do not claim it as a finished coding worker yet.\"** (En clair : l’édition encadrée des fichiers par cette voie est encore en cours de renforcement et n’est pas présentée comme aboutie.) La phrase figure sur la [page d’accueil](https://martinloop.com), à propos des points d’accès compatibles OpenAI, hébergés ou locaux.",
          "La [page sur les modèles pris en charge](https://github.com/Keesan12/martin-loop/blob/main/docs/reference/model-support.md) décrit le fonctionnement : MartinLoop envoie au point d’accès un extrait limité du dépôt, n’accepte que des modifications de texte structurées dans les chemins autorisés, puis lance votre vérification. On la choisit avec `--engine openai`, en définissant `MARTIN_OPENAI_BASE_URL` et `MARTIN_OPENAI_MODEL`."
        ],
        "items": [
          "Un serveur sur la même machine, par exemple Ollama sur localhost, ne demande pas de clé API.",
          "Un serveur sur une autre machine sans clé doit être autorisé explicitement avec `MARTIN_OPENAI_AUTH_POSTURE=remote_no_auth`, d’après le code du [paquet publié](https://www.npmjs.com/package/martin-loop).",
          "Avec une clé, le même code ne l’envoie à un serveur distant qu’en HTTPS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les journaux d’exécution restent en local, mais l’outil envoie une télémétrie produit anonyme sauf opposition de votre part.** Le [README](https://github.com/Keesan12/martin-loop#telemetry--privacy) indique qu’elle est activée par défaut sur une nouvelle installation interactive et retenue jusqu’à l’affichage d’un avis unique.",
          "Le README cite comme données envoyées un identifiant d’installation et de session, des versions, le système, la catégorie de commande, la durée et la réussite ou l’échec, et affirme que le code, les prompts, les chemins et les secrets ne sont jamais envoyés.",
          "La [politique de confidentialité](https://martinloop.com/privacy), datée du 4 avril 2026, indique que le cœur n’envoie pas de données aux serveurs de MartinLoop sans connexion à un service hébergé ou activation d’une intégration. Ce texte ne mentionne pas la télémétrie par défaut : fiez-vous à vos réglages.",
          "Pour la couper, lancez `martin telemetry off` ou définissez `DO_NOT_TRACK=1`. Par ailleurs, l’agent de code sous-jacent continue de dialoguer avec le fournisseur de modèle que vous y avez configuré."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les développeurs qui utilisent déjà Claude Code, Codex ou Gemini CLI** et veulent plafonner fermement dépenses et essais.",
          "**Ceux qui laissent tourner des agents sans surveillance** et veulent lire ensuite la raison d’arrêt et le journal.",
          "**Les équipes dotées d’une commande de test fiable,** car c’est la vérification qui tranche."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas vérifié",
        "items": [
          "**Les économies.** Le site avance un coût moindre sur une tâche de référence à lui ; PromptQuorum ne l’a pas reproduit.",
          "**La fiabilité des limites.** Aucune exécution n’a été lancée : conditions d’arrêt et preuves de retour arrière restent non testées.",
          "**Les résultats en local.** Aucun modèle local n’a été essayé avec l’outil."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Type",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[opencode](/fr/power-local-llm/opencode-review)",
            "Type": "Agent de code",
            "Différence principale": "Écrit lui-même le code, y compris avec des modèles locaux"
          },
          {
            "Outil": "[goose](/fr/power-local-llm/goose-review)",
            "Type": "Agent orienté local",
            "Différence principale": "Exécute les tâches directement et se connecte à Ollama"
          },
          {
            "Outil": "[Emdash](/fr/power-local-llm/emdash-review)",
            "Type": "Application de bureau",
            "Différence principale": "Fait tourner plusieurs CLI d’agents côte à côte"
          },
          {
            "Outil": "[opcode](/fr/power-local-llm/opcode-review)",
            "Type": "Interface de bureau",
            "Différence principale": "Sessions et suivi d’usage pour Claude Code"
          }
        ],
        "note": "D’après nos articles et les descriptions des projets ; aucun n’a été testé face à MartinLoop."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je voir le coût de mes boucles avant de changer quoi que ce soit ?",
            "a": "Le README propose `npx -y martin-loop@latest audit`, qui lit sur votre machine l’historique des sessions Claude Code ; `--offline` évite la consultation publique des tarifs."
          },
          {
            "q": "Remplace-t-il la CI ou la revue de code ?",
            "a": "Non. L’éditeur indique que la CI, les outils de revue et les scanners de sécurité restent en place."
          },
          {
            "q": "Faut-il un compte ?",
            "a": "Pas pour l’outil en ligne de commande. Un compte ne concerne que le tableau de bord hébergé et les fonctions d’équipe."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "MartinLoop mérite un essai si vous confiez déjà des tâches à un agent de code adossé au cloud et souhaitez des limites et un journal autour. Pour un environnement de code entièrement local, attendez que l’éditeur déclare cette voie aboutie ou commencez par un agent qui exploite directement des modèles locaux. Dans les deux cas, lisez l’avis de télémétrie et testez d’abord sur un dépôt jetable."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site MartinLoop](https://martinloop.com) — accueil, installation, tarifs, FAQ, À propos et conditions, consultés le 25 décembre 2026.",
          "[Politique de confidentialité](https://martinloop.com/privacy) — datée du 4 avril 2026.",
          "[Dépôt GitHub](https://github.com/Keesan12/martin-loop) et [versions](https://github.com/Keesan12/martin-loop/releases) — README et documentation, consultés le 25 décembre 2026.",
          "[Paquet npm](https://www.npmjs.com/package/martin-loop) — version 1.0.0, consulté le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[opencode: Avis](/fr/power-local-llm/opencode-review) — un agent de code open source pour le terminal.",
          "[goose: Avis](/fr/power-local-llm/goose-review) — un agent orienté local pour le code et l’automatisation.",
          "[Emdash: Avis](/fr/power-local-llm/emdash-review) — des agents de code en parallèle dans une application.",
          "[opcode: Avis](/fr/power-local-llm/opcode-review) — une interface de bureau pour Claude Code.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "MartinLoopとローカルモデル：未完成な点を確認",
    "seoTitle": "MartinLoopとローカルモデル：未完成な点を確認",
    "intro": "MartinLoopは[martinloop.com](https://martinloop.com)が公開するオープンソースのコマンドラインツールで、コーディングエージェントに予算上限、範囲制限、検証、実行記録を加えます。本レビューは公式サイト、GitHubリポジトリ、公開npmパッケージを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "MartinLoopレビュー。公式サイトはローカルモデル経路を完成した機能とはまだ謳っていません。既定のテレメトリ、Node.js要件、料金を導入前に確認できます。",
    "twitterDescription": "MartinLoopレビュー：ローカルモデルについての公式の説明、CLIが既定で送る情報、料金、導入前の確認点。",
    "audience": "コーディングエージェントを使う開発者で、MartinLoopがローカルモデルに向くか、何が端末外に出るか、費用はいくらかを知りたい人。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MartinLoop レビュー",
    "targetKeywords": [
      "martinloop レビュー",
      "martin loop コーディングエージェント",
      "martinloop ollama",
      "martinloop ローカルモデル",
      "martinloop テレメトリ",
      "martin-loop npm",
      "エージェント 予算上限"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MartinLoopは自分でコードを書くのではなく、Claude CodeやCodex、Gemini CLIなどのエージェントの作業を管理します。** **ローカルモデルで使うなら、公式サイトがその経路を完成したコーディング担当とはまだ位置づけていない点に注意してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "MartinLoopはローカルモデルで使えますか？",
        "answer": "使えます。OpenAI互換エンジン経由で、ドキュメントはOllama、LM Studio、llama.cpp互換サーバーを挙げています。ただし開発元は、3つのネイティブCLIより成熟していない経路として扱っています。",
        "bullets": [
          "コア部分はApache 2.0ライセンスで無料です。",
          "Node.js上でmacOS、Linux、Windowsに対応します。",
          "匿名の利用テレメトリは既定で有効で、無効化できます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "MartinLoopとは",
        "anchor": "what-is-martinloop"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "ローカルモデル",
        "anchor": "local-models"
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
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替",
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
            "text": "MartinLoopは、コーディングエージェントの作業を制限し、検証し、記録するコマンドライン層です。"
          },
          {
            "type": "plain-terms",
            "text": "タスク、テストコマンド、支出上限を指定すると、普段のエージェントがコードを書き、MartinLoopが完了・停止・要確認を判定します。"
          }
        ],
        "items": [
          "現行版：1.0.0（2026年11月27日にGitHubとnpmで公開）。",
          "結果：各実行はVERIFIED、STOPPED、NEEDS REVIEWのいずれかで終わります。",
          "費用：CLIは無料で、ホスト型ダッシュボードは有料です。",
          "提供元：利用規約の準拠法はカナダのオンタリオ州です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公開情報のみに基づきます（2026年12月25日確認）。コマンドは実行していないため、信頼性や節約効果は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "MartinLoopをインストールする前に",
        "content": "**最初の管理実行の前に、Node.jsのバージョンと使うモデル経路を確認してください。**",
        "items": [
          "要件の食い違い：[インストールページ](https://martinloop.com/install)はNode.js 18以上としていますが、[npmパッケージ](https://www.npmjs.com/package/martin-loop) 1.0.0は20以上を要求します。20以上を使ってください。",
          "ローカルモデル：この経路でできることとできないことは[ローカルモデル](#local-models)にまとめています。",
          "通信：既定で送られる情報と止め方は[データの流れとプライバシー](#privacy)をご覧ください。",
          "成功判定の範囲は限定的です。開発元によれば、VERIFIEDは設定した検証が通ったという意味で、コードが正しい、マージしてよいという意味ではありません。",
          "このページで分かること：ローカルモデルの制約、プライバシー記述、4つの代替を一か所で確認できます。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはMartinLoopをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-martinloop",
        "title": "MartinLoopとは",
        "content": [
          "**MartinLoopは新しいコーディングエージェントではなく、Claude Code、Codex CLI、Gemini CLIなどが行う作業を外側から管理する仕組みです。** コマンドラインとModel Context Protocol（MCP）サーバーを備え、ソースは[リポジトリ](https://github.com/Keesan12/martin-loop)で公開されています。",
          "ドキュメントによれば、目的、テストなどの検証コマンド、予算、試行回数の上限、編集を許すパスを指定します。MartinLoopは試行と費用を追跡し、上限に達した実行を止め、停止理由を含む記録を残します。",
          "[Aboutページ](https://martinloop.com/about)は創業者兼CEOとしてVakeesan Mahalingam氏を挙げ、無人実行で一晩に65米ドルかかった経験が出発点だと説明しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**ターミナルのコマンド1つで導入でき、Node.jsが必要です。ドキュメントにグラフィカルなインストーラーの記載はありません。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "導入と開始",
            "入手方法": "`npx -y martin-loop@latest start`（macOS、Linux、Windows）"
          },
          {
            "項目": "グローバル導入",
            "入手方法": "`npm install -g martin-loop`"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[martinloop.com](https://martinloop.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/Keesan12/martin-loop)、Apache 2.0"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[martinloop.com/privacy](https://martinloop.com/privacy)"
          },
          {
            "項目": "コマンドラインツール",
            "入手方法": "無料"
          },
          {
            "項目": "Developer Pro",
            "入手方法": "月額$49：ホスト型ダッシュボード、費用履歴、実行記録"
          }
        ],
        "note": "プランと価格は[料金ページ](https://martinloop.com/pricing)によります。Growthは順番待ち、Enterpriseは問い合わせ制です。ホスト型ダッシュボードはプロプライエタリで、モデル提供元の利用料は別途かかります。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル",
        "content": [
          "**ローカルAIで使う場合に重要なのは開発元自身の表現です：\"Full governed workspace editing on this path is being hardened before we promote it, so we do not claim it as a finished coding worker yet.\"**（要旨：この経路での管理されたファイル編集は強化中で、完成したコーディング担当とはまだ謳わない。）この一文は[トップページ](https://martinloop.com)の、ホスト型およびローカルのOpenAI互換エンドポイントの欄にあります。",
          "[モデル対応ページ](https://github.com/Keesan12/martin-loop/blob/main/docs/reference/model-support.md)によると、MartinLoopはリポジトリの限られた抜粋をエンドポイントに送り、許可されたパス内の構造化されたテキスト編集だけを受け付けてから検証を実行します。`--engine openai`を指定し、`MARTIN_OPENAI_BASE_URL`と`MARTIN_OPENAI_MODEL`を設定します。"
        ],
        "items": [
          "同じ端末のサーバー（localhostのOllamaなど）はAPIキーが不要です。",
          "[公開パッケージ](https://www.npmjs.com/package/martin-loop)のコードによると、キーなしで別の端末のサーバーを使うには`MARTIN_OPENAI_AUTH_POSTURE=remote_no_auth`で明示的に許可する必要があります。",
          "キーを使う場合、同じコードは遠隔サーバーへHTTPSでのみ送信します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**実行記録は端末内に残りますが、CLIは無効化しない限り匿名の製品テレメトリを送ります。** [README](https://github.com/Keesan12/martin-loop#telemetry--privacy)によると、新規の対話型インストールでは既定で有効で、一度だけの通知が表示されるまで送信は保留されます。",
          "READMEは送信項目としてインストールID、セッションID、各バージョン、OS、コマンドの種類、所要時間、成否を挙げ、ソースコード、プロンプト、ファイルパス、秘密情報は送らないとしています。",
          "2026年4月4日付の[プライバシーポリシー](https://martinloop.com/privacy)は、ホスト型サービスへの接続や任意の連携を有効にしない限り、コアはMartinLoopのサーバーへデータを送らないと述べています。この記述は既定のテレメトリに触れていないため、実際の設定を確認してください。",
          "止めるには`martin telemetry off`を実行するか`DO_NOT_TRACK=1`を設定します。なお、下で動くエージェントは、そこで設定したモデル提供元と引き続き通信します。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**すでにClaude CodeやCodex、Gemini CLIを使い**、支出と試行回数に上限を設けたい開発者。",
          "**エージェントを無人で動かし**、後から停止理由と記録を確認したい人。",
          "**信頼できるテストコマンドがあるチーム。**結果は検証で決まるためです。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**節約効果。** サイトは自社のベンチマーク課題でのコスト減を示していますが、再現していません。",
          "**制限の信頼性。** 一度も実行していないため、停止条件やロールバックの記録は未検証です。",
          "**ローカルモデルでの結果。** ローカルモデルとの組み合わせは試していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "ツール",
          "種類",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[opencode](/ja/power-local-llm/opencode-review)",
            "種類": "コーディングエージェント",
            "主な違い": "自らコードを書き、ローカルモデル提供元に対応"
          },
          {
            "ツール": "[goose](/ja/power-local-llm/goose-review)",
            "種類": "ローカル重視のエージェント",
            "主な違い": "タスクを直接実行し、Ollamaに接続"
          },
          {
            "ツール": "[Emdash](/ja/power-local-llm/emdash-review)",
            "種類": "デスクトップアプリ",
            "主な違い": "複数のエージェントCLIを並行実行"
          },
          {
            "ツール": "[opcode](/ja/power-local-llm/opcode-review)",
            "種類": "デスクトップUI",
            "主な違い": "Claude Codeのセッションと利用状況の管理"
          }
        ],
        "note": "当サイトのレビューと各プロジェクトの説明に基づきます。MartinLoopとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "何も変える前にループの費用を確認できますか？",
            "a": "READMEには`npx -y martin-loop@latest audit`があり、端末内のClaude Codeのセッション履歴を読み取ります。`--offline`を付けると公開価格の照会を省けます。"
          },
          {
            "q": "CIやコードレビューの代わりになりますか？",
            "a": "なりません。開発元は、既存のCI、レビューツール、セキュリティスキャナーはそのまま使うとしています。"
          },
          {
            "q": "アカウントは必要ですか？",
            "a": "CLIには不要です。ホスト型ダッシュボードとチーム機能でのみ関係します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "クラウド型のエージェントに作業を任せていて、上限と記録がほしいなら試す価値があります。完全にローカルなコーディング環境を目指すなら、開発元がこの経路を完成とするまで待つか、ローカルモデルを直接使えるエージェントから始めてください。いずれもテレメトリの通知を読み、使い捨てのリポジトリで先に試すことをおすすめします。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[MartinLoop公式サイト](https://martinloop.com)：トップ、インストール、料金、FAQ、About、利用規約（2026年12月25日確認）。",
          "[プライバシーポリシー](https://martinloop.com/privacy)：2026年4月4日付。",
          "[GitHubリポジトリ](https://github.com/Keesan12/martin-loop)と[リリース](https://github.com/Keesan12/martin-loop/releases)：READMEとドキュメント（2026年12月25日確認）。",
          "[npmパッケージ](https://www.npmjs.com/package/martin-loop)：バージョン1.0.0（2026年12月25日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[opencode: レビュー](/ja/power-local-llm/opencode-review) — ターミナル向けのオープンソースエージェント.",
          "[goose: レビュー](/ja/power-local-llm/goose-review) — コードと自動化向けのローカル重視エージェント.",
          "[Emdash: レビュー](/ja/power-local-llm/emdash-review) — 複数のエージェントを並行実行するアプリ.",
          "[opcode: レビュー](/ja/power-local-llm/opcode-review) — Claude Code向けのデスクトップUI.",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "MartinLoop 与本地模型：哪些部分尚未完成",
    "seoTitle": "MartinLoop 与本地模型：哪些部分尚未完成",
    "intro": "MartinLoop 是 [martinloop.com](https://martinloop.com) 推出的开源命令行工具，为编程智能体加上预算上限、范围限制、验证检查和运行记录。本文依据 2026年12月25日查阅的官网、GitHub 仓库和已发布的 npm 包；PromptQuorum 未安装也未测试 MartinLoop。",
    "metaDescription": "MartinLoop 评测：官网尚未把本地模型路径称为成熟的编程执行方式。安装前请了解默认开启的遥测、Node.js 版本要求以及免费版与付费版的费用差别。",
    "twitterDescription": "MartinLoop 评测：官网如何描述本地模型、命令行默认发送什么、费用多少、安装前要核对什么。",
    "audience": "使用编程智能体、想知道 MartinLoop 是否适合本地模型、哪些数据会离开电脑以及费用多少的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MartinLoop 评测",
    "targetKeywords": [
      "martinloop 评测",
      "martin loop 编程智能体",
      "martinloop ollama",
      "martinloop 本地模型",
      "martinloop 遥测",
      "martin-loop npm",
      "编程智能体预算上限"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MartinLoop 本身不写代码，而是管理 Claude Code、Codex、Gemini CLI 等编程智能体的任务。** **如果想让它驱动本地模型，请注意：其官网尚未把这条路径称为成熟的编程执行方式。**",
    "quickAnswerTop": {
      "zh": {
        "question": "MartinLoop 能使用本地模型吗？",
        "answer": "可以，通过兼容 OpenAI 的引擎；文档列出了 Ollama、LM Studio 以及兼容 llama.cpp 的服务器。开发方认为这条路径的成熟度低于三种原生智能体 CLI。",
        "bullets": [
          "核心部分免费，采用 Apache 2.0 许可证。",
          "基于 Node.js，支持 macOS、Linux 和 Windows。",
          "匿名使用遥测默认开启，可以关闭。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 MartinLoop",
        "anchor": "what-is-martinloop"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "本地模型",
        "anchor": "local-models"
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
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
        "label": "来源",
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
            "text": "MartinLoop 是一个命令行层，用于限制、检查并记录编程智能体的工作。"
          },
          {
            "type": "plain-terms",
            "text": "你给出任务、测试命令和支出上限，由常用的智能体写代码，MartinLoop 判断本次运行是完成、停止还是需要人工处理。"
          }
        ],
        "items": [
          "当前版本：1.0.0，2026年11月27日发布于 GitHub 和 npm。",
          "结果：每次运行以 VERIFIED、STOPPED 或 NEEDS REVIEW 结束。",
          "费用：命令行工具免费，托管仪表板另行收费。",
          "提供方：服务条款适用加拿大安大略省法律。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "仅依据公开资料（2026年12月25日查阅）。我们未运行任何命令，因此不评价可靠性和节省效果。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 MartinLoop 之前",
        "content": "**首次受控运行前，请先确认 Node.js 版本和打算使用的模型路径。**",
        "items": [
          "版本要求不一致：[安装页面](https://martinloop.com/install)写的是 Node.js 18 及以上，而 [npm 包](https://www.npmjs.com/package/martin-loop) 1.0.0 要求 20 及以上。请使用 20 及以上版本。",
          "本地模型：这条路径能做和不能做什么，见[本地模型](#local-models)。",
          "网络：默认发送的内容及关闭方法，见[数据流向与隐私](#privacy)。",
          "通过的含义有限：据开发方，VERIFIED 只表示你配置的检查通过，并不代表代码正确或可以直接合并。",
          "本页补充的内容：本地模型的限制、隐私表述以及四个替代方案。"
        ],
        "note": "2026年12月25日查阅；PromptQuorum 未安装也未测试 MartinLoop。"
      },
      "overview": {
        "id": "what-is-martinloop",
        "title": "什么是 MartinLoop",
        "content": [
          "**MartinLoop 并不是又一个编程智能体，而是包在 Claude Code、Codex CLI 或 Gemini CLI 任务外层的管理工具。** 它提供命令行界面和 Model Context Protocol（MCP）服务器，源代码见[仓库](https://github.com/Keesan12/martin-loop)。",
          "文档称，你需要设定目标、测试套件等验证命令、预算、尝试次数上限以及允许修改的路径。MartinLoop 随后跟踪尝试次数和费用，停止触及上限的运行，并保存带有停止原因的记录。",
          "[About 页面](https://martinloop.com/about)称 Vakeesan Mahalingam 为创始人兼首席执行官，项目起因是一次无人值守的运行一夜花掉了 65 美元。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**在终端执行一条命令即可安装，需要 Node.js；文档中未提及图形安装程序。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "安装并启动",
            "获取方式": "`npx -y martin-loop@latest start`（macOS、Linux、Windows）"
          },
          {
            "项目": "全局安装",
            "获取方式": "`npm install -g martin-loop`"
          },
          {
            "项目": "官网",
            "获取方式": "[martinloop.com](https://martinloop.com)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/Keesan12/martin-loop)，Apache 2.0"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[martinloop.com/privacy](https://martinloop.com/privacy)"
          },
          {
            "项目": "命令行工具",
            "获取方式": "免费"
          },
          {
            "项目": "Developer Pro",
            "获取方式": "每月 $49：托管仪表板、费用历史、运行记录"
          }
        ],
        "note": "方案与价格以[定价页面](https://martinloop.com/pricing)为准；Growth 需排队，Enterprise 需联系销售。托管仪表板为专有软件，模型服务商的费用另计。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型",
        "content": [
          "**对本地 AI 用户来说，关键是开发方自己的原话：\"Full governed workspace editing on this path is being hardened before we promote it, so we do not claim it as a finished coding worker yet.\"**（大意：这条路径上的受控文件编辑仍在加固，尚未宣称是成熟的编程执行方式。）这句话出现在[官网首页](https://martinloop.com)关于托管和本地 OpenAI 兼容端点的部分。",
          "[模型支持页面](https://github.com/Keesan12/martin-loop/blob/main/docs/reference/model-support.md)说明了工作方式：MartinLoop 把仓库的有限快照发送给端点，只接受允许路径内的结构化文本修改，然后运行你的验证命令。使用 `--engine openai`，并设置 `MARTIN_OPENAI_BASE_URL` 和 `MARTIN_OPENAI_MODEL`。"
        ],
        "items": [
          "同一台电脑上的服务器（如 localhost 上的 Ollama）不需要 API 密钥。",
          "根据[已发布软件包](https://www.npmjs.com/package/martin-loop)的代码，另一台机器上的无密钥服务器必须用 `MARTIN_OPENAI_AUTH_POSTURE=remote_no_auth` 明确授权。",
          "如果使用密钥，同一段代码只通过 HTTPS 把它发给远程服务器。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**运行记录保存在本地，但除非你关闭，命令行工具会发送匿名产品遥测。** [README](https://github.com/Keesan12/martin-loop#telemetry--privacy) 称，新的交互式安装默认开启遥测，并在显示一次性提示之前暂不发送。",
          "README 列出的发送内容包括安装 ID、会话 ID、版本号、操作系统、命令类别、耗时以及成败，并称源代码、提示词、文件路径和密钥从不发送。",
          "日期为 2026年4月4日的[隐私政策](https://martinloop.com/privacy)称，除非你连接托管服务或启用可选集成，核心组件不会向 MartinLoop 服务器发送数据。该表述未提及默认遥测，请以实际设置为准。",
          "要关闭遥测，执行 `martin telemetry off` 或设置 `DO_NOT_TRACK=1`。另外，底层的编程智能体仍会与你为它配置的模型服务商通信。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**已经在用 Claude Code、Codex 或 Gemini CLI**、希望对支出和尝试次数设硬上限的开发者。",
          "**让智能体无人值守运行**、事后想查看停止原因和记录的人。",
          "**拥有可靠测试命令的团队**，因为结果由验证决定。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**节省效果。** 官网引用了自家某个基准任务上的成本下降，我们未复现。",
          "**限制是否可靠。** 我们没有执行任何运行，停止条件和回滚记录未经测试。",
          "**本地模型表现。** 未用任何本地模型试过。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "类型",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[opencode](/zh/power-local-llm/opencode-review)",
            "类型": "编程智能体",
            "主要区别": "自己写代码，支持本地模型提供方"
          },
          {
            "工具": "[goose](/zh/power-local-llm/goose-review)",
            "类型": "本地优先智能体",
            "主要区别": "直接执行任务，可连接 Ollama"
          },
          {
            "工具": "[Emdash](/zh/power-local-llm/emdash-review)",
            "类型": "桌面应用",
            "主要区别": "并行运行多个智能体 CLI"
          },
          {
            "工具": "[opcode](/zh/power-local-llm/opcode-review)",
            "类型": "桌面界面",
            "主要区别": "管理 Claude Code 会话和用量"
          }
        ],
        "note": "依据本站评测和各项目自述；均未与 MartinLoop 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能在改变任何设置之前先看循环开销吗？",
            "a": "README 提供 `npx -y martin-loop@latest audit`，读取本机的 Claude Code 会话历史；加上 `--offline` 可跳过公开价格查询。"
          },
          {
            "q": "它能替代 CI 或代码审查吗？",
            "a": "不能。开发方称现有的 CI、审查工具和安全扫描器应继续使用。"
          },
          {
            "q": "需要账号吗？",
            "a": "命令行工具不需要。账号只与托管仪表板和团队功能有关。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你已经把任务交给依托云端的编程智能体，并希望为其加上限制和记录，MartinLoop 值得一试。若目标是完全本地的编程环境，建议等开发方宣布该路径成熟，或先用能直接运行本地模型的智能体。两种情况都应阅读遥测提示，并先在可丢弃的仓库上测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[MartinLoop 官网](https://martinloop.com)：首页、安装、定价、FAQ、About 和条款页面，2026年12月25日查阅。",
          "[隐私政策](https://martinloop.com/privacy)：日期 2026年4月4日。",
          "[GitHub 仓库](https://github.com/Keesan12/martin-loop)与[发布记录](https://github.com/Keesan12/martin-loop/releases)：README 和文档，2026年12月25日查阅。",
          "[npm 包](https://www.npmjs.com/package/martin-loop)：版本 1.0.0，2026年12月25日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[opencode: 评测](/zh/power-local-llm/opencode-review) — 面向终端的开源编程智能体.",
          "[goose: 评测](/zh/power-local-llm/goose-review) — 本地优先的编程与自动化智能体.",
          "[Emdash: 评测](/zh/power-local-llm/emdash-review) — 在一个桌面应用中并行运行智能体.",
          "[opcode: 评测](/zh/power-local-llm/opcode-review) — Claude Code 的桌面界面.",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "MartinLoop e modelos locais: o que ainda não está pronto",
    "seoTitle": "MartinLoop e modelos locais: o que ainda não está pronto",
    "intro": "O MartinLoop é uma ferramenta de linha de comando de código aberto de [martinloop.com](https://martinloop.com) que cerca agentes de programação com teto de gastos, limites de escopo, verificações e registros de execução. Esta análise se baseia no site oficial, no repositório do GitHub e no pacote npm publicado, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o MartinLoop.",
    "metaDescription": "Análise do MartinLoop: o site ainda não dá como pronto o caminho de modelos locais. Telemetria, versão do Node.js e custo para ver antes de instalar.",
    "twitterDescription": "Análise do MartinLoop: o que o site diz sobre modelos locais, o que a CLI envia por padrão, quanto custa e o que conferir antes de instalar.",
    "audience": "Desenvolvedores que usam agentes de programação e querem saber se o MartinLoop serve para modelos locais, o que sai da máquina e quanto custa.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do MartinLoop",
    "targetKeywords": [
      "análise martinloop",
      "martin loop agente de programação",
      "martinloop ollama",
      "martinloop modelos locais",
      "martinloop telemetria",
      "martin-loop npm",
      "limite de gastos agente de programação"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O MartinLoop controla agentes de programação como Claude Code, Codex e Gemini CLI em vez de escrever o código ele mesmo.** **Se você quer usá-lo com um modelo local, saiba que o próprio site ainda não apresenta esse caminho como um executor de código pronto.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O MartinLoop funciona com modelos locais?",
        "answer": "Sim, pelo motor compatível com OpenAI, que a documentação indica para Ollama, LM Studio e servidores compatíveis com llama.cpp. O fabricante trata esse caminho como menos maduro que as três CLIs de agentes nativas.",
        "bullets": [
          "O núcleo é gratuito, sob a licença Apache 2.0.",
          "Roda com Node.js no macOS, Linux e Windows.",
          "A telemetria anônima de uso vem ativada e pode ser desligada."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o MartinLoop?",
        "anchor": "what-is-martinloop"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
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
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
        "label": "Leituras relacionadas",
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
            "text": "O MartinLoop é uma camada de linha de comando que delimita, confere e registra o trabalho de um agente de programação."
          },
          {
            "type": "plain-terms",
            "text": "Você informa a tarefa, um comando de teste e um limite de gasto; o agente que você já usa escreve o código, e o MartinLoop decide se a execução terminou, parou ou precisa de uma pessoa."
          }
        ],
        "items": [
          "Versão atual: 1.0.0, publicada em 27 de novembro de 2026 no GitHub e no npm.",
          "Resultados: toda execução termina como VERIFIED, STOPPED ou NEEDS REVIEW.",
          "Custo: a ferramenta de linha de comando é grátis; há um painel hospedado pago.",
          "Fabricante: os termos adotam a lei de Ontário, no Canadá."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseada apenas em fontes publicadas, lidas em 25 de dezembro de 2026. A PromptQuorum não executou nenhum comando do MartinLoop; confiabilidade e economia não foram avaliadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o MartinLoop",
        "content": "**Confira a versão do Node.js e o caminho de modelo que pretende usar antes da primeira execução controlada.**",
        "items": [
          "Versões divergentes: a [página de instalação](https://martinloop.com/install) diz Node.js 18 ou superior, mas o [pacote npm](https://www.npmjs.com/package/martin-loop) 1.0.0 exige Node.js 20 ou superior. Use 20 ou superior.",
          "Modelos locais: veja em [Modelos locais](#local-models) o que esse caminho faz e não faz.",
          "Rede: veja em [Fluxo de dados e privacidade](#privacy) o que é enviado por padrão e como desligar.",
          "Um resultado positivo é restrito: segundo o fabricante, VERIFIED significa que suas verificações passaram, não que o código está correto ou pronto para merge.",
          "O que esta página acrescenta: o limite com modelos locais, o texto sobre privacidade e quatro alternativas em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o MartinLoop."
      },
      "overview": {
        "id": "what-is-martinloop",
        "title": "O que é o MartinLoop?",
        "content": [
          "**O MartinLoop não é mais um agente de programação: ele envolve a tarefa executada por um agente como Claude Code, Codex CLI ou Gemini CLI.** Oferece linha de comando e um servidor Model Context Protocol (MCP), e o [repositório](https://github.com/Keesan12/martin-loop) publica o código.",
          "Segundo a documentação, você define o objetivo, um comando verificador como seus testes, um orçamento, um limite de tentativas e os caminhos permitidos. O MartinLoop acompanha tentativas e custo, encerra execuções que atingem um limite e guarda um registro com o motivo da parada.",
          "A [página About](https://martinloop.com/about) cita Vakeesan Mahalingam como fundador e diretor-presidente e conta que o projeto nasceu após uma execução sem supervisão custar 65 dólares em uma noite."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O MartinLoop é instalado com um comando no terminal e precisa do Node.js; a documentação não cita instalador gráfico.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Instalar e iniciar",
            "Como obter": "`npx -y martin-loop@latest start` (macOS, Linux, Windows)"
          },
          {
            "Opção": "Instalação global",
            "Como obter": "`npm install -g martin-loop`"
          },
          {
            "Opção": "Site",
            "Como obter": "[martinloop.com](https://martinloop.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/Keesan12/martin-loop), Apache 2.0"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[martinloop.com/privacy](https://martinloop.com/privacy)"
          },
          {
            "Opção": "Ferramenta de linha de comando",
            "Como obter": "Grátis"
          },
          {
            "Opção": "Developer Pro",
            "Como obter": "US$ 49 por mês: painel hospedado, histórico de custos, recibos"
          }
        ],
        "note": "Planos e preço conforme a [página de preços](https://martinloop.com/pricing); Growth tem lista de espera e Enterprise é sob consulta. O painel hospedado é proprietário. O consumo cobrado pelo seu provedor de modelos é à parte. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**Para quem usa IA local, o ponto decisivo é o texto do próprio fabricante: \"Full governed workspace editing on this path is being hardened before we promote it, so we do not claim it as a finished coding worker yet.\"** (Ou seja: a edição controlada de arquivos por esse caminho ainda está sendo reforçada e não é apresentada como pronta.) A frase está na [página inicial](https://martinloop.com), sobre endpoints compatíveis com OpenAI, hospedados ou locais.",
          "A [página de modelos suportados](https://github.com/Keesan12/martin-loop/blob/main/docs/reference/model-support.md) descreve o funcionamento: o MartinLoop envia ao endpoint um recorte limitado do repositório, aceita somente edições de texto estruturadas dentro dos caminhos permitidos e então roda a sua verificação. A escolha é feita com `--engine openai`, definindo `MARTIN_OPENAI_BASE_URL` e `MARTIN_OPENAI_MODEL`."
        ],
        "items": [
          "Um servidor na mesma máquina, como o Ollama em localhost, não precisa de chave de API.",
          "Um servidor em outra máquina sem chave precisa ser autorizado explicitamente com `MARTIN_OPENAI_AUTH_POSTURE=remote_no_auth`, segundo o código do [pacote publicado](https://www.npmjs.com/package/martin-loop).",
          "Com chave, o mesmo código só a envia a um servidor remoto por HTTPS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Os registros de execução ficam no computador, mas a ferramenta envia telemetria anônima de produto se você não desativar.** O [README](https://github.com/Keesan12/martin-loop#telemetry--privacy) diz que ela vem ativada em uma nova instalação interativa e fica retida até a exibição de um aviso único.",
          "O README lista como dados enviados um ID de instalação e de sessão, versões, sistema operacional, categoria do comando, duração e sucesso ou falha, e afirma que código, prompts, caminhos e segredos nunca são enviados.",
          "A [política de privacidade](https://martinloop.com/privacy), datada de 4 de abril de 2026, diz que o núcleo não envia dados aos servidores do MartinLoop a menos que você conecte um serviço hospedado ou ative uma integração. Esse texto não menciona a telemetria padrão: confira suas configurações.",
          "Para desligar, execute `martin telemetry off` ou defina `DO_NOT_TRACK=1`. À parte disso, o agente de programação por baixo continua falando com o provedor de modelos configurado nele."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Desenvolvedores que já usam Claude Code, Codex ou Gemini CLI** e querem um teto firme de gasto e tentativas.",
          "**Quem deixa agentes sem supervisão** e quer ler depois o motivo da parada e o registro.",
          "**Times com um comando de teste confiável,** porque a verificação decide o resultado."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Economia.** O site cita custo menor em uma tarefa de benchmark própria; a PromptQuorum não reproduziu.",
          "**Confiabilidade dos limites.** Nada foi executado: condições de parada e evidências de reversão não foram testadas.",
          "**Resultados com modelos locais.** Nenhum modelo local foi testado com a ferramenta."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Tipo",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[opencode](/pt/power-local-llm/opencode-review)",
            "Tipo": "Agente de programação",
            "Principal diferença": "Escreve o código e aceita provedores de modelos locais"
          },
          {
            "Ferramenta": "[goose](/pt/power-local-llm/goose-review)",
            "Tipo": "Agente com foco local",
            "Principal diferença": "Executa tarefas direto e conecta ao Ollama"
          },
          {
            "Ferramenta": "[Emdash](/pt/power-local-llm/emdash-review)",
            "Tipo": "App de desktop",
            "Principal diferença": "Roda várias CLIs de agentes lado a lado"
          },
          {
            "Ferramenta": "[opcode](/pt/power-local-llm/opcode-review)",
            "Tipo": "Interface de desktop",
            "Principal diferença": "Sessões e acompanhamento de uso do Claude Code"
          }
        ],
        "note": "Com base em nossas análises e nas descrições dos projetos; nenhum foi testado contra o MartinLoop."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Dá para ver o custo dos meus loops antes de mudar algo?",
            "a": "O README oferece `npx -y martin-loop@latest audit`, que lê na sua máquina o histórico de sessões do Claude Code; com `--offline` não há consulta pública de preços."
          },
          {
            "q": "Substitui a CI ou a revisão de código?",
            "a": "Não. O fabricante diz que CI, ferramentas de revisão e scanners de segurança continuam valendo."
          },
          {
            "q": "Preciso de conta?",
            "a": "Não para a linha de comando. A conta só importa para o painel hospedado e recursos de equipe."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O MartinLoop vale um teste se você já delega tarefas a um agente de programação apoiado na nuvem e quer limites e registro em volta. Se o plano é programar totalmente em local, espere o fabricante dar esse caminho como pronto ou comece por um agente que use modelos locais diretamente. Nos dois casos, leia o aviso de telemetria e teste antes em um repositório descartável."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do MartinLoop](https://martinloop.com) — páginas inicial, de instalação, preços, FAQ, About e termos, lidas em 25 de dezembro de 2026.",
          "[Política de privacidade](https://martinloop.com/privacy) — datada de 4 de abril de 2026.",
          "[Repositório no GitHub](https://github.com/Keesan12/martin-loop) e [versões](https://github.com/Keesan12/martin-loop/releases) — README e documentação, lidos em 25 de dezembro de 2026.",
          "[Pacote npm](https://www.npmjs.com/package/martin-loop) — versão 1.0.0, lido em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[opencode: Análise](/pt/power-local-llm/opencode-review) — um agente de programação aberto para o terminal.",
          "[goose: Análise](/pt/power-local-llm/goose-review) — um agente com foco local para código e automação.",
          "[Emdash: Análise](/pt/power-local-llm/emdash-review) — agentes de programação em paralelo num app.",
          "[opcode: Análise](/pt/power-local-llm/opcode-review) — uma interface de desktop para o Claude Code.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "MartinLoop والنماذج المحلية: ما الذي لم يكتمل بعد",
    "seoTitle": "MartinLoop والنماذج المحلية: ما الذي لم يكتمل بعد",
    "intro": "MartinLoop أداة سطر أوامر مفتوحة المصدر من [martinloop.com](https://martinloop.com) تحيط وكلاء البرمجة بسقف للميزانية وحدود للنطاق وفحوص تحقق وسجلات تشغيل. تعتمد هذه المراجعة على الموقع الرسمي ومستودع GitHub وحزمة npm المنشورة، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum الأداة ولم تختبرها.",
    "metaDescription": "مراجعة MartinLoop: موقعه لا يصف مسار النماذج المحلية بأنه مكتمل بعد. تعرّف على القياس عن بُعد المفعّل افتراضياً وإصدار Node.js والتكلفة قبل التثبيت.",
    "twitterDescription": "مراجعة MartinLoop: ما يقوله موقعه عن النماذج المحلية، وما ترسله الأداة افتراضياً، وتكلفتها، وما يجب فحصه قبل التثبيت.",
    "audience": "مطورون يستخدمون وكلاء البرمجة ويريدون معرفة ملاءمة MartinLoop للنماذج المحلية، وما يغادر الجهاز، وتكلفته.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة MartinLoop",
    "targetKeywords": [
      "مراجعة martinloop",
      "martin loop وكيل برمجة",
      "martinloop ollama",
      "martinloop نماذج محلية",
      "martinloop القياس عن بعد",
      "martin-loop npm",
      "سقف ميزانية وكيل البرمجة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**لا يكتب MartinLoop الشيفرة بنفسه، بل يضبط عمل وكلاء البرمجة مثل Claude Code وCodex وGemini CLI.** **وإذا أردت تشغيله مع نموذج محلي، فانتبه إلى أن موقعه لا يصف هذا المسار بعد بأنه منفّذ برمجة مكتمل.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل MartinLoop مع النماذج المحلية؟",
        "answer": "نعم، عبر محركه المتوافق مع OpenAI، وتذكر الوثائق Ollama وLM Studio والخوادم المتوافقة مع llama.cpp. ويتعامل المطوّر مع هذا المسار بوصفه أقل نضجاً من مسارات الوكلاء الأصلية الثلاثة.",
        "bullets": [
          "النواة مجانية برخصة Apache 2.0.",
          "تعمل عبر Node.js على macOS وLinux وWindows.",
          "القياس المجهول للاستخدام مفعّل افتراضياً ويمكن إيقافه."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو MartinLoop؟",
        "anchor": "what-is-martinloop"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "النماذج المحلية",
        "anchor": "local-models"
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
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
        "label": "الحكم",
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
            "text": "MartinLoop طبقة سطر أوامر تقيّد عمل وكيل البرمجة وتفحصه وتسجّله."
          },
          {
            "type": "plain-terms",
            "text": "تحدد المهمة وأمر الاختبار وحد الإنفاق، فيكتب وكيلك المعتاد الشيفرة ويقرر MartinLoop هل اكتمل التشغيل أو توقف أو يحتاج إلى إنسان."
          }
        ],
        "items": [
          "الإصدار الحالي: 1.0.0، نُشر في 27 نوفمبر 2026 على GitHub وnpm.",
          "النتائج: ينتهي كل تشغيل بحالة VERIFIED أو STOPPED أو NEEDS REVIEW.",
          "التكلفة: أداة سطر الأوامر مجانية، وهناك لوحة مستضافة مدفوعة.",
          "الجهة المقدمة: تنص الشروط على قانون مقاطعة أونتاريو في كندا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد على مصادر منشورة فقط قُرئت في 25 ديسمبر 2026. لم ننفّذ أي أمر، لذا لا نقيّم الموثوقية ولا التوفير."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت MartinLoop",
        "content": "**تحقق من إصدار Node.js ومن مسار النموذج الذي تنوي استخدامه قبل أول تشغيل مضبوط.**",
        "items": [
          "تعارض في المتطلبات: تذكر [صفحة التثبيت](https://martinloop.com/install) Node.js 18 أو أحدث، بينما تشترط [حزمة npm](https://www.npmjs.com/package/martin-loop) 1.0.0 الإصدار 20 أو أحدث. استخدم 20 أو أحدث.",
          "النماذج المحلية: راجع [النماذج المحلية](#local-models) لمعرفة ما يفعله هذا المسار وما لا يفعله.",
          "الشبكة: راجع [تدفق البيانات والخصوصية](#privacy) لمعرفة ما يُرسل افتراضياً وكيف توقفه.",
          "نتيجة النجاح محدودة المعنى: بحسب المطوّر تعني VERIFIED أن فحوصك نجحت، لا أن الشيفرة صحيحة أو جاهزة للدمج.",
          "ما تضيفه هذه الصفحة: حدود النماذج المحلية وصياغة الخصوصية وأربعة بدائل في مكان واحد."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum أداة MartinLoop ولم تختبرها."
      },
      "overview": {
        "id": "what-is-martinloop",
        "title": "ما هو MartinLoop؟",
        "content": [
          "**MartinLoop ليس وكيل برمجة آخر، بل يحيط بالمهمة التي ينفذها وكيل مثل Claude Code أو Codex CLI أو Gemini CLI.** يوفر واجهة سطر أوامر وخادم Model Context Protocol ‏(MCP)، وشيفرته منشورة في [المستودع](https://github.com/Keesan12/martin-loop).",
          "بحسب الوثائق تحدد الهدف وأمر التحقق (مثل اختباراتك) والميزانية والحد الأقصى للمحاولات والمسارات المسموح بها. ثم يتتبع MartinLoop المحاولات والتكلفة ويوقف التشغيل عند بلوغ الحد ويحفظ سجلاً بسبب التوقف.",
          "تذكر [صفحة About](https://martinloop.com/about) أن Vakeesan Mahalingam هو المؤسس والرئيس التنفيذي، وأن الفكرة بدأت بعد تشغيل دون مراقبة كلّف 65 دولاراً في ليلة واحدة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يُثبَّت MartinLoop بأمر واحد في الطرفية ويحتاج إلى Node.js، ولا تذكر الوثائق مثبّتاً رسومياً.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "التثبيت والبدء",
            "طريقة الحصول": "`npx -y martin-loop@latest start` (macOS وLinux وWindows)"
          },
          {
            "الخيار": "تثبيت عام",
            "طريقة الحصول": "`npm install -g martin-loop`"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[martinloop.com](https://martinloop.com)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/Keesan12/martin-loop)، Apache 2.0"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[martinloop.com/privacy](https://martinloop.com/privacy)"
          },
          {
            "الخيار": "أداة سطر الأوامر",
            "طريقة الحصول": "مجانية"
          },
          {
            "الخيار": "Developer Pro",
            "طريقة الحصول": "$49 شهرياً: لوحة مستضافة وسجل التكاليف وإيصالات التشغيل"
          }
        ],
        "note": "الخطط والسعر بحسب [صفحة الأسعار](https://martinloop.com/pricing)؛ خطة Growth بقائمة انتظار وEnterprise بالتواصل. اللوحة المستضافة احتكارية، ورسوم مزوّد النموذج منفصلة."
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية",
        "content": [
          "**الأهم لمستخدمي الذكاء الاصطناعي المحلي هو نص المطوّر نفسه: \"Full governed workspace editing on this path is being hardened before we promote it, so we do not claim it as a finished coding worker yet.\"** (أي أن تعديل الملفات المضبوط على هذا المسار ما زال قيد التحصين ولا يُعلن عنه مكتملاً.) ترد الجملة في [الصفحة الرئيسية](https://martinloop.com) ضمن نقاط الاتصال المتوافقة مع OpenAI المستضافة والمحلية.",
          "تشرح [صفحة دعم النماذج](https://github.com/Keesan12/martin-loop/blob/main/docs/reference/model-support.md) طريقة العمل: يرسل MartinLoop لقطة محدودة من المستودع إلى نقطة الاتصال، ولا يقبل إلا تعديلات نصية منظمة ضمن المسارات المسموح بها، ثم يشغّل فحصك. تختاره عبر `--engine openai` وتضبط `MARTIN_OPENAI_BASE_URL` و`MARTIN_OPENAI_MODEL`."
        ],
        "items": [
          "الخادم على الجهاز نفسه، مثل Ollama على localhost، لا يحتاج إلى مفتاح API.",
          "بحسب شيفرة [الحزمة المنشورة](https://www.npmjs.com/package/martin-loop)، يجب السماح صراحةً بخادم على جهاز آخر دون مفتاح عبر `MARTIN_OPENAI_AUTH_POSTURE=remote_no_auth`.",
          "وعند استخدام مفتاح لا ترسله الشيفرة نفسها إلى خادم بعيد إلا عبر HTTPS."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تبقى سجلات التشغيل محلية، لكن الأداة ترسل قياساً مجهولاً عن المنتج ما لم توقفه.** يذكر [ملف README](https://github.com/Keesan12/martin-loop#telemetry--privacy) أنه مفعّل افتراضياً في كل تثبيت تفاعلي جديد ويُحجب حتى يظهر إشعار لمرة واحدة.",
          "ويعدّد الملف البيانات المرسلة: معرّف تثبيت ومعرّف جلسة والإصدارات ونظام التشغيل ونوع الأمر والمدة والنجاح أو الفشل، ويقول إن الشيفرة والمطالبات ومسارات الملفات والأسرار لا تُرسل أبداً.",
          "أما [سياسة الخصوصية](https://martinloop.com/privacy) المؤرخة 4 أبريل 2026 فتقول إن النواة لا ترسل بيانات إلى خوادم MartinLoop ما لم تربطها بخدمة مستضافة أو تفعّل تكاملاً اختيارياً. ولا تذكر هذه الصياغة القياس الافتراضي، فاعتمد على إعداداتك.",
          "لإيقافه نفّذ `martin telemetry off` أو اضبط `DO_NOT_TRACK=1`. وعلى صعيد آخر يظل وكيل البرمجة نفسه يتصل بمزوّد النموذج الذي أعددته له."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطورون الذين يستخدمون Claude Code أو Codex أو Gemini CLI** ويريدون سقفاً صارماً للإنفاق والمحاولات.",
          "**من يتركون الوكلاء دون مراقبة** ويريدون قراءة سبب التوقف والسجل لاحقاً.",
          "**الفرق التي لديها أمر اختبار موثوق،** لأن التحقق هو ما يقرر النتيجة."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**التوفير.** يذكر الموقع تكلفة أقل في مهمة قياس خاصة به، ولم نكرر التجربة.",
          "**موثوقية الحدود.** لم ننفّذ أي تشغيل، فشروط الإيقاف وأدلة التراجع غير مختبرة.",
          "**نتائج النماذج المحلية.** لم نجرب أي نموذج محلي معه."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "النوع",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[opencode](/ar/power-local-llm/opencode-review)",
            "النوع": "وكيل برمجة",
            "الفرق الأساسي": "يكتب الشيفرة بنفسه ويدعم مزوّدي النماذج المحلية"
          },
          {
            "الأداة": "[goose](/ar/power-local-llm/goose-review)",
            "النوع": "وكيل محلي التوجه",
            "الفرق الأساسي": "ينفّذ المهام مباشرة ويتصل بـ Ollama"
          },
          {
            "الأداة": "[Emdash](/ar/power-local-llm/emdash-review)",
            "النوع": "تطبيق سطح مكتب",
            "الفرق الأساسي": "يشغّل عدة أدوات وكلاء جنباً إلى جنب"
          },
          {
            "الأداة": "[opcode](/ar/power-local-llm/opcode-review)",
            "النوع": "واجهة سطح مكتب",
            "الفرق الأساسي": "جلسات ومتابعة استخدام Claude Code"
          }
        ],
        "note": "بناءً على مراجعاتنا ووصف المشاريع لنفسها؛ لم تُختبر أي منها مقابل MartinLoop."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكنني معرفة تكلفة الحلقات قبل تغيير أي شيء؟",
            "a": "يوفر README الأمر `npx -y martin-loop@latest audit` الذي يقرأ سجل جلسات Claude Code على جهازك، ويتجاوز `--offline` الاستعلام العلني عن الأسعار."
          },
          {
            "q": "هل يغني عن CI أو مراجعة الشيفرة؟",
            "a": "لا. يقول المطوّر إن CI وأدوات المراجعة وماسحات الأمان تبقى كما هي."
          },
          {
            "q": "هل أحتاج إلى حساب؟",
            "a": "ليس لأداة سطر الأوامر. الحساب يخص اللوحة المستضافة وميزات الفرق فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "يستحق MartinLoop التجربة إذا كنت تسند المهام إلى وكيل برمجة معتمد على السحابة وتريد حدوداً وسجلاً حوله. أما إذا كانت خطتك برمجة محلية بالكامل فانتظر أن يعلن المطوّر اكتمال هذا المسار، أو ابدأ بوكيل يشغّل النماذج المحلية مباشرة. وفي الحالتين اقرأ إشعار القياس وجرّب أولاً على مستودع تجريبي."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع MartinLoop](https://martinloop.com) — الصفحة الرئيسية والتثبيت والأسعار والأسئلة وAbout والشروط، قُرئت في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://martinloop.com/privacy) — بتاريخ 4 أبريل 2026.",
          "[مستودع GitHub](https://github.com/Keesan12/martin-loop) و[الإصدارات](https://github.com/Keesan12/martin-loop/releases) — README والوثائق، قُرئت في 25 ديسمبر 2026.",
          "[حزمة npm](https://www.npmjs.com/package/martin-loop) — الإصدار 1.0.0، قُرئت في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[opencode: مراجعة](/ar/power-local-llm/opencode-review) — وكيل برمجة مفتوح المصدر للطرفية.",
          "[goose: مراجعة](/ar/power-local-llm/goose-review) — وكيل محلي التوجه للبرمجة والأتمتة.",
          "[Emdash: مراجعة](/ar/power-local-llm/emdash-review) — وكلاء برمجة متوازيون في تطبيق واحد.",
          "[opcode: مراجعة](/ar/power-local-llm/opcode-review) — واجهة سطح مكتب لـ Claude Code.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "MartinLoop와 로컬 모델: 아직 미완성인 부분",
    "seoTitle": "MartinLoop와 로컬 모델: 아직 미완성인 부분",
    "intro": "MartinLoop는 [martinloop.com](https://martinloop.com)에서 공개한 오픈소스 명령줄 도구로, 코딩 에이전트에 예산 상한, 범위 제한, 검증 검사, 실행 기록을 더합니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 웹사이트, GitHub 저장소, 배포된 npm 패키지를 바탕으로 합니다. PromptQuorum은 MartinLoop를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "MartinLoop 리뷰: 공식 사이트는 로컬 모델 경로를 아직 완성된 기능으로 소개하지 않습니다. 기본 켜짐 원격 측정, Node.js 요건, 비용을 설치 전에 확인하십시오.",
    "twitterDescription": "MartinLoop 리뷰: 로컬 모델에 대한 공식 설명, CLI가 기본으로 보내는 정보, 비용, 설치 전 확인 사항.",
    "audience": "코딩 에이전트를 쓰며 MartinLoop가 로컬 모델에 맞는지, 무엇이 기기 밖으로 나가는지, 비용이 얼마인지 알고 싶은 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "MartinLoop 리뷰",
    "targetKeywords": [
      "martinloop 리뷰",
      "martin loop 코딩 에이전트",
      "martinloop ollama",
      "martinloop 로컬 모델",
      "martinloop 원격 측정",
      "martin-loop npm",
      "코딩 에이전트 예산 제한"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**MartinLoop는 코드를 직접 작성하지 않고 Claude Code, Codex, Gemini CLI 같은 에이전트의 작업을 관리합니다.** **로컬 모델과 함께 쓰려면, 공식 사이트가 그 경로를 아직 완성된 코딩 작업자로 내세우지 않는다는 점을 알아 두어야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "MartinLoop는 로컬 모델에서 작동합니까?",
        "answer": "네, OpenAI 호환 엔진을 통해 작동하며 문서에는 Ollama, LM Studio, llama.cpp 호환 서버가 나옵니다. 다만 개발사는 세 가지 네이티브 에이전트 CLI보다 덜 성숙한 경로로 다룹니다.",
        "bullets": [
          "핵심 도구는 Apache 2.0 라이선스로 무료입니다.",
          "Node.js로 macOS, Linux, Windows에서 작동합니다.",
          "익명 사용 원격 측정이 기본으로 켜져 있으며 끌 수 있습니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "MartinLoop란",
        "anchor": "what-is-martinloop"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "로컬 모델",
        "anchor": "local-models"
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
        "label": "확인하지 못한 내용",
        "anchor": "who-should-not-use"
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
            "text": "MartinLoop는 코딩 에이전트의 작업을 제한하고 검사하고 기록하는 명령줄 계층입니다."
          },
          {
            "type": "plain-terms",
            "text": "작업, 테스트 명령, 지출 한도를 정하면 평소 쓰는 에이전트가 코드를 작성하고, MartinLoop가 완료·중단·사람 확인 필요를 판정합니다."
          }
        ],
        "items": [
          "현재 버전: 1.0.0, 2026년 11월 27일 GitHub와 npm에 공개되었습니다.",
          "결과: 모든 실행은 VERIFIED, STOPPED, NEEDS REVIEW 중 하나로 끝납니다.",
          "비용: 명령줄 도구는 무료이며 호스팅 대시보드는 유료입니다.",
          "제공사: 이용약관의 준거법은 캐나다 온타리오주입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공개 자료만을 바탕으로 합니다(2026년 12월 25일 확인). 명령을 실행하지 않았으므로 신뢰성과 절감 효과는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "MartinLoop를 설치하기 전에",
        "content": "**첫 관리 실행 전에 Node.js 버전과 사용할 모델 경로를 확인하십시오.**",
        "items": [
          "요건이 서로 다릅니다. [설치 페이지](https://martinloop.com/install)는 Node.js 18 이상이라고 하지만 [npm 패키지](https://www.npmjs.com/package/martin-loop) 1.0.0은 20 이상을 요구합니다. 20 이상을 사용하십시오.",
          "로컬 모델: 이 경로가 하는 일과 하지 않는 일은 [로컬 모델](#local-models)에 정리했습니다.",
          "네트워크: 기본으로 전송되는 내용과 끄는 방법은 [데이터 흐름과 개인정보](#privacy)를 보십시오.",
          "성공 판정의 범위는 좁습니다. 개발사에 따르면 VERIFIED는 설정한 검사가 통과했다는 뜻이지 코드가 정확하거나 병합해도 된다는 뜻은 아닙니다.",
          "이 페이지에서 더하는 내용: 로컬 모델의 한계, 개인정보 문구, 네 가지 대안을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 MartinLoop를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-martinloop",
        "title": "MartinLoop란",
        "content": [
          "**MartinLoop는 또 하나의 코딩 에이전트가 아니라 Claude Code, Codex CLI, Gemini CLI 같은 에이전트의 작업을 바깥에서 관리하는 도구입니다.** 명령줄 인터페이스와 Model Context Protocol(MCP) 서버를 제공하며 소스는 [저장소](https://github.com/Keesan12/martin-loop)에 공개되어 있습니다.",
          "문서에 따르면 목표, 테스트 같은 검증 명령, 예산, 최대 시도 횟수, 허용할 파일 경로를 정합니다. 그러면 MartinLoop가 시도와 비용을 추적하고, 한도에 도달한 실행을 멈추며, 중단 사유가 담긴 기록을 남깁니다.",
          "[About 페이지](https://martinloop.com/about)는 Vakeesan Mahalingam을 창업자 겸 CEO로 소개하며, 무인 실행 한 번에 하룻밤 65달러가 든 경험에서 시작했다고 설명합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**터미널 명령 하나로 설치하며 Node.js가 필요합니다. 문서에는 그래픽 설치 프로그램이 나오지 않습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "설치 후 시작",
            "받는 방법": "`npx -y martin-loop@latest start` (macOS, Linux, Windows)"
          },
          {
            "항목": "전역 설치",
            "받는 방법": "`npm install -g martin-loop`"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[martinloop.com](https://martinloop.com)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/Keesan12/martin-loop), Apache 2.0"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[martinloop.com/privacy](https://martinloop.com/privacy)"
          },
          {
            "항목": "명령줄 도구",
            "받는 방법": "무료"
          },
          {
            "항목": "Developer Pro",
            "받는 방법": "월 $49: 호스팅 대시보드, 비용 내역, 실행 기록"
          }
        ],
        "note": "요금제와 가격은 [가격 페이지](https://martinloop.com/pricing) 기준이며 Growth는 대기자 명단, Enterprise는 문의 방식입니다. 호스팅 대시보드는 독점 소프트웨어이고 모델 제공사의 사용료는 별도입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델",
        "content": [
          "**로컬 AI 사용자에게 중요한 것은 개발사의 표현입니다. \"Full governed workspace editing on this path is being hardened before we promote it, so we do not claim it as a finished coding worker yet.\"** (요지: 이 경로의 관리형 파일 편집은 아직 보강 중이며 완성된 코딩 작업자로 내세우지 않습니다.) 이 문장은 [홈페이지](https://martinloop.com)의 호스팅 및 로컬 OpenAI 호환 엔드포인트 항목에 있습니다.",
          "[모델 지원 페이지](https://github.com/Keesan12/martin-loop/blob/main/docs/reference/model-support.md)에 따르면 MartinLoop는 저장소의 제한된 스냅샷을 엔드포인트로 보내고, 허용 경로 안의 구조화된 텍스트 편집만 받아들인 뒤 검증을 실행합니다. `--engine openai`를 선택하고 `MARTIN_OPENAI_BASE_URL`와 `MARTIN_OPENAI_MODEL`을 설정합니다."
        ],
        "items": [
          "같은 컴퓨터의 서버(예: localhost의 Ollama)는 API 키가 필요 없습니다.",
          "[배포 패키지](https://www.npmjs.com/package/martin-loop) 코드에 따르면 키 없이 다른 컴퓨터의 서버를 쓰려면 `MARTIN_OPENAI_AUTH_POSTURE=remote_no_auth`로 명시적으로 허용해야 합니다.",
          "키를 쓰는 경우 같은 코드는 원격 서버에 HTTPS로만 보냅니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**실행 기록은 로컬에 저장되지만, 끄지 않으면 명령줄 도구가 익명 제품 원격 측정 정보를 보냅니다.** [README](https://github.com/Keesan12/martin-loop#telemetry--privacy)에 따르면 새 대화형 설치에서는 기본으로 켜져 있고, 일회성 안내가 표시되기 전까지는 전송이 보류됩니다.",
          "README는 전송 항목으로 설치 ID, 세션 ID, 버전, 운영체제, 명령 종류, 소요 시간, 성공 여부를 들며 소스 코드, 프롬프트, 파일 경로, 비밀 정보는 보내지 않는다고 밝힙니다.",
          "2026년 4월 4일자 [개인정보 처리방침](https://martinloop.com/privacy)은 호스팅 서비스를 연결하거나 선택 연동을 켜지 않는 한 핵심 도구가 MartinLoop 서버로 데이터를 보내지 않는다고 적고 있습니다. 이 문구는 기본 원격 측정을 언급하지 않으므로 실제 설정을 확인하십시오.",
          "끄려면 `martin telemetry off`를 실행하거나 `DO_NOT_TRACK=1`을 설정합니다. 이와 별개로 아래에서 작동하는 코딩 에이전트는 설정된 모델 제공사와 계속 통신합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**이미 Claude Code, Codex, Gemini CLI를 쓰며** 지출과 시도 횟수에 확실한 상한을 두려는 개발자.",
          "**에이전트를 무인으로 실행하고** 나중에 중단 사유와 기록을 보려는 사용자.",
          "**믿을 만한 테스트 명령이 있는 팀.** 결과는 검증이 결정하기 때문입니다."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**비용 절감.** 사이트는 자체 벤치마크 과제의 비용 감소를 제시하지만 재현하지 않았습니다.",
          "**한도의 신뢰성.** 실행하지 않았으므로 중단 조건과 롤백 기록은 검증되지 않았습니다.",
          "**로컬 모델 결과.** 어떤 로컬 모델도 함께 써 보지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "유형",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[opencode](/ko/power-local-llm/opencode-review)",
            "유형": "코딩 에이전트",
            "주요 차이": "코드를 직접 작성하며 로컬 모델 제공사를 지원"
          },
          {
            "도구": "[goose](/ko/power-local-llm/goose-review)",
            "유형": "로컬 중심 에이전트",
            "주요 차이": "작업을 직접 수행하고 Ollama에 연결"
          },
          {
            "도구": "[Emdash](/ko/power-local-llm/emdash-review)",
            "유형": "데스크톱 앱",
            "주요 차이": "여러 에이전트 CLI를 나란히 실행"
          },
          {
            "도구": "[opcode](/ko/power-local-llm/opcode-review)",
            "유형": "데스크톱 UI",
            "주요 차이": "Claude Code 세션과 사용량 관리"
          }
        ],
        "note": "자체 리뷰와 각 프로젝트의 설명을 바탕으로 하며 MartinLoop와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "설정을 바꾸기 전에 반복 비용을 볼 수 있습니까?",
            "a": "README의 `npx -y martin-loop@latest audit`는 컴퓨터에 있는 Claude Code 세션 기록을 읽습니다. `--offline`을 붙이면 공개 가격 조회를 생략합니다."
          },
          {
            "q": "CI나 코드 리뷰를 대체합니까?",
            "a": "아닙니다. 개발사는 기존 CI, 리뷰 도구, 보안 스캐너를 그대로 쓴다고 설명합니다."
          },
          {
            "q": "계정이 필요합니까?",
            "a": "명령줄 도구에는 필요 없습니다. 계정은 호스팅 대시보드와 팀 기능에만 해당합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "클라우드 기반 코딩 에이전트에 작업을 맡기면서 한도와 기록이 필요하다면 MartinLoop를 시험해 볼 만합니다. 완전한 로컬 코딩 환경이 목표라면 개발사가 이 경로를 완성했다고 할 때까지 기다리거나 로컬 모델을 직접 쓰는 에이전트로 시작하십시오. 어느 쪽이든 원격 측정 안내를 읽고 버려도 되는 저장소에서 먼저 시험하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[MartinLoop 웹사이트](https://martinloop.com) — 홈, 설치, 가격, FAQ, About, 약관 페이지, 2026년 12월 25일 확인.",
          "[개인정보 처리방침](https://martinloop.com/privacy) — 2026년 4월 4일자.",
          "[GitHub 저장소](https://github.com/Keesan12/martin-loop)와 [릴리스](https://github.com/Keesan12/martin-loop/releases) — README 및 문서, 2026년 12월 25일 확인.",
          "[npm 패키지](https://www.npmjs.com/package/martin-loop) — 버전 1.0.0, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[opencode: 리뷰](/ko/power-local-llm/opencode-review) — 터미널용 오픈소스 코딩 에이전트.",
          "[goose: 리뷰](/ko/power-local-llm/goose-review) — 코딩과 자동화를 위한 로컬 중심 에이전트.",
          "[Emdash: 리뷰](/ko/power-local-llm/emdash-review) — 하나의 앱에서 병렬로 돌리는 코딩 에이전트.",
          "[opcode: 리뷰](/ko/power-local-llm/opcode-review) — Claude Code용 데스크톱 UI.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
