// Nod Review: Open-Source Personal Agent With Its Own Computer
// Slug: nod-review
// Companion to: hermes-agent-review, agent-zero-review, browser-use-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/n8n-io/nod (README, Apache-2.0, nod-v0.11.4 release and assets),
// nod.n8n.io/docs (what-is-nod, install-desktop, trust/privacy, connect/local-models, connect/models, use/browser, trust/approvals),
// n8n.io/legal/privacy, n8n.io/imprint (n8n GmbH, Berlin), n8n.io/legal/nod-terms-of-use (governing law England and Wales: conflicting country, so no HQ flag).
// Free app, no vendor prices: no currency note. Flagged to the owner: documented experimental Claude-plan sign-in and ChatGPT sign-in, and CAPTCHA attempts in the browser.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://nod.n8n.io",
    "nugget": {
      "angle": "it shares usage data with n8n by default",
      "fact": "The privacy page says usage sharing starts on for new owners and sends feature use, task types, failures and onboarding answers to n8n, and that managed app calls pass through n8n’s connection service and Composio; it can be turned off in Settings, Privacy and data.",
      "sourceUrl": "https://nod.n8n.io/docs/trust/privacy/",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nod Review: Open-Source Personal Agent With Its Own Computer",
    "seoTitle": "Before You Install Nod: It Shares Usage Data by Default",
    "intro": "Nod is an Apache-2.0 personal agent from the team behind n8n that works in its own Linux workspace and browser, connects to your apps and asks before it acts for you, with the model you choose. This review reflects the project’s README, documentation, privacy page and the Nod desktop 0.11.4 release of 24 December 2026, as checked on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "Nod, the open-source agent from n8n, runs on your computer, but usage sharing is on by default and a local model needs tool calls. Facts and limits.",
    "twitterDescription": "Nod, the open-source agent from n8n, runs on your computer, but usage sharing is on by default and a local model needs tool calls. Facts and limits.",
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
    "leadAnswerBlock": "**Nod (desktop version 0.11.4, released 24 December 2026) is a free, Apache-2.0 personal agent that runs on your computer, uses its own Linux workspace and browser, and sends model requests to the provider you choose or to a local server such as Ollama.** The statements about Nod come from the project’s repository and documentation; PromptQuorum has not installed or tested it.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Nod keep my data on my computer?",
        "answer": "Per its documentation, your files, memory and saved logins stay on the machine that runs Nod, but your model provider receives what each task needs, app connections go through a service that n8n hosts by default, and basic usage data goes to n8n unless you turn it off.",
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
        "label": "Before You Install Nod",
        "anchor": "before-you-install"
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
        "label": "What You Need",
        "anchor": "requirements"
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
            "text": "Nod is an open-source personal agent that works in its own browser and Linux workspace on your computer, connects to your apps and asks before acting."
          },
          {
            "type": "plain-terms",
            "text": "You chat with Nod in the app, Telegram or WhatsApp, connect a model and apps such as Gmail or Slack, and it does errands like drafting replies or filling forms, pausing for your approval."
          }
        ],
        "items": [
          "Maintenance: desktop 0.11.4 was released on 24 December 2026 and the repository was created on 25 September 2026, so it is very active but only three months old; no stale-project warning applies.",
          "License: Apache-2.0, per the repository.",
          "Cost: free; you bring and pay for your own model provider.",
          "Models: OpenAI, Anthropic, Gemini and 20+ other providers, or a local OpenAI-compatible server such as Ollama.",
          "Maker: n8n GmbH, per the repository and the n8n imprint."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, tested or benchmarked Nod. Statements below are the project’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Nod",
        "content": "**Nod runs on your computer, but usage data goes to n8n by default for new users, your model provider sees what each task needs, and the maker calls it an early preview.**",
        "items": [
          "What a quick install does not show: per the [privacy page](https://nod.n8n.io/docs/trust/privacy/), usage sharing starts on for new owners and can be turned off under Settings, Privacy and data; app connections go through a connection service that n8n hosts by default.",
          "Known limit: a local model must support tool calls and offer at least 64,000 tokens of context, and the safety check uses that model at its lowest reasoning setting by default, per the [local models guide](https://nod.n8n.io/docs/connect/local-models/).",
          "Be careful: the [maker says](https://nod.n8n.io/docs/get-started/what-is-nod/) to expect rough edges and breaking changes, and that its safety check is a model’s judgement and can be wrong. Pick a capable model and read what Nod proposes before you approve it.",
          "Alternatives: [Hermes Agent](/power-local-llm/hermes-agent-review), [Agent Zero](/power-local-llm/agent-zero-review) or [Browser Use](/power-local-llm/browser-use-review).",
          "What this page adds: what leaves your computer, which models work, the install requirements and what the sources leave unconfirmed."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Nod."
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
        "note": "Per the [install guide](https://nod.n8n.io/docs/get-started/install-desktop/), Windows shows n8n GmbH as the publisher and Mac and Windows update automatically. PromptQuorum did not download any file."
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
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the README or the project’s documentation; none has been tested.**"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**Per its documentation, Nod keeps your files, memory and saved logins on the machine that runs it, while your model provider, connected apps and, by default, n8n receive some data.** Usage sharing starts on for new owners and sends feature use, task types, failures and onboarding answers; the page says chat messages, saved memory and screen recordings stay out. Conversation traces start off; if you turn on n8n’s default trace service, the Nod team can review your conversations and app results, kept for 14 days.",
          "Managed app calls pass through n8n’s connection service and Composio, which the page says runs with Zero Data Retention for covered calls. Private content visible in screenshots can still reach your model service. n8n GmbH’s [privacy policy](https://n8n.io/legal/privacy/) and [imprint](https://n8n.io/imprint/) name Berlin, Germany."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project’s declarations. PromptQuorum has not inspected network traffic or the source code."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Real-world reliability.** The project publishes its own benchmarks; PromptQuorum did not repeat them and ran no tasks.",
          "**Safety of actions.** The documentation says the approval check is a model’s judgement and can be wrong; how often it fails with your chosen model is unknown here.",
          "**Subscription sign-in.** The model guide says Claude plan sign-in is experimental and that Anthropic has not approved Claude subscriptions inside third-party products; check the provider’s terms before using a plan instead of an API key.",
          "**Websites and CAPTCHAs.** The browser guide says Nod tries a CAPTCHA up to three times before it hands the browser to you; check the rules of each site you point it at.",
          "**Local-model quality.** Smaller models decide less reliably for the safety check, per the local models guide; no model results were tested here."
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
        "content": "Nod is a young, free, Apache-2.0 personal agent that works in its own browser and workspace on your computer, asks before consequential actions and lets you choose a cloud or local model. Against that, usage sharing is on by default, app connections run through a service n8n hosts, local models must support tool calls and a large context, Windows and Linux builds are previews, and none of its behavior was tested here. It suits people who want to try a self-run agent and will read each approval; anyone who needs nothing to leave the machine should turn off usage sharing and traces, use a local model and check which apps are connected before they start."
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
      "headline": "Nod Review: Open-Source Personal Agent With Its Own Computer",
      "description": "Nod review: a free, Apache-2.0 personal agent from the team behind n8n that works in its own browser and Linux workspace. What leaves your computer, which models work, install requirements and what the sources leave unconfirmed.",
      "url": "https://www.promptquorum.com/power-local-llm/nod-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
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
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nod-Rezension: Open-Source-Agent mit eigenem Computer",
    "seoTitle": "Vor der Installation: Nod teilt standardmäßig Daten",
    "intro": "Nod ist ein Personal Agent unter Apache-2.0 vom Team hinter n8n, der in einem eigenen Linux-Arbeitsbereich und Browser arbeitet, sich mit Ihren Apps verbindet und vor dem Handeln fragt, mit dem Modell Ihrer Wahl. Diese Rezension stützt sich auf README, Dokumentation, Datenschutzseite und das Release Nod Desktop 0.11.4 vom 24. Dezember 2026, geprüft am 25. Dezember 2026; PromptQuorum hat Nod weder installiert noch getestet.",
    "metaDescription": "Nod, der Open-Source-Agent von n8n, läuft auf Ihrem Rechner, teilt aber standardmäßig Nutzungsdaten; lokale Modelle brauchen Tool-Aufrufe. Fakten, Grenzen.",
    "twitterDescription": "Nod, der Open-Source-Agent von n8n, läuft auf Ihrem Rechner, teilt aber standardmäßig Nutzungsdaten, und lokale Modelle brauchen Tool-Aufrufe. Fakten und Grenzen.",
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
    "leadAnswerBlock": "**Nod (Desktop-Version 0.11.4, veröffentlicht am 24. Dezember 2026) ist ein kostenloser Personal Agent unter Apache-2.0, der auf Ihrem Rechner läuft, einen eigenen Linux-Arbeitsbereich und Browser nutzt und Modellanfragen an den gewählten Anbieter oder an einen lokalen Server wie Ollama schickt.** Die Aussagen zu Nod stammen aus dem Repository und der Dokumentation des Projekts; PromptQuorum hat es weder installiert noch getestet.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine Daten bei Nod auf meinem Rechner?",
        "answer": "Laut Dokumentation bleiben Ihre Dateien, Ihr Gedächtnis und gespeicherte Logins auf dem Rechner, auf dem Nod läuft; Ihr Modellanbieter erhält jedoch, was jede Aufgabe braucht, App-Verbindungen laufen standardmäßig über einen von n8n betriebenen Dienst, und grundlegende Nutzungsdaten gehen an n8n, solange Sie das nicht abschalten.",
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
        "label": "Bevor Sie Nod installieren",
        "anchor": "before-you-install"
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
        "label": "Das brauchen Sie",
        "anchor": "requirements"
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
            "text": "Nod ist ein Open-Source-Personal-Agent, der auf Ihrem Rechner in einem eigenen Browser und Linux-Arbeitsbereich arbeitet, sich mit Ihren Apps verbindet und vor dem Handeln fragt."
          },
          {
            "type": "plain-terms",
            "text": "Sie chatten mit Nod in der App, bei Telegram oder WhatsApp, verbinden ein Modell und Apps wie Gmail oder Slack, und es erledigt Aufgaben wie Antwortentwürfe oder Formulare und wartet auf Ihre Freigabe."
          }
        ],
        "items": [
          "Pflege: Desktop 0.11.4 erschien am 24. Dezember 2026, das Repository wurde am 25. September 2026 angelegt; das Projekt ist sehr aktiv, aber erst drei Monate alt, eine Warnung vor einem veralteten Projekt entfällt.",
          "Lizenz: Apache-2.0 laut Repository.",
          "Kosten: kostenlos; Sie bringen Ihren eigenen Modellanbieter mit und bezahlen ihn selbst.",
          "Modelle: OpenAI, Anthropic, Gemini und über 20 weitere Anbieter oder ein lokaler OpenAI-kompatibler Server wie Ollama.",
          "Hersteller: n8n GmbH laut Repository und n8n-Impressum."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Nod weder installiert noch getestet oder gemessen. Die folgenden Aussagen stammen vom Projekt selbst."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Nod installieren",
        "content": "**Nod läuft auf Ihrem Rechner, doch Nutzungsdaten gehen für neue Nutzer standardmäßig an n8n, Ihr Modellanbieter sieht, was jede Aufgabe braucht, und der Hersteller nennt es eine frühe Vorschau.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Laut [Datenschutzseite](https://nod.n8n.io/docs/trust/privacy/) ist die Nutzungsdatenfreigabe für neue Besitzer eingeschaltet und lässt sich unter Einstellungen, Datenschutz und Daten abschalten; App-Verbindungen laufen standardmäßig über einen von n8n betriebenen Verbindungsdienst.",
          "Bekannte Grenze: Ein lokales Modell muss Tool-Aufrufe unterstützen und mindestens 64.000 Token Kontext bieten, und die Sicherheitsprüfung nutzt dieses Modell standardmäßig mit der niedrigsten Denkstufe, so die [Anleitung zu lokalen Modellen](https://nod.n8n.io/docs/connect/local-models/).",
          "Vorsicht: Der [Hersteller sagt](https://nod.n8n.io/docs/get-started/what-is-nod/), man solle mit Ecken, Kanten und Brüchen rechnen, und dass seine Sicherheitsprüfung das Urteil eines Modells und damit fehlbar ist. Wählen Sie ein leistungsfähiges Modell und lesen Sie, was Nod vorschlägt, bevor Sie zustimmen.",
          "Alternativen: [Hermes Agent](/de/power-local-llm/hermes-agent-review), [Agent Zero](/de/power-local-llm/agent-zero-review) oder [Browser Use](/de/power-local-llm/browser-use-review).",
          "Was diese Seite ergänzt: was Ihren Rechner verlässt, welche Modelle funktionieren, die Installationsvoraussetzungen und was die Quellen offenlassen."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Nod nicht installiert oder getestet."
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
        "note": "Laut [Installationsanleitung](https://nod.n8n.io/docs/get-started/install-desktop/) zeigt Windows n8n GmbH als Herausgeber, und Mac und Windows aktualisieren automatisch. PromptQuorum hat keine Datei heruntergeladen."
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
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten stammt aus der README oder der Dokumentation des Projekts; nichts davon wurde getestet.**"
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
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerknutzung",
        "content": [
          "**Laut Dokumentation hält Nod Ihre Dateien, Ihr Gedächtnis und gespeicherte Logins auf dem Rechner, auf dem es läuft, während Ihr Modellanbieter, verbundene Apps und standardmäßig n8n Daten erhalten.** Die Nutzungsdatenfreigabe ist für neue Besitzer eingeschaltet und sendet Funktionsnutzung, Aufgabentypen, Fehler und Antworten beim Einstieg; laut Seite bleiben Chatnachrichten, gespeichertes Gedächtnis und Bildschirmaufzeichnungen draußen. Konversationsspuren sind zunächst aus; schalten Sie n8ns Standarddienst für Spuren ein, kann das Nod-Team Ihre Unterhaltungen und App-Ergebnisse einsehen, 14 Tage lang gespeichert.",
          "Verwaltete App-Aufrufe laufen über n8ns Verbindungsdienst und Composio, der laut Seite für erfasste Aufrufe mit Zero Data Retention arbeitet. Private Inhalte in Screenshots können dennoch Ihren Modelldienst erreichen. Die [Datenschutzerklärung](https://n8n.io/legal/privacy/) und das [Impressum](https://n8n.io/imprint/) der n8n GmbH nennen Berlin, Deutschland."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Projekts. PromptQuorum hat weder den Netzwerkverkehr noch den Quellcode geprüft."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Zuverlässigkeit im Alltag.** Das Projekt veröffentlicht eigene Benchmarks; PromptQuorum hat sie nicht wiederholt und keine Aufgaben ausgeführt.",
          "**Sicherheit der Aktionen.** Laut Dokumentation ist die Freigabeprüfung das Urteil eines Modells und kann falsch liegen; wie oft das mit Ihrem Modell passiert, ist hier unbekannt.",
          "**Abo-Anmeldung.** Die Modellanleitung nennt die Claude-Plan-Anmeldung experimentell und sagt, Anthropic habe Claude-Abos in Drittprodukten nicht genehmigt; prüfen Sie die Bedingungen des Anbieters, bevor Sie einen Plan statt eines API-Schlüssels nutzen.",
          "**Websites und CAPTCHAs.** Laut Browser-Anleitung versucht Nod ein CAPTCHA bis zu dreimal, bevor es Ihnen den Browser übergibt; prüfen Sie die Regeln jeder Seite, auf die Sie es ansetzen.",
          "**Qualität lokaler Modelle.** Kleinere Modelle entscheiden bei der Sicherheitsprüfung laut Anleitung zu lokalen Modellen weniger zuverlässig; Modellergebnisse wurden hier nicht getestet."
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
        "content": "Nod ist ein junger, kostenloser Personal Agent unter Apache-2.0, der in einem eigenen Browser und Arbeitsbereich auf Ihrem Rechner arbeitet, vor folgenreichen Aktionen fragt und die Wahl zwischen Cloud- und lokalem Modell lässt. Dagegen ist die Nutzungsdatenfreigabe standardmäßig an, App-Verbindungen laufen über einen von n8n betriebenen Dienst, lokale Modelle brauchen Tool-Aufrufe und großen Kontext, die Windows- und Linux-Builds sind Vorschauen, und nichts davon wurde hier getestet. Es eignet sich für Menschen, die einen selbst betriebenen Agenten ausprobieren und jede Freigabe lesen; wer will, dass nichts den Rechner verlässt, sollte Nutzungsdaten und Spuren abschalten, ein lokales Modell nutzen und vorab prüfen, welche Apps verbunden sind."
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Test de Nod : agent open source avec son propre ordinateur",
    "seoTitle": "Avant d’installer Nod : il partage des données d’usage",
    "intro": "Nod est un agent personnel sous licence Apache-2.0, de l’équipe derrière n8n, qui travaille dans son propre espace Linux et son propre navigateur, se connecte à vos applications et demande avant d’agir, avec le modèle de votre choix. Ce test s’appuie sur le README, la documentation, la page de confidentialité et la version Nod desktop 0.11.4 du 24 décembre 2026, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Nod.",
    "metaDescription": "Nod, l’agent open source de n8n, tourne sur votre ordinateur, mais partage des données d’usage par défaut ; un modèle local exige des appels d’outils.",
    "twitterDescription": "Nod, l’agent open source de n8n, tourne sur votre ordinateur, mais le partage de données d’usage est activé par défaut et un modèle local exige des appels d’outils.",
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
    "leadAnswerBlock": "**Nod (version desktop 0.11.4, publiée le 24 décembre 2026) est un agent personnel gratuit sous licence Apache-2.0, qui tourne sur votre ordinateur, utilise son propre espace Linux et son propre navigateur, et envoie ses requêtes de modèle au fournisseur choisi ou à un serveur local comme Ollama.** Les affirmations sur Nod proviennent du dépôt et de la documentation du projet ; PromptQuorum ne l’a ni installé ni testé.",
    "quickAnswerTop": {
      "fr": {
        "question": "Nod garde-t-il mes données sur mon ordinateur ?",
        "answer": "Selon sa documentation, vos fichiers, votre mémoire et vos connexions enregistrées restent sur la machine qui exécute Nod, mais votre fournisseur de modèle reçoit ce dont chaque tâche a besoin, les connexions aux applications passent par défaut par un service hébergé par n8n, et des données d’usage de base vont à n8n tant que vous ne les désactivez pas.",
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
        "label": "Avant d’installer Nod",
        "anchor": "before-you-install"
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
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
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
            "text": "Nod est un agent personnel open source qui travaille sur votre ordinateur dans son propre navigateur et espace Linux, se connecte à vos applications et demande avant d’agir."
          },
          {
            "type": "plain-terms",
            "text": "Vous discutez avec Nod dans l’application, sur Telegram ou WhatsApp, vous connectez un modèle et des applications comme Gmail ou Slack, et il effectue des tâches comme rédiger des réponses ou remplir des formulaires, en attendant votre accord."
          }
        ],
        "items": [
          "Maintenance : la version desktop 0.11.4 est sortie le 24 décembre 2026 et le dépôt a été créé le 25 septembre 2026 ; le projet est très actif mais n’a que trois mois, et aucun avertissement de projet abandonné ne s’applique.",
          "Licence : Apache-2.0, selon le dépôt.",
          "Coût : gratuit ; vous apportez et payez votre propre fournisseur de modèle.",
          "Modèles : OpenAI, Anthropic, Gemini et plus de 20 autres fournisseurs, ou un serveur local compatible OpenAI comme Ollama.",
          "Éditeur : n8n GmbH, selon le dépôt et les mentions légales de n8n."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni testé, ni mesuré Nod. Les affirmations ci-dessous sont celles du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Nod",
        "content": "**Nod tourne sur votre ordinateur, mais les données d’usage vont par défaut à n8n pour les nouveaux utilisateurs, votre fournisseur de modèle voit ce dont chaque tâche a besoin, et le créateur parle d’un aperçu précoce.**",
        "items": [
          "Ce que l’installation rapide ne montre pas : selon la [page de confidentialité](https://nod.n8n.io/docs/trust/privacy/), le partage des données d’usage est activé pour les nouveaux propriétaires et peut être coupé dans Réglages, Confidentialité et données ; les connexions aux applications passent par défaut par un service de connexion hébergé par n8n.",
          "Limite connue : un modèle local doit gérer les appels d’outils et offrir au moins 64 000 jetons de contexte, et la vérification de sécurité utilise par défaut ce modèle au plus bas niveau de raisonnement, selon le [guide des modèles locaux](https://nod.n8n.io/docs/connect/local-models/).",
          "Prudence : le [créateur indique](https://nod.n8n.io/docs/get-started/what-is-nod/) qu’il faut s’attendre à des aspérités et à des changements incompatibles, et que sa vérification de sécurité est un jugement de modèle qui peut se tromper. Choisissez un modèle capable et lisez ce que Nod propose avant d’approuver.",
          "Alternatives : [Hermes Agent](/fr/power-local-llm/hermes-agent-review), [Agent Zero](/fr/power-local-llm/agent-zero-review) ou [Browser Use](/fr/power-local-llm/browser-use-review).",
          "Ce que cette page apporte : ce qui quitte votre ordinateur, quels modèles fonctionnent, les prérequis d’installation et ce que les sources laissent ouvert."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Nod."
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
        "note": "Selon le [guide d’installation](https://nod.n8n.io/docs/get-started/install-desktop/), Windows affiche n8n GmbH comme éditeur et Mac et Windows se mettent à jour automatiquement. PromptQuorum n’a téléchargé aucun fichier."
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
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous vient du README ou de la documentation du projet ; aucun n’a été testé.**"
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
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et usage du réseau",
        "content": [
          "**Selon sa documentation, Nod garde vos fichiers, votre mémoire et vos connexions enregistrées sur la machine qui l’exécute, tandis que votre fournisseur de modèle, les applications connectées et, par défaut, n8n reçoivent des données.** Le partage des données d’usage est activé pour les nouveaux propriétaires et envoie l’usage des fonctions, les types de tâches, les échecs et les réponses d’accueil ; selon la page, les messages de chat, la mémoire enregistrée et les enregistrements d’écran en sont exclus. Les traces de conversation sont désactivées au départ ; si vous activez le service de traces par défaut de n8n, l’équipe Nod peut examiner vos conversations et résultats d’applications, conservés 14 jours.",
          "Les appels d’applications gérés passent par le service de connexion de n8n et Composio, qui, selon la page, fonctionne en Zero Data Retention pour les appels couverts. Un contenu privé visible sur des captures d’écran peut quand même atteindre votre service de modèle. La [politique de confidentialité](https://n8n.io/legal/privacy/) et les [mentions légales](https://n8n.io/imprint/) de n8n GmbH indiquent Berlin, Allemagne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. PromptQuorum n’a inspecté ni le trafic réseau ni le code source."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Fiabilité en conditions réelles.** Le projet publie ses propres benchmarks ; PromptQuorum ne les a pas répétés et n’a exécuté aucune tâche.",
          "**Sûreté des actions.** La documentation dit que la vérification d’approbation est un jugement de modèle et peut se tromper ; sa fréquence d’échec avec votre modèle est inconnue ici.",
          "**Connexion par abonnement.** Le guide des modèles qualifie la connexion à un forfait Claude d’expérimentale et dit qu’Anthropic n’a pas approuvé les abonnements Claude dans des produits tiers ; vérifiez les conditions du fournisseur avant d’utiliser un forfait au lieu d’une clé d’API.",
          "**Sites web et CAPTCHA.** Selon le guide du navigateur, Nod tente un CAPTCHA jusqu’à trois fois avant de vous passer le navigateur ; vérifiez les règles de chaque site visé.",
          "**Qualité des modèles locaux.** Les petits modèles décident moins fiablement pour la vérification de sécurité, selon le guide des modèles locaux ; aucun résultat de modèle n’a été testé ici."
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
        "content": "Nod est un agent personnel récent, gratuit et sous licence Apache-2.0, qui travaille dans son propre navigateur et espace de travail sur votre ordinateur, demande avant les actions lourdes de conséquences et laisse le choix entre modèle cloud et local. En revanche, le partage des données d’usage est activé par défaut, les connexions aux applications passent par un service hébergé par n8n, les modèles locaux doivent gérer les appels d’outils et un grand contexte, les versions Windows et Linux sont des aperçus, et rien de son comportement n’a été testé ici. Il convient à qui veut essayer un agent exécuté chez soi et lira chaque approbation ; qui veut que rien ne quitte la machine devrait désactiver les données d’usage et les traces, utiliser un modèle local et vérifier les applications connectées avant de commencer."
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Reseña de Nod: agente de código abierto con su propio ordenador",
    "seoTitle": "Antes de instalar Nod: comparte datos de uso por defecto",
    "intro": "Nod es un agente personal con licencia Apache-2.0 del equipo detrás de n8n, que trabaja en su propio espacio Linux y su propio navegador, se conecta a tus aplicaciones y pregunta antes de actuar, con el modelo que elijas. Esta reseña refleja el README, la documentación, la página de privacidad y la versión Nod desktop 0.11.4 del 24 de diciembre de 2026, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Nod.",
    "metaDescription": "Nod, el agente de código abierto de n8n, funciona en tu ordenador, pero comparte datos de uso por defecto; un modelo local necesita herramientas.",
    "twitterDescription": "Nod, el agente de código abierto de n8n, funciona en tu ordenador, pero comparte datos de uso por defecto y un modelo local necesita llamadas a herramientas.",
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
    "leadAnswerBlock": "**Nod (versión de escritorio 0.11.4, publicada el 24 de diciembre de 2026) es un agente personal gratuito con licencia Apache-2.0 que funciona en tu ordenador, usa su propio espacio Linux y navegador, y envía las peticiones de modelo al proveedor que elijas o a un servidor local como Ollama.** Lo que se dice sobre Nod procede del repositorio y la documentación del proyecto; PromptQuorum no lo ha instalado ni probado.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Nod mantiene mis datos en mi ordenador?",
        "answer": "Según su documentación, tus archivos, tu memoria y tus inicios de sesión guardados permanecen en la máquina que ejecuta Nod, pero tu proveedor de modelo recibe lo que cada tarea necesita, las conexiones a aplicaciones pasan por defecto por un servicio alojado por n8n, y datos básicos de uso van a n8n salvo que los desactives.",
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
        "label": "Antes de instalar Nod",
        "anchor": "before-you-install"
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
        "label": "Qué necesitas",
        "anchor": "requirements"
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
            "text": "Nod es un agente personal de código abierto que trabaja en tu ordenador con su propio navegador y espacio Linux, se conecta a tus aplicaciones y pregunta antes de actuar."
          },
          {
            "type": "plain-terms",
            "text": "Chateas con Nod en la aplicación, en Telegram o en WhatsApp, conectas un modelo y aplicaciones como Gmail o Slack, y hace tareas como redactar respuestas o rellenar formularios, a la espera de tu aprobación."
          }
        ],
        "items": [
          "Mantenimiento: la versión de escritorio 0.11.4 salió el 24 de diciembre de 2026 y el repositorio se creó el 25 de septiembre de 2026; es muy activo pero tiene solo tres meses, y no se aplica ninguna advertencia de proyecto abandonado.",
          "Licencia: Apache-2.0, según el repositorio.",
          "Coste: gratis; traes y pagas tu propio proveedor de modelo.",
          "Modelos: OpenAI, Anthropic, Gemini y más de 20 proveedores, o un servidor local compatible con OpenAI como Ollama.",
          "Autoría: n8n GmbH, según el repositorio y el aviso legal de n8n."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, probado ni medido Nod. Las afirmaciones siguientes son del propio proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Nod",
        "content": "**Nod funciona en tu ordenador, pero los datos de uso van por defecto a n8n para los usuarios nuevos, tu proveedor de modelo ve lo que cada tarea necesita y el creador lo llama una vista previa temprana.**",
        "items": [
          "Lo que no muestra la instalación rápida: según la [página de privacidad](https://nod.n8n.io/docs/trust/privacy/), compartir datos de uso empieza activado para los propietarios nuevos y se desactiva en Ajustes, Privacidad y datos; las conexiones a aplicaciones pasan por defecto por un servicio de conexión alojado por n8n.",
          "Límite conocido: un modelo local debe admitir llamadas a herramientas y ofrecer al menos 64,000 tokens de contexto, y la comprobación de seguridad usa por defecto ese modelo con el menor nivel de razonamiento, según la [guía de modelos locales](https://nod.n8n.io/docs/connect/local-models/).",
          "Cuidado: el [creador indica](https://nod.n8n.io/docs/get-started/what-is-nod/) que cabe esperar asperezas y cambios incompatibles, y que su comprobación de seguridad es un juicio de modelo y puede equivocarse. Elige un modelo capaz y lee lo que Nod propone antes de aprobar.",
          "Alternativas: [Hermes Agent](/es/power-local-llm/hermes-agent-review), [Agent Zero](/es/power-local-llm/agent-zero-review) o [Browser Use](/es/power-local-llm/browser-use-review).",
          "Lo que añade esta página: qué sale de tu ordenador, qué modelos funcionan, los requisitos de instalación y lo que las fuentes dejan abierto."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Nod."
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
        "note": "Según la [guía de instalación](https://nod.n8n.io/docs/get-started/install-desktop/), Windows muestra n8n GmbH como editor y Mac y Windows se actualizan solos. PromptQuorum no descargó ningún archivo."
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
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto siguiente procede del README o de la documentación del proyecto; ninguno se ha probado.**"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**Según su documentación, Nod mantiene tus archivos, tu memoria y tus inicios de sesión guardados en la máquina que lo ejecuta, mientras que tu proveedor de modelo, las aplicaciones conectadas y, por defecto, n8n reciben datos.** Compartir datos de uso empieza activado para los propietarios nuevos y envía el uso de funciones, los tipos de tarea, los fallos y las respuestas de incorporación; según la página, los mensajes de chat, la memoria guardada y las grabaciones de pantalla quedan fuera. Las trazas de conversación empiezan desactivadas; si activas el servicio de trazas por defecto de n8n, el equipo de Nod puede revisar tus conversaciones y resultados de aplicaciones, conservados 14 días.",
          "Las llamadas gestionadas a aplicaciones pasan por el servicio de conexión de n8n y Composio, que según la página funciona con Zero Data Retention para las llamadas cubiertas. El contenido privado visible en capturas de pantalla aún puede llegar a tu servicio de modelo. La [política de privacidad](https://n8n.io/legal/privacy/) y el [aviso legal](https://n8n.io/imprint/) de n8n GmbH indican Berlín, Alemania."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto. PromptQuorum no ha inspeccionado el tráfico de red ni el código fuente."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Fiabilidad real.** El proyecto publica sus propios benchmarks; PromptQuorum no los repitió y no ejecutó ninguna tarea.",
          "**Seguridad de las acciones.** La documentación dice que la comprobación de aprobación es un juicio de modelo y puede equivocarse; aquí se desconoce con qué frecuencia falla con tu modelo.",
          "**Inicio de sesión con suscripción.** La guía de modelos describe el inicio de sesión con plan de Claude como experimental y dice que Anthropic no ha aprobado las suscripciones de Claude en productos de terceros; revisa las condiciones del proveedor antes de usar un plan en lugar de una clave de API.",
          "**Sitios web y CAPTCHA.** Según la guía del navegador, Nod intenta un CAPTCHA hasta tres veces antes de pasarte el navegador; revisa las reglas de cada sitio al que lo dirijas.",
          "**Calidad de los modelos locales.** Los modelos pequeños deciden con menos fiabilidad en la comprobación de seguridad, según la guía de modelos locales; no se probaron resultados de modelos aquí."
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
        "content": "Nod es un agente personal joven, gratuito y con licencia Apache-2.0 que trabaja en su propio navegador y espacio de trabajo en tu ordenador, pregunta antes de las acciones con consecuencias y deja elegir entre modelo en la nube y local. En contra, compartir datos de uso viene activado por defecto, las conexiones a aplicaciones pasan por un servicio alojado por n8n, los modelos locales necesitan llamadas a herramientas y un contexto grande, las versiones de Windows y Linux son vistas previas, y nada de su comportamiento se ha probado aquí. Encaja con quien quiere probar un agente propio y leerá cada aprobación; quien necesite que nada salga del equipo debería desactivar los datos de uso y las trazas, usar un modelo local y revisar qué aplicaciones están conectadas antes de empezar."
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Análise do Nod: agente de código aberto com seu próprio computador",
    "seoTitle": "Antes de instalar o Nod: ele compartilha dados de uso",
    "intro": "O Nod é um agente pessoal com licença Apache-2.0 da equipe por trás do n8n, que trabalha em seu próprio espaço Linux e navegador, conecta-se aos seus aplicativos e pergunta antes de agir, com o modelo que você escolher. Esta análise reflete o README, a documentação, a página de privacidade e a versão Nod desktop 0.11.4 de 24 de dezembro de 2026, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Nod.",
    "metaDescription": "O Nod, agente de código aberto do n8n, roda no seu computador, mas compartilha dados de uso por padrão; um modelo local precisa de ferramentas.",
    "twitterDescription": "O Nod, agente de código aberto do n8n, roda no seu computador, mas compartilha dados de uso por padrão e um modelo local precisa de chamadas de ferramentas.",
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
    "leadAnswerBlock": "**O Nod (versão desktop 0.11.4, lançada em 24 de dezembro de 2026) é um agente pessoal gratuito com licença Apache-2.0 que roda no seu computador, usa seu próprio espaço Linux e navegador, e envia as requisições de modelo ao provedor escolhido ou a um servidor local como o Ollama.** O que se diz sobre o Nod vem do repositório e da documentação do projeto; a PromptQuorum não o instalou nem o testou.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Nod mantém meus dados no meu computador?",
        "answer": "Segundo a documentação, seus arquivos, sua memória e seus logins salvos ficam na máquina que executa o Nod, mas seu provedor de modelo recebe o que cada tarefa precisa, as conexões com aplicativos passam por padrão por um serviço hospedado pela n8n, e dados básicos de uso vão para a n8n, a menos que você os desative.",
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
        "label": "Antes de instalar o Nod",
        "anchor": "before-you-install"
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
        "label": "O que você precisa",
        "anchor": "requirements"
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
            "text": "O Nod é um agente pessoal de código aberto que trabalha no seu computador com seu próprio navegador e espaço Linux, conecta-se aos seus aplicativos e pergunta antes de agir."
          },
          {
            "type": "plain-terms",
            "text": "Você conversa com o Nod no aplicativo, no Telegram ou no WhatsApp, conecta um modelo e aplicativos como Gmail ou Slack, e ele faz tarefas como redigir respostas ou preencher formulários, aguardando sua aprovação."
          }
        ],
        "items": [
          "Manutenção: a versão desktop 0.11.4 saiu em 24 de dezembro de 2026 e o repositório foi criado em 25 de setembro de 2026; é muito ativo, mas tem só três meses, e nenhum aviso de projeto parado se aplica.",
          "Licença: Apache-2.0, segundo o repositório.",
          "Custo: grátis; você traz e paga seu próprio provedor de modelo.",
          "Modelos: OpenAI, Anthropic, Gemini e mais de 20 provedores, ou um servidor local compatível com OpenAI como o Ollama.",
          "Autoria: n8n GmbH, segundo o repositório e o aviso legal da n8n."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, testou nem mediu o Nod. As afirmações abaixo são do próprio projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Nod",
        "content": "**O Nod roda no seu computador, mas os dados de uso vão por padrão para a n8n para novos usuários, seu provedor de modelo vê o que cada tarefa precisa e o criador o chama de prévia inicial.**",
        "items": [
          "O que a instalação rápida não mostra: segundo a [página de privacidade](https://nod.n8n.io/docs/trust/privacy/), o compartilhamento de dados de uso começa ativado para novos proprietários e pode ser desligado em Configurações, Privacidade e dados; as conexões com aplicativos passam por padrão por um serviço de conexão hospedado pela n8n.",
          "Limite conhecido: um modelo local precisa oferecer chamadas de ferramentas e pelo menos 64.000 tokens de contexto, e a verificação de segurança usa por padrão esse modelo no menor nível de raciocínio, segundo o [guia de modelos locais](https://nod.n8n.io/docs/connect/local-models/).",
          "Cuidado: o [criador diz](https://nod.n8n.io/docs/get-started/what-is-nod/) para esperar arestas e mudanças incompatíveis, e que sua verificação de segurança é um julgamento de modelo e pode errar. Escolha um modelo capaz e leia o que o Nod propõe antes de aprovar.",
          "Alternativas: [Hermes Agent](/pt/power-local-llm/hermes-agent-review), [Agent Zero](/pt/power-local-llm/agent-zero-review) ou [Browser Use](/pt/power-local-llm/browser-use-review).",
          "O que esta página acrescenta: o que sai do seu computador, quais modelos funcionam, os requisitos de instalação e o que as fontes deixam em aberto."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Nod."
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
        "note": "Segundo o [guia de instalação](https://nod.n8n.io/docs/get-started/install-desktop/), o Windows mostra n8n GmbH como editor e Mac e Windows atualizam sozinhos. A PromptQuorum não baixou nenhum arquivo."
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
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo vem do README ou da documentação do projeto; nenhum foi testado.**"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**Segundo a documentação, o Nod mantém seus arquivos, sua memória e seus logins salvos na máquina que o executa, enquanto seu provedor de modelo, os aplicativos conectados e, por padrão, a n8n recebem dados.** O compartilhamento de dados de uso começa ativado para novos proprietários e envia uso de recursos, tipos de tarefa, falhas e respostas de integração; segundo a página, mensagens de chat, memória salva e gravações de tela ficam de fora. Os rastros de conversa começam desativados; se você ativar o serviço de rastros padrão da n8n, a equipe do Nod pode revisar suas conversas e resultados de aplicativos, guardados por 14 dias.",
          "As chamadas gerenciadas a aplicativos passam pelo serviço de conexão da n8n e pela Composio, que segundo a página opera com Zero Data Retention nas chamadas cobertas. Conteúdo privado visível em capturas de tela ainda pode chegar ao seu serviço de modelo. A [política de privacidade](https://n8n.io/legal/privacy/) e o [aviso legal](https://n8n.io/imprint/) da n8n GmbH indicam Berlim, Alemanha."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Estas são declarações do projeto. A PromptQuorum não inspecionou o tráfego de rede nem o código-fonte."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Confiabilidade real.** O projeto publica seus próprios benchmarks; a PromptQuorum não os repetiu e não executou nenhuma tarefa.",
          "**Segurança das ações.** A documentação diz que a verificação de aprovação é um julgamento de modelo e pode errar; com que frequência isso ocorre com seu modelo é desconhecido aqui.",
          "**Login com assinatura.** O guia de modelos chama o login com plano do Claude de experimental e diz que a Anthropic não aprovou assinaturas do Claude em produtos de terceiros; confira os termos do provedor antes de usar um plano em vez de uma chave de API.",
          "**Sites e CAPTCHAs.** Segundo o guia do navegador, o Nod tenta um CAPTCHA até três vezes antes de passar o navegador a você; confira as regras de cada site que você apontar.",
          "**Qualidade de modelos locais.** Modelos menores decidem com menos confiabilidade na verificação de segurança, segundo o guia de modelos locais; nenhum resultado de modelo foi testado aqui."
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
        "content": "O Nod é um agente pessoal jovem, gratuito e com licença Apache-2.0 que trabalha em seu próprio navegador e espaço de trabalho no seu computador, pergunta antes de ações com consequências e permite escolher entre modelo de nuvem e local. Em contrapartida, o compartilhamento de dados de uso vem ativado por padrão, as conexões com aplicativos passam por um serviço hospedado pela n8n, os modelos locais precisam de chamadas de ferramentas e contexto grande, as versões de Windows e Linux são prévias, e nada do seu comportamento foi testado aqui. Serve a quem quer experimentar um agente próprio e vai ler cada aprovação; quem precisa que nada saia da máquina deve desativar os dados de uso e os rastros, usar um modelo local e conferir os aplicativos conectados antes de começar."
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nodレビュー：専用のコンピューターを持つオープンソースのエージェント",
    "seoTitle": "Nodは既定で利用データをn8nへ送信：導入前の確認点",
    "intro": "Nodは、n8nのチームによるApache-2.0のパーソナルエージェントです。専用のLinux作業環境とブラウザで作業し、アプリに接続し、実行前に確認を求めます。使うモデルは自分で選べます。このレビューは、README、ドキュメント、プライバシーページ、2026年12月24日のNod desktop 0.11.4リリースを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "n8n製のオープンソースエージェントNodは自分のPCで動きますが、利用データの共有は既定でオンで、ローカルモデルにはツール呼び出し対応が必要です。",
    "twitterDescription": "n8n製のオープンソースエージェントNodは自分のPCで動きますが、利用データの共有は既定でオンで、ローカルモデルにはツール呼び出しが必要です。",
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
    "leadAnswerBlock": "**Nod（デスクトップ版0.11.4、2026年12月24日公開）は、自分のPCで動く無料のApache-2.0パーソナルエージェントで、専用のLinux作業環境とブラウザを使い、モデルへのリクエストを選んだプロバイダーまたはOllamaなどのローカルサーバーへ送ります。** Nodに関する記述はプロジェクトのリポジトリとドキュメントに基づいており、PromptQuorumはインストールもテストもしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Nodはデータを自分のPCに保てますか？",
        "answer": "ドキュメントによると、ファイル、メモリ、保存したログインはNodを動かすマシンにとどまりますが、モデルのプロバイダーには各タスクに必要な内容が渡り、アプリ連携は既定でn8nが運営するサービスを通り、基本的な利用データはオフにしない限りn8nに送られます。",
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
        "label": "Nodをインストールする前に",
        "anchor": "before-you-install"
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
        "label": "必要な環境",
        "anchor": "requirements"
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
            "text": "Nodは、自分のPC上で専用のブラウザとLinux作業環境で動き、アプリに接続し、実行前に確認するオープンソースのパーソナルエージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリ、Telegram、WhatsAppでNodとチャットし、モデルとGmailやSlackなどのアプリを接続すると、返信の下書きやフォーム入力などの用事を、あなたの承認を待ちながら進めます。"
          }
        ],
        "items": [
          "メンテナンス：デスクトップ0.11.4は2026年12月24日に公開され、リポジトリは2026年9月25日に作成されました。非常に活発ですが、まだ3か月で、放置プロジェクトの警告は付きません。",
          "ライセンス：リポジトリによるとApache-2.0。",
          "費用：無料。モデルのプロバイダーは自分で用意して支払います。",
          "モデル：OpenAI、Anthropic、Geminiなど20以上のプロバイダー、またはOllamaのようなOpenAI互換のローカルサーバー。",
          "提供元：リポジトリとn8nの法的表記によるとn8n GmbH。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはNodをインストール、テスト、ベンチマークしていません。以下の記述はプロジェクト側の説明です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Nodをインストールする前に",
        "content": "**Nodは自分のPCで動きますが、新規ユーザーの利用データは既定でn8nに送られ、モデルのプロバイダーは各タスクに必要な内容を見ることになり、作者は初期プレビューと呼んでいます。**",
        "items": [
          "かんたん導入では分からないこと：[プライバシーページ](https://nod.n8n.io/docs/trust/privacy/)によると、利用データの共有は新規オーナーでオンから始まり、設定のプライバシーとデータでオフにできます。アプリ連携は既定でn8nが運営する接続サービスを通ります。",
          "既知の制限：ローカルモデルはツール呼び出しに対応し、64,000トークン以上のコンテキストが必要です。安全確認は既定でそのモデルを最低の推論設定で使います（[ローカルモデルのガイド](https://nod.n8n.io/docs/connect/local-models/)より）。",
          "注意点：[作者は](https://nod.n8n.io/docs/get-started/what-is-nod/)粗削りな点や互換性のない変更を想定するよう述べ、安全確認はモデルの判断であり誤ることがあるとしています。性能の高いモデルを選び、承認する前にNodの提案を読んでください。",
          "代替候補：[Hermes Agent](/ja/power-local-llm/hermes-agent-review)、[Agent Zero](/ja/power-local-llm/agent-zero-review)、[Browser Use](/ja/power-local-llm/browser-use-review)。",
          "このページで分かること：PCから外へ出るもの、使えるモデル、インストール要件、情報源が未確認のままにしている点。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはNodをインストール・テストしていません。"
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
        "note": "[インストールガイド](https://nod.n8n.io/docs/get-started/install-desktop/)によると、Windowsでは発行元がn8n GmbHと表示され、MacとWindowsは自動更新されます。PromptQuorumはどのファイルもダウンロードしていません。"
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
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべてREADMEまたはプロジェクトのドキュメントの記載で、テストはしていません。**"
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
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとネットワーク利用",
        "content": [
          "**ドキュメントによると、Nodはファイル、メモリ、保存したログインを自分が動かすマシンに置き、モデルのプロバイダー、接続したアプリ、そして既定ではn8nがデータを受け取ります。** 利用データの共有は新規オーナーでオンから始まり、機能の利用、タスクの種類、失敗、オンボーディングの回答を送ります。ページによると、チャットメッセージ、保存したメモリ、画面録画は含まれません。会話トレースは初期状態でオフで、n8nの既定のトレースサービスをオンにすると、Nodチームが会話とアプリの結果を確認でき、14日間保管されます。",
          "管理されたアプリ呼び出しはn8nの接続サービスとComposioを通り、ページによると対象の呼び出しはZero Data Retentionで動きます。スクリーンショットに映る非公開の内容は、モデルのサービスに届くことがあります。n8n GmbHの[プライバシーポリシー](https://n8n.io/legal/privacy/)と[法的表記](https://n8n.io/imprint/)にはドイツのベルリンと記載されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはプロジェクト側の説明です。PromptQuorumはネットワーク通信もソースコードも検査していません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**実際の信頼性。** プロジェクトは独自のベンチマークを公開しており、PromptQuorumは再現も、タスクの実行もしていません。",
          "**操作の安全性。** ドキュメントによると承認確認はモデルの判断で誤ることがあり、選んだモデルでどのくらいの頻度かはここでは不明です。",
          "**サブスクリプションでのサインイン。** モデルのガイドは、Claudeプランでのサインインを実験的とし、AnthropicはサードパーティのプロダクトでのClaudeサブスクリプションを承認していないとしています。APIキーの代わりにプランを使う前に提供元の規約を確認してください。",
          "**Webサイトとキャプチャ。** ブラウザのガイドによると、Nodはキャプチャを最大3回試してからブラウザをあなたに渡します。対象にするサイトのルールを確認してください。",
          "**ローカルモデルの品質。** ローカルモデルのガイドによると、小さなモデルは安全確認の判断が不安定です。モデルの結果はここではテストしていません。"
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
        "content": "Nodは、自分のPC上で専用のブラウザと作業環境で動き、影響の大きい操作の前に確認し、クラウドとローカルのモデルを選べる、新しい無料のApache-2.0パーソナルエージェントです。一方で、利用データの共有は既定でオンで、アプリ連携はn8nが運営するサービスを通り、ローカルモデルにはツール呼び出しと大きなコンテキストが必要で、WindowsとLinux版はプレビューであり、挙動はここではテストしていません。自前のエージェントを試したく、承認を毎回読む人に向いています。何もPCから出したくない人は、利用データとトレースをオフにし、ローカルモデルを使い、始める前に接続済みのアプリを確認してください。"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nod 评测：拥有自己电脑的开源个人智能体",
    "seoTitle": "安装 Nod 之前：它默认向 n8n 共享使用数据",
    "intro": "Nod 是 n8n 团队推出的 Apache-2.0 个人智能体，在自己的 Linux 工作区和浏览器中工作，连接你的应用，并在行动前征求同意，使用你选择的模型。本评测依据项目的 README、文档、隐私页面和 2026 年 12 月 24 日的 Nod desktop 0.11.4 版本，于 2026 年 12 月 25 日核对；PromptQuorum 没有安装或测试过 Nod。",
    "metaDescription": "n8n 推出的开源智能体 Nod 在你的电脑上运行，但默认开启使用数据共享，本地模型需要支持工具调用。以下整理了安装前应知道的事实、平台要求与限制。",
    "twitterDescription": "n8n 推出的开源智能体 Nod 在你的电脑上运行，但默认开启使用数据共享，本地模型需要支持工具调用。事实与限制。",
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
    "leadAnswerBlock": "**Nod（桌面版 0.11.4，2026 年 12 月 24 日发布）是一款免费、采用 Apache-2.0 的个人智能体，在你的电脑上运行，使用自己的 Linux 工作区和浏览器，并把模型请求发给你选择的提供商或 Ollama 等本地服务器。** 关于 Nod 的说法来自项目的仓库和文档；PromptQuorum 没有安装或测试过它。",
    "quickAnswerTop": {
      "zh": {
        "question": "Nod 会把我的数据留在我的电脑上吗？",
        "answer": "据其文档，你的文件、记忆和已保存的登录留在运行 Nod 的机器上，但模型提供商会收到每项任务所需的内容，应用连接默认经过 n8n 托管的服务，除非关闭，基本使用数据也会发给 n8n。",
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
        "label": "安装 Nod 之前",
        "anchor": "before-you-install"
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
        "label": "配置要求",
        "anchor": "requirements"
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
            "text": "Nod 是一款开源个人智能体，在你的电脑上用自己的浏览器和 Linux 工作区工作，连接你的应用，并在行动前征求同意。"
          },
          {
            "type": "plain-terms",
            "text": "你在应用、Telegram 或 WhatsApp 中与 Nod 对话，连接模型以及 Gmail、Slack 等应用，它会起草回复、填写表单等，并等待你的批准。"
          }
        ],
        "items": [
          "维护情况：桌面版 0.11.4 发布于 2026 年 12 月 24 日，仓库创建于 2026 年 9 月 25 日；非常活跃但仅三个月，因此不适用“项目停更”警告。",
          "许可证：根据仓库为 Apache-2.0。",
          "费用：免费；你自备并自付模型提供商。",
          "模型：OpenAI、Anthropic、Gemini 等 20 多家提供商，或 Ollama 等兼容 OpenAI 的本地服务器。",
          "开发方：据仓库和 n8n 的法律声明为 n8n GmbH。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、测试或评测过 Nod。以下说法均来自项目自身。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Nod 之前",
        "content": "**Nod 在你的电脑上运行，但新用户的使用数据默认发给 n8n，模型提供商会看到每项任务所需的内容，作者称它是早期预览版。**",
        "items": [
          "快速安装看不出来的是：根据[隐私页面](https://nod.n8n.io/docs/trust/privacy/)，使用数据共享对新用户默认开启，可在设置的“隐私与数据”中关闭；应用连接默认经过 n8n 托管的连接服务。",
          "已知限制：本地模型必须支持工具调用，并提供至少 64,000 个 token 的上下文；安全检查默认以最低推理级别使用该模型，见[本地模型指南](https://nod.n8n.io/docs/connect/local-models/)。",
          "需要谨慎：[作者表示](https://nod.n8n.io/docs/get-started/what-is-nod/)会有不完善之处和不兼容的变更，其安全检查是模型的判断，可能出错。请选择能力足够的模型，并在批准前阅读 Nod 的提议。",
          "替代方案：[Hermes Agent](/zh/power-local-llm/hermes-agent-review)、[Agent Zero](/zh/power-local-llm/agent-zero-review)或 [Browser Use](/zh/power-local-llm/browser-use-review)。",
          "本页补充的内容：哪些数据会离开你的电脑、哪些模型可用、安装要求，以及来源尚未证实的内容。"
        ],
        "note": "2026 年 12 月 25 日阅读；PromptQuorum 没有安装或测试过 Nod。"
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
        "note": "据[安装指南](https://nod.n8n.io/docs/get-started/install-desktop/)，Windows 显示发布者为 n8n GmbH，Mac 和 Windows 会自动更新。PromptQuorum 没有下载任何文件。"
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
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下每一项都来自 README 或项目文档；均未经测试。**"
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
      "privacy": {
        "id": "privacy",
        "title": "隐私与网络使用",
        "content": [
          "**据其文档，Nod 把你的文件、记忆和已保存的登录留在运行它的机器上，而模型提供商、已连接的应用以及默认情况下的 n8n 会收到数据。** 使用数据共享对新用户默认开启，会发送功能使用情况、任务类型、失败和引导问卷答案；页面称聊天消息、已保存的记忆和屏幕录制不包含在内。对话追踪默认关闭；若开启 n8n 的默认追踪服务，Nod 团队可查看你的对话和应用结果，保存 14 天。",
          "托管的应用调用经过 n8n 的连接服务和 Composio，页面称对涵盖的调用启用 Zero Data Retention。截图中可见的私密内容仍可能到达你的模型服务。n8n GmbH 的[隐私政策](https://n8n.io/legal/privacy/)和[法律声明](https://n8n.io/imprint/)写明柏林，德国。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是项目方的说明。PromptQuorum 没有检查网络流量或源代码。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**实际可靠性。** 项目发布了自己的基准测试；PromptQuorum 没有复现，也没有运行任何任务。",
          "**操作的安全性。** 文档称审批检查是模型的判断，可能出错；用你选的模型出错的频率在此未知。",
          "**订阅登录。** 模型指南称使用 Claude 套餐登录属于实验性功能，并称 Anthropic 未批准在第三方产品中使用 Claude 订阅；用套餐代替 API 密钥之前请先查看提供商的条款。",
          "**网站与验证码。** 据浏览器指南，Nod 会先尝试验证码最多三次，再把浏览器交给你；请查看你让它访问的每个网站的规则。",
          "**本地模型质量。** 据本地模型指南，较小的模型在安全检查中的判断不够可靠；这里没有测试任何模型结果。"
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
        "content": "Nod 是一款较新的免费 Apache-2.0 个人智能体，在你的电脑上用自己的浏览器和工作区工作，在有后果的操作前征求同意，并可在云端和本地模型之间选择。另一方面，使用数据共享默认开启，应用连接经过 n8n 托管的服务，本地模型需要支持工具调用和较大的上下文，Windows 和 Linux 版本仍是预览版，其行为也没有在这里测试过。它适合想尝试自运行智能体并会阅读每次审批的人；需要任何数据都不离开电脑的人，应关闭使用数据和追踪、使用本地模型，并在开始前检查已连接的应用。"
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Nod: وكيل مفتوح المصدر بحاسوبه الخاص",
    "seoTitle": "قبل تثبيت Nod: يشارك بيانات الاستخدام افتراضيًا مع n8n",
    "intro": "Nod وكيل شخصي برخصة Apache-2.0 من الفريق الذي يقف وراء n8n، يعمل في مساحة Linux ومتصفح خاصين به، ويتصل بتطبيقاتك ويسأل قبل أن يتصرف، بالنموذج الذي تختاره. تعتمد هذه المراجعة على ملف README والوثائق وصفحة الخصوصية وإصدار Nod desktop 0.11.4 الصادر في 24 ديسمبر 2026، وقد راجعناها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum الأداة ولم تختبرها.",
    "metaDescription": "يعمل Nod، وكيل n8n المفتوح المصدر، على حاسوبك، لكن مشاركة بيانات الاستخدام مفعّلة افتراضيًا ويحتاج النموذج المحلي إلى استدعاء الأدوات.",
    "twitterDescription": "يعمل Nod، وكيل n8n المفتوح المصدر، على حاسوبك، لكن مشاركة بيانات الاستخدام مفعّلة افتراضيًا ويحتاج النموذج المحلي إلى استدعاء الأدوات.",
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
    "leadAnswerBlock": "**Nod (إصدار سطح المكتب 0.11.4 الصادر في 24 ديسمبر 2026) وكيل شخصي مجاني برخصة Apache-2.0 يعمل على حاسوبك، ويستخدم مساحة Linux ومتصفحًا خاصين به، ويرسل طلبات النموذج إلى المزوّد الذي تختاره أو إلى خادم محلي مثل Ollama.** العبارات المتعلقة بـ Nod مصدرها مستودع المشروع ووثائقه؛ ولم تثبّت PromptQuorum الأداة ولم تختبرها.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي Nod بياناتي على حاسوبي؟",
        "answer": "بحسب وثائقه تبقى ملفاتك وذاكرتك وعمليات تسجيل الدخول المحفوظة على الجهاز الذي يشغّل Nod، لكن مزوّد النموذج يتلقى ما تحتاجه كل مهمة، وتمر اتصالات التطبيقات افتراضيًا عبر خدمة تستضيفها n8n، وتذهب بيانات استخدام أساسية إلى n8n ما لم توقفها.",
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
        "label": "قبل أن تثبّت Nod",
        "anchor": "before-you-install"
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
        "label": "ما تحتاجه",
        "anchor": "requirements"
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
            "text": "Nod وكيل شخصي مفتوح المصدر يعمل على حاسوبك بمتصفحه ومساحة Linux الخاصتين به، ويتصل بتطبيقاتك ويسأل قبل أن يتصرف."
          },
          {
            "type": "plain-terms",
            "text": "تدردش مع Nod في التطبيق أو Telegram أو WhatsApp، وتربط نموذجًا وتطبيقات مثل Gmail أو Slack، فينجز مهام مثل صياغة الردود وملء النماذج مع انتظار موافقتك."
          }
        ],
        "items": [
          "الصيانة: صدر إصدار سطح المكتب 0.11.4 في 24 ديسمبر 2026 وأُنشئ المستودع في 25 سبتمبر 2026؛ فهو نشط جدًا لكن عمره ثلاثة أشهر، ولا ينطبق تحذير المشروع المتوقف.",
          "الرخصة: Apache-2.0 بحسب المستودع.",
          "التكلفة: مجاني؛ تحضر مزوّد النموذج وتدفع له بنفسك.",
          "النماذج: OpenAI وAnthropic وGemini وأكثر من 20 مزوّدًا آخر، أو خادم محلي متوافق مع OpenAI مثل Ollama.",
          "الجهة المطوِّرة: n8n GmbH بحسب المستودع والبيانات القانونية لـ n8n."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum أداة Nod ولم تختبرها ولم تقِس أداءها. العبارات التالية من المشروع نفسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل أن تثبّت Nod",
        "content": "**يعمل Nod على حاسوبك، لكن بيانات الاستخدام تذهب افتراضيًا إلى n8n للمستخدمين الجدد، ويرى مزوّد النموذج ما تحتاجه كل مهمة، ويصفه صانعه بأنه معاينة مبكرة.**",
        "items": [
          "ما لا يظهره التثبيت السريع: بحسب [صفحة الخصوصية](https://nod.n8n.io/docs/trust/privacy/) تبدأ مشاركة بيانات الاستخدام مفعّلة للمالكين الجدد ويمكن إيقافها من الإعدادات ثم الخصوصية والبيانات؛ وتمر اتصالات التطبيقات افتراضيًا عبر خدمة اتصال تستضيفها n8n.",
          "حد معروف: يجب أن يدعم النموذج المحلي استدعاء الأدوات وأن يوفر سياقًا لا يقل عن 64,000 رمز، ويستخدم فحص الأمان هذا النموذج افتراضيًا بأدنى مستوى استدلال بحسب [دليل النماذج المحلية](https://nod.n8n.io/docs/connect/local-models/).",
          "احذر: [يقول الصانع](https://nod.n8n.io/docs/get-started/what-is-nod/) أن تتوقع خشونة وتغييرات غير متوافقة، وأن فحص الأمان لديه حكم نموذج وقد يخطئ. اختر نموذجًا قادرًا واقرأ ما يقترحه Nod قبل أن توافق.",
          "بدائل: [Hermes Agent](/ar/power-local-llm/hermes-agent-review) أو [Agent Zero](/ar/power-local-llm/agent-zero-review) أو [Browser Use](/ar/power-local-llm/browser-use-review).",
          "ما تضيفه هذه الصفحة: ما يغادر حاسوبك وأي النماذج تعمل ومتطلبات التثبيت وما تتركه المصادر دون تأكيد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة Nod ولم تختبرها."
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
        "note": "بحسب [دليل التثبيت](https://nod.n8n.io/docs/get-started/install-desktop/) يعرض Windows الناشر n8n GmbH ويتحدث Mac وWindows تلقائيًا. ولم تنزّل PromptQuorum أي ملف."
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
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه مصدره README أو وثائق المشروع؛ ولم يُختبر أي منها.**"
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
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية واستخدام الشبكة",
        "content": [
          "**بحسب وثائقه يُبقي Nod ملفاتك وذاكرتك وعمليات تسجيل الدخول المحفوظة على الجهاز الذي يشغّله، بينما يتلقى مزوّد النموذج والتطبيقات المتصلة، وn8n افتراضيًا، بعض البيانات.** تبدأ مشاركة بيانات الاستخدام مفعّلة للمالكين الجدد وترسل استخدام الميزات وأنواع المهام والأعطال وإجابات التهيئة؛ وتقول الصفحة إن رسائل الدردشة والذاكرة المحفوظة وتسجيلات الشاشة لا تدخل فيها. وتبدأ آثار المحادثات متوقفة؛ وإن فعّلت خدمة الآثار الافتراضية لدى n8n يستطيع فريق Nod مراجعة محادثاتك ونتائج التطبيقات، وتُحفظ 14 يومًا.",
          "تمر استدعاءات التطبيقات المُدارة عبر خدمة الاتصال لدى n8n وComposio، وتقول الصفحة إنها تعمل بنظام Zero Data Retention للاستدعاءات المشمولة. وقد يصل المحتوى الخاص الظاهر في لقطات الشاشة إلى خدمة النموذج لديك. وتذكر [سياسة الخصوصية](https://n8n.io/legal/privacy/) و[البيانات القانونية](https://n8n.io/imprint/) لدى n8n GmbH مدينة برلين في ألمانيا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه إفادات المشروع نفسه. لم تفحص PromptQuorum حركة الشبكة ولا الشيفرة المصدرية."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الموثوقية الفعلية.** ينشر المشروع قياسات أداء خاصة به؛ ولم تكررها PromptQuorum ولم تشغّل أي مهمة.",
          "**سلامة الإجراءات.** تقول الوثائق إن فحص الموافقة حكم نموذج وقد يخطئ؛ وتواتر خطئه مع نموذجك غير معروف هنا.",
          "**تسجيل الدخول بالاشتراك.** يصف دليل النماذج تسجيل الدخول بخطة Claude بأنه تجريبي ويقول إن Anthropic لم توافق على اشتراكات Claude داخل منتجات الأطراف الثالثة؛ راجع شروط المزوّد قبل استخدام خطة بدل مفتاح API.",
          "**المواقع وCAPTCHA.** بحسب دليل المتصفح يحاول Nod حل CAPTCHA حتى ثلاث مرات قبل أن يسلّمك المتصفح؛ راجع قواعد كل موقع توجّهه إليه.",
          "**جودة النماذج المحلية.** تقرر النماذج الأصغر بدرجة أقل من الموثوقية في فحص الأمان بحسب دليل النماذج المحلية؛ ولم تُختبر نتائج النماذج هنا."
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
        "content": "Nod وكيل شخصي حديث ومجاني برخصة Apache-2.0 يعمل في متصفح ومساحة عمل خاصين به على حاسوبك، ويسأل قبل الإجراءات ذات العواقب، ويتيح الاختيار بين النموذج السحابي والمحلي. في المقابل مشاركة بيانات الاستخدام مفعّلة افتراضيًا، وتمر اتصالات التطبيقات عبر خدمة تستضيفها n8n، وتحتاج النماذج المحلية إلى استدعاء الأدوات وسياق كبير، ونسخ Windows وLinux معاينات، ولم يُختبر أي من سلوكه هنا. يناسب من يريد تجربة وكيل يشغّله بنفسه ويقرأ كل موافقة؛ ومن يحتاج ألا يغادر شيء جهازه عليه إيقاف بيانات الاستخدام والآثار واستخدام نموذج محلي ومراجعة التطبيقات المتصلة قبل البدء."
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nod 리뷰: 자기 컴퓨터를 가진 오픈소스 개인 에이전트",
    "seoTitle": "Nod 설치 전 확인: 기본적으로 사용 데이터를 공유",
    "intro": "Nod는 n8n 팀이 만든 Apache-2.0 개인 에이전트로, 자체 Linux 작업 공간과 브라우저에서 일하고, 앱에 연결하며, 행동하기 전에 물어봅니다. 사용할 모델은 직접 고릅니다. 이 리뷰는 README, 문서, 개인정보 페이지, 2026년 12월 24일의 Nod desktop 0.11.4 릴리스를 2026년 12월 25일에 확인한 내용에 기반하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "n8n의 오픈소스 에이전트 Nod는 내 컴퓨터에서 실행되지만 사용 데이터 공유가 기본으로 켜져 있고 로컬 모델은 도구 호출이 필요합니다.",
    "twitterDescription": "n8n의 오픈소스 에이전트 Nod는 내 컴퓨터에서 실행되지만 사용 데이터 공유가 기본으로 켜져 있고 로컬 모델은 도구 호출이 필요합니다.",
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
    "leadAnswerBlock": "**Nod(데스크톱 버전 0.11.4, 2026년 12월 24일 공개)는 내 컴퓨터에서 실행되는 무료 Apache-2.0 개인 에이전트로, 자체 Linux 작업 공간과 브라우저를 쓰며 모델 요청을 선택한 제공업체나 Ollama 같은 로컬 서버로 보냅니다.** Nod에 관한 내용은 프로젝트의 저장소와 문서에서 가져왔으며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Nod는 데이터를 내 컴퓨터에 보관합니까?",
        "answer": "문서에 따르면 파일, 메모리, 저장된 로그인은 Nod를 실행하는 기기에 남지만, 모델 제공업체는 각 작업에 필요한 내용을 받고, 앱 연결은 기본적으로 n8n이 호스팅하는 서비스를 거치며, 기본 사용 데이터는 끄지 않으면 n8n으로 전송됩니다.",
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
        "label": "Nod 설치 전에",
        "anchor": "before-you-install"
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
        "label": "필요한 사양",
        "anchor": "requirements"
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
            "text": "Nod는 내 컴퓨터에서 자체 브라우저와 Linux 작업 공간으로 일하고, 앱에 연결하며, 행동하기 전에 묻는 오픈소스 개인 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱, Telegram, WhatsApp에서 Nod와 채팅하고, 모델과 Gmail, Slack 같은 앱을 연결하면 답장 초안 작성이나 양식 입력 같은 일을 승인을 기다리며 처리합니다."
          }
        ],
        "items": [
          "유지보수: 데스크톱 0.11.4는 2026년 12월 24일에 공개되었고 저장소는 2026년 9월 25일에 만들어졌습니다. 매우 활발하지만 석 달밖에 되지 않았으며 방치 프로젝트 경고는 적용되지 않습니다.",
          "라이선스: 저장소 기준 Apache-2.0.",
          "비용: 무료이며 모델 제공업체는 직접 마련해 비용을 냅니다.",
          "모델: OpenAI, Anthropic, Gemini 등 20곳 이상, 또는 Ollama 같은 OpenAI 호환 로컬 서버.",
          "제작: 저장소와 n8n 법적 고지에 따르면 n8n GmbH."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Nod를 설치, 테스트, 벤치마크하지 않았습니다. 아래 내용은 프로젝트 측 설명입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Nod 설치 전에",
        "content": "**Nod는 내 컴퓨터에서 실행되지만 신규 사용자의 사용 데이터는 기본적으로 n8n으로 전송되고, 모델 제공업체는 각 작업에 필요한 내용을 보며, 제작자는 이를 초기 미리보기라고 합니다.**",
        "items": [
          "간단한 설치로는 알 수 없는 점: [개인정보 페이지](https://nod.n8n.io/docs/trust/privacy/)에 따르면 사용 데이터 공유는 신규 소유자에게 켜진 상태로 시작하며 설정의 개인정보 및 데이터에서 끌 수 있습니다. 앱 연결은 기본적으로 n8n이 호스팅하는 연결 서비스를 거칩니다.",
          "알려진 제한: 로컬 모델은 도구 호출을 지원하고 최소 64,000토큰의 컨텍스트를 제공해야 하며, 안전 점검은 기본적으로 그 모델을 가장 낮은 추론 수준으로 사용합니다([로컬 모델 가이드](https://nod.n8n.io/docs/connect/local-models/) 기준).",
          "주의: [제작자는](https://nod.n8n.io/docs/get-started/what-is-nod/) 거친 부분과 호환되지 않는 변경을 예상하라고 하며, 안전 점검은 모델의 판단이라 틀릴 수 있다고 말합니다. 성능이 충분한 모델을 고르고 승인하기 전에 Nod의 제안을 읽으세요.",
          "대안: [Hermes Agent](/ko/power-local-llm/hermes-agent-review), [Agent Zero](/ko/power-local-llm/agent-zero-review), [Browser Use](/ko/power-local-llm/browser-use-review).",
          "이 페이지가 더하는 것: 내 컴퓨터를 떠나는 것, 쓸 수 있는 모델, 설치 요구 사항, 출처가 확인하지 못한 점."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Nod를 설치하거나 테스트하지 않았습니다."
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
        "note": "[설치 가이드](https://nod.n8n.io/docs/get-started/install-desktop/)에 따르면 Windows는 게시자를 n8n GmbH로 표시하며 Mac과 Windows는 자동으로 업데이트됩니다. PromptQuorum은 어떤 파일도 내려받지 않았습니다."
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
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 README 또는 프로젝트 문서에서 가져왔으며 테스트하지 않았습니다.**"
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
      "privacy": {
        "id": "privacy",
        "title": "개인정보 보호와 네트워크 사용",
        "content": [
          "**문서에 따르면 Nod는 파일, 메모리, 저장된 로그인을 실행하는 기기에 두지만, 모델 제공업체, 연결된 앱, 그리고 기본적으로 n8n이 데이터를 받습니다.** 사용 데이터 공유는 신규 소유자에게 켜진 상태로 시작하며 기능 사용, 작업 유형, 실패, 온보딩 응답을 보냅니다. 페이지에 따르면 채팅 메시지, 저장된 메모리, 화면 녹화는 제외됩니다. 대화 추적은 기본으로 꺼져 있으며, n8n의 기본 추적 서비스를 켜면 Nod 팀이 대화와 앱 결과를 검토할 수 있고 14일간 보관됩니다.",
          "관리형 앱 호출은 n8n의 연결 서비스와 Composio를 거치며, 페이지에 따르면 대상 호출에는 Zero Data Retention이 적용됩니다. 스크린샷에 보이는 비공개 내용은 여전히 모델 서비스에 도달할 수 있습니다. n8n GmbH의 [개인정보 처리방침](https://n8n.io/legal/privacy/)과 [법적 고지](https://n8n.io/imprint/)에는 독일 베를린이 기재되어 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트 측의 설명입니다. PromptQuorum은 네트워크 트래픽과 소스 코드를 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**실제 신뢰성.** 프로젝트는 자체 벤치마크를 공개하며 PromptQuorum은 이를 재현하지도 작업을 실행하지도 않았습니다.",
          "**동작의 안전성.** 문서에 따르면 승인 점검은 모델의 판단이라 틀릴 수 있으며, 선택한 모델에서 얼마나 자주 틀리는지는 여기서 알 수 없습니다.",
          "**구독 로그인.** 모델 가이드는 Claude 플랜 로그인을 실험적이라 하고 Anthropic이 서드파티 제품 안의 Claude 구독을 승인하지 않았다고 말합니다. API 키 대신 플랜을 쓰기 전에 제공업체의 약관을 확인하세요.",
          "**웹사이트와 캡차.** 브라우저 가이드에 따르면 Nod는 캡차를 최대 세 번 시도한 뒤 브라우저를 사용자에게 넘깁니다. 대상으로 삼는 각 사이트의 규칙을 확인하세요.",
          "**로컬 모델 품질.** 로컬 모델 가이드에 따르면 작은 모델은 안전 점검 판단이 덜 안정적입니다. 모델 결과는 여기서 테스트하지 않았습니다."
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
        "content": "Nod는 내 컴퓨터에서 자체 브라우저와 작업 공간으로 일하고, 영향이 큰 동작 전에 묻고, 클라우드와 로컬 모델 중에서 고를 수 있는 새롭고 무료인 Apache-2.0 개인 에이전트입니다. 반면 사용 데이터 공유는 기본으로 켜져 있고, 앱 연결은 n8n이 호스팅하는 서비스를 거치며, 로컬 모델에는 도구 호출과 큰 컨텍스트가 필요하고, Windows와 Linux 빌드는 미리보기이며, 동작은 여기서 테스트되지 않았습니다. 직접 운영하는 에이전트를 시험해 보고 승인을 하나씩 읽을 사람에게 맞으며, 아무것도 컴퓨터 밖으로 나가면 안 되는 사람은 시작하기 전에 사용 데이터와 추적을 끄고 로컬 모델을 쓰며 연결된 앱을 확인해야 합니다."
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
  },
}
