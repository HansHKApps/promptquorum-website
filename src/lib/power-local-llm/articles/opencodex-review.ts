// opencodex Review: A Local Gateway for Codex and Claude Code, Not a Model Runner
// Slug: opencodex-review
// Companion to: cc-switch-review, litellm-review, llm-router-review, codex-cli-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/lidge-jun/opencodex (README, GitHub API repo + release v2.100.35, asset list),
// opencodex.me (home, /getting-started/installation/, /guides/providers/, /guides/telemetry/), npm registry (@bitkyc08/opencodex 2.100.35).
// No privacy-policy or imprint page exists on opencodex.me (guessed paths 404), so no HQ country. Free (MIT); no USD prices, so non-EN blocks carry no currency figures.
// Locale links: opencodex.me has es, fr, ja, ko and zh-cn page versions (checked 2026-12-25); de, pt, ar link to the English pages.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://opencodex.me/",
    "nugget": {
      "angle": "other providers in Codex and Claude Code with failover",
      "fact": "opencodex routes coding tools such as Codex and Claude Code to many providers, and combos can fail over to another target after a retryable failure.",
      "sourceUrl": "https://opencodex.me/guides/combos/",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "opencodex Review: Other Models in Codex and Claude Code",
    "seoTitle": "opencodex Review: Other Models in Codex and Claude Code",
    "intro": "opencodex is an MIT-licensed gateway that runs on your computer and sits between coding tools such as Codex, Claude Code, Claude Desktop and Grok Build and the model provider you choose. This review reflects the project’s README, its documentation site and the v2.100.40 release, as checked on 1 January 2027.",
    "metaDescription": "opencodex review: free MIT gateway that brings many providers and local servers to Codex and Claude Code, with failover. Setup, requirements and telemetry.",
    "twitterDescription": "opencodex review: one local gateway for Codex and Claude Code with many providers and failover. Setup and limits.",
    "audience": "Developers who use Codex or Claude Code and want to know what opencodex needs, what it sends out, how it installs and which of its claims the sources leave unconfirmed.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencodex review",
    "targetKeywords": [
      "opencodex review",
      "opencodex ocx",
      "codex with other models",
      "claude code local gateway",
      "opencodex ollama",
      "opencodex telemetry",
      "opencodex vs cc switch"
    ],
    "leadAnswerBlock": "**opencodex lets Codex and Claude Code use models from many providers through one gateway on your computer, with failover across them through combos.** It is free and MIT-licensed; the latest version is 2.100.40 (30 December 2026). It runs no model itself: you need a provider account, an API key or a local model server.",
    "quickAnswerTop": {
      "en": {
        "question": "Does opencodex run AI models on my computer?",
        "answer": "No: opencodex is a gateway that brings models from many providers to Codex and Claude Code, with failover through combos. opencodex is a gateway on your machine that translates requests and forwards them to the provider you add. A model runs locally only if you point it at a local OpenAI-compatible server; the provider guide lists presets for Ollama, vLLM, LM Studio, oMLX and Rapid-MLX.",
        "bullets": [
          "Connects Codex, Claude Code, Claude Desktop and Grok Build, and other tools through managed configs or a custom base URL, per the README.",
          "Installs with one npm command (Node 18 or newer) or a desktop app that is still labelled beta.",
          "Free and MIT-licensed; model usage is billed by the provider you choose.",
          "Lists more than 40 built-in providers, plus any OpenAI-compatible endpoint."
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
        "label": "Before You Install opencodex",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is opencodex?",
        "anchor": "what-is-opencodex"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "How to Get Started",
        "anchor": "getting-started"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Privacy and Network Use",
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
            "text": "opencodex is a free gateway on your own computer that lets coding tools such as Codex and Claude Code use models from many providers."
          },
          {
            "type": "plain-terms",
            "text": "You install it, add a provider in a web dashboard and point your coding tool at it; the gateway translates each request into the format that provider expects."
          }
        ],
        "items": [
          "Maintenance: version 2.100.40 was released on 30 December 2026 and the repository dates from 18 June 2026, so it is very active but about six months old; no stale-project warning applies.",
          "License: MIT, per the GitHub repository.",
          "Data flow: requests go to the provider you configure; with a local server, per the maker, they are not sent to a cloud provider.",
          "Installers: the desktop app is beta and the Windows installer is not code-signed yet, per the README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, tested or benchmarked opencodex. Statements about quality, routing and privacy below are the project’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install opencodex",
        "content": "**opencodex routes requests and runs no model, and it can report anonymous usage, so read both before the first start.**",
        "items": [
          "What a quick install does not show: per the [installation guide](https://opencodex.me/getting-started/installation/), opencodex sits in front of OpenAI Codex and needs a provider account or API key; a local model needs a separate local server, with presets for Ollama, vLLM, LM Studio, oMLX and Rapid-MLX in the [provider guide](https://opencodex.me/guides/providers/).",
          "Data leaving the machine: the [telemetry guide](https://opencodex.me/guides/telemetry/) says one anonymous daily usage report is sent once you have seen the notice and not declined it, and that prompts, keys and file paths are never part of it; you can switch it off.",
          "Be careful: the Windows installer is not code-signed yet, and the site warns that some providers may restrict accounts that route traffic through third-party proxies, so check each provider’s terms.",
          "Alternatives: [CC Switch](/power-local-llm/cc-switch-review), [LiteLLM](/power-local-llm/litellm-review) or [LLM Router](/power-local-llm/llm-router-review).",
          "What this page adds: the local-versus-cloud split, the data flow and the install limits in one place."
        ]
      },
      "overview": {
        "id": "what-is-opencodex",
        "title": "What Is opencodex?",
        "content": [
          "**opencodex is a local gateway and dashboard for AI coding tools.** Per the README, it accepts the Responses, Chat Completions and Anthropic Messages APIs and translates each request into whatever your provider speaks. The site calls it an independent community project, not affiliated with or endorsed by OpenAI, Anthropic or other providers.",
          "It listens on localhost, by default on port 10100, with a web dashboard for providers, models and accounts. The code is at [lidge-jun/opencodex](https://github.com/lidge-jun/opencodex) and the documentation at [opencodex.me](https://opencodex.me/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**opencodex installs with one npm command or as a desktop app from the GitHub release.**"
        ],
        "columns": [
          "Option",
          "Download or link"
        ],
        "rows": [
          {
            "Option": "Terminal (macOS, Linux, Windows)",
            "Download or link": "`npm install -g --allow-scripts=bun @bitkyc08/opencodex`, then `ocx start`"
          },
          {
            "Option": "Mac (macOS 13 or newer)",
            "Download or link": "[OpenCodex-2.100.40-macos.dmg](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-macos.dmg), Apple Silicon and Intel, beta"
          },
          {
            "Option": "Windows (x64)",
            "Download or link": "[OpenCodex-2.100.40-windows-x64.msi](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-windows-x64.msi), beta"
          },
          {
            "Option": "Linux (x86_64)",
            "Download or link": "[OpenCodex-2.100.40-linux-x86_64.AppImage](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-x86_64.AppImage) or [OpenCodex-2.100.40-linux-amd64.deb](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-amd64.deb)"
          },
          {
            "Option": "Price",
            "Download or link": "Free (MIT); provider usage is billed by the provider you add"
          },
          {
            "Option": "Website",
            "Download or link": "[opencodex.me](https://opencodex.me/)"
          },
          {
            "Option": "Source code",
            "Download or link": "[github.com/lidge-jun/opencodex](https://github.com/lidge-jun/opencodex)"
          },
          {
            "Option": "Privacy policy",
            "Download or link": "No separate page found; see the [telemetry guide](https://opencodex.me/guides/telemetry/)"
          }
        ],
        "note": "Version reviewed: 2.100.40, released on 30 December 2026 per the GitHub release page, the latest upstream update at the time of checking. The README says Windows code signing is rolling out, so until a release is signed SmartScreen asks once; choose More info, then Run anyway."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "What You Need",
        "content": [
          "**opencodex itself asks for little; the model you route to decides the hardware.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Node.js",
            "What the sources say": "Node 18 or newer for the npm install; the desktop app needs neither Node nor Bun"
          },
          {
            "Item": "Systems",
            "What the sources say": "macOS 13 or newer, Windows x64 and Linux; desktop files for Linux are x86_64 only"
          },
          {
            "Item": "Provider",
            "What the sources say": "A provider account, an API key or a local OpenAI-compatible server"
          },
          {
            "Item": "Client tool",
            "What the sources say": "The installation guide names OpenAI Codex; other tools connect through managed configs or a custom base URL"
          },
          {
            "Item": "Hardware",
            "What the sources say": "No requirement for opencodex itself is stated; a local model needs its own hardware"
          }
        ],
        "note": "Running a local model needs a separate server such as Ollama, LM Studio or vLLM; opencodex only forwards requests to it."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "How to Get Started",
        "content": [
          "**The steps follow the project’s README and installation guide.**"
        ],
        "numberedItems": [
          {
            "title": "Install the gateway",
            "whyItMatters": "Run the npm command from the Get It table with Node 18 or newer, or download the desktop app for your system."
          },
          {
            "title": "Start it",
            "whyItMatters": "Run `ocx start`; the proxy and the dashboard open on localhost:10100 by default."
          },
          {
            "title": "Add a provider",
            "whyItMatters": "In the dashboard pick a built-in provider or Custom for any OpenAI-compatible endpoint; for a local model enter the local server’s address, usually with a blank key."
          },
          {
            "title": "Connect your tool",
            "whyItMatters": "Turn on the Codex switch on the Route page, or run `ocx claude` for Claude Code; other tools use the base URL `http://localhost:10100/v1`."
          },
          {
            "title": "Decide on telemetry",
            "whyItMatters": "Read the notice in the dashboard; `ocx telemetry disable` switches reporting off."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "content": [
          "**Uses from the README and documentation.**"
        ],
        "items": [
          "Start Claude Code through the gateway with `ocx claude` and pick a routed model.",
          "Create a combo and request `combo/<id>`: it tries the next target after a retryable failure.",
          "Pin a routed model as a sub-agent in Codex."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**From the README and documentation.**"
        ],
        "items": [
          "Running `ocx init` again to change settings: it keeps an existing config; use `ocx config` or the dashboard.",
          "Binding beyond 127.0.0.1 without a client API key or shared token.",
          "An older `ocx` earlier on PATH: check with `ocx doctor`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the README or the documentation site.**"
        ],
        "items": [
          "**Many providers.** More than 40 built-in providers and any OpenAI-compatible endpoint, through adapters for Anthropic Messages, Google Gemini, Azure, OpenAI Responses and Chat Completions.",
          "**Local presets.** Built-in addresses for Ollama, vLLM, LM Studio, oMLX and Rapid-MLX; other servers that speak Chat Completions use the Custom option.",
          "**Combos.** One virtual model name with failover or weighted round-robin across providers.",
          "**Sub-agents.** Routed models can be pinned as sub-agents in Codex.",
          "**Dashboard.** Shows providers, sign-in status, model selection and a live request log.",
          "**Account pool (optional).** The README describes a ChatGPT account pool under Advanced usage and says it does not endorse using extra accounts to get around provider limits; you remain responsible for each provider’s terms."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**Per the telemetry guide, opencodex sends an anonymous daily usage report only after you have seen a notice and not declined it.** The guide lists the version, operating system, install channel, request and error counts, token totals by provider kind and model family, and active minutes, and says prompts, completions, API keys, account details, hostnames and file paths are never included. You can opt out with `ocx telemetry disable`, `OCX_TELEMETRY=0`, `DO_NOT_TRACK=1`, the dashboard toggle or the Windows installer checkbox, which the README says is checked by default.",
          "Requests go to the providers you configure: with a cloud provider your prompts and code leave your computer for that provider, while with a local server the maker says they are not sent to a cloud provider. By default the gateway binds to 127.0.0.1, and the README says a non-loopback bind requires a client API key or a shared token."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements, and no separate privacy-policy page was found."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers who use Codex or Claude Code** and want to try other providers’ models without changing the tool, as the README describes.",
          "**People who run Ollama, LM Studio or vLLM** and want a coding tool to reach those models through one local address.",
          "**Teams that accept a fast-moving open-source project** and will read the telemetry notice and each provider’s terms."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Provider terms.** The site warns that some providers may restrict accounts behind third-party proxies.",
          "**Telemetry.** What is and is not sent comes from the maker’s guide and was not checked in network traffic.",
          "**Windows signing.** The rollout of code signing is the maker’s statement; whether a given release is signed was not checked.",
          "**Desktop app.** The desktop app is labelled beta."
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
            "App": "[CC Switch](/power-local-llm/cc-switch-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop manager that switches providers for AI coding tools, with optional local routing and failover"
          },
          {
            "App": "[LiteLLM](/power-local-llm/litellm-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "General OpenAI-compatible gateway for 100+ provider APIs, with routing and cost tracking"
          },
          {
            "App": "[LLM Router](/power-local-llm/llm-router-review)",
            "Platforms": "Linux, self-hosted",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Self-hosted gateway that puts Ollama, vLLM and cloud APIs behind one endpoint"
          }
        ],
        "note": "Compare current price, license and platforms on each app’s own page before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can opencodex use a model that runs on my own computer?",
            "a": "Yes, through a local OpenAI-compatible server. The provider guide lists presets for Ollama, vLLM, LM Studio, oMLX and Rapid-MLX; opencodex itself does not run or download models."
          },
          {
            "q": "Does it work with Claude Code?",
            "a": "Per the README, yes: `ocx claude` starts Claude Code through the gateway and routed models appear in its model picker. The answers come from whichever provider and model you choose."
          },
          {
            "q": "Can I reach it from another computer?",
            "a": "By default it binds to 127.0.0.1. The README says a non-loopback bind needs a client API key or a shared token, and its Docker setup also defaults to 127.0.0.1."
          },
          {
            "q": "What is the latest version of opencodex?",
            "a": "The latest release on GitHub is [v2.100.40](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40), published on 30 December 2026. Checked on 1 January 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "opencodex is a free, MIT-licensed gateway that, per its README, lets Codex, Claude Code, Claude Desktop and Grok Build use models from many providers, including local servers such as Ollama, and it is updated very often. Against that, it runs no model itself, it needs a provider you configure, anonymous usage reporting is on after a notice unless you decline, the Windows installer is not code-signed yet, the desktop app is beta and every quality and privacy statement comes from the project. It suits developers who already use these tools and want one local routing point; readers who want an app that runs a model on its own should look at a local runtime instead."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[opencodex on GitHub](https://github.com/lidge-jun/opencodex) — README, MIT license, platforms and sponsors, checked 25 December 2026.",
          "[opencodex v2.100.40 release](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40) — release date and installer files.",
          "[opencodex.me](https://opencodex.me/) — product page and documentation, checked 25 December 2026.",
          "[Installation guide](https://opencodex.me/getting-started/installation/) and [provider guide](https://opencodex.me/guides/providers/) — requirements and local presets.",
          "[Telemetry guide](https://opencodex.me/guides/telemetry/) — what is sent, defaults and opt-out."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[CC Switch Review](/power-local-llm/cc-switch-review) — a desktop manager for AI coding tool providers.",
          "[LiteLLM Review](/power-local-llm/litellm-review) — a general gateway for many provider APIs.",
          "[LLM Router Review](/power-local-llm/llm-router-review) — a self-hosted gateway for local and cloud models.",
          "[Codex CLI Review](/power-local-llm/codex-cli-review) — the coding agent that opencodex routes.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "opencodex Review: Other Models in Codex and Claude Code",
      "description": "opencodex review: free MIT gateway that brings many providers and local servers to Codex and Claude Code, with failover. Setup, requirements and telemetry.",
      "url": "https://www.promptquorum.com/power-local-llm/opencodex-review",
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
        "audienceType": "Developers evaluating a local gateway for AI coding tools"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "opencodex"
        },
        {
          "@type": "Thing",
          "name": "Local AI gateway"
        },
        {
          "@type": "Thing",
          "name": "Codex"
        },
        {
          "@type": "Thing",
          "name": "Claude Code"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/opencodex-review"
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
          "name": "opencodex Review",
          "item": "https://www.promptquorum.com/power-local-llm/opencodex-review"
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
    "title": "opencodex Review: Andere Modelle in Codex und Claude Code",
    "seoTitle": "opencodex Review: Andere Modelle in Codex und Claude Code",
    "intro": "opencodex ist ein unter MIT lizenziertes Gateway, das auf Ihrem Rechner läuft und zwischen Coding-Werkzeugen wie Codex, Claude Code, Claude Desktop und Grok Build und dem Modellanbieter Ihrer Wahl sitzt. Diese Rezension gibt README, Dokumentationsseite und das Release v2.100.40 des Projekts wieder, Stand 1. Januar 2027.",
    "metaDescription": "opencodex Review: freies MIT-Gateway, das viele Anbieter und lokale Server in Codex und Claude Code bringt, mit Ausweichlogik. Einrichtung und Telemetrie.",
    "twitterDescription": "opencodex Review: ein lokales Gateway für Codex und Claude Code mit vielen Anbietern und Ausweichlogik.",
    "audience": "Entwickler, die Codex oder Claude Code nutzen und wissen möchten, was opencodex benötigt, was es nach außen sendet, wie es sich installiert und welche Angaben die Quellen unbestätigt lassen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencodex Rezension",
    "targetKeywords": [
      "opencodex rezension",
      "opencodex ocx",
      "codex mit anderen modellen",
      "claude code lokales gateway",
      "opencodex ollama",
      "opencodex telemetrie",
      "opencodex vs cc switch"
    ],
    "leadAnswerBlock": "**Mit opencodex nutzen Codex und Claude Code Modelle vieler Anbieter über ein Gateway auf Ihrem Rechner, mit Ausweichen auf andere Modelle über Combos.** Es ist kostenlos und steht unter MIT-Lizenz; aktuell ist Version 2.100.40 (30. Dezember 2026). Selbst führt es kein Modell aus: Nötig sind ein Anbieterkonto, ein API-Schlüssel oder ein lokaler Modellserver.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt opencodex KI-Modelle auf meinem Rechner aus?",
        "answer": "Nein: opencodex ist ein Gateway, das Modelle vieler Anbieter in Codex und Claude Code bringt, mit Ausweichlogik über Combos. opencodex ist ein Gateway auf Ihrem Rechner, das Anfragen übersetzt und an den hinzugefügten Anbieter weiterreicht. Ein Modell läuft nur dann lokal, wenn Sie es auf einen lokalen OpenAI-kompatiblen Server richten; die Anbieter-Anleitung nennt Voreinstellungen für Ollama, vLLM, LM Studio, oMLX und Rapid-MLX.",
        "bullets": [
          "Verbindet laut README Codex, Claude Code, Claude Desktop und Grok Build sowie weitere Werkzeuge über verwaltete Konfigurationen oder eine eigene Basis-URL.",
          "Installiert sich mit einem npm-Befehl (Node 18 oder neuer) oder als Desktop-App, die noch als Beta gekennzeichnet ist.",
          "Kostenlos und unter MIT-Lizenz; die Modellnutzung rechnet der gewählte Anbieter ab.",
          "Nennt mehr als 40 eingebaute Anbieter sowie jeden OpenAI-kompatiblen Endpunkt."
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
        "label": "Bevor Sie opencodex installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist opencodex?",
        "anchor": "what-is-opencodex"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "So gelingt der Einstieg",
        "anchor": "getting-started"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenschutz und Netzwerknutzung",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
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
            "text": "opencodex ist ein kostenloses Gateway auf dem eigenen Rechner, über das Coding-Werkzeuge wie Codex und Claude Code Modelle vieler Anbieter nutzen können."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren es, fügen im Web-Dashboard einen Anbieter hinzu und richten Ihr Coding-Werkzeug darauf aus; das Gateway übersetzt jede Anfrage in das Format, das der Anbieter erwartet."
          }
        ],
        "items": [
          "Pflege: Version 2.100.40 erschien am 30. Dezember 2026, das Repository stammt vom 18. Juni 2026; das Projekt ist also sehr aktiv, aber etwa sechs Monate alt. Eine Warnung vor veralteten Projekten entfällt.",
          "Lizenz: MIT, laut GitHub-Repository.",
          "Datenfluss: Anfragen gehen an den von Ihnen konfigurierten Anbieter; mit einem lokalen Server werden sie laut Hersteller nicht an einen Cloud-Anbieter gesendet.",
          "Installer: Die Desktop-App ist Beta, und der Windows-Installer ist laut README noch nicht code-signiert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat opencodex weder installiert noch getestet oder gemessen. Aussagen zu Qualität, Routing und Datenschutz unten stammen vom Projekt selbst."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie opencodex installieren",
        "content": "**opencodex leitet Anfragen weiter, führt kein Modell aus und kann anonyme Nutzung melden; lesen Sie beides vor dem ersten Start.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Laut [Installationsanleitung](https://opencodex.me/getting-started/installation/) sitzt opencodex vor OpenAI Codex und braucht ein Anbieterkonto oder einen API-Schlüssel; ein lokales Modell braucht einen eigenen lokalen Server, Voreinstellungen für Ollama, vLLM, LM Studio, oMLX und Rapid-MLX stehen in der [Anbieter-Anleitung](https://opencodex.me/guides/providers/).",
          "Daten, die den Rechner verlassen: Laut [Telemetrie-Anleitung](https://opencodex.me/guides/telemetry/) wird ein anonymer Tagesbericht gesendet, sobald Sie den Hinweis gesehen und nicht abgelehnt haben; Prompts, Schlüssel und Dateipfade gehören nie dazu, und Sie können ihn abschalten.",
          "Vorsicht: Der Windows-Installer ist noch nicht code-signiert, und die Website warnt, dass manche Anbieter Konten einschränken könnten, deren Datenverkehr über Proxys von Drittanbietern läuft; prüfen Sie die Bedingungen des jeweiligen Anbieters.",
          "Alternativen: [CC Switch](/de/power-local-llm/cc-switch-review), [LiteLLM](/de/power-local-llm/litellm-review) oder [LLM Router](/de/power-local-llm/llm-router-review).",
          "Was diese Seite ergänzt: die Trennung zwischen lokal und Cloud, den Datenfluss und die Installationsgrenzen an einer Stelle."
        ]
      },
      "overview": {
        "id": "what-is-opencodex",
        "title": "Was ist opencodex?",
        "content": [
          "**opencodex ist ein lokales Gateway mit Dashboard für KI-Coding-Werkzeuge.** Laut README akzeptiert es die APIs Responses, Chat Completions und Anthropic Messages und übersetzt jede Anfrage in das Format, das Ihr Anbieter spricht. Die Website nennt es ein unabhängiges Community-Projekt, das nicht mit OpenAI, Anthropic oder anderen Anbietern verbunden ist und von ihnen nicht unterstützt wird.",
          "Es lauscht auf localhost, standardmäßig an Port 10100, mit einem Web-Dashboard für Anbieter, Modelle und Konten. Der Code liegt unter [lidge-jun/opencodex](https://github.com/lidge-jun/opencodex), die Dokumentation unter [opencodex.me](https://opencodex.me/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**opencodex installiert sich mit einem npm-Befehl oder als Desktop-App aus dem GitHub-Release.**"
        ],
        "columns": [
          "Option",
          "Download oder Link"
        ],
        "rows": [
          {
            "Option": "Terminal (macOS, Linux, Windows)",
            "Download oder Link": "`npm install -g --allow-scripts=bun @bitkyc08/opencodex`, danach `ocx start`"
          },
          {
            "Option": "Mac (macOS 13 oder neuer)",
            "Download oder Link": "[OpenCodex-2.100.40-macos.dmg](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-macos.dmg), Apple Silicon und Intel, Beta"
          },
          {
            "Option": "Windows (x64)",
            "Download oder Link": "[OpenCodex-2.100.40-windows-x64.msi](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-windows-x64.msi), Beta"
          },
          {
            "Option": "Linux (x86_64)",
            "Download oder Link": "[OpenCodex-2.100.40-linux-x86_64.AppImage](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-x86_64.AppImage) oder [OpenCodex-2.100.40-linux-amd64.deb](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-amd64.deb)"
          },
          {
            "Option": "Preis",
            "Download oder Link": "Kostenlos (MIT); die Nutzung rechnet der hinzugefügte Anbieter ab"
          },
          {
            "Option": "Website",
            "Download oder Link": "[opencodex.me](https://opencodex.me/)"
          },
          {
            "Option": "Quellcode",
            "Download oder Link": "[github.com/lidge-jun/opencodex](https://github.com/lidge-jun/opencodex)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Download oder Link": "Keine eigene Seite gefunden; siehe die [Telemetrie-Anleitung](https://opencodex.me/guides/telemetry/)"
          }
        ],
        "note": "Geprüfte Version: 2.100.40, laut GitHub-Release-Seite am 30. Dezember 2026 veröffentlicht und zum Zeitpunkt der Prüfung das jüngste Upstream-Update. Laut README läuft die Code-Signierung für Windows gerade an; bis ein Release signiert ist, fragt SmartScreen einmal nach: „Weitere Informationen“, dann „Trotzdem ausführen“."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Das brauchen Sie",
        "content": [
          "**opencodex selbst stellt wenig Anforderungen; das Modell, an das Sie weiterleiten, bestimmt die Hardware.**"
        ],
        "columns": [
          "Punkt",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Punkt": "Node.js",
            "Das sagen die Quellen": "Node 18 oder neuer für die npm-Installation; die Desktop-App braucht weder Node noch Bun"
          },
          {
            "Punkt": "Systeme",
            "Das sagen die Quellen": "macOS 13 oder neuer, Windows x64 und Linux; Desktop-Dateien für Linux nur für x86_64"
          },
          {
            "Punkt": "Anbieter",
            "Das sagen die Quellen": "Ein Anbieterkonto, ein API-Schlüssel oder ein lokaler OpenAI-kompatibler Server"
          },
          {
            "Punkt": "Client-Werkzeug",
            "Das sagen die Quellen": "Die Installationsanleitung nennt OpenAI Codex; andere Werkzeuge verbinden sich über verwaltete Konfigurationen oder eine eigene Basis-URL"
          },
          {
            "Punkt": "Hardware",
            "Das sagen die Quellen": "Für opencodex selbst ist keine Anforderung genannt; ein lokales Modell braucht eigene Hardware"
          }
        ],
        "note": "Ein lokales Modell braucht einen separaten Server wie Ollama, LM Studio oder vLLM; opencodex leitet Anfragen nur dorthin weiter."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "So gelingt der Einstieg",
        "content": [
          "**Die Schritte folgen README und Installationsanleitung des Projekts.**"
        ],
        "numberedItems": [
          {
            "title": "Gateway installieren",
            "whyItMatters": "Führen Sie den npm-Befehl aus der Tabelle „Bezugsquelle“ mit Node 18 oder neuer aus, oder laden Sie die Desktop-App für Ihr System herunter."
          },
          {
            "title": "Starten",
            "whyItMatters": "Führen Sie `ocx start` aus; Proxy und Dashboard öffnen sich standardmäßig unter localhost:10100."
          },
          {
            "title": "Anbieter hinzufügen",
            "whyItMatters": "Wählen Sie im Dashboard einen eingebauten Anbieter oder „Custom“ für jeden OpenAI-kompatiblen Endpunkt; für ein lokales Modell tragen Sie die Adresse des lokalen Servers ein, meist mit leerem Schlüssel."
          },
          {
            "title": "Werkzeug verbinden",
            "whyItMatters": "Schalten Sie auf der Seite „Route“ den Codex-Schalter ein oder starten Sie Claude Code mit `ocx claude`; andere Werkzeuge nutzen die Basis-URL `http://localhost:10100/v1`."
          },
          {
            "title": "Über Telemetrie entscheiden",
            "whyItMatters": "Lesen Sie den Hinweis im Dashboard; `ocx telemetry disable` schaltet die Meldungen ab."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Nutzungen laut README und Dokumentation.**"
        ],
        "items": [
          "Claude Code mit `ocx claude` über das Gateway starten und ein geroutetes Modell wählen.",
          "Eine Combo anlegen und `combo/<id>` anfragen: Bei wiederholbaren Fehlern wird das nächste Ziel versucht.",
          "Ein geroutetes Modell in Codex als Sub-Agent festlegen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Aus README und Dokumentation.**"
        ],
        "items": [
          "`ocx init` erneut ausführen, um etwas zu ändern: Eine vorhandene Konfiguration bleibt; `ocx config` oder das Dashboard nutzen.",
          "Über 127.0.0.1 hinaus binden ohne Client-API-Schlüssel oder gemeinsames Token.",
          "Ein älteres `ocx` steht früher im PATH: mit `ocx doctor` prüfen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Alle Punkte unten stammen aus dem README oder der Dokumentationsseite.**"
        ],
        "items": [
          "**Viele Anbieter.** Mehr als 40 eingebaute Anbieter und jeder OpenAI-kompatible Endpunkt, über Adapter für Anthropic Messages, Google Gemini, Azure, OpenAI Responses und Chat Completions.",
          "**Lokale Voreinstellungen.** Eingebaute Adressen für Ollama, vLLM, LM Studio, oMLX und Rapid-MLX; andere Server mit Chat Completions nutzen die Option „Custom“.",
          "**Combos.** Ein virtueller Modellname mit Failover oder gewichtetem Round-Robin über mehrere Anbieter.",
          "**Sub-Agenten.** Weitergeleitete Modelle lassen sich in Codex als Sub-Agenten festlegen.",
          "**Dashboard.** Zeigt Anbieter, Anmeldestatus, Modellauswahl und ein Live-Anfrageprotokoll.",
          "**Kontenpool (optional).** Die README beschreibt unter „Advanced usage“ einen ChatGPT-Kontenpool und sagt, sie befürworte nicht, zusätzliche Konten zu nutzen, um Anbieterlimits zu umgehen; für die Bedingungen jedes Anbieters bleiben Sie selbst verantwortlich."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerknutzung",
        "content": [
          "**Laut Telemetrie-Anleitung sendet opencodex einen anonymen Tagesbericht erst, nachdem Sie einen Hinweis gesehen und nicht abgelehnt haben.** Die Anleitung nennt Version, Betriebssystem, Installationskanal, Anfrage- und Fehlerzahlen, Token-Summen nach Anbieterart und Modellfamilie sowie aktive Minuten und sagt, Prompts, Antworten, API-Schlüssel, Kontodaten, Hostnamen und Dateipfade seien nie enthalten. Abschalten lässt sich das mit `ocx telemetry disable`, `OCX_TELEMETRY=0`, `DO_NOT_TRACK=1`, dem Schalter im Dashboard oder dem Kontrollkästchen im Windows-Installer, das laut README standardmäßig aktiviert ist.",
          "Anfragen gehen an die Anbieter, die Sie konfigurieren: Bei einem Cloud-Anbieter verlassen Ihre Prompts und Ihr Code den Rechner in Richtung dieses Anbieters, bei einem lokalen Server werden sie laut Hersteller nicht an einen Cloud-Anbieter gesendet. Standardmäßig bindet das Gateway an 127.0.0.1; laut README verlangt eine Bindung außerhalb von Loopback einen Client-API-Schlüssel oder ein gemeinsames Token."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Aussagen des Herstellers; eine eigene Datenschutzerklärung wurde nicht gefunden."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Entwickler, die Codex oder Claude Code nutzen** und Modelle anderer Anbieter ausprobieren möchten, ohne das Werkzeug zu wechseln, wie es die README beschreibt.",
          "**Nutzer von Ollama, LM Studio oder vLLM**, die diese Modelle über eine lokale Adresse in einem Coding-Werkzeug erreichen möchten.",
          "**Teams, die ein schnell wachsendes Open-Source-Projekt akzeptieren** und den Telemetrie-Hinweis sowie die Bedingungen jedes Anbieters lesen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Anbieterbedingungen.** Die Website warnt, dass manche Anbieter Konten hinter Proxys von Drittanbietern einschränken könnten.",
          "**Telemetrie.** Was gesendet wird und was nicht, stammt aus der Anleitung des Herstellers und wurde nicht im Netzwerkverkehr geprüft.",
          "**Windows-Signierung.** Der Start der Code-Signierung ist eine Aussage des Herstellers; ob ein bestimmtes Release signiert ist, wurde nicht geprüft.",
          "**Desktop-App.** Die Desktop-App ist als Beta gekennzeichnet."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[CC Switch](/de/power-local-llm/cc-switch-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Desktop-Manager, der Anbieter für KI-Coding-Werkzeuge umschaltet, mit optionalem lokalem Routing und Failover"
          },
          {
            "App": "[LiteLLM](/de/power-local-llm/litellm-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Hauptunterschied": "Allgemeines OpenAI-kompatibles Gateway für mehr als 100 Anbieter-APIs mit Routing und Kostenverfolgung"
          },
          {
            "App": "[LLM Router](/de/power-local-llm/llm-router-review)",
            "Plattformen": "Linux, selbst gehostet",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Hauptunterschied": "Selbst gehostetes Gateway, das Ollama, vLLM und Cloud-APIs hinter einem Endpunkt bündelt"
          }
        ],
        "note": "Vergleichen Sie vor der Wahl aktuellen Preis, Lizenz und Plattformen auf der Seite der jeweiligen App."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann opencodex ein Modell nutzen, das auf meinem eigenen Rechner läuft?",
            "a": "Ja, über einen lokalen OpenAI-kompatiblen Server. Die Anbieter-Anleitung nennt Voreinstellungen für Ollama, vLLM, LM Studio, oMLX und Rapid-MLX; opencodex selbst führt keine Modelle aus und lädt keine herunter."
          },
          {
            "q": "Funktioniert es mit Claude Code?",
            "a": "Laut README ja: `ocx claude` startet Claude Code über das Gateway, und weitergeleitete Modelle erscheinen in dessen Modellauswahl. Die Antworten kommen von dem Anbieter und Modell, das Sie wählen."
          },
          {
            "q": "Kann ich es von einem anderen Rechner aus erreichen?",
            "a": "Standardmäßig bindet es an 127.0.0.1. Laut README braucht eine Bindung außerhalb von Loopback einen Client-API-Schlüssel oder ein gemeinsames Token, und auch das Docker-Setup nutzt standardmäßig 127.0.0.1."
          },
          {
            "q": "Was ist die aktuelle Version von opencodex?",
            "a": "Das neueste Release auf GitHub ist [v2.100.40](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40), veröffentlicht am 30. Dezember 2026. Geprüft am 1. Januar 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "opencodex ist ein kostenloses Gateway unter MIT-Lizenz, das laut README Codex, Claude Code, Claude Desktop und Grok Build Modelle vieler Anbieter nutzen lässt, darunter lokale Server wie Ollama, und es wird sehr häufig aktualisiert. Dagegen führt es selbst kein Modell aus, es braucht einen von Ihnen konfigurierten Anbieter, die anonyme Nutzungsmeldung ist nach einem Hinweis aktiv, sofern Sie nicht ablehnen, der Windows-Installer ist noch nicht code-signiert, die Desktop-App ist Beta, und jede Aussage zu Qualität und Datenschutz stammt vom Projekt. Es eignet sich für Entwickler, die diese Werkzeuge bereits nutzen und einen lokalen Routing-Punkt möchten; wer eine App sucht, die selbst ein Modell ausführt, sollte stattdessen eine lokale Laufzeitumgebung ansehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[opencodex auf GitHub](https://github.com/lidge-jun/opencodex) — README, MIT-Lizenz, Plattformen und Sponsoren, geprüft am 25. Dezember 2026.",
          "[Release opencodex v2.100.40](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40) — Veröffentlichungsdatum und Installer-Dateien.",
          "[opencodex.me](https://opencodex.me/) — Produktseite und Dokumentation, geprüft am 25. Dezember 2026.",
          "[Installationsanleitung](https://opencodex.me/getting-started/installation/) und [Anbieter-Anleitung](https://opencodex.me/guides/providers/) — Anforderungen und lokale Voreinstellungen.",
          "[Telemetrie-Anleitung](https://opencodex.me/guides/telemetry/) — was gesendet wird, Standardwerte und Abschalten."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[CC-Switch-Rezension](/de/power-local-llm/cc-switch-review) — ein Desktop-Manager für Anbieter von KI-Coding-Werkzeugen.",
          "[LiteLLM-Rezension](/de/power-local-llm/litellm-review) — ein allgemeines Gateway für viele Anbieter-APIs.",
          "[LLM-Router-Rezension](/de/power-local-llm/llm-router-review) — ein selbst gehostetes Gateway für lokale und Cloud-Modelle.",
          "[Codex-CLI-Rezension](/de/power-local-llm/codex-cli-review) — der Coding-Agent, den opencodex weiterleitet.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "opencodex Review: otros modelos en Codex y Claude Code",
    "seoTitle": "opencodex Review: otros modelos en Codex y Claude Code",
    "intro": "opencodex es una pasarela con licencia MIT que se ejecuta en tu equipo y se sitúa entre herramientas de programación como Codex, Claude Code, Claude Desktop y Grok Build y el proveedor de modelos que elijas. Esta reseña recoge el README del proyecto, su sitio de documentación y la versión v2.100.40, según la revisión del 1 de enero de 2027.",
    "metaDescription": "opencodex Review: pasarela MIT gratuita que lleva muchos proveedores y servidores locales a Codex y Claude Code, con conmutación. Instalación y telemetría.",
    "twitterDescription": "opencodex Review: una pasarela local para Codex y Claude Code con muchos proveedores y conmutación.",
    "audience": "Desarrolladores que usan Codex o Claude Code y quieren saber qué necesita opencodex, qué envía al exterior, cómo se instala y qué afirmaciones dejan sin confirmar las fuentes.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de opencodex",
    "targetKeywords": [
      "reseña de opencodex",
      "opencodex ocx",
      "codex con otros modelos",
      "claude code pasarela local",
      "opencodex ollama",
      "opencodex telemetría",
      "opencodex vs cc switch"
    ],
    "leadAnswerBlock": "**opencodex permite que Codex y Claude Code usen modelos de muchos proveedores mediante una pasarela en tu equipo, con conmutación entre ellos gracias a los combos.** Es gratuito, con licencia MIT, y la última versión es la 2.100.40 (30 de diciembre de 2026). No ejecuta ningún modelo: necesitas una cuenta de proveedor, una clave de API o un servidor local.",
    "quickAnswerTop": {
      "es": {
        "question": "¿opencodex ejecuta modelos de IA en mi equipo?",
        "answer": "No: opencodex es una pasarela que lleva modelos de muchos proveedores a Codex y Claude Code, con conmutación mediante combos. opencodex es una pasarela en tu equipo que traduce las peticiones y las reenvía al proveedor que añadas. Un modelo solo se ejecuta en local si apuntas a un servidor local compatible con OpenAI; la guía de proveedores lista ajustes predefinidos para Ollama, vLLM, LM Studio, oMLX y Rapid-MLX.",
        "bullets": [
          "Conecta Codex, Claude Code, Claude Desktop y Grok Build, y otras herramientas mediante configuraciones gestionadas o una URL base propia, según el README.",
          "Se instala con un comando de npm (Node 18 o posterior) o con una app de escritorio que aún figura como beta.",
          "Gratuita y con licencia MIT; el uso de modelos lo factura el proveedor que elijas.",
          "Lista más de 40 proveedores integrados, además de cualquier endpoint compatible con OpenAI."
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
        "label": "Antes de instalar opencodex",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es opencodex?",
        "anchor": "what-is-opencodex"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Cómo empezar",
        "anchor": "getting-started"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Privacidad y uso de la red",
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
            "text": "opencodex es una pasarela gratuita en tu propio equipo que permite a herramientas de programación como Codex y Claude Code usar modelos de muchos proveedores."
          },
          {
            "type": "plain-terms",
            "text": "La instalas, añades un proveedor en un panel web y diriges tu herramienta hacia ella; la pasarela traduce cada petición al formato que espera ese proveedor."
          }
        ],
        "items": [
          "Mantenimiento: la versión 2.100.40 salió el 30 de diciembre de 2026 y el repositorio es del 18 de junio de 2026, así que es muy activo pero tiene unos seis meses; no se aplica advertencia de proyecto abandonado.",
          "Licencia: MIT, según el repositorio de GitHub.",
          "Flujo de datos: las peticiones van al proveedor que configures; con un servidor local, según el fabricante, no se envían a un proveedor en la nube.",
          "Instaladores: la app de escritorio es beta y el instalador de Windows aún no está firmado, según el README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, probado ni medido opencodex. Las afirmaciones sobre calidad, enrutamiento y privacidad de abajo son del propio proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar opencodex",
        "content": "**opencodex enruta peticiones, no ejecuta ningún modelo y puede informar de uso anónimo; revisa ambas cosas antes del primer arranque.**",
        "items": [
          "Lo que no muestra la instalación rápida: según la [guía de instalación](https://opencodex.me/es/getting-started/installation/), opencodex se sitúa delante de OpenAI Codex y necesita una cuenta de proveedor o una clave de API; un modelo local necesita un servidor local aparte, con ajustes para Ollama, vLLM, LM Studio, oMLX y Rapid-MLX en la [guía de proveedores](https://opencodex.me/es/guides/providers/).",
          "Datos que salen del equipo: según la [guía de telemetría](https://opencodex.me/es/guides/telemetry/), se envía un informe diario anónimo cuando has visto el aviso y no lo has rechazado; nunca incluye prompts, claves ni rutas de archivos, y puedes desactivarlo.",
          "Cuidado: el instalador de Windows aún no está firmado, y el sitio advierte de que algunos proveedores podrían restringir cuentas cuyo tráfico pasa por proxies de terceros, así que revisa las condiciones de cada proveedor.",
          "Alternativas: [CC Switch](/es/power-local-llm/cc-switch-review), [LiteLLM](/es/power-local-llm/litellm-review) o [LLM Router](/es/power-local-llm/llm-router-review).",
          "Lo que añade esta página: la separación entre local y nube, el flujo de datos y los límites de instalación en un solo lugar."
        ]
      },
      "overview": {
        "id": "what-is-opencodex",
        "title": "¿Qué es opencodex?",
        "content": [
          "**opencodex es una pasarela local con panel para herramientas de programación con IA.** Según el README, acepta las API Responses, Chat Completions y Anthropic Messages y traduce cada petición al formato que habla tu proveedor. El sitio la describe como un proyecto comunitario independiente, sin afiliación ni respaldo de OpenAI, Anthropic u otros proveedores.",
          "Escucha en localhost, por defecto en el puerto 10100, con un panel web para proveedores, modelos y cuentas. El código está en [lidge-jun/opencodex](https://github.com/lidge-jun/opencodex) y la documentación en [opencodex.me](https://opencodex.me/es/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**opencodex se instala con un comando de npm o como app de escritorio desde la versión de GitHub.**"
        ],
        "columns": [
          "Opción",
          "Descarga o enlace"
        ],
        "rows": [
          {
            "Opción": "Terminal (macOS, Linux, Windows)",
            "Descarga o enlace": "`npm install -g --allow-scripts=bun @bitkyc08/opencodex`, y después `ocx start`"
          },
          {
            "Opción": "Mac (macOS 13 o posterior)",
            "Descarga o enlace": "[OpenCodex-2.100.40-macos.dmg](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-macos.dmg), Apple Silicon e Intel, beta"
          },
          {
            "Opción": "Windows (x64)",
            "Descarga o enlace": "[OpenCodex-2.100.40-windows-x64.msi](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-windows-x64.msi), beta"
          },
          {
            "Opción": "Linux (x86_64)",
            "Descarga o enlace": "[OpenCodex-2.100.40-linux-x86_64.AppImage](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-x86_64.AppImage) o [OpenCodex-2.100.40-linux-amd64.deb](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-amd64.deb)"
          },
          {
            "Opción": "Precio",
            "Descarga o enlace": "Gratis (MIT); el uso lo factura el proveedor que añadas"
          },
          {
            "Opción": "Sitio web",
            "Descarga o enlace": "[opencodex.me](https://opencodex.me/es/)"
          },
          {
            "Opción": "Código fuente",
            "Descarga o enlace": "[github.com/lidge-jun/opencodex](https://github.com/lidge-jun/opencodex)"
          },
          {
            "Opción": "Política de privacidad",
            "Descarga o enlace": "No se encontró una página aparte; consulta la [guía de telemetría](https://opencodex.me/es/guides/telemetry/)"
          }
        ],
        "note": "Versión revisada: 2.100.40, publicada el 30 de diciembre de 2026 según la página de versiones de GitHub, la última actualización upstream en el momento de la revisión. El README indica que la firma de código para Windows se está desplegando, así que hasta que una versión esté firmada SmartScreen pregunta una vez: elige Más información y luego Ejecutar de todas formas."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Qué necesitas",
        "content": [
          "**opencodex en sí pide poco; el modelo al que enrutes decide el hardware.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Node.js",
            "Qué dicen las fuentes": "Node 18 o posterior para la instalación con npm; la app de escritorio no necesita Node ni Bun"
          },
          {
            "Elemento": "Sistemas",
            "Qué dicen las fuentes": "macOS 13 o posterior, Windows x64 y Linux; los archivos de escritorio para Linux son solo x86_64"
          },
          {
            "Elemento": "Proveedor",
            "Qué dicen las fuentes": "Una cuenta de proveedor, una clave de API o un servidor local compatible con OpenAI"
          },
          {
            "Elemento": "Herramienta cliente",
            "Qué dicen las fuentes": "La guía de instalación nombra OpenAI Codex; otras herramientas se conectan mediante configuraciones gestionadas o una URL base propia"
          },
          {
            "Elemento": "Hardware",
            "Qué dicen las fuentes": "No se indica ningún requisito para opencodex en sí; un modelo local necesita su propio hardware"
          }
        ],
        "note": "Ejecutar un modelo local requiere un servidor aparte como Ollama, LM Studio o vLLM; opencodex solo le reenvía las peticiones."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Cómo empezar",
        "content": [
          "**Los pasos siguen el README y la guía de instalación del proyecto.**"
        ],
        "numberedItems": [
          {
            "title": "Instala la pasarela",
            "whyItMatters": "Ejecuta el comando de npm de la tabla de descarga con Node 18 o posterior, o descarga la app de escritorio para tu sistema."
          },
          {
            "title": "Arráncala",
            "whyItMatters": "Ejecuta `ocx start`; el proxy y el panel se abren por defecto en localhost:10100."
          },
          {
            "title": "Añade un proveedor",
            "whyItMatters": "En el panel elige un proveedor integrado o Custom para cualquier endpoint compatible con OpenAI; para un modelo local escribe la dirección del servidor local, normalmente con la clave en blanco."
          },
          {
            "title": "Conecta tu herramienta",
            "whyItMatters": "Activa el interruptor de Codex en la página Route, o ejecuta `ocx claude` para Claude Code; otras herramientas usan la URL base `http://localhost:10100/v1`."
          },
          {
            "title": "Decide sobre la telemetría",
            "whyItMatters": "Lee el aviso del panel; `ocx telemetry disable` desactiva los informes."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "content": [
          "**Usos del README y la documentación.**"
        ],
        "items": [
          "Arrancar Claude Code a través de la pasarela con `ocx claude` y elegir un modelo enrutado.",
          "Crear un combo y pedir `combo/<id>`: prueba el siguiente destino tras un fallo recuperable.",
          "Fijar un modelo enrutado como subagente en Codex."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": [
          "**Del README y la documentación.**"
        ],
        "items": [
          "Volver a ejecutar `ocx init` para cambiar algo: conserva la configuración existente; usa `ocx config` o el panel.",
          "Escuchar fuera de 127.0.0.1 sin clave de API de cliente ni token compartido.",
          "Un `ocx` antiguo antes en el PATH: compruébalo con `ocx doctor`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Todo lo siguiente procede del README o del sitio de documentación.**"
        ],
        "items": [
          "**Muchos proveedores.** Más de 40 proveedores integrados y cualquier endpoint compatible con OpenAI, mediante adaptadores para Anthropic Messages, Google Gemini, Azure, OpenAI Responses y Chat Completions.",
          "**Ajustes locales.** Direcciones integradas para Ollama, vLLM, LM Studio, oMLX y Rapid-MLX; otros servidores que hablan Chat Completions usan la opción Custom.",
          "**Combos.** Un nombre de modelo virtual con conmutación por error o round-robin ponderado entre proveedores.",
          "**Subagentes.** Los modelos enrutados se pueden fijar como subagentes en Codex.",
          "**Panel.** Muestra proveedores, estado de inicio de sesión, selección de modelo y un registro de peticiones en vivo.",
          "**Grupo de cuentas (opcional).** El README describe un grupo de cuentas de ChatGPT en Advanced usage y dice que no respalda usar cuentas adicionales para saltarse los límites del proveedor; sigues siendo responsable de las condiciones de cada proveedor."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**Según la guía de telemetría, opencodex envía un informe de uso diario y anónimo solo después de que hayas visto un aviso y no lo hayas rechazado.** La guía enumera la versión, el sistema operativo, el canal de instalación, los recuentos de peticiones y errores, los totales de tokens por tipo de proveedor y familia de modelos, y los minutos activos, y dice que nunca se incluyen prompts, respuestas, claves de API, datos de cuenta, nombres de host ni rutas de archivos. Puedes desactivarlo con `ocx telemetry disable`, `OCX_TELEMETRY=0`, `DO_NOT_TRACK=1`, el interruptor del panel o la casilla del instalador de Windows, que según el README viene marcada por defecto.",
          "Las peticiones van a los proveedores que configures: con un proveedor en la nube tus prompts y tu código salen del equipo hacia ese proveedor; con un servidor local, según el fabricante, no se envían a un proveedor en la nube. Por defecto la pasarela se enlaza a 127.0.0.1, y el README dice que un enlace fuera de loopback exige una clave de API de cliente o un token compartido."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante y no se encontró una política de privacidad aparte."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que usan Codex o Claude Code** y quieren probar modelos de otros proveedores sin cambiar la herramienta, como describe el README.",
          "**Quien ejecuta Ollama, LM Studio o vLLM** y quiere que una herramienta de programación llegue a esos modelos por una sola dirección local.",
          "**Equipos que aceptan un proyecto de código abierto que cambia rápido** y leerán el aviso de telemetría y las condiciones de cada proveedor."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Condiciones de los proveedores.** El sitio advierte de que algunos proveedores podrían restringir cuentas tras proxies de terceros.",
          "**Telemetría.** Lo que se envía y lo que no procede de la guía del fabricante y no se comprobó en el tráfico de red.",
          "**Firma en Windows.** El despliegue de la firma de código es una declaración del fabricante; no se comprobó si una versión concreta está firmada.",
          "**App de escritorio.** La app de escritorio figura como beta."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[CC Switch](/es/power-local-llm/cc-switch-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Gestor de escritorio que cambia los proveedores de herramientas de programación con IA, con enrutamiento local opcional y conmutación por error"
          },
          {
            "App": "[LiteLLM](/es/power-local-llm/litellm-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Pasarela general compatible con OpenAI para más de 100 API de proveedores, con enrutamiento y seguimiento de costes"
          },
          {
            "App": "[LLM Router](/es/power-local-llm/llm-router-review)",
            "Plataformas": "Linux, autoalojado",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Pasarela autoalojada que reúne Ollama, vLLM y API en la nube tras un solo endpoint"
          }
        ],
        "note": "Compara el precio, la licencia y las plataformas actuales en la página de cada app antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puede opencodex usar un modelo que se ejecuta en mi propio equipo?",
            "a": "Sí, mediante un servidor local compatible con OpenAI. La guía de proveedores lista ajustes para Ollama, vLLM, LM Studio, oMLX y Rapid-MLX; opencodex en sí no ejecuta ni descarga modelos."
          },
          {
            "q": "¿Funciona con Claude Code?",
            "a": "Según el README, sí: `ocx claude` inicia Claude Code a través de la pasarela y los modelos enrutados aparecen en su selector de modelos. Las respuestas vienen del proveedor y el modelo que elijas."
          },
          {
            "q": "¿Puedo acceder desde otro equipo?",
            "a": "Por defecto se enlaza a 127.0.0.1. El README dice que un enlace fuera de loopback necesita una clave de API de cliente o un token compartido, y su configuración de Docker también usa 127.0.0.1 por defecto."
          },
          {
            "q": "¿Cuál es la última versión de opencodex?",
            "a": "La última versión en GitHub es [v2.100.40](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40), publicada el 30 de diciembre de 2026. Consultado el 1 de enero de 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "opencodex es una pasarela gratuita con licencia MIT que, según su README, permite a Codex, Claude Code, Claude Desktop y Grok Build usar modelos de muchos proveedores, incluidos servidores locales como Ollama, y se actualiza muy a menudo. En contra: no ejecuta ningún modelo por sí misma, necesita un proveedor que configures, el informe de uso anónimo está activo tras un aviso salvo que lo rechaces, el instalador de Windows aún no está firmado, la app de escritorio es beta y toda afirmación sobre calidad y privacidad procede del proyecto. Encaja con desarrolladores que ya usan estas herramientas y quieren un punto local de enrutamiento; quien busque una app que ejecute un modelo por sí sola debería mirar un entorno de ejecución local."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[opencodex en GitHub](https://github.com/lidge-jun/opencodex) — README, licencia MIT, plataformas y patrocinadores, consultado el 25 de diciembre de 2026.",
          "[Versión v2.100.40 de opencodex](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40) — fecha de publicación y archivos de instalación.",
          "[opencodex.me](https://opencodex.me/es/) — página del producto y documentación, consultada el 25 de diciembre de 2026.",
          "[Guía de instalación](https://opencodex.me/es/getting-started/installation/) y [guía de proveedores](https://opencodex.me/es/guides/providers/) — requisitos y ajustes locales.",
          "[Guía de telemetría](https://opencodex.me/es/guides/telemetry/) — qué se envía, valores por defecto y cómo desactivarlo."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de CC Switch](/es/power-local-llm/cc-switch-review) — un gestor de escritorio para los proveedores de herramientas de programación con IA.",
          "[Reseña de LiteLLM](/es/power-local-llm/litellm-review) — una pasarela general para muchas API de proveedores.",
          "[Reseña de LLM Router](/es/power-local-llm/llm-router-review) — una pasarela autoalojada para modelos locales y en la nube.",
          "[Reseña de Codex CLI](/es/power-local-llm/codex-cli-review) — el agente de programación que opencodex enruta.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "opencodex Review : Codex et Claude Code, autres modèles",
    "seoTitle": "opencodex Review : Codex et Claude Code, autres modèles",
    "intro": "opencodex est une passerelle sous licence MIT qui s’exécute sur votre ordinateur et se place entre des outils de programmation comme Codex, Claude Code, Claude Desktop et Grok Build et le fournisseur de modèles de votre choix. Cet avis reprend le README du projet, son site de documentation et la version v2.100.40, état du 1er janvier 2027.",
    "metaDescription": "opencodex Review : passerelle MIT gratuite qui apporte de nombreux fournisseurs et serveurs locaux à Codex et Claude Code, avec bascule et réglages.",
    "twitterDescription": "opencodex Review : une passerelle locale pour Codex et Claude Code, nombreux fournisseurs et bascule.",
    "audience": "Les développeurs qui utilisent Codex ou Claude Code et veulent savoir ce dont opencodex a besoin, ce qu’il envoie, comment il s’installe et quelles affirmations les sources laissent sans confirmation.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis opencodex",
    "targetKeywords": [
      "avis opencodex",
      "opencodex ocx",
      "codex avec d’autres modèles",
      "claude code passerelle locale",
      "opencodex ollama",
      "opencodex télémétrie",
      "opencodex vs cc switch"
    ],
    "leadAnswerBlock": "**opencodex permet à Codex et Claude Code d’utiliser les modèles de nombreux fournisseurs via une passerelle sur votre ordinateur, avec bascule automatique grâce aux combos.** Gratuit et sous licence MIT, il en est à la version 2.100.40 (30 décembre 2026). Il n’exécute aucun modèle : il faut un compte fournisseur, une clé d’API ou un serveur local.",
    "quickAnswerTop": {
      "fr": {
        "question": "opencodex exécute-t-il des modèles d’IA sur mon ordinateur ?",
        "answer": "Non : opencodex est une passerelle qui apporte les modèles de nombreux fournisseurs à Codex et Claude Code, avec bascule via les combos. opencodex est une passerelle sur votre machine qui traduit les requêtes et les transmet au fournisseur que vous ajoutez. Un modèle ne tourne en local que si vous la dirigez vers un serveur local compatible OpenAI ; le guide des fournisseurs liste des préréglages pour Ollama, vLLM, LM Studio, oMLX et Rapid-MLX.",
        "bullets": [
          "Relie Codex, Claude Code, Claude Desktop et Grok Build, ainsi que d’autres outils via des configurations gérées ou une URL de base personnalisée, selon le README.",
          "S’installe avec une commande npm (Node 18 ou plus récent) ou avec une application de bureau encore signalée comme bêta.",
          "Gratuit et sous licence MIT ; l’usage des modèles est facturé par le fournisseur choisi.",
          "Compte plus de 40 fournisseurs intégrés, plus tout point de terminaison compatible OpenAI."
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
        "label": "Avant d’installer opencodex",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que opencodex ?",
        "anchor": "what-is-opencodex"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Premiers pas",
        "anchor": "getting-started"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Confidentialité et usage du réseau",
        "anchor": "privacy"
      },
      {
        "label": "À qui il s’adresse",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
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
        "label": "Lectures associées",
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
            "text": "opencodex est une passerelle gratuite sur votre propre ordinateur qui permet à des outils de programmation comme Codex et Claude Code d’utiliser les modèles de nombreux fournisseurs."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez, ajoutez un fournisseur dans un tableau de bord web et dirigez votre outil vers elle ; la passerelle traduit chaque requête dans le format attendu par ce fournisseur."
          }
        ],
        "items": [
          "Maintenance : la version 2.100.40 est sortie le 30 décembre 2026 et le dépôt date du 18 juin 2026 ; le projet est donc très actif mais vieux d’environ six mois. Aucun avertissement de projet abandonné ne s’applique.",
          "Licence : MIT, d’après le dépôt GitHub.",
          "Flux de données : les requêtes vont au fournisseur que vous configurez ; avec un serveur local, selon l’éditeur, elles ne sont pas envoyées à un fournisseur cloud.",
          "Installateurs : l’application de bureau est en bêta et l’installateur Windows n’est pas encore signé, selon le README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni testé, ni mesuré opencodex. Les affirmations ci-dessous sur la qualité, le routage et la confidentialité viennent du projet lui-même."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer opencodex",
        "content": "**opencodex route des requêtes, n’exécute aucun modèle et peut signaler un usage anonyme ; lisez les deux points avant le premier lancement.**",
        "items": [
          "Ce que l’installation rapide ne montre pas : d’après le [guide d’installation](https://opencodex.me/fr/getting-started/installation/), opencodex se place devant OpenAI Codex et exige un compte fournisseur ou une clé d’API ; un modèle local exige un serveur local distinct, avec des préréglages pour Ollama, vLLM, LM Studio, oMLX et Rapid-MLX dans le [guide des fournisseurs](https://opencodex.me/fr/guides/providers/).",
          "Données qui quittent la machine : d’après le [guide de télémétrie](https://opencodex.me/fr/guides/telemetry/), un rapport quotidien anonyme est envoyé dès que vous avez vu l’avis sans le refuser ; il n’inclut jamais de prompts, de clés ni de chemins de fichiers, et vous pouvez le désactiver.",
          "Prudence : l’installateur Windows n’est pas encore signé, et le site avertit que certains fournisseurs pourraient restreindre les comptes dont le trafic passe par des proxys tiers ; vérifiez les conditions de chaque fournisseur.",
          "Alternatives : [CC Switch](/fr/power-local-llm/cc-switch-review), [LiteLLM](/fr/power-local-llm/litellm-review) ou [LLM Router](/fr/power-local-llm/llm-router-review).",
          "Ce que cette page apporte : la séparation entre local et cloud, le flux de données et les limites d’installation au même endroit."
        ]
      },
      "overview": {
        "id": "what-is-opencodex",
        "title": "Qu’est-ce que opencodex ?",
        "content": [
          "**opencodex est une passerelle locale avec tableau de bord pour les outils de programmation IA.** D’après le README, elle accepte les API Responses, Chat Completions et Anthropic Messages et traduit chaque requête dans le format de votre fournisseur. Le site la présente comme un projet communautaire indépendant, sans lien avec OpenAI, Anthropic ou d’autres fournisseurs et sans leur soutien.",
          "Elle écoute sur localhost, par défaut sur le port 10100, avec un tableau de bord web pour les fournisseurs, les modèles et les comptes. Le code se trouve sur [lidge-jun/opencodex](https://github.com/lidge-jun/opencodex) et la documentation sur [opencodex.me](https://opencodex.me/fr/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**opencodex s’installe avec une commande npm ou comme application de bureau depuis la version GitHub.**"
        ],
        "columns": [
          "Option",
          "Téléchargement ou lien"
        ],
        "rows": [
          {
            "Option": "Terminal (macOS, Linux, Windows)",
            "Téléchargement ou lien": "`npm install -g --allow-scripts=bun @bitkyc08/opencodex`, puis `ocx start`"
          },
          {
            "Option": "Mac (macOS 13 ou plus récent)",
            "Téléchargement ou lien": "[OpenCodex-2.100.40-macos.dmg](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-macos.dmg), Apple Silicon et Intel, bêta"
          },
          {
            "Option": "Windows (x64)",
            "Téléchargement ou lien": "[OpenCodex-2.100.40-windows-x64.msi](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-windows-x64.msi), bêta"
          },
          {
            "Option": "Linux (x86_64)",
            "Téléchargement ou lien": "[OpenCodex-2.100.40-linux-x86_64.AppImage](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-x86_64.AppImage) ou [OpenCodex-2.100.40-linux-amd64.deb](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-amd64.deb)"
          },
          {
            "Option": "Prix",
            "Téléchargement ou lien": "Gratuit (MIT) ; l’usage est facturé par le fournisseur que vous ajoutez"
          },
          {
            "Option": "Site web",
            "Téléchargement ou lien": "[opencodex.me](https://opencodex.me/fr/)"
          },
          {
            "Option": "Code source",
            "Téléchargement ou lien": "[github.com/lidge-jun/opencodex](https://github.com/lidge-jun/opencodex)"
          },
          {
            "Option": "Politique de confidentialité",
            "Téléchargement ou lien": "Aucune page distincte trouvée ; voir le [guide de télémétrie](https://opencodex.me/fr/guides/telemetry/)"
          }
        ],
        "note": "Version examinée : 2.100.40, publiée le 30 décembre 2026 selon la page de versions GitHub, dernière mise à jour amont au moment de la vérification. Le README indique que la signature de code pour Windows est en cours de déploiement ; tant qu’une version n’est pas signée, SmartScreen demande une fois confirmation : choisissez Informations complémentaires, puis Exécuter quand même."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Ce qu’il vous faut",
        "content": [
          "**opencodex lui-même demande peu ; le modèle vers lequel vous routez décide du matériel.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Node.js",
            "Ce que disent les sources": "Node 18 ou plus récent pour l’installation npm ; l’application de bureau n’a besoin ni de Node ni de Bun"
          },
          {
            "Élément": "Systèmes",
            "Ce que disent les sources": "macOS 13 ou plus récent, Windows x64 et Linux ; fichiers de bureau pour Linux en x86_64 uniquement"
          },
          {
            "Élément": "Fournisseur",
            "Ce que disent les sources": "Un compte fournisseur, une clé d’API ou un serveur local compatible OpenAI"
          },
          {
            "Élément": "Outil client",
            "Ce que disent les sources": "Le guide d’installation cite OpenAI Codex ; les autres outils se connectent via des configurations gérées ou une URL de base personnalisée"
          },
          {
            "Élément": "Matériel",
            "Ce que disent les sources": "Aucune exigence n’est indiquée pour opencodex lui-même ; un modèle local a ses propres besoins matériels"
          }
        ],
        "note": "Exécuter un modèle local exige un serveur distinct comme Ollama, LM Studio ou vLLM ; opencodex ne fait que lui transmettre les requêtes."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Premiers pas",
        "content": [
          "**Les étapes suivent le README et le guide d’installation du projet.**"
        ],
        "numberedItems": [
          {
            "title": "Installer la passerelle",
            "whyItMatters": "Lancez la commande npm du tableau de téléchargement avec Node 18 ou plus récent, ou téléchargez l’application de bureau pour votre système."
          },
          {
            "title": "La démarrer",
            "whyItMatters": "Lancez `ocx start` ; le proxy et le tableau de bord s’ouvrent par défaut sur localhost:10100."
          },
          {
            "title": "Ajouter un fournisseur",
            "whyItMatters": "Dans le tableau de bord, choisissez un fournisseur intégré ou Custom pour tout point de terminaison compatible OpenAI ; pour un modèle local, saisissez l’adresse du serveur local, en général avec une clé vide."
          },
          {
            "title": "Connecter votre outil",
            "whyItMatters": "Activez le commutateur Codex sur la page Route, ou lancez `ocx claude` pour Claude Code ; les autres outils utilisent l’URL de base `http://localhost:10100/v1`."
          },
          {
            "title": "Décider pour la télémétrie",
            "whyItMatters": "Lisez l’avis dans le tableau de bord ; `ocx telemetry disable` coupe les rapports."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "content": [
          "**Usages tirés du README et de la documentation.**"
        ],
        "items": [
          "Lancer Claude Code via la passerelle avec `ocx claude` et choisir un modèle routé.",
          "Créer une combo et appeler `combo/<id>` : la cible suivante est essayée après un échec récupérable.",
          "Fixer un modèle routé comme sous-agent dans Codex."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": [
          "**D’après le README et la documentation.**"
        ],
        "items": [
          "Relancer `ocx init` pour modifier un réglage : la configuration existante est conservée ; utilisez `ocx config` ou le tableau de bord.",
          "Écouter au-delà de 127.0.0.1 sans clé d’API client ni jeton partagé.",
          "Un ancien `ocx` placé avant dans le PATH : vérifiez avec `ocx doctor`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Tout ce qui suit vient du README ou du site de documentation.**"
        ],
        "items": [
          "**Nombreux fournisseurs.** Plus de 40 fournisseurs intégrés et tout point de terminaison compatible OpenAI, via des adaptateurs pour Anthropic Messages, Google Gemini, Azure, OpenAI Responses et Chat Completions.",
          "**Préréglages locaux.** Adresses intégrées pour Ollama, vLLM, LM Studio, oMLX et Rapid-MLX ; les autres serveurs qui parlent Chat Completions utilisent l’option Custom.",
          "**Combos.** Un nom de modèle virtuel avec basculement ou répartition pondérée entre fournisseurs.",
          "**Sous-agents.** Les modèles routés peuvent être épinglés comme sous-agents dans Codex.",
          "**Tableau de bord.** Affiche les fournisseurs, l’état de connexion, le choix du modèle et un journal des requêtes en direct.",
          "**Pool de comptes (facultatif).** Le README décrit un pool de comptes ChatGPT sous Advanced usage et dit ne pas approuver l’usage de comptes supplémentaires pour contourner les limites des fournisseurs ; vous restez responsable des conditions de chaque fournisseur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et usage du réseau",
        "content": [
          "**D’après le guide de télémétrie, opencodex n’envoie un rapport d’usage quotidien anonyme qu’après que vous avez vu un avis sans le refuser.** Le guide cite la version, le système d’exploitation, le canal d’installation, les nombres de requêtes et d’erreurs, les totaux de jetons par type de fournisseur et famille de modèles, et les minutes d’activité, et précise que prompts, réponses, clés d’API, données de compte, noms d’hôte et chemins de fichiers n’y figurent jamais. On le désactive avec `ocx telemetry disable`, `OCX_TELEMETRY=0`, `DO_NOT_TRACK=1`, l’interrupteur du tableau de bord ou la case de l’installateur Windows, cochée par défaut d’après le README.",
          "Les requêtes vont aux fournisseurs que vous configurez : avec un fournisseur cloud, vos prompts et votre code quittent l’ordinateur pour ce fournisseur ; avec un serveur local, l’éditeur indique qu’ils ne sont pas envoyés à un fournisseur cloud. Par défaut, la passerelle se lie à 127.0.0.1, et le README indique qu’une liaison hors loopback exige une clé d’API client ou un jeton partagé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations du fabricant, et aucune politique de confidentialité distincte n’a été trouvée."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les développeurs qui utilisent Codex ou Claude Code** et veulent essayer les modèles d’autres fournisseurs sans changer d’outil, comme le décrit le README.",
          "**Les utilisateurs d’Ollama, de LM Studio ou de vLLM** qui veulent qu’un outil de programmation atteigne ces modèles par une seule adresse locale.",
          "**Les équipes qui acceptent un projet open source en évolution rapide** et liront l’avis de télémétrie ainsi que les conditions de chaque fournisseur."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Conditions des fournisseurs.** Le site avertit que certains fournisseurs pourraient restreindre des comptes derrière des proxys tiers.",
          "**Télémétrie.** Ce qui est envoyé ou non vient du guide du fabricant et n’a pas été vérifié dans le trafic réseau.",
          "**Signature Windows.** Le déploiement de la signature de code est une déclaration du fabricant ; nous n’avons pas vérifié si une version donnée est signée.",
          "**Application de bureau.** L’application de bureau est signalée comme bêta."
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
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[CC Switch](/fr/power-local-llm/cc-switch-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Gestionnaire de bureau qui change les fournisseurs des outils de programmation IA, avec routage local facultatif et basculement"
          },
          {
            "Application": "[LiteLLM](/fr/power-local-llm/litellm-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence clé": "Passerelle générale compatible OpenAI pour plus de 100 API de fournisseurs, avec routage et suivi des coûts"
          },
          {
            "Application": "[LLM Router](/fr/power-local-llm/llm-router-review)",
            "Plateformes": "Linux, auto-hébergé",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Passerelle auto-hébergée qui place Ollama, vLLM et les API cloud derrière un seul point de terminaison"
          }
        ],
        "note": "Comparez le prix, la licence et les plateformes actuels sur la page de chaque application avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "opencodex peut-il utiliser un modèle qui tourne sur mon propre ordinateur ?",
            "a": "Oui, via un serveur local compatible OpenAI. Le guide des fournisseurs liste des préréglages pour Ollama, vLLM, LM Studio, oMLX et Rapid-MLX ; opencodex lui-même n’exécute ni ne télécharge de modèles."
          },
          {
            "q": "Fonctionne-t-il avec Claude Code ?",
            "a": "D’après le README, oui : `ocx claude` lance Claude Code via la passerelle et les modèles routés apparaissent dans son sélecteur de modèles. Les réponses viennent du fournisseur et du modèle que vous choisissez."
          },
          {
            "q": "Puis-je y accéder depuis un autre ordinateur ?",
            "a": "Par défaut, il se lie à 127.0.0.1. Le README indique qu’une liaison hors loopback exige une clé d’API client ou un jeton partagé, et sa configuration Docker utilise aussi 127.0.0.1 par défaut."
          },
          {
            "q": "Quelle est la dernière version d’opencodex ?",
            "a": "La dernière version sur GitHub est [v2.100.40](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40), publiée le 30 décembre 2026. Vérifié le 1er janvier 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "opencodex est une passerelle gratuite sous licence MIT qui, d’après son README, permet à Codex, Claude Code, Claude Desktop et Grok Build d’utiliser les modèles de nombreux fournisseurs, y compris des serveurs locaux comme Ollama, et elle est mise à jour très souvent. En revanche, elle n’exécute aucun modèle elle-même, il lui faut un fournisseur que vous configurez, le rapport d’usage anonyme est actif après un avis sauf refus, l’installateur Windows n’est pas encore signé, l’application de bureau est en bêta et toute affirmation sur la qualité et la confidentialité vient du projet. Elle convient aux développeurs qui utilisent déjà ces outils et veulent un point de routage local ; qui cherche une application exécutant elle-même un modèle devrait plutôt regarder un environnement d’exécution local."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[opencodex sur GitHub](https://github.com/lidge-jun/opencodex) — README, licence MIT, plateformes et sponsors, consulté le 25 décembre 2026.",
          "[Version v2.100.40 d’opencodex](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40) — date de publication et fichiers d’installation.",
          "[opencodex.me](https://opencodex.me/fr/) — page produit et documentation, consultées le 25 décembre 2026.",
          "[Guide d’installation](https://opencodex.me/fr/getting-started/installation/) et [guide des fournisseurs](https://opencodex.me/fr/guides/providers/) — exigences et préréglages locaux.",
          "[Guide de télémétrie](https://opencodex.me/fr/guides/telemetry/) — ce qui est envoyé, valeurs par défaut et désactivation."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur CC Switch](/fr/power-local-llm/cc-switch-review) — un gestionnaire de bureau pour les fournisseurs des outils de programmation IA.",
          "[Avis sur LiteLLM](/fr/power-local-llm/litellm-review) — une passerelle générale pour de nombreuses API de fournisseurs.",
          "[Avis sur LLM Router](/fr/power-local-llm/llm-router-review) — une passerelle auto-hébergée pour modèles locaux et cloud.",
          "[Avis sur Codex CLI](/fr/power-local-llm/codex-cli-review) — l’agent de programmation que route opencodex.",
          "[Répertoire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "opencodexレビュー：Codexで他社モデルを使う",
    "seoTitle": "opencodexレビュー：Codexで他社モデルを使う",
    "intro": "opencodexはMITライセンスのゲートウェイです。お使いのコンピューター上で動き、Codex、Claude Code、Claude Desktop、Grok Buildなどのコーディングツールと、選んだモデルプロバイダーの間に入ります。このレビューは、2027年1月1日時点のプロジェクトのREADME、ドキュメントサイト、v2.100.40リリースを反映しています。",
    "metaDescription": "opencodexレビュー：多数のプロバイダーやローカルサーバーをCodexとClaude Codeにつなぐ無料のMITゲートウェイ。切り替え、設定手順、テレメトリー。",
    "twitterDescription": "opencodexレビュー：CodexとClaude Code向けのローカルゲートウェイ。多数のプロバイダーと自動切り替えに対応。",
    "audience": "CodexやClaude Codeを使っていて、opencodexに何が必要か、何を外部へ送るか、どう導入するか、情報源が確認できていない点は何かを知りたい開発者の方向けです。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencodex レビュー",
    "targetKeywords": [
      "opencodex レビュー",
      "opencodex ocx",
      "codex 他のモデル",
      "claude code ローカルゲートウェイ",
      "opencodex ollama",
      "opencodex テレメトリ",
      "opencodex cc switch 比較"
    ],
    "leadAnswerBlock": "**opencodexは、手元のゲートウェイを通じてCodexやClaude Codeから多くのプロバイダーのモデルを使えるようにし、コンボで別モデルへの切り替えもできます。**MITライセンスの無料ソフトで、最新版は2.100.40（2026年12月30日）です。モデル自体は動かさないため、プロバイダーのアカウント、APIキー、またはローカルのモデルサーバーが必要です。",
    "quickAnswerTop": {
      "ja": {
        "question": "opencodexはAIモデルを自分のコンピューターで動かしますか？",
        "answer": "いいえ。opencodexは多くのプロバイダーのモデルをCodexとClaude Codeで使えるようにするゲートウェイで、コンボによる切り替えもできます。opencodexは手元のマシン上のゲートウェイで、リクエストを変換して追加したプロバイダーへ転送します。モデルがローカルで動くのは、ローカルのOpenAI互換サーバーを指定した場合だけです。プロバイダーガイドには、Ollama、vLLM、LM Studio、oMLX、Rapid-MLXのプリセットが載っています。",
        "bullets": [
          "READMEによると、Codex、Claude Code、Claude Desktop、Grok Buildに接続でき、他のツールも管理設定またはカスタムのベースURLで接続できます。",
          "導入はnpmコマンド1行（Node 18以降）か、まだベータ表記のデスクトップアプリです。",
          "無料でMITライセンスです。モデルの利用料は選んだプロバイダーが請求します。",
          "40以上の組み込みプロバイダーと、OpenAI互換のあらゆるエンドポイントに対応と記載されています。"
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
        "label": "opencodexをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "opencodexとは",
        "anchor": "what-is-opencodex"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "始め方",
        "anchor": "getting-started"
      },
      {
        "label": "使用例",
        "anchor": "usage"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "プライバシーとネットワーク利用",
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
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
            "text": "opencodexは自分のコンピューター上で動く無料のゲートウェイで、CodexやClaude Codeなどのコーディングツールが多くのプロバイダーのモデルを使えるようにします。"
          },
          {
            "type": "plain-terms",
            "text": "インストールし、Webダッシュボードでプロバイダーを追加して、コーディングツールの接続先をゲートウェイにします。ゲートウェイが各リクエストをそのプロバイダーの形式に変換します。"
          }
        ],
        "items": [
          "保守状況：バージョン2.100.40は2026年12月30日に公開され、リポジトリは2026年6月18日に作成されました。更新は非常に活発ですが、約6か月の新しいプロジェクトです。放置プロジェクトの警告は該当しません。",
          "ライセンス：GitHubリポジトリによるとMITです。",
          "データの流れ：リクエストは設定したプロバイダーへ送られます。ローカルサーバーを使う場合、開発元によればクラウドのプロバイダーへは送られません。",
          "インストーラー：READMEによると、デスクトップアプリはベータで、Windows版インストーラーはまだコード署名されていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはopencodexをインストールも、テストも、ベンチマークもしていません。以下の品質、ルーティング、プライバシーに関する記述はプロジェクト自身のものです。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "opencodexをインストールする前に",
        "content": "**opencodexはリクエストを中継するだけでモデルは動かさず、匿名の利用状況を送ることがあります。初回起動の前に両方を確認してください。**",
        "items": [
          "かんたん導入では分からないこと：[インストールガイド](https://opencodex.me/ja/getting-started/installation/)によると、opencodexはOpenAI Codexの手前に入り、プロバイダーのアカウントかAPIキーが必要です。ローカルモデルには別のローカルサーバーが必要で、Ollama、vLLM、LM Studio、oMLX、Rapid-MLXのプリセットが[プロバイダーガイド](https://opencodex.me/ja/guides/providers/)にあります。",
          "マシンの外へ出るデータ：[テレメトリのガイド](https://opencodex.me/ja/guides/telemetry/)によると、通知を見て拒否しなければ、匿名の日次利用レポートが1通送られます。プロンプト、キー、ファイルパスは含まれず、オフにできます。",
          "注意点：Windows版インストーラーはまだコード署名されていません。また、サードパーティのプロキシ経由のアカウントを制限するプロバイダーがあるとサイトが警告しているため、各プロバイダーの規約を確認してください。",
          "代替候補：[CC Switch](/ja/power-local-llm/cc-switch-review)、[LiteLLM](/ja/power-local-llm/litellm-review)、[LLM Router](/ja/power-local-llm/llm-router-review)。",
          "このページで分かること：ローカルとクラウドの区別、データの流れ、導入時の制限をまとめています。"
        ]
      },
      "overview": {
        "id": "what-is-opencodex",
        "title": "opencodexとは",
        "content": [
          "**opencodexは、AIコーディングツール向けのローカルゲートウェイとダッシュボードです。** READMEによると、Responses、Chat Completions、Anthropic MessagesのAPIを受け付け、各リクエストをプロバイダーの形式に変換します。サイトでは、OpenAIやAnthropicなどとは無関係で、承認も受けていない独立したコミュニティプロジェクトだと説明されています。",
          "localhostで待ち受け、既定のポートは10100です。プロバイダー、モデル、アカウントを管理するWebダッシュボードがあります。コードは[lidge-jun/opencodex](https://github.com/lidge-jun/opencodex)、ドキュメントは[opencodex.me](https://opencodex.me/ja/)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**opencodexはnpmコマンド1行、またはGitHubリリースのデスクトップアプリで導入できます。**"
        ],
        "columns": [
          "入手先",
          "ダウンロードまたはリンク"
        ],
        "rows": [
          {
            "入手先": "ターミナル（macOS、Linux、Windows）",
            "ダウンロードまたはリンク": "`npm install -g --allow-scripts=bun @bitkyc08/opencodex`、続けて`ocx start`"
          },
          {
            "入手先": "Mac（macOS 13以降）",
            "ダウンロードまたはリンク": "[OpenCodex-2.100.40-macos.dmg](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-macos.dmg)、Apple SiliconとIntel、ベータ"
          },
          {
            "入手先": "Windows（x64）",
            "ダウンロードまたはリンク": "[OpenCodex-2.100.40-windows-x64.msi](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-windows-x64.msi)、ベータ"
          },
          {
            "入手先": "Linux（x86_64）",
            "ダウンロードまたはリンク": "[OpenCodex-2.100.40-linux-x86_64.AppImage](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-x86_64.AppImage) または [OpenCodex-2.100.40-linux-amd64.deb](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-amd64.deb)"
          },
          {
            "入手先": "価格",
            "ダウンロードまたはリンク": "無料（MIT）。利用料は追加したプロバイダーが請求します"
          },
          {
            "入手先": "公式サイト",
            "ダウンロードまたはリンク": "[opencodex.me](https://opencodex.me/ja/)"
          },
          {
            "入手先": "ソースコード",
            "ダウンロードまたはリンク": "[github.com/lidge-jun/opencodex](https://github.com/lidge-jun/opencodex)"
          },
          {
            "入手先": "プライバシーポリシー",
            "ダウンロードまたはリンク": "独立したページは見つかりませんでした。[テレメトリのガイド](https://opencodex.me/ja/guides/telemetry/)を参照してください"
          }
        ],
        "note": "確認したバージョン：2.100.40。GitHubのリリースページによると2026年12月30日に公開され、確認時点で最新のアップストリーム更新でした。READMEによるとWindowsのコード署名は順次導入中で、署名されていないリリースではSmartScreenが一度確認を出します。「詳細情報」から「実行」を選んでください。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要な環境",
        "content": [
          "**opencodex自体の要件は少なく、ハードウェアは中継先のモデルで決まります。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Node.js",
            "情報源の記載": "npmでの導入にはNode 18以降。デスクトップアプリにはNodeもBunも不要です"
          },
          {
            "項目": "対応システム",
            "情報源の記載": "macOS 13以降、Windows x64、Linux。Linux用のデスクトップ版はx86_64のみです"
          },
          {
            "項目": "プロバイダー",
            "情報源の記載": "プロバイダーのアカウント、APIキー、またはOpenAI互換のローカルサーバー"
          },
          {
            "項目": "クライアントツール",
            "情報源の記載": "インストールガイドにはOpenAI Codexが挙げられています。他のツールは管理設定かカスタムのベースURLで接続します"
          },
          {
            "項目": "ハードウェア",
            "情報源の記載": "opencodex自体の要件は記載がありません。ローカルモデルには、そのモデル用のハードウェアが必要です"
          }
        ],
        "note": "ローカルモデルを動かすには、Ollama、LM Studio、vLLMなどの別サーバーが必要です。opencodexはそこへリクエストを転送するだけです。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "始め方",
        "content": [
          "**手順はプロジェクトのREADMEとインストールガイドに沿っています。**"
        ],
        "numberedItems": [
          {
            "title": "ゲートウェイを導入する",
            "whyItMatters": "Node 18以降で入手方法の表のnpmコマンドを実行するか、お使いのシステム用のデスクトップアプリをダウンロードします。"
          },
          {
            "title": "起動する",
            "whyItMatters": "`ocx start`を実行します。プロキシとダッシュボードは既定でlocalhost:10100で開きます。"
          },
          {
            "title": "プロバイダーを追加する",
            "whyItMatters": "ダッシュボードで組み込みプロバイダーを選ぶか、OpenAI互換のエンドポイントならCustomを選びます。ローカルモデルの場合はローカルサーバーのアドレスを入力します。キーは通常空欄です。"
          },
          {
            "title": "ツールを接続する",
            "whyItMatters": "Routeページ上のCodexスイッチをオンにするか、Claude Codeなら`ocx claude`を実行します。他のツールはベースURL `http://localhost:10100/v1`を使います。"
          },
          {
            "title": "テレメトリを決める",
            "whyItMatters": "ダッシュボードの通知を読んでください。`ocx telemetry disable`で送信をオフにできます。"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "content": [
          "**READMEとドキュメントにある使い方です。**"
        ],
        "items": [
          "`ocx claude`でゲートウェイ経由のClaude Codeを起動し、中継モデルを選ぶ。",
          "コンボを作って`combo/<id>`を指定すると、再試行可能な失敗の後に次のモデルを試します。",
          "中継モデルをCodexのサブエージェントに固定する。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "content": [
          "**READMEとドキュメントより。**"
        ],
        "items": [
          "設定変更のために`ocx init`を再実行する：既存の設定は保持されます。`ocx config`かダッシュボードを使います。",
          "クライアントAPIキーや共有トークンなしで127.0.0.1以外にバインドする。",
          "PATH上で古い`ocx`が先にある：`ocx doctor`で確認します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべてREADMEまたはドキュメントサイトに基づく内容です。**"
        ],
        "items": [
          "**多数のプロバイダー。** 40以上の組み込みプロバイダーとOpenAI互換のあらゆるエンドポイントに対応します。Anthropic Messages、Google Gemini、Azure、OpenAI Responses、Chat Completionsのアダプターを使います。",
          "**ローカル用プリセット。** Ollama、vLLM、LM Studio、oMLX、Rapid-MLX用のアドレスが組み込まれています。Chat Completionsに対応する他のサーバーはCustomを使います。",
          "**Combo。** 1つの仮想モデル名で、複数プロバイダー間のフェイルオーバーや重み付きラウンドロビンができます。",
          "**サブエージェント。** 中継したモデルをCodexのサブエージェントとして固定できます。",
          "**ダッシュボード。** プロバイダー、ログイン状態、モデル選択、リアルタイムのリクエストログを表示します。",
          "**アカウントプール（任意）。** READMEのAdvanced usageにChatGPTアカウントのプールが説明されており、プロバイダーの制限を回避するための追加アカウント利用は推奨しないとあります。各プロバイダーの規約を守る責任は利用者にあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとネットワーク利用",
        "content": [
          "**テレメトリのガイドによると、opencodexが匿名の日次利用レポートを送るのは、通知を見て拒否しなかった場合だけです。** ガイドには、バージョン、OS、インストール経路、リクエスト数とエラー数、プロバイダー種別・モデルファミリー別のトークン合計、稼働時間（分）が挙げられており、プロンプト、応答、APIキー、アカウント情報、ホスト名、ファイルパスは含まれないとあります。オフにするには、`ocx telemetry disable`、`OCX_TELEMETRY=0`、`DO_NOT_TRACK=1`、ダッシュボードのスイッチ、またはWindowsインストーラーのチェックボックス（READMEでは既定でオン）を使います。",
          "リクエストは設定したプロバイダーへ送られます。クラウドのプロバイダーではプロンプトとコードがそのプロバイダーへ送信されます。ローカルサーバーでは、開発元によればクラウドのプロバイダーへは送信されません。ゲートウェイは既定で127.0.0.1にバインドされ、READMEによるとループバック以外へのバインドにはクライアントAPIキーか共有トークンが必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の説明で、独立したプライバシーポリシーのページは見つかりませんでした。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**CodexやClaude Codeを使う開発者。** READMEにあるように、ツールを変えずに他のプロバイダーのモデルを試したい方向けです。",
          "**Ollama、LM Studio、vLLMを使う方。** コーディングツールから1つのローカルアドレスでそれらのモデルに届かせたい場合です。",
          "**更新の速いオープンソースを許容できるチーム。** テレメトリの通知と各プロバイダーの規約を確認できる方向けです。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**プロバイダーの規約。** サードパーティのプロキシ経由のアカウントを制限するプロバイダーがあるとサイトは警告しています。",
          "**テレメトリ。** 送る内容と送らない内容は開発元のガイドによるもので、ネットワーク通信では確認していません。",
          "**Windowsの署名。** コード署名の導入は開発元の説明です。個々のリリースが署名済みかどうかは確認していません。",
          "**デスクトップアプリ。** デスクトップアプリはベータと表記されています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[CC Switch](/ja/power-local-llm/cc-switch-review)",
            "対応プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "AIコーディングツールのプロバイダーを切り替えるデスクトップ管理ツール。ローカルルーティングとフェイルオーバーは任意"
          },
          {
            "アプリ": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "フリーミアム／MIT",
            "主な違い": "100以上のプロバイダーAPIに対応する汎用のOpenAI互換ゲートウェイ。ルーティングとコスト追跡付き"
          },
          {
            "アプリ": "[LLM Router](/ja/power-local-llm/llm-router-review)",
            "対応プラットフォーム": "Linux、セルフホスト",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "Ollama、vLLM、クラウドAPIを1つのエンドポイントにまとめるセルフホスト型ゲートウェイ"
          }
        ],
        "note": "選ぶ前に、各アプリのページで現在の価格・ライセンス・対応プラットフォームを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "opencodexは自分のコンピューターで動くモデルを使えますか？",
            "a": "はい。ローカルのOpenAI互換サーバー経由で使えます。プロバイダーガイドにはOllama、vLLM、LM Studio、oMLX、Rapid-MLXのプリセットがあります。opencodex自体はモデルを実行もダウンロードもしません。"
          },
          {
            "q": "Claude Codeで使えますか？",
            "a": "READMEによると使えます。`ocx claude`でゲートウェイ経由のClaude Codeが起動し、中継したモデルがモデル選択に表示されます。回答は、選んだプロバイダーとモデルから返ってきます。"
          },
          {
            "q": "別のコンピューターからアクセスできますか？",
            "a": "既定では127.0.0.1にバインドされます。READMEによると、ループバック以外へのバインドにはクライアントAPIキーか共有トークンが必要で、Dockerの構成も既定では127.0.0.1です。"
          },
          {
            "q": "opencodexの最新バージョンは？",
            "a": "GitHubの最新リリースは[v2.100.40](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40)で、2026年12月30日に公開されました。2027年1月1日に確認しました。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "opencodexは無料のMITライセンスのゲートウェイで、READMEによると、Codex、Claude Code、Claude Desktop、Grok Buildが多くのプロバイダーのモデル（Ollamaなどのローカルサーバーを含む）を使えるようにし、更新も非常に頻繁です。一方で、モデルは自分では動かさず、設定したプロバイダーが必要で、匿名の利用状況の送信は通知後に拒否しない限りオンになり、Windows版インストーラーはまだコード署名されておらず、デスクトップアプリはベータで、品質とプライバシーの記述はすべてプロジェクト自身のものです。すでにこれらのツールを使っていて、ローカルの中継点を1つ持ちたい開発者に向いています。単体でモデルを動かすアプリを探す方は、ローカルのランタイムを検討してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHubのopencodex](https://github.com/lidge-jun/opencodex) — README、MITライセンス、対応プラットフォーム、スポンサー。2026年12月25日に確認。",
          "[opencodex v2.100.40リリース](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40) — 公開日とインストーラーのファイル。",
          "[opencodex.me](https://opencodex.me/ja/) — 製品ページとドキュメント。2026年12月25日に確認。",
          "[インストールガイド](https://opencodex.me/ja/getting-started/installation/)と[プロバイダーガイド](https://opencodex.me/ja/guides/providers/) — 要件とローカル用プリセット。",
          "[テレメトリのガイド](https://opencodex.me/ja/guides/telemetry/) — 送信内容、既定値、オプトアウト。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[CC Switchレビュー](/ja/power-local-llm/cc-switch-review) — AIコーディングツールのプロバイダーを切り替えるデスクトップ管理ツール。",
          "[LiteLLMレビュー](/ja/power-local-llm/litellm-review) — 多数のプロバイダーAPIに対応する汎用ゲートウェイ。",
          "[LLM Routerレビュー](/ja/power-local-llm/llm-router-review) — ローカルとクラウドのモデル向けセルフホスト型ゲートウェイ。",
          "[Codex CLIレビュー](/ja/power-local-llm/codex-cli-review) — opencodexが中継するコーディングエージェント。",
          "[ローカルAIソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "opencodex Review: outros modelos no Codex e no Claude Code",
    "seoTitle": "opencodex Review: outros modelos no Codex e no Claude Code",
    "intro": "O opencodex é um gateway com licença MIT que roda no seu computador e fica entre ferramentas de programação como Codex, Claude Code, Claude Desktop e Grok Build e o provedor de modelos que você escolher. Esta análise reflete o README do projeto, o site de documentação e a versão v2.100.40, conforme a verificação de 1º de janeiro de 2027.",
    "metaDescription": "opencodex Review: gateway MIT grátis que leva muitos provedores e servidores locais ao Codex e ao Claude Code, com failover. Instalação e telemetria.",
    "twitterDescription": "opencodex Review: um gateway local para Codex e Claude Code com muitos provedores e failover.",
    "audience": "Desenvolvedores que usam Codex ou Claude Code e querem saber o que o opencodex exige, o que ele envia para fora, como se instala e quais afirmações as fontes deixam sem confirmação.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do opencodex",
    "targetKeywords": [
      "análise do opencodex",
      "opencodex ocx",
      "codex com outros modelos",
      "claude code gateway local",
      "opencodex ollama",
      "opencodex telemetria",
      "opencodex vs cc switch"
    ],
    "leadAnswerBlock": "**O opencodex permite que Codex e Claude Code usem modelos de muitos provedores por um gateway no seu computador, com troca automática entre eles via combos.** É grátis, com licença MIT, e a versão mais recente é a 2.100.40 (30 de dezembro de 2026). Ele não roda modelo: é preciso conta de provedor, chave de API ou servidor local.",
    "quickAnswerTop": {
      "pt": {
        "question": "O opencodex executa modelos de IA no meu computador?",
        "answer": "Não: o opencodex é um gateway que leva modelos de muitos provedores ao Codex e ao Claude Code, com failover via combos. O opencodex é um gateway na sua máquina que traduz as requisições e as encaminha ao provedor que você adicionar. Um modelo só roda localmente se você apontá-lo para um servidor local compatível com OpenAI; o guia de provedores lista predefinições para Ollama, vLLM, LM Studio, oMLX e Rapid-MLX.",
        "bullets": [
          "Conecta Codex, Claude Code, Claude Desktop e Grok Build, e outras ferramentas por configurações gerenciadas ou uma URL base própria, segundo o README.",
          "Instala-se com um comando npm (Node 18 ou mais recente) ou com um app de desktop ainda marcado como beta.",
          "Gratuito e com licença MIT; o uso dos modelos é cobrado pelo provedor escolhido.",
          "Lista mais de 40 provedores integrados, além de qualquer endpoint compatível com OpenAI."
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
        "label": "Antes de instalar o opencodex",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o opencodex?",
        "anchor": "what-is-opencodex"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Como começar",
        "anchor": "getting-started"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Privacidade e uso da rede",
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
        "label": "Veredicto",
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
            "text": "O opencodex é um gateway gratuito no seu próprio computador que permite a ferramentas de programação como Codex e Claude Code usar modelos de muitos provedores."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala, adiciona um provedor em um painel web e aponta sua ferramenta para ele; o gateway traduz cada requisição para o formato que esse provedor espera."
          }
        ],
        "items": [
          "Manutenção: a versão 2.100.40 saiu em 30 de dezembro de 2026 e o repositório é de 18 de junho de 2026; o projeto é muito ativo, mas tem cerca de seis meses. Não se aplica aviso de projeto abandonado.",
          "Licença: MIT, segundo o repositório do GitHub.",
          "Fluxo de dados: as requisições vão ao provedor que você configurar; com um servidor local, segundo o desenvolvedor, não são enviadas a um provedor na nuvem.",
          "Instaladores: o app de desktop é beta e o instalador do Windows ainda não tem assinatura de código, segundo o README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, testou nem mediu o opencodex. As afirmações abaixo sobre qualidade, roteamento e privacidade são do próprio projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o opencodex",
        "content": "**O opencodex encaminha requisições, não executa modelo algum e pode informar uso anônimo; leia as duas coisas antes da primeira inicialização.**",
        "items": [
          "O que a instalação rápida não mostra: segundo o [guia de instalação](https://opencodex.me/getting-started/installation/), o opencodex fica na frente do OpenAI Codex e exige uma conta de provedor ou uma chave de API; um modelo local exige um servidor local separado, com predefinições para Ollama, vLLM, LM Studio, oMLX e Rapid-MLX no [guia de provedores](https://opencodex.me/guides/providers/).",
          "Dados que saem da máquina: segundo o [guia de telemetria](https://opencodex.me/guides/telemetry/), um relatório diário anônimo é enviado depois que você vê o aviso e não o recusa; ele nunca inclui prompts, chaves nem caminhos de arquivos, e você pode desativá-lo.",
          "Cuidado: o instalador do Windows ainda não tem assinatura de código, e o site avisa que alguns provedores podem restringir contas cujo tráfego passa por proxies de terceiros; confira os termos de cada provedor.",
          "Alternativas: [CC Switch](/pt/power-local-llm/cc-switch-review), [LiteLLM](/pt/power-local-llm/litellm-review) ou [LLM Router](/pt/power-local-llm/llm-router-review).",
          "O que esta página acrescenta: a separação entre local e nuvem, o fluxo de dados e os limites de instalação em um só lugar."
        ]
      },
      "overview": {
        "id": "what-is-opencodex",
        "title": "O que é o opencodex?",
        "content": [
          "**O opencodex é um gateway local com painel para ferramentas de programação com IA.** Segundo o README, ele aceita as APIs Responses, Chat Completions e Anthropic Messages e traduz cada requisição para o formato do seu provedor. O site o descreve como um projeto comunitário independente, sem vínculo nem aval da OpenAI, da Anthropic ou de outros provedores.",
          "Ele escuta em localhost, por padrão na porta 10100, com um painel web para provedores, modelos e contas. O código está em [lidge-jun/opencodex](https://github.com/lidge-jun/opencodex) e a documentação em [opencodex.me](https://opencodex.me/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O opencodex se instala com um comando npm ou como app de desktop a partir da versão no GitHub.**"
        ],
        "columns": [
          "Opção",
          "Download ou link"
        ],
        "rows": [
          {
            "Opção": "Terminal (macOS, Linux, Windows)",
            "Download ou link": "`npm install -g --allow-scripts=bun @bitkyc08/opencodex`, depois `ocx start`"
          },
          {
            "Opção": "Mac (macOS 13 ou mais recente)",
            "Download ou link": "[OpenCodex-2.100.40-macos.dmg](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-macos.dmg), Apple Silicon e Intel, beta"
          },
          {
            "Opção": "Windows (x64)",
            "Download ou link": "[OpenCodex-2.100.40-windows-x64.msi](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-windows-x64.msi), beta"
          },
          {
            "Opção": "Linux (x86_64)",
            "Download ou link": "[OpenCodex-2.100.40-linux-x86_64.AppImage](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-x86_64.AppImage) ou [OpenCodex-2.100.40-linux-amd64.deb](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-amd64.deb)"
          },
          {
            "Opção": "Preço",
            "Download ou link": "Grátis (MIT); o uso é cobrado pelo provedor que você adicionar"
          },
          {
            "Opção": "Site",
            "Download ou link": "[opencodex.me](https://opencodex.me/)"
          },
          {
            "Opção": "Código-fonte",
            "Download ou link": "[github.com/lidge-jun/opencodex](https://github.com/lidge-jun/opencodex)"
          },
          {
            "Opção": "Política de privacidade",
            "Download ou link": "Nenhuma página separada encontrada; veja o [guia de telemetria](https://opencodex.me/guides/telemetry/)"
          }
        ],
        "note": "Versão analisada: 2.100.40, lançada em 30 de dezembro de 2026 segundo a página de versões do GitHub, a atualização upstream mais recente na hora da verificação. O README diz que a assinatura de código para Windows está sendo implantada; até uma versão ser assinada, o SmartScreen pergunta uma vez: escolha Mais informações e depois Executar assim mesmo."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "O que você precisa",
        "content": [
          "**O opencodex em si exige pouco; o modelo para o qual você roteia define o hardware.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Node.js",
            "O que dizem as fontes": "Node 18 ou mais recente para a instalação com npm; o app de desktop não precisa de Node nem de Bun"
          },
          {
            "Item": "Sistemas",
            "O que dizem as fontes": "macOS 13 ou mais recente, Windows x64 e Linux; arquivos de desktop para Linux só em x86_64"
          },
          {
            "Item": "Provedor",
            "O que dizem as fontes": "Uma conta de provedor, uma chave de API ou um servidor local compatível com OpenAI"
          },
          {
            "Item": "Ferramenta cliente",
            "O que dizem as fontes": "O guia de instalação cita o OpenAI Codex; outras ferramentas se conectam por configurações gerenciadas ou uma URL base própria"
          },
          {
            "Item": "Hardware",
            "O que dizem as fontes": "Nenhum requisito é indicado para o opencodex em si; um modelo local precisa do próprio hardware"
          }
        ],
        "note": "Rodar um modelo local exige um servidor separado, como Ollama, LM Studio ou vLLM; o opencodex apenas encaminha as requisições a ele."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Como começar",
        "content": [
          "**Os passos seguem o README e o guia de instalação do projeto.**"
        ],
        "numberedItems": [
          {
            "title": "Instale o gateway",
            "whyItMatters": "Execute o comando npm da tabela de download com Node 18 ou mais recente, ou baixe o app de desktop para o seu sistema."
          },
          {
            "title": "Inicie",
            "whyItMatters": "Execute `ocx start`; o proxy e o painel abrem por padrão em localhost:10100."
          },
          {
            "title": "Adicione um provedor",
            "whyItMatters": "No painel, escolha um provedor integrado ou Custom para qualquer endpoint compatível com OpenAI; para um modelo local, informe o endereço do servidor local, normalmente com a chave em branco."
          },
          {
            "title": "Conecte sua ferramenta",
            "whyItMatters": "Ative a chave do Codex na página Route ou execute `ocx claude` para o Claude Code; outras ferramentas usam a URL base `http://localhost:10100/v1`."
          },
          {
            "title": "Decida sobre a telemetria",
            "whyItMatters": "Leia o aviso no painel; `ocx telemetry disable` desativa os relatórios."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "content": [
          "**Usos do README e da documentação.**"
        ],
        "items": [
          "Iniciar o Claude Code pelo gateway com `ocx claude` e escolher um modelo roteado.",
          "Criar um combo e pedir `combo/<id>`: tenta o próximo destino após uma falha recuperável.",
          "Fixar um modelo roteado como subagente no Codex."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**Do README e da documentação.**"
        ],
        "items": [
          "Rodar `ocx init` de novo para mudar algo: a configuração existente é mantida; use `ocx config` ou o painel.",
          "Ouvir além de 127.0.0.1 sem chave de API de cliente ou token compartilhado.",
          "Um `ocx` antigo antes no PATH: confira com `ocx doctor`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Tudo abaixo vem do README ou do site de documentação.**"
        ],
        "items": [
          "**Muitos provedores.** Mais de 40 provedores integrados e qualquer endpoint compatível com OpenAI, por meio de adaptadores para Anthropic Messages, Google Gemini, Azure, OpenAI Responses e Chat Completions.",
          "**Predefinições locais.** Endereços integrados para Ollama, vLLM, LM Studio, oMLX e Rapid-MLX; outros servidores que falam Chat Completions usam a opção Custom.",
          "**Combos.** Um nome de modelo virtual com failover ou round-robin ponderado entre provedores.",
          "**Subagentes.** Modelos roteados podem ser fixados como subagentes no Codex.",
          "**Painel.** Mostra provedores, estado de login, seleção de modelo e um registro de requisições ao vivo.",
          "**Pool de contas (opcional).** O README descreve um pool de contas do ChatGPT em Advanced usage e diz que não endossa usar contas extras para contornar limites dos provedores; você continua responsável pelos termos de cada provedor."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**Segundo o guia de telemetria, o opencodex só envia um relatório diário anônimo de uso depois que você vê um aviso e não o recusa.** O guia lista a versão, o sistema operacional, o canal de instalação, as contagens de requisições e erros, os totais de tokens por tipo de provedor e família de modelos e os minutos ativos, e diz que prompts, respostas, chaves de API, dados de conta, nomes de host e caminhos de arquivos nunca são incluídos. Dá para desativar com `ocx telemetry disable`, `OCX_TELEMETRY=0`, `DO_NOT_TRACK=1`, a chave no painel ou a caixa de seleção do instalador do Windows, que o README diz vir marcada por padrão.",
          "As requisições vão para os provedores que você configurar: com um provedor na nuvem, seus prompts e seu código saem do computador rumo a esse provedor; com um servidor local, segundo o desenvolvedor, não são enviados a um provedor na nuvem. Por padrão o gateway se vincula a 127.0.0.1, e o README diz que um vínculo fora do loopback exige uma chave de API de cliente ou um token compartilhado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Estas são declarações do fabricante, e nenhuma política de privacidade separada foi encontrada."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Desenvolvedores que usam Codex ou Claude Code** e querem testar modelos de outros provedores sem trocar de ferramenta, como descreve o README.",
          "**Quem roda Ollama, LM Studio ou vLLM** e quer que uma ferramenta de programação alcance esses modelos por um único endereço local.",
          "**Equipes que aceitam um projeto de código aberto que muda rápido** e vão ler o aviso de telemetria e os termos de cada provedor."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Termos dos provedores.** O site avisa que alguns provedores podem restringir contas atrás de proxies de terceiros.",
          "**Telemetria.** O que é e o que não é enviado vem do guia do fabricante e não foi conferido no tráfego de rede.",
          "**Assinatura no Windows.** A implantação da assinatura de código é uma declaração do fabricante; não se verificou se uma versão específica está assinada.",
          "**App de desktop.** O app de desktop está marcado como beta."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[CC Switch](/pt/power-local-llm/cc-switch-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Gerenciador de desktop que troca os provedores de ferramentas de programação com IA, com roteamento local opcional e failover"
          },
          {
            "App": "[LiteLLM](/pt/power-local-llm/litellm-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Diferença principal": "Gateway geral compatível com OpenAI para mais de 100 APIs de provedores, com roteamento e controle de custos"
          },
          {
            "App": "[LLM Router](/pt/power-local-llm/llm-router-review)",
            "Plataformas": "Linux, auto-hospedado",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Gateway auto-hospedado que reúne Ollama, vLLM e APIs na nuvem atrás de um só endpoint"
          }
        ],
        "note": "Compare preço, licença e plataformas atuais na página de cada app antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O opencodex pode usar um modelo que roda no meu próprio computador?",
            "a": "Sim, por meio de um servidor local compatível com OpenAI. O guia de provedores lista predefinições para Ollama, vLLM, LM Studio, oMLX e Rapid-MLX; o opencodex em si não executa nem baixa modelos."
          },
          {
            "q": "Funciona com o Claude Code?",
            "a": "Segundo o README, sim: `ocx claude` inicia o Claude Code pelo gateway e os modelos roteados aparecem no seletor de modelos dele. As respostas vêm do provedor e do modelo que você escolher."
          },
          {
            "q": "Posso acessá-lo de outro computador?",
            "a": "Por padrão ele se vincula a 127.0.0.1. O README diz que um vínculo fora do loopback exige uma chave de API de cliente ou um token compartilhado, e a configuração Docker também usa 127.0.0.1 por padrão."
          },
          {
            "q": "Qual é a versão mais recente do opencodex?",
            "a": "A versão mais recente no GitHub é a [v2.100.40](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40), publicada em 30 de dezembro de 2026. Verificado em 1º de janeiro de 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O opencodex é um gateway gratuito com licença MIT que, segundo o README, permite a Codex, Claude Code, Claude Desktop e Grok Build usar modelos de muitos provedores, inclusive servidores locais como o Ollama, e é atualizado com muita frequência. Em contrapartida, ele não executa modelo algum, exige um provedor que você configure, o relatório de uso anônimo fica ativo após um aviso a menos que você recuse, o instalador do Windows ainda não tem assinatura de código, o app de desktop é beta e toda afirmação sobre qualidade e privacidade vem do projeto. Serve a desenvolvedores que já usam essas ferramentas e querem um ponto local de roteamento; quem procura um app que execute um modelo sozinho deve olhar um ambiente de execução local."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[opencodex no GitHub](https://github.com/lidge-jun/opencodex) — README, licença MIT, plataformas e patrocinadores, consultado em 25 de dezembro de 2026.",
          "[Versão v2.100.40 do opencodex](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40) — data de lançamento e arquivos do instalador.",
          "[opencodex.me](https://opencodex.me/) — página do produto e documentação, consultadas em 25 de dezembro de 2026.",
          "[Guia de instalação](https://opencodex.me/getting-started/installation/) e [guia de provedores](https://opencodex.me/guides/providers/) — requisitos e predefinições locais.",
          "[Guia de telemetria](https://opencodex.me/guides/telemetry/) — o que é enviado, padrões e como desativar."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do CC Switch](/pt/power-local-llm/cc-switch-review) — um gerenciador de desktop para os provedores de ferramentas de programação com IA.",
          "[Análise do LiteLLM](/pt/power-local-llm/litellm-review) — um gateway geral para muitas APIs de provedores.",
          "[Análise do LLM Router](/pt/power-local-llm/llm-router-review) — um gateway auto-hospedado para modelos locais e na nuvem.",
          "[Análise do Codex CLI](/pt/power-local-llm/codex-cli-review) — o agente de programação que o opencodex roteia.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة opencodex: نماذج أخرى داخل Codex وClaude Code",
    "seoTitle": "مراجعة opencodex: نماذج أخرى داخل Codex وClaude Code",
    "intro": "opencodex بوابة مرخّصة بموجب MIT تعمل على حاسوبك وتقف بين أدوات البرمجة مثل Codex وClaude Code وClaude Desktop وGrok Build ومزوّد النماذج الذي تختاره. تعكس هذه المراجعة ملف README الخاص بالمشروع وموقع التوثيق والإصدار v2.100.40 كما جرى التحقق منها في 1 يناير 2027.",
    "metaDescription": "مراجعة opencodex: بوابة MIT مجانية توصل مزوّدين كثيرين وخوادم محلية إلى Codex وClaude Code مع التحويل التلقائي.",
    "twitterDescription": "مراجعة opencodex: بوابة محلية لـ Codex وClaude Code مع مزوّدين كثيرين وتحويل تلقائي.",
    "audience": "المطوّرون الذين يستخدمون Codex أو Claude Code ويريدون معرفة ما يحتاجه opencodex، وما يرسله إلى الخارج، وكيف يُثبَّت، وما الذي تتركه المصادر دون تأكيد.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة opencodex",
    "targetKeywords": [
      "مراجعة opencodex",
      "opencodex ocx",
      "codex مع نماذج أخرى",
      "claude code بوابة محلية",
      "opencodex ollama",
      "opencodex القياس عن بُعد",
      "opencodex مقابل cc switch"
    ],
    "leadAnswerBlock": "**يتيح opencodex لـ Codex وClaude Code استخدام نماذج مزوّدين كثيرين عبر بوابة على حاسوبك، مع التحويل بينها عند الفشل باستخدام المجموعات (combos).** وهو مجاني برخصة MIT، وأحدث إصدار 2.100.40 (30 ديسمبر 2026). ولا يشغّل أي نموذج بنفسه: تحتاج إلى حساب لدى مزوّد أو مفتاح API أو خادم نماذج محلي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل opencodex نماذج الذكاء الاصطناعي على حاسوبي؟",
        "answer": "لا: opencodex بوابة توصل نماذج مزوّدين كثيرين إلى Codex وClaude Code مع التحويل عبر المجموعات. opencodex بوابة على جهازك تترجم الطلبات وتمرّرها إلى المزوّد الذي تضيفه. لا يعمل النموذج محليًا إلا إذا وجّهتها إلى خادم محلي متوافق مع OpenAI؛ ويسرد دليل المزوّدين إعدادات جاهزة لـ Ollama وvLLM وLM Studio وoMLX وRapid-MLX.",
        "bullets": [
          "تربط Codex وClaude Code وClaude Desktop وGrok Build، وأدوات أخرى عبر إعدادات مُدارة أو عنوان أساسي مخصّص، بحسب README.",
          "تُثبَّت بأمر npm واحد (Node 18 أو أحدث) أو بتطبيق سطح مكتب ما زال موسومًا بأنه تجريبي (beta).",
          "مجانية ومرخّصة بموجب MIT؛ ويحاسب المزوّد الذي تختاره على استخدام النماذج.",
          "تسرد أكثر من 40 مزوّدًا مدمجًا، إضافة إلى أي نقطة نهاية متوافقة مع OpenAI."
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
        "label": "قبل تثبيت opencodex",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو opencodex؟",
        "anchor": "what-is-opencodex"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما تحتاجه",
        "anchor": "requirements"
      },
      {
        "label": "كيف تبدأ",
        "anchor": "getting-started"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "الخصوصية واستخدام الشبكة",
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
            "text": "opencodex بوابة مجانية على حاسوبك تتيح لأدوات البرمجة مثل Codex وClaude Code استخدام نماذج مزوّدين كثيرين."
          },
          {
            "type": "plain-terms",
            "text": "تثبّتها وتضيف مزوّدًا في لوحة ويب وتوجّه أداة البرمجة إليها؛ فتترجم البوابة كل طلب إلى الصيغة التي يتوقعها ذلك المزوّد."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 2.100.40 في 30 ديسمبر 2026 وأُنشئ المستودع في 18 يونيو 2026، فهو نشط جدًا لكن عمره نحو ستة أشهر؛ ولا ينطبق تحذير المشروع المهجور.",
          "الرخصة: MIT بحسب مستودع GitHub.",
          "مسار البيانات: تذهب الطلبات إلى المزوّد الذي تضبطه؛ ومع خادم محلي لا تُرسَل إلى مزوّد سحابي بحسب الجهة المطوّرة.",
          "المثبّتات: تطبيق سطح المكتب تجريبي (beta) ومثبّت Windows غير موقّع رقميًا بعد، بحسب README."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum أداة opencodex ولم تختبرها ولم تقِس أداءها. ما يرد أدناه عن الجودة والتوجيه والخصوصية هو من المشروع نفسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت opencodex",
        "content": "**يوجّه opencodex الطلبات ولا يشغّل أي نموذج، وقد يرسل بيانات استخدام مجهولة؛ فاقرأ الأمرين قبل التشغيل الأول.**",
        "items": [
          "ما لا يظهره التثبيت السريع: بحسب [دليل التثبيت](https://opencodex.me/getting-started/installation/)، يقف opencodex أمام OpenAI Codex ويحتاج إلى حساب مزوّد أو مفتاح API؛ أما النموذج المحلي فيحتاج إلى خادم محلي منفصل، مع إعدادات جاهزة لـ Ollama وvLLM وLM Studio وoMLX وRapid-MLX في [دليل المزوّدين](https://opencodex.me/guides/providers/).",
          "البيانات التي تغادر الجهاز: بحسب [دليل القياس عن بُعد](https://opencodex.me/guides/telemetry/)، يُرسَل تقرير يومي مجهول بعد أن ترى الإشعار ولا ترفضه؛ ولا يتضمن أبدًا المطالبات أو المفاتيح أو مسارات الملفات، ويمكنك إيقافه.",
          "احذر: مثبّت Windows غير موقّع رقميًا بعد، ويحذّر الموقع من أن بعض المزوّدين قد يقيّدون الحسابات التي يمرّ نشاطها عبر وكلاء (proxies) تابعة لجهات خارجية، فراجع شروط كل مزوّد.",
          "البدائل: [CC Switch](/ar/power-local-llm/cc-switch-review) أو [LiteLLM](/ar/power-local-llm/litellm-review) أو [LLM Router](/ar/power-local-llm/llm-router-review).",
          "ما تضيفه هذه الصفحة: الفصل بين المحلي والسحابي، ومسار البيانات، وحدود التثبيت في مكان واحد."
        ]
      },
      "overview": {
        "id": "what-is-opencodex",
        "title": "ما هو opencodex؟",
        "content": [
          "**opencodex بوابة محلية مع لوحة تحكم لأدوات البرمجة بالذكاء الاصطناعي.** بحسب README، تقبل واجهات Responses وChat Completions وAnthropic Messages وتترجم كل طلب إلى الصيغة التي يفهمها مزوّدك. ويصفها الموقع بأنها مشروع مجتمعي مستقل لا يرتبط بـ OpenAI أو Anthropic أو غيرهما ولا يحظى بتأييدهم.",
          "تستمع على localhost، وافتراضيًا على المنفذ 10100، مع لوحة ويب للمزوّدين والنماذج والحسابات. الشيفرة في [lidge-jun/opencodex](https://github.com/lidge-jun/opencodex) والتوثيق في [opencodex.me](https://opencodex.me/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُثبَّت opencodex بأمر npm واحد أو كتطبيق سطح مكتب من إصدار GitHub.**"
        ],
        "columns": [
          "الخيار",
          "التنزيل أو الرابط"
        ],
        "rows": [
          {
            "الخيار": "الطرفية (macOS وLinux وWindows)",
            "التنزيل أو الرابط": "`npm install -g --allow-scripts=bun @bitkyc08/opencodex`، ثم `ocx start`"
          },
          {
            "الخيار": "Mac (macOS 13 أو أحدث)",
            "التنزيل أو الرابط": "[OpenCodex-2.100.40-macos.dmg](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-macos.dmg)، Apple Silicon وIntel، تجريبي"
          },
          {
            "الخيار": "Windows (x64)",
            "التنزيل أو الرابط": "[OpenCodex-2.100.40-windows-x64.msi](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-windows-x64.msi)، تجريبي"
          },
          {
            "الخيار": "Linux (x86_64)",
            "التنزيل أو الرابط": "[OpenCodex-2.100.40-linux-x86_64.AppImage](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-x86_64.AppImage) أو [OpenCodex-2.100.40-linux-amd64.deb](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-amd64.deb)"
          },
          {
            "الخيار": "السعر",
            "التنزيل أو الرابط": "مجاني (MIT)؛ ويحاسب المزوّد الذي تضيفه على الاستخدام"
          },
          {
            "الخيار": "الموقع",
            "التنزيل أو الرابط": "[opencodex.me](https://opencodex.me/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التنزيل أو الرابط": "[github.com/lidge-jun/opencodex](https://github.com/lidge-jun/opencodex)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التنزيل أو الرابط": "لم نعثر على صفحة منفصلة؛ راجع [دليل القياس عن بُعد](https://opencodex.me/guides/telemetry/)"
          }
        ],
        "note": "الإصدار الذي روجع: 2.100.40، صدر في 30 ديسمبر 2026 بحسب صفحة الإصدار على GitHub، وهو آخر تحديث من المصدر وقت التحقق. يقول README إن توقيع الشيفرة لنظام Windows قيد الطرح؛ وإلى أن يُوقَّع إصدار ما يسأل SmartScreen مرة واحدة: اختر مزيدًا من المعلومات ثم تشغيل على أي حال."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "ما تحتاجه",
        "content": [
          "**لا يطلب opencodex نفسه الكثير؛ والنموذج الذي توجّه إليه هو ما يحدد العتاد.**"
        ],
        "columns": [
          "البند",
          "ما تذكره المصادر"
        ],
        "rows": [
          {
            "البند": "Node.js",
            "ما تذكره المصادر": "Node 18 أو أحدث لتثبيت npm؛ ولا يحتاج تطبيق سطح المكتب إلى Node ولا Bun"
          },
          {
            "البند": "الأنظمة",
            "ما تذكره المصادر": "macOS 13 أو أحدث وWindows x64 وLinux؛ وملفات سطح المكتب لـ Linux لمعمارية x86_64 فقط"
          },
          {
            "البند": "المزوّد",
            "ما تذكره المصادر": "حساب مزوّد أو مفتاح API أو خادم محلي متوافق مع OpenAI"
          },
          {
            "البند": "أداة العميل",
            "ما تذكره المصادر": "يذكر دليل التثبيت OpenAI Codex؛ وتتصل الأدوات الأخرى عبر إعدادات مُدارة أو عنوان أساسي مخصّص"
          },
          {
            "البند": "العتاد",
            "ما تذكره المصادر": "لم يُذكر متطلب لـ opencodex نفسه؛ ويحتاج النموذج المحلي إلى عتاده الخاص"
          }
        ],
        "note": "يتطلب تشغيل نموذج محلي خادمًا منفصلًا مثل Ollama أو LM Studio أو vLLM؛ ويكتفي opencodex بتمرير الطلبات إليه."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "كيف تبدأ",
        "content": [
          "**تتبع الخطوات README ودليل التثبيت الخاصين بالمشروع.**"
        ],
        "numberedItems": [
          {
            "title": "ثبّت البوابة",
            "whyItMatters": "نفّذ أمر npm من جدول التنزيل مع Node 18 أو أحدث، أو نزّل تطبيق سطح المكتب لنظامك."
          },
          {
            "title": "شغّلها",
            "whyItMatters": "نفّذ `ocx start`؛ فيفتح الوكيل ولوحة التحكم افتراضيًا على localhost:10100."
          },
          {
            "title": "أضف مزوّدًا",
            "whyItMatters": "في اللوحة اختر مزوّدًا مدمجًا أو Custom لأي نقطة نهاية متوافقة مع OpenAI؛ وللنموذج المحلي أدخل عنوان الخادم المحلي، عادةً مع ترك المفتاح فارغًا."
          },
          {
            "title": "اربط أداتك",
            "whyItMatters": "فعّل مفتاح Codex في صفحة Route، أو نفّذ `ocx claude` لتشغيل Claude Code؛ وتستخدم الأدوات الأخرى العنوان الأساسي `http://localhost:10100/v1`."
          },
          {
            "title": "قرّر بشأن القياس عن بُعد",
            "whyItMatters": "اقرأ الإشعار في اللوحة؛ ويوقف الأمر `ocx telemetry disable` الإرسال."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة استخدام",
        "content": [
          "**استخدامات من README والتوثيق.**"
        ],
        "items": [
          "شغّل Claude Code عبر البوابة بالأمر `ocx claude` واختر نموذجًا موجَّهًا.",
          "أنشئ مجموعة واطلب `combo/<id>`: تُجرَّب الوجهة التالية بعد فشل قابل لإعادة المحاولة.",
          "ثبّت نموذجًا موجَّهًا وكيلًا فرعيًا في Codex."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**من README والتوثيق.**"
        ],
        "items": [
          "إعادة تشغيل `ocx init` لتغيير إعداد: يُبقي الإعداد الموجود؛ استخدم `ocx config` أو لوحة التحكم.",
          "الارتباط خارج 127.0.0.1 دون مفتاح API للعميل أو رمز مشترك.",
          "وجود `ocx` قديم أولًا في PATH: تحقّق بالأمر `ocx doctor`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل ما يلي من README أو موقع التوثيق.**"
        ],
        "items": [
          "**مزوّدون كثيرون.** أكثر من 40 مزوّدًا مدمجًا وأي نقطة نهاية متوافقة مع OpenAI، عبر محوّلات لـ Anthropic Messages وGoogle Gemini وAzure وOpenAI Responses وChat Completions.",
          "**إعدادات محلية جاهزة.** عناوين مدمجة لـ Ollama وvLLM وLM Studio وoMLX وRapid-MLX؛ وتستخدم الخوادم الأخرى التي تدعم Chat Completions خيار Custom.",
          "**Combos.** اسم نموذج افتراضي واحد مع تبديل عند الفشل أو توزيع دوري موزون بين المزوّدين.",
          "**الوكلاء الفرعيون.** يمكن تثبيت النماذج الموجَّهة كوكلاء فرعيين في Codex.",
          "**لوحة التحكم.** تعرض المزوّدين وحالة تسجيل الدخول واختيار النموذج وسجلًا مباشرًا للطلبات.",
          "**مجمّع حسابات (اختياري).** يصف README مجمّع حسابات ChatGPT ضمن Advanced usage، ويقول إنه لا يؤيد استخدام حسابات إضافية للتحايل على حدود المزوّدين؛ وتبقى مسؤولًا عن شروط كل مزوّد."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية واستخدام الشبكة",
        "content": [
          "**بحسب دليل القياس عن بُعد، لا يرسل opencodex تقريرًا يوميًا مجهولًا عن الاستخدام إلا بعد أن ترى إشعارًا ولا ترفضه.** يسرد الدليل الإصدار ونظام التشغيل وقناة التثبيت وأعداد الطلبات والأخطاء ومجاميع الرموز (tokens) بحسب نوع المزوّد وعائلة النموذج والدقائق النشطة، ويقول إن المطالبات والردود ومفاتيح API وبيانات الحساب وأسماء المضيفين ومسارات الملفات لا تُدرَج أبدًا. يمكنك الإيقاف بـ `ocx telemetry disable` أو `OCX_TELEMETRY=0` أو `DO_NOT_TRACK=1` أو مفتاح اللوحة أو خانة الاختيار في مثبّت Windows، وهي بحسب README محدَّدة افتراضيًا.",
          "تذهب الطلبات إلى المزوّدين الذين تضبطهم: مع مزوّد سحابي تغادر مطالباتك وشيفرتك حاسوبك إلى ذلك المزوّد، ومع خادم محلي تقول الجهة المطوّرة إنها لا تُرسَل إلى مزوّد سحابي. وترتبط البوابة افتراضيًا بالعنوان 127.0.0.1، ويقول README إن الارتباط بعنوان غير loopback يتطلب مفتاح API للعميل أو رمزًا مشتركًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الجهة المطوّرة، ولم نعثر على سياسة خصوصية منفصلة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطوّرون الذين يستخدمون Codex أو Claude Code** ويريدون تجربة نماذج مزوّدين آخرين دون تغيير الأداة، كما يصف README.",
          "**من يشغّلون Ollama أو LM Studio أو vLLM** ويريدون أن تصل أداة البرمجة إلى تلك النماذج عبر عنوان محلي واحد.",
          "**الفرق التي تقبل مشروعًا مفتوح المصدر سريع التغير** وستقرأ إشعار القياس عن بُعد وشروط كل مزوّد."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**شروط المزوّدين.** يحذّر الموقع من أن بعض المزوّدين قد يقيّدون حسابات خلف وكلاء تابعة لجهات خارجية.",
          "**القياس عن بُعد.** ما يُرسَل وما لا يُرسَل مصدره دليل الجهة المطوّرة، ولم يُتحقَّق منه في حركة الشبكة.",
          "**التوقيع على Windows.** طرح توقيع الشيفرة تصريح من الجهة المطوّرة؛ ولم يُتحقَّق من أن إصدارًا بعينه موقّع.",
          "**تطبيق سطح المكتب.** تطبيق سطح المكتب موسوم بأنه تجريبي (beta)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأبرز"
        ],
        "rows": [
          {
            "التطبيق": "[CC Switch](/ar/power-local-llm/cc-switch-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "مدير سطح مكتب يبدّل مزوّدي أدوات البرمجة بالذكاء الاصطناعي، مع توجيه محلي اختياري وتبديل عند الفشل"
          },
          {
            "التطبيق": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "Freemium / MIT",
            "الفرق الأبرز": "بوابة عامة متوافقة مع OpenAI لأكثر من 100 واجهة مزوّد، مع التوجيه وتتبع التكلفة"
          },
          {
            "التطبيق": "[LLM Router](/ar/power-local-llm/llm-router-review)",
            "المنصات": "Linux، استضافة ذاتية",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الأبرز": "بوابة مستضافة ذاتيًا تجمع Ollama وvLLM وواجهات السحابة خلف نقطة نهاية واحدة"
          }
        ],
        "note": "قارن السعر والرخصة والمنصات الحالية في صفحة كل تطبيق قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يستطيع opencodex استخدام نموذج يعمل على حاسوبي؟",
            "a": "نعم، عبر خادم محلي متوافق مع OpenAI. يسرد دليل المزوّدين إعدادات جاهزة لـ Ollama وvLLM وLM Studio وoMLX وRapid-MLX؛ أما opencodex نفسه فلا يشغّل نماذج ولا ينزّلها."
          },
          {
            "q": "هل يعمل مع Claude Code؟",
            "a": "بحسب README نعم: يشغّل `ocx claude` أداة Claude Code عبر البوابة وتظهر النماذج الموجَّهة في محدد النماذج فيها. وتأتي الإجابات من المزوّد والنموذج اللذين تختارهما."
          },
          {
            "q": "هل أستطيع الوصول إليه من حاسوب آخر؟",
            "a": "يرتبط افتراضيًا بالعنوان 127.0.0.1. ويقول README إن الارتباط بعنوان غير loopback يحتاج إلى مفتاح API للعميل أو رمز مشترك، وإن إعداد Docker فيه يستخدم 127.0.0.1 افتراضيًا أيضًا."
          },
          {
            "q": "ما أحدث إصدار من opencodex؟",
            "a": "أحدث إصدار على GitHub هو [v2.100.40](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40)، صدر في 30 ديسمبر 2026. جرى التحقق في 1 يناير 2027."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "opencodex بوابة مجانية مرخّصة بموجب MIT تتيح، بحسب README، لأدوات Codex وClaude Code وClaude Desktop وGrok Build استخدام نماذج مزوّدين كثيرين، بما فيها الخوادم المحلية مثل Ollama، ويُحدَّث كثيرًا جدًا. في المقابل لا تشغّل بنفسها أي نموذج، وتحتاج إلى مزوّد تضبطه، ويكون إرسال بيانات الاستخدام المجهولة مفعّلًا بعد إشعار ما لم ترفضه، ومثبّت Windows غير موقّع رقميًا بعد، وتطبيق سطح المكتب تجريبي، وكل ما يُقال عن الجودة والخصوصية مصدره المشروع. تناسب المطوّرين الذين يستخدمون هذه الأدوات أصلًا ويريدون نقطة توجيه محلية واحدة؛ ومن يبحث عن تطبيق يشغّل نموذجًا بمفرده فليتجه إلى بيئة تشغيل محلية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[opencodex على GitHub](https://github.com/lidge-jun/opencodex) — README ورخصة MIT والمنصات والرعاة، جرى التحقق في 25 ديسمبر 2026.",
          "[إصدار opencodex v2.100.40](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40) — تاريخ الإصدار وملفات المثبّت.",
          "[opencodex.me](https://opencodex.me/) — صفحة المنتج والتوثيق، جرى التحقق في 25 ديسمبر 2026.",
          "[دليل التثبيت](https://opencodex.me/getting-started/installation/) و[دليل المزوّدين](https://opencodex.me/guides/providers/) — المتطلبات والإعدادات المحلية الجاهزة.",
          "[دليل القياس عن بُعد](https://opencodex.me/guides/telemetry/) — ما يُرسَل والقيم الافتراضية وكيفية الإيقاف."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة CC Switch](/ar/power-local-llm/cc-switch-review) — مدير سطح مكتب لمزوّدي أدوات البرمجة بالذكاء الاصطناعي.",
          "[مراجعة LiteLLM](/ar/power-local-llm/litellm-review) — بوابة عامة لواجهات مزوّدين كثيرين.",
          "[مراجعة LLM Router](/ar/power-local-llm/llm-router-review) — بوابة مستضافة ذاتيًا للنماذج المحلية والسحابية.",
          "[مراجعة Codex CLI](/ar/power-local-llm/codex-cli-review) — وكيل البرمجة الذي يوجّهه opencodex.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "opencodex 评测：Codex 接入其他模型",
    "seoTitle": "opencodex 评测：Codex 接入其他模型",
    "intro": "opencodex 是采用 MIT 许可证的网关，运行在你的电脑上，位于 Codex、Claude Code、Claude Desktop、Grok Build 等编程工具与你选择的模型服务商之间。本文依据项目的 README、文档网站和 v2.100.40 版本，核查日期为 2027年1月1日。",
    "metaDescription": "opencodex 评测：免费的 MIT 网关，把众多服务商和本地服务器接入 Codex 与 Claude Code，支持故障切换。附设置与遥测说明。",
    "twitterDescription": "opencodex 评测：面向 Codex 和 Claude Code 的本地网关，支持多服务商和故障切换。",
    "audience": "使用 Codex 或 Claude Code、想了解 opencodex 需要什么、会向外发送什么、如何安装，以及来源未能证实哪些说法的开发者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencodex 点评",
    "targetKeywords": [
      "opencodex 点评",
      "opencodex ocx",
      "codex 使用其他模型",
      "claude code 本地网关",
      "opencodex ollama",
      "opencodex 遥测",
      "opencodex 对比 cc switch"
    ],
    "leadAnswerBlock": "**opencodex 通过你电脑上的网关，让 Codex 和 Claude Code 使用众多服务商的模型，并可用组合（combo）在模型间故障切换。**它免费、采用 MIT 许可证，最新版本为 2.100.40（2026年12月30日）。它自身不运行模型：需要服务商账号、API 密钥或本地模型服务器。",
    "quickAnswerTop": {
      "zh": {
        "question": "opencodex 会在我的电脑上运行 AI 模型吗？",
        "answer": "不会：opencodex 是一个网关，把众多服务商的模型接入 Codex 和 Claude Code，并可通过组合进行故障切换。opencodex 是你电脑上的网关，负责转换请求并转发给你添加的服务商。只有当你把它指向本地的 OpenAI 兼容服务器时，模型才会在本地运行；服务商指南列出了 Ollama、vLLM、LM Studio、oMLX 和 Rapid-MLX 的预设。",
        "bullets": [
          "据 README，可连接 Codex、Claude Code、Claude Desktop 和 Grok Build，其他工具通过托管配置或自定义基础 URL 接入。",
          "用一条 npm 命令安装（需要 Node 18 或更高版本），或使用仍标注为 beta 的桌面应用。",
          "免费，采用 MIT 许可证；模型用量由你选择的服务商计费。",
          "列出 40 多个内置服务商，以及任何 OpenAI 兼容端点。"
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
        "label": "安装 opencodex 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "opencodex 是什么？",
        "anchor": "what-is-opencodex"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "配置要求",
        "anchor": "requirements"
      },
      {
        "label": "上手步骤",
        "anchor": "getting-started"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "来源已证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "隐私与网络使用",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人",
        "anchor": "who-should-use"
      },
      {
        "label": "我们未能核实的内容",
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
            "text": "opencodex 是运行在你自己电脑上的免费网关，让 Codex、Claude Code 等编程工具使用众多服务商的模型。"
          },
          {
            "type": "plain-terms",
            "text": "你安装它，在网页仪表板里添加服务商，再让编程工具指向它；网关会把每个请求转换成该服务商所需的格式。"
          }
        ],
        "items": [
          "维护情况：版本 2.100.40 于 2026年12月30日发布，仓库创建于 2026年6月18日，因此更新非常活跃，但仅有约六个月历史；不适用“项目已停更”警告。",
          "许可证：据 GitHub 仓库为 MIT。",
          "数据流向：请求发往你配置的服务商；据开发方说明，使用本地服务器时不会发往云端服务商。",
          "安装包：据 README，桌面应用为 beta，Windows 安装包尚未代码签名。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、测试或评测 opencodex。下文关于质量、路由和隐私的说法均来自项目方。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 opencodex 之前",
        "content": "**opencodex 只转发请求、不运行模型，并且可能上报匿名使用数据；首次启动前请先了解这两点。**",
        "items": [
          "快速安装时看不到的内容：据[安装指南](https://opencodex.me/zh-cn/getting-started/installation/)，opencodex 位于 OpenAI Codex 之前，需要服务商账号或 API 密钥；本地模型需要另外的本地服务器，[服务商指南](https://opencodex.me/zh-cn/guides/providers/)提供 Ollama、vLLM、LM Studio、oMLX 和 Rapid-MLX 的预设。",
          "离开设备的数据：据[遥测指南](https://opencodex.me/zh-cn/guides/telemetry/)，在你看到提示且未拒绝后，会发送每日一次的匿名使用报告；其中从不包含提示词、密钥或文件路径，你可以关闭。",
          "注意：Windows 安装包尚未代码签名，网站还警告说，部分服务商可能会限制流量经第三方代理转发的账号，请查看各服务商的条款。",
          "替代方案：[CC Switch](/zh/power-local-llm/cc-switch-review)、[LiteLLM](/zh/power-local-llm/litellm-review) 或 [LLM Router](/zh/power-local-llm/llm-router-review)。",
          "本页的补充：把本地与云端的区别、数据流向和安装限制汇总在一处。"
        ]
      },
      "overview": {
        "id": "what-is-opencodex",
        "title": "opencodex 是什么？",
        "content": [
          "**opencodex 是面向 AI 编程工具的本地网关和仪表板。** 据 README，它接受 Responses、Chat Completions 和 Anthropic Messages 三种 API，并把每个请求转换成你的服务商所用的格式。网站称它是独立的社区项目，与 OpenAI、Anthropic 等服务商无关联，也未获其认可。",
          "它监听 localhost，默认端口为 10100，并提供用于管理服务商、模型和账号的网页仪表板。代码位于 [lidge-jun/opencodex](https://github.com/lidge-jun/opencodex)，文档位于 [opencodex.me](https://opencodex.me/zh-cn/)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**opencodex 可用一条 npm 命令安装，也可作为桌面应用从 GitHub 发布页下载。**"
        ],
        "columns": [
          "选项",
          "下载或链接"
        ],
        "rows": [
          {
            "选项": "终端（macOS、Linux、Windows）",
            "下载或链接": "`npm install -g --allow-scripts=bun @bitkyc08/opencodex`，然后运行 `ocx start`"
          },
          {
            "选项": "Mac（macOS 13 或更高）",
            "下载或链接": "[OpenCodex-2.100.40-macos.dmg](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-macos.dmg)，Apple Silicon 和 Intel，beta"
          },
          {
            "选项": "Windows（x64）",
            "下载或链接": "[OpenCodex-2.100.40-windows-x64.msi](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-windows-x64.msi)，beta"
          },
          {
            "选项": "Linux（x86_64）",
            "下载或链接": "[OpenCodex-2.100.40-linux-x86_64.AppImage](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-x86_64.AppImage) 或 [OpenCodex-2.100.40-linux-amd64.deb](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-amd64.deb)"
          },
          {
            "选项": "价格",
            "下载或链接": "免费（MIT）；用量由你添加的服务商计费"
          },
          {
            "选项": "官方网站",
            "下载或链接": "[opencodex.me](https://opencodex.me/zh-cn/)"
          },
          {
            "选项": "源代码",
            "下载或链接": "[github.com/lidge-jun/opencodex](https://github.com/lidge-jun/opencodex)"
          },
          {
            "选项": "隐私政策",
            "下载或链接": "未找到独立页面；参见[遥测指南](https://opencodex.me/zh-cn/guides/telemetry/)"
          }
        ],
        "note": "核查的版本：2.100.40，据 GitHub 发布页面于 2026年12月30日发布，是核查时最新的上游更新。README 称 Windows 代码签名正在逐步推行；在某个版本完成签名之前，SmartScreen 会提示一次：选择“更多信息”，再选“仍要运行”。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "配置要求",
        "content": [
          "**opencodex 本身要求不多；硬件取决于你转发到的模型。**"
        ],
        "columns": [
          "项目",
          "来源的说明"
        ],
        "rows": [
          {
            "项目": "Node.js",
            "来源的说明": "npm 安装需要 Node 18 或更高版本；桌面应用既不需要 Node 也不需要 Bun"
          },
          {
            "项目": "系统",
            "来源的说明": "macOS 13 或更高、Windows x64 和 Linux；Linux 桌面安装包仅提供 x86_64"
          },
          {
            "项目": "服务商",
            "来源的说明": "服务商账号、API 密钥，或 OpenAI 兼容的本地服务器"
          },
          {
            "项目": "客户端工具",
            "来源的说明": "安装指南提到 OpenAI Codex；其他工具通过托管配置或自定义基础 URL 连接"
          },
          {
            "项目": "硬件",
            "来源的说明": "未说明 opencodex 本身的要求；本地模型需要自己的硬件"
          }
        ],
        "note": "运行本地模型需要另外的服务器，例如 Ollama、LM Studio 或 vLLM；opencodex 只负责把请求转发过去。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "上手步骤",
        "content": [
          "**以下步骤依据项目的 README 和安装指南。**"
        ],
        "numberedItems": [
          {
            "title": "安装网关",
            "whyItMatters": "在 Node 18 或更高版本下运行下载表中的 npm 命令，或下载适合你系统的桌面应用。"
          },
          {
            "title": "启动",
            "whyItMatters": "运行 `ocx start`；代理和仪表板默认在 localhost:10100 打开。"
          },
          {
            "title": "添加服务商",
            "whyItMatters": "在仪表板中选择内置服务商，或用 Custom 接入任何 OpenAI 兼容端点；本地模型则填写本地服务器的地址，密钥通常留空。"
          },
          {
            "title": "连接你的工具",
            "whyItMatters": "在 Route 页面打开 Codex 开关，或运行 `ocx claude` 使用 Claude Code；其他工具使用基础 URL `http://localhost:10100/v1`。"
          },
          {
            "title": "决定是否开启遥测",
            "whyItMatters": "阅读仪表板里的提示；运行 `ocx telemetry disable` 可关闭上报。"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "content": [
          "**README 和文档中的用法。**"
        ],
        "items": [
          "用 `ocx claude` 经网关启动 Claude Code，并选择转发的模型。",
          "创建组合并请求 `combo/<id>`：遇到可重试的失败时会尝试下一个目标。",
          "在 Codex 中把转发的模型固定为子代理。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**来自 README 和文档。**"
        ],
        "items": [
          "为改设置而再次运行 `ocx init`：已有配置会保留；请用 `ocx config` 或控制面板。",
          "未设置客户端 API 密钥或共享令牌就绑定到 127.0.0.1 以外。",
          "PATH 中排在前面的是旧版 `ocx`：用 `ocx doctor` 检查。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下内容均来自 README 或文档网站。**"
        ],
        "items": [
          "**众多服务商。** 40 多个内置服务商，以及任何 OpenAI 兼容端点，通过 Anthropic Messages、Google Gemini、Azure、OpenAI Responses 和 Chat Completions 适配器实现。",
          "**本地预设。** 内置 Ollama、vLLM、LM Studio、oMLX 和 Rapid-MLX 的地址；其他支持 Chat Completions 的服务器使用 Custom 选项。",
          "**Combo。** 一个虚拟模型名称，可在多个服务商之间故障转移或加权轮询。",
          "**子代理。** 转发的模型可在 Codex 中固定为子代理。",
          "**仪表板。** 显示服务商、登录状态、模型选择和实时请求日志。",
          "**账号池（可选）。** README 在 Advanced usage 中介绍了 ChatGPT 账号池，并表示不赞成用额外账号绕过服务商的限制；遵守各服务商条款的责任在你。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与网络使用",
        "content": [
          "**据遥测指南，只有在你看到提示且没有拒绝之后，opencodex 才会发送每日一次的匿名使用报告。** 指南列出的内容包括版本、操作系统、安装渠道、请求数和错误数、按服务商类型和模型系列统计的 token 总量，以及活跃分钟数，并称提示词、回复、API 密钥、账号信息、主机名和文件路径从不包含在内。可通过 `ocx telemetry disable`、`OCX_TELEMETRY=0`、`DO_NOT_TRACK=1`、仪表板开关或 Windows 安装程序中的复选框关闭，据 README，该复选框默认勾选。",
          "请求发往你配置的服务商：使用云端服务商时，你的提示词和代码会发往该服务商；使用本地服务器时，开发方称不会发往云端服务商。网关默认绑定 127.0.0.1，README 称绑定到非回环地址需要客户端 API 密钥或共享令牌。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发方的说明，也没有找到独立的隐私政策页面。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**使用 Codex 或 Claude Code 的开发者**，想在不更换工具的情况下试用其他服务商的模型，正如 README 所述。",
          "**使用 Ollama、LM Studio 或 vLLM 的用户**，希望编程工具通过同一个本地地址访问这些模型。",
          "**能接受快速迭代的开源项目的团队**，并愿意阅读遥测提示和各服务商的条款。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**服务商条款。** 网站警告说，部分服务商可能限制经第三方代理转发的账号。",
          "**遥测。** 发送什么、不发送什么来自开发方的指南，未在网络流量中核实。",
          "**Windows 签名。** 代码签名的推行是开发方的说法；某个具体版本是否已签名，我们没有核实。",
          "**桌面应用。** 桌面应用标注为 beta。"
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
            "应用": "[CC Switch](/zh/power-local-llm/cc-switch-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "切换 AI 编程工具服务商的桌面管理器，可选本地路由和故障转移"
          },
          {
            "应用": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "Freemium / MIT",
            "主要区别": "通用的 OpenAI 兼容网关，支持 100 多个服务商 API，带路由和成本跟踪"
          },
          {
            "应用": "[LLM Router](/zh/power-local-llm/llm-router-review)",
            "平台": "Linux，自托管",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "自托管网关，把 Ollama、vLLM 和云端 API 放在同一个端点之后"
          }
        ],
        "note": "选择前请在各应用自己的页面核对当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "opencodex 能使用运行在我自己电脑上的模型吗？",
            "a": "可以，通过本地的 OpenAI 兼容服务器。服务商指南列出了 Ollama、vLLM、LM Studio、oMLX 和 Rapid-MLX 的预设；opencodex 本身不运行也不下载模型。"
          },
          {
            "q": "它能配合 Claude Code 使用吗？",
            "a": "据 README 可以：`ocx claude` 会通过网关启动 Claude Code，转发的模型会出现在它的模型选择器里。回答来自你所选的服务商和模型。"
          },
          {
            "q": "能从另一台电脑访问它吗？",
            "a": "默认绑定 127.0.0.1。README 称绑定到非回环地址需要客户端 API 密钥或共享令牌，其 Docker 配置同样默认使用 127.0.0.1。"
          },
          {
            "q": "opencodex 的最新版本是什么？",
            "a": "GitHub 上的最新发布是 [v2.100.40](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40)，发布于 2026年12月30日。核查日期：2027年1月1日。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "opencodex 是一款免费、采用 MIT 许可证的网关，据其 README，它让 Codex、Claude Code、Claude Desktop 和 Grok Build 能使用众多服务商的模型，包括 Ollama 等本地服务器，而且更新非常频繁。不足之处在于：它自身不运行模型，需要你配置服务商；匿名使用上报在显示提示后默认开启，除非你拒绝；Windows 安装包尚未代码签名，桌面应用仍是 beta，关于质量和隐私的说法全部来自项目方。它适合已经在用这些工具、想要一个本地路由入口的开发者；想找能独立运行模型的应用的读者，应改看本地运行时。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub 上的 opencodex](https://github.com/lidge-jun/opencodex) — README、MIT 许可证、平台和赞助商，核查于 2026年12月25日。",
          "[opencodex v2.100.40 发布页](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40) — 发布日期和安装包文件。",
          "[opencodex.me](https://opencodex.me/zh-cn/) — 产品页面和文档，核查于 2026年12月25日。",
          "[安装指南](https://opencodex.me/zh-cn/getting-started/installation/)和[服务商指南](https://opencodex.me/zh-cn/guides/providers/) — 要求和本地预设。",
          "[遥测指南](https://opencodex.me/zh-cn/guides/telemetry/) — 发送内容、默认值和关闭方法。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[CC Switch 点评](/zh/power-local-llm/cc-switch-review) — AI 编程工具服务商的桌面管理器。",
          "[LiteLLM 点评](/zh/power-local-llm/litellm-review) — 面向众多服务商 API 的通用网关。",
          "[LLM Router 点评](/zh/power-local-llm/llm-router-review) — 面向本地和云端模型的自托管网关。",
          "[Codex CLI 点评](/zh/power-local-llm/codex-cli-review) — opencodex 所转发的编程代理。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "title": "opencodex 리뷰: Codex에서 다른 모델 쓰기",
    "seoTitle": "opencodex 리뷰: Codex에서 다른 모델 쓰기",
    "intro": "opencodex는 MIT 라이선스의 게이트웨이로, 내 컴퓨터에서 실행되며 Codex, Claude Code, Claude Desktop, Grok Build 같은 코딩 도구와 선택한 모델 제공업체 사이에 놓입니다. 이 글은 2027년 1월 1일 기준으로 확인한 프로젝트의 README, 문서 사이트, v2.100.40 릴리스를 반영합니다.",
    "metaDescription": "opencodex 리뷰: 여러 제공업체와 로컬 서버를 Codex·Claude Code에 연결하는 무료 MIT 게이트웨이. 장애 전환, 설정, 원격 측정.",
    "twitterDescription": "opencodex 리뷰: 여러 제공업체와 장애 전환을 지원하는 Codex·Claude Code용 로컬 게이트웨이.",
    "audience": "Codex나 Claude Code를 쓰면서 opencodex에 무엇이 필요한지, 무엇을 외부로 보내는지, 어떻게 설치하는지, 출처가 확인하지 못한 주장이 무엇인지 알고 싶은 개발자.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "opencodex 리뷰",
    "targetKeywords": [
      "opencodex 리뷰",
      "opencodex ocx",
      "codex 다른 모델",
      "claude code 로컬 게이트웨이",
      "opencodex ollama",
      "opencodex 텔레메트리",
      "opencodex cc switch 비교"
    ],
    "leadAnswerBlock": "**opencodex는 내 컴퓨터의 게이트웨이를 통해 Codex와 Claude Code가 여러 제공업체의 모델을 쓰게 하며, 콤보로 모델 간 장애 전환도 지원합니다.** MIT 라이선스의 무료 도구이며 최신 버전은 2.100.40(2026년 12월 30일)입니다. 자체적으로 모델을 실행하지 않으므로 제공업체 계정, API 키, 로컬 모델 서버 중 하나가 필요합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "opencodex는 AI 모델을 내 컴퓨터에서 실행합니까?",
        "answer": "아닙니다. opencodex는 여러 제공업체의 모델을 Codex와 Claude Code에 연결하는 게이트웨이이며 콤보로 장애 전환을 지원합니다. opencodex는 내 컴퓨터에서 요청을 변환해 추가한 제공업체로 전달하는 게이트웨이입니다. 로컬 OpenAI 호환 서버를 지정했을 때만 모델이 로컬에서 실행되며, 제공업체 가이드에는 Ollama, vLLM, LM Studio, oMLX, Rapid-MLX 프리셋이 나와 있습니다.",
        "bullets": [
          "README에 따르면 Codex, Claude Code, Claude Desktop, Grok Build를 연결하고, 다른 도구는 관리형 설정이나 사용자 지정 기본 URL로 연결합니다.",
          "npm 명령 한 줄(Node 18 이상) 또는 아직 베타로 표시된 데스크톱 앱으로 설치합니다.",
          "무료이며 MIT 라이선스입니다. 모델 사용 요금은 선택한 제공업체가 청구합니다.",
          "40개 이상의 내장 제공업체와 모든 OpenAI 호환 엔드포인트를 나열합니다."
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
        "label": "opencodex를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "opencodex란?",
        "anchor": "what-is-opencodex"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "필요한 사양",
        "anchor": "requirements"
      },
      {
        "label": "시작하는 방법",
        "anchor": "getting-started"
      },
      {
        "label": "사용 예",
        "anchor": "usage"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "개인정보 보호와 네트워크 사용",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 제품과 대안",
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
            "text": "opencodex는 내 컴퓨터에서 실행되는 무료 게이트웨이로, Codex와 Claude Code 같은 코딩 도구가 여러 제공업체의 모델을 쓰게 해 줍니다."
          },
          {
            "type": "plain-terms",
            "text": "설치한 뒤 웹 대시보드에서 제공업체를 추가하고 코딩 도구가 게이트웨이를 가리키게 하면, 게이트웨이가 각 요청을 해당 제공업체가 요구하는 형식으로 변환합니다."
          }
        ],
        "items": [
          "유지보수: 버전 2.100.40는 2026년 12월 30일에 공개됐고 저장소는 2026년 6월 18일에 만들어졌습니다. 매우 활발하지만 약 6개월 된 프로젝트이며, 방치 프로젝트 경고는 해당되지 않습니다.",
          "라이선스: GitHub 저장소 기준 MIT입니다.",
          "데이터 흐름: 요청은 설정한 제공업체로 갑니다. 로컬 서버를 쓰면 개발 측 설명에 따라 클라우드 제공업체로는 전송되지 않습니다.",
          "설치 파일: README에 따르면 데스크톱 앱은 베타이고 Windows 설치 파일은 아직 코드 서명이 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 opencodex를 설치하거나 테스트하거나 벤치마크하지 않았습니다. 아래의 품질, 라우팅, 개인정보 관련 설명은 프로젝트 자체의 주장입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "opencodex를 설치하기 전에",
        "content": "**opencodex는 요청을 중계할 뿐 모델을 실행하지 않으며 익명 사용량을 보고할 수 있으므로, 처음 실행하기 전에 두 가지를 확인하십시오.**",
        "items": [
          "빠른 설치만으로는 알 수 없는 점: [설치 가이드](https://opencodex.me/ko/getting-started/installation/)에 따르면 opencodex는 OpenAI Codex 앞에 놓이며 제공업체 계정이나 API 키가 필요합니다. 로컬 모델에는 별도의 로컬 서버가 필요하고, Ollama, vLLM, LM Studio, oMLX, Rapid-MLX 프리셋은 [제공업체 가이드](https://opencodex.me/ko/guides/providers/)에 있습니다.",
          "기기 밖으로 나가는 데이터: [텔레메트리 가이드](https://opencodex.me/ko/guides/telemetry/)에 따르면 알림을 보고 거부하지 않으면 익명 일일 사용 보고서가 전송됩니다. 프롬프트, 키, 파일 경로는 포함되지 않으며 끌 수 있습니다.",
          "주의: Windows 설치 파일은 아직 코드 서명이 없고, 일부 제공업체가 제3자 프록시를 거치는 계정을 제한할 수 있다고 사이트가 경고하므로 각 제공업체의 약관을 확인하십시오.",
          "대안: [CC Switch](/ko/power-local-llm/cc-switch-review), [LiteLLM](/ko/power-local-llm/litellm-review), [LLM Router](/ko/power-local-llm/llm-router-review).",
          "이 페이지가 더하는 것: 로컬과 클라우드의 구분, 데이터 흐름, 설치 제한을 한곳에 모았습니다."
        ]
      },
      "overview": {
        "id": "what-is-opencodex",
        "title": "opencodex란?",
        "content": [
          "**opencodex는 AI 코딩 도구를 위한 로컬 게이트웨이이자 대시보드입니다.** README에 따르면 Responses, Chat Completions, Anthropic Messages API를 받아 각 요청을 제공업체가 쓰는 형식으로 변환합니다. 사이트는 OpenAI, Anthropic 등 제공업체와 무관하며 승인도 받지 않은 독립 커뮤니티 프로젝트라고 설명합니다.",
          "localhost에서 대기하며 기본 포트는 10100이고, 제공업체·모델·계정을 관리하는 웹 대시보드가 있습니다. 코드는 [lidge-jun/opencodex](https://github.com/lidge-jun/opencodex), 문서는 [opencodex.me](https://opencodex.me/ko/)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**opencodex는 npm 명령 한 줄 또는 GitHub 릴리스의 데스크톱 앱으로 설치합니다.**"
        ],
        "columns": [
          "옵션",
          "다운로드 또는 링크"
        ],
        "rows": [
          {
            "옵션": "터미널(macOS, Linux, Windows)",
            "다운로드 또는 링크": "`npm install -g --allow-scripts=bun @bitkyc08/opencodex` 실행 후 `ocx start`"
          },
          {
            "옵션": "Mac(macOS 13 이상)",
            "다운로드 또는 링크": "[OpenCodex-2.100.40-macos.dmg](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-macos.dmg), Apple Silicon 및 Intel, 베타"
          },
          {
            "옵션": "Windows(x64)",
            "다운로드 또는 링크": "[OpenCodex-2.100.40-windows-x64.msi](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-windows-x64.msi), 베타"
          },
          {
            "옵션": "Linux(x86_64)",
            "다운로드 또는 링크": "[OpenCodex-2.100.40-linux-x86_64.AppImage](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-x86_64.AppImage) 또는 [OpenCodex-2.100.40-linux-amd64.deb](https://github.com/lidge-jun/opencodex/releases/download/v2.100.40/OpenCodex-2.100.40-linux-amd64.deb)"
          },
          {
            "옵션": "가격",
            "다운로드 또는 링크": "무료(MIT). 사용 요금은 추가한 제공업체가 청구합니다"
          },
          {
            "옵션": "웹사이트",
            "다운로드 또는 링크": "[opencodex.me](https://opencodex.me/ko/)"
          },
          {
            "옵션": "소스 코드",
            "다운로드 또는 링크": "[github.com/lidge-jun/opencodex](https://github.com/lidge-jun/opencodex)"
          },
          {
            "옵션": "개인정보 처리방침",
            "다운로드 또는 링크": "별도 페이지를 찾지 못했습니다. [텔레메트리 가이드](https://opencodex.me/ko/guides/telemetry/)를 참고하십시오"
          }
        ],
        "note": "확인한 버전: 2.100.40. GitHub 릴리스 페이지에 따르면 2026년 12월 30일에 공개됐으며, 확인 시점의 최신 업스트림 업데이트입니다. README에 따르면 Windows 코드 서명이 순차적으로 도입 중이며, 서명되지 않은 릴리스에서는 SmartScreen이 한 번 확인을 요청합니다. 추가 정보를 선택한 뒤 실행을 선택하십시오."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "필요한 사양",
        "content": [
          "**opencodex 자체의 요구 사항은 적고, 하드웨어는 중계 대상 모델이 결정합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "Node.js",
            "출처의 설명": "npm 설치에는 Node 18 이상이 필요하며, 데스크톱 앱에는 Node도 Bun도 필요 없습니다"
          },
          {
            "항목": "시스템",
            "출처의 설명": "macOS 13 이상, Windows x64, Linux. Linux 데스크톱 파일은 x86_64만 제공됩니다"
          },
          {
            "항목": "제공업체",
            "출처의 설명": "제공업체 계정, API 키 또는 OpenAI 호환 로컬 서버"
          },
          {
            "항목": "클라이언트 도구",
            "출처의 설명": "설치 가이드는 OpenAI Codex를 언급하며, 다른 도구는 관리형 설정이나 사용자 지정 기본 URL로 연결합니다"
          },
          {
            "항목": "하드웨어",
            "출처의 설명": "opencodex 자체의 요구 사항은 나와 있지 않으며, 로컬 모델에는 그 모델용 하드웨어가 필요합니다"
          }
        ],
        "note": "로컬 모델을 실행하려면 Ollama, LM Studio, vLLM 같은 별도 서버가 필요합니다. opencodex는 요청을 그쪽으로 전달할 뿐입니다."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "시작하는 방법",
        "content": [
          "**아래 단계는 프로젝트의 README와 설치 가이드를 따랐습니다.**"
        ],
        "numberedItems": [
          {
            "title": "게이트웨이 설치",
            "whyItMatters": "Node 18 이상에서 다운로드 표의 npm 명령을 실행하거나, 사용하는 시스템용 데스크톱 앱을 내려받습니다."
          },
          {
            "title": "시작",
            "whyItMatters": "`ocx start`를 실행합니다. 프록시와 대시보드가 기본적으로 localhost:10100에서 열립니다."
          },
          {
            "title": "제공업체 추가",
            "whyItMatters": "대시보드에서 내장 제공업체를 고르거나, OpenAI 호환 엔드포인트라면 Custom을 선택합니다. 로컬 모델은 로컬 서버 주소를 입력하며 키는 보통 비워 둡니다."
          },
          {
            "title": "도구 연결",
            "whyItMatters": "Route 페이지에서 Codex 스위치를 켜거나 Claude Code는 `ocx claude`를 실행합니다. 다른 도구는 기본 URL `http://localhost:10100/v1`을 사용합니다."
          },
          {
            "title": "텔레메트리 결정",
            "whyItMatters": "대시보드의 알림을 읽으십시오. `ocx telemetry disable`로 전송을 끌 수 있습니다."
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예",
        "content": [
          "**README와 문서에 나온 용도입니다.**"
        ],
        "items": [
          "`ocx claude`로 게이트웨이를 거쳐 Claude Code를 실행하고 중계 모델을 고릅니다.",
          "콤보를 만들고 `combo/<id>`를 요청하면 재시도 가능한 실패 뒤에 다음 대상을 시도합니다.",
          "중계 모델을 Codex의 서브에이전트로 고정합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": [
          "**README와 문서 내용입니다.**"
        ],
        "items": [
          "설정을 바꾸려고 `ocx init`을 다시 실행: 기존 설정이 유지됩니다. `ocx config`나 대시보드를 쓰세요.",
          "클라이언트 API 키나 공유 토큰 없이 127.0.0.1 밖으로 바인딩.",
          "PATH 앞쪽에 오래된 `ocx`가 있음: `ocx doctor`로 확인하세요."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 내용은 모두 README 또는 문서 사이트에서 가져왔습니다.**"
        ],
        "items": [
          "**다양한 제공업체.** 40개 이상의 내장 제공업체와 모든 OpenAI 호환 엔드포인트를 Anthropic Messages, Google Gemini, Azure, OpenAI Responses, Chat Completions 어댑터로 지원합니다.",
          "**로컬 프리셋.** Ollama, vLLM, LM Studio, oMLX, Rapid-MLX 주소가 내장되어 있고, Chat Completions를 지원하는 다른 서버는 Custom 옵션을 씁니다.",
          "**Combo.** 하나의 가상 모델 이름으로 여러 제공업체에 걸쳐 장애 조치 또는 가중 라운드 로빈을 수행합니다.",
          "**서브에이전트.** 중계한 모델을 Codex의 서브에이전트로 고정할 수 있습니다.",
          "**대시보드.** 제공업체, 로그인 상태, 모델 선택, 실시간 요청 로그를 보여 줍니다.",
          "**계정 풀(선택).** README는 Advanced usage에서 ChatGPT 계정 풀을 설명하며, 제공업체 한도를 우회하려고 추가 계정을 쓰는 것은 권장하지 않는다고 밝힙니다. 각 제공업체의 약관을 지킬 책임은 사용자에게 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보 보호와 네트워크 사용",
        "content": [
          "**텔레메트리 가이드에 따르면 opencodex는 알림을 보고 거부하지 않은 뒤에만 익명 일일 사용 보고서를 보냅니다.** 가이드에는 버전, 운영체제, 설치 채널, 요청 및 오류 횟수, 제공업체 유형과 모델 계열별 토큰 합계, 활성 시간(분)이 나열되어 있으며, 프롬프트, 응답, API 키, 계정 정보, 호스트 이름, 파일 경로는 포함되지 않는다고 합니다. `ocx telemetry disable`, `OCX_TELEMETRY=0`, `DO_NOT_TRACK=1`, 대시보드 스위치 또는 Windows 설치 프로그램의 체크박스(README에 따르면 기본으로 선택됨)로 끌 수 있습니다.",
          "요청은 설정한 제공업체로 갑니다. 클라우드 제공업체를 쓰면 프롬프트와 코드가 그 제공업체로 전송되고, 로컬 서버를 쓰면 개발 측은 클라우드 제공업체로 전송되지 않는다고 설명합니다. 게이트웨이는 기본적으로 127.0.0.1에 바인딩되며, README에 따르면 루프백이 아닌 주소에 바인딩하려면 클라이언트 API 키나 공유 토큰이 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발 측의 설명이며, 별도의 개인정보 처리방침 페이지는 찾지 못했습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**Codex나 Claude Code를 쓰는 개발자**로, README가 설명하듯 도구를 바꾸지 않고 다른 제공업체의 모델을 써 보려는 경우.",
          "**Ollama, LM Studio, vLLM을 쓰는 사용자**로, 코딩 도구가 하나의 로컬 주소로 그 모델에 접근하게 하려는 경우.",
          "**빠르게 바뀌는 오픈소스 프로젝트를 감수할 수 있는 팀**으로, 텔레메트리 알림과 각 제공업체의 약관을 읽을 경우."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**제공업체 약관.** 일부 제공업체가 제3자 프록시 뒤의 계정을 제한할 수 있다고 사이트가 경고합니다.",
          "**텔레메트리.** 무엇을 보내고 보내지 않는지는 개발 측 가이드에서 나온 것이며 네트워크 트래픽으로 확인하지 않았습니다.",
          "**Windows 서명.** 코드 서명 도입은 개발 측의 설명이며, 특정 릴리스가 서명되었는지는 확인하지 않았습니다.",
          "**데스크톱 앱.** 데스크톱 앱은 베타로 표시되어 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[CC Switch](/ko/power-local-llm/cc-switch-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "AI 코딩 도구의 제공업체를 전환하는 데스크톱 관리 도구. 로컬 라우팅과 장애 조치는 선택 사항"
          },
          {
            "앱": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "프리미엄 / MIT",
            "핵심 차이": "100개 이상의 제공업체 API를 위한 범용 OpenAI 호환 게이트웨이, 라우팅과 비용 추적 포함"
          },
          {
            "앱": "[LLM Router](/ko/power-local-llm/llm-router-review)",
            "플랫폼": "Linux, 셀프 호스팅",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "Ollama, vLLM, 클라우드 API를 하나의 엔드포인트 뒤에 두는 셀프 호스팅 게이트웨이"
          }
        ],
        "note": "선택하기 전에 각 앱 자체 페이지에서 현재 가격, 라이선스, 플랫폼을 비교하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "opencodex는 내 컴퓨터에서 실행되는 모델을 쓸 수 있습니까?",
            "a": "예, 로컬 OpenAI 호환 서버를 통해 가능합니다. 제공업체 가이드에 Ollama, vLLM, LM Studio, oMLX, Rapid-MLX 프리셋이 있으며, opencodex 자체는 모델을 실행하거나 내려받지 않습니다."
          },
          {
            "q": "Claude Code와 함께 쓸 수 있습니까?",
            "a": "README에 따르면 가능합니다. `ocx claude`가 게이트웨이를 거쳐 Claude Code를 실행하고, 중계한 모델이 모델 선택기에 나타납니다. 답변은 선택한 제공업체와 모델에서 옵니다."
          },
          {
            "q": "다른 컴퓨터에서 접속할 수 있습니까?",
            "a": "기본적으로 127.0.0.1에 바인딩됩니다. README에 따르면 루프백이 아닌 주소에 바인딩하려면 클라이언트 API 키나 공유 토큰이 필요하며, Docker 구성도 기본값은 127.0.0.1입니다."
          },
          {
            "q": "opencodex의 최신 버전은 무엇입니까?",
            "a": "GitHub의 최신 릴리스는 [v2.100.40](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40)이며 2026년 12월 30일에 공개됐습니다. 2027년 1월 1일에 확인했습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "opencodex는 README에 따르면 Codex, Claude Code, Claude Desktop, Grok Build가 Ollama 같은 로컬 서버를 포함해 여러 제공업체의 모델을 쓰게 해 주는 무료 MIT 라이선스 게이트웨이이며, 업데이트도 매우 잦습니다. 반면 자체적으로 모델을 실행하지 않고, 설정한 제공업체가 필요하며, 익명 사용량 보고는 알림 후 거부하지 않으면 켜져 있고, Windows 설치 파일은 아직 코드 서명이 없으며, 데스크톱 앱은 베타이고, 품질과 개인정보에 관한 설명은 모두 프로젝트 자체의 주장입니다. 이미 이런 도구를 쓰면서 하나의 로컬 중계 지점을 원하는 개발자에게 알맞습니다. 단독으로 모델을 실행하는 앱을 찾는다면 로컬 런타임을 살펴보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub의 opencodex](https://github.com/lidge-jun/opencodex) — README, MIT 라이선스, 플랫폼, 후원사. 2026년 12월 25일에 확인했습니다.",
          "[opencodex v2.100.40 릴리스](https://github.com/lidge-jun/opencodex/releases/tag/v2.100.40) — 공개일과 설치 파일.",
          "[opencodex.me](https://opencodex.me/ko/) — 제품 페이지와 문서. 2026년 12월 25일에 확인했습니다.",
          "[설치 가이드](https://opencodex.me/ko/getting-started/installation/)와 [제공업체 가이드](https://opencodex.me/ko/guides/providers/) — 요구 사항과 로컬 프리셋.",
          "[텔레메트리 가이드](https://opencodex.me/ko/guides/telemetry/) — 전송 내용, 기본값, 해제 방법."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[CC Switch 리뷰](/ko/power-local-llm/cc-switch-review) — AI 코딩 도구 제공업체를 위한 데스크톱 관리 도구.",
          "[LiteLLM 리뷰](/ko/power-local-llm/litellm-review) — 여러 제공업체 API를 위한 범용 게이트웨이.",
          "[LLM Router 리뷰](/ko/power-local-llm/llm-router-review) — 로컬 및 클라우드 모델을 위한 셀프 호스팅 게이트웨이.",
          "[Codex CLI 리뷰](/ko/power-local-llm/codex-cli-review) — opencodex가 중계하는 코딩 에이전트.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  }
}
