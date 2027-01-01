// Codex CLI Review — /power-local-llm/codex-cli-review
// Coding agent in the terminal by OpenAI; local models via --oss (Ollama, LM Studio).
// Sources read 2026-12-25 (no hands-on testing): see docs/name-search-facts/codex-cli.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://developers.openai.com/codex/cli",
    "nugget": {
      "angle": "OpenAI's open-source coding agent on a local model with one flag",
      "fact": "The configuration docs say Codex can run against a local open-source provider such as Ollama or LM Studio when you pass --oss; the licence is Apache-2.0.",
      "sourceUrl": "https://learn.chatgpt.com/docs/config-file/config-advanced",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "Codex CLI Review: OpenAI's Coding Agent With Local Models",
    "seoTitle": "Codex CLI Review: OpenAI's Coding Agent With Local Models",
    "intro": "[Codex CLI](https://developers.openai.com/codex/cli) is OpenAI’s coding agent for the terminal. It runs on your computer and normally calls OpenAI models, but the `--oss` flag points it at a local Ollama or LM Studio server.",
    "metaDescription": "One flag, --oss, runs OpenAI's open-source Codex CLI on a local Ollama or LM Studio model. Setup steps, requirements, usage, mistakes and alternatives.",
    "twitterDescription": "Codex CLI review: OpenAI's open-source terminal coding agent can work with a model on your own computer through one flag, --oss.",
    "audience": "Developers who want to use OpenAI’s terminal coding agent with a model on their own computer and want to know the limits first.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "codex cli local models",
    "targetKeywords": [
      "codex cli local models",
      "codex cli ollama",
      "codex cli oss",
      "codex cli lm studio",
      "codex cli privacy",
      "codex cli telemetry",
      "codex cli plans"
    ],
    "current_models_mentioned": [
      "gpt-oss"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Codex CLI lets you run OpenAI's open-source coding agent with a model on your own computer: one flag, `--oss`, connects it to Ollama or LM Studio.** A custom server works too if it speaks OpenAI's Responses API, because chat-completions support was removed.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Codex CLI run fully on local models?",
        "answer": "Yes for model requests: `--oss` sends them to Ollama or LM Studio on your machine. The program has its own telemetry setting, which is on by default.",
        "bullets": [
          "`--oss` offers Ollama and LM Studio as providers.",
          "Ollama must be version 0.13.4 or newer.",
          "Ollama’s documentation recommends at least 64k tokens of context.",
          "Licence: Apache-2.0."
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
        "label": "Before You Install Codex CLI",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Codex CLI?",
        "anchor": "what-is-codex-cli"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Running It With Local Models",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Privacy",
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
            "text": "Codex CLI is an open-source coding agent from OpenAI that reads, edits and runs code from your terminal."
          },
          {
            "type": "plain-terms",
            "text": "You type a task in the terminal and an AI model works through your project, using either OpenAI’s service or a model running on your own computer."
          }
        ],
        "items": [
          "Latest stable release: 0.180.0, 23 December 2026; last commit read: 28 December 2026.",
          "Free to download; OpenAI models need a ChatGPT plan or an API key.",
          "Local providers: Ollama and LM Studio.",
          "Anonymous usage data goes to OpenAI unless you turn it off."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed or run Codex CLI. This page is based on the repository and the OpenAI and Ollama documentation."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Codex CLI",
        "content": "**Four things decide whether it fits your setup.**",
        "items": [
          "**Server type:** the [provider code](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) rejects the old chat format; a custom server must offer the Responses API.",
          "**Model size:** without `-m`, `--oss` uses gpt-oss 20B and downloads it if it is missing, per the source code.",
          "**Telemetry:** set `enabled = false` under `[analytics]` to switch it off, per the [configuration docs](https://learn.chatgpt.com/docs/config-file/config-advanced).",
          "**Windows:** the README offers a PowerShell installer, while the [install document](https://github.com/openai/codex/blob/main/docs/install.md) still lists Windows 11 via WSL2."
        ]
      },
      "overview": {
        "id": "what-is-codex-cli",
        "title": "What Is Codex CLI?",
        "content": [
          "**Codex CLI inspects code, edits files and runs commands in your repository from the terminal.** OpenAI documents `codex exec` for scripts and CI, session resume, code review of your changes, subagents, skills and MCP connections.",
          "It is separate from the cloud agent Codex Web and from the Codex desktop app. The README points editor users to an IDE extension."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install it with one command; the GitHub releases also carry plain binaries.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[developers.openai.com/codex/cli](https://developers.openai.com/codex/cli)"
          },
          {
            "Option": "macOS / Linux",
            "How to get it": "`curl -fsSL https://chatgpt.com/codex/install.sh | sh`"
          },
          {
            "Option": "Windows",
            "How to get it": "PowerShell: `irm https://chatgpt.com/codex/install.ps1 | iex`"
          },
          {
            "Option": "npm / Homebrew",
            "How to get it": "`npm install -g @openai/codex` or `brew install --cask codex`"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[OpenAI privacy policy](https://openai.com/policies/row-privacy-policy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/openai/codex](https://github.com/openai/codex), Apache-2.0"
          }
        ],
        "note": "The [pricing page](https://learn.chatgpt.com/docs/pricing) lists the CLI for Plus ($20 a month), Pro, Business, Enterprise, Edu and API keys, not for Free or Go. System requirements: macOS 12+, Ubuntu 20.04+ or Debian 10+, 4 GB RAM minimum and 8 GB recommended, without counting a local model."
      },
      "localModels": {
        "id": "local-models",
        "title": "Running It With Local Models",
        "content": [
          "**A local setup needs a running model server first, then one flag.**"
        ],
        "numberedItems": [
          "Install Ollama or LM Studio and start its server; LM Studio needs the server switched on.",
          "Give the model enough context: Ollama’s [Codex page](https://docs.ollama.com/integrations/codex) asks for at least 64k tokens.",
          "Start `codex --oss`, or add `--local-provider lmstudio` or `--local-provider ollama`. Ollama also offers `ollama launch codex` as a quick setup.",
          "Pick another model with `-m`, for example `codex --oss -m gpt-oss:120b`."
        ],
        "items": [
          "Set `oss_provider` in `config.toml` to skip the provider question; `codex exec` stops with an error if neither is set.",
          "An [open issue](https://github.com/openai/codex/issues/26234) reports trouble with MCP tools on non-OpenAI Responses providers such as Ollama and LM Studio. That is a user report.",
          "A small local model is not the same as the hosted models Codex is built around."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Work in a repository.** Start `codex --oss` in your project folder and describe the task; the agent reads, edits and runs code.",
          "**Scripts and CI.** `codex exec` runs a task without the interactive screen.",
          "**A larger local model.** `codex --oss -m gpt-oss:120b` picks it, if your machine can hold it.",
          "**Continue later.** OpenAI documents resuming an earlier session and reviewing your code changes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**A chat-completions-only server.** `wire_api = \"chat\"` is no longer supported and stops with an error.",
          "**Too little context.** Ollama asks for at least 64k tokens for Codex.",
          "**Picking a `:cloud` model as \"local\".** Ollama's cloud models do not run on your machine.",
          "**Thinking `--oss` turns telemetry off.** It does not; set it in the `[analytics]` table.",
          "**`codex exec` without a provider.** Set `oss_provider` or pass `--local-provider`, otherwise it exits with an error.",
          "**Using `--yolo` by habit.** It removes approvals and sandbox together."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With OpenAI models, your prompts and the code the agent reads for them are sent to OpenAI.** Its [privacy policy](https://openai.com/policies/row-privacy-policy/) says content from individual users may be used to train models and that you can opt out in the data controls; business and API content is covered by separate agreements.",
          "With `--oss`, model requests go to the server on your machine. By default Codex still sends usage and health data that OpenAI describes as anonymous to OpenAI, and it saves session transcripts under `~/.codex`; `persistence = \"none\"` in the `[history]` table turns transcripts off. Ollama’s cloud models, which its Codex page also shows, do not run on your machine."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[OpenCode](/power-local-llm/opencode-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free core, paid hosted models optional / MIT",
            "Key difference": "Terminal and desktop agent with many model providers"
          },
          {
            "Tool": "[Aider](/power-local-llm/aider-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Terminal pair programmer built around git diffs"
          },
          {
            "Tool": "[goose](/power-local-llm/goose-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "General agent with desktop app and CLI"
          }
        ],
        "note": "Check each project's current licence and provider list before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need a ChatGPT subscription?",
            "a": "Not for API use: the pricing page says API-key sessions are billed at API prices. For ChatGPT sign-in it lists the CLI on paid plans."
          },
          {
            "q": "Which system can run it?",
            "a": "The releases contain builds for macOS, Linux and Windows on both common processor types."
          },
          {
            "q": "Does the sandbox remove the need to check commands?",
            "a": "No. It limits what commands may do, and the `--yolo` option removes approvals and sandbox together, which OpenAI’s own code labels extremely dangerous."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Codex CLI fits developers who already pay for ChatGPT or API access and want the option to switch to a local model. If local models are your main goal, a tool that accepts any OpenAI-compatible chat endpoint may be easier; compare OpenCode or Aider first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Codex CLI README](https://github.com/openai/codex#readme) — install routes and licence",
          "[Install document](https://github.com/openai/codex/blob/main/docs/install.md) — system requirements",
          "[Advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced) — OSS mode, analytics and history",
          "[Model provider source code](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) — Responses API rule and local ports",
          "[Ollama: Codex integration](https://docs.ollama.com/integrations/codex) — context size and commands",
          "[Codex pricing](https://learn.chatgpt.com/docs/pricing) — plans with CLI access",
          "[OpenAI privacy policy](https://openai.com/policies/row-privacy-policy/) — data use and training opt-out",
          "[Release 0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0) — version and release date"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenCode Review](/power-local-llm/opencode-review) — terminal coding agent with many providers",
          "[Aider Review](/power-local-llm/aider-review) — git-based terminal pair programmer",
          "[goose Review](/power-local-llm/goose-review) — open-source agent with desktop app",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Codex CLI Review: OpenAI's Coding Agent With Local Models",
      "description": "One flag, --oss, runs OpenAI's open-source Codex CLI on a local Ollama or LM Studio model. Setup steps, requirements, usage, mistakes and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/codex-cli-review",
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
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Codex CLI",
          "operatingSystem": "macOS, Windows, Linux",
          "softwareVersion": "0.180.0",
          "url": "https://developers.openai.com/codex/cli"
        },
        {
          "@type": "Thing",
          "name": "Coding agent"
        },
        {
          "@type": "Thing",
          "name": "Local LLM"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/codex-cli-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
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
          "name": "Codex CLI Review",
          "item": "https://www.promptquorum.com/power-local-llm/codex-cli-review"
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
    "theme": "Coding Assistants",
    "title": "Codex CLI Review: OpenAIs Coding-Agent, lokale Modelle",
    "seoTitle": "Codex CLI Review: OpenAIs Coding-Agent, lokale Modelle",
    "intro": "[Codex CLI](https://developers.openai.com/codex/cli) ist OpenAIs Coding-Agent für das Terminal. Er läuft auf Ihrem Rechner und ruft normalerweise Modelle von OpenAI auf; mit dem Schalter `--oss` richtet man ihn auf einen lokalen Server von Ollama oder LM Studio aus.",
    "metaDescription": "Mit einem Schalter, --oss, läuft OpenAIs quelloffenes Codex CLI mit Ollama oder LM Studio. Einrichtung, Anforderungen, Nutzung, Fehler, Alternativen.",
    "twitterDescription": "Codex CLI Review: OpenAIs quelloffener Terminal-Agent arbeitet mit einem Schalter, --oss, mit einem Modell auf dem eigenen Rechner.",
    "audience": "Entwicklerinnen und Entwickler, die OpenAIs Terminal-Coding-Agenten mit einem Modell auf dem eigenen Rechner nutzen wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "codex cli lokale modelle",
    "targetKeywords": [
      "codex cli lokale modelle",
      "codex cli ollama",
      "codex cli oss",
      "codex cli lm studio",
      "codex cli datenschutz",
      "codex cli telemetrie",
      "codex cli tarife"
    ],
    "current_models_mentioned": [
      "gpt-oss"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit Codex CLI läuft OpenAIs quelloffener Coding-Agent mit einem Modell auf Ihrem eigenen Rechner: Ein Schalter, `--oss`, verbindet ihn mit Ollama oder LM Studio.** Auch ein eigener Server geht, wenn er OpenAIs Responses API spricht, denn Chat Completions wird nicht mehr unterstützt.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Codex CLI vollständig mit lokalen Modellen?",
        "answer": "Für Modellanfragen ja: `--oss` schickt sie an Ollama oder LM Studio auf Ihrem Rechner. Die Telemetrie des Programms ist eine eigene Einstellung und standardmäßig an.",
        "bullets": [
          "`--oss` bietet Ollama und LM Studio als Anbieter.",
          "Ollama muss mindestens Version 0.13.4 haben.",
          "Ollamas Dokumentation empfiehlt mindestens 64k Token Kontext.",
          "Lizenz: Apache-2.0."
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
        "label": "Vor der Installation von Codex CLI",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Codex CLI?",
        "anchor": "what-is-codex-cli"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Betrieb mit lokalen Modellen",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "Codex CLI ist ein quelloffener Coding-Agent von OpenAI, der Code vom Terminal aus liest, ändert und ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben eine Aufgabe im Terminal, und ein KI-Modell arbeitet sich durch Ihr Projekt – entweder über den Dienst von OpenAI oder mit lokaler KI auf Ihrem Rechner."
          }
        ],
        "items": [
          "Neueste stabile Version: 0.180.0 vom 23. Dezember 2026; letzter gelesener Commit: 28. Dezember 2026.",
          "Kostenlos herunterladbar; für OpenAI-Modelle braucht es einen ChatGPT-Tarif oder einen API-Schlüssel.",
          "Lokale Anbieter: Ollama und LM Studio.",
          "Anonyme Nutzungsdaten gehen an OpenAI, solange Sie das nicht abschalten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Codex CLI weder installiert noch ausgeführt. Diese Seite beruht auf dem Repository sowie der Dokumentation von OpenAI und Ollama."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Codex CLI",
        "content": "**Vier Punkte entscheiden, ob es zu Ihrer Umgebung passt.**",
        "items": [
          "**Servertyp:** Der [Anbieter-Code](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) lehnt das alte Chat-Format ab; ein eigener Server muss die Responses API bieten.",
          "**Modellgröße:** Ohne `-m` verwendet `--oss` laut Quellcode gpt-oss 20B und lädt es bei Bedarf herunter.",
          "**Telemetrie:** Laut [Konfigurationsdoku](https://learn.chatgpt.com/docs/config-file/config-advanced) schaltet `enabled = false` unter `[analytics]` sie ab.",
          "**Windows:** Die README bietet ein PowerShell-Installationsskript, die [Installationsdatei](https://github.com/openai/codex/blob/main/docs/install.md) nennt noch Windows 11 über WSL2."
        ]
      },
      "overview": {
        "id": "what-is-codex-cli",
        "title": "Was ist Codex CLI?",
        "content": [
          "**Codex CLI untersucht Code, ändert Dateien und führt Befehle in Ihrem Repository aus.** OpenAI dokumentiert `codex exec` für Skripte und CI, das Fortsetzen von Sitzungen, Code-Reviews Ihrer Änderungen, Unteragenten, Skills und MCP-Anbindungen.",
          "Es ist weder der Cloud-Agent Codex Web noch die Codex-Desktop-App. Für Editoren verweist die README auf eine IDE-Erweiterung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Ein Befehl genügt zur Installation; die GitHub-Releases enthalten auch reine Programmdateien.**"
        ],
        "columns": [
          "Weg",
          "So geht es"
        ],
        "rows": [
          {
            "Weg": "Website",
            "So geht es": "[developers.openai.com/codex/cli](https://developers.openai.com/codex/cli)"
          },
          {
            "Weg": "macOS / Linux",
            "So geht es": "`curl -fsSL https://chatgpt.com/codex/install.sh | sh`"
          },
          {
            "Weg": "Windows",
            "So geht es": "PowerShell: `irm https://chatgpt.com/codex/install.ps1 | iex`"
          },
          {
            "Weg": "npm / Homebrew",
            "So geht es": "`npm install -g @openai/codex` oder `brew install --cask codex`"
          },
          {
            "Weg": "Datenschutzerklärung",
            "So geht es": "[Datenschutzrichtlinie von OpenAI](https://openai.com/policies/row-privacy-policy/)"
          },
          {
            "Weg": "Quellcode",
            "So geht es": "[github.com/openai/codex](https://github.com/openai/codex), Apache-2.0"
          }
        ],
        "note": "Die [Preisseite](https://learn.chatgpt.com/docs/pricing) führt die CLI für Plus (20 $ im Monat), Pro, Business, Enterprise, Edu und API-Schlüssel auf, nicht für Free oder Go. Voraussetzungen: macOS 12+, Ubuntu 20.04+ oder Debian 10+, mindestens 4 GB RAM, empfohlen 8 GB – ohne das lokale Modell. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "localModels": {
        "id": "local-models",
        "title": "Betrieb mit lokalen Modellen",
        "content": [
          "**Zuerst braucht es einen laufenden Modellserver, dann genügt ein Schalter.**"
        ],
        "numberedItems": [
          "Installieren Sie Ollama oder LM Studio und starten Sie den Server; bei LM Studio muss er eingeschaltet werden.",
          "Geben Sie dem Modell genug Kontext: Die [Codex-Seite von Ollama](https://docs.ollama.com/integrations/codex) verlangt mindestens 64k Token.",
          "Starten Sie `codex --oss`, bei Bedarf mit `--local-provider lmstudio` oder `--local-provider ollama`. Ollama bietet außerdem `ollama launch codex` als Schnelleinrichtung.",
          "Ein anderes Modell wählen Sie mit `-m`, etwa `codex --oss -m gpt-oss:120b`."
        ],
        "items": [
          "Mit `oss_provider` in `config.toml` entfällt die Anbieterfrage; `codex exec` bricht mit Fehler ab, wenn nichts gesetzt ist.",
          "Eine [offene Meldung](https://github.com/openai/codex/issues/26234) beschreibt Probleme mit MCP-Werkzeugen bei fremden Responses-Anbietern wie Ollama und LM Studio. Das ist ein Nutzerbericht.",
          "Ein kleines lokales Modell entspricht nicht den gehosteten Modellen, für die Codex gebaut ist."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Im Repository arbeiten.** `codex --oss` im Projektordner starten und die Aufgabe beschreiben; der Agent liest, ändert und führt Code aus.",
          "**Skripte und CI.** `codex exec` erledigt eine Aufgabe ohne interaktive Oberfläche.",
          "**Ein größeres lokales Modell.** `codex --oss -m gpt-oss:120b` wählt es, wenn der Rechner es fassen kann.",
          "**Später weitermachen.** OpenAI dokumentiert das Fortsetzen früherer Sitzungen und die Prüfung eigener Codeänderungen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Server nur mit Chat Completions.** `wire_api = \"chat\"` wird nicht mehr unterstützt und endet mit Fehler.",
          "**Zu wenig Kontext.** Ollama verlangt für Codex mindestens 64k Tokens.",
          "**Ein `:cloud`-Modell für lokal halten.** Ollamas Cloud-Modelle laufen nicht auf Ihrem Rechner.",
          "**Glauben, `--oss` schalte die Telemetrie ab.** Das tut es nicht; das geht in der Tabelle `[analytics]`.",
          "**`codex exec` ohne Anbieter.** `oss_provider` setzen oder `--local-provider` angeben, sonst Abbruch mit Fehler.",
          "**`--yolo` aus Gewohnheit.** Es entfernt Genehmigungen und Sandbox zugleich."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Mit OpenAI-Modellen gehen Ihre Eingaben und der dafür gelesene Code an OpenAI.** Laut [Datenschutzrichtlinie](https://openai.com/policies/row-privacy-policy/) dürfen Inhalte von Privatnutzern zum Training verwendet werden, mit Widerspruch in den Dateneinstellungen; für Geschäfts- und API-Inhalte gelten eigene Verträge.",
          "Mit `--oss` bleiben die Modellanfragen beim Server auf Ihrem Rechner. Standardmäßig sendet Codex trotzdem Nutzungs- und Zustandsdaten an OpenAI, laut OpenAI anonym, und speichert Sitzungsprotokolle unter `~/.codex`; `persistence = \"none\"` in der Tabelle `[history]` schaltet die Protokolle ab. Ollamas Cloud-Modelle, die die Codex-Seite ebenfalls zeigt, laufen nicht auf Ihrem Rechner."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "Tool",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Tool": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenloser Kern, gehostete Modelle optional kostenpflichtig / MIT",
            "Wichtigster Unterschied": "Agent für Terminal und Desktop mit vielen Modellanbietern"
          },
          {
            "Tool": "[Aider](/de/power-local-llm/aider-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Pair-Programmer im Terminal auf Basis von Git-Diffs"
          },
          {
            "Tool": "[goose](/de/power-local-llm/goose-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Allgemeiner Agent mit Desktop-App und CLI"
          }
        ],
        "note": "Prüfen Sie vor der Wahl die aktuelle Lizenz und Anbieterliste jedes Projekts."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich ein ChatGPT-Abo?",
            "a": "Für die API-Nutzung nicht: Laut Preisseite werden Sitzungen mit API-Schlüssel nach API-Preisen abgerechnet. Für die Anmeldung mit ChatGPT nennt sie die CLI in bezahlten Tarifen."
          },
          {
            "q": "Auf welchen Systemen läuft es?",
            "a": "Die Releases enthalten Builds für macOS, Linux und Windows für beide gängigen Prozessorarten."
          },
          {
            "q": "Ersetzt die Sandbox die Kontrolle der Befehle?",
            "a": "Nein. Sie begrenzt, was Befehle dürfen; `--yolo` hebt Rückfragen und Sandbox zugleich auf, was der Code von OpenAI selbst als äußerst gefährlich bezeichnet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Codex CLI passt zu Entwicklern, die ohnehin für ChatGPT oder die API zahlen und bei Bedarf auf ein lokales Modell wechseln wollen. Sind lokale Modelle Ihr Hauptziel, ist ein Werkzeug mit beliebigem OpenAI-kompatiblem Chat-Endpunkt womöglich einfacher; vergleichen Sie zuerst OpenCode oder Aider."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README von Codex CLI](https://github.com/openai/codex#readme) — Installationswege und Lizenz",
          "[Installationsdatei](https://github.com/openai/codex/blob/main/docs/install.md) — Systemvoraussetzungen",
          "[Erweiterte Konfiguration](https://learn.chatgpt.com/docs/config-file/config-advanced) — OSS-Modus, Telemetrie und Verlauf",
          "[Quellcode der Modellanbieter](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) — Responses-API-Pflicht und lokale Ports",
          "[Ollama: Codex-Anbindung](https://docs.ollama.com/integrations/codex) — Kontextgröße und Befehle",
          "[Codex-Preise](https://learn.chatgpt.com/docs/pricing) — Tarife mit CLI-Zugang",
          "[Datenschutzrichtlinie von OpenAI](https://openai.com/policies/row-privacy-policy/) — Datennutzung und Widerspruch",
          "[Release 0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0) — Version und Datum"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OpenCode Review](/de/power-local-llm/opencode-review) — Terminal-Agent mit vielen Anbietern",
          "[Aider Review](/de/power-local-llm/aider-review) — Git-basierter Pair-Programmer",
          "[goose Review](/de/power-local-llm/goose-review) — quelloffener Agent mit Desktop-App",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge"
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
    "theme": "Coding Assistants",
    "title": "Codex CLI Review : l’agent OpenAI avec des modèles locaux",
    "seoTitle": "Codex CLI Review : l’agent OpenAI avec des modèles locaux",
    "intro": "[Codex CLI](https://developers.openai.com/codex/cli) est l’agent de programmation en terminal d’OpenAI. Il s’exécute sur votre ordinateur et appelle en principe les modèles d’OpenAI, mais l’option `--oss` le dirige vers un serveur local Ollama ou LM Studio.",
    "metaDescription": "Avec une option, --oss, le Codex CLI open source d’OpenAI utilise Ollama ou LM Studio. Installation, configuration, usages, erreurs et alternatives.",
    "twitterDescription": "Codex CLI Review : l’agent en terminal open source d’OpenAI utilise un modèle sur votre machine avec une seule option, --oss.",
    "audience": "Les développeurs qui veulent utiliser l’agent de code en terminal d’OpenAI avec un modèle sur leur propre machine.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "codex cli modèles locaux",
    "targetKeywords": [
      "codex cli modèles locaux",
      "codex cli ollama",
      "codex cli oss",
      "codex cli lm studio",
      "codex cli confidentialité",
      "codex cli télémétrie",
      "codex cli offres"
    ],
    "current_models_mentioned": [
      "gpt-oss"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Codex CLI permet d’utiliser l’agent de code open source d’OpenAI avec un modèle sur votre propre ordinateur : une option, `--oss`, le relie à Ollama ou LM Studio.** Un serveur personnalisé convient aussi s’il parle l’API Responses d’OpenAI, Chat Completions n’étant plus pris en charge.",
    "quickAnswerTop": {
      "fr": {
        "question": "Codex CLI peut-il fonctionner entièrement avec des modèles locaux ?",
        "answer": "Pour les requêtes au modèle, oui : `--oss` les envoie à Ollama ou LM Studio sur votre machine. La télémétrie du programme est un réglage distinct, activé par défaut.",
        "bullets": [
          "`--oss` propose Ollama et LM Studio comme fournisseurs.",
          "Ollama doit être en version 0.13.4 au minimum.",
          "La documentation d’Ollama conseille au moins 64k tokens de contexte.",
          "Licence : Apache-2.0."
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
        "label": "Avant d’installer Codex CLI",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Codex CLI ?",
        "anchor": "what-is-codex-cli"
      },
      {
        "label": "Obtenir l’outil",
        "anchor": "get-it"
      },
      {
        "label": "Utilisation avec des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "Codex CLI est un agent de code open source d’OpenAI qui lit, modifie et exécute du code depuis le terminal."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez une tâche dans le terminal et un modèle d’IA parcourt votre projet, soit via le service d’OpenAI, soit avec une IA locale sur votre ordinateur."
          }
        ],
        "items": [
          "Dernière version stable : 0.180.0, le 23 décembre 2026 ; dernier commit consulté : le 28 décembre 2026.",
          "Téléchargement gratuit ; les modèles d’OpenAI exigent une offre ChatGPT ou une clé API.",
          "Fournisseurs locaux : Ollama et LM Studio.",
          "Des données d’usage anonymes partent vers OpenAI tant que vous ne désactivez pas l’envoi."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé ni exécuté Codex CLI. Cette page s’appuie sur le dépôt et sur les documentations d’OpenAI et d’Ollama."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Codex CLI",
        "content": "**Quatre points déterminent si l’outil convient à votre configuration.**",
        "items": [
          "**Type de serveur :** le [code des fournisseurs](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) refuse l’ancien format de chat ; un serveur personnalisé doit offrir l’API Responses.",
          "**Taille du modèle :** sans `-m`, `--oss` utilise gpt-oss 20B et le télécharge s’il manque, d’après le code source.",
          "**Télémétrie :** `enabled = false` sous `[analytics]` la désactive, selon la [documentation de configuration](https://learn.chatgpt.com/docs/config-file/config-advanced).",
          "**Windows :** le README propose un script PowerShell, tandis que le [document d’installation](https://github.com/openai/codex/blob/main/docs/install.md) indique encore Windows 11 via WSL2."
        ]
      },
      "overview": {
        "id": "what-is-codex-cli",
        "title": "Qu’est-ce que Codex CLI ?",
        "content": [
          "**Codex CLI examine du code, modifie des fichiers et lance des commandes dans votre dépôt.** OpenAI documente `codex exec` pour les scripts et la CI, la reprise de session, la revue de vos modifications, les sous-agents, les skills et les connexions MCP.",
          "Il ne s’agit ni de l’agent cloud Codex Web ni de l’application de bureau Codex. Pour les éditeurs, le README renvoie à une extension d’IDE."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’outil",
        "content": [
          "**Une seule commande suffit ; les versions GitHub proposent aussi des binaires seuls.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[developers.openai.com/codex/cli](https://developers.openai.com/codex/cli)"
          },
          {
            "Option": "macOS / Linux",
            "Comment l’obtenir": "`curl -fsSL https://chatgpt.com/codex/install.sh | sh`"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "PowerShell : `irm https://chatgpt.com/codex/install.ps1 | iex`"
          },
          {
            "Option": "npm / Homebrew",
            "Comment l’obtenir": "`npm install -g @openai/codex` ou `brew install --cask codex`"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Politique de confidentialité d’OpenAI](https://openai.com/policies/row-privacy-policy/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/openai/codex](https://github.com/openai/codex), Apache-2.0"
          }
        ],
        "note": "La [page des tarifs](https://learn.chatgpt.com/docs/pricing) mentionne la CLI pour Plus (20 $ par mois), Pro, Business, Enterprise, Edu et les clés API, pas pour Free ni Go. Prérequis : macOS 12+, Ubuntu 20.04+ ou Debian 10+, 4 Go de RAM au minimum et 8 Go conseillés, sans compter le modèle local. Prix en dollars US ; les prix en France peuvent varier."
      },
      "localModels": {
        "id": "local-models",
        "title": "Utilisation avec des modèles locaux",
        "content": [
          "**Il faut d’abord un serveur de modèles en marche, puis une seule option.**"
        ],
        "numberedItems": [
          "Installez Ollama ou LM Studio et démarrez son serveur ; dans LM Studio, il faut l’activer.",
          "Accordez assez de contexte au modèle : la [page Codex d’Ollama](https://docs.ollama.com/integrations/codex) demande au moins 64k tokens.",
          "Lancez `codex --oss`, en ajoutant au besoin `--local-provider lmstudio` ou `--local-provider ollama`. Ollama propose aussi `ollama launch codex` comme configuration rapide.",
          "Choisissez un autre modèle avec `-m`, par exemple `codex --oss -m gpt-oss:120b`."
        ],
        "items": [
          "Définissez `oss_provider` dans `config.toml` pour éviter la question ; sans réglage, `codex exec` s’arrête sur une erreur.",
          "Un [ticket ouvert](https://github.com/openai/codex/issues/26234) signale des difficultés avec les outils MCP chez les fournisseurs Responses tiers comme Ollama et LM Studio. C’est un témoignage d’utilisateur.",
          "Un petit modèle local n’équivaut pas aux modèles hébergés pour lesquels Codex est conçu."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Travailler dans un dépôt.** Lancez `codex --oss` dans le dossier du projet et décrivez la tâche ; l’agent lit, modifie et exécute du code.",
          "**Scripts et CI.** `codex exec` exécute une tâche sans interface interactive.",
          "**Un modèle local plus grand.** `codex --oss -m gpt-oss:120b` le sélectionne, si votre machine peut le charger.",
          "**Reprendre plus tard.** OpenAI documente la reprise d’une session et la relecture de vos modifications."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Serveur uniquement Chat Completions.** `wire_api = \"chat\"` n’est plus pris en charge et provoque une erreur.",
          "**Contexte trop petit.** Ollama demande au moins 64k tokens pour Codex.",
          "**Prendre un modèle `:cloud` pour un modèle local.** Les modèles cloud d’Ollama ne tournent pas sur votre machine.",
          "**Croire que `--oss` coupe la télémétrie.** Non ; réglez-la dans la table `[analytics]`.",
          "**`codex exec` sans fournisseur.** Définissez `oss_provider` ou passez `--local-provider`, sinon erreur.",
          "**Utiliser `--yolo` par habitude.** Il supprime à la fois validations et sandbox."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec les modèles d’OpenAI, vos consignes et le code lu pour y répondre sont envoyés à OpenAI.** Sa [politique de confidentialité](https://openai.com/policies/row-privacy-policy/) indique que les contenus des particuliers peuvent servir à l’entraînement, avec possibilité de refus dans les réglages de données ; les contenus professionnels et API relèvent d’accords distincts.",
          "Avec `--oss`, les requêtes au modèle restent sur le serveur de votre machine. Par défaut, Codex envoie tout de même à OpenAI des données d’usage et d’état qu’OpenAI dit anonymes et conserve les transcriptions sous `~/.codex` ; `persistence = \"none\"` dans la table `[history]` les désactive. Les modèles cloud d’Ollama, également présentés sur sa page Codex, ne s’exécutent pas sur votre machine."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Cœur gratuit, modèles hébergés payants en option / MIT",
            "Différence principale": "Agent terminal et bureau avec de nombreux fournisseurs"
          },
          {
            "Outil": "[Aider](/fr/power-local-llm/aider-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Binôme de code en terminal centré sur les diffs git"
          },
          {
            "Outil": "[goose](/fr/power-local-llm/goose-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Agent généraliste avec application de bureau et CLI"
          }
        ],
        "note": "Vérifiez la licence et la liste de fournisseurs actuelles de chaque projet avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il un abonnement ChatGPT ?",
            "a": "Pas pour l’API : selon la page des tarifs, les sessions avec clé API sont facturées au tarif de l’API. Pour la connexion ChatGPT, elle cite la CLI dans les offres payantes."
          },
          {
            "q": "Sur quels systèmes fonctionne-t-il ?",
            "a": "Les versions publiées contiennent des builds pour macOS, Linux et Windows sur les deux grandes familles de processeurs."
          },
          {
            "q": "Le bac à sable dispense-t-il de vérifier les commandes ?",
            "a": "Non. Il limite leurs droits, et l’option `--yolo` supprime à la fois les validations et le bac à sable, ce que le code d’OpenAI qualifie lui-même d’extrêmement dangereux."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Codex CLI convient aux développeurs qui paient déjà ChatGPT ou l’API et veulent pouvoir basculer vers un modèle local. Si les modèles locaux sont votre objectif principal, un outil acceptant n’importe quel point d’accès de chat compatible OpenAI sera peut-être plus simple : comparez d’abord OpenCode ou Aider."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README de Codex CLI](https://github.com/openai/codex#readme) — modes d’installation et licence",
          "[Document d’installation](https://github.com/openai/codex/blob/main/docs/install.md) — configuration requise",
          "[Configuration avancée](https://learn.chatgpt.com/docs/config-file/config-advanced) — mode OSS, télémétrie et historique",
          "[Code source des fournisseurs](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) — API Responses et ports locaux",
          "[Ollama : intégration Codex](https://docs.ollama.com/integrations/codex) — taille de contexte et commandes",
          "[Tarifs Codex](https://learn.chatgpt.com/docs/pricing) — offres incluant la CLI",
          "[Politique de confidentialité d’OpenAI](https://openai.com/policies/row-privacy-policy/) — usage des données et refus",
          "[Version 0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0) — numéro et date"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[OpenCode Review](/fr/power-local-llm/opencode-review) — agent en terminal multi-fournisseurs",
          "[Aider Review](/fr/power-local-llm/aider-review) — binôme de code fondé sur git",
          "[goose Review](/fr/power-local-llm/goose-review) — agent open source avec application",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale"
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
    "theme": "Coding Assistants",
    "title": "Codex CLI Review: el agente de OpenAI con modelos locales",
    "seoTitle": "Codex CLI Review: el agente de OpenAI con modelos locales",
    "intro": "[Codex CLI](https://developers.openai.com/codex/cli) es el agente de programación de OpenAI para la terminal. Se ejecuta en tu equipo y normalmente llama a modelos de OpenAI, pero la opción `--oss` lo apunta a un servidor local de Ollama o LM Studio.",
    "metaDescription": "Con una opción, --oss, el Codex CLI de código abierto de OpenAI usa Ollama o LM Studio. Instalación, requisitos, uso, errores comunes y alternativas.",
    "twitterDescription": "Codex CLI Review: el agente de terminal de código abierto de OpenAI usa un modelo en tu equipo con una sola opción, --oss.",
    "audience": "Desarrolladores que quieren usar el agente de terminal de OpenAI con un modelo en su propio equipo y conocer antes los límites.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "codex cli modelos locales",
    "targetKeywords": [
      "codex cli modelos locales",
      "codex cli ollama",
      "codex cli oss",
      "codex cli lm studio",
      "codex cli privacidad",
      "codex cli telemetría",
      "codex cli planes"
    ],
    "current_models_mentioned": [
      "gpt-oss"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Codex CLI permite usar el agente de programación de código abierto de OpenAI con un modelo en tu equipo: una opción, `--oss`, lo conecta con Ollama o LM Studio.** También sirve un servidor propio si habla la API Responses de OpenAI, porque se retiró Chat Completions.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Codex CLI funcionar solo con modelos locales?",
        "answer": "Para las peticiones al modelo, sí: `--oss` las envía a Ollama o LM Studio en tu equipo. La telemetría del programa es un ajuste aparte y viene activada.",
        "bullets": [
          "`--oss` ofrece Ollama y LM Studio como proveedores.",
          "Ollama debe ser la versión 0.13.4 o posterior.",
          "La documentación de Ollama recomienda al menos 64k tokens de contexto.",
          "Licencia: Apache-2.0."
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
        "label": "Antes de instalar Codex CLI",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Codex CLI?",
        "anchor": "what-is-codex-cli"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Uso con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "Codex CLI es un agente de programación de código abierto de OpenAI que lee, edita y ejecuta código desde la terminal."
          },
          {
            "type": "plain-terms",
            "text": "Escribes una tarea en la terminal y un modelo de IA recorre tu proyecto, ya sea con el servicio de OpenAI o con IA local en tu ordenador."
          }
        ],
        "items": [
          "Última versión estable: 0.180.0, del 23 de diciembre de 2026; último commit leído: 28 de diciembre de 2026.",
          "Se descarga gratis; los modelos de OpenAI requieren un plan de ChatGPT o una clave de API.",
          "Proveedores locales: Ollama y LM Studio.",
          "Se envían datos de uso anónimos a OpenAI si no lo desactivas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado ni ejecutado Codex CLI. Esta página se basa en el repositorio y en la documentación de OpenAI y de Ollama."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Codex CLI",
        "content": "**Cuatro cosas deciden si encaja en tu entorno.**",
        "items": [
          "**Tipo de servidor:** el [código de proveedores](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) rechaza el antiguo formato de chat; un servidor propio debe ofrecer la API Responses.",
          "**Tamaño del modelo:** sin `-m`, `--oss` usa gpt-oss 20B y lo descarga si falta, según el código fuente.",
          "**Telemetría:** `enabled = false` bajo `[analytics]` la desactiva, según la [documentación de configuración](https://learn.chatgpt.com/docs/config-file/config-advanced).",
          "**Windows:** el README ofrece un instalador de PowerShell, pero el [documento de instalación](https://github.com/openai/codex/blob/main/docs/install.md) aún indica Windows 11 con WSL2."
        ]
      },
      "overview": {
        "id": "what-is-codex-cli",
        "title": "¿Qué es Codex CLI?",
        "content": [
          "**Codex CLI inspecciona código, edita archivos y ejecuta comandos en tu repositorio.** OpenAI documenta `codex exec` para scripts y CI, la reanudación de sesiones, la revisión de tus cambios, subagentes, skills y conexiones MCP.",
          "No es el agente en la nube Codex Web ni la aplicación de escritorio de Codex. Para editores, el README remite a una extensión de IDE."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Basta un comando; las versiones de GitHub incluyen además binarios sueltos.**"
        ],
        "columns": [
          "Opción",
          "Cómo se obtiene"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo se obtiene": "[developers.openai.com/codex/cli](https://developers.openai.com/codex/cli)"
          },
          {
            "Opción": "macOS / Linux",
            "Cómo se obtiene": "`curl -fsSL https://chatgpt.com/codex/install.sh | sh`"
          },
          {
            "Opción": "Windows",
            "Cómo se obtiene": "PowerShell: `irm https://chatgpt.com/codex/install.ps1 | iex`"
          },
          {
            "Opción": "npm / Homebrew",
            "Cómo se obtiene": "`npm install -g @openai/codex` o `brew install --cask codex`"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo se obtiene": "[Política de privacidad de OpenAI](https://openai.com/policies/row-privacy-policy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo se obtiene": "[github.com/openai/codex](https://github.com/openai/codex), Apache-2.0"
          }
        ],
        "note": "La [página de precios](https://learn.chatgpt.com/docs/pricing) incluye la CLI en Plus (20 $ al mes), Pro, Business, Enterprise, Edu y claves de API, no en Free ni Go. Requisitos: macOS 12+, Ubuntu 20.04+ o Debian 10+, 4 GB de RAM como mínimo y 8 GB recomendados, sin contar el modelo local. Los precios en tu país pueden variar según impuestos locales."
      },
      "localModels": {
        "id": "local-models",
        "title": "Uso con modelos locales",
        "content": [
          "**Primero hace falta un servidor de modelos en marcha; después basta una opción.**"
        ],
        "numberedItems": [
          "Instala Ollama o LM Studio y arranca su servidor; en LM Studio hay que activarlo.",
          "Da contexto suficiente al modelo: la [página de Codex de Ollama](https://docs.ollama.com/integrations/codex) pide al menos 64k tokens.",
          "Inicia `codex --oss`, con `--local-provider lmstudio` o `--local-provider ollama` si hace falta. Ollama ofrece además `ollama launch codex` como configuración rápida.",
          "Elige otro modelo con `-m`, por ejemplo `codex --oss -m gpt-oss:120b`."
        ],
        "items": [
          "Define `oss_provider` en `config.toml` para evitar la pregunta; si no hay ninguno, `codex exec` termina con error.",
          "Una [incidencia abierta](https://github.com/openai/codex/issues/26234) describe problemas con las herramientas MCP en proveedores Responses ajenos, como Ollama y LM Studio. Es un informe de usuarios.",
          "Un modelo local pequeño no equivale a los modelos alojados para los que se diseñó Codex."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Trabajar en un repositorio.** Inicia `codex --oss` en tu proyecto y describe la tarea; el agente lee, edita y ejecuta código.",
          "**Scripts e integración continua.** `codex exec` ejecuta una tarea sin la interfaz interactiva.",
          "**Un modelo local mayor.** `codex --oss -m gpt-oss:120b` lo selecciona, si tu equipo puede cargarlo.",
          "**Seguir más tarde.** OpenAI documenta reanudar sesiones anteriores y revisar tus cambios de código."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Servidor solo con Chat Completions.** `wire_api = \"chat\"` ya no se admite y termina con error.",
          "**Poco contexto.** Ollama pide al menos 64k tokens para Codex.",
          "**Tomar un modelo `:cloud` por local.** Los modelos en la nube de Ollama no se ejecutan en tu equipo.",
          "**Creer que `--oss` desactiva la telemetría.** No lo hace; se ajusta en la tabla `[analytics]`.",
          "**`codex exec` sin proveedor.** Define `oss_provider` o pasa `--local-provider`, o saldrá con error.",
          "**Usar `--yolo` por costumbre.** Quita aprobaciones y sandbox a la vez."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con modelos de OpenAI, tus instrucciones y el código leído para atenderlas se envían a OpenAI.** Su [política de privacidad](https://openai.com/policies/row-privacy-policy/) indica que el contenido de usuarios particulares puede usarse para entrenar modelos, con opción de exclusión en los controles de datos; el contenido empresarial y de API se rige por acuerdos aparte.",
          "Con `--oss`, las peticiones al modelo van al servidor de tu equipo. Por defecto, Codex envía igualmente datos de uso y estado a OpenAI, anónimos según la empresa, y guarda las transcripciones en `~/.codex`; `persistence = \"none\"` en la tabla `[history]` las desactiva. Los modelos en la nube de Ollama, que su página de Codex también muestra, no se ejecutan en tu equipo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Núcleo gratis, modelos alojados de pago opcionales / MIT",
            "Diferencia principal": "Agente de terminal y escritorio con muchos proveedores"
          },
          {
            "Herramienta": "[Aider](/es/power-local-llm/aider-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Programador en pareja en la terminal basado en diffs de git"
          },
          {
            "Herramienta": "[goose](/es/power-local-llm/goose-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Agente general con aplicación de escritorio y CLI"
          }
        ],
        "note": "Comprueba la licencia y los proveedores actuales de cada proyecto antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una suscripción a ChatGPT?",
            "a": "No para usar la API: la página de precios dice que las sesiones con clave de API se facturan a precios de API. Para entrar con ChatGPT, cita la CLI en los planes de pago."
          },
          {
            "q": "¿En qué sistemas funciona?",
            "a": "Las versiones incluyen compilaciones para macOS, Linux y Windows en los dos tipos habituales de procesador."
          },
          {
            "q": "¿El sandbox evita tener que revisar los comandos?",
            "a": "No. Limita lo que pueden hacer, y la opción `--yolo` elimina a la vez las aprobaciones y el sandbox, algo que el propio código de OpenAI califica de extremadamente peligroso."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Codex CLI encaja si ya pagas ChatGPT o la API y quieres poder cambiar a un modelo local. Si tu objetivo principal son los modelos locales, quizá sea más fácil una herramienta que acepte cualquier punto de acceso de chat compatible con OpenAI; compara antes OpenCode o Aider."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de Codex CLI](https://github.com/openai/codex#readme) — vías de instalación y licencia",
          "[Documento de instalación](https://github.com/openai/codex/blob/main/docs/install.md) — requisitos del sistema",
          "[Configuración avanzada](https://learn.chatgpt.com/docs/config-file/config-advanced) — modo OSS, telemetría e historial",
          "[Código de proveedores de modelos](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) — API Responses y puertos locales",
          "[Ollama: integración con Codex](https://docs.ollama.com/integrations/codex) — contexto y comandos",
          "[Precios de Codex](https://learn.chatgpt.com/docs/pricing) — planes con CLI",
          "[Política de privacidad de OpenAI](https://openai.com/policies/row-privacy-policy/) — uso de datos y exclusión",
          "[Versión 0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0) — número y fecha"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[OpenCode Review](/es/power-local-llm/opencode-review) — agente de terminal con muchos proveedores",
          "[Aider Review](/es/power-local-llm/aider-review) — programación en pareja basada en git",
          "[goose Review](/es/power-local-llm/goose-review) — agente abierto con aplicación",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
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
    "theme": "Coding Assistants",
    "title": "Codex CLI Review: o agente da OpenAI com modelos locais",
    "seoTitle": "Codex CLI Review: o agente da OpenAI com modelos locais",
    "intro": "O [Codex CLI](https://developers.openai.com/codex/cli) é o agente de programação da OpenAI para o terminal. Ele roda no seu computador e normalmente chama modelos da OpenAI, mas a opção `--oss` o direciona para um servidor local do Ollama ou do LM Studio.",
    "metaDescription": "Com uma opção, --oss, o Codex CLI de código aberto da OpenAI usa Ollama ou LM Studio. Instalação, requisitos, exemplos, erros comuns e alternativas.",
    "twitterDescription": "Codex CLI Review: o agente de terminal de código aberto da OpenAI usa um modelo no seu computador com uma opção, --oss.",
    "audience": "Desenvolvedores que querem usar o agente de terminal da OpenAI com um modelo no próprio computador e conhecer antes os limites.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "codex cli modelos locais",
    "targetKeywords": [
      "codex cli modelos locais",
      "codex cli ollama",
      "codex cli oss",
      "codex cli lm studio",
      "codex cli privacidade",
      "codex cli telemetria",
      "codex cli planos"
    ],
    "current_models_mentioned": [
      "gpt-oss"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Codex CLI permite usar o agente de programação de código aberto da OpenAI com um modelo no seu computador: uma opção, `--oss`, o conecta ao Ollama ou ao LM Studio.** Um servidor próprio também serve se falar a API Responses da OpenAI, pois o Chat Completions foi removido.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Codex CLI funciona só com modelos locais?",
        "answer": "Para as requisições ao modelo, sim: `--oss` as envia ao Ollama ou LM Studio na sua máquina. A telemetria do programa é um ajuste separado e vem ligada.",
        "bullets": [
          "`--oss` oferece Ollama e LM Studio como provedores.",
          "O Ollama precisa ser a versão 0.13.4 ou mais nova.",
          "A documentação do Ollama recomenda pelo menos 64k tokens de contexto.",
          "Licença: Apache-2.0."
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
        "label": "Antes de instalar o Codex CLI",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Codex CLI?",
        "anchor": "what-is-codex-cli"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Uso com modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
        "label": "Leia também",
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
            "text": "O Codex CLI é um agente de programação de código aberto da OpenAI que lê, edita e executa código pelo terminal."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve uma tarefa no terminal e um modelo de IA percorre o projeto, pelo serviço da OpenAI ou com IA local no seu computador."
          }
        ],
        "items": [
          "Versão estável mais recente: 0.180.0, de 23 de dezembro de 2026; último commit lido: 28 de dezembro de 2026.",
          "Download gratuito; os modelos da OpenAI exigem plano ChatGPT ou chave de API.",
          "Provedores locais: Ollama e LM Studio.",
          "Dados anônimos de uso vão para a OpenAI se você não desativar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não instalou nem executou o Codex CLI. Esta página se baseia no repositório e na documentação da OpenAI e do Ollama."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Codex CLI",
        "content": "**Quatro pontos definem se ele combina com o seu ambiente.**",
        "items": [
          "**Tipo de servidor:** o [código de provedores](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) rejeita o antigo formato de chat; um servidor próprio precisa oferecer a API Responses.",
          "**Tamanho do modelo:** sem `-m`, o `--oss` usa o gpt-oss 20B e o baixa se faltar, segundo o código-fonte.",
          "**Telemetria:** `enabled = false` em `[analytics]` a desliga, conforme a [documentação de configuração](https://learn.chatgpt.com/docs/config-file/config-advanced).",
          "**Windows:** o README oferece um instalador em PowerShell, mas o [documento de instalação](https://github.com/openai/codex/blob/main/docs/install.md) ainda cita Windows 11 via WSL2."
        ]
      },
      "overview": {
        "id": "what-is-codex-cli",
        "title": "O que é o Codex CLI?",
        "content": [
          "**O Codex CLI inspeciona código, edita arquivos e roda comandos no seu repositório.** A OpenAI documenta `codex exec` para scripts e CI, retomada de sessões, revisão das suas alterações, subagentes, skills e conexões MCP.",
          "Não é o agente em nuvem Codex Web nem o aplicativo de desktop do Codex. Para editores, o README indica uma extensão de IDE."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Um comando instala; as versões no GitHub também trazem binários avulsos.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[developers.openai.com/codex/cli](https://developers.openai.com/codex/cli)"
          },
          {
            "Opção": "macOS / Linux",
            "Como obter": "`curl -fsSL https://chatgpt.com/codex/install.sh | sh`"
          },
          {
            "Opção": "Windows",
            "Como obter": "PowerShell: `irm https://chatgpt.com/codex/install.ps1 | iex`"
          },
          {
            "Opção": "npm / Homebrew",
            "Como obter": "`npm install -g @openai/codex` ou `brew install --cask codex`"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Política de privacidade da OpenAI](https://openai.com/policies/row-privacy-policy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/openai/codex](https://github.com/openai/codex), Apache-2.0"
          }
        ],
        "note": "A [página de preços](https://learn.chatgpt.com/docs/pricing) lista a CLI no Plus (US$ 20 por mês), Pro, Business, Enterprise, Edu e chaves de API, não no Free nem no Go. Requisitos: macOS 12+, Ubuntu 20.04+ ou Debian 10+, mínimo de 4 GB de RAM e 8 GB recomendados, sem contar o modelo local. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "localModels": {
        "id": "local-models",
        "title": "Uso com modelos locais",
        "content": [
          "**Primeiro é preciso um servidor de modelos ativo; depois basta uma opção.**"
        ],
        "numberedItems": [
          "Instale o Ollama ou o LM Studio e inicie o servidor; no LM Studio é preciso ativá-lo.",
          "Dê contexto suficiente ao modelo: a [página do Codex no Ollama](https://docs.ollama.com/integrations/codex) pede pelo menos 64k tokens.",
          "Inicie `codex --oss`, com `--local-provider lmstudio` ou `--local-provider ollama` se necessário. O Ollama também oferece `ollama launch codex` como configuração rápida.",
          "Escolha outro modelo com `-m`, por exemplo `codex --oss -m gpt-oss:120b`."
        ],
        "items": [
          "Defina `oss_provider` no `config.toml` para evitar a pergunta; sem nada definido, o `codex exec` termina com erro.",
          "Um [chamado aberto](https://github.com/openai/codex/issues/26234) relata problemas com ferramentas MCP em provedores Responses de terceiros, como Ollama e LM Studio. É um relato de usuários.",
          "Um modelo local pequeno não equivale aos modelos hospedados para os quais o Codex foi feito."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Trabalhar em um repositório.** Rode `codex --oss` na pasta do projeto e descreva a tarefa; o agente lê, edita e executa código.",
          "**Scripts e CI.** `codex exec` executa uma tarefa sem a tela interativa.",
          "**Um modelo local maior.** `codex --oss -m gpt-oss:120b` o seleciona, se a máquina comportar.",
          "**Continuar depois.** A OpenAI documenta retomar uma sessão anterior e revisar suas alterações de código."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Servidor só com Chat Completions.** `wire_api = \"chat\"` não é mais aceito e encerra com erro.",
          "**Pouco contexto.** O Ollama pede pelo menos 64k tokens para o Codex.",
          "**Achar que um modelo `:cloud` é local.** Os modelos em nuvem do Ollama não rodam na sua máquina.",
          "**Pensar que `--oss` desliga a telemetria.** Não desliga; ajuste na tabela `[analytics]`.",
          "**`codex exec` sem provedor.** Defina `oss_provider` ou passe `--local-provider`, senão sai com erro.",
          "**Usar `--yolo` por hábito.** Ele remove aprovações e sandbox juntos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com modelos da OpenAI, seus pedidos e o código lido para atendê-los são enviados à OpenAI.** A [política de privacidade](https://openai.com/policies/row-privacy-policy/) informa que conteúdo de usuários individuais pode ser usado em treinamento, com opção de recusa nos controles de dados; conteúdo empresarial e de API segue contratos próprios.",
          "Com `--oss`, as requisições ao modelo ficam no servidor da sua máquina. Por padrão, o Codex ainda envia dados de uso e estado à OpenAI, anônimos segundo a empresa, e grava as sessões em `~/.codex`; `persistence = \"none\"` na tabela `[history]` desliga a gravação. Os modelos em nuvem do Ollama, também mostrados na página do Codex, não rodam na sua máquina."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Núcleo grátis, modelos hospedados pagos opcionais / MIT",
            "Principal diferença": "Agente de terminal e desktop com muitos provedores"
          },
          {
            "Ferramenta": "[Aider](/pt/power-local-llm/aider-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Programação em par no terminal baseada em diffs do git"
          },
          {
            "Ferramenta": "[goose](/pt/power-local-llm/goose-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Agente geral com aplicativo de desktop e CLI"
          }
        ],
        "note": "Confira a licença e os provedores atuais de cada projeto antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de assinatura do ChatGPT?",
            "a": "Não para usar a API: a página de preços diz que sessões com chave de API são cobradas pelos preços da API. Para entrar com ChatGPT, ela cita a CLI nos planos pagos."
          },
          {
            "q": "Em quais sistemas ele roda?",
            "a": "As versões trazem builds para macOS, Linux e Windows nos dois tipos comuns de processador."
          },
          {
            "q": "O sandbox dispensa conferir os comandos?",
            "a": "Não. Ele limita o que os comandos podem fazer, e a opção `--yolo` remove aprovações e sandbox de uma vez, algo que o próprio código da OpenAI chama de extremamente perigoso."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Codex CLI serve a quem já paga pelo ChatGPT ou pela API e quer poder trocar para um modelo local. Se modelos locais são seu objetivo principal, uma ferramenta que aceite qualquer endpoint de chat compatível com OpenAI pode ser mais simples; compare antes o OpenCode ou o Aider."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do Codex CLI](https://github.com/openai/codex#readme) — formas de instalação e licença",
          "[Documento de instalação](https://github.com/openai/codex/blob/main/docs/install.md) — requisitos do sistema",
          "[Configuração avançada](https://learn.chatgpt.com/docs/config-file/config-advanced) — modo OSS, telemetria e histórico",
          "[Código dos provedores de modelos](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) — API Responses e portas locais",
          "[Ollama: integração com o Codex](https://docs.ollama.com/integrations/codex) — contexto e comandos",
          "[Preços do Codex](https://learn.chatgpt.com/docs/pricing) — planos com CLI",
          "[Política de privacidade da OpenAI](https://openai.com/policies/row-privacy-policy/) — uso de dados e recusa",
          "[Versão 0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0) — número e data"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[OpenCode Review](/pt/power-local-llm/opencode-review) — agente de terminal com muitos provedores",
          "[Aider Review](/pt/power-local-llm/aider-review) — programação em par baseada em git",
          "[goose Review](/pt/power-local-llm/goose-review) — agente aberto com aplicativo",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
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
    "theme": "Coding Assistants",
    "title": "Codex CLIレビュー：ローカルで動くOpenAI製AI",
    "seoTitle": "Codex CLIレビュー：ローカルで動くOpenAI製AI",
    "intro": "[Codex CLI](https://developers.openai.com/codex/cli)はOpenAIのターミナル向けコーディングエージェントです。手元のPCで動き、通常はOpenAIのモデルを呼び出しますが、`--oss`を指定するとローカルのOllamaやLM Studioのサーバーにつなげます。",
    "metaDescription": "--ossを付けるだけで、OpenAIのオープンソースCodex CLIがOllamaやLM Studioのローカルモデルを使えます。導入手順、要件、使用例、よくある失敗、代替ツールを解説。",
    "twitterDescription": "Codex CLIレビュー：OpenAIのオープンソース端末エージェントは、--ossひとつで手元のPCのモデルを利用できます。",
    "audience": "OpenAIのターミナル型コーディングエージェントを自分のPCのモデルで使いたい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "codex cli ローカルモデル",
    "targetKeywords": [
      "codex cli ローカルモデル",
      "codex cli ollama",
      "codex cli oss",
      "codex cli lm studio",
      "codex cli プライバシー",
      "codex cli テレメトリ",
      "codex cli 料金プラン"
    ],
    "current_models_mentioned": [
      "gpt-oss"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Codex CLIなら、OpenAIのオープンソースのコーディングエージェントを手元のPCのモデルで動かせます。`--oss`を付けるだけでOllamaやLM Studioにつながります。**OpenAIのResponses APIに対応していれば独自サーバーも使えます（Chat Completions形式への対応は削除されました）。",
    "quickAnswerTop": {
      "ja": {
        "question": "Codex CLIはローカルモデルだけで動きますか。",
        "answer": "モデルへのリクエストは手元で処理できます。`--oss`でOllamaかLM Studioに送られます。テレメトリは別の設定で、初期状態では有効です。",
        "bullets": [
          "`--oss`で選べるのはOllamaとLM Studioです。",
          "Ollamaは0.13.4以降が必要です。",
          "Ollamaの文書は64kトークン以上のコンテキストを推奨しています。",
          "ライセンスはApache-2.0です。"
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
        "label": "Codex CLIを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Codex CLIとは",
        "anchor": "what-is-codex-cli"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "ローカルモデルで使う",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合ツールと代替手段",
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
            "text": "Codex CLIは、ターミナルからコードを読み、編集し、実行するOpenAIのオープンソース・コーディングエージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "ターミナルに作業内容を入力すると、AIモデルがプロジェクトを調べながら進めます。モデルはOpenAIのサービスか、自分のPCで動くローカルAIを使います。"
          }
        ],
        "items": [
          "最新安定版は0.180.0（2026年12月23日公開）、確認した最終コミットは2026年12月28日です。",
          "ダウンロードは無料。OpenAIのモデルにはChatGPTの有料プランかAPIキーが必要です。",
          "ローカルの接続先はOllamaとLM Studioです。",
          "無効にしない限り、匿名の利用データがOpenAIに送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはCodex CLIを導入も実行もしていません。このページはリポジトリとOpenAI・Ollamaの公式文書に基づいています。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Codex CLIを導入する前に",
        "content": "**自分の環境に合うかは、次の4点で決まります。**",
        "items": [
          "**サーバーの種類：**[プロバイダーのコード](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs)は旧チャット形式を拒否します。独自サーバーにはResponses APIが必要です。",
          "**モデルの大きさ：**ソースコードによると、`-m`がなければ`--oss`はgpt-oss 20Bを使い、未取得ならダウンロードします。",
          "**テレメトリ：**[設定の文書](https://learn.chatgpt.com/docs/config-file/config-advanced)によれば、`[analytics]`で`enabled = false`にすると停止できます。",
          "**Windows：**READMEはPowerShell用インストーラーを案内していますが、[導入文書](https://github.com/openai/codex/blob/main/docs/install.md)にはWSL2経由のWindows 11と書かれたままです。"
        ]
      },
      "overview": {
        "id": "what-is-codex-cli",
        "title": "Codex CLIとは",
        "content": [
          "**Codex CLIはリポジトリ内のコードを調べ、ファイルを編集し、コマンドを実行します。**OpenAIはスクリプトやCI向けの`codex exec`、セッションの再開、変更内容のレビュー、サブエージェント、スキル、MCP接続を案内しています。",
          "クラウド版のCodex Webや、Codexのデスクトップアプリとは別物です。エディターで使う場合はIDE拡張が案内されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**コマンド1行で導入できます。GitHubのリリースには実行ファイル単体もあります。**"
        ],
        "columns": [
          "項目",
          "入手先・方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手先・方法": "[developers.openai.com/codex/cli](https://developers.openai.com/codex/cli)"
          },
          {
            "項目": "macOS / Linux",
            "入手先・方法": "`curl -fsSL https://chatgpt.com/codex/install.sh | sh`"
          },
          {
            "項目": "Windows",
            "入手先・方法": "PowerShell：`irm https://chatgpt.com/codex/install.ps1 | iex`"
          },
          {
            "項目": "npm / Homebrew",
            "入手先・方法": "`npm install -g @openai/codex`または`brew install --cask codex`"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先・方法": "[OpenAIのプライバシーポリシー](https://openai.com/policies/row-privacy-policy/)"
          },
          {
            "項目": "ソースコード",
            "入手先・方法": "[github.com/openai/codex](https://github.com/openai/codex)、Apache-2.0"
          }
        ],
        "note": "[料金ページ](https://learn.chatgpt.com/docs/pricing)がCLIを挙げているのはPlus（月$20）、Pro、Business、Enterprise、Edu、APIキーで、FreeとGoは含まれていません。動作要件はmacOS 12以降、Ubuntu 20.04以降かDebian 10以降、RAMは最低4GB・推奨8GB（ローカルモデル分は別）です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデルで使う",
        "content": [
          "**まずモデルサーバーを起動し、あとはオプションを1つ付けます。**"
        ],
        "numberedItems": [
          "OllamaかLM Studioを導入してサーバーを起動します。LM Studioではサーバー機能を有効にします。",
          "コンテキスト長を確保します。[OllamaのCodex向けページ](https://docs.ollama.com/integrations/codex)は64kトークン以上を求めています。",
          "`codex --oss`を実行します。必要に応じて`--local-provider lmstudio`か`--local-provider ollama`を付けます。Ollamaには簡単設定の`ollama launch codex`もあります。",
          "別のモデルは`-m`で指定します。例：`codex --oss -m gpt-oss:120b`"
        ],
        "items": [
          "`config.toml`で`oss_provider`を設定すると選択を省けます。未指定のまま`codex exec`を使うとエラーになります。",
          "OllamaやLM Studioなど、OpenAI以外のResponses対応サーバーではMCPツールに問題があるという[未解決の報告](https://github.com/openai/codex/issues/26234)があります。これは利用者の報告です。",
          "小型のローカルモデルは、Codexが想定するクラウド側のモデルと同じではありません。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**リポジトリで作業する。**プロジェクトのフォルダーで`codex --oss`を起動して作業内容を伝えると、コードの読み取り、編集、実行を行います。",
          "**スクリプトやCIで使う。**`codex exec`は対話画面なしでタスクを実行します。",
          "**大きめのローカルモデルを使う。**PCに収まるなら`codex --oss -m gpt-oss:120b`で指定します。",
          "**後で続きをする。**OpenAIは過去のセッションの再開と、コード変更のレビューを案内しています。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**Chat Completionsのみのサーバーを使う。**`wire_api = \"chat\"`は廃止され、エラーになります。",
          "**コンテキストが少ない。**OllamaはCodexに64kトークン以上を求めています。",
          "**`:cloud`モデルをローカルと思い込む。**Ollamaのクラウドモデルは手元では動きません。",
          "**`--oss`でテレメトリが切れると思う。**切れません。`[analytics]`テーブルで設定します。",
          "**プロバイダー指定なしの`codex exec`。**`oss_provider`か`--local-provider`がないとエラー終了します。",
          "**習慣で`--yolo`を使う。**承認とサンドボックスの両方が外れます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**OpenAIのモデルを使う場合、入力した指示と、そのために読み込んだコードはOpenAIに送られます。**[プライバシーポリシー](https://openai.com/policies/row-privacy-policy/)は、個人利用者の内容を学習に使う場合があり、データ設定で拒否できるとしています。法人やAPIの内容は別の契約によります。",
          "`--oss`ではモデルへのリクエストは手元のサーバーに向かいます。それでも初期状態ではOpenAIが匿名と説明する利用・状態データがOpenAIに送られ、会話記録は`~/.codex`に保存されます。`[history]`の`persistence = \"none\"`で記録を止められます。なお、同じOllamaのCodex向けページに載るクラウドモデルは、手元では動きません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合ツールと代替手段",
        "columns": [
          "ツール",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "本体は無料、ホスト型モデルは任意で有料／MIT",
            "主な違い": "多数のモデル提供元に対応するターミナル／デスクトップ型"
          },
          {
            "ツール": "[Aider](/ja/power-local-llm/aider-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／Apache 2.0",
            "主な違い": "gitの差分を軸にしたターミナルのペアプログラマー"
          },
          {
            "ツール": "[goose](/ja/power-local-llm/goose-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "デスクトップアプリとCLIを持つ汎用エージェント"
          }
        ],
        "note": "選ぶ前に各プロジェクトの最新のライセンスと対応先を確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ChatGPTの契約は必須ですか。",
            "a": "APIを使うなら必須ではありません。料金ページによると、APIキーでの利用はAPI料金で課金されます。ChatGPTでのサインインは有料プランにCLIが含まれます。"
          },
          {
            "q": "どのOSで動きますか。",
            "a": "リリースにはmacOS、Linux、Windows向けの、主要な2種類のCPU用ビルドがあります。"
          },
          {
            "q": "サンドボックスがあればコマンド確認は不要ですか。",
            "a": "いいえ。権限を制限する仕組みで、`--yolo`は承認とサンドボックスの両方を外します。OpenAI自身のコードも非常に危険だと記しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "ChatGPTやAPIの料金をすでに払っていて、必要に応じてローカルモデルに切り替えたい開発者に向きます。ローカルモデルが主目的なら、OpenAI互換のチャットAPIをそのまま使えるツールのほうが手軽かもしれません。先にOpenCodeやAiderと比べてください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Codex CLIのREADME](https://github.com/openai/codex#readme) — 導入方法とライセンス",
          "[導入文書](https://github.com/openai/codex/blob/main/docs/install.md) — 動作要件",
          "[詳細設定](https://learn.chatgpt.com/docs/config-file/config-advanced) — OSSモード、テレメトリ、履歴",
          "[モデル提供元のソースコード](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) — Responses APIの条件とポート",
          "[Ollama：Codex連携](https://docs.ollama.com/integrations/codex) — コンテキスト長とコマンド",
          "[Codexの料金](https://learn.chatgpt.com/docs/pricing) — CLIを使えるプラン",
          "[OpenAIのプライバシーポリシー](https://openai.com/policies/row-privacy-policy/) — データ利用と学習の拒否",
          "[リリース0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0) — 版番号と公開日"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenCode Review](/ja/power-local-llm/opencode-review) — 多数の提供元に対応するエージェント",
          "[Aider Review](/ja/power-local-llm/aider-review) — gitを軸にしたペアプログラミング",
          "[goose Review](/ja/power-local-llm/goose-review) — デスクトップ版もあるオープンソース",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ"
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
    "theme": "Coding Assistants",
    "title": "Codex CLI 评测：可接本地模型的 OpenAI 编程代理",
    "seoTitle": "Codex CLI 评测：可接本地模型的 OpenAI 编程代理",
    "intro": "[Codex CLI](https://developers.openai.com/codex/cli) 是 OpenAI 的终端编程智能体。它在你的电脑上运行，通常调用 OpenAI 的模型；加上 `--oss` 参数后，可以连接本机的 Ollama 或 LM Studio 服务。",
    "metaDescription": "加一个 --oss 参数，OpenAI 开源的 Codex CLI 就能使用本机 Ollama 或 LM Studio 的模型。本文介绍安装步骤、系统要求、使用示例、常见错误和替代工具。",
    "twitterDescription": "Codex CLI 评测：OpenAI 开源的终端编程代理，只需 --oss 参数即可使用你自己电脑上的模型。",
    "audience": "想让 OpenAI 的终端编程智能体使用自己电脑上模型的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "codex cli 本地模型",
    "targetKeywords": [
      "codex cli 本地模型",
      "codex cli ollama",
      "codex cli oss",
      "codex cli lm studio",
      "codex cli 隐私",
      "codex cli 遥测",
      "codex cli 套餐"
    ],
    "current_models_mentioned": [
      "gpt-oss"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Codex CLI 让 OpenAI 开源的编程代理使用你自己电脑上的模型：加一个 `--oss` 参数即可连接 Ollama 或 LM Studio。**支持 OpenAI Responses API 的自定义服务也可以用，因为 Chat Completions 格式已不再支持。",
    "quickAnswerTop": {
      "zh": {
        "question": "Codex CLI 能完全用本地模型运行吗？",
        "answer": "模型请求可以在本机处理：`--oss` 会把请求发给本机的 Ollama 或 LM Studio。程序的遥测是另一项设置，默认开启。",
        "bullets": [
          "`--oss` 可选 Ollama 和 LM Studio。",
          "Ollama 版本需为 0.13.4 或更高。",
          "Ollama 文档建议上下文至少 64k 个 token。",
          "许可证为 Apache-2.0。"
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
        "label": "安装 Codex CLI 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Codex CLI 是什么",
        "anchor": "what-is-codex-cli"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "搭配本地模型运行",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与隐私",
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
            "text": "Codex CLI 是 OpenAI 开源的编程智能体，可在终端里读取、修改并运行代码。"
          },
          {
            "type": "plain-terms",
            "text": "你在终端里描述任务，AI 模型就在项目中逐步完成；模型既可以来自 OpenAI 的服务，也可以是本机运行的本地 AI。"
          }
        ],
        "items": [
          "最新稳定版 0.180.0，发布于 2026 年 12 月 23 日；所查最近一次提交为 2026 年 12 月 28 日。",
          "下载免费；使用 OpenAI 模型需要 ChatGPT 套餐或 API 密钥。",
          "本地服务端支持 Ollama 和 LM Studio。",
          "如不关闭，匿名使用数据会发送给 OpenAI。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装或运行过 Codex CLI。本页依据代码仓库以及 OpenAI 和 Ollama 的官方文档。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Codex CLI 之前",
        "content": "**是否适合你的环境，取决于以下四点。**",
        "items": [
          "**服务端类型：**[提供方代码](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs)拒绝旧的聊天格式，自建服务必须提供 Responses API。",
          "**模型大小：**源代码显示，不加 `-m` 时 `--oss` 使用 gpt-oss 20B，缺失时会自动下载。",
          "**遥测：**按[配置文档](https://learn.chatgpt.com/docs/config-file/config-advanced)，在 `[analytics]` 下设置 `enabled = false` 即可关闭。",
          "**Windows：**README 提供 PowerShell 安装脚本，而[安装文档](https://github.com/openai/codex/blob/main/docs/install.md)仍写着通过 WSL2 使用 Windows 11。"
        ]
      },
      "overview": {
        "id": "what-is-codex-cli",
        "title": "Codex CLI 是什么",
        "content": [
          "**Codex CLI 在你的代码库中查看代码、编辑文件并执行命令。**OpenAI 的文档介绍了用于脚本和 CI 的 `codex exec`、会话恢复、改动审查、子智能体、技能和 MCP 连接。",
          "它不同于云端的 Codex Web，也不同于 Codex 桌面应用。编辑器用户可按 README 安装 IDE 扩展。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**一条命令即可安装，GitHub 发布页也提供单独的可执行文件。**"
        ],
        "columns": [
          "项目",
          "获取途径"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取途径": "[developers.openai.com/codex/cli](https://developers.openai.com/codex/cli)"
          },
          {
            "项目": "macOS / Linux",
            "获取途径": "`curl -fsSL https://chatgpt.com/codex/install.sh | sh`"
          },
          {
            "项目": "Windows",
            "获取途径": "PowerShell：`irm https://chatgpt.com/codex/install.ps1 | iex`"
          },
          {
            "项目": "npm / Homebrew",
            "获取途径": "`npm install -g @openai/codex` 或 `brew install --cask codex`"
          },
          {
            "项目": "隐私政策",
            "获取途径": "[OpenAI 隐私政策](https://openai.com/policies/row-privacy-policy/)"
          },
          {
            "项目": "源代码",
            "获取途径": "[github.com/openai/codex](https://github.com/openai/codex)，Apache-2.0"
          }
        ],
        "note": "[价格页面](https://learn.chatgpt.com/docs/pricing)列出可使用命令行的有 Plus（每月 $20）、Pro、Business、Enterprise、Edu 和 API 密钥，不包含 Free 和 Go。系统要求：macOS 12 及以上、Ubuntu 20.04 或 Debian 10 及以上，内存至少 4 GB、建议 8 GB（不含本地模型占用）。"
      },
      "localModels": {
        "id": "local-models",
        "title": "搭配本地模型运行",
        "content": [
          "**先让模型服务运行起来，再加一个参数即可。**"
        ],
        "numberedItems": [
          "安装 Ollama 或 LM Studio 并启动服务；LM Studio 需要手动打开本地服务器。",
          "保证上下文长度：[Ollama 的 Codex 页面](https://docs.ollama.com/integrations/codex)要求至少 64k 个 token。",
          "运行 `codex --oss`，必要时加 `--local-provider lmstudio` 或 `--local-provider ollama`。Ollama 还提供快捷设置命令 `ollama launch codex`。",
          "用 `-m` 指定其他模型，例如 `codex --oss -m gpt-oss:120b`。"
        ],
        "items": [
          "在 `config.toml` 中设置 `oss_provider` 可省去选择；两者都未指定时，`codex exec` 会报错退出。",
          "有一条[未关闭的问题](https://github.com/openai/codex/issues/26234)反映，在 Ollama、LM Studio 等非 OpenAI 的 Responses 服务上使用 MCP 工具会遇到麻烦。这是用户报告。",
          "小型本地模型与 Codex 主要面向的云端模型并不等同。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**在代码仓库中工作。**在项目目录运行 `codex --oss` 并描述任务，代理会读取、修改和运行代码。",
          "**脚本与 CI。**`codex exec` 无需交互界面即可执行任务。",
          "**更大的本地模型。**电脑装得下时，用 `codex --oss -m gpt-oss:120b` 指定。",
          "**稍后继续。**OpenAI 文档提供恢复之前会话和审查代码改动的功能。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**服务端只支持 Chat Completions。**`wire_api = \"chat\"` 已不再支持，会报错。",
          "**上下文太小。**Ollama 要求 Codex 至少 64k token。",
          "**把 `:cloud` 模型当作本地模型。**Ollama 的云端模型不在你的电脑上运行。",
          "**以为 `--oss` 会关闭遥测。**不会，需在 `[analytics]` 表中设置。",
          "**`codex exec` 未指定服务方。**需设置 `oss_provider` 或传 `--local-provider`，否则报错退出。",
          "**习惯性使用 `--yolo`。**它会同时去掉审批和沙箱。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**使用 OpenAI 模型时，你的指令和为此读取的代码会发送给 OpenAI。**其[隐私政策](https://openai.com/policies/row-privacy-policy/)称个人用户的内容可能用于训练模型，可在数据控制中选择退出；企业和 API 内容另由协议约定。",
          "使用 `--oss` 时，模型请求发往本机服务。但默认情况下 Codex 仍会向 OpenAI 发送使用和健康数据（OpenAI 称其为匿名数据），会话记录保存在 `~/.codex` 下；在 `[history]` 中设置 `persistence = \"none\"` 可关闭记录。另外，Ollama 的 Codex 页面同时列出的云端模型并不在本机运行。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "工具",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "核心免费，托管模型可选付费／MIT",
            "主要区别": "支持众多模型提供方的终端与桌面智能体"
          },
          {
            "工具": "[Aider](/zh/power-local-llm/aider-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／Apache 2.0",
            "主要区别": "以 git 差异为中心的终端结对编程工具"
          },
          {
            "工具": "[goose](/zh/power-local-llm/goose-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "带桌面应用和命令行的通用智能体"
          }
        ],
        "note": "选择前请核对各项目当前的许可证和支持的服务端。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "必须订阅 ChatGPT 吗？",
            "a": "使用 API 不必。价格页面说明，用 API 密钥的会话按 API 价格计费；用 ChatGPT 账号登录时，命令行工具列在付费套餐中。"
          },
          {
            "q": "支持哪些系统？",
            "a": "发布页提供 macOS、Linux 和 Windows 的构建，覆盖两种常见处理器。"
          },
          {
            "q": "有沙箱就不用检查命令了吗？",
            "a": "不是。沙箱只限制命令权限，`--yolo` 会同时取消确认和沙箱，OpenAI 自己的代码也注明这极其危险。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你已经为 ChatGPT 或 API 付费，又希望必要时切换到本地模型，Codex CLI 很合适。如果本地模型是首要目标，能直接使用任意 OpenAI 兼容聊天接口的工具可能更省事，建议先对比 OpenCode 或 Aider。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Codex CLI README](https://github.com/openai/codex#readme) — 安装方式与许可证",
          "[安装文档](https://github.com/openai/codex/blob/main/docs/install.md) — 系统要求",
          "[高级配置](https://learn.chatgpt.com/docs/config-file/config-advanced) — 本地模式、遥测和历史记录",
          "[模型提供方源代码](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) — Responses API 要求与本地端口",
          "[Ollama：Codex 集成](https://docs.ollama.com/integrations/codex) — 上下文长度与命令",
          "[Codex 价格](https://learn.chatgpt.com/docs/pricing) — 包含命令行的套餐",
          "[OpenAI 隐私政策](https://openai.com/policies/row-privacy-policy/) — 数据使用与退出训练",
          "[0.180.0 版本发布](https://github.com/openai/codex/releases/tag/rust-v0.180.0) — 版本号与日期"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OpenCode Review](/zh/power-local-llm/opencode-review) — 支持多提供方的终端智能体",
          "[Aider Review](/zh/power-local-llm/aider-review) — 基于 git 的结对编程",
          "[goose Review](/zh/power-local-llm/goose-review) — 带桌面应用的开源智能体",
          "[本地 AI 软件目录](/zh/directory) — 完整的本地 AI 工具目录"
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
    "theme": "Coding Assistants",
    "title": "مراجعة Codex CLI: وكيل OpenAI البرمجي بنماذج محلية",
    "seoTitle": "مراجعة Codex CLI: وكيل OpenAI البرمجي بنماذج محلية",
    "intro": "[Codex CLI](https://developers.openai.com/codex/cli) هو وكيل البرمجة من OpenAI للطرفية. يعمل على حاسوبك ويستدعي عادةً نماذج OpenAI، لكن الخيار `--oss` يوجّهه إلى خادم محلي من Ollama أو LM Studio.",
    "metaDescription": "بخيار واحد --oss يعمل Codex CLI مفتوح المصدر من OpenAI مع Ollama أو LM Studio. خطوات الإعداد والمتطلبات والاستخدام والأخطاء الشائعة والبدائل.",
    "twitterDescription": "مراجعة Codex CLI: وكيل الطرفية مفتوح المصدر من OpenAI يعمل بنموذج على جهازك بخيار واحد هو --oss.",
    "audience": "المطورون الذين يريدون استخدام وكيل البرمجة الطرفي من OpenAI مع نموذج على حاسوبهم ومعرفة القيود مسبقًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "codex cli النماذج المحلية",
    "targetKeywords": [
      "codex cli النماذج المحلية",
      "codex cli ollama",
      "codex cli oss",
      "codex cli lm studio",
      "خصوصية codex cli",
      "codex cli telemetry",
      "خطط codex cli"
    ],
    "current_models_mentioned": [
      "gpt-oss"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتيح Codex CLI تشغيل وكيل البرمجة مفتوح المصدر من OpenAI بنموذج على حاسوبك: خيار واحد، `--oss`، يصله بـ Ollama أو LM Studio.** ويعمل خادم مخصص أيضًا إذا دعم Responses API من OpenAI، لأن دعم Chat Completions أُزيل.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Codex CLI بالكامل على نماذج محلية؟",
        "answer": "نعم لطلبات النموذج: يرسلها `--oss` إلى Ollama أو LM Studio على جهازك. أما القياس عن بُعد فإعداد منفصل ومفعّل افتراضيًا.",
        "bullets": [
          "يتيح `--oss` اختيار Ollama أو LM Studio.",
          "يلزم Ollama بالإصدار 0.13.4 أو أحدث.",
          "توصي وثائق Ollama بسياق لا يقل عن 64k رمز.",
          "الرخصة: Apache-2.0."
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
        "label": "قبل تثبيت Codex CLI",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Codex CLI؟",
        "anchor": "what-is-codex-cli"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "التشغيل مع نماذج محلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
        "label": "قراءة ذات صلة",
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
            "text": "Codex CLI وكيل برمجة مفتوح المصدر من OpenAI يقرأ الشيفرة ويعدّلها ويشغّلها من الطرفية."
          },
          {
            "type": "plain-terms",
            "text": "تكتب المهمة في الطرفية فيعمل نموذج ذكاء اصطناعي داخل مشروعك، إما عبر خدمة OpenAI أو بذكاء اصطناعي محلي على حاسوبك."
          }
        ],
        "items": [
          "أحدث إصدار مستقر: 0.180.0 بتاريخ 23 ديسمبر 2026؛ وآخر تعديل مقروء في 28 ديسمبر 2026.",
          "التنزيل مجاني؛ ونماذج OpenAI تتطلب خطة ChatGPT أو مفتاح API.",
          "المزوّدان المحليان: Ollama وLM Studio.",
          "تُرسل بيانات استخدام مجهولة إلى OpenAI ما لم توقفها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يثبّت PromptQuorum أداة Codex CLI ولم يشغّلها. تعتمد هذه الصفحة على المستودع ووثائق OpenAI وOllama."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Codex CLI",
        "content": "**أربعة أمور تحدد إن كان يناسب بيئتك.**",
        "items": [
          "**نوع الخادم:** ترفض [شيفرة المزوّدين](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) صيغة المحادثة القديمة؛ ويجب أن يوفّر الخادم المخصص Responses API.",
          "**حجم النموذج:** دون `-m` يستخدم `--oss` نموذج gpt-oss 20B وينزّله إن لم يكن موجودًا، بحسب الشيفرة.",
          "**القياس عن بُعد:** يوقفه `enabled = false` تحت `[analytics]` وفق [وثائق الإعداد](https://learn.chatgpt.com/docs/config-file/config-advanced).",
          "**Windows:** يقدّم ملف README مثبّتًا عبر PowerShell، بينما لا يزال [ملف التثبيت](https://github.com/openai/codex/blob/main/docs/install.md) يذكر Windows 11 عبر WSL2."
        ]
      },
      "overview": {
        "id": "what-is-codex-cli",
        "title": "ما هو Codex CLI؟",
        "content": [
          "**يفحص Codex CLI الشيفرة ويعدّل الملفات وينفّذ الأوامر داخل مستودعك.** وتوثّق OpenAI الأمر `codex exec` للسكربتات والتكامل المستمر، واستئناف الجلسات، ومراجعة تغييراتك، والوكلاء الفرعيين والمهارات واتصالات MCP.",
          "وهو ليس وكيل السحابة Codex Web ولا تطبيق Codex المكتبي. ويحيل ملف README مستخدمي المحررات إلى إضافة IDE."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يكفي أمر واحد للتثبيت، وتتضمن إصدارات GitHub ملفات تنفيذية أيضًا.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[developers.openai.com/codex/cli](https://developers.openai.com/codex/cli)"
          },
          {
            "الخيار": "macOS / Linux",
            "طريقة الحصول": "`curl -fsSL https://chatgpt.com/codex/install.sh | sh`"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "PowerShell: `irm https://chatgpt.com/codex/install.ps1 | iex`"
          },
          {
            "الخيار": "npm / Homebrew",
            "طريقة الحصول": "`npm install -g @openai/codex` أو `brew install --cask codex`"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[سياسة خصوصية OpenAI](https://openai.com/policies/row-privacy-policy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/openai/codex](https://github.com/openai/codex) برخصة Apache-2.0"
          }
        ],
        "note": "تذكر [صفحة الأسعار](https://learn.chatgpt.com/docs/pricing) أداة سطر الأوامر ضمن Plus (20 دولارًا شهريًا) وPro وBusiness وEnterprise وEdu ومفاتيح API، وليس ضمن Free أو Go. المتطلبات: macOS 12 أو أحدث، أو Ubuntu 20.04 أو Debian 10 أو أحدث، وذاكرة 4 غيغابايت على الأقل و8 موصى بها دون احتساب النموذج المحلي."
      },
      "localModels": {
        "id": "local-models",
        "title": "التشغيل مع نماذج محلية",
        "content": [
          "**يلزم أولًا خادم نماذج قيد التشغيل، ثم خيار واحد.**"
        ],
        "numberedItems": [
          "ثبّت Ollama أو LM Studio وشغّل الخادم؛ وفي LM Studio يجب تفعيل الخادم.",
          "وفّر سياقًا كافيًا: تطلب [صفحة Codex لدى Ollama](https://docs.ollama.com/integrations/codex) 64k رمز على الأقل.",
          "شغّل `codex --oss`، وأضف `--local-provider lmstudio` أو `--local-provider ollama` عند الحاجة. ويوفّر Ollama أيضًا الأمر `ollama launch codex` للإعداد السريع.",
          "اختر نموذجًا آخر بالخيار `-m`، مثل `codex --oss -m gpt-oss:120b`."
        ],
        "items": [
          "اضبط `oss_provider` في `config.toml` لتجنّب السؤال؛ وإذا لم يُحدد شيء يتوقف `codex exec` بخطأ.",
          "يصف [بلاغ مفتوح](https://github.com/openai/codex/issues/26234) مشكلات في أدوات MCP مع مزوّدي Responses من خارج OpenAI مثل Ollama وLM Studio. وهذا تقرير من مستخدمين.",
          "النموذج المحلي الصغير لا يعادل النماذج المستضافة التي بُني Codex حولها."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**العمل داخل مستودع.** شغّل `codex --oss` في مجلد المشروع وصِف المهمة؛ يقرأ الوكيل الشيفرة ويعدّلها ويشغّلها.",
          "**السكربتات وCI.** ينفّذ `codex exec` مهمة دون الواجهة التفاعلية.",
          "**نموذج محلي أكبر.** يختاره `codex --oss -m gpt-oss:120b` إذا كان جهازك يستوعبه.",
          "**المتابعة لاحقًا.** توثّق OpenAI استئناف جلسة سابقة ومراجعة تغييرات الشيفرة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**خادم يدعم Chat Completions فقط.** لم يعد `wire_api = \"chat\"` مدعومًا ويتوقف بخطأ.",
          "**سياق صغير.** يطلب Ollama 64k رمز على الأقل لـ Codex.",
          "**اعتبار نموذج `:cloud` محليًا.** نماذج Ollama السحابية لا تعمل على جهازك.",
          "**الظن أن `--oss` يوقف القياس عن بُعد.** لا يوقفه؛ اضبطه في جدول `[analytics]`.",
          "**تشغيل `codex exec` دون مزوّد.** عيّن `oss_provider` أو مرّر `--local-provider`، وإلا خرج بخطأ.",
          "**استخدام `--yolo` بالعادة.** يزيل الموافقات والعزل معًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**مع نماذج OpenAI تُرسل تعليماتك والشيفرة المقروءة لتنفيذها إلى OpenAI.** وتنص [سياسة الخصوصية](https://openai.com/policies/row-privacy-policy/) على أن محتوى المستخدمين الأفراد قد يُستخدم في تدريب النماذج مع إمكانية الرفض من إعدادات البيانات؛ أما محتوى الشركات وAPI فتنظمه اتفاقيات منفصلة.",
          "مع `--oss` تذهب طلبات النموذج إلى الخادم على جهازك. ومع ذلك يرسل Codex افتراضيًا بيانات استخدام وحالة إلى OpenAI تقول إنها مجهولة ويحفظ سجلات الجلسات في `~/.codex`؛ ويوقفها `persistence = \"none\"` في جدول `[history]`. أما نماذج Ollama السحابية التي تعرضها صفحة Codex أيضًا فلا تعمل على جهازك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "النواة مجانية والنماذج المستضافة اختيارية مدفوعة / MIT",
            "الفرق الرئيسي": "وكيل للطرفية وسطح المكتب مع مزوّدين كثيرين"
          },
          {
            "الأداة": "[Aider](/ar/power-local-llm/aider-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / Apache 2.0",
            "الفرق الرئيسي": "مبرمج مرافق في الطرفية قائم على فروق git"
          },
          {
            "الأداة": "[goose](/ar/power-local-llm/goose-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "وكيل عام بتطبيق مكتبي وسطر أوامر"
          }
        ],
        "note": "تحقّق من الرخصة الحالية وقائمة المزوّدين لكل مشروع قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى اشتراك ChatGPT؟",
            "a": "ليس لاستخدام API: تفيد صفحة الأسعار بأن جلسات مفتاح API تُحتسب بأسعار API. أما تسجيل الدخول بحساب ChatGPT فتذكر الأداة فيه ضمن الخطط المدفوعة."
          },
          {
            "q": "على أي الأنظمة يعمل؟",
            "a": "تتضمن الإصدارات نسخًا لأنظمة macOS وLinux وWindows لنوعي المعالجات الشائعين."
          },
          {
            "q": "هل يغني الصندوق المعزول عن مراجعة الأوامر؟",
            "a": "لا. فهو يقيّد ما يمكن للأوامر فعله، والخيار `--yolo` يزيل الموافقات والعزل معًا، وتصفه شيفرة OpenAI نفسها بأنه شديد الخطورة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Codex CLI المطورين الذين يدفعون أصلًا مقابل ChatGPT أو API ويريدون إمكانية التحول إلى نموذج محلي. وإن كانت النماذج المحلية هدفك الأساسي، فقد تكون أداة تقبل أي واجهة محادثة متوافقة مع OpenAI أسهل؛ قارن أولًا بـ OpenCode أو Aider."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README لأداة Codex CLI](https://github.com/openai/codex#readme) — طرق التثبيت والرخصة",
          "[ملف التثبيت](https://github.com/openai/codex/blob/main/docs/install.md) — متطلبات النظام",
          "[الإعداد المتقدم](https://learn.chatgpt.com/docs/config-file/config-advanced) — وضع OSS والقياس والسجل",
          "[شيفرة مزوّدي النماذج](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) — شرط Responses API والمنافذ",
          "[Ollama: التكامل مع Codex](https://docs.ollama.com/integrations/codex) — حجم السياق والأوامر",
          "[أسعار Codex](https://learn.chatgpt.com/docs/pricing) — الخطط التي تشمل سطر الأوامر",
          "[سياسة خصوصية OpenAI](https://openai.com/policies/row-privacy-policy/) — استخدام البيانات ورفض التدريب",
          "[الإصدار 0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0) — رقم الإصدار وتاريخه"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[OpenCode Review](/ar/power-local-llm/opencode-review) — وكيل طرفي بمزوّدين كثيرين",
          "[Aider Review](/ar/power-local-llm/aider-review) — برمجة ثنائية قائمة على git",
          "[goose Review](/ar/power-local-llm/goose-review) — وكيل مفتوح بتطبيق مكتبي",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي"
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
    "theme": "Coding Assistants",
    "title": "Codex CLI 리뷰: 로컬 모델로 쓰는 OpenAI 코딩 에이전트",
    "seoTitle": "Codex CLI 리뷰: 로컬 모델로 쓰는 OpenAI 코딩 에이전트",
    "intro": "[Codex CLI](https://developers.openai.com/codex/cli)는 OpenAI의 터미널용 코딩 에이전트입니다. 사용자의 컴퓨터에서 실행되며 보통 OpenAI 모델을 호출하지만, `--oss` 옵션을 주면 로컬 Ollama나 LM Studio 서버에 연결합니다.",
    "metaDescription": "--oss 옵션 하나로 OpenAI의 오픈소스 Codex CLI가 Ollama나 LM Studio의 로컬 모델을 씁니다. 설치 순서, 요구 사항, 사용 예, 흔한 실수, 대안을 정리했습니다.",
    "twitterDescription": "Codex CLI 리뷰: OpenAI의 오픈소스 터미널 코딩 에이전트는 --oss 옵션 하나로 내 컴퓨터의 모델을 사용합니다.",
    "audience": "OpenAI의 터미널 코딩 에이전트를 자기 컴퓨터의 모델로 쓰려는 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "codex cli 로컬 모델",
    "targetKeywords": [
      "codex cli 로컬 모델",
      "codex cli ollama",
      "codex cli oss",
      "codex cli lm studio",
      "codex cli 개인정보",
      "codex cli 원격 분석",
      "codex cli 요금제"
    ],
    "current_models_mentioned": [
      "gpt-oss"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Codex CLI는 OpenAI의 오픈소스 코딩 에이전트를 내 컴퓨터의 모델로 실행하게 해 줍니다. `--oss` 옵션 하나면 Ollama나 LM Studio에 연결됩니다.** OpenAI Responses API를 지원하는 자체 서버도 쓸 수 있으며, Chat Completions 형식 지원은 제거되었습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Codex CLI는 로컬 모델만으로 동작합니까?",
        "answer": "모델 요청은 가능합니다. `--oss`를 쓰면 내 컴퓨터의 Ollama나 LM Studio로 보냅니다. 프로그램의 원격 분석은 별도 설정이며 기본으로 켜져 있습니다.",
        "bullets": [
          "`--oss`에서 Ollama와 LM Studio를 선택할 수 있습니다.",
          "Ollama는 0.13.4 이상이어야 합니다.",
          "Ollama 문서는 최소 64k 토큰의 컨텍스트를 권장합니다.",
          "라이선스는 Apache-2.0입니다."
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
        "label": "Codex CLI 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Codex CLI란",
        "anchor": "what-is-codex-cli"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "로컬 모델로 실행하기",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
            "text": "Codex CLI는 터미널에서 코드를 읽고 수정하고 실행하는 OpenAI의 오픈소스 코딩 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "터미널에 할 일을 적으면 AI 모델이 프로젝트를 살피며 작업합니다. 모델은 OpenAI 서비스일 수도, 내 컴퓨터에서 도는 로컬 AI일 수도 있습니다."
          }
        ],
        "items": [
          "최신 안정 버전은 0.180.0(2026년 12월 23일 공개), 확인한 마지막 커밋은 2026년 12월 28일입니다.",
          "다운로드는 무료이며 OpenAI 모델에는 ChatGPT 요금제나 API 키가 필요합니다.",
          "로컬 공급자는 Ollama와 LM Studio입니다.",
          "끄지 않으면 익명 사용 데이터가 OpenAI로 전송됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Codex CLI를 설치하거나 실행하지 않았습니다. 이 페이지는 저장소와 OpenAI·Ollama 공식 문서를 근거로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Codex CLI 설치 전에",
        "content": "**환경에 맞는지는 다음 네 가지가 좌우합니다.**",
        "items": [
          "**서버 종류:** [공급자 코드](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs)는 예전 채팅 형식을 거부합니다. 자체 서버는 Responses API를 제공해야 합니다.",
          "**모델 크기:** 소스 코드에 따르면 `-m` 없이 `--oss`를 쓰면 gpt-oss 20B를 사용하고, 없으면 내려받습니다.",
          "**원격 분석:** [설정 문서](https://learn.chatgpt.com/docs/config-file/config-advanced)에 따라 `[analytics]`의 `enabled = false`로 끕니다.",
          "**Windows:** README는 PowerShell 설치 스크립트를 안내하지만 [설치 문서](https://github.com/openai/codex/blob/main/docs/install.md)에는 아직 WSL2를 통한 Windows 11이라고 적혀 있습니다."
        ]
      },
      "overview": {
        "id": "what-is-codex-cli",
        "title": "Codex CLI란",
        "content": [
          "**Codex CLI는 저장소의 코드를 살피고 파일을 고치고 명령을 실행합니다.** OpenAI 문서는 스크립트·CI용 `codex exec`, 세션 재개, 변경 사항 검토, 하위 에이전트, 스킬, MCP 연결을 안내합니다.",
          "클라우드 에이전트인 Codex Web이나 Codex 데스크톱 앱과는 다릅니다. 편집기 사용자에게는 README가 IDE 확장을 안내합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**명령 한 줄로 설치하며 GitHub 릴리스에는 실행 파일도 있습니다.**"
        ],
        "columns": [
          "항목",
          "방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "방법": "[developers.openai.com/codex/cli](https://developers.openai.com/codex/cli)"
          },
          {
            "항목": "macOS / Linux",
            "방법": "`curl -fsSL https://chatgpt.com/codex/install.sh | sh`"
          },
          {
            "항목": "Windows",
            "방법": "PowerShell: `irm https://chatgpt.com/codex/install.ps1 | iex`"
          },
          {
            "항목": "npm / Homebrew",
            "방법": "`npm install -g @openai/codex` 또는 `brew install --cask codex`"
          },
          {
            "항목": "개인정보 처리방침",
            "방법": "[OpenAI 개인정보 처리방침](https://openai.com/policies/row-privacy-policy/)"
          },
          {
            "항목": "소스 코드",
            "방법": "[github.com/openai/codex](https://github.com/openai/codex), Apache-2.0"
          }
        ],
        "note": "[요금 페이지](https://learn.chatgpt.com/docs/pricing)는 CLI를 Plus(월 $20), Pro, Business, Enterprise, Edu, API 키에 표시하며 Free와 Go에는 표시하지 않습니다. 요구 사항은 macOS 12 이상, Ubuntu 20.04 이상 또는 Debian 10 이상, RAM 최소 4GB·권장 8GB(로컬 모델 제외)입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델로 실행하기",
        "content": [
          "**먼저 모델 서버를 실행한 뒤 옵션 하나만 붙이면 됩니다.**"
        ],
        "numberedItems": [
          "Ollama나 LM Studio를 설치하고 서버를 실행합니다. LM Studio는 서버 기능을 켜야 합니다.",
          "컨텍스트를 충분히 확보합니다. [Ollama의 Codex 안내](https://docs.ollama.com/integrations/codex)는 최소 64k 토큰을 요구합니다.",
          "`codex --oss`를 실행하고 필요하면 `--local-provider lmstudio` 또는 `--local-provider ollama`를 붙입니다. Ollama는 빠른 설정용 `ollama launch codex`도 제공합니다.",
          "다른 모델은 `-m`으로 지정합니다. 예: `codex --oss -m gpt-oss:120b`"
        ],
        "items": [
          "`config.toml`에 `oss_provider`를 설정하면 선택 질문을 건너뜁니다. 둘 다 없으면 `codex exec`는 오류로 끝납니다.",
          "[미해결 이슈](https://github.com/openai/codex/issues/26234)는 Ollama, LM Studio 같은 비 OpenAI Responses 공급자에서 MCP 도구에 문제가 있다고 알립니다. 사용자 보고입니다.",
          "작은 로컬 모델은 Codex가 전제하는 호스팅 모델과 같지 않습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**저장소에서 작업.** 프로젝트 폴더에서 `codex --oss`를 실행하고 할 일을 설명하면 에이전트가 코드를 읽고 고치고 실행합니다.",
          "**스크립트와 CI.** `codex exec`는 대화형 화면 없이 작업을 실행합니다.",
          "**더 큰 로컬 모델.** 컴퓨터가 감당하면 `codex --oss -m gpt-oss:120b`로 지정합니다.",
          "**나중에 이어서.** OpenAI는 이전 세션 재개와 코드 변경 검토를 안내합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**Chat Completions만 지원하는 서버.** `wire_api = \"chat\"`은 더 이상 지원되지 않고 오류가 납니다.",
          "**너무 작은 컨텍스트.** Ollama는 Codex에 최소 64k 토큰을 요구합니다.",
          "**`:cloud` 모델을 로컬로 착각.** Ollama 클라우드 모델은 내 컴퓨터에서 돌지 않습니다.",
          "**`--oss`가 원격 분석을 끈다고 생각.** 끄지 않습니다. `[analytics]` 표에서 설정합니다.",
          "**공급자 없이 `codex exec` 실행.** `oss_provider`를 지정하거나 `--local-provider`를 넘기지 않으면 오류로 종료됩니다.",
          "**습관적으로 `--yolo` 사용.** 승인과 샌드박스가 함께 사라집니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**OpenAI 모델을 쓰면 입력한 지시와 이를 위해 읽은 코드가 OpenAI로 전송됩니다.** [개인정보 처리방침](https://openai.com/policies/row-privacy-policy/)은 개인 사용자의 콘텐츠가 모델 학습에 쓰일 수 있고 데이터 설정에서 거부할 수 있다고 밝힙니다. 기업·API 콘텐츠는 별도 계약이 적용됩니다.",
          "`--oss`를 쓰면 모델 요청은 내 컴퓨터의 서버로 갑니다. 그래도 기본 설정에서는 OpenAI가 익명이라고 설명하는 사용·상태 데이터가 OpenAI로 전송되고 대화 기록은 `~/.codex`에 저장됩니다. `[history]`의 `persistence = \"none\"`으로 기록을 끌 수 있습니다. 같은 안내에 나오는 Ollama 클라우드 모델은 내 컴퓨터에서 실행되지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "본체 무료, 호스팅 모델은 선택 유료 / MIT",
            "핵심 차이": "여러 모델 공급자를 지원하는 터미널·데스크톱 에이전트"
          },
          {
            "도구": "[Aider](/ko/power-local-llm/aider-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "핵심 차이": "git 변경분 중심의 터미널 페어 프로그래머"
          },
          {
            "도구": "[goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "데스크톱 앱과 CLI를 갖춘 범용 에이전트"
          }
        ],
        "note": "선택 전에 각 프로젝트의 최신 라이선스와 지원 공급자를 확인하시기 바랍니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "ChatGPT 구독이 꼭 필요합니까?",
            "a": "API를 쓴다면 필요하지 않습니다. 요금 페이지에 따르면 API 키 세션은 API 요금으로 청구됩니다. ChatGPT 로그인은 유료 요금제에 CLI가 포함됩니다."
          },
          {
            "q": "어떤 시스템에서 실행됩니까?",
            "a": "릴리스에는 macOS, Linux, Windows용 빌드가 주요 두 가지 프로세서용으로 들어 있습니다."
          },
          {
            "q": "샌드박스가 있으면 명령을 확인하지 않아도 됩니까?",
            "a": "아닙니다. 권한을 제한할 뿐이며 `--yolo`는 승인과 샌드박스를 함께 없앱니다. OpenAI 코드 자체도 매우 위험하다고 표시합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "이미 ChatGPT나 API 비용을 내면서 필요할 때 로컬 모델로 바꾸고 싶은 개발자에게 맞습니다. 로컬 모델이 주목적이라면 OpenAI 호환 채팅 API를 그대로 받는 도구가 더 편할 수 있으니 OpenCode나 Aider와 먼저 비교하시기 바랍니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Codex CLI README](https://github.com/openai/codex#readme) — 설치 방법과 라이선스",
          "[설치 문서](https://github.com/openai/codex/blob/main/docs/install.md) — 시스템 요구 사항",
          "[고급 설정](https://learn.chatgpt.com/docs/config-file/config-advanced) — OSS 모드, 원격 분석, 기록",
          "[모델 공급자 소스 코드](https://github.com/openai/codex/blob/main/codex-rs/model-provider-info/src/lib.rs) — Responses API 조건과 로컬 포트",
          "[Ollama: Codex 연동](https://docs.ollama.com/integrations/codex) — 컨텍스트 길이와 명령",
          "[Codex 요금](https://learn.chatgpt.com/docs/pricing) — CLI가 포함된 요금제",
          "[OpenAI 개인정보 처리방침](https://openai.com/policies/row-privacy-policy/) — 데이터 사용과 학습 거부",
          "[릴리스 0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0) — 버전과 날짜"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[OpenCode Review](/ko/power-local-llm/opencode-review) — 여러 공급자를 지원하는 터미널 에이전트",
          "[Aider Review](/ko/power-local-llm/aider-review) — git 기반 페어 프로그래밍",
          "[goose Review](/ko/power-local-llm/goose-review) — 데스크톱 앱이 있는 오픈소스 에이전트",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 전체 로컬 AI 도구 목록"
        ]
      }
    }
  }
}
