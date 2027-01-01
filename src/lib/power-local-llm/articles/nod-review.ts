// Nod Review: a personal agent that asks before it acts
// Slug: nod-review
// Companion to: hermes-agent-review, agent-zero-review, browser-use-review
// Sources (first read 2026-12-25, re-read 2027-01-01, no hands-on testing): github.com/n8n-io/nod (README, Apache-2.0, nod-v0.11.4 release and assets),
// nod.n8n.io/docs (what-is-nod, install-desktop, trust/privacy, connect/local-models, connect/models, use/browser, trust/approvals),
// n8n.io/legal/privacy, n8n.io/imprint (n8n GmbH, Berlin), n8n.io/legal/nod-terms-of-use (governing law England and Wales: conflicting country, so no HQ flag).
// Free app, no vendor prices: no currency note. Flagged to the owner: documented experimental Claude-plan sign-in and ChatGPT sign-in, and CAPTCHA attempts in the browser.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://nod.n8n.io",
    "nugget": {
      "angle": "asks before it sends, posts or deletes anything you did not ask for",
      "fact": "The docs say Nod is designed to check with you before it sends, posts or deletes anything you did not ask for; an AI model makes the call, and Vault fills saved secrets without returning them to the model.",
      "sourceUrl": "https://nod.n8n.io/docs/get-started/what-is-nod/",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nod Review: A Personal Agent That Asks Before It Acts",
    "seoTitle": "Nod Review: A Personal Agent That Asks Before It Acts",
    "intro": "Nod comes from the team behind n8n. It has its own Linux workspace and browser, connects to apps such as Gmail and Slack, runs scheduled tasks and checks with you before consequential actions. This review covers setup, local models, privacy and alternatives, based on desktop 0.11.4 of 24 December 2026.",
    "metaDescription": "Nod review: free Apache-2.0 agent by n8n with its own browser and Linux workspace. It asks before unrequested sends or deletes. Setup and local models.",
    "twitterDescription": "Nod review: free Apache-2.0 agent by n8n with its own browser and Linux workspace. It asks before unrequested sends or deletes. Setup and local models.",
    "audience": "People who want a personal agent that runs on their own computer and need to know what leaves it, which models work, how mature it is and what it costs.",
    "readTime": "8 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Nod review",
    "targetKeywords": [
      "nod review",
      "nod n8n personal agent",
      "nod ai agent",
      "open source personal ai agent",
      "nod local model ollama",
      "nod desktop app"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows 11 PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nod is a free, Apache-2.0 personal agent by n8n that works in its own browser and Linux workspace and is designed to ask before it sends, posts or deletes anything you did not ask for.** Per its documentation, saved passwords are filled on websites without being returned to the model. It runs on your computer or your server, with a cloud model you choose or a local one such as Ollama.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes Nod different?",
        "answer": "Nod does errands in its own browser and workspace and is designed to check with you before it sends, posts or deletes anything you did not ask for. Per its privacy page, passwords saved in its Vault are filled without being returned to the model.",
        "bullets": [
          "Free and open source; you pay your own model provider, or nothing with a local model.",
          "Desktop app for macOS, Windows 11 and a Linux preview; also runs from source or on a server.",
          "A local model needs tool calls and at least 64,000 tokens of context.",
          "The maker calls it an early research preview, so expect rough edges."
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
        "label": "What Is Nod?",
        "anchor": "what-is-nod"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Nod",
        "anchor": "how-to-set-up"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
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
        "label": "Privacy and Network Use",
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
            "text": "Nod is an open-source personal agent that works in its own browser and Linux workspace on your computer, connects to your apps and asks before acting."
          },
          {
            "type": "plain-terms",
            "text": "You chat with Nod in the app, Telegram or WhatsApp, connect a model and apps such as Gmail or Slack, and it does errands like drafting replies or filling forms, pausing for your approval."
          }
        ],
        "items": [
          "Maintenance: desktop 0.11.4 was released on 24 December 2026 and the repository has commits from 31 December 2026; it was created on 25 September 2026.",
          "License: Apache-2.0, per the repository.",
          "Cost: free; you bring and pay for your own model provider.",
          "Models: OpenAI, Anthropic, Gemini and 20+ other providers, or a local OpenAI-compatible server such as Ollama.",
          "Maker: n8n GmbH, per the repository and the n8n imprint."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed or tested Nod. This review relies on the repository, releases and documentation, read on 1 January 2027; statements about how Nod behaves are the project’s own."
          }
        ]
      },
      "overview": {
        "id": "what-is-nod",
        "title": "What Is Nod?",
        "content": [
          "**Nod is a personal assistant you talk to in one chat; it has its own Linux workspace and browser, so it can do work for you, not only answer questions.** The repository describes it as an “Open source personal agent with its own computer” made by n8n. It is not the n8n AI Assistant, and the README says you do not need n8n to use it.",
          "You can reach the same conversation from the desktop app, a web browser, Telegram and WhatsApp. It connects to apps such as Gmail, Calendar, Slack, Notion and Linear, runs scheduled tasks, keeps notes in a memory you can edit, and keeps saved passwords in a Vault, per the [documentation](https://nod.n8n.io/docs/get-started/what-is-nod/). The website is [nod.n8n.io](https://nod.n8n.io) and the code is at [n8n-io/nod](https://github.com/n8n-io/nod)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Nod is a free download for macOS, Windows 11 and Linux x64, and also runs from source or on a server you host.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "macOS 14+, Apple silicon",
            "Download": "[nod-arm64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-arm64.dmg)"
          },
          {
            "System": "macOS 14+, Intel",
            "Download": "[nod-x64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-x64.dmg)"
          },
          {
            "System": "Windows 11 x64 (preview)",
            "Download": "[nod-Setup-x64.exe](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-Setup-x64.exe)"
          },
          {
            "System": "Linux x64 (Flatpak preview)",
            "Download": "[nod-linux-x64.flatpak](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-linux-x64.flatpak)"
          },
          {
            "System": "Website",
            "Download": "[nod.n8n.io](https://nod.n8n.io)"
          },
          {
            "System": "Privacy page",
            "Download": "[nod.n8n.io/docs/trust/privacy](https://nod.n8n.io/docs/trust/privacy/)"
          },
          {
            "System": "Source code",
            "Download": "[n8n-io/nod](https://github.com/n8n-io/nod)"
          }
        ],
        "note": "Per the [install guide](https://nod.n8n.io/docs/get-started/install-desktop/), Windows shows n8n GmbH as the publisher (SmartScreen can still warn about a new release), and Mac and Windows update automatically."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "How to Set Up Nod",
        "content": [
          "**On a Mac, download the DMG, open Nod and let it set up its runtime; then connect a model.**"
        ],
        "numberedItems": [
          "Download the installer for your system (table above): Apple silicon or Intel DMG, Windows x64 installer or Linux Flatpak.",
          "Open Nod and choose Get started for a local assistant, or Connect to a server.",
          "Wait while Nod downloads its runtime (about 1.8 GB on a Mac); keep the internet on.",
          "Add a model under Settings, Models: an API key, a plan sign-in or your own server.",
          "Review Settings, Privacy & data, then connect the apps you want under Apps."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "What You Need",
        "content": [
          "**The desktop app needs no developer tools, but the local assistant downloads a runtime and, on Windows and Linux, needs virtualization.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "macOS",
            "What the sources say": "macOS 14 or later; app and runtime about 1.8 GB to download"
          },
          {
            "Item": "Windows",
            "What the sources say": "Windows 11 x64; WSL 2, hardware virtualization and 20 GB free disk for the workspace and browser; no Windows on Arm"
          },
          {
            "Item": "Linux",
            "What the sources say": "x64 Flatpak preview; a secret store such as GNOME Keyring or KWallet; /dev/kvm for local use"
          },
          {
            "Item": "Model",
            "What the sources say": "An API key, a ChatGPT or Claude plan sign-in, or a local server with tool calls and 64,000 tokens of context"
          },
          {
            "Item": "From source",
            "What the sources say": "Node.js 24.21 or later, pnpm and Docker"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Nod can use a model on your own computer or any OpenAI-compatible server.**"
        ],
        "items": [
          "Supported in the [local models guide](https://nod.n8n.io/docs/connect/local-models/): Ollama, LM Studio, vLLM and llama.cpp.",
          "The model needs tool calls and at least 64,000 tokens of context.",
          "Ollama example: pull `gpt-oss:20b`, start with `OLLAMA_CONTEXT_LENGTH=65536 ollama serve`, and use `http://localhost:11434/v1` in Nod.",
          "Your chat requests go to the address you enter; you can choose a separate action checker for the safety check."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These features come from the README and the project’s documentation.**"
        ],
        "items": [
          "**Own browser and workspace.** Nod works in a private Linux workspace and its own browser, which you can take over when a site needs you.",
          "**Approvals.** The server checks each app action and each browser step that could send, submit or change something, and asks you when your request or rules do not cover it.",
          "**Vault.** Saved passwords and cards stay encrypted on the machine that runs Nod and are filled on the website without being returned to the model, per the privacy page.",
          "**Memory and schedules.** Notes you can see, edit or forget, and scheduled tasks that run while the computer that runs Nod is on.",
          "**Models.** OpenAI, Anthropic, Gemini, OpenRouter, Bedrock, Vertex AI, Azure and 20+ more, or Ollama, LM Studio, vLLM or llama.cpp.",
          "**Channels and apps.** The desktop app, Telegram and WhatsApp, plus Gmail, Calendar, Slack, Notion, Linear, MCP servers, HTTP APIs and command-line tools."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Research: compare three project tools for a small team and put the prices in a table.",
          "Email: find client emails that still need a reply and draft answers.",
          "Websites: download last month’s invoice from a billing site with your saved login.",
          "Schedules: get a Friday recap of the week; it runs while the computer running Nod is on."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "Leaving the local server at its default context. Most servers start with 4,096 tokens and some cut Nod’s instructions off without an error.",
          "Choosing a model without tool calls; it can only chat.",
          "Approving without reading. The approval check is a model’s judgement and can be wrong ([approvals](https://nod.n8n.io/docs/trust/approvals/)); smaller local models decide less reliably.",
          "Missing Windows requirements: a local workspace needs WSL 2, hardware virtualization and 20 GB free disk; Windows on Arm is not supported by the desktop app.",
          "Connecting a Claude plan without checking terms: the [model guide](https://nod.n8n.io/docs/connect/models/) calls it experimental and says Anthropic has not approved Claude subscriptions inside third-party products.",
          "Pointing it at sites that forbid automation: the [browser guide](https://nod.n8n.io/docs/use/browser/) says it tries a CAPTCHA up to three times."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**Per its documentation, Nod keeps your files, memory and saved logins on the machine that runs it, while your model provider, connected apps and, by default, n8n receive some data.** Usage sharing starts on for new owners and sends feature use, task types, failures and onboarding answers; the page says chat messages, saved memory and screen recordings stay out. Conversation traces start off; if you turn on n8n’s default trace service, the Nod team can review your conversations and app results, kept for 14 days.",
          "Managed app calls pass through n8n’s connection service and Composio, which the page says runs with Zero Data Retention for covered calls. Private content visible in screenshots can still reach your model service. n8n GmbH’s [privacy policy](https://n8n.io/legal/privacy/) and [imprint](https://n8n.io/imprint/) name Berlin, Germany."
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
            "App": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Personal agent with a desktop app and a command line"
          },
          {
            "App": "[Agent Zero](/power-local-llm/agent-zero-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Autonomous agent run from the command line or a web interface"
          },
          {
            "App": "[Browser Use](/power-local-llm/browser-use-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free library / MIT; optional paid cloud",
            "Key difference": "Python library that drives a browser for your own agent code"
          }
        ],
        "note": "Competitor details change often; confirm each app's current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Nod free?",
            "a": "Yes. The README says Nod is free and open source; you bring your own model provider, which bills you directly, and a local model costs nothing per request."
          },
          {
            "q": "Do I need n8n to use Nod?",
            "a": "No. The README says Nod is its own app made by the team behind n8n and is not the n8n AI Assistant."
          },
          {
            "q": "Does it work when my laptop is closed?",
            "a": "Not yet, per the README; schedules run only while the computer that runs Nod is on, and a Mac mini or your own server keeps it always on."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Nod is worth trying if you want a free, self-run agent that has its own browser and workspace and asks before consequential actions, with a cloud or local model. Before you rely on it: it is an early preview, usage sharing is on by default and can be turned off, and its safety check is a model’s judgement that can be wrong."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Nod](https://github.com/n8n-io/nod) — README and license, checked 25 December 2026.",
          "[nod-v0.11.4](https://github.com/n8n-io/nod/releases/tag/nod-v0.11.4) — release date and installer files.",
          "[Privacy page](https://nod.n8n.io/docs/trust/privacy/) / [n8n privacy policy](https://n8n.io/legal/privacy/) / [imprint](https://n8n.io/imprint/) — data handling and company details.",
          "[Install guide](https://nod.n8n.io/docs/get-started/install-desktop/) / [local models guide](https://nod.n8n.io/docs/connect/local-models/) / [model guide](https://nod.n8n.io/docs/connect/models/) / [browser guide](https://nod.n8n.io/docs/use/browser/) — installers, models, browser and requirements."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Hermes Agent Review](/power-local-llm/hermes-agent-review) — a personal agent with a desktop app and a command line.",
          "[Agent Zero Review](/power-local-llm/agent-zero-review) — an autonomous agent with a web interface.",
          "[Browser Use Review](/power-local-llm/browser-use-review) — a Python library for browser agents.",
          "[Autonomous Local Agents: What Actually Works](/power-local-llm/autonomous-local-agents-actually-work) — what local models can do in autonomous agents."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Nod Review: A Personal Agent That Asks Before It Acts",
      "description": "Nod review: free Apache-2.0 agent by n8n with its own browser and Linux workspace. It asks before unrequested sends or deletes. Setup and local models.",
      "url": "https://www.promptquorum.com/power-local-llm/nod-review",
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
        "audienceType": "People evaluating an open-source personal agent that runs on their own computer"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Nod"
        },
        {
          "@type": "Thing",
          "name": "n8n"
        },
        {
          "@type": "Thing",
          "name": "personal agent"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/nod-review"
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
          "name": "Nod Review",
          "item": "https://www.promptquorum.com/power-local-llm/nod-review"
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
    "title": "Nod Review: Persönlicher Agent, der vor dem Handeln fragt",
    "seoTitle": "Nod Review: Persönlicher Agent, der vor dem Handeln fragt",
    "intro": "Nod stammt vom n8n-Team. Er hat einen eigenen Linux-Arbeitsbereich und Browser, verbindet sich mit Apps wie Gmail und Slack, führt geplante Aufgaben aus und fragt vor folgenreichen Aktionen nach. Diese Review behandelt Einrichtung, lokale Modelle, Datenschutz und Alternativen, Stand Desktop 0.11.4 vom 24. Dezember 2026.",
    "metaDescription": "Nod Review: kostenloser Apache-2.0-Agent von n8n mit eigenem Browser und Linux-Arbeitsbereich. Fragt vor ungewolltem Senden. Einrichtung, lokale Modelle.",
    "twitterDescription": "Nod Review: kostenloser Apache-2.0-Agent von n8n mit eigenem Browser und Linux-Arbeitsbereich. Fragt vor ungewolltem Senden. Einrichtung, lokale Modelle.",
    "audience": "Menschen, die einen Personal Agent auf dem eigenen Rechner suchen und wissen möchten, was ihn verlässt, welche Modelle funktionieren, wie ausgereift er ist und was er kostet.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Nod Rezension",
    "targetKeywords": [
      "nod rezension",
      "nod n8n personal agent",
      "nod ki agent",
      "open source personal ai agent",
      "nod lokales modell ollama",
      "nod desktop app"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows 11 PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nod ist ein kostenloser Apache-2.0-Agent von n8n, der in eigenem Browser und Linux-Arbeitsbereich arbeitet und vor dem Senden, Posten oder Löschen ungewünschter Dinge nachfragen soll.** Laut Dokumentation werden gespeicherte Passwörter auf Websites eingesetzt, ohne an das Modell zurückzugehen. Er läuft auf Ihrem Rechner oder Server, mit einem Cloud-Modell Ihrer Wahl oder einem lokalen wie Ollama.",
    "quickAnswerTop": {
      "de": {
        "question": "Was macht Nod besonders?",
        "answer": "Nod erledigt Besorgungen in eigenem Browser und Arbeitsbereich und soll vor dem Senden, Posten oder Löschen ungewünschter Dinge nachfragen. Laut Datenschutzseite werden Vault-Passwörter eingesetzt, ohne an das Modell zurückzugehen.",
        "bullets": [
          "Kostenlos und Open Source; Sie zahlen Ihren Modellanbieter oder mit lokalem Modell nichts.",
          "Desktop-App für macOS, Windows 11 und eine Linux-Vorschau; läuft auch aus dem Quellcode oder auf einem Server.",
          "Ein lokales Modell braucht Tool-Aufrufe und mindestens 64.000 Token Kontext.",
          "Der Hersteller nennt es eine frühe Forschungsvorschau, rechnen Sie also mit Ecken und Kanten."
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
        "label": "Was ist Nod?",
        "anchor": "what-is-nod"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Nod einrichten",
        "anchor": "how-to-set-up"
      },
      {
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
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
        "label": "Datenschutz und Netzwerknutzung",
        "anchor": "privacy"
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
            "text": "Nod ist ein Open-Source-Personal-Agent, der auf Ihrem Rechner in einem eigenen Browser und Linux-Arbeitsbereich arbeitet, sich mit Ihren Apps verbindet und vor dem Handeln fragt."
          },
          {
            "type": "plain-terms",
            "text": "Sie chatten mit Nod in der App, bei Telegram oder WhatsApp, verbinden ein Modell und Apps wie Gmail oder Slack, und es erledigt Aufgaben wie Antwortentwürfe oder Formulare und wartet auf Ihre Freigabe."
          }
        ],
        "items": [
          "Pflege: Desktop 0.11.4 erschien am 24. Dezember 2026, im Repository gibt es Commits vom 31. Dezember 2026; angelegt wurde es am 25. September 2026.",
          "Lizenz: Apache-2.0 laut Repository.",
          "Kosten: kostenlos; Sie bringen Ihren eigenen Modellanbieter mit und bezahlen ihn selbst.",
          "Modelle: OpenAI, Anthropic, Gemini und über 20 weitere Anbieter oder ein lokaler OpenAI-kompatibler Server wie Ollama.",
          "Hersteller: n8n GmbH laut Repository und n8n-Impressum."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Nod nicht installiert oder getestet. Grundlage sind Repository, Releases und Dokumentation, gelesen am 1. Januar 2027; Aussagen zum Verhalten stammen vom Projekt."
          }
        ]
      },
      "overview": {
        "id": "what-is-nod",
        "title": "Was ist Nod?",
        "content": [
          "**Nod ist ein persönlicher Assistent, mit dem Sie in einem Chat sprechen; er hat einen eigenen Linux-Arbeitsbereich und Browser und kann daher Arbeit erledigen, nicht nur Fragen beantworten.** Das Repository beschreibt es als „Open source personal agent with its own computer“ von n8n. Laut README ist es nicht der n8n AI Assistant, und Sie brauchen n8n nicht, um es zu nutzen.",
          "Dieselbe Unterhaltung erreichen Sie über die Desktop-App, einen Webbrowser, Telegram und WhatsApp. Es verbindet sich laut [Dokumentation](https://nod.n8n.io/docs/get-started/what-is-nod/) mit Apps wie Gmail, Kalender, Slack, Notion und Linear, führt geplante Aufgaben aus, führt ein editierbares Gedächtnis und speichert Passwörter in einem Vault. Die Website ist [nod.n8n.io](https://nod.n8n.io), der Code liegt bei [n8n-io/nod](https://github.com/n8n-io/nod)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Nod ist ein kostenloser Download für macOS, Windows 11 und Linux x64 und läuft auch aus dem Quellcode oder auf einem selbst betriebenen Server.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "macOS 14+, Apple Silicon",
            "Download": "[nod-arm64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-arm64.dmg)"
          },
          {
            "System": "macOS 14+, Intel",
            "Download": "[nod-x64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-x64.dmg)"
          },
          {
            "System": "Windows 11 x64 (Vorschau)",
            "Download": "[nod-Setup-x64.exe](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-Setup-x64.exe)"
          },
          {
            "System": "Linux x64 (Flatpak-Vorschau)",
            "Download": "[nod-linux-x64.flatpak](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-linux-x64.flatpak)"
          },
          {
            "System": "Website",
            "Download": "[nod.n8n.io](https://nod.n8n.io)"
          },
          {
            "System": "Datenschutzseite",
            "Download": "[nod.n8n.io/docs/trust/privacy](https://nod.n8n.io/docs/trust/privacy/)"
          },
          {
            "System": "Quellcode",
            "Download": "[n8n-io/nod](https://github.com/n8n-io/nod)"
          }
        ],
        "note": "Laut [Installationsanleitung](https://nod.n8n.io/docs/get-started/install-desktop/) zeigt Windows n8n GmbH als Herausgeber (SmartScreen kann bei neuen Releases dennoch warnen); Mac und Windows aktualisieren automatisch."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Nod einrichten",
        "content": [
          "**Auf dem Mac das DMG laden, Nod öffnen, die Laufzeit einrichten lassen und dann ein Modell verbinden.**"
        ],
        "numberedItems": [
          "Installer für Ihr System laden (Tabelle oben): DMG für Apple Silicon oder Intel, Windows-x64-Installer oder Linux-Flatpak.",
          "Nod öffnen und „Get started“ für einen lokalen Assistenten oder „Connect to a server“ wählen.",
          "Warten, bis die Laufzeit geladen ist (auf dem Mac etwa 1,8 GB); Internet anlassen.",
          "Unter Settings, Models ein Modell hinzufügen: API-Schlüssel, Abo-Anmeldung oder eigener Server.",
          "Settings, Privacy & data prüfen und unter Apps die gewünschten Apps verbinden."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Das brauchen Sie",
        "content": [
          "**Die Desktop-App braucht keine Entwicklerwerkzeuge, doch der lokale Assistent lädt eine Laufzeit herunter und braucht unter Windows und Linux Virtualisierung.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "macOS",
            "Laut Quellen": "macOS 14 oder neuer; App und Laufzeit rund 1,8 GB Download"
          },
          {
            "Punkt": "Windows",
            "Laut Quellen": "Windows 11 x64; WSL 2, Hardware-Virtualisierung und 20 GB freier Speicher für Arbeitsbereich und Browser; kein Windows on Arm"
          },
          {
            "Punkt": "Linux",
            "Laut Quellen": "x64-Flatpak-Vorschau; ein Secret Store wie GNOME Keyring oder KWallet; /dev/kvm für lokale Nutzung"
          },
          {
            "Punkt": "Modell",
            "Laut Quellen": "Ein API-Schlüssel, eine ChatGPT- oder Claude-Plan-Anmeldung oder ein lokaler Server mit Tool-Aufrufen und 64.000 Token Kontext"
          },
          {
            "Punkt": "Aus dem Quellcode",
            "Laut Quellen": "Node.js 24.21 oder neuer, pnpm und Docker"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Nod kann ein Modell auf Ihrem Rechner oder jeden OpenAI-kompatiblen Server nutzen.**"
        ],
        "items": [
          "Laut [Anleitung für lokale Modelle](https://nod.n8n.io/docs/connect/local-models/): Ollama, LM Studio, vLLM und llama.cpp.",
          "Das Modell braucht Tool-Aufrufe und mindestens 64.000 Token Kontext.",
          "Beispiel Ollama: `gpt-oss:20b` laden, mit `OLLAMA_CONTEXT_LENGTH=65536 ollama serve` starten und in Nod `http://localhost:11434/v1` eintragen.",
          "Chat-Anfragen gehen an die eingetragene Adresse; für die Sicherheitsprüfung lässt sich ein eigener Prüfer wählen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Diese Funktionen stammen aus der README und der Projektdokumentation.**"
        ],
        "items": [
          "**Eigener Browser und Arbeitsbereich.** Nod arbeitet in einem privaten Linux-Arbeitsbereich und einem eigenen Browser, den Sie übernehmen können, wenn eine Seite Sie braucht.",
          "**Freigaben.** Der Server prüft jede App-Aktion und jeden Browser-Schritt, der etwas senden, absenden oder ändern könnte, und fragt Sie, wenn Ihre Anfrage oder Regeln ihn nicht abdecken.",
          "**Vault.** Gespeicherte Passwörter und Karten bleiben verschlüsselt auf dem Rechner, auf dem Nod läuft, und werden auf der Website eingetragen, ohne an das Modell zurückzugehen, laut Datenschutzseite.",
          "**Gedächtnis und Zeitpläne.** Notizen, die Sie sehen, bearbeiten oder löschen können, und geplante Aufgaben, die laufen, solange der Rechner mit Nod an ist.",
          "**Modelle.** OpenAI, Anthropic, Gemini, OpenRouter, Bedrock, Vertex AI, Azure und über 20 weitere oder Ollama, LM Studio, vLLM und llama.cpp.",
          "**Kanäle und Apps.** Desktop-App, Telegram und WhatsApp sowie Gmail, Kalender, Slack, Notion, Linear, MCP-Server, HTTP-APIs und Kommandozeilenwerkzeuge."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Recherche: drei Projektwerkzeuge für ein kleines Team vergleichen und Preise tabellieren.",
          "E-Mail: Kundenmails ohne Antwort finden und Entwürfe schreiben.",
          "Websites: mit gespeichertem Login die letzte Rechnung von einem Abrechnungsportal laden.",
          "Zeitpläne: freitags eine Wochenzusammenfassung; läuft, solange der Nod-Rechner an ist."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "Den Server beim Standardkontext lassen. Die meisten starten mit 4.096 Token, manche schneiden Nods Anweisungen ohne Fehlermeldung ab.",
          "Ein Modell ohne Tool-Aufrufe wählen; es kann nur chatten.",
          "Ungelesen bestätigen. Die Prüfung ist ein Modellurteil und kann irren ([Freigaben](https://nod.n8n.io/docs/trust/approvals/)); kleine lokale Modelle entscheiden weniger zuverlässig.",
          "Windows-Voraussetzungen übersehen: Der lokale Arbeitsbereich braucht WSL 2, Hardware-Virtualisierung und 20 GB freien Speicher; die Desktop-App unterstützt Windows on Arm nicht.",
          "Ein Claude-Abo ohne Prüfung der Bedingungen verbinden: Die [Modellanleitung](https://nod.n8n.io/docs/connect/models/) nennt das experimentell und sagt, Anthropic habe Claude-Abos in Drittprodukten nicht freigegeben.",
          "Auf Seiten ansetzen, die Automatisierung verbieten: Laut [Browser-Anleitung](https://nod.n8n.io/docs/use/browser/) versucht Nod ein CAPTCHA bis zu dreimal."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerknutzung",
        "content": [
          "**Laut Dokumentation hält Nod Ihre Dateien, Ihr Gedächtnis und gespeicherte Logins auf dem Rechner, auf dem es läuft, während Ihr Modellanbieter, verbundene Apps und standardmäßig n8n Daten erhalten.** Die Nutzungsdatenfreigabe ist für neue Besitzer eingeschaltet und sendet Funktionsnutzung, Aufgabentypen, Fehler und Antworten beim Einstieg; laut Seite bleiben Chatnachrichten, gespeichertes Gedächtnis und Bildschirmaufzeichnungen draußen. Konversationsspuren sind zunächst aus; schalten Sie n8ns Standarddienst für Spuren ein, kann das Nod-Team Ihre Unterhaltungen und App-Ergebnisse einsehen, 14 Tage lang gespeichert.",
          "Verwaltete App-Aufrufe laufen über n8ns Verbindungsdienst und Composio, der laut Seite für erfasste Aufrufe mit Zero Data Retention arbeitet. Private Inhalte in Screenshots können dennoch Ihren Modelldienst erreichen. Die [Datenschutzerklärung](https://n8n.io/legal/privacy/) und das [Impressum](https://n8n.io/imprint/) der n8n GmbH nennen Berlin, Deutschland."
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
            "App": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Personal Agent mit Desktop-App und Kommandozeile"
          },
          {
            "App": "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Autonomer Agent über Kommandozeile oder Weboberfläche"
          },
          {
            "App": "[Browser Use](/de/power-local-llm/browser-use-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlose Bibliothek / MIT; optional bezahlte Cloud",
            "Hauptunterschied": "Python-Bibliothek, die einen Browser für eigenen Agenten-Code steuert"
          }
        ],
        "note": "Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Nod kostenlos?",
            "a": "Ja. Laut README ist Nod kostenlos und Open Source; Sie bringen Ihren Modellanbieter mit, der direkt abrechnet, und ein lokales Modell kostet nichts pro Anfrage."
          },
          {
            "q": "Brauche ich n8n, um Nod zu nutzen?",
            "a": "Nein. Laut README ist Nod eine eigene App vom Team hinter n8n und nicht der n8n AI Assistant."
          },
          {
            "q": "Funktioniert es bei zugeklapptem Laptop?",
            "a": "Laut README noch nicht; Zeitpläne laufen nur, solange der Rechner mit Nod an ist, und ein Mac mini oder ein eigener Server hält es dauerhaft an."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Nod lohnt einen Versuch, wenn Sie einen kostenlosen, selbst betriebenen Agenten mit eigenem Browser und Arbeitsbereich wollen, der vor folgenreichen Aktionen fragt, mit Cloud- oder lokalem Modell. Vorher bedenken: Es ist eine frühe Vorschau, die Nutzungsdatenfreigabe ist standardmäßig an und abschaltbar, und die Sicherheitsprüfung ist ein Modellurteil, das irren kann."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Nod](https://github.com/n8n-io/nod) — README und Lizenz, geprüft am 25. Dezember 2026.",
          "[nod-v0.11.4](https://github.com/n8n-io/nod/releases/tag/nod-v0.11.4) — Veröffentlichungsdatum und Installer-Dateien.",
          "[Datenschutzseite](https://nod.n8n.io/docs/trust/privacy/) / [n8n-Datenschutzerklärung](https://n8n.io/legal/privacy/) / [Impressum](https://n8n.io/imprint/) — Datenverarbeitung und Unternehmensangaben.",
          "[Installationsanleitung](https://nod.n8n.io/docs/get-started/install-desktop/) / [Anleitung zu lokalen Modellen](https://nod.n8n.io/docs/connect/local-models/) / [Modellanleitung](https://nod.n8n.io/docs/connect/models/) / [Browser-Anleitung](https://nod.n8n.io/docs/use/browser/) — Installer, Modelle, Browser und Voraussetzungen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Hermes-Agent-Rezension](/de/power-local-llm/hermes-agent-review) — ein Personal Agent mit Desktop-App und Kommandozeile.",
          "[Agent-Zero-Rezension](/de/power-local-llm/agent-zero-review) — ein autonomer Agent mit Weboberfläche.",
          "[Browser-Use-Rezension](/de/power-local-llm/browser-use-review) — eine Python-Bibliothek für Browser-Agenten.",
          "[Autonome lokale Agenten: Was wirklich funktioniert](/de/power-local-llm/autonomous-local-agents-actually-work) — was lokale Modelle in autonomen Agenten leisten."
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
    "title": "Nod Review : un agent personnel qui demande avant d’agir",
    "seoTitle": "Nod Review : un agent personnel qui demande avant d’agir",
    "intro": "Nod vient de l’équipe de n8n. Il dispose de son propre espace Linux et navigateur, se connecte à des applis comme Gmail et Slack, exécute des tâches planifiées et demande avant les actions importantes. Cet avis couvre l’installation, les modèles locaux, la confidentialité et les alternatives, d’après Desktop 0.11.4 du 24 décembre 2026.",
    "metaDescription": "Nod Review : agent gratuit Apache-2.0 de n8n avec navigateur et espace Linux. Il demande avant un envoi non voulu. Installation, modèles locaux.",
    "twitterDescription": "Nod Review : agent gratuit Apache-2.0 de n8n avec navigateur et espace Linux. Il demande avant un envoi non voulu. Installation, modèles locaux.",
    "audience": "Les personnes qui veulent un agent personnel sur leur propre ordinateur et doivent savoir ce qui en sort, quels modèles fonctionnent, quelle est sa maturité et ce qu’il coûte.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test Nod",
    "targetKeywords": [
      "test nod",
      "nod n8n agent personnel",
      "nod agent ia",
      "agent ia personnel open source",
      "nod modèle local ollama",
      "nod application bureau"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows 11 PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nod est un agent personnel gratuit sous Apache-2.0, signé n8n, qui travaille dans son propre navigateur et espace Linux et est conçu pour demander avant d’envoyer, publier ou supprimer ce que vous n’avez pas demandé.** Selon sa documentation, les mots de passe enregistrés sont saisis sans être renvoyés au modèle. Il tourne sur votre machine ou votre serveur, avec un modèle cloud au choix ou local comme Ollama.",
    "quickAnswerTop": {
      "fr": {
        "question": "Qu’est-ce qui distingue Nod ?",
        "answer": "Nod fait des courses numériques dans son navigateur et son espace et est conçu pour demander avant d’envoyer, publier ou supprimer ce que vous n’avez pas demandé. Selon la page confidentialité, les mots de passe du Vault ne sont pas renvoyés au modèle.",
        "bullets": [
          "Gratuit et open source ; vous payez votre fournisseur de modèle, ou rien avec un modèle local.",
          "Application de bureau pour macOS, Windows 11 et un aperçu Linux ; fonctionne aussi depuis les sources ou sur un serveur.",
          "Un modèle local doit gérer les appels d’outils et offrir au moins 64 000 jetons de contexte.",
          "Le créateur parle d’un aperçu de recherche précoce : attendez-vous à des aspérités."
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
        "label": "Qu’est-ce que Nod ?",
        "anchor": "what-is-nod"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Nod",
        "anchor": "how-to-set-up"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Confidentialité et usage du réseau",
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
            "text": "Nod est un agent personnel open source qui travaille sur votre ordinateur dans son propre navigateur et espace Linux, se connecte à vos applications et demande avant d’agir."
          },
          {
            "type": "plain-terms",
            "text": "Vous discutez avec Nod dans l’application, sur Telegram ou WhatsApp, vous connectez un modèle et des applications comme Gmail ou Slack, et il effectue des tâches comme rédiger des réponses ou remplir des formulaires, en attendant votre accord."
          }
        ],
        "items": [
          "Suivi : Desktop 0.11.4 est sorti le 24 décembre 2026 et le dépôt compte des commits du 31 décembre 2026 ; il a été créé le 25 septembre 2026.",
          "Licence : Apache-2.0, selon le dépôt.",
          "Coût : gratuit ; vous apportez et payez votre propre fournisseur de modèle.",
          "Modèles : OpenAI, Anthropic, Gemini et plus de 20 autres fournisseurs, ou un serveur local compatible OpenAI comme Ollama.",
          "Éditeur : n8n GmbH, selon le dépôt et les mentions légales de n8n."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé ni testé Nod. Cet avis s’appuie sur le dépôt, les versions et la documentation, lus le 1er janvier 2027 ; le comportement décrit est celui annoncé par le projet."
          }
        ]
      },
      "overview": {
        "id": "what-is-nod",
        "title": "Qu’est-ce que Nod ?",
        "content": [
          "**Nod est un assistant personnel avec lequel vous parlez dans un seul chat ; il a son propre espace Linux et son propre navigateur, donc il peut faire du travail pour vous, pas seulement répondre.** Le dépôt le décrit comme un « Open source personal agent with its own computer » fait par n8n. Selon le README, ce n’est pas l’assistant IA de n8n et vous n’avez pas besoin de n8n pour l’utiliser.",
          "Vous retrouvez la même conversation dans l’application de bureau, un navigateur web, Telegram et WhatsApp. Selon la [documentation](https://nod.n8n.io/docs/get-started/what-is-nod/), il se connecte à des applications comme Gmail, Agenda, Slack, Notion et Linear, exécute des tâches planifiées, tient une mémoire modifiable et garde les mots de passe dans un coffre. Le site est [nod.n8n.io](https://nod.n8n.io) et le code se trouve sur [n8n-io/nod](https://github.com/n8n-io/nod)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Nod se télécharge gratuitement pour macOS, Windows 11 et Linux x64, et fonctionne aussi depuis les sources ou sur un serveur que vous hébergez.**"
        ],
        "columns": [
          "Système",
          "Téléchargement"
        ],
        "rows": [
          {
            "Système": "macOS 14+, Apple silicon",
            "Téléchargement": "[nod-arm64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-arm64.dmg)"
          },
          {
            "Système": "macOS 14+, Intel",
            "Téléchargement": "[nod-x64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-x64.dmg)"
          },
          {
            "Système": "Windows 11 x64 (aperçu)",
            "Téléchargement": "[nod-Setup-x64.exe](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-Setup-x64.exe)"
          },
          {
            "Système": "Linux x64 (aperçu Flatpak)",
            "Téléchargement": "[nod-linux-x64.flatpak](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-linux-x64.flatpak)"
          },
          {
            "Système": "Site web",
            "Téléchargement": "[nod.n8n.io](https://nod.n8n.io)"
          },
          {
            "Système": "Page de confidentialité",
            "Téléchargement": "[nod.n8n.io/docs/trust/privacy](https://nod.n8n.io/docs/trust/privacy/)"
          },
          {
            "Système": "Code source",
            "Téléchargement": "[n8n-io/nod](https://github.com/n8n-io/nod)"
          }
        ],
        "note": "Selon le [guide d’installation](https://nod.n8n.io/docs/get-started/install-desktop/), Windows affiche n8n GmbH comme éditeur (SmartScreen peut avertir sur une nouvelle version) ; Mac et Windows se mettent à jour automatiquement."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Installer Nod",
        "content": [
          "**Sur Mac, téléchargez le DMG, ouvrez Nod, laissez installer son environnement puis reliez un modèle.**"
        ],
        "numberedItems": [
          "Téléchargez l’installeur de votre système (tableau ci-dessus) : DMG Apple Silicon ou Intel, installeur Windows x64 ou Flatpak Linux.",
          "Ouvrez Nod et choisissez Get started pour un assistant local ou Connect to a server.",
          "Attendez le téléchargement de l’environnement (environ 1,8 Go sur Mac) ; gardez Internet.",
          "Ajoutez un modèle dans Settings, Models : clé d’API, connexion d’abonnement ou votre serveur.",
          "Vérifiez Settings, Privacy & data, puis reliez vos applis dans Apps."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Ce qu’il vous faut",
        "content": [
          "**L’application de bureau n’exige aucun outil de développement, mais l’assistant local télécharge un environnement d’exécution et, sous Windows et Linux, exige la virtualisation.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "macOS",
            "Selon les sources": "macOS 14 ou plus récent ; application et environnement d’exécution d’environ 1,8 Go à télécharger"
          },
          {
            "Élément": "Windows",
            "Selon les sources": "Windows 11 x64 ; WSL 2, virtualisation matérielle et 20 Go d’espace libre pour l’espace de travail et le navigateur ; pas de Windows sur Arm"
          },
          {
            "Élément": "Linux",
            "Selon les sources": "Aperçu Flatpak x64 ; un coffre de secrets comme GNOME Keyring ou KWallet ; /dev/kvm pour l’usage local"
          },
          {
            "Élément": "Modèle",
            "Selon les sources": "Une clé d’API, une connexion à un forfait ChatGPT ou Claude, ou un serveur local avec appels d’outils et 64 000 jetons de contexte"
          },
          {
            "Élément": "Depuis les sources",
            "Selon les sources": "Node.js 24.21 ou plus récent, pnpm et Docker"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Nod peut utiliser un modèle sur votre machine ou tout serveur compatible OpenAI.**"
        ],
        "items": [
          "Le [guide des modèles locaux](https://nod.n8n.io/docs/connect/local-models/) cite Ollama, LM Studio, vLLM et llama.cpp.",
          "Le modèle doit gérer les appels d’outils avec au moins 64 000 jetons de contexte.",
          "Exemple Ollama : récupérez `gpt-oss:20b`, lancez `OLLAMA_CONTEXT_LENGTH=65536 ollama serve` et saisissez `http://localhost:11434/v1` dans Nod.",
          "Vos requêtes vont à l’adresse saisie ; un vérificateur distinct peut être choisi pour le contrôle de sécurité."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces fonctions viennent du README et de la documentation du projet.**"
        ],
        "items": [
          "**Navigateur et espace de travail propres.** Nod travaille dans un espace Linux privé et son propre navigateur, que vous pouvez reprendre quand un site a besoin de vous.",
          "**Approbations.** Le serveur vérifie chaque action d’application et chaque étape du navigateur qui pourrait envoyer, soumettre ou modifier quelque chose, et vous demande quand votre demande ou vos règles ne la couvrent pas.",
          "**Coffre.** Les mots de passe et cartes enregistrés restent chiffrés sur la machine qui exécute Nod et sont saisis sur le site sans revenir au modèle, selon la page de confidentialité.",
          "**Mémoire et planifications.** Des notes que vous pouvez voir, modifier ou oublier, et des tâches planifiées qui s’exécutent tant que l’ordinateur qui exécute Nod est allumé.",
          "**Modèles.** OpenAI, Anthropic, Gemini, OpenRouter, Bedrock, Vertex AI, Azure et plus de 20 autres, ou Ollama, LM Studio, vLLM et llama.cpp.",
          "**Canaux et applications.** L’application de bureau, Telegram et WhatsApp, ainsi que Gmail, Agenda, Slack, Notion, Linear, des serveurs MCP, des API HTTP et des outils en ligne de commande."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "Recherche : comparer trois outils de projet pour une petite équipe, prix en tableau.",
          "E-mail : trouver les messages clients sans réponse et rédiger des brouillons.",
          "Sites : télécharger la dernière facture d’un portail avec votre identifiant enregistré.",
          "Planification : un récapitulatif le vendredi, tant que l’ordinateur qui héberge Nod est allumé."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "Laisser le contexte par défaut. La plupart des serveurs démarrent à 4 096 jetons et certains tronquent les consignes sans erreur.",
          "Choisir un modèle sans appels d’outils : il ne peut que discuter.",
          "Valider sans lire. Le contrôle est un jugement de modèle qui peut se tromper ([validations](https://nod.n8n.io/docs/trust/approvals/)) ; les petits modèles locaux sont moins fiables.",
          "Oublier les prérequis Windows : l’espace local exige WSL 2, la virtualisation matérielle et 20 Go libres ; l’appli de bureau ne gère pas Windows on Arm.",
          "Brancher un abonnement Claude sans lire les conditions : le [guide des modèles](https://nod.n8n.io/docs/connect/models/) le dit expérimental et précise qu’Anthropic n’a pas approuvé les abonnements Claude dans des produits tiers.",
          "Viser des sites qui interdisent l’automatisation : selon le [guide du navigateur](https://nod.n8n.io/docs/use/browser/), Nod tente un CAPTCHA jusqu’à trois fois."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et usage du réseau",
        "content": [
          "**Selon sa documentation, Nod garde vos fichiers, votre mémoire et vos connexions enregistrées sur la machine qui l’exécute, tandis que votre fournisseur de modèle, les applications connectées et, par défaut, n8n reçoivent des données.** Le partage des données d’usage est activé pour les nouveaux propriétaires et envoie l’usage des fonctions, les types de tâches, les échecs et les réponses d’accueil ; selon la page, les messages de chat, la mémoire enregistrée et les enregistrements d’écran en sont exclus. Les traces de conversation sont désactivées au départ ; si vous activez le service de traces par défaut de n8n, l’équipe Nod peut examiner vos conversations et résultats d’applications, conservés 14 jours.",
          "Les appels d’applications gérés passent par le service de connexion de n8n et Composio, qui, selon la page, fonctionne en Zero Data Retention pour les appels couverts. Un contenu privé visible sur des captures d’écran peut quand même atteindre votre service de modèle. La [politique de confidentialité](https://n8n.io/legal/privacy/) et les [mentions légales](https://n8n.io/imprint/) de n8n GmbH indiquent Berlin, Allemagne."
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
            "Application": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Agent personnel avec application de bureau et ligne de commande"
          },
          {
            "Application": "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Agent autonome lancé en ligne de commande ou via une interface web"
          },
          {
            "Application": "[Browser Use](/fr/power-local-llm/browser-use-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Bibliothèque gratuite / MIT ; cloud payant en option",
            "Différence clé": "Bibliothèque Python qui pilote un navigateur pour votre propre code d’agent"
          }
        ],
        "note": "Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Nod est-il gratuit ?",
            "a": "Oui. Selon le README, Nod est gratuit et open source ; vous apportez votre fournisseur de modèle, qui vous facture directement, et un modèle local ne coûte rien par requête."
          },
          {
            "q": "Ai-je besoin de n8n pour utiliser Nod ?",
            "a": "Non. Selon le README, Nod est sa propre application, faite par l’équipe derrière n8n, et n’est pas l’assistant IA de n8n."
          },
          {
            "q": "Fonctionne-t-il quand mon ordinateur portable est fermé ?",
            "a": "Pas encore, selon le README ; les planifications ne s’exécutent que tant que l’ordinateur qui exécute Nod est allumé, et un Mac mini ou votre propre serveur le garde toujours actif."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Nod mérite un essai si vous voulez un agent gratuit, géré par vous, avec son navigateur et son espace, qui demande avant les actions importantes, avec un modèle cloud ou local. Avant de vous y fier : c’est un aperçu précoce, le partage des données d’usage est activé par défaut et désactivable, et la vérification de sécurité est un jugement de modèle qui peut se tromper."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Nod](https://github.com/n8n-io/nod) — README et licence, consultés le 25 décembre 2026.",
          "[nod-v0.11.4](https://github.com/n8n-io/nod/releases/tag/nod-v0.11.4) — date de version et fichiers d’installation.",
          "[Page de confidentialité](https://nod.n8n.io/docs/trust/privacy/) / [politique de confidentialité de n8n](https://n8n.io/legal/privacy/) / [mentions légales](https://n8n.io/imprint/) — traitement des données et informations sur la société.",
          "[Guide d’installation](https://nod.n8n.io/docs/get-started/install-desktop/) / [guide des modèles locaux](https://nod.n8n.io/docs/connect/local-models/) / [guide des modèles](https://nod.n8n.io/docs/connect/models/) / [guide du navigateur](https://nod.n8n.io/docs/use/browser/) — installeurs, modèles, navigateur et prérequis."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Hermes Agent](/fr/power-local-llm/hermes-agent-review) — un agent personnel avec application de bureau et ligne de commande.",
          "[Test d’Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome avec interface web.",
          "[Test de Browser Use](/fr/power-local-llm/browser-use-review) — une bibliothèque Python pour agents de navigateur.",
          "[Agents locaux autonomes : ce qui marche vraiment](/fr/power-local-llm/autonomous-local-agents-actually-work) — ce que les modèles locaux savent faire dans des agents autonomes."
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
    "title": "Nod Review: agente personal que pregunta antes de actuar",
    "seoTitle": "Nod Review: agente personal que pregunta antes de actuar",
    "intro": "Nod es del equipo de n8n. Tiene su propio espacio Linux y navegador, se conecta con apps como Gmail y Slack, ejecuta tareas programadas y pregunta antes de acciones importantes. Esta reseña cubre instalación, modelos locales, privacidad y alternativas, según Desktop 0.11.4 del 24 de diciembre de 2026.",
    "metaDescription": "Nod Review: agente gratuito Apache-2.0 de n8n con navegador y espacio Linux propios. Pregunta antes de un envío no pedido. Instalación y modelos locales.",
    "twitterDescription": "Nod Review: agente gratuito Apache-2.0 de n8n con navegador y espacio Linux propios. Pregunta antes de un envío no pedido. Instalación y modelos locales.",
    "audience": "Personas que quieren un agente personal en su propio ordenador y necesitan saber qué sale de él, qué modelos funcionan, cuán maduro es y cuánto cuesta.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña Nod",
    "targetKeywords": [
      "reseña nod",
      "nod n8n agente personal",
      "nod agente ia",
      "agente ia personal código abierto",
      "nod modelo local ollama",
      "nod aplicación de escritorio"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows 11 PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nod es un agente personal gratuito bajo Apache-2.0, de n8n, que trabaja en su propio navegador y espacio Linux y está diseñado para preguntar antes de enviar, publicar o borrar algo que no pediste.** Según su documentación, las contraseñas guardadas se rellenan sin devolverse al modelo. Funciona en tu equipo o tu servidor, con un modelo en la nube a tu elección o local como Ollama.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué hace especial a Nod?",
        "answer": "Nod hace recados en su propio navegador y espacio y está diseñado para preguntar antes de enviar, publicar o borrar algo que no pediste. Según la página de privacidad, las contraseñas del Vault no se devuelven al modelo.",
        "bullets": [
          "Gratis y de código abierto; pagas a tu proveedor de modelo, o nada con un modelo local.",
          "Aplicación de escritorio para macOS, Windows 11 y una vista previa de Linux; también desde el código fuente o en un servidor.",
          "Un modelo local necesita llamadas a herramientas y al menos 64,000 tokens de contexto.",
          "El creador lo llama una vista previa de investigación temprana: espera asperezas."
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
        "label": "¿Qué es Nod?",
        "anchor": "what-is-nod"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Nod",
        "anchor": "how-to-set-up"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Privacidad y uso de la red",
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
            "text": "Nod es un agente personal de código abierto que trabaja en tu ordenador con su propio navegador y espacio Linux, se conecta a tus aplicaciones y pregunta antes de actuar."
          },
          {
            "type": "plain-terms",
            "text": "Chateas con Nod en la aplicación, en Telegram o en WhatsApp, conectas un modelo y aplicaciones como Gmail o Slack, y hace tareas como redactar respuestas o rellenar formularios, a la espera de tu aprobación."
          }
        ],
        "items": [
          "Mantenimiento: Desktop 0.11.4 salió el 24 de diciembre de 2026 y el repositorio tiene commits del 31 de diciembre de 2026; se creó el 25 de septiembre de 2026.",
          "Licencia: Apache-2.0, según el repositorio.",
          "Coste: gratis; traes y pagas tu propio proveedor de modelo.",
          "Modelos: OpenAI, Anthropic, Gemini y más de 20 proveedores, o un servidor local compatible con OpenAI como Ollama.",
          "Autoría: n8n GmbH, según el repositorio y el aviso legal de n8n."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado ni probado Nod. Esta reseña se basa en el repositorio, las versiones y la documentación, leídos el 1 de enero de 2027; el comportamiento descrito es el que declara el proyecto."
          }
        ]
      },
      "overview": {
        "id": "what-is-nod",
        "title": "¿Qué es Nod?",
        "content": [
          "**Nod es un asistente personal con el que hablas en un solo chat; tiene su propio espacio Linux y navegador, así que puede hacer trabajo por ti, no solo responder.** El repositorio lo describe como un «Open source personal agent with its own computer» de n8n. Según el README, no es el asistente de IA de n8n y no necesitas n8n para usarlo.",
          "Accedes a la misma conversación desde la aplicación de escritorio, un navegador web, Telegram y WhatsApp. Según la [documentación](https://nod.n8n.io/docs/get-started/what-is-nod/), se conecta a aplicaciones como Gmail, Calendar, Slack, Notion y Linear, ejecuta tareas programadas, mantiene una memoria editable y guarda contraseñas en una bóveda. El sitio web es [nod.n8n.io](https://nod.n8n.io) y el código está en [n8n-io/nod](https://github.com/n8n-io/nod)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**Nod se descarga gratis para macOS, Windows 11 y Linux x64, y también funciona desde el código fuente o en un servidor propio.**"
        ],
        "columns": [
          "Sistema",
          "Descarga"
        ],
        "rows": [
          {
            "Sistema": "macOS 14+, Apple silicon",
            "Descarga": "[nod-arm64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-arm64.dmg)"
          },
          {
            "Sistema": "macOS 14+, Intel",
            "Descarga": "[nod-x64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-x64.dmg)"
          },
          {
            "Sistema": "Windows 11 x64 (vista previa)",
            "Descarga": "[nod-Setup-x64.exe](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-Setup-x64.exe)"
          },
          {
            "Sistema": "Linux x64 (vista previa Flatpak)",
            "Descarga": "[nod-linux-x64.flatpak](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-linux-x64.flatpak)"
          },
          {
            "Sistema": "Sitio web",
            "Descarga": "[nod.n8n.io](https://nod.n8n.io)"
          },
          {
            "Sistema": "Página de privacidad",
            "Descarga": "[nod.n8n.io/docs/trust/privacy](https://nod.n8n.io/docs/trust/privacy/)"
          },
          {
            "Sistema": "Código fuente",
            "Descarga": "[n8n-io/nod](https://github.com/n8n-io/nod)"
          }
        ],
        "note": "Según la [guía de instalación](https://nod.n8n.io/docs/get-started/install-desktop/), Windows muestra n8n GmbH como editor (SmartScreen puede avisar con una versión nueva); Mac y Windows se actualizan solos."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Cómo instalar Nod",
        "content": [
          "**En Mac, descarga el DMG, abre Nod, deja que prepare su entorno y conecta un modelo.**"
        ],
        "numberedItems": [
          "Descarga el instalador de tu sistema (tabla anterior): DMG para Apple Silicon o Intel, instalador Windows x64 o Flatpak para Linux.",
          "Abre Nod y elige Get started para un asistente local o Connect to a server.",
          "Espera a que descargue el entorno (unos 1,8 GB en Mac) con internet.",
          "Añade un modelo en Settings, Models: clave de API, inicio de sesión de suscripción o tu servidor.",
          "Revisa Settings, Privacy & data y conecta tus apps en Apps."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Qué necesitas",
        "content": [
          "**La aplicación de escritorio no necesita herramientas de desarrollo, pero el asistente local descarga un entorno de ejecución y, en Windows y Linux, necesita virtualización.**"
        ],
        "columns": [
          "Elemento",
          "Según las fuentes"
        ],
        "rows": [
          {
            "Elemento": "macOS",
            "Según las fuentes": "macOS 14 o posterior; unos 1,8 GB de descarga entre aplicación y entorno"
          },
          {
            "Elemento": "Windows",
            "Según las fuentes": "Windows 11 x64; WSL 2, virtualización por hardware y 20 GB libres para el espacio de trabajo y el navegador; sin Windows on Arm"
          },
          {
            "Elemento": "Linux",
            "Según las fuentes": "Vista previa Flatpak x64; un almacén de secretos como GNOME Keyring o KWallet; /dev/kvm para uso local"
          },
          {
            "Elemento": "Modelo",
            "Según las fuentes": "Una clave de API, un inicio de sesión con plan de ChatGPT o Claude, o un servidor local con llamadas a herramientas y 64,000 tokens de contexto"
          },
          {
            "Elemento": "Desde el código fuente",
            "Según las fuentes": "Node.js 24.21 o posterior, pnpm y Docker"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Nod puede usar un modelo en tu equipo o cualquier servidor compatible con OpenAI.**"
        ],
        "items": [
          "La [guía de modelos locales](https://nod.n8n.io/docs/connect/local-models/) cita Ollama, LM Studio, vLLM y llama.cpp.",
          "El modelo necesita llamadas a herramientas y al menos 64.000 tokens de contexto.",
          "Ejemplo con Ollama: descarga `gpt-oss:20b`, arranca con `OLLAMA_CONTEXT_LENGTH=65536 ollama serve` y pon `http://localhost:11434/v1` en Nod.",
          "Tus peticiones van a la dirección indicada; puedes elegir un verificador aparte para la comprobación de seguridad."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estas funciones proceden del README y de la documentación del proyecto.**"
        ],
        "items": [
          "**Navegador y espacio de trabajo propios.** Nod trabaja en un espacio Linux privado y en su propio navegador, que puedes tomar cuando un sitio te necesita.",
          "**Aprobaciones.** El servidor comprueba cada acción de aplicación y cada paso del navegador que podría enviar, entregar o cambiar algo, y te pregunta cuando tu petición o tus reglas no lo cubren.",
          "**Bóveda.** Las contraseñas y tarjetas guardadas permanecen cifradas en la máquina que ejecuta Nod y se rellenan en el sitio sin volver al modelo, según la página de privacidad.",
          "**Memoria y programaciones.** Notas que puedes ver, editar u olvidar, y tareas programadas que se ejecutan mientras el ordenador que ejecuta Nod esté encendido.",
          "**Modelos.** OpenAI, Anthropic, Gemini, OpenRouter, Bedrock, Vertex AI, Azure y más de 20, u Ollama, LM Studio, vLLM y llama.cpp.",
          "**Canales y aplicaciones.** La aplicación de escritorio, Telegram y WhatsApp, además de Gmail, Calendar, Slack, Notion, Linear, servidores MCP, API HTTP y herramientas de línea de comandos."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Investigación: comparar tres herramientas de proyectos para un equipo pequeño con precios en tabla.",
          "Correo: localizar mensajes de clientes sin respuesta y redactar borradores.",
          "Webs: descargar la última factura de un portal con tu acceso guardado.",
          "Programación: un resumen los viernes mientras el equipo que ejecuta Nod esté encendido."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "Dejar el contexto por defecto. La mayoría de servidores arrancan con 4.096 tokens y algunos cortan las instrucciones sin error.",
          "Elegir un modelo sin llamadas a herramientas: solo puede chatear.",
          "Aprobar sin leer. La comprobación es el juicio de un modelo y puede fallar ([aprobaciones](https://nod.n8n.io/docs/trust/approvals/)); los modelos locales pequeños aciertan menos.",
          "Olvidar los requisitos de Windows: el espacio local exige WSL 2, virtualización por hardware y 20 GB libres; la app de escritorio no admite Windows on Arm.",
          "Conectar una suscripción de Claude sin revisar las condiciones: la [guía de modelos](https://nod.n8n.io/docs/connect/models/) lo llama experimental y dice que Anthropic no ha aprobado las suscripciones de Claude en productos de terceros.",
          "Usarlo en sitios que prohíben la automatización: según la [guía del navegador](https://nod.n8n.io/docs/use/browser/), intenta un CAPTCHA hasta tres veces."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**Según su documentación, Nod mantiene tus archivos, tu memoria y tus inicios de sesión guardados en la máquina que lo ejecuta, mientras que tu proveedor de modelo, las aplicaciones conectadas y, por defecto, n8n reciben datos.** Compartir datos de uso empieza activado para los propietarios nuevos y envía el uso de funciones, los tipos de tarea, los fallos y las respuestas de incorporación; según la página, los mensajes de chat, la memoria guardada y las grabaciones de pantalla quedan fuera. Las trazas de conversación empiezan desactivadas; si activas el servicio de trazas por defecto de n8n, el equipo de Nod puede revisar tus conversaciones y resultados de aplicaciones, conservados 14 días.",
          "Las llamadas gestionadas a aplicaciones pasan por el servicio de conexión de n8n y Composio, que según la página funciona con Zero Data Retention para las llamadas cubiertas. El contenido privado visible en capturas de pantalla aún puede llegar a tu servicio de modelo. La [política de privacidad](https://n8n.io/legal/privacy/) y el [aviso legal](https://n8n.io/imprint/) de n8n GmbH indican Berlín, Alemania."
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
            "App": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Agente personal con aplicación de escritorio y línea de comandos"
          },
          {
            "App": "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Agente autónomo que se ejecuta desde la línea de comandos o una interfaz web"
          },
          {
            "App": "[Browser Use](/es/power-local-llm/browser-use-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Biblioteca gratis / MIT; nube de pago opcional",
            "Diferencia clave": "Biblioteca de Python que controla un navegador para tu propio código de agente"
          }
        ],
        "note": "Los detalles de los competidores cambian con frecuencia; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Nod es gratis?",
            "a": "Sí. Según el README, Nod es gratis y de código abierto; traes tu proveedor de modelo, que te factura directamente, y un modelo local no cuesta nada por petición."
          },
          {
            "q": "¿Necesito n8n para usar Nod?",
            "a": "No. Según el README, Nod es su propia aplicación hecha por el equipo detrás de n8n y no es el asistente de IA de n8n."
          },
          {
            "q": "¿Funciona con el portátil cerrado?",
            "a": "Todavía no, según el README; las programaciones se ejecutan solo mientras el ordenador que ejecuta Nod esté encendido, y un Mac mini o tu propio servidor lo mantiene siempre activo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Merece la pena probar Nod si quieres un agente gratuito que gestionas tú, con navegador y espacio propios, que pregunta antes de acciones importantes, con modelo en la nube o local. Antes de confiar: es una versión preliminar, el envío de datos de uso está activado por defecto y se puede desactivar, y la comprobación de seguridad es el juicio de un modelo que puede fallar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Nod](https://github.com/n8n-io/nod) — README y licencia, consultados el 25 de diciembre de 2026.",
          "[nod-v0.11.4](https://github.com/n8n-io/nod/releases/tag/nod-v0.11.4) — fecha de la versión y archivos de instalación.",
          "[Página de privacidad](https://nod.n8n.io/docs/trust/privacy/) / [política de privacidad de n8n](https://n8n.io/legal/privacy/) / [aviso legal](https://n8n.io/imprint/) — tratamiento de datos y datos de la empresa.",
          "[Guía de instalación](https://nod.n8n.io/docs/get-started/install-desktop/) / [guía de modelos locales](https://nod.n8n.io/docs/connect/local-models/) / [guía de modelos](https://nod.n8n.io/docs/connect/models/) / [guía del navegador](https://nod.n8n.io/docs/use/browser/) — instaladores, modelos, navegador y requisitos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Hermes Agent](/es/power-local-llm/hermes-agent-review) — un agente personal con aplicación de escritorio y línea de comandos.",
          "[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo con interfaz web.",
          "[Reseña de Browser Use](/es/power-local-llm/browser-use-review) — una biblioteca de Python para agentes de navegador.",
          "[Agentes locales autónomos: qué funciona de verdad](/es/power-local-llm/autonomous-local-agents-actually-work) — lo que pueden hacer los modelos locales en agentes autónomos."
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
    "title": "Nod Review: um agente pessoal que pergunta antes de agir",
    "seoTitle": "Nod Review: um agente pessoal que pergunta antes de agir",
    "intro": "O Nod vem da equipe do n8n. Tem espaço Linux e navegador próprios, conecta apps como Gmail e Slack, executa tarefas agendadas e pergunta antes de ações importantes. Esta análise cobre instalação, modelos locais, privacidade e alternativas, com base no Desktop 0.11.4 de 24 de dezembro de 2026.",
    "metaDescription": "Nod Review: agente gratuito Apache-2.0 da n8n com navegador e espaço Linux próprios. Pergunta antes de um envio não pedido. Instalação e modelos locais.",
    "twitterDescription": "Nod Review: agente gratuito Apache-2.0 da n8n com navegador e espaço Linux próprios. Pergunta antes de um envio não pedido. Instalação e modelos locais.",
    "audience": "Pessoas que querem um agente pessoal no próprio computador e precisam saber o que sai dele, quais modelos funcionam, quão maduro é e quanto custa.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise Nod",
    "targetKeywords": [
      "análise nod",
      "nod n8n agente pessoal",
      "nod agente ia",
      "agente ia pessoal código aberto",
      "nod modelo local ollama",
      "nod aplicativo desktop"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows 11 PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O Nod é um agente pessoal gratuito sob Apache-2.0, da n8n, que trabalha em seu próprio navegador e espaço Linux e foi feito para perguntar antes de enviar, publicar ou apagar algo que você não pediu.** Segundo a documentação, senhas salvas são preenchidas sem voltar ao modelo. Roda no seu computador ou servidor, com um modelo em nuvem à sua escolha ou local como o Ollama.",
    "quickAnswerTop": {
      "pt": {
        "question": "O que torna o Nod diferente?",
        "answer": "O Nod resolve tarefas no próprio navegador e espaço e foi feito para perguntar antes de enviar, publicar ou apagar algo que você não pediu. Segundo a página de privacidade, senhas do Vault não voltam ao modelo.",
        "bullets": [
          "Grátis e de código aberto; você paga seu provedor de modelo, ou nada com um modelo local.",
          "Aplicativo desktop para macOS, Windows 11 e uma prévia de Linux; também roda a partir do código-fonte ou em um servidor.",
          "Um modelo local precisa de chamadas de ferramentas e de pelo menos 64.000 tokens de contexto.",
          "O criador o chama de prévia de pesquisa inicial, então espere arestas."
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
        "label": "O que é o Nod?",
        "anchor": "what-is-nod"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Nod",
        "anchor": "how-to-set-up"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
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
        "label": "Privacidade e uso da rede",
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
            "text": "O Nod é um agente pessoal de código aberto que trabalha no seu computador com seu próprio navegador e espaço Linux, conecta-se aos seus aplicativos e pergunta antes de agir."
          },
          {
            "type": "plain-terms",
            "text": "Você conversa com o Nod no aplicativo, no Telegram ou no WhatsApp, conecta um modelo e aplicativos como Gmail ou Slack, e ele faz tarefas como redigir respostas ou preencher formulários, aguardando sua aprovação."
          }
        ],
        "items": [
          "Manutenção: o Desktop 0.11.4 saiu em 24 de dezembro de 2026 e o repositório tem commits de 31 de dezembro de 2026; foi criado em 25 de setembro de 2026.",
          "Licença: Apache-2.0, segundo o repositório.",
          "Custo: grátis; você traz e paga seu próprio provedor de modelo.",
          "Modelos: OpenAI, Anthropic, Gemini e mais de 20 provedores, ou um servidor local compatível com OpenAI como o Ollama.",
          "Autoria: n8n GmbH, segundo o repositório e o aviso legal da n8n."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou nem testou o Nod. Esta análise usa o repositório, as versões e a documentação, lidos em 1º de janeiro de 2027; o comportamento descrito é o declarado pelo projeto."
          }
        ]
      },
      "overview": {
        "id": "what-is-nod",
        "title": "O que é o Nod?",
        "content": [
          "**O Nod é um assistente pessoal com quem você fala em um único chat; ele tem seu próprio espaço Linux e navegador, então pode fazer trabalho por você, não só responder.** O repositório o descreve como um “Open source personal agent with its own computer” da n8n. Segundo o README, não é o assistente de IA da n8n e você não precisa do n8n para usá-lo.",
          "Você acessa a mesma conversa pelo aplicativo desktop, um navegador web, o Telegram e o WhatsApp. Segundo a [documentação](https://nod.n8n.io/docs/get-started/what-is-nod/), ele se conecta a aplicativos como Gmail, Calendar, Slack, Notion e Linear, executa tarefas agendadas, mantém uma memória editável e guarda senhas em um cofre. O site é [nod.n8n.io](https://nod.n8n.io) e o código está em [n8n-io/nod](https://github.com/n8n-io/nod)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Nod é um download gratuito para macOS, Windows 11 e Linux x64, e também roda a partir do código-fonte ou em um servidor próprio.**"
        ],
        "columns": [
          "Sistema",
          "Download"
        ],
        "rows": [
          {
            "Sistema": "macOS 14+, Apple silicon",
            "Download": "[nod-arm64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-arm64.dmg)"
          },
          {
            "Sistema": "macOS 14+, Intel",
            "Download": "[nod-x64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-x64.dmg)"
          },
          {
            "Sistema": "Windows 11 x64 (prévia)",
            "Download": "[nod-Setup-x64.exe](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-Setup-x64.exe)"
          },
          {
            "Sistema": "Linux x64 (prévia Flatpak)",
            "Download": "[nod-linux-x64.flatpak](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-linux-x64.flatpak)"
          },
          {
            "Sistema": "Site",
            "Download": "[nod.n8n.io](https://nod.n8n.io)"
          },
          {
            "Sistema": "Página de privacidade",
            "Download": "[nod.n8n.io/docs/trust/privacy](https://nod.n8n.io/docs/trust/privacy/)"
          },
          {
            "Sistema": "Código-fonte",
            "Download": "[n8n-io/nod](https://github.com/n8n-io/nod)"
          }
        ],
        "note": "Segundo o [guia de instalação](https://nod.n8n.io/docs/get-started/install-desktop/), o Windows mostra n8n GmbH como editora (o SmartScreen pode avisar numa versão nova); Mac e Windows atualizam sozinhos."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Como instalar o Nod",
        "content": [
          "**No Mac, baixe o DMG, abra o Nod, deixe preparar o ambiente e conecte um modelo.**"
        ],
        "numberedItems": [
          "Baixe o instalador do seu sistema (tabela acima): DMG para Apple Silicon ou Intel, instalador Windows x64 ou Flatpak para Linux.",
          "Abra o Nod e escolha Get started para um assistente local ou Connect to a server.",
          "Aguarde o download do ambiente (cerca de 1,8 GB no Mac) com internet.",
          "Adicione um modelo em Settings, Models: chave de API, login de assinatura ou seu servidor.",
          "Revise Settings, Privacy & data e conecte os apps em Apps."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "O que você precisa",
        "content": [
          "**O aplicativo desktop não precisa de ferramentas de desenvolvimento, mas o assistente local baixa um ambiente de execução e, no Windows e no Linux, exige virtualização.**"
        ],
        "columns": [
          "Item",
          "Segundo as fontes"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Segundo as fontes": "macOS 14 ou posterior; cerca de 1,8 GB de download entre aplicativo e ambiente"
          },
          {
            "Item": "Windows",
            "Segundo as fontes": "Windows 11 x64; WSL 2, virtualização por hardware e 20 GB livres para o espaço de trabalho e o navegador; sem Windows on Arm"
          },
          {
            "Item": "Linux",
            "Segundo as fontes": "Prévia Flatpak x64; um cofre de segredos como GNOME Keyring ou KWallet; /dev/kvm para uso local"
          },
          {
            "Item": "Modelo",
            "Segundo as fontes": "Uma chave de API, um login com plano do ChatGPT ou do Claude, ou um servidor local com chamadas de ferramentas e 64.000 tokens de contexto"
          },
          {
            "Item": "A partir do código-fonte",
            "Segundo as fontes": "Node.js 24.21 ou posterior, pnpm e Docker"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**O Nod pode usar um modelo no seu computador ou qualquer servidor compatível com OpenAI.**"
        ],
        "items": [
          "O [guia de modelos locais](https://nod.n8n.io/docs/connect/local-models/) cita Ollama, LM Studio, vLLM e llama.cpp.",
          "O modelo precisa de chamadas de ferramentas e pelo menos 64.000 tokens de contexto.",
          "Exemplo com Ollama: baixe `gpt-oss:20b`, inicie com `OLLAMA_CONTEXT_LENGTH=65536 ollama serve` e use `http://localhost:11434/v1` no Nod.",
          "Seus pedidos vão para o endereço informado; dá para escolher um verificador separado para a checagem de segurança."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Estes recursos vêm do README e da documentação do projeto.**"
        ],
        "items": [
          "**Navegador e espaço de trabalho próprios.** O Nod trabalha em um espaço Linux privado e em seu próprio navegador, que você pode assumir quando um site precisa de você.",
          "**Aprovações.** O servidor verifica cada ação de aplicativo e cada passo do navegador que possa enviar, submeter ou alterar algo, e pergunta a você quando seu pedido ou suas regras não cobrem.",
          "**Cofre.** Senhas e cartões salvos ficam criptografados na máquina que executa o Nod e são preenchidos no site sem voltar ao modelo, segundo a página de privacidade.",
          "**Memória e agendamentos.** Notas que você pode ver, editar ou esquecer, e tarefas agendadas que rodam enquanto o computador que executa o Nod estiver ligado.",
          "**Modelos.** OpenAI, Anthropic, Gemini, OpenRouter, Bedrock, Vertex AI, Azure e mais de 20, ou Ollama, LM Studio, vLLM e llama.cpp.",
          "**Canais e aplicativos.** O aplicativo desktop, o Telegram e o WhatsApp, além de Gmail, Calendar, Slack, Notion, Linear, servidores MCP, APIs HTTP e ferramentas de linha de comando."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Pesquisa: comparar três ferramentas de projeto para uma equipe pequena, com preços em tabela.",
          "E-mail: achar mensagens de clientes sem resposta e redigir rascunhos.",
          "Sites: baixar a última fatura de um portal com seu login salvo.",
          "Agendamento: um resumo às sextas enquanto o computador que roda o Nod estiver ligado."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "Deixar o contexto padrão. A maioria dos servidores começa com 4.096 tokens e alguns cortam as instruções sem erro.",
          "Escolher um modelo sem chamadas de ferramentas: ele só conversa.",
          "Aprovar sem ler. A checagem é o julgamento de um modelo e pode errar ([aprovações](https://nod.n8n.io/docs/trust/approvals/)); modelos locais pequenos acertam menos.",
          "Ignorar os requisitos do Windows: o espaço local exige WSL 2, virtualização por hardware e 20 GB livres; o app de desktop não suporta Windows on Arm.",
          "Conectar uma assinatura do Claude sem ver os termos: o [guia de modelos](https://nod.n8n.io/docs/connect/models/) chama de experimental e diz que a Anthropic não aprovou assinaturas do Claude em produtos de terceiros.",
          "Usar em sites que proíbem automação: segundo o [guia do navegador](https://nod.n8n.io/docs/use/browser/), ele tenta um CAPTCHA até três vezes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**Segundo a documentação, o Nod mantém seus arquivos, sua memória e seus logins salvos na máquina que o executa, enquanto seu provedor de modelo, os aplicativos conectados e, por padrão, a n8n recebem dados.** O compartilhamento de dados de uso começa ativado para novos proprietários e envia uso de recursos, tipos de tarefa, falhas e respostas de integração; segundo a página, mensagens de chat, memória salva e gravações de tela ficam de fora. Os rastros de conversa começam desativados; se você ativar o serviço de rastros padrão da n8n, a equipe do Nod pode revisar suas conversas e resultados de aplicativos, guardados por 14 dias.",
          "As chamadas gerenciadas a aplicativos passam pelo serviço de conexão da n8n e pela Composio, que segundo a página opera com Zero Data Retention nas chamadas cobertas. Conteúdo privado visível em capturas de tela ainda pode chegar ao seu serviço de modelo. A [política de privacidade](https://n8n.io/legal/privacy/) e o [aviso legal](https://n8n.io/imprint/) da n8n GmbH indicam Berlim, Alemanha."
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
            "App": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Agente pessoal com aplicativo desktop e linha de comando"
          },
          {
            "App": "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Agente autônomo executado pela linha de comando ou por uma interface web"
          },
          {
            "App": "[Browser Use](/pt/power-local-llm/browser-use-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Biblioteca grátis / MIT; nuvem paga opcional",
            "Diferença principal": "Biblioteca Python que controla um navegador para o seu próprio código de agente"
          }
        ],
        "note": "Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Nod é gratuito?",
            "a": "Sim. Segundo o README, o Nod é gratuito e de código aberto; você traz seu provedor de modelo, que cobra diretamente, e um modelo local não custa nada por requisição."
          },
          {
            "q": "Preciso do n8n para usar o Nod?",
            "a": "Não. Segundo o README, o Nod é um aplicativo próprio feito pela equipe por trás do n8n e não é o assistente de IA do n8n."
          },
          {
            "q": "Funciona com o notebook fechado?",
            "a": "Ainda não, segundo o README; os agendamentos só rodam enquanto o computador que executa o Nod estiver ligado, e um Mac mini ou seu próprio servidor o mantém sempre ativo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Vale a pena experimentar o Nod se você quer um agente gratuito que você mesmo roda, com navegador e espaço próprios, que pergunta antes de ações importantes, com modelo em nuvem ou local. Antes de confiar: é uma prévia inicial, o compartilhamento de dados de uso vem ligado e pode ser desligado, e a checagem de segurança é o julgamento de um modelo que pode errar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Nod](https://github.com/n8n-io/nod) — README e licença, consultados em 25 de dezembro de 2026.",
          "[nod-v0.11.4](https://github.com/n8n-io/nod/releases/tag/nod-v0.11.4) — data da versão e arquivos de instalação.",
          "[Página de privacidade](https://nod.n8n.io/docs/trust/privacy/) / [política de privacidade da n8n](https://n8n.io/legal/privacy/) / [aviso legal](https://n8n.io/imprint/) — tratamento de dados e dados da empresa.",
          "[Guia de instalação](https://nod.n8n.io/docs/get-started/install-desktop/) / [guia de modelos locais](https://nod.n8n.io/docs/connect/local-models/) / [guia de modelos](https://nod.n8n.io/docs/connect/models/) / [guia do navegador](https://nod.n8n.io/docs/use/browser/) — instaladores, modelos, navegador e requisitos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review) — um agente pessoal com aplicativo desktop e linha de comando.",
          "[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo com interface web.",
          "[Análise do Browser Use](/pt/power-local-llm/browser-use-review) — uma biblioteca Python para agentes de navegador.",
          "[Agentes locais autônomos: o que realmente funciona](/pt/power-local-llm/autonomous-local-agents-actually-work) — o que modelos locais conseguem fazer em agentes autônomos."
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
    "title": "Nodレビュー：実行前に確認する自分用エージェント",
    "seoTitle": "Nodレビュー：実行前に確認する自分用エージェント",
    "intro": "Nodはn8nのチームが開発しています。専用のLinux作業環境とブラウザーを持ち、GmailやSlackなどに接続し、定期タスクを実行し、影響の大きい操作の前に確認します。本レビューは2026年12月24日のDesktop 0.11.4をもとに、導入、ローカルモデル、プライバシー、代替ツールを扱います。",
    "metaDescription": "Nodレビュー：n8n製の無料Apache-2.0エージェント。専用ブラウザーとLinux環境を持ち、頼んでいない送信や削除の前に確認します。導入とローカルモデル。",
    "twitterDescription": "Nodレビュー：n8n製の無料Apache-2.0エージェント。専用ブラウザーとLinux環境を持ち、頼んでいない送信や削除の前に確認します。導入とローカルモデル。",
    "audience": "自分のPCで動くパーソナルエージェントを探していて、何が外へ出るか、使えるモデル、成熟度、費用を知りたい方。",
    "readTime": "8分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Nod レビュー",
    "targetKeywords": [
      "Nod レビュー",
      "Nod n8n パーソナルエージェント",
      "Nod AIエージェント",
      "オープンソース パーソナルAIエージェント",
      "Nod ローカルモデル Ollama",
      "Nod デスクトップアプリ"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows 11 PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nodは、n8nが作る無料のApache-2.0パーソナルエージェントで、専用のブラウザーとLinux作業環境を持ち、頼んでいない送信・投稿・削除の前に確認するよう設計されています。** ドキュメントによると、保存したパスワードはモデルに返さずにサイトへ入力されます。自分のPCやサーバーで動き、クラウドのモデルかOllamaなどのローカルモデルを選べます。",
    "quickAnswerTop": {
      "ja": {
        "question": "Nodの特徴は何ですか？",
        "answer": "専用のブラウザーと作業環境で用事を片づけ、頼んでいない送信・投稿・削除の前に確認するよう設計されています。プライバシーページによると、Vaultのパスワードはモデルに返されません。",
        "bullets": [
          "無料のオープンソースで、費用はモデルのプロバイダーに自分で支払うか、ローカルモデルならゼロです。",
          "macOS、Windows 11、Linuxプレビュー向けのデスクトップアプリがあり、ソースやサーバーでも動きます。",
          "ローカルモデルにはツール呼び出しと64,000トークン以上のコンテキストが必要です。",
          "作者は初期のリサーチプレビューと呼んでおり、粗削りな点があります。"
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
        "label": "Nodとは",
        "anchor": "what-is-nod"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Nodの導入手順",
        "anchor": "how-to-set-up"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "プライバシーとネットワーク利用",
        "anchor": "privacy"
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
            "text": "Nodは、自分のPC上で専用のブラウザとLinux作業環境で動き、アプリに接続し、実行前に確認するオープンソースのパーソナルエージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリ、Telegram、WhatsAppでNodとチャットし、モデルとGmailやSlackなどのアプリを接続すると、返信の下書きやフォーム入力などの用事を、あなたの承認を待ちながら進めます。"
          }
        ],
        "items": [
          "保守状況：Desktop 0.11.4は2026年12月24日公開で、リポジトリには12月31日のコミットがあります。作成日は2026年9月25日です。",
          "ライセンス：リポジトリによるとApache-2.0。",
          "費用：無料。モデルのプロバイダーは自分で用意して支払います。",
          "モデル：OpenAI、Anthropic、Geminiなど20以上のプロバイダー、またはOllamaのようなOpenAI互換のローカルサーバー。",
          "提供元：リポジトリとn8nの法的表記によるとn8n GmbH。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはNodをインストール・テストしていません。本レビューは2027年1月1日に確認したリポジトリ、リリース、ドキュメントに基づき、動作の説明はプロジェクトの主張です。"
          }
        ]
      },
      "overview": {
        "id": "what-is-nod",
        "title": "Nodとは",
        "content": [
          "**Nodは1つのチャットで話しかけるパーソナルアシスタントで、専用のLinux作業環境とブラウザを持つため、質問に答えるだけでなく作業もこなせます。** リポジトリはn8nによる「Open source personal agent with its own computer」と説明しています。READMEによると、n8nのAIアシスタントではなく、利用にn8nは必要ありません。",
          "同じ会話にデスクトップアプリ、Webブラウザ、Telegram、WhatsAppからアクセスできます。[ドキュメント](https://nod.n8n.io/docs/get-started/what-is-nod/)によると、Gmail、カレンダー、Slack、Notion、Linearなどに接続し、スケジュールされたタスクを実行し、編集できるメモリを持ち、パスワードをVaultに保存します。ウェブサイトは[nod.n8n.io](https://nod.n8n.io)、コードは[n8n-io/nod](https://github.com/n8n-io/nod)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**NodはmacOS、Windows 11、Linux x64向けの無料ダウンロードで、ソースや自前のサーバーでも動きます。**"
        ],
        "columns": [
          "システム",
          "ダウンロード"
        ],
        "rows": [
          {
            "システム": "macOS 14以降、Apple silicon",
            "ダウンロード": "[nod-arm64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-arm64.dmg)"
          },
          {
            "システム": "macOS 14以降、Intel",
            "ダウンロード": "[nod-x64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-x64.dmg)"
          },
          {
            "システム": "Windows 11 x64（プレビュー）",
            "ダウンロード": "[nod-Setup-x64.exe](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-Setup-x64.exe)"
          },
          {
            "システム": "Linux x64（Flatpakプレビュー）",
            "ダウンロード": "[nod-linux-x64.flatpak](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-linux-x64.flatpak)"
          },
          {
            "システム": "ウェブサイト",
            "ダウンロード": "[nod.n8n.io](https://nod.n8n.io)"
          },
          {
            "システム": "プライバシーページ",
            "ダウンロード": "[nod.n8n.io/docs/trust/privacy](https://nod.n8n.io/docs/trust/privacy/)"
          },
          {
            "システム": "ソースコード",
            "ダウンロード": "[n8n-io/nod](https://github.com/n8n-io/nod)"
          }
        ],
        "note": "[インストールガイド](https://nod.n8n.io/docs/get-started/install-desktop/)によると、Windowsは発行元をn8n GmbHと表示します（新しい版ではSmartScreenが警告することがあります）。MacとWindowsは自動更新です。"
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Nodの導入手順",
        "content": [
          "**MacではDMGを入手してNodを開き、実行環境の準備を待ってからモデルを接続します。**"
        ],
        "numberedItems": [
          "上の表から自分のOS向けを入手：Apple SiliconかIntelのDMG、Windows x64インストーラー、LinuxのFlatpak。",
          "Nodを開き、ローカルで使うならGet started、サーバー接続ならConnect to a serverを選びます。",
          "実行環境のダウンロードを待ちます（Macで約1.8GB）。接続を保ってください。",
          "Settings → Modelsでモデルを追加：APIキー、プランのサインイン、自分のサーバー。",
          "Settings → Privacy & dataを確認し、Appsで使うアプリを接続します。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要な環境",
        "content": [
          "**デスクトップアプリに開発ツールは不要ですが、ローカルアシスタントはランタイムをダウンロードし、WindowsとLinuxでは仮想化が必要です。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "macOS",
            "情報源の記載": "macOS 14以降。アプリとランタイムで約1.8 GBのダウンロード"
          },
          {
            "項目": "Windows",
            "情報源の記載": "Windows 11 x64。作業環境とブラウザにWSL 2、ハードウェア仮想化、20 GBの空き容量が必要。Windows on Armは非対応"
          },
          {
            "項目": "Linux",
            "情報源の記載": "x64のFlatpakプレビュー。GNOME KeyringやKWalletなどのシークレットストア。ローカル利用には/dev/kvm"
          },
          {
            "項目": "モデル",
            "情報源の記載": "APIキー、ChatGPTまたはClaudeのプランでのサインイン、またはツール呼び出しと64,000トークンのコンテキストに対応したローカルサーバー"
          },
          {
            "項目": "ソースから",
            "情報源の記載": "Node.js 24.21以降、pnpm、Docker"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**Nodは自分のPCのモデルや、OpenAI互換のサーバーを使えます。**"
        ],
        "items": [
          "[ローカルモデルのガイド](https://nod.n8n.io/docs/connect/local-models/)はOllama、LM Studio、vLLM、llama.cppを挙げています。",
          "モデルにはツール呼び出しと64,000トークン以上のコンテキストが必要です。",
          "Ollamaの例：`gpt-oss:20b`を取得し、`OLLAMA_CONTEXT_LENGTH=65536 ollama serve`で起動して、Nodに`http://localhost:11434/v1`を入力します。",
          "チャットの要求は入力したアドレスに送られます。安全確認用の判定モデルは別に選べます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下の機能はREADMEとプロジェクトのドキュメントに基づきます。**"
        ],
        "items": [
          "**専用のブラウザと作業環境。** Nodは非公開のLinux作業環境と専用ブラウザで作業し、サイトが必要とするときはあなたが操作を引き継げます。",
          "**承認。** サーバーが、何かを送信・提出・変更しうるアプリ操作とブラウザ操作を確認し、依頼やルールで許可されていなければあなたに尋ねます。",
          "**Vault。** 保存したパスワードとカードはNodを動かすマシン上で暗号化され、モデルへ返さずにサイトへ入力されます（プライバシーページより）。",
          "**メモリとスケジュール。** 確認・編集・削除できるメモと、Nodを動かすPCが起動している間に実行されるスケジュールタスク。",
          "**モデル。** OpenAI、Anthropic、Gemini、OpenRouter、Bedrock、Vertex AI、Azureなど20以上、またはOllama、LM Studio、vLLM、llama.cpp。",
          "**チャンネルとアプリ。** デスクトップアプリ、Telegram、WhatsApp、およびGmail、カレンダー、Slack、Notion、Linear、MCPサーバー、HTTP API、コマンドラインツール。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "調査：小さなチーム向けの3つのプロジェクトツールを比べ、価格を表にする。",
          "メール：返信が必要な顧客メールを探して下書きを作る。",
          "サイト：保存したログインで先月の請求書をダウンロードする。",
          "定期実行：金曜に週のまとめを受け取る（NodのPCが起動中のみ）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "サーバーを既定のコンテキストのまま使う。多くは4,096トークンで始まり、指示が無警告で切れることがあります。",
          "ツール呼び出し非対応のモデルを選ぶ。チャットしかできません。",
          "読まずに承認する。確認はモデルの判断で誤ることがあります（[承認の仕組み](https://nod.n8n.io/docs/trust/approvals/)）。小型のローカルモデルは判断が不安定です。",
          "Windowsの要件を見落とす：ローカル環境にはWSL 2、ハードウェア仮想化、20GBの空きが必要で、デスクトップ版はWindows on Armに対応しません。",
          "Claudeのプランを規約を確認せずに接続する：[モデルのガイド](https://nod.n8n.io/docs/connect/models/)は実験的機能とし、Anthropicは第三者製品でのClaudeサブスクリプションを承認していないと説明しています。",
          "自動化を禁じるサイトで使う：[ブラウザーのガイド](https://nod.n8n.io/docs/use/browser/)によるとCAPTCHAを最大3回試します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとネットワーク利用",
        "content": [
          "**ドキュメントによると、Nodはファイル、メモリ、保存したログインを自分が動かすマシンに置き、モデルのプロバイダー、接続したアプリ、そして既定ではn8nがデータを受け取ります。** 利用データの共有は新規オーナーでオンから始まり、機能の利用、タスクの種類、失敗、オンボーディングの回答を送ります。ページによると、チャットメッセージ、保存したメモリ、画面録画は含まれません。会話トレースは初期状態でオフで、n8nの既定のトレースサービスをオンにすると、Nodチームが会話とアプリの結果を確認でき、14日間保管されます。",
          "管理されたアプリ呼び出しはn8nの接続サービスとComposioを通り、ページによると対象の呼び出しはZero Data Retentionで動きます。スクリーンショットに映る非公開の内容は、モデルのサービスに届くことがあります。n8n GmbHの[プライバシーポリシー](https://n8n.io/legal/privacy/)と[法的表記](https://n8n.io/imprint/)にはドイツのベルリンと記載されています。"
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
            "アプリ": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "対応プラットフォーム": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "デスクトップアプリとコマンドラインを備えたパーソナルエージェント"
          },
          {
            "アプリ": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
            "対応プラットフォーム": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "コマンドラインまたはWebインターフェースで動かす自律エージェント"
          },
          {
            "アプリ": "[Browser Use](/ja/power-local-llm/browser-use-review)",
            "対応プラットフォーム": "Windows、macOS、Linux",
            "価格／ライセンス": "無料ライブラリ／MIT、有料クラウドは任意",
            "主な違い": "自作のエージェントコード向けにブラウザを操作するPythonライブラリ"
          }
        ],
        "note": "競合の情報は頻繁に変わります。価格、ライセンス、対応プラットフォームは各アプリの掲載ページでご確認ください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Nodは無料ですか？",
            "a": "はい。READMEによると、Nodは無料のオープンソースで、モデルのプロバイダーは自分で用意して直接請求され、ローカルモデルはリクエストごとの費用がかかりません。"
          },
          {
            "q": "Nodを使うのにn8nは必要ですか？",
            "a": "いいえ。READMEによると、Nodはn8nのチームが作った独立したアプリで、n8nのAIアシスタントではありません。"
          },
          {
            "q": "ノートPCを閉じていても動きますか？",
            "a": "READMEによると、まだ動きません。スケジュールはNodを動かすPCが起動している間だけ実行され、Mac miniや自前のサーバーで常時稼働させられます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "専用のブラウザーと作業環境を持ち、重要な操作の前に確認する無料のセルフ運用エージェントを試したい人に向いています。モデルはクラウドでもローカルでも選べます。使う前に：早期プレビューであること、利用データの共有は標準でオン（オフにできる）こと、安全確認はモデルの判断で誤ることがある点に注意してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Nod](https://github.com/n8n-io/nod) — READMEとライセンス（2026年12月25日確認）。",
          "[nod-v0.11.4](https://github.com/n8n-io/nod/releases/tag/nod-v0.11.4) — リリース日とインストーラーファイル。",
          "[プライバシーページ](https://nod.n8n.io/docs/trust/privacy/) / [n8nのプライバシーポリシー](https://n8n.io/legal/privacy/) / [法的表記](https://n8n.io/imprint/) — データの扱いと会社情報。",
          "[インストールガイド](https://nod.n8n.io/docs/get-started/install-desktop/) / [ローカルモデルのガイド](https://nod.n8n.io/docs/connect/local-models/) / [モデルのガイド](https://nod.n8n.io/docs/connect/models/) / [ブラウザのガイド](https://nod.n8n.io/docs/use/browser/) — インストーラー、モデル、ブラウザ、要件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Hermes Agentレビュー](/ja/power-local-llm/hermes-agent-review) — デスクトップアプリとコマンドラインを備えたパーソナルエージェント。",
          "[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — Webインターフェースを持つ自律エージェント。",
          "[Browser Useレビュー](/ja/power-local-llm/browser-use-review) — ブラウザエージェント向けのPythonライブラリ。",
          "[自律型ローカルエージェント：本当に使えるもの](/ja/power-local-llm/autonomous-local-agents-actually-work) — 自律エージェントでローカルモデルにできること。"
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
    "title": "Nod 评测：行动前先征求同意的个人智能体",
    "seoTitle": "Nod 评测：行动前先征求同意的个人智能体",
    "intro": "Nod 出自 n8n 团队，拥有自己的 Linux 工作区和浏览器，可连接 Gmail、Slack 等应用，执行定时任务，并在重要操作前征求同意。本评测基于 2026 年 12 月 24 日的 Desktop 0.11.4，涵盖安装、本地模型、隐私与替代方案。",
    "metaDescription": "Nod 评测：n8n 出品的免费 Apache-2.0 智能体，自带浏览器和 Linux 工作区，未经要求的发送或删除前会先询问。涵盖安装与本地模型。",
    "twitterDescription": "Nod 评测：n8n 出品的免费 Apache-2.0 智能体，自带浏览器和 Linux 工作区，未经要求的发送或删除前会先询问。涵盖安装与本地模型。",
    "audience": "想在自己电脑上运行个人智能体，并需要了解哪些数据会离开电脑、哪些模型可用、成熟度如何以及费用的人。",
    "readTime": "阅读约8分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Nod 评测",
    "targetKeywords": [
      "Nod 评测",
      "Nod n8n 个人智能体",
      "Nod AI 智能体",
      "开源 个人 AI 智能体",
      "Nod 本地模型 Ollama",
      "Nod 桌面应用"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows 11 PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nod 是 n8n 推出的免费 Apache-2.0 个人智能体，在自己的浏览器和 Linux 工作区中工作，设计为在发送、发布或删除你未要求的内容前先征求同意。** 文档称，保存的密码填入网站时不会返回给模型。它运行在你的电脑或服务器上，可选云端模型或 Ollama 等本地模型。",
    "quickAnswerTop": {
      "zh": {
        "question": "Nod 有什么特别之处？",
        "answer": "Nod 在自己的浏览器和工作区里办事，设计为在发送、发布或删除你未要求的内容前先询问。隐私页面称 Vault 中的密码不会返回给模型。",
        "bullets": [
          "免费开源；模型提供商自付，使用本地模型则无需付费。",
          "提供 macOS、Windows 11 和 Linux 预览版桌面应用，也可从源码或服务器运行。",
          "本地模型需要支持工具调用，并至少有 64,000 个 token 的上下文。",
          "作者称其为早期研究预览版，会有不完善之处。"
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
        "label": "Nod 是什么？",
        "anchor": "what-is-nod"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Nod",
        "anchor": "how-to-set-up"
      },
      {
        "label": "配置要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "来源已证实的功能",
        "anchor": "key-features"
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
        "label": "隐私与网络使用",
        "anchor": "privacy"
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
            "text": "Nod 是一款开源个人智能体，在你的电脑上用自己的浏览器和 Linux 工作区工作，连接你的应用，并在行动前征求同意。"
          },
          {
            "type": "plain-terms",
            "text": "你在应用、Telegram 或 WhatsApp 中与 Nod 对话，连接模型以及 Gmail、Slack 等应用，它会起草回复、填写表单等，并等待你的批准。"
          }
        ],
        "items": [
          "维护情况：Desktop 0.11.4 于 2026 年 12 月 24 日发布，仓库有 12 月 31 日的提交；仓库创建于 2026 年 9 月 25 日。",
          "许可证：根据仓库为 Apache-2.0。",
          "费用：免费；你自备并自付模型提供商。",
          "模型：OpenAI、Anthropic、Gemini 等 20 多家提供商，或 Ollama 等兼容 OpenAI 的本地服务器。",
          "开发方：据仓库和 n8n 的法律声明为 n8n GmbH。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装或测试过 Nod。本评测依据 2027 年 1 月 1 日读取的仓库、发布版本和文档；行为描述均为项目方说法。"
          }
        ]
      },
      "overview": {
        "id": "what-is-nod",
        "title": "Nod 是什么？",
        "content": [
          "**Nod 是一个你在同一个聊天中与之交谈的个人助手；它有自己的 Linux 工作区和浏览器，因此能替你做事，而不只是回答问题。** 仓库称其为 n8n 推出的“Open source personal agent with its own computer”。根据 README，它不是 n8n AI 助手，使用它也不需要 n8n。",
          "你可以通过桌面应用、网页浏览器、Telegram 和 WhatsApp 访问同一个对话。据[文档](https://nod.n8n.io/docs/get-started/what-is-nod/)，它可连接 Gmail、日历、Slack、Notion、Linear 等应用，运行定时任务，保存可编辑的记忆，并把密码存入 Vault。网站是 [nod.n8n.io](https://nod.n8n.io)，代码在 [n8n-io/nod](https://github.com/n8n-io/nod)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Nod 可免费下载用于 macOS、Windows 11 和 Linux x64，也可从源码或自己托管的服务器运行。**"
        ],
        "columns": [
          "系统",
          "下载"
        ],
        "rows": [
          {
            "系统": "macOS 14+，Apple silicon",
            "下载": "[nod-arm64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-arm64.dmg)"
          },
          {
            "系统": "macOS 14+，Intel",
            "下载": "[nod-x64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-x64.dmg)"
          },
          {
            "系统": "Windows 11 x64（预览）",
            "下载": "[nod-Setup-x64.exe](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-Setup-x64.exe)"
          },
          {
            "系统": "Linux x64（Flatpak 预览）",
            "下载": "[nod-linux-x64.flatpak](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-linux-x64.flatpak)"
          },
          {
            "系统": "官方网站",
            "下载": "[nod.n8n.io](https://nod.n8n.io)"
          },
          {
            "系统": "隐私页面",
            "下载": "[nod.n8n.io/docs/trust/privacy](https://nod.n8n.io/docs/trust/privacy/)"
          },
          {
            "系统": "源代码",
            "下载": "[n8n-io/nod](https://github.com/n8n-io/nod)"
          }
        ],
        "note": "据[安装指南](https://nod.n8n.io/docs/get-started/install-desktop/)，Windows 显示发行者为 n8n GmbH（新版本仍可能触发 SmartScreen 提示）；Mac 和 Windows 自动更新。"
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "如何安装 Nod",
        "content": [
          "**Mac 上下载 DMG，打开 Nod，等它准备好运行环境后连接模型。**"
        ],
        "numberedItems": [
          "按系统下载安装包（见上表）：Apple Silicon 或 Intel 版 DMG、Windows x64 安装程序或 Linux Flatpak。",
          "打开 Nod，本地使用选 Get started，连接服务器选 Connect to a server。",
          "等待运行环境下载（Mac 约 1.8 GB），保持联网。",
          "在 Settings → Models 添加模型：API 密钥、订阅登录或自己的服务器。",
          "检查 Settings → Privacy & data，再在 Apps 中连接需要的应用。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "配置要求",
        "content": [
          "**桌面应用不需要开发工具，但本地助手会下载运行时，在 Windows 和 Linux 上还需要虚拟化。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "macOS",
            "来源说明": "macOS 14 或更高；应用和运行时约需下载 1.8 GB"
          },
          {
            "项目": "Windows",
            "来源说明": "Windows 11 x64；工作区和浏览器需要 WSL 2、硬件虚拟化和 20 GB 可用磁盘；不支持 Windows on Arm"
          },
          {
            "项目": "Linux",
            "来源说明": "x64 Flatpak 预览版；需要 GNOME Keyring 或 KWallet 等密钥存储；本地使用需要 /dev/kvm"
          },
          {
            "项目": "模型",
            "来源说明": "API 密钥、ChatGPT 或 Claude 套餐登录，或支持工具调用且有 64,000 token 上下文的本地服务器"
          },
          {
            "项目": "从源码运行",
            "来源说明": "Node.js 24.21 或更高、pnpm 和 Docker"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**Nod 可使用本机模型或任何 OpenAI 兼容服务器。**"
        ],
        "items": [
          "[本地模型指南](https://nod.n8n.io/docs/connect/local-models/)列出 Ollama、LM Studio、vLLM 和 llama.cpp。",
          "模型需支持工具调用，并提供至少 64,000 token 的上下文。",
          "Ollama 示例：拉取 `gpt-oss:20b`，用 `OLLAMA_CONTEXT_LENGTH=65536 ollama serve` 启动，在 Nod 中填写 `http://localhost:11434/v1`。",
          "聊天请求发往你填写的地址；安全检查可另选检查模型。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下功能来自 README 和项目文档。**"
        ],
        "items": [
          "**自己的浏览器和工作区。** Nod 在私有的 Linux 工作区和自己的浏览器中工作，网站需要你时你可以接管。",
          "**审批。** 服务器会检查每个可能发送、提交或更改内容的应用操作和浏览器步骤，当你的请求或规则未涵盖时会询问你。",
          "**Vault。** 保存的密码和银行卡在运行 Nod 的机器上加密，并填入网站而不会返回给模型（隐私页面所述）。",
          "**记忆与定时任务。** 可查看、编辑或删除的笔记，以及在运行 Nod 的电脑开机期间执行的定时任务。",
          "**模型。** OpenAI、Anthropic、Gemini、OpenRouter、Bedrock、Vertex AI、Azure 等 20 多家，或 Ollama、LM Studio、vLLM 和 llama.cpp。",
          "**渠道与应用。** 桌面应用、Telegram 和 WhatsApp，以及 Gmail、日历、Slack、Notion、Linear、MCP 服务器、HTTP API 和命令行工具。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "调研：为小团队比较三款项目工具，把价格做成表格。",
          "邮件：找出仍需回复的客户邮件并起草回信。",
          "网站：用保存的登录信息下载上月账单。",
          "定时任务：每周五收到总结（运行 Nod 的电脑需开机）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "让服务器保持默认上下文。多数从 4,096 token 起步，有些会无提示地截断 Nod 的指令。",
          "选择不支持工具调用的模型，它只能聊天。",
          "不阅读就批准。检查是模型判断，可能出错（[审批机制](https://nod.n8n.io/docs/trust/approvals/)）；小型本地模型更不可靠。",
          "忽略 Windows 要求：本地工作区需 WSL 2、硬件虚拟化和 20 GB 空间；桌面版不支持 Windows on Arm。",
          "未看条款就连接 Claude 订阅：[模型指南](https://nod.n8n.io/docs/connect/models/)称其为实验功能，并称 Anthropic 未批准在第三方产品中使用 Claude 订阅。",
          "用于禁止自动化的网站：据[浏览器指南](https://nod.n8n.io/docs/use/browser/)，它最多尝试三次 CAPTCHA。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与网络使用",
        "content": [
          "**据其文档，Nod 把你的文件、记忆和已保存的登录留在运行它的机器上，而模型提供商、已连接的应用以及默认情况下的 n8n 会收到数据。** 使用数据共享对新用户默认开启，会发送功能使用情况、任务类型、失败和引导问卷答案；页面称聊天消息、已保存的记忆和屏幕录制不包含在内。对话追踪默认关闭；若开启 n8n 的默认追踪服务，Nod 团队可查看你的对话和应用结果，保存 14 天。",
          "托管的应用调用经过 n8n 的连接服务和 Composio，页面称对涵盖的调用启用 Zero Data Retention。截图中可见的私密内容仍可能到达你的模型服务。n8n GmbH 的[隐私政策](https://n8n.io/legal/privacy/)和[法律声明](https://n8n.io/imprint/)写明柏林，德国。"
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
            "应用": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "带桌面应用和命令行的个人智能体"
          },
          {
            "应用": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "通过命令行或网页界面运行的自主智能体"
          },
          {
            "应用": "[Browser Use](/zh/power-local-llm/browser-use-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费库 / MIT；可选付费云服务",
            "主要区别": "为你自己的智能体代码操控浏览器的 Python 库"
          }
        ],
        "note": "竞品信息变化较快；请在各应用自己的页面上确认当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Nod 免费吗？",
            "a": "免费。README 称 Nod 免费开源；模型提供商由你自备并直接向你计费，使用本地模型每次请求不产生费用。"
          },
          {
            "q": "使用 Nod 需要 n8n 吗？",
            "a": "不需要。README 称 Nod 是 n8n 团队做的独立应用，不是 n8n AI 助手。"
          },
          {
            "q": "笔记本合上后还能工作吗？",
            "a": "据 README，目前不能；定时任务只在运行 Nod 的电脑开机时执行，用 Mac mini 或自己的服务器可让它常开。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想试一个免费的自托管智能体，拥有自己的浏览器和工作区、重要操作前先询问、可用云端或本地模型，Nod 值得一试。使用前请注意：它仍是早期预览版，使用数据共享默认开启（可关闭），安全检查是模型的判断，可能出错。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Nod](https://github.com/n8n-io/nod) — README 和许可证，2026 年 12 月 25 日核对。",
          "[nod-v0.11.4](https://github.com/n8n-io/nod/releases/tag/nod-v0.11.4) — 发布日期和安装文件。",
          "[隐私页面](https://nod.n8n.io/docs/trust/privacy/) / [n8n 隐私政策](https://n8n.io/legal/privacy/) / [法律声明](https://n8n.io/imprint/) — 数据处理和公司信息。",
          "[安装指南](https://nod.n8n.io/docs/get-started/install-desktop/) / [本地模型指南](https://nod.n8n.io/docs/connect/local-models/) / [模型指南](https://nod.n8n.io/docs/connect/models/) / [浏览器指南](https://nod.n8n.io/docs/use/browser/) — 安装包、模型、浏览器和要求。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Hermes Agent 评测](/zh/power-local-llm/hermes-agent-review) — 带桌面应用和命令行的个人智能体。",
          "[Agent Zero 评测](/zh/power-local-llm/agent-zero-review) — 带网页界面的自主智能体。",
          "[Browser Use 评测](/zh/power-local-llm/browser-use-review) — 面向浏览器智能体的 Python 库。",
          "[自主本地智能体：真正可行的做法](/zh/power-local-llm/autonomous-local-agents-actually-work) — 本地模型在自主智能体中能做什么。"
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
    "title": "مراجعة Nod: وكيل شخصي يسأل قبل أن يتصرف",
    "seoTitle": "مراجعة Nod: وكيل شخصي يسأل قبل أن يتصرف",
    "intro": "يأتي Nod من فريق n8n. له مساحة Linux ومتصفح خاصان، ويتصل بتطبيقات مثل Gmail وSlack، وينفّذ مهام مجدولة، ويسأل قبل الإجراءات المهمة. تتناول هذه المراجعة التثبيت والنماذج المحلية والخصوصية والبدائل، استناداً إلى Desktop 0.11.4 الصادر في 24 ديسمبر 2026.",
    "metaDescription": "مراجعة Nod: وكيل مجاني برخصة Apache-2.0 من n8n بمتصفح ومساحة Linux خاصين به، يسأل قبل إرسال أو حذف لم تطلبه. التثبيت والنماذج المحلية.",
    "twitterDescription": "مراجعة Nod: وكيل مجاني برخصة Apache-2.0 من n8n بمتصفح ومساحة Linux خاصين به، يسأل قبل إرسال أو حذف لم تطلبه. التثبيت والنماذج المحلية.",
    "audience": "من يريدون وكيلًا شخصيًا على حاسوبهم ويحتاجون إلى معرفة ما يغادره وأي النماذج تعمل ومدى نضجه وكم يكلف.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Nod",
    "targetKeywords": [
      "مراجعة nod",
      "nod n8n وكيل شخصي",
      "nod وكيل ذكاء اصطناعي",
      "وكيل ذكاء اصطناعي شخصي مفتوح المصدر",
      "nod نموذج محلي ollama",
      "nod تطبيق سطح المكتب"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows 11 PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nod وكيل شخصي مجاني برخصة Apache-2.0 من n8n، يعمل في متصفحه ومساحة Linux الخاصة به، وصُمّم ليسأل قبل أن يرسل أو ينشر أو يحذف شيئاً لم تطلبه.** بحسب توثيقه تُعبّأ كلمات المرور المحفوظة دون إعادتها إلى النموذج. يعمل على حاسوبك أو خادمك بنموذج سحابي تختاره أو محلي مثل Ollama.",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يميّز Nod؟",
        "answer": "ينجز Nod المهام في متصفحه ومساحته، وصُمّم ليسأل قبل أن يرسل أو ينشر أو يحذف ما لم تطلبه. وبحسب صفحة الخصوصية لا تُعاد كلمات مرور Vault إلى النموذج.",
        "bullets": [
          "مجاني ومفتوح المصدر؛ تدفع لمزوّد النموذج، أو لا شيء مع نموذج محلي.",
          "تطبيق لسطح المكتب لأنظمة macOS وWindows 11 ونسخة تجريبية لـ Linux؛ ويعمل أيضًا من الشيفرة المصدرية أو على خادم.",
          "يحتاج النموذج المحلي إلى استدعاء الأدوات وسياق لا يقل عن 64,000 رمز.",
          "يصفه صانعه بأنه معاينة بحثية مبكرة، فتوقّع بعض الخشونة."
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
        "label": "ما هو Nod؟",
        "anchor": "what-is-nod"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيف تثبّت Nod",
        "anchor": "how-to-set-up"
      },
      {
        "label": "ما تحتاجه",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "الخصوصية واستخدام الشبكة",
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
            "text": "Nod وكيل شخصي مفتوح المصدر يعمل على حاسوبك بمتصفحه ومساحة Linux الخاصتين به، ويتصل بتطبيقاتك ويسأل قبل أن يتصرف."
          },
          {
            "type": "plain-terms",
            "text": "تدردش مع Nod في التطبيق أو Telegram أو WhatsApp، وتربط نموذجًا وتطبيقات مثل Gmail أو Slack، فينجز مهام مثل صياغة الردود وملء النماذج مع انتظار موافقتك."
          }
        ],
        "items": [
          "الصيانة: صدر Desktop 0.11.4 في 24 ديسمبر 2026 وفي المستودع تحديثات بتاريخ 31 ديسمبر 2026، وأُنشئ في 25 سبتمبر 2026.",
          "الرخصة: Apache-2.0 بحسب المستودع.",
          "التكلفة: مجاني؛ تحضر مزوّد النموذج وتدفع له بنفسك.",
          "النماذج: OpenAI وAnthropic وGemini وأكثر من 20 مزوّدًا آخر، أو خادم محلي متوافق مع OpenAI مثل Ollama.",
          "الجهة المطوِّرة: n8n GmbH بحسب المستودع والبيانات القانونية لـ n8n."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum أداة Nod ولم تختبرها. تعتمد هذه المراجعة على المستودع والإصدارات والتوثيق، وقد قُرئت في 1 يناير 2027، ووصف السلوك هو ما يعلنه المشروع."
          }
        ]
      },
      "overview": {
        "id": "what-is-nod",
        "title": "ما هو Nod؟",
        "content": [
          "**Nod مساعد شخصي تتحدث معه في دردشة واحدة؛ له مساحة Linux ومتصفح خاصان به، فيستطيع إنجاز عمل نيابةً عنك لا الإجابة فقط.** يصفه المستودع بأنه «Open source personal agent with its own computer» من n8n. وبحسب README ليس هو مساعد n8n للذكاء الاصطناعي ولا تحتاج إلى n8n لاستخدامه.",
          "تصل إلى المحادثة نفسها من تطبيق سطح المكتب أو متصفح الويب أو Telegram أو WhatsApp. وبحسب [الوثائق](https://nod.n8n.io/docs/get-started/what-is-nod/) يتصل بتطبيقات مثل Gmail والتقويم وSlack وNotion وLinear، وينفذ مهامًا مجدولة، ويحتفظ بذاكرة قابلة للتعديل، ويحفظ كلمات المرور في Vault. الموقع هو [nod.n8n.io](https://nod.n8n.io) والشيفرة في [n8n-io/nod](https://github.com/n8n-io/nod)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**Nod تنزيل مجاني لأنظمة macOS وWindows 11 وLinux x64، ويعمل أيضًا من الشيفرة المصدرية أو على خادم تستضيفه بنفسك.**"
        ],
        "columns": [
          "النظام",
          "التنزيل"
        ],
        "rows": [
          {
            "النظام": "macOS 14+ وApple silicon",
            "التنزيل": "[nod-arm64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-arm64.dmg)"
          },
          {
            "النظام": "macOS 14+ وIntel",
            "التنزيل": "[nod-x64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-x64.dmg)"
          },
          {
            "النظام": "Windows 11 x64 (معاينة)",
            "التنزيل": "[nod-Setup-x64.exe](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-Setup-x64.exe)"
          },
          {
            "النظام": "Linux x64 (معاينة Flatpak)",
            "التنزيل": "[nod-linux-x64.flatpak](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-linux-x64.flatpak)"
          },
          {
            "النظام": "الموقع الإلكتروني",
            "التنزيل": "[nod.n8n.io](https://nod.n8n.io)"
          },
          {
            "النظام": "صفحة الخصوصية",
            "التنزيل": "[nod.n8n.io/docs/trust/privacy](https://nod.n8n.io/docs/trust/privacy/)"
          },
          {
            "النظام": "الشيفرة المصدرية",
            "التنزيل": "[n8n-io/nod](https://github.com/n8n-io/nod)"
          }
        ],
        "note": "بحسب [دليل التثبيت](https://nod.n8n.io/docs/get-started/install-desktop/) يعرض Windows اسم n8n GmbH ناشراً (وقد يحذّر SmartScreen من إصدار جديد)، ويتحدّث Mac وWindows تلقائياً."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "كيف تثبّت Nod",
        "content": [
          "**على Mac نزّل ملف DMG وافتح Nod ودعه يجهّز بيئته ثم صِل نموذجاً.**"
        ],
        "numberedItems": [
          "نزّل المثبّت المناسب (الجدول أعلاه): DMG لمعالجات Apple أو Intel، أو مثبّت Windows x64، أو Flatpak لنظام Linux.",
          "افتح Nod واختر Get started لمساعد محلي أو Connect to a server.",
          "انتظر تنزيل البيئة (نحو 1.8 غيغابايت على Mac) مع بقاء الاتصال.",
          "أضف نموذجاً من Settings ثم Models: مفتاح API أو تسجيل دخول باشتراك أو خادمك.",
          "راجع Settings ثم Privacy & data، وصِل التطبيقات من Apps."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "ما تحتاجه",
        "content": [
          "**لا يحتاج تطبيق سطح المكتب إلى أدوات تطوير، لكن المساعد المحلي ينزّل بيئة تشغيل ويحتاج في Windows وLinux إلى المحاكاة الافتراضية.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "macOS",
            "ما تقوله المصادر": "macOS 14 أو أحدث؛ نحو 1.8 غيغابايت لتنزيل التطبيق وبيئة التشغيل"
          },
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 11 x64؛ يلزم WSL 2 ومحاكاة افتراضية عتادية و20 غيغابايت فارغة لمساحة العمل والمتصفح؛ لا يدعم Windows on Arm"
          },
          {
            "البند": "Linux",
            "ما تقوله المصادر": "معاينة Flatpak بنظام x64؛ مخزن أسرار مثل GNOME Keyring أو KWallet؛ و/dev/kvm للاستخدام المحلي"
          },
          {
            "البند": "النموذج",
            "ما تقوله المصادر": "مفتاح API أو تسجيل دخول بخطة ChatGPT أو Claude أو خادم محلي يدعم استدعاء الأدوات بسياق 64,000 رمز"
          },
          {
            "البند": "من الشيفرة المصدرية",
            "ما تقوله المصادر": "Node.js 24.21 أو أحدث وpnpm وDocker"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**يستطيع Nod استخدام نموذج على حاسوبك أو أي خادم متوافق مع OpenAI.**"
        ],
        "items": [
          "يذكر [دليل النماذج المحلية](https://nod.n8n.io/docs/connect/local-models/) Ollama وLM Studio وvLLM وllama.cpp.",
          "يحتاج النموذج إلى استدعاء الأدوات وسياق لا يقل عن 64,000 رمز.",
          "مثال Ollama: نزّل `gpt-oss:20b` وشغّله بالأمر `OLLAMA_CONTEXT_LENGTH=65536 ollama serve` وأدخل `http://localhost:11434/v1` في Nod.",
          "تذهب طلبات المحادثة إلى العنوان الذي تدخله، ويمكن اختيار نموذج فحص مستقل للأمان."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**هذه الميزات مأخوذة من ملف README وتوثيق المشروع.**"
        ],
        "items": [
          "**متصفح ومساحة عمل خاصان.** يعمل Nod في مساحة Linux خاصة وفي متصفحه الخاص، ويمكنك تولّيه عندما يحتاجك موقع ما.",
          "**الموافقات.** يفحص الخادم كل إجراء في تطبيق وكل خطوة في المتصفح قد ترسل شيئًا أو تقدّمه أو تغيّره، ويسألك عندما لا يغطيه طلبك أو قواعدك.",
          "**Vault.** تبقى كلمات المرور والبطاقات المحفوظة مشفّرة على الجهاز الذي يشغّل Nod وتُملأ في الموقع دون عودتها إلى النموذج بحسب صفحة الخصوصية.",
          "**الذاكرة والجداول.** ملاحظات يمكنك رؤيتها وتعديلها ونسيانها، ومهام مجدولة تعمل ما دام الحاسوب الذي يشغّل Nod قيد التشغيل.",
          "**النماذج.** OpenAI وAnthropic وGemini وOpenRouter وBedrock وVertex AI وAzure وأكثر من 20 غيرها، أو Ollama وLM Studio وvLLM وllama.cpp.",
          "**القنوات والتطبيقات.** تطبيق سطح المكتب وTelegram وWhatsApp، إضافة إلى Gmail والتقويم وSlack وNotion وLinear وخوادم MCP وواجهات HTTP وأدوات سطر الأوامر."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "البحث: مقارنة ثلاث أدوات مشاريع لفريق صغير مع جدول للأسعار.",
          "البريد: العثور على رسائل العملاء التي تنتظر رداً وصياغة ردود.",
          "المواقع: تنزيل فاتورة الشهر الماضي باستخدام بيانات الدخول المحفوظة.",
          "الجدولة: ملخص كل جمعة ما دام الحاسوب المشغّل لـNod يعمل."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "ترك سياق الخادم الافتراضي. تبدأ معظم الخوادم بـ4,096 رمزاً وبعضها يقتطع تعليمات Nod دون تنبيه.",
          "اختيار نموذج بلا استدعاء أدوات؛ فلن يفعل سوى المحادثة.",
          "الموافقة دون قراءة. الفحص حكم نموذج وقد يخطئ ([الموافقات](https://nod.n8n.io/docs/trust/approvals/))، والنماذج المحلية الصغيرة أقل موثوقية.",
          "إغفال متطلبات Windows: المساحة المحلية تحتاج WSL 2 وافتراضية عتادية و20 غيغابايت، ولا يدعم تطبيق سطح المكتب Windows on Arm.",
          "ربط اشتراك Claude دون قراءة الشروط: يصفه [دليل النماذج](https://nod.n8n.io/docs/connect/models/) بالتجريبي ويذكر أن Anthropic لم توافق على اشتراكات Claude داخل منتجات الطرف الثالث.",
          "استخدامه في مواقع تمنع الأتمتة: بحسب [دليل المتصفح](https://nod.n8n.io/docs/use/browser/) يحاول حل CAPTCHA حتى ثلاث مرات."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية واستخدام الشبكة",
        "content": [
          "**بحسب وثائقه يُبقي Nod ملفاتك وذاكرتك وعمليات تسجيل الدخول المحفوظة على الجهاز الذي يشغّله، بينما يتلقى مزوّد النموذج والتطبيقات المتصلة، وn8n افتراضيًا، بعض البيانات.** تبدأ مشاركة بيانات الاستخدام مفعّلة للمالكين الجدد وترسل استخدام الميزات وأنواع المهام والأعطال وإجابات التهيئة؛ وتقول الصفحة إن رسائل الدردشة والذاكرة المحفوظة وتسجيلات الشاشة لا تدخل فيها. وتبدأ آثار المحادثات متوقفة؛ وإن فعّلت خدمة الآثار الافتراضية لدى n8n يستطيع فريق Nod مراجعة محادثاتك ونتائج التطبيقات، وتُحفظ 14 يومًا.",
          "تمر استدعاءات التطبيقات المُدارة عبر خدمة الاتصال لدى n8n وComposio، وتقول الصفحة إنها تعمل بنظام Zero Data Retention للاستدعاءات المشمولة. وقد يصل المحتوى الخاص الظاهر في لقطات الشاشة إلى خدمة النموذج لديك. وتذكر [سياسة الخصوصية](https://n8n.io/legal/privacy/) و[البيانات القانونية](https://n8n.io/imprint/) لدى n8n GmbH مدينة برلين في ألمانيا."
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
            "التطبيق": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "وكيل شخصي بتطبيق لسطح المكتب وسطر أوامر"
          },
          {
            "التطبيق": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "وكيل مستقل يعمل من سطر الأوامر أو واجهة ويب"
          },
          {
            "التطبيق": "[Browser Use](/ar/power-local-llm/browser-use-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الرخصة": "مكتبة مجانية / MIT؛ سحابة مدفوعة اختيارية",
            "الفرق الأبرز": "مكتبة Python تتحكم في متصفح لشيفرة الوكيل الخاصة بك"
          }
        ],
        "note": "تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والرخصة والمنصات الحالية في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Nod مجاني؟",
            "a": "نعم. يقول README إن Nod مجاني ومفتوح المصدر؛ تحضر مزوّد النموذج الذي يحاسبك مباشرة، ولا يكلف النموذج المحلي شيئًا لكل طلب."
          },
          {
            "q": "هل أحتاج إلى n8n لاستخدام Nod؟",
            "a": "لا. يقول README إن Nod تطبيق مستقل من الفريق وراء n8n وليس مساعد n8n للذكاء الاصطناعي."
          },
          {
            "q": "هل يعمل والحاسوب المحمول مغلق؟",
            "a": "ليس بعد بحسب README؛ فالجداول تعمل فقط ما دام الحاسوب الذي يشغّل Nod قيد التشغيل، ويبقيه Mac mini أو خادمك الخاص يعمل دائمًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Nod التجربة إن أردت وكيلاً مجانياً تديره بنفسك، له متصفحه ومساحته، ويسأل قبل الإجراءات المهمة، بنموذج سحابي أو محلي. انتبه قبل الاعتماد عليه: هو معاينة مبكرة، ومشاركة بيانات الاستخدام مفعّلة افتراضياً ويمكن إيقافها، وفحص الأمان حكم يصدره نموذج وقد يخطئ."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Nod](https://github.com/n8n-io/nod) — README والرخصة، روجعا في 25 ديسمبر 2026.",
          "[nod-v0.11.4](https://github.com/n8n-io/nod/releases/tag/nod-v0.11.4) — تاريخ الإصدار وملفات التثبيت.",
          "[صفحة الخصوصية](https://nod.n8n.io/docs/trust/privacy/) / [سياسة خصوصية n8n](https://n8n.io/legal/privacy/) / [البيانات القانونية](https://n8n.io/imprint/) — معالجة البيانات وبيانات الشركة.",
          "[دليل التثبيت](https://nod.n8n.io/docs/get-started/install-desktop/) / [دليل النماذج المحلية](https://nod.n8n.io/docs/connect/local-models/) / [دليل النماذج](https://nod.n8n.io/docs/connect/models/) / [دليل المتصفح](https://nod.n8n.io/docs/use/browser/) — ملفات التثبيت والنماذج والمتصفح والمتطلبات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review) — وكيل شخصي بتطبيق لسطح المكتب وسطر أوامر.",
          "[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل بواجهة ويب.",
          "[مراجعة Browser Use](/ar/power-local-llm/browser-use-review) — مكتبة Python لوكلاء المتصفح.",
          "[الوكلاء المحليون المستقلون: ما الذي يعمل فعلًا](/ar/power-local-llm/autonomous-local-agents-actually-work) — ما تستطيع النماذج المحلية فعله في الوكلاء المستقلين."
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
    "title": "Nod 리뷰: 행동하기 전에 먼저 묻는 개인 에이전트",
    "seoTitle": "Nod 리뷰: 행동하기 전에 먼저 묻는 개인 에이전트",
    "intro": "Nod는 n8n 팀이 만듭니다. 전용 Linux 작업 공간과 브라우저를 갖추고 Gmail, Slack 같은 앱에 연결하며 예약 작업을 실행하고 중요한 행동 전에 확인합니다. 이 리뷰는 2026년 12월 24일의 Desktop 0.11.4를 기준으로 설치, 로컬 모델, 개인정보, 대안을 다룹니다.",
    "metaDescription": "Nod 리뷰: n8n의 무료 Apache-2.0 에이전트. 전용 브라우저와 Linux 작업 공간을 갖추고 요청하지 않은 전송이나 삭제 전에 묻습니다. 설치와 로컬 모델.",
    "twitterDescription": "Nod 리뷰: n8n의 무료 Apache-2.0 에이전트. 전용 브라우저와 Linux 작업 공간을 갖추고 요청하지 않은 전송이나 삭제 전에 묻습니다. 설치와 로컬 모델.",
    "audience": "자기 컴퓨터에서 개인 에이전트를 쓰려는 분으로, 무엇이 밖으로 나가는지, 어떤 모델이 되는지, 얼마나 성숙했는지, 비용이 얼마인지 알고 싶은 분.",
    "readTime": "8분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Nod 리뷰",
    "targetKeywords": [
      "Nod 리뷰",
      "Nod n8n 개인 에이전트",
      "Nod AI 에이전트",
      "오픈소스 개인 AI 에이전트",
      "Nod 로컬 모델 Ollama",
      "Nod 데스크톱 앱"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple Silicon",
      "Intel Mac",
      "Windows 11 PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nod는 n8n이 만든 무료 Apache-2.0 개인 에이전트로, 전용 브라우저와 Linux 작업 공간에서 일하며 요청하지 않은 전송, 게시, 삭제 전에 확인하도록 설계되었습니다.** 문서에 따르면 저장된 비밀번호는 모델에 반환되지 않은 채 사이트에 입력됩니다. 내 컴퓨터나 서버에서 실행하며 원하는 클라우드 모델이나 Ollama 같은 로컬 모델을 씁니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Nod의 특징은 무엇인가요?",
        "answer": "Nod는 전용 브라우저와 작업 공간에서 일을 처리하며, 요청하지 않은 전송, 게시, 삭제 전에 확인하도록 설계되었습니다. 개인정보 페이지에 따르면 Vault의 비밀번호는 모델에 반환되지 않습니다.",
        "bullets": [
          "무료 오픈소스이며 모델 제공업체 비용은 직접 내고, 로컬 모델이면 무료입니다.",
          "macOS, Windows 11, Linux 미리보기용 데스크톱 앱이 있으며 소스나 서버에서도 실행됩니다.",
          "로컬 모델은 도구 호출과 최소 64,000토큰의 컨텍스트가 필요합니다.",
          "제작자는 초기 연구 미리보기라고 하므로 거친 부분이 있을 수 있습니다."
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
        "label": "Nod란",
        "anchor": "what-is-nod"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "Nod 설치 방법",
        "anchor": "how-to-set-up"
      },
      {
        "label": "필요한 사양",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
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
        "label": "개인정보 보호와 네트워크 사용",
        "anchor": "privacy"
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
            "text": "Nod는 내 컴퓨터에서 자체 브라우저와 Linux 작업 공간으로 일하고, 앱에 연결하며, 행동하기 전에 묻는 오픈소스 개인 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱, Telegram, WhatsApp에서 Nod와 채팅하고, 모델과 Gmail, Slack 같은 앱을 연결하면 답장 초안 작성이나 양식 입력 같은 일을 승인을 기다리며 처리합니다."
          }
        ],
        "items": [
          "유지보수: Desktop 0.11.4는 2026년 12월 24일에 출시되었고 저장소에 12월 31일 커밋이 있습니다. 저장소는 2026년 9월 25일에 만들어졌습니다.",
          "라이선스: 저장소 기준 Apache-2.0.",
          "비용: 무료이며 모델 제공업체는 직접 마련해 비용을 냅니다.",
          "모델: OpenAI, Anthropic, Gemini 등 20곳 이상, 또는 Ollama 같은 OpenAI 호환 로컬 서버.",
          "제작: 저장소와 n8n 법적 고지에 따르면 n8n GmbH."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Nod를 설치하거나 테스트하지 않았습니다. 이 리뷰는 2027년 1월 1일에 확인한 저장소, 릴리스, 문서를 바탕으로 하며 동작 설명은 프로젝트의 주장입니다."
          }
        ]
      },
      "overview": {
        "id": "what-is-nod",
        "title": "Nod란",
        "content": [
          "**Nod는 하나의 채팅으로 대화하는 개인 비서로, 자체 Linux 작업 공간과 브라우저가 있어 질문에 답하는 데 그치지 않고 일을 대신 할 수 있습니다.** 저장소는 n8n이 만든 “Open source personal agent with its own computer”라고 설명합니다. README에 따르면 n8n AI 어시스턴트가 아니며 쓰는 데 n8n은 필요 없습니다.",
          "같은 대화를 데스크톱 앱, 웹 브라우저, Telegram, WhatsApp에서 이어갈 수 있습니다. [문서](https://nod.n8n.io/docs/get-started/what-is-nod/)에 따르면 Gmail, 캘린더, Slack, Notion, Linear 등에 연결하고, 예약 작업을 실행하며, 편집 가능한 메모리를 유지하고, 비밀번호를 Vault에 저장합니다. 웹사이트는 [nod.n8n.io](https://nod.n8n.io), 코드는 [n8n-io/nod](https://github.com/n8n-io/nod)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**Nod는 macOS, Windows 11, Linux x64용 무료 다운로드이며 소스나 직접 운영하는 서버에서도 실행됩니다.**"
        ],
        "columns": [
          "시스템",
          "다운로드"
        ],
        "rows": [
          {
            "시스템": "macOS 14+, Apple silicon",
            "다운로드": "[nod-arm64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-arm64.dmg)"
          },
          {
            "시스템": "macOS 14+, Intel",
            "다운로드": "[nod-x64.dmg](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-x64.dmg)"
          },
          {
            "시스템": "Windows 11 x64(미리보기)",
            "다운로드": "[nod-Setup-x64.exe](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-Setup-x64.exe)"
          },
          {
            "시스템": "Linux x64(Flatpak 미리보기)",
            "다운로드": "[nod-linux-x64.flatpak](https://github.com/n8n-io/nod/releases/download/nod-v0.11.4/nod-linux-x64.flatpak)"
          },
          {
            "시스템": "웹사이트",
            "다운로드": "[nod.n8n.io](https://nod.n8n.io)"
          },
          {
            "시스템": "개인정보 페이지",
            "다운로드": "[nod.n8n.io/docs/trust/privacy](https://nod.n8n.io/docs/trust/privacy/)"
          },
          {
            "시스템": "소스 코드",
            "다운로드": "[n8n-io/nod](https://github.com/n8n-io/nod)"
          }
        ],
        "note": "[설치 안내](https://nod.n8n.io/docs/get-started/install-desktop/)에 따르면 Windows는 게시자를 n8n GmbH로 표시합니다(새 버전은 SmartScreen이 경고할 수 있음). Mac과 Windows는 자동 업데이트됩니다."
      },
      "setup": {
        "id": "how-to-set-up",
        "title": "Nod 설치 방법",
        "content": [
          "**Mac에서는 DMG를 받아 Nod를 열고 실행 환경 준비를 기다린 뒤 모델을 연결합니다.**"
        ],
        "numberedItems": [
          "위 표에서 내 시스템용 설치 파일을 받습니다. Apple Silicon 또는 Intel용 DMG, Windows x64 설치 파일, Linux Flatpak.",
          "Nod를 열고 로컬 도우미는 Get started, 서버 연결은 Connect to a server를 선택합니다.",
          "실행 환경이 내려받아질 때까지 기다립니다(Mac 기준 약 1.8GB). 인터넷을 유지하세요.",
          "Settings → Models에서 모델을 추가합니다. API 키, 요금제 로그인 또는 내 서버.",
          "Settings → Privacy & data를 확인하고 Apps에서 필요한 앱을 연결합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "필요한 사양",
        "content": [
          "**데스크톱 앱에 개발 도구는 필요 없지만, 로컬 어시스턴트는 런타임을 내려받으며 Windows와 Linux에서는 가상화가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "macOS",
            "출처의 설명": "macOS 14 이상; 앱과 런타임 합쳐 약 1.8 GB 다운로드"
          },
          {
            "항목": "Windows",
            "출처의 설명": "Windows 11 x64; 작업 공간과 브라우저에 WSL 2, 하드웨어 가상화, 여유 디스크 20 GB 필요; Windows on Arm 미지원"
          },
          {
            "항목": "Linux",
            "출처의 설명": "x64 Flatpak 미리보기; GNOME Keyring이나 KWallet 같은 비밀 저장소; 로컬 사용에는 /dev/kvm"
          },
          {
            "항목": "모델",
            "출처의 설명": "API 키, ChatGPT 또는 Claude 플랜 로그인, 또는 도구 호출과 64,000토큰 컨텍스트를 지원하는 로컬 서버"
          },
          {
            "항목": "소스에서 실행",
            "출처의 설명": "Node.js 24.21 이상, pnpm, Docker"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**Nod는 내 컴퓨터의 모델이나 OpenAI 호환 서버를 사용할 수 있습니다.**"
        ],
        "items": [
          "[로컬 모델 안내](https://nod.n8n.io/docs/connect/local-models/)는 Ollama, LM Studio, vLLM, llama.cpp를 언급합니다.",
          "모델은 도구 호출을 지원하고 컨텍스트가 64,000토큰 이상이어야 합니다.",
          "Ollama 예: `gpt-oss:20b`를 받고 `OLLAMA_CONTEXT_LENGTH=65536 ollama serve`로 실행한 뒤 Nod에 `http://localhost:11434/v1`을 입력합니다.",
          "채팅 요청은 입력한 주소로 가며, 안전 확인용 검사 모델은 따로 고를 수 있습니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 기능은 README와 프로젝트 문서에 근거합니다.**"
        ],
        "items": [
          "**자체 브라우저와 작업 공간.** Nod는 비공개 Linux 작업 공간과 자체 브라우저에서 일하며, 사이트가 사용자를 필요로 하면 직접 넘겨받을 수 있습니다.",
          "**승인.** 서버가 무언가를 보내거나 제출하거나 바꿀 수 있는 앱 동작과 브라우저 단계를 점검하고, 요청이나 규칙이 다루지 않으면 사용자에게 묻습니다.",
          "**Vault.** 저장된 비밀번호와 카드는 Nod를 실행하는 기기에서 암호화되며 모델에 돌려주지 않고 웹사이트에 입력됩니다(개인정보 페이지 기준).",
          "**메모리와 예약.** 보고 편집하고 지울 수 있는 메모와, Nod를 실행하는 컴퓨터가 켜져 있는 동안 실행되는 예약 작업.",
          "**모델.** OpenAI, Anthropic, Gemini, OpenRouter, Bedrock, Vertex AI, Azure 등 20곳 이상, 또는 Ollama, LM Studio, vLLM, llama.cpp.",
          "**채널과 앱.** 데스크톱 앱, Telegram, WhatsApp, 그리고 Gmail, 캘린더, Slack, Notion, Linear, MCP 서버, HTTP API, 명령줄 도구."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "조사: 소규모 팀을 위한 프로젝트 도구 세 가지를 비교해 가격표로 정리합니다.",
          "이메일: 답장이 필요한 고객 메일을 찾아 초안을 씁니다.",
          "웹사이트: 저장된 로그인으로 지난달 청구서를 내려받습니다.",
          "예약: 금요일마다 주간 요약을 받습니다(Nod가 실행 중인 컴퓨터가 켜져 있어야 함)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "서버를 기본 컨텍스트로 두기. 대부분 4,096토큰으로 시작하며 일부는 오류 없이 지시문을 잘라냅니다.",
          "도구 호출이 없는 모델 고르기. 대화만 할 수 있습니다.",
          "읽지 않고 승인하기. 확인은 모델의 판단이라 틀릴 수 있고([승인 방식](https://nod.n8n.io/docs/trust/approvals/)) 작은 로컬 모델은 덜 믿을 만합니다.",
          "Windows 요구 사항 놓치기: 로컬 작업 공간에는 WSL 2, 하드웨어 가상화, 20GB 여유 공간이 필요하며 데스크톱 앱은 Windows on Arm을 지원하지 않습니다.",
          "약관을 확인하지 않고 Claude 요금제 연결하기: [모델 안내](https://nod.n8n.io/docs/connect/models/)는 실험 기능이며 Anthropic이 타사 제품 내 Claude 구독을 승인하지 않았다고 설명합니다.",
          "자동화를 금지하는 사이트에 쓰기: [브라우저 안내](https://nod.n8n.io/docs/use/browser/)에 따르면 CAPTCHA를 최대 세 번 시도합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보 보호와 네트워크 사용",
        "content": [
          "**문서에 따르면 Nod는 파일, 메모리, 저장된 로그인을 실행하는 기기에 두지만, 모델 제공업체, 연결된 앱, 그리고 기본적으로 n8n이 데이터를 받습니다.** 사용 데이터 공유는 신규 소유자에게 켜진 상태로 시작하며 기능 사용, 작업 유형, 실패, 온보딩 응답을 보냅니다. 페이지에 따르면 채팅 메시지, 저장된 메모리, 화면 녹화는 제외됩니다. 대화 추적은 기본으로 꺼져 있으며, n8n의 기본 추적 서비스를 켜면 Nod 팀이 대화와 앱 결과를 검토할 수 있고 14일간 보관됩니다.",
          "관리형 앱 호출은 n8n의 연결 서비스와 Composio를 거치며, 페이지에 따르면 대상 호출에는 Zero Data Retention이 적용됩니다. 스크린샷에 보이는 비공개 내용은 여전히 모델 서비스에 도달할 수 있습니다. n8n GmbH의 [개인정보 처리방침](https://n8n.io/legal/privacy/)과 [법적 고지](https://n8n.io/imprint/)에는 독일 베를린이 기재되어 있습니다."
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
            "앱": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "데스크톱 앱과 명령줄을 갖춘 개인 에이전트"
          },
          {
            "앱": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "명령줄이나 웹 인터페이스로 실행하는 자율 에이전트"
          },
          {
            "앱": "[Browser Use](/ko/power-local-llm/browser-use-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 라이브러리 / MIT, 유료 클라우드는 선택",
            "핵심 차이": "직접 만든 에이전트 코드를 위해 브라우저를 제어하는 Python 라이브러리"
          }
        ],
        "note": "경쟁 제품의 세부 정보는 자주 바뀝니다. 현재 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Nod는 무료입니까?",
            "a": "예. README에 따르면 Nod는 무료 오픈소스이며, 모델 제공업체는 직접 마련해 직접 청구받고 로컬 모델은 요청당 비용이 없습니다."
          },
          {
            "q": "Nod를 쓰려면 n8n이 필요합니까?",
            "a": "아니요. README에 따르면 Nod는 n8n 팀이 만든 독립 앱이며 n8n AI 어시스턴트가 아닙니다."
          },
          {
            "q": "노트북을 닫아도 작동합니까?",
            "a": "README에 따르면 아직 아닙니다. 예약은 Nod를 실행하는 컴퓨터가 켜져 있는 동안만 실행되며, Mac mini나 직접 운영하는 서버에서 상시 켜 둘 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "전용 브라우저와 작업 공간을 갖추고 중요한 행동 전에 묻는 무료 자체 운영 에이전트를 원한다면 Nod를 써 볼 만합니다. 모델은 클라우드나 로컬 중에서 고릅니다. 쓰기 전에 확인하세요. 초기 프리뷰이며, 사용 데이터 공유가 기본으로 켜져 있고(끌 수 있음), 안전 확인은 모델의 판단이라 틀릴 수 있습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Nod](https://github.com/n8n-io/nod) — README와 라이선스(2026년 12월 25일 확인).",
          "[nod-v0.11.4](https://github.com/n8n-io/nod/releases/tag/nod-v0.11.4) — 릴리스 날짜와 설치 파일.",
          "[개인정보 페이지](https://nod.n8n.io/docs/trust/privacy/) / [n8n 개인정보 처리방침](https://n8n.io/legal/privacy/) / [법적 고지](https://n8n.io/imprint/) — 데이터 처리와 회사 정보.",
          "[설치 가이드](https://nod.n8n.io/docs/get-started/install-desktop/) / [로컬 모델 가이드](https://nod.n8n.io/docs/connect/local-models/) / [모델 가이드](https://nod.n8n.io/docs/connect/models/) / [브라우저 가이드](https://nod.n8n.io/docs/use/browser/) — 설치 파일, 모델, 브라우저, 요구 사항."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review) — 데스크톱 앱과 명령줄을 갖춘 개인 에이전트.",
          "[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — 웹 인터페이스를 갖춘 자율 에이전트.",
          "[Browser Use 리뷰](/ko/power-local-llm/browser-use-review) — 브라우저 에이전트용 Python 라이브러리.",
          "[자율 로컬 에이전트: 실제로 되는 것](/ko/power-local-llm/autonomous-local-agents-actually-work) — 자율 에이전트에서 로컬 모델이 할 수 있는 일."
        ]
      }
    }
  }
}
