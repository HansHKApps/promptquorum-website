// Hermes One (formerly Hermes Desktop) Review: community desktop app for Hermes Agent
// Slug: hermes-desktop-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/fathah/hermes-desktop (README, release v0.8.0, changelogs/0.7.0.md,
// lat.md design notes; MIT), hermesone.org (home, /download, /privacy, /terms, /about), Hermes Agent provider documentation
// at hermesagent.com/docs/integrations/providers, and the NousResearch/hermes-agent README.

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
    "originalSource": "https://hermesone.org",
    "nugget": {
      "angle": "Hermes Agent without the command line",
      "fact": "The app walks through installing, configuring and chatting with Hermes Agent instead of managing the CLI by hand, with presets for local model servers, according to the project README.",
      "sourceUrl": "https://github.com/fathah/hermes-desktop",
      "readDate": "2027-01-01"
    },
    "title": "Hermes One Review: Hermes Agent Without a Command Line",
    "seoTitle": "Hermes One Review: Hermes Agent Desktop App, No CLI",
    "intro": "[Hermes One](https://hermesone.org), formerly called Hermes Desktop, is an MIT-licensed desktop app that installs, configures and chats with Hermes Agent. It is a community project by the Hermes One team and is not affiliated with Nous Research, which develops the agent.",
    "metaDescription": "Hermes One, formerly Hermes Desktop, is worth a try: a free app that installs Hermes Agent, with presets for Ollama, LM Studio and llama.cpp.",
    "twitterDescription": "Hermes One, formerly Hermes Desktop, is worth a try: a free app that installs Hermes Agent, with presets for Ollama, LM Studio and llama.cpp.",
    "audience": "People who want to use Hermes Agent without the command line and need to know what stays on their computer.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Hermes One review",
    "targetKeywords": [
      "Hermes One review",
      "Hermes Desktop review",
      "Hermes Agent desktop app",
      "Hermes Agent GUI",
      "Hermes One local model",
      "Hermes Desktop Ollama",
      "self-improving AI agent app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Hermes One puts Hermes Agent in a desktop app with guided setup, so you can install, configure and chat without the command line.** It is free, runs on macOS, Windows and Linux, and has presets for local model servers such as Ollama and LM Studio.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Hermes One worth it?",
        "answer": "Yes if you want Hermes Agent without a terminal: the project says the app walks through install, provider setup and daily use in one place. Local presets cover LM Studio, Atomic Chat, Ollama, vLLM and llama.cpp; the local server must already be running.",
        "bullets": [
          "Version 0.8.0 was published on December 14, 2026.",
          "Installers for macOS, Windows and Linux.",
          "Not made by Nous Research.",
          "Hermes Agent asks for at least 64,000 tokens of context."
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
        "label": "What Is Hermes One?",
        "anchor": "what-is-hermes-desktop"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Hermes One",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Features Stated by the Project",
        "anchor": "key-features"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits",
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
            "text": "Hermes One is a desktop app that installs and operates Hermes Agent through windows and buttons."
          },
          {
            "type": "plain-terms",
            "text": "Instead of typing commands, you pick a model and then chat, manage memory and schedule tasks in an app."
          }
        ],
        "items": [
          "Maintenance: version 0.8.0 is dated December 14, 2026, so no stale-project warning applies.",
          "Licence: MIT.",
          "Local use: supported through a model server that you run.",
          "Caution: the agent can use a terminal and run code, and the app has account and wallet features."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review rests on the project’s repository, release page and website, read on December 25, 2026. PromptQuorum has not installed or run Hermes One."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "content": "**Know who makes it, what the agent may do on your computer and which features reach outside it.**",
        "items": [
          "**Name:** Nous Research offers its own download called Hermes Desktop with [Hermes Agent](/power-local-llm/hermes-agent-review). This page covers the community app, now named Hermes One.",
          "**Agent access:** the toolsets include terminal, files, code execution and a browser. Start with a test folder and no sensitive accounts.",
          "**Account and wallets:** the [repository design notes](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) describe an optional sign-in that syncs profiles with cloud agents, and Ethereum wallets on the Base network. The privacy page we read mentions neither.",
          "**Keys:** by default, API keys are stored in the plain-text file `~/.hermes/.env`.",
          "**Installers:** the Windows installer is not code-signed and the Fedora `.rpm` is not GPG-signed. The README calls the project in active development.",
          "**WSL:** the README suggests temporary passwordless sudo if setup stalls. That grants wide rights; remove the rule right afterwards."
        ]
      },
      "overview": {
        "id": "what-is-hermes-desktop",
        "title": "What Is Hermes One?",
        "content": [
          "**Hermes One is a graphical front end for Hermes Agent, an agent that keeps memory, writes reusable skills and can work on a schedule.** On first launch you choose a local installation in `~/.hermes` or a remote Hermes API server.",
          "The app itself runs no models. Answers come from a cloud provider or from a local server that you operate. The agent behaviour comes from the upstream project, covered in our [Hermes Agent](/power-local-llm/hermes-agent-review) review."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download an installer from the [download page](https://hermesone.org/download) or the [release page](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0).**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": "`.dmg` for Apple Silicon and Intel, macOS 11 or later"
          },
          {
            "Option": "Windows",
            "How to get it": "Setup or portable `.exe`, Windows 10 or later, 64-bit"
          },
          {
            "Option": "Linux",
            "How to get it": "AppImage, `.deb` or `.rpm`"
          },
          {
            "Option": "Website",
            "How to get it": "[hermesone.org](https://hermesone.org)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/fathah/hermes-desktop](https://github.com/fathah/hermes-desktop)"
          },
          {
            "Option": "Price",
            "How to get it": "Free; model providers bill separately"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[hermesone.org/privacy](https://hermesone.org/privacy)"
          }
        ],
        "note": "The README says installing with `npm install` is not a supported way to get the desktop app."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Hermes One",
        "content": [
          "**First launch is a guided flow.**"
        ],
        "numberedItems": [
          "Download the installer for your system from the [download page](https://hermesone.org/download).",
          "Open the app and choose a local installation or a remote Hermes API server.",
          "In local mode, let the app run the official Hermes installer if Hermes is not yet in `~/.hermes`.",
          "Pick a cloud provider, or enter an OpenAI-compatible address for your local server.",
          "Start chatting, then review which toolsets are enabled."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**For local models the context window matters most: the [Hermes Agent documentation](https://hermesagent.com/docs/integrations/providers) requires at least 64,000 tokens for agent use with tools.**"
        ],
        "columns": [
          "Item",
          "What the project states"
        ],
        "rows": [
          {
            "Item": "Systems",
            "What the project states": "macOS 11+, Windows 10+ 64-bit, Linux"
          },
          {
            "Item": "Installed on setup",
            "What the project states": "Git, uv, Python 3.11 or later"
          },
          {
            "Item": "Local model server",
            "What the project states": "Must already be running"
          },
          {
            "Item": "Context window",
            "What the project states": "At least 64,000 tokens"
          },
          {
            "Item": "RAM and GPU",
            "What the project states": "Not stated for the app"
          },
          {
            "Item": "Local address",
            "What the project states": "127.0.0.1 port 8642"
          }
        ],
        "note": "Ollama may start with a much smaller context on modest graphics cards, so raise it before connecting."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Server",
          "How it connects"
        ],
        "rows": [
          {
            "Server": "LM Studio, Atomic Chat",
            "How it connects": "Built-in preset"
          },
          {
            "Server": "Ollama",
            "How it connects": "Built-in preset"
          },
          {
            "Server": "vLLM, llama.cpp",
            "How it connects": "Built-in preset"
          },
          {
            "Server": "Other OpenAI-compatible servers",
            "How it connects": "OpenAI-compatible base URL"
          }
        ],
        "note": "Start the model server first; the app does not run models itself."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Scheduled report:** build a cron job in the app and have the result delivered to a chat service.",
          "**Chat from your phone:** configure a gateway such as Telegram or Signal.",
          "**Separate jobs:** create one profile per task, each with its own memory and settings."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Stated by the Project",
        "content": [
          "**The app covers the agent’s daily work in one window.**"
        ],
        "items": [
          "**Guided setup.** Installs Hermes Agent and configures a provider.",
          "**Chat and sessions.** Streaming replies, slash commands and full-text search.",
          "**Memory, persona and skills.** View and edit what the agent keeps.",
          "**Schedules.** Cron jobs with delivery to chat services.",
          "**Messaging gateways.** 16 are listed, including Telegram, Discord, Slack and Signal.",
          "**Backup and logs.** Export, restore and read gateway logs."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Using `npm install` to get the app.** The README says that is not a supported desktop installation method.",
          "**Expecting the app to run a model.** It needs a provider or a running local server.",
          "**Windows installer stops at 100%.** This is a [user report](https://github.com/fathah/hermes-desktop/issues/104).",
          "**401 authentication error with a provider.** A [user report](https://github.com/fathah/hermes-desktop/issues/302); check the API key of the selected provider."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**In local mode, conversations and memory are stored on your computer, according to the [privacy policy](https://hermesone.org/privacy) dated June 28, 2026.** Prompts and attached files go to whichever model and messaging providers you connect. The website uses Google Analytics.",
          "The [design notes for version 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) add two things the policy does not cover. Signing in to a Hermes One account lets persona, memory and model choice sync with cloud agents. A wallet feature, listed in the [0.7.0 changelog](https://github.com/fathah/hermes-desktop/blob/main/changelogs/0.7.0.md), shows token balances from a public network."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Hermes Agent users** who prefer windows and buttons to a terminal.",
          "**Local-model users** who already run a server with a long enough context.",
          "**Remote setups** that connect to a Hermes API server elsewhere."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits",
        "items": [
          "**Not an official Nous Research app.**",
          "**Not for managed work computers** without approval: it installs software and runs commands.",
          "**Not a model runner.** You need a provider or a local server."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT",
            "Key difference": "The upstream agent itself, with its own command line"
          },
          {
            "Tool": "[OpenWork](/power-local-llm/openwork-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT + OpenWork EE",
            "Key difference": "Desktop agent for your own files, built on OpenCode"
          },
          {
            "Tool": "[OpenClaw](/power-local-llm/openclaw-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT",
            "Key difference": "Self-hosted assistant reached through chat apps"
          }
        ],
        "note": "Platforms and licences follow each project’s review on this site."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Hermes One the same as Hermes Agent?",
            "a": "No. Hermes Agent is the agent from Nous Research. Hermes One is a separate community app that installs and controls it."
          },
          {
            "q": "Do I need an account?",
            "a": "The website says no account is needed to download and run the app. Signing in is described for cloud sync."
          },
          {
            "q": "Does it work offline?",
            "a": "Chat can stay on your machine with a local server and local mode. Web tools, messaging and cloud providers need a connection."
          },
          {
            "q": "Who runs the project?",
            "a": "The website names the Hermes One team, and the repository belongs to the GitHub account fathah. No company country is stated on the pages read."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "**Hermes One suits people who want Hermes Agent without the command line and accept a fast-moving community app.** For a local-only setup, skip the account sign-in, use your own model server and limit the agent’s tools."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub repository and README](https://github.com/fathah/hermes-desktop)",
          "[Release 0.8.0](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)",
          "[Design notes, version 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)",
          "[Hermes One website](https://hermesone.org)",
          "[Privacy Policy](https://hermesone.org/privacy) / [Terms](https://hermesone.org/terms)",
          "[Hermes Agent provider documentation](https://hermesagent.com/docs/integrations/providers)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Hermes Agent Review](/power-local-llm/hermes-agent-review)",
          "[OpenWork Review](/power-local-llm/openwork-review)",
          "[OpenClaw Review](/power-local-llm/openclaw-review)",
          "[Local AI App Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Hermes One Review: Hermes Agent Without a Command Line",
      "description": "Hermes One, formerly Hermes Desktop, is worth a try: a free app that installs Hermes Agent, with presets for Ollama, LM Studio and llama.cpp.",
      "url": "https://www.promptquorum.com/power-local-llm/hermes-desktop-review",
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
        "audienceType": "Users who want a graphical interface for Hermes Agent"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Hermes One"
        },
        {
          "@type": "Thing",
          "name": "Hermes Desktop"
        },
        {
          "@type": "Thing",
          "name": "Hermes Agent"
        },
        {
          "@type": "Thing",
          "name": "Desktop AI agent app"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/hermes-desktop-review"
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
          "name": "Hermes One Review: Hermes Agent Without a Command Line",
          "item": "https://www.promptquorum.com/power-local-llm/hermes-desktop-review"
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
    "title": "Hermes One Review: Hermes Agent ohne Kommandozeile",
    "seoTitle": "Hermes One Review: Desktop-App für Hermes Agent ohne CLI",
    "intro": "[Hermes One](https://hermesone.org), früher Hermes Desktop, ist eine Desktop-App unter MIT-Lizenz, die Hermes Agent installiert, einrichtet und bedient. Es ist ein Community-Projekt des Hermes-One-Teams und nicht mit Nous Research verbunden, dem Entwickler des Agenten.",
    "metaDescription": "Hermes One, früher Hermes Desktop, lohnt sich: kostenlose App, die Hermes Agent installiert, mit Voreinstellungen für Ollama, LM Studio und llama.cpp.",
    "twitterDescription": "Hermes One, früher Hermes Desktop, lohnt sich: kostenlose App, die Hermes Agent installiert, mit Voreinstellungen für Ollama, LM Studio und llama.cpp.",
    "audience": "Menschen, die Hermes Agent ohne Kommandozeile nutzen wollen und wissen müssen, was auf ihrem Rechner bleibt.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Hermes One Test",
    "targetKeywords": [
      "Hermes One Test",
      "Hermes Desktop Test",
      "Hermes Agent Desktop-App",
      "Hermes Agent Oberfläche",
      "Hermes One lokales Modell",
      "Hermes Desktop Ollama",
      "KI-Agent App"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Hermes One bringt Hermes Agent in eine Desktop-App mit geführter Einrichtung: installieren, konfigurieren und chatten ganz ohne Kommandozeile.** Die App ist kostenlos, läuft unter macOS, Windows und Linux und hat Voreinstellungen für lokale Modellserver wie Ollama und LM Studio.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich Hermes One?",
        "answer": "Ja, wenn Sie Hermes Agent ohne Terminal nutzen wollen: Laut Projekt führt die App durch Installation, Anbieter-Einrichtung und Alltag an einem Ort. Lokale Voreinstellungen gibt es für LM Studio, Atomic Chat, Ollama, vLLM und llama.cpp; der Server muss bereits laufen.",
        "bullets": [
          "Version 0.8.0 erschien am 14. Dezember 2026.",
          "Installationspakete für macOS, Windows und Linux.",
          "Stammt nicht von Nous Research.",
          "Hermes Agent verlangt mindestens 64.000 Token Kontext."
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
        "label": "Was ist Hermes One?",
        "anchor": "what-is-hermes-desktop"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Hermes One einrichten",
        "anchor": "setup"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Vom Projekt genannte Funktionen",
        "anchor": "key-features"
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
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen",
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
            "text": "Hermes One ist eine Desktop-App, die Hermes Agent über Fenster und Schaltflächen installiert und bedient."
          },
          {
            "type": "plain-terms",
            "text": "Statt Befehle zu tippen, wählen Sie ein Modell und chatten, verwalten Gedächtnis und planen Aufgaben in einer App."
          }
        ],
        "items": [
          "Pflege: Version 0.8.0 ist auf den 14. Dezember 2026 datiert, daher gilt keine Warnung wegen Stillstands.",
          "Lizenz: MIT.",
          "Lokale Nutzung: über einen Modellserver, den Sie selbst betreiben.",
          "Vorsicht: Der Agent kann Terminal und Code ausführen, und die App hat Konto- und Wallet-Funktionen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Release-Seite und Website des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat Hermes One weder installiert noch ausgeführt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "content": "**Klären Sie, wer die App baut, was der Agent auf Ihrem Rechner darf und welche Funktionen nach außen gehen.**",
        "items": [
          "**Name:** Nous Research bietet zu [Hermes Agent](/de/power-local-llm/hermes-agent-review) einen eigenen Download namens Hermes Desktop an. Diese Seite behandelt die Community-App, die jetzt Hermes One heißt.",
          "**Zugriff des Agenten:** Zu den Werkzeugen gehören Terminal, Dateien, Codeausführung und Browser. Beginnen Sie mit einem Testordner ohne sensible Konten.",
          "**Konto und Wallets:** Die [Entwurfsnotizen im Repository](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) beschreiben eine optionale Anmeldung, die Profile mit Cloud-Agenten synchronisiert, sowie Ethereum-Wallets im Base-Netzwerk. Die gelesene Datenschutzseite erwähnt beides nicht.",
          "**Schlüssel:** Standardmäßig liegen API-Schlüssel im Klartext in `~/.hermes/.env`.",
          "**Installation:** Der Windows-Installer ist nicht code-signiert, das Fedora-`.rpm` nicht GPG-signiert. Laut README ist das Projekt in aktiver Entwicklung.",
          "**WSL:** Hängt die Einrichtung, schlägt das README vorübergehend sudo ohne Passwort vor. Das gibt weitreichende Rechte; entfernen Sie die Regel sofort danach."
        ]
      },
      "overview": {
        "id": "what-is-hermes-desktop",
        "title": "Was ist Hermes One?",
        "content": [
          "**Hermes One ist eine grafische Oberfläche für Hermes Agent, einen Agenten mit Gedächtnis, wiederverwendbaren Skills und geplanten Aufgaben.** Beim ersten Start wählen Sie eine lokale Installation in `~/.hermes` oder einen entfernten Hermes-API-Server.",
          "Die App führt selbst keine Modelle aus. Antworten kommen von einem Cloud-Anbieter oder einem lokalen Server, den Sie betreiben. Das Verhalten des Agenten stammt aus dem Ursprungsprojekt, siehe unseren Test zu [Hermes Agent](/de/power-local-llm/hermes-agent-review)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie ein Installationspaket von der [Download-Seite](https://hermesone.org/download) oder der [Release-Seite](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0).**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS",
            "So bekommen Sie es": "`.dmg` für Apple Silicon und Intel, ab macOS 11"
          },
          {
            "Option": "Windows",
            "So bekommen Sie es": "Setup- oder portable `.exe`, ab Windows 10, 64 Bit"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": "AppImage, `.deb` oder `.rpm`"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[hermesone.org](https://hermesone.org)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[github.com/fathah/hermes-desktop](https://github.com/fathah/hermes-desktop)"
          },
          {
            "Option": "Preis",
            "So bekommen Sie es": "Kostenlos; Modellanbieter rechnen separat ab"
          },
          {
            "Option": "Datenschutz",
            "So bekommen Sie es": "[hermesone.org/privacy](https://hermesone.org/privacy)"
          }
        ],
        "note": "Laut README ist `npm install` kein unterstützter Weg, die Desktop-App zu bekommen."
      },
      "setup": {
        "id": "setup",
        "title": "Hermes One einrichten",
        "content": [
          "**Der erste Start führt Schritt für Schritt.**"
        ],
        "numberedItems": [
          "Den Installer für Ihr System von der [Download-Seite](https://hermesone.org/download) laden.",
          "Die App öffnen und lokale Installation oder entfernten Hermes-API-Server wählen.",
          "Im lokalen Modus die App den offiziellen Hermes-Installer ausführen lassen, falls Hermes noch nicht in `~/.hermes` liegt.",
          "Einen Cloud-Anbieter wählen oder die OpenAI-kompatible Adresse Ihres lokalen Servers eingeben.",
          "Losschreiben und danach prüfen, welche Werkzeuge aktiviert sind."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Bei lokalen Modellen zählt vor allem das Kontextfenster: Die [Dokumentation von Hermes Agent](https://hermesagent.com/docs/integrations/providers) verlangt für Agentenbetrieb mit Werkzeugen mindestens 64.000 Token.**"
        ],
        "columns": [
          "Punkt",
          "Angabe des Projekts"
        ],
        "rows": [
          {
            "Punkt": "Systeme",
            "Angabe des Projekts": "macOS 11+, Windows 10+ 64 Bit, Linux"
          },
          {
            "Punkt": "Bei der Einrichtung",
            "Angabe des Projekts": "Git, uv, Python 3.11 oder neuer"
          },
          {
            "Punkt": "Lokaler Modellserver",
            "Angabe des Projekts": "Muss bereits laufen"
          },
          {
            "Punkt": "Kontextfenster",
            "Angabe des Projekts": "Mindestens 64.000 Token"
          },
          {
            "Punkt": "RAM und GPU",
            "Angabe des Projekts": "Für die App nicht angegeben"
          },
          {
            "Punkt": "Lokale Adresse",
            "Angabe des Projekts": "127.0.0.1, Port 8642"
          }
        ],
        "note": "Ollama startet auf kleineren Grafikkarten mit deutlich weniger Kontext; erhöhen Sie ihn vor dem Verbinden."
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Server",
          "Anbindung"
        ],
        "rows": [
          {
            "Server": "LM Studio, Atomic Chat",
            "Anbindung": "Voreinstellung"
          },
          {
            "Server": "Ollama",
            "Anbindung": "Voreinstellung"
          },
          {
            "Server": "vLLM, llama.cpp",
            "Anbindung": "Voreinstellung"
          },
          {
            "Server": "Andere OpenAI-kompatible Server",
            "Anbindung": "OpenAI-kompatible Basis-URL"
          }
        ],
        "note": "Starten Sie zuerst den Modellserver; die App führt selbst keine Modelle aus."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Geplanter Bericht:** in der App einen Cron-Job anlegen und das Ergebnis an einen Chatdienst senden lassen.",
          "**Vom Handy chatten:** ein Gateway wie Telegram oder Signal einrichten.",
          "**Aufgaben trennen:** pro Aufgabe ein Profil mit eigenem Speicher und eigenen Einstellungen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Vom Projekt genannte Funktionen",
        "content": [
          "**Die App bündelt die tägliche Arbeit mit dem Agenten in einem Fenster.**"
        ],
        "items": [
          "**Geführte Einrichtung.** Installiert Hermes Agent und richtet einen Anbieter ein.",
          "**Chat und Sitzungen.** Gestreamte Antworten, Slash-Befehle und Volltextsuche.",
          "**Gedächtnis, Persona und Skills.** Ansehen und bearbeiten, was der Agent behält.",
          "**Zeitpläne.** Cron-Aufgaben mit Zustellung an Chatdienste.",
          "**Messaging-Gateways.** 16 sind aufgeführt, darunter Telegram, Discord, Slack und Signal.",
          "**Sicherung und Protokolle.** Exportieren, wiederherstellen und Logs lesen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Die App per `npm install` holen.** Laut README ist das kein unterstützter Installationsweg.",
          "**Erwarten, dass die App ein Modell ausführt.** Sie braucht einen Anbieter oder einen laufenden lokalen Server.",
          "**Windows-Installer bleibt bei 100 % stehen.** Das ist ein [Nutzerbericht](https://github.com/fathah/hermes-desktop/issues/104).",
          "**Fehler 401 bei einem Anbieter.** Ein [Nutzerbericht](https://github.com/fathah/hermes-desktop/issues/302); prüfen Sie den API-Schlüssel des gewählten Anbieters."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Im lokalen Modus liegen Gespräche und Gedächtnis laut der [Datenschutzerklärung](https://hermesone.org/privacy) vom 28. Juni 2026 auf Ihrem Rechner.** Eingaben und Anhänge gehen an die Modell- und Messaging-Anbieter, die Sie verbinden. Die Website nutzt Google Analytics.",
          "Die [Entwurfsnotizen zu Version 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) nennen zwei Dinge, die die Erklärung nicht abdeckt. Nach Anmeldung bei einem Hermes-One-Konto lassen sich Persona, Gedächtnis und Modellwahl mit Cloud-Agenten synchronisieren. Eine Wallet-Funktion aus dem [Changelog 0.7.0](https://github.com/fathah/hermes-desktop/blob/main/changelogs/0.7.0.md) zeigt Token-Guthaben aus einem öffentlichen Netzwerk."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Nutzer von Hermes Agent**, die Fenster und Schaltflächen dem Terminal vorziehen.",
          "**Nutzer lokaler Modelle** mit einem Server, der genug Kontext bietet.",
          "**Entfernte Setups**, die sich mit einem Hermes-API-Server verbinden."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen",
        "items": [
          "**Keine offizielle App von Nous Research.**",
          "**Nicht für verwaltete Arbeitsrechner** ohne Freigabe: Sie installiert Software und führt Befehle aus.",
          "**Kein Modellläufer.** Sie brauchen einen Anbieter oder lokalen Server."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "Tool": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT",
            "Hauptunterschied": "Der Agent selbst mit eigener Kommandozeile"
          },
          {
            "Tool": "[OpenWork](/de/power-local-llm/openwork-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT + OpenWork EE",
            "Hauptunterschied": "Desktop-Agent für eigene Dateien auf OpenCode-Basis"
          },
          {
            "Tool": "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT",
            "Hauptunterschied": "Selbst gehosteter Assistent über Chat-Apps"
          }
        ],
        "note": "Plattformen und Lizenzen folgen dem jeweiligen Review auf dieser Website."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Hermes One dasselbe wie Hermes Agent?",
            "a": "Nein. Hermes Agent ist der Agent von Nous Research. Hermes One ist eine eigene Community-App, die ihn installiert und steuert."
          },
          {
            "q": "Brauche ich ein Konto?",
            "a": "Laut Website ist zum Laden und Starten kein Konto nötig. Die Anmeldung ist für die Cloud-Synchronisierung beschrieben."
          },
          {
            "q": "Funktioniert sie offline?",
            "a": "Mit lokalem Server und lokalem Modus kann der Chat auf dem Rechner bleiben. Webwerkzeuge, Messaging und Cloud-Anbieter brauchen eine Verbindung."
          },
          {
            "q": "Wer betreibt das Projekt?",
            "a": "Die Website nennt das Hermes-One-Team, das Repository gehört zum GitHub-Konto fathah. Ein Firmensitz wird auf den gelesenen Seiten nicht genannt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "**Hermes One passt zu allen, die Hermes Agent ohne Kommandozeile nutzen und eine sich schnell ändernde Community-App akzeptieren.** Für rein lokalen Betrieb: nicht anmelden, eigenen Modellserver nutzen und die Werkzeuge des Agenten begrenzen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-Repository und README](https://github.com/fathah/hermes-desktop)",
          "[Release 0.8.0](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)",
          "[Entwurfsnotizen, Version 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)",
          "[Website von Hermes One](https://hermesone.org)",
          "[Datenschutzerklärung](https://hermesone.org/privacy) / [Terms](https://hermesone.org/terms)",
          "[Anbieterdokumentation von Hermes Agent](https://hermesagent.com/docs/integrations/providers)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Hermes Agent im Test](/de/power-local-llm/hermes-agent-review)",
          "[OpenWork im Test](/de/power-local-llm/openwork-review)",
          "[OpenClaw im Test](/de/power-local-llm/openclaw-review)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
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
    "title": "Hermes One Review : Hermes Agent sans ligne de commande",
    "seoTitle": "Hermes One Review : Hermes Agent sur le bureau, sans CLI",
    "intro": "[Hermes One](https://hermesone.org), auparavant Hermes Desktop, est une application de bureau sous licence MIT qui installe, configure et pilote Hermes Agent. C’est un projet communautaire de l’équipe Hermes One, sans affiliation avec Nous Research, qui développe l’agent.",
    "metaDescription": "Hermes One, ex-Hermes Desktop, vaut le détour : une appli gratuite qui installe Hermes Agent, avec des préréglages Ollama, LM Studio et llama.cpp.",
    "twitterDescription": "Hermes One, ex-Hermes Desktop, vaut le détour : une appli gratuite qui installe Hermes Agent, avec des préréglages Ollama, LM Studio et llama.cpp.",
    "audience": "Les personnes qui veulent utiliser Hermes Agent sans ligne de commande et savoir ce qui reste sur leur ordinateur.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Hermes One",
    "targetKeywords": [
      "avis Hermes One",
      "Hermes Desktop avis",
      "application Hermes Agent",
      "interface Hermes Agent",
      "Hermes One modèle local",
      "Hermes Desktop Ollama",
      "agent IA application"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Hermes One place Hermes Agent dans une application de bureau avec installation guidée : installez, configurez et discutez sans ligne de commande.** Elle est gratuite, fonctionne sous macOS, Windows et Linux et propose des préréglages pour des serveurs de modèles locaux comme Ollama et LM Studio.",
    "quickAnswerTop": {
      "fr": {
        "question": "Hermes One vaut-il le coup ?",
        "answer": "Oui si vous voulez Hermes Agent sans terminal : selon le projet, l’application guide l’installation, le choix du fournisseur et l’usage quotidien au même endroit. Les préréglages locaux couvrent LM Studio, Atomic Chat, Ollama, vLLM et llama.cpp ; le serveur local doit déjà tourner.",
        "bullets": [
          "La version 0.8.0 a été publiée le 14 décembre 2026.",
          "Installateurs pour macOS, Windows et Linux.",
          "Ce n’est pas une application de Nous Research.",
          "Hermes Agent exige au moins 64 000 jetons de contexte."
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
        "label": "Qu’est-ce que Hermes One ?",
        "anchor": "what-is-hermes-desktop"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Hermes One",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Fonctions annoncées par le projet",
        "anchor": "key-features"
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
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites",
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
            "text": "Hermes One est une application de bureau qui installe et fait fonctionner Hermes Agent au moyen de fenêtres et de boutons."
          },
          {
            "type": "plain-terms",
            "text": "Au lieu de taper des commandes, vous choisissez un modèle puis discutez, gérez la mémoire et planifiez des tâches."
          }
        ],
        "items": [
          "Maintenance : la version 0.8.0 date du 14 décembre 2026, aucun avertissement d’abandon ne s’applique.",
          "Licence : MIT.",
          "Usage local : via un serveur de modèles que vous exécutez.",
          "Prudence : l’agent peut utiliser un terminal et exécuter du code, et l’app comporte compte et portefeuille."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le dépôt, la page de version et le site du projet, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni exécuté Hermes One."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "content": "**Sachez qui la développe, ce que l’agent peut faire sur votre machine et quelles fonctions sortent vers l’extérieur.**",
        "items": [
          "**Nom :** Nous Research propose avec [Hermes Agent](/fr/power-local-llm/hermes-agent-review) son propre téléchargement appelé Hermes Desktop. Cette page traite de l’app communautaire, désormais nommée Hermes One.",
          "**Accès de l’agent :** les outils comprennent terminal, fichiers, exécution de code et navigateur. Commencez avec un dossier de test et sans compte sensible.",
          "**Compte et portefeuilles :** les [notes de conception du dépôt](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) décrivent une connexion facultative qui synchronise les profils avec des agents cloud, et des portefeuilles Ethereum sur le réseau Base. La page de confidentialité lue ne mentionne ni l’un ni l’autre.",
          "**Clés :** par défaut, les clés d’API sont stockées en clair dans `~/.hermes/.env`.",
          "**Installateurs :** celui de Windows n’est pas signé et le `.rpm` Fedora n’a pas de signature GPG. Le README indique un développement actif.",
          "**WSL :** si l’installation se bloque, le README suggère un sudo temporaire sans mot de passe. Cela accorde des droits étendus ; retirez la règle aussitôt."
        ]
      },
      "overview": {
        "id": "what-is-hermes-desktop",
        "title": "Qu’est-ce que Hermes One ?",
        "content": [
          "**Hermes One est une interface graphique pour Hermes Agent, un agent qui garde une mémoire, écrit des compétences réutilisables et peut travailler selon un calendrier.** Au premier lancement, vous choisissez une installation locale dans `~/.hermes` ou un serveur d’API Hermes distant.",
          "L’app n’exécute elle-même aucun modèle. Les réponses viennent d’un fournisseur cloud ou d’un serveur local que vous gérez. Le comportement de l’agent vient du projet d’origine, traité dans notre avis sur [Hermes Agent](/fr/power-local-llm/hermes-agent-review)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargez un installateur sur la [page de téléchargement](https://hermesone.org/download) ou la [page de version](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l’obtenir": "`.dmg` Apple Silicon et Intel, macOS 11 ou plus"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "`.exe` installateur ou portable, Windows 10 ou plus, 64 bits"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "AppImage, `.deb` ou `.rpm`"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[hermesone.org](https://hermesone.org)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/fathah/hermes-desktop](https://github.com/fathah/hermes-desktop)"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit ; les fournisseurs de modèles facturent à part"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[hermesone.org/privacy](https://hermesone.org/privacy)"
          }
        ],
        "note": "Le README précise que `npm install` n’est pas une méthode prise en charge pour obtenir l’application."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Hermes One",
        "content": [
          "**Le premier lancement est guidé.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur de votre système sur la [page de téléchargement](https://hermesone.org/download).",
          "Ouvrez l’application et choisissez une installation locale ou un serveur Hermes API distant.",
          "En mode local, laissez l’application lancer l’installateur officiel de Hermes s’il n’est pas encore dans `~/.hermes`.",
          "Choisissez un fournisseur cloud ou saisissez l’adresse compatible OpenAI de votre serveur local.",
          "Commencez à discuter, puis vérifiez les outils activés."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Pour les modèles locaux, la fenêtre de contexte compte avant tout : la [documentation de Hermes Agent](https://hermesagent.com/docs/integrations/providers) exige au moins 64 000 jetons pour l’usage avec outils.**"
        ],
        "columns": [
          "Élément",
          "Ce que le projet indique"
        ],
        "rows": [
          {
            "Élément": "Systèmes",
            "Ce que le projet indique": "macOS 11+, Windows 10+ 64 bits, Linux"
          },
          {
            "Élément": "Installé à la configuration",
            "Ce que le projet indique": "Git, uv, Python 3.11 ou plus"
          },
          {
            "Élément": "Serveur local",
            "Ce que le projet indique": "Doit déjà tourner"
          },
          {
            "Élément": "Contexte",
            "Ce que le projet indique": "Au moins 64 000 jetons"
          },
          {
            "Élément": "RAM et GPU",
            "Ce que le projet indique": "Non précisés pour l’app"
          },
          {
            "Élément": "Adresse locale",
            "Ce que le projet indique": "127.0.0.1, port 8642"
          }
        ],
        "note": "Sur une carte graphique modeste, Ollama peut démarrer avec un contexte bien plus petit ; augmentez-le avant la connexion."
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "columns": [
          "Serveur",
          "Connexion"
        ],
        "rows": [
          {
            "Serveur": "LM Studio, Atomic Chat",
            "Connexion": "Préréglage intégré"
          },
          {
            "Serveur": "Ollama",
            "Connexion": "Préréglage intégré"
          },
          {
            "Serveur": "vLLM, llama.cpp",
            "Connexion": "Préréglage intégré"
          },
          {
            "Serveur": "Autres serveurs compatibles OpenAI",
            "Connexion": "URL de base compatible OpenAI"
          }
        ],
        "note": "Démarrez d’abord le serveur de modèles ; l’application n’exécute pas de modèle elle-même."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Rapport planifié :** créez une tâche cron dans l’application et recevez le résultat dans une messagerie.",
          "**Discuter depuis le téléphone :** configurez une passerelle comme Telegram ou Signal.",
          "**Séparer les tâches :** un profil par tâche, avec sa mémoire et ses réglages."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par le projet",
        "content": [
          "**L’application réunit le quotidien de l’agent dans une seule fenêtre.**"
        ],
        "items": [
          "**Configuration guidée.** Installe Hermes Agent et règle un fournisseur.",
          "**Discussion et sessions.** Réponses en continu, commandes slash et recherche plein texte.",
          "**Mémoire, persona et compétences.** Consulter et modifier ce que l’agent conserve.",
          "**Planification.** Tâches cron avec envoi vers des messageries.",
          "**Passerelles de messagerie.** 16 sont listées, dont Telegram, Discord, Slack et Signal.",
          "**Sauvegarde et journaux.** Exporter, restaurer et lire les logs."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Passer par `npm install`.** Le README indique que ce n’est pas une méthode d’installation prise en charge.",
          "**Attendre que l’application exécute un modèle.** Il faut un fournisseur ou un serveur local en marche.",
          "**Installateur Windows bloqué à 100 %.** C’est un [signalement d’utilisateur](https://github.com/fathah/hermes-desktop/issues/104).",
          "**Erreur 401 avec un fournisseur.** [Signalement d’utilisateur](https://github.com/fathah/hermes-desktop/issues/302) ; vérifiez la clé API du fournisseur choisi."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**En mode local, les conversations et la mémoire restent sur votre ordinateur, selon la [politique de confidentialité](https://hermesone.org/privacy) datée du 28 juin 2026.** Les requêtes et pièces jointes partent vers les fournisseurs de modèles et messageries que vous connectez. Le site web utilise Google Analytics.",
          "Les [notes de conception de la version 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) ajoutent deux éléments que la politique ne couvre pas. La connexion à un compte Hermes One permet de synchroniser persona, mémoire et choix du modèle avec des agents cloud. Une fonction de portefeuille, citée dans le [journal 0.7.0](https://github.com/fathah/hermes-desktop/blob/main/changelogs/0.7.0.md), affiche des soldes de jetons d’un réseau public."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Utilisateurs de Hermes Agent** qui préfèrent les fenêtres au terminal.",
          "**Adeptes des modèles locaux** disposant d’un serveur au contexte suffisant.",
          "**Configurations distantes** reliées à un serveur d’API Hermes."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites",
        "items": [
          "**Pas une application officielle de Nous Research.**",
          "**Pas pour un poste professionnel géré** sans accord : elle installe des logiciels et lance des commandes.",
          "**Pas un moteur de modèles.** Il faut un fournisseur ou un serveur local."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Outil": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT",
            "Différence clé": "L’agent lui-même, avec sa ligne de commande"
          },
          {
            "Outil": "[OpenWork](/fr/power-local-llm/openwork-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT + OpenWork EE",
            "Différence clé": "Agent de bureau pour vos fichiers, basé sur OpenCode"
          },
          {
            "Outil": "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT",
            "Différence clé": "Assistant auto-hébergé via des messageries"
          }
        ],
        "note": "Les plateformes et licences suivent la fiche de chaque projet sur ce site."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Hermes One et Hermes Agent sont-ils identiques ?",
            "a": "Non. Hermes Agent est l’agent de Nous Research. Hermes One est une app communautaire distincte qui l’installe et le pilote."
          },
          {
            "q": "Faut-il un compte ?",
            "a": "Le site indique qu’aucun compte n’est nécessaire pour télécharger et lancer l’app. La connexion est décrite pour la synchronisation cloud."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "La discussion peut rester sur la machine avec un serveur et le mode locaux. Les outils web, messageries et fournisseurs cloud exigent une connexion."
          },
          {
            "q": "Qui gère le projet ?",
            "a": "Le site nomme l’équipe Hermes One, et le dépôt appartient au compte GitHub fathah. Aucun pays de société n’est indiqué sur les pages lues."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "**Hermes One convient à ceux qui veulent Hermes Agent sans ligne de commande et acceptent une app communautaire qui évolue vite.** Pour rester en local, ne vous connectez pas, utilisez votre propre serveur de modèles et limitez les outils de l’agent."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt GitHub et README](https://github.com/fathah/hermes-desktop)",
          "[Version 0.8.0](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)",
          "[Notes de conception, version 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)",
          "[Site de Hermes One](https://hermesone.org)",
          "[Politique de confidentialité](https://hermesone.org/privacy) / [Terms](https://hermesone.org/terms)",
          "[Documentation fournisseurs de Hermes Agent](https://hermesagent.com/docs/integrations/providers)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
          "[Avis OpenWork](/fr/power-local-llm/openwork-review)",
          "[Avis OpenClaw](/fr/power-local-llm/openclaw-review)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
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
    "title": "Hermes One Review: Hermes Agent sin línea de comandos",
    "seoTitle": "Hermes One Review: Hermes Agent de escritorio, sin CLI",
    "intro": "[Hermes One](https://hermesone.org), antes llamada Hermes Desktop, es una aplicación de escritorio con licencia MIT que instala, configura y maneja Hermes Agent. Es un proyecto comunitario del equipo Hermes One, sin vínculo con Nous Research, desarrolladora del agente.",
    "metaDescription": "Hermes One, antes Hermes Desktop, merece la pena: app gratuita que instala Hermes Agent, con ajustes para Ollama, LM Studio y llama.cpp.",
    "twitterDescription": "Hermes One, antes Hermes Desktop, merece la pena: app gratuita que instala Hermes Agent, con ajustes para Ollama, LM Studio y llama.cpp.",
    "audience": "Quienes quieren usar Hermes Agent sin línea de comandos y necesitan saber qué se queda en su equipo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña Hermes One",
    "targetKeywords": [
      "reseña Hermes One",
      "Hermes Desktop reseña",
      "app Hermes Agent",
      "interfaz Hermes Agent",
      "Hermes One modelo local",
      "Hermes Desktop Ollama",
      "agente de IA app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Hermes One pone Hermes Agent en una app de escritorio con instalación guiada, para instalarlo, configurarlo y chatear sin línea de comandos.** Es gratuita, funciona en macOS, Windows y Linux y trae ajustes para servidores de modelos locales como Ollama y LM Studio.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Merece la pena Hermes One?",
        "answer": "Sí, si quieres Hermes Agent sin terminal: según el proyecto, la app guía la instalación, el proveedor y el uso diario en un mismo sitio. Hay ajustes locales para LM Studio, Atomic Chat, Ollama, vLLM y llama.cpp; el servidor local debe estar ya en marcha.",
        "bullets": [
          "La versión 0.8.0 se publicó el 14 de diciembre de 2026.",
          "Instaladores para macOS, Windows y Linux.",
          "No es de Nous Research.",
          "Hermes Agent pide al menos 64.000 tokens de contexto."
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
        "label": "¿Qué es Hermes One?",
        "anchor": "what-is-hermes-desktop"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Hermes One",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Funciones que declara el proyecto",
        "anchor": "key-features"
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
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites",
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
            "text": "Hermes One es una app de escritorio que instala y maneja Hermes Agent con ventanas y botones."
          },
          {
            "type": "plain-terms",
            "text": "En vez de escribir comandos, eliges un modelo y luego chateas, gestionas la memoria y programas tareas."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.8.0 es del 14 de diciembre de 2026, así que no hay aviso de proyecto parado.",
          "Licencia: MIT.",
          "Uso local: mediante un servidor de modelos que tú ejecutas.",
          "Precaución: el agente puede usar terminal y ejecutar código, y la app tiene cuenta y monedero."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en el repositorio, la página de versiones y el sitio del proyecto, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado Hermes One."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Conviene saber quién la hace, qué puede hacer el agente en tu equipo y qué funciones salen fuera.**",
        "items": [
          "**Nombre:** Nous Research ofrece con [Hermes Agent](/es/power-local-llm/hermes-agent-review) su propia descarga llamada Hermes Desktop. Esta página trata la app comunitaria, hoy llamada Hermes One.",
          "**Acceso del agente:** las herramientas incluyen terminal, archivos, ejecución de código y navegador. Empieza con una carpeta de prueba y sin cuentas sensibles.",
          "**Cuenta y monederos:** las [notas de diseño del repositorio](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) describen un inicio de sesión opcional que sincroniza perfiles con agentes en la nube, y monederos de Ethereum en la red Base. La página de privacidad leída no menciona ninguno.",
          "**Claves:** por defecto, las claves de API se guardan en texto plano en `~/.hermes/.env`.",
          "**Instaladores:** el de Windows no está firmado y el `.rpm` de Fedora no tiene firma GPG. El README dice que el proyecto está en desarrollo activo.",
          "**WSL:** si la instalación se atasca, el README sugiere sudo temporal sin contraseña. Eso concede permisos amplios; quita la regla enseguida."
        ]
      },
      "overview": {
        "id": "what-is-hermes-desktop",
        "title": "¿Qué es Hermes One?",
        "content": [
          "**Hermes One es una interfaz gráfica para Hermes Agent, un agente que guarda memoria, escribe habilidades reutilizables y puede trabajar con horarios.** En el primer arranque eliges instalación local en `~/.hermes` o un servidor de API Hermes remoto.",
          "La app no ejecuta modelos por sí misma. Las respuestas vienen de un proveedor en la nube o de un servidor local que tú gestionas. El comportamiento del agente procede del proyecto original, tratado en nuestra reseña de [Hermes Agent](/es/power-local-llm/hermes-agent-review)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga un instalador de la [página de descarga](https://hermesone.org/download) o de la [página de la versión](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0).**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "`.dmg` para Apple Silicon e Intel, macOS 11 o posterior"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "`.exe` instalador o portátil, Windows 10 o posterior, 64 bits"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "AppImage, `.deb` o `.rpm`"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[hermesone.org](https://hermesone.org)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/fathah/hermes-desktop](https://github.com/fathah/hermes-desktop)"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; los proveedores de modelos cobran aparte"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[hermesone.org/privacy](https://hermesone.org/privacy)"
          }
        ],
        "note": "El README indica que `npm install` no es una vía admitida para obtener la aplicación."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Hermes One",
        "content": [
          "**El primer arranque es guiado.**"
        ],
        "numberedItems": [
          "Descarga el instalador de tu sistema desde la [página de descarga](https://hermesone.org/download).",
          "Abre la app y elige una instalación local o un servidor Hermes API remoto.",
          "En modo local, deja que la app ejecute el instalador oficial de Hermes si aún no está en `~/.hermes`.",
          "Elige un proveedor en la nube o introduce la dirección compatible con OpenAI de tu servidor local.",
          "Empieza a chatear y revisa qué herramientas están activadas."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Con modelos locales lo decisivo es la ventana de contexto: la [documentación de Hermes Agent](https://hermesagent.com/docs/integrations/providers) exige al menos 64.000 tokens para usar herramientas.**"
        ],
        "columns": [
          "Elemento",
          "Lo que indica el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Sistemas",
            "Lo que indica el proyecto": "macOS 11+, Windows 10+ de 64 bits, Linux"
          },
          {
            "Elemento": "Se instala al configurar",
            "Lo que indica el proyecto": "Git, uv, Python 3.11 o posterior"
          },
          {
            "Elemento": "Servidor local",
            "Lo que indica el proyecto": "Debe estar ya en marcha"
          },
          {
            "Elemento": "Contexto",
            "Lo que indica el proyecto": "Al menos 64.000 tokens"
          },
          {
            "Elemento": "RAM y GPU",
            "Lo que indica el proyecto": "No se indican para la app"
          },
          {
            "Elemento": "Dirección local",
            "Lo que indica el proyecto": "127.0.0.1, puerto 8642"
          }
        ],
        "note": "En tarjetas gráficas modestas, Ollama puede arrancar con mucho menos contexto; súbelo antes de conectar."
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Servidor",
          "Cómo se conecta"
        ],
        "rows": [
          {
            "Servidor": "LM Studio, Atomic Chat",
            "Cómo se conecta": "Ajuste incluido"
          },
          {
            "Servidor": "Ollama",
            "Cómo se conecta": "Ajuste incluido"
          },
          {
            "Servidor": "vLLM, llama.cpp",
            "Cómo se conecta": "Ajuste incluido"
          },
          {
            "Servidor": "Otros servidores compatibles con OpenAI",
            "Cómo se conecta": "URL base compatible con OpenAI"
          }
        ],
        "note": "Arranca primero el servidor de modelos; la app no ejecuta modelos."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Informe programado:** crea una tarea cron en la app y recibe el resultado en un servicio de chat.",
          "**Chatear desde el móvil:** configura una pasarela como Telegram o Signal.",
          "**Separar tareas:** un perfil por tarea, con su propia memoria y ajustes."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que declara el proyecto",
        "content": [
          "**La app reúne el trabajo diario del agente en una sola ventana.**"
        ],
        "items": [
          "**Configuración guiada.** Instala Hermes Agent y configura un proveedor.",
          "**Chat y sesiones.** Respuestas en continuo, comandos con barra y búsqueda de texto.",
          "**Memoria, persona y habilidades.** Ver y editar lo que conserva el agente.",
          "**Programación.** Tareas cron con envío a servicios de mensajería.",
          "**Pasarelas de mensajería.** Se listan 16, entre ellas Telegram, Discord, Slack y Signal.",
          "**Copias y registros.** Exportar, restaurar y leer los logs."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Usar `npm install` para obtener la app.** El README dice que no es un método de instalación admitido.",
          "**Esperar que la app ejecute un modelo.** Necesita un proveedor o un servidor local en marcha.",
          "**El instalador de Windows se queda al 100 %.** Es un [informe de usuario](https://github.com/fathah/hermes-desktop/issues/104).",
          "**Error 401 con un proveedor.** [Informe de usuario](https://github.com/fathah/hermes-desktop/issues/302); revisa la clave API del proveedor elegido."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**En modo local, conversaciones y memoria se guardan en tu equipo, según la [política de privacidad](https://hermesone.org/privacy) fechada el 28 de junio de 2026.** Las peticiones y adjuntos van a los proveedores de modelos y mensajería que conectes. El sitio web usa Google Analytics.",
          "Las [notas de diseño de la versión 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) añaden dos cosas que la política no cubre. Al iniciar sesión en una cuenta Hermes One, persona, memoria y modelo elegido pueden sincronizarse con agentes en la nube. Una función de monedero, citada en el [registro de cambios 0.7.0](https://github.com/fathah/hermes-desktop/blob/main/changelogs/0.7.0.md), muestra saldos de tokens de una red pública."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Hermes Agent** que prefieren ventanas a la terminal.",
          "**Usuarios de modelos locales** con un servidor de contexto suficiente.",
          "**Montajes remotos** que conectan con un servidor de API Hermes."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites",
        "items": [
          "**No es una app oficial de Nous Research.**",
          "**No para equipos de trabajo gestionados** sin permiso: instala software y ejecuta comandos.",
          "**No ejecuta modelos.** Necesitas un proveedor o un servidor local."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "Herramienta": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia clave": "El propio agente, con su línea de comandos"
          },
          {
            "Herramienta": "[OpenWork](/es/power-local-llm/openwork-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT + OpenWork EE",
            "Diferencia clave": "Agente de escritorio para tus archivos, sobre OpenCode"
          },
          {
            "Herramienta": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia clave": "Asistente autoalojado desde apps de chat"
          }
        ],
        "note": "Las plataformas y licencias siguen el análisis de cada proyecto en este sitio."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Hermes One es lo mismo que Hermes Agent?",
            "a": "No. Hermes Agent es el agente de Nous Research. Hermes One es una app comunitaria aparte que lo instala y controla."
          },
          {
            "q": "¿Necesito una cuenta?",
            "a": "El sitio dice que no hace falta cuenta para descargar y ejecutar la app. El inicio de sesión se describe para la sincronización en la nube."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "Con servidor y modo locales, el chat puede quedarse en el equipo. Las herramientas web, la mensajería y los proveedores en la nube requieren conexión."
          },
          {
            "q": "¿Quién lleva el proyecto?",
            "a": "El sitio nombra al equipo Hermes One y el repositorio pertenece a la cuenta de GitHub fathah. Las páginas leídas no indican país de empresa."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "**Hermes One encaja con quien quiere Hermes Agent sin línea de comandos y acepta una app comunitaria que cambia deprisa.** Para quedarte en local, no inicies sesión, usa tu propio servidor de modelos y limita las herramientas del agente."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de GitHub y README](https://github.com/fathah/hermes-desktop)",
          "[Versión 0.8.0](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)",
          "[Notas de diseño, versión 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)",
          "[Sitio de Hermes One](https://hermesone.org)",
          "[Política de privacidad](https://hermesone.org/privacy) / [Terms](https://hermesone.org/terms)",
          "[Documentación de proveedores de Hermes Agent](https://hermesagent.com/docs/integrations/providers)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Hermes Agent](/es/power-local-llm/hermes-agent-review)",
          "[Reseña de OpenWork](/es/power-local-llm/openwork-review)",
          "[Reseña de OpenClaw](/es/power-local-llm/openclaw-review)",
          "[Directorio de apps de IA local](/es/directory)"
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
    "title": "Hermes One Review: Hermes Agent sem linha de comando",
    "seoTitle": "Hermes One Review: Hermes Agent no desktop, sem CLI",
    "intro": "O [Hermes One](https://hermesone.org), antes chamado Hermes Desktop, é um app de desktop sob licença MIT que instala, configura e opera o Hermes Agent. É um projeto comunitário da equipe Hermes One, sem ligação com a Nous Research, que desenvolve o agente.",
    "metaDescription": "Hermes One, antes Hermes Desktop, vale a pena: app grátis que instala o Hermes Agent, com predefinições para Ollama, LM Studio e llama.cpp.",
    "twitterDescription": "Hermes One, antes Hermes Desktop, vale a pena: app grátis que instala o Hermes Agent, com predefinições para Ollama, LM Studio e llama.cpp.",
    "audience": "Quem quer usar o Hermes Agent sem linha de comando e precisa saber o que fica no computador.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise Hermes One",
    "targetKeywords": [
      "análise Hermes One",
      "Hermes Desktop análise",
      "app Hermes Agent",
      "interface Hermes Agent",
      "Hermes One modelo local",
      "Hermes Desktop Ollama",
      "agente de IA app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Hermes One coloca o Hermes Agent em um app de desktop com instalação guiada, para instalar, configurar e conversar sem linha de comando.** É grátis, roda em macOS, Windows e Linux e traz predefinições para servidores de modelos locais como Ollama e LM Studio.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena usar o Hermes One?",
        "answer": "Sim, se você quer o Hermes Agent sem terminal: segundo o projeto, o app conduz instalação, provedor e uso diário em um só lugar. Há predefinições locais para LM Studio, Atomic Chat, Ollama, vLLM e llama.cpp; o servidor local precisa estar rodando.",
        "bullets": [
          "A versão 0.8.0 foi publicada em 14 de dezembro de 2026.",
          "Instaladores para macOS, Windows e Linux.",
          "Não é da Nous Research.",
          "O Hermes Agent pede pelo menos 64.000 tokens de contexto."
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
        "label": "O que é o Hermes One?",
        "anchor": "what-is-hermes-desktop"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Hermes One",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Recursos declarados pelo projeto",
        "anchor": "key-features"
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
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites",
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
            "text": "O Hermes One é um app de desktop que instala e opera o Hermes Agent por janelas e botões."
          },
          {
            "type": "plain-terms",
            "text": "Em vez de digitar comandos, você escolhe um modelo e conversa, gerencia a memória e agenda tarefas."
          }
        ],
        "items": [
          "Manutenção: a versão 0.8.0 é de 14 de dezembro de 2026, então não há aviso de projeto parado.",
          "Licença: MIT.",
          "Uso local: por um servidor de modelos que você mesmo roda.",
          "Atenção: o agente pode usar terminal e executar código, e o app tem conta e carteira."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no repositório, na página de versões e no site do projeto, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem executou o Hermes One."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Saiba quem faz o app, o que o agente pode fazer no seu computador e quais funções saem dele.**",
        "items": [
          "**Nome:** a Nous Research oferece, junto do [Hermes Agent](/pt/power-local-llm/hermes-agent-review), um download próprio chamado Hermes Desktop. Esta página trata do app comunitário, hoje chamado Hermes One.",
          "**Acesso do agente:** as ferramentas incluem terminal, arquivos, execução de código e navegador. Comece com uma pasta de teste e sem contas sensíveis.",
          "**Conta e carteiras:** as [notas de projeto do repositório](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) descrevem um login opcional que sincroniza perfis com agentes na nuvem e carteiras Ethereum na rede Base. A página de privacidade lida não cita nenhum dos dois.",
          "**Chaves:** por padrão, as chaves de API ficam em texto puro em `~/.hermes/.env`.",
          "**Instaladores:** o do Windows não tem assinatura de código e o `.rpm` do Fedora não tem assinatura GPG. O README diz que o projeto está em desenvolvimento ativo.",
          "**WSL:** se a instalação travar, o README sugere sudo temporário sem senha. Isso concede permissões amplas; remova a regra logo depois."
        ]
      },
      "overview": {
        "id": "what-is-hermes-desktop",
        "title": "O que é o Hermes One?",
        "content": [
          "**O Hermes One é uma interface gráfica para o Hermes Agent, um agente que guarda memória, cria habilidades reutilizáveis e pode trabalhar por agendamento.** Na primeira execução você escolhe instalação local em `~/.hermes` ou um servidor de API Hermes remoto.",
          "O app não roda modelos por conta própria. As respostas vêm de um provedor na nuvem ou de um servidor local mantido por você. O comportamento do agente vem do projeto original, tratado na nossa análise do [Hermes Agent](/pt/power-local-llm/hermes-agent-review)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe um instalador na [página de download](https://hermesone.org/download) ou na [página da versão](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": "`.dmg` para Apple Silicon e Intel, macOS 11 ou superior"
          },
          {
            "Opção": "Windows",
            "Como obter": "`.exe` instalador ou portátil, Windows 10 ou superior, 64 bits"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage, `.deb` ou `.rpm`"
          },
          {
            "Opção": "Site",
            "Como obter": "[hermesone.org](https://hermesone.org)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/fathah/hermes-desktop](https://github.com/fathah/hermes-desktop)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis; provedores de modelos cobram à parte"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[hermesone.org/privacy](https://hermesone.org/privacy)"
          }
        ],
        "note": "O README informa que `npm install` não é uma forma suportada de obter o app de desktop."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Hermes One",
        "content": [
          "**A primeira execução é guiada.**"
        ],
        "numberedItems": [
          "Baixe o instalador do seu sistema na [página de download](https://hermesone.org/download).",
          "Abra o app e escolha uma instalação local ou um servidor Hermes API remoto.",
          "No modo local, deixe o app rodar o instalador oficial do Hermes caso ele ainda não esteja em `~/.hermes`.",
          "Escolha um provedor na nuvem ou informe o endereço compatível com OpenAI do seu servidor local.",
          "Comece a conversar e confira quais ferramentas estão ativadas."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Com modelos locais, o principal é a janela de contexto: a [documentação do Hermes Agent](https://hermesagent.com/docs/integrations/providers) exige pelo menos 64.000 tokens para uso com ferramentas.**"
        ],
        "columns": [
          "Item",
          "O que o projeto informa"
        ],
        "rows": [
          {
            "Item": "Sistemas",
            "O que o projeto informa": "macOS 11+, Windows 10+ 64 bits, Linux"
          },
          {
            "Item": "Instalado na configuração",
            "O que o projeto informa": "Git, uv, Python 3.11 ou superior"
          },
          {
            "Item": "Servidor local",
            "O que o projeto informa": "Já precisa estar rodando"
          },
          {
            "Item": "Contexto",
            "O que o projeto informa": "Pelo menos 64.000 tokens"
          },
          {
            "Item": "RAM e GPU",
            "O que o projeto informa": "Não informados para o app"
          },
          {
            "Item": "Endereço local",
            "O que o projeto informa": "127.0.0.1, porta 8642"
          }
        ],
        "note": "Em placas de vídeo modestas, o Ollama pode iniciar com bem menos contexto; aumente antes de conectar."
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Servidor",
          "Como conecta"
        ],
        "rows": [
          {
            "Servidor": "LM Studio, Atomic Chat",
            "Como conecta": "Predefinição incluída"
          },
          {
            "Servidor": "Ollama",
            "Como conecta": "Predefinição incluída"
          },
          {
            "Servidor": "vLLM, llama.cpp",
            "Como conecta": "Predefinição incluída"
          },
          {
            "Servidor": "Outros servidores compatíveis com OpenAI",
            "Como conecta": "URL base compatível com OpenAI"
          }
        ],
        "note": "Inicie primeiro o servidor de modelos; o app não executa modelos."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Relatório agendado:** crie uma tarefa cron no app e receba o resultado em um serviço de mensagens.",
          "**Conversar pelo celular:** configure um gateway como Telegram ou Signal.",
          "**Separar tarefas:** um perfil por tarefa, com memória e ajustes próprios."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos declarados pelo projeto",
        "content": [
          "**O app reúne o trabalho diário do agente em uma só janela.**"
        ],
        "items": [
          "**Configuração guiada.** Instala o Hermes Agent e define um provedor.",
          "**Conversa e sessões.** Respostas em streaming, comandos com barra e busca textual.",
          "**Memória, persona e habilidades.** Ver e editar o que o agente guarda.",
          "**Agendamentos.** Tarefas cron com envio para mensageiros.",
          "**Gateways de mensagens.** São listados 16, entre eles Telegram, Discord, Slack e Signal.",
          "**Backup e logs.** Exportar, restaurar e ler os registros."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar `npm install` para obter o app.** O README diz que esse não é um método de instalação suportado.",
          "**Esperar que o app execute um modelo.** É preciso um provedor ou um servidor local rodando.",
          "**Instalador do Windows parado em 100%.** É um [relato de usuário](https://github.com/fathah/hermes-desktop/issues/104).",
          "**Erro 401 com um provedor.** [Relato de usuário](https://github.com/fathah/hermes-desktop/issues/302); confira a chave de API do provedor escolhido."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**No modo local, conversas e memória ficam no seu computador, segundo a [política de privacidade](https://hermesone.org/privacy) datada de 28 de junho de 2026.** Pedidos e anexos vão para os provedores de modelos e mensageiros que você conectar. O site usa Google Analytics.",
          "As [notas de projeto da versão 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) acrescentam duas coisas que a política não cobre. Ao entrar em uma conta Hermes One, persona, memória e escolha de modelo podem sincronizar com agentes na nuvem. Uma função de carteira, citada no [changelog 0.7.0](https://github.com/fathah/hermes-desktop/blob/main/changelogs/0.7.0.md), mostra saldos de tokens de uma rede pública."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Usuários do Hermes Agent** que preferem janelas ao terminal.",
          "**Usuários de modelos locais** com um servidor de contexto suficiente.",
          "**Ambientes remotos** que se conectam a um servidor de API Hermes."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites",
        "items": [
          "**Não é um app oficial da Nous Research.**",
          "**Não para computadores corporativos gerenciados** sem autorização: instala software e executa comandos.",
          "**Não roda modelos.** É preciso um provedor ou servidor local."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "Ferramenta": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT",
            "Diferença principal": "O próprio agente, com linha de comando"
          },
          {
            "Ferramenta": "[OpenWork](/pt/power-local-llm/openwork-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT + OpenWork EE",
            "Diferença principal": "Agente de desktop para seus arquivos, sobre OpenCode"
          },
          {
            "Ferramenta": "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT",
            "Diferença principal": "Assistente auto-hospedado via apps de chat"
          }
        ],
        "note": "Plataformas e licenças seguem a análise de cada projeto neste site."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Hermes One é o mesmo que Hermes Agent?",
            "a": "Não. O Hermes Agent é o agente da Nous Research. O Hermes One é um app comunitário separado que o instala e controla."
          },
          {
            "q": "Preciso de conta?",
            "a": "O site diz que não é preciso conta para baixar e rodar o app. O login é descrito para a sincronização na nuvem."
          },
          {
            "q": "Funciona offline?",
            "a": "Com servidor e modo locais, a conversa pode ficar no computador. Ferramentas web, mensageiros e provedores na nuvem exigem conexão."
          },
          {
            "q": "Quem mantém o projeto?",
            "a": "O site cita a equipe Hermes One, e o repositório pertence à conta fathah no GitHub. As páginas lidas não informam país de empresa."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "**O Hermes One serve para quem quer o Hermes Agent sem linha de comando e aceita um app comunitário que muda rápido.** Para ficar no local, não faça login, use seu próprio servidor de modelos e limite as ferramentas do agente."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório no GitHub e README](https://github.com/fathah/hermes-desktop)",
          "[Versão 0.8.0](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)",
          "[Notas de projeto, versão 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)",
          "[Site do Hermes One](https://hermesone.org)",
          "[Política de privacidade](https://hermesone.org/privacy) / [Terms](https://hermesone.org/terms)",
          "[Documentação de provedores do Hermes Agent](https://hermesagent.com/docs/integrations/providers)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
          "[Análise do OpenWork](/pt/power-local-llm/openwork-review)",
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review)",
          "[Diretório de apps de IA local](/pt/directory)"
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
    "title": "Hermes Oneレビュー：コマンド不要のHermes Agent",
    "seoTitle": "Hermes Oneレビュー：Hermes Agentを画面操作",
    "intro": "[Hermes One](https://hermesone.org)（旧称Hermes Desktop）は、Hermes Agentの導入、設定、対話を行うMITライセンスのデスクトップアプリです。Hermes Oneチームによるコミュニティ開発で、エージェントの開発元Nous Researchとは関係がありません。",
    "metaDescription": "Hermes One（旧Hermes Desktop）は試す価値あり。Hermes Agentを導入する無料アプリで、Ollama、LM Studio、llama.cppの設定例を備えます。",
    "twitterDescription": "Hermes One（旧Hermes Desktop）は試す価値あり。Hermes Agentを導入する無料アプリで、Ollama、LM Studio、llama.cppの設定例を備えます。",
    "audience": "コマンドラインなしでHermes Agentを使いたく、何が手元に残るかを知りたい人。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Hermes One レビュー",
    "targetKeywords": [
      "Hermes One レビュー",
      "Hermes Desktop 使い方",
      "Hermes Agent アプリ",
      "Hermes Agent GUI",
      "Hermes One ローカルモデル",
      "Hermes Desktop Ollama",
      "AIエージェント アプリ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Hermes Oneは案内付きの導入を備えたデスクトップアプリで、コマンドを打たずにHermes Agentをインストール、設定、利用できます。** 無料でmacOS、Windows、Linuxに対応し、OllamaやLM Studioなどローカルのモデルサーバー向け設定があります。",
    "quickAnswerTop": {
      "ja": {
        "question": "Hermes Oneは使う価値がありますか。",
        "answer": "ターミナルなしでHermes Agentを使いたい人にはあります。プロジェクトによると、導入、プロバイダー設定、日常の操作を1か所で進められます。ローカル設定はLM Studio、Atomic Chat、Ollama、vLLM、llama.cpp向けで、サーバーは先に起動しておきます。",
        "bullets": [
          "バージョン0.8.0は2026年12月14日に公開。",
          "macOS、Windows、Linux向けのインストーラーあり。",
          "Nous Researchの製品ではありません。",
          "Hermes Agentは64,000トークン以上のコンテキストを要求します。"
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
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Hermes Oneとは",
        "anchor": "what-is-hermes-desktop"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Hermes Oneの導入手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "プロジェクトが説明する機能",
        "anchor": "key-features"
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
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制限事項",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合・代替ツール",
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
            "text": "Hermes Oneは、Hermes Agentを画面とボタンで導入して操作するデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "コマンドを打つ代わりに、モデルを選んで会話し、記憶の管理や予定タスクの設定ができます。"
          }
        ],
        "items": [
          "保守状況：バージョン0.8.0は2026年12月14日付で、更新停滞の警告は該当しません。",
          "ライセンス：MIT。",
          "ローカル利用：自分で動かすモデルサーバー経由。",
          "注意：エージェントは端末操作やコード実行が可能で、アプリにはアカウントとウォレットの機能があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは2026年12月25日に読んだリポジトリ、リリースページ、公式サイトに基づきます。PromptQuorumはHermes Oneを導入も実行もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**誰が作っているか、エージェントがPCで何をできるか、どの機能が外部と通信するかを確認してください。**",
        "items": [
          "**名称：** Nous Researchは[Hermes Agent](/ja/power-local-llm/hermes-agent-review)向けにHermes Desktopという独自のダウンロードも提供しています。本ページは現在Hermes Oneと呼ばれる有志版が対象です。",
          "**エージェントの権限：** ツールには端末、ファイル、コード実行、ブラウザが含まれます。テスト用フォルダーから始め、重要なアカウントはつながないでください。",
          "**アカウントとウォレット：** [リポジトリの設計メモ](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)には、プロフィールをクラウド側エージェントと同期する任意のログインと、BaseネットワークのEthereumウォレットが記載されています。読んだプライバシーページはどちらにも触れていません。",
          "**キー：** 既定ではAPIキーは`~/.hermes/.env`に平文で保存されます。",
          "**インストーラー：** Windows版はコード署名がなく、Fedoraの`.rpm`はGPG署名がありません。READMEは開発途上と説明しています。",
          "**WSL：** 導入が止まる場合、READMEは一時的なパスワードなしsudoを案内しています。広い権限になるため、直後に設定を削除してください。"
        ]
      },
      "overview": {
        "id": "what-is-hermes-desktop",
        "title": "Hermes Oneとは",
        "content": [
          "**Hermes OneはHermes Agentの画面操作版です。エージェントは記憶を保持し、再利用できるスキルを作り、予定に沿って動けます。** 初回起動時に`~/.hermes`へのローカル導入か、リモートのHermes APIサーバー接続を選びます。",
          "アプリ自体はモデルを実行しません。回答はクラウド事業者か、自分で動かすローカルサーバーから得ます。エージェントの挙動は元プロジェクト由来で、当サイトの[Hermes Agent](/ja/power-local-llm/hermes-agent-review)レビューで扱っています。日本語版の[README](https://github.com/fathah/hermes-desktop/blob/main/README.ja-JP.md)もあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**[ダウンロードページ](https://hermesone.org/download)か[リリースページ](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)からインストーラーを入手します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "macOS",
            "入手方法": "Apple SiliconとIntel向け`.dmg`、macOS 11以降"
          },
          {
            "項目": "Windows",
            "入手方法": "セットアップ版またはポータブル版`.exe`、64ビットのWindows 10以降"
          },
          {
            "項目": "Linux",
            "入手方法": "AppImage、`.deb`、`.rpm`"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[hermesone.org](https://hermesone.org)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/fathah/hermes-desktop](https://github.com/fathah/hermes-desktop)"
          },
          {
            "項目": "価格",
            "入手方法": "無料。モデル事業者の料金は別"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[hermesone.org/privacy](https://hermesone.org/privacy)"
          }
        ],
        "note": "READMEによると、`npm install`はデスクトップアプリの正式な入手方法ではありません。"
      },
      "setup": {
        "id": "setup",
        "title": "Hermes Oneの導入手順",
        "content": [
          "**初回起動は案内に沿って進みます。**"
        ],
        "numberedItems": [
          "[ダウンロードページ](https://hermesone.org/download)からお使いのOS用インストーラーを入手します。",
          "アプリを開き、ローカル導入かリモートのHermes APIサーバーかを選びます。",
          "ローカルの場合、`~/.hermes`にHermesがなければアプリに公式インストーラーを実行させます。",
          "クラウドのプロバイダーを選ぶか、ローカルサーバーのOpenAI互換アドレスを入力します。",
          "チャットを始め、有効なツールセットを確認します。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**ローカルモデルで特に重要なのはコンテキスト長です。[Hermes Agentのドキュメント](https://hermesagent.com/docs/integrations/providers)は、ツールを使うには64,000トークン以上が必要としています。**"
        ],
        "columns": [
          "項目",
          "プロジェクトの記載"
        ],
        "rows": [
          {
            "項目": "OS",
            "プロジェクトの記載": "macOS 11以降、64ビットWindows 10以降、Linux"
          },
          {
            "項目": "導入時に入るもの",
            "プロジェクトの記載": "Git、uv、Python 3.11以降"
          },
          {
            "項目": "ローカルサーバー",
            "プロジェクトの記載": "事前に起動が必要"
          },
          {
            "項目": "コンテキスト",
            "プロジェクトの記載": "64,000トークン以上"
          },
          {
            "項目": "RAMとGPU",
            "プロジェクトの記載": "アプリとしての記載なし"
          },
          {
            "項目": "ローカルアドレス",
            "プロジェクトの記載": "127.0.0.1のポート8642"
          }
        ],
        "note": "性能が控えめなGPUではOllamaがかなり短いコンテキストで起動することがあるため、接続前に増やしてください。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "サーバー",
          "接続方法"
        ],
        "rows": [
          {
            "サーバー": "LM Studio, Atomic Chat",
            "接続方法": "組み込みの設定"
          },
          {
            "サーバー": "Ollama",
            "接続方法": "組み込みの設定"
          },
          {
            "サーバー": "vLLM, llama.cpp",
            "接続方法": "組み込みの設定"
          },
          {
            "サーバー": "その他のOpenAI互換サーバー",
            "接続方法": "OpenAI互換のベースURL"
          }
        ],
        "note": "先にモデルサーバーを起動してください。アプリ自体はモデルを実行しません。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**定期レポート：**アプリでcronジョブを作り、結果をチャットサービスに届けます。",
          "**スマートフォンから利用：**TelegramやSignalなどのゲートウェイを設定します。",
          "**作業を分ける：**作業ごとに記憶と設定を持つプロフィールを作ります。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "プロジェクトが説明する機能",
        "content": [
          "**エージェントの日常操作を1つの画面にまとめています。**"
        ],
        "items": [
          "**ガイド付き設定。** Hermes Agentの導入と事業者設定。",
          "**会話とセッション。** 逐次表示、スラッシュコマンド、全文検索。",
          "**記憶・人格・スキル。** エージェントが保持する内容の閲覧と編集。",
          "**スケジュール。** cronジョブとチャットサービスへの配信。",
          "**メッセージ連携。** Telegram、Discord、Slack、Signalなど16種を掲載。",
          "**バックアップとログ。** 書き出し、復元、ログ確認。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**`npm install`で入手しようとする。**READMEは対応する導入方法ではないとしています。",
          "**アプリがモデルを動かすと考える。**プロバイダーか起動中のローカルサーバーが必要です。",
          "**Windowsのインストーラーが100%で止まる。**[利用者の報告](https://github.com/fathah/hermes-desktop/issues/104)があります。",
          "**プロバイダーで401エラー。**[利用者の報告](https://github.com/fathah/hermes-desktop/issues/302)。選んだプロバイダーのAPIキーを確認してください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**2026年6月28日付の[プライバシーポリシー](https://hermesone.org/privacy)によると、ローカルモードでは会話と記憶は自分のPCに保存されます。** 入力や添付は、接続したモデル事業者やメッセージサービスに送られます。公式サイトはGoogle Analyticsを使っています。",
          "[バージョン0.8.0の設計メモ](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)には、ポリシーが扱わない点が二つあります。Hermes Oneアカウントにログインすると、人格、記憶、モデル選択をクラウド側エージェントと同期できます。[0.7.0の変更履歴](https://github.com/fathah/hermes-desktop/blob/main/changelogs/0.7.0.md)にあるウォレット機能は、公開ネットワークのトークン残高を表示します。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Hermes Agentの利用者**で、端末より画面操作を好む人。",
          "**ローカルモデル利用者**で、十分なコンテキストのサーバーがある人。",
          "**リモート構成**でHermes APIサーバーに接続する人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "制限事項",
        "items": [
          "**Nous Researchの公式アプリではありません。**",
          "**管理された業務PC**では許可なしに使わないでください。ソフト導入とコマンド実行を行います。",
          "**モデル実行ソフトではありません。** 事業者かローカルサーバーが必要です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合・代替ツール",
        "columns": [
          "ツール",
          "対応OS",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "対応OS": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "エージェント本体。コマンドラインを持つ"
          },
          {
            "ツール": "[OpenWork](/ja/power-local-llm/openwork-review)",
            "対応OS": "macOS, Windows, Linux",
            "ライセンス": "MIT + OpenWork EE",
            "主な違い": "OpenCodeベースの手元ファイル向けエージェント"
          },
          {
            "ツール": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "対応OS": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "チャットアプリから使う自己ホスト型"
          }
        ],
        "note": "対応環境とライセンスは当サイトの各レビューに基づきます。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Hermes OneとHermes Agentは同じですか？",
            "a": "違います。Hermes AgentはNous Researchのエージェントで、Hermes Oneはそれを導入して操作する別の有志製アプリです。"
          },
          {
            "q": "アカウントは必要ですか？",
            "a": "公式サイトは、ダウンロードと実行にアカウントは不要としています。ログインはクラウド同期向けに説明されています。"
          },
          {
            "q": "オフラインで使えますか？",
            "a": "ローカルサーバーとローカルモードなら会話はPC内に留められます。Webツール、メッセージ連携、クラウド事業者には接続が必要です。"
          },
          {
            "q": "運営者は誰ですか？",
            "a": "公式サイトはHermes Oneチームとし、リポジトリはGitHubアカウントfathahのものです。読んだページに会社の国の記載はありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "**Hermes Oneは、コマンドラインなしでHermes Agentを使いたく、変化の速い有志製アプリを許容できる人に向きます。** ローカルに留めるならログインせず、自分のモデルサーバーを使い、エージェントのツールを絞ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubリポジトリとREADME](https://github.com/fathah/hermes-desktop)",
          "[リリース0.8.0](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)",
          "[設計メモ（0.8.0）](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)",
          "[Hermes One公式サイト](https://hermesone.org)",
          "[プライバシーポリシー](https://hermesone.org/privacy) / [Terms](https://hermesone.org/terms)",
          "[Hermes Agentの事業者ドキュメント](https://hermesagent.com/docs/integrations/providers)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Hermes Agentレビュー](/ja/power-local-llm/hermes-agent-review)",
          "[OpenWorkレビュー](/ja/power-local-llm/openwork-review)",
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review)",
          "[ローカルAIアプリ一覧](/ja/directory)"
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
    "title": "Hermes One 评测：无需命令行使用 Hermes Agent",
    "seoTitle": "Hermes One 评测：Hermes Agent 桌面应用",
    "intro": "[Hermes One](https://hermesone.org)（原名 Hermes Desktop）是一款 MIT 许可的桌面应用，用于安装、配置 Hermes Agent 并与之对话。它由 Hermes One 团队以社区方式开发，与该智能体的开发方 Nous Research 没有隶属关系。",
    "metaDescription": "Hermes One（原 Hermes Desktop）值得一试：免费应用，可安装 Hermes Agent，并内置 Ollama、LM Studio、llama.cpp 预设。",
    "twitterDescription": "Hermes One（原 Hermes Desktop）值得一试：免费应用，可安装 Hermes Agent，并内置 Ollama、LM Studio、llama.cpp 预设。",
    "audience": "想不用命令行就使用 Hermes Agent，并需要了解哪些数据留在本机的人。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Hermes One 评测",
    "targetKeywords": [
      "Hermes One 评测",
      "Hermes Desktop 评测",
      "Hermes Agent 桌面版",
      "Hermes Agent 图形界面",
      "Hermes One 本地模型",
      "Hermes Desktop Ollama",
      "AI 智能体应用"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Hermes One 把 Hermes Agent 装进带引导安装的桌面应用，无需命令行即可安装、配置和对话。** 它免费，支持 macOS、Windows 和 Linux，并为 Ollama、LM Studio 等本地模型服务器提供预设。",
    "quickAnswerTop": {
      "zh": {
        "question": "Hermes One 值得用吗？",
        "answer": "如果想不碰终端使用 Hermes Agent，值得：项目称应用在一处引导安装、服务商设置和日常使用。本地预设涵盖 LM Studio、Atomic Chat、Ollama、vLLM 和 llama.cpp；本地服务器需先启动。",
        "bullets": [
          "0.8.0 版于2026年12月14日发布。",
          "提供 macOS、Windows 和 Linux 安装包。",
          "并非 Nous Research 的产品。",
          "Hermes Agent 要求至少 64,000 个令牌的上下文。"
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
        "label": "Hermes One 是什么？",
        "anchor": "what-is-hermes-desktop"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 Hermes One",
        "anchor": "setup"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "项目声明的功能",
        "anchor": "key-features"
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
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "限制",
        "anchor": "who-should-not-use"
      },
      {
        "label": "同类与替代工具",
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
            "text": "Hermes One 是用窗口和按钮安装并操作 Hermes Agent 的桌面应用。"
          },
          {
            "type": "plain-terms",
            "text": "不用输入命令，选好模型后即可对话、管理记忆和安排定时任务。"
          }
        ],
        "items": [
          "维护情况：0.8.0 版日期为2026年12月14日，不适用停更警告。",
          "许可证：MIT。",
          "本地使用：通过您自己运行的模型服务器。",
          "注意：智能体可操作终端、执行代码，应用还带有账户和钱包功能。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据项目仓库、发布页面和官网，读取日期为2026年12月25日。PromptQuorum 未安装或运行过 Hermes One。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "content": "**先弄清开发者是谁、智能体能在电脑上做什么，以及哪些功能会连接外部。**",
        "items": [
          "**名称：** Nous Research 为 [Hermes Agent](/zh/power-local-llm/hermes-agent-review) 提供自己的名为 Hermes Desktop 的下载。本页讨论的是现名 Hermes One 的社区应用。",
          "**智能体权限：** 工具包括终端、文件、代码执行和浏览器。请先用测试文件夹，不要接入敏感账户。",
          "**账户与钱包：** [仓库中的设计说明](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)描述了一个可选登录功能，可将配置与云端智能体同步，以及 Base 网络上的以太坊钱包。我们读到的隐私页面两者都未提及。",
          "**密钥：** 默认情况下，API 密钥以明文保存在 `~/.hermes/.env`。",
          "**安装包：** Windows 安装程序没有代码签名，Fedora 的 `.rpm` 没有 GPG 签名。README 称项目仍在积极开发中。",
          "**WSL：** 若安装卡住，README 建议临时启用免密码 sudo。这会授予很大权限，完成后应立即删除该规则。"
        ]
      },
      "overview": {
        "id": "what-is-hermes-desktop",
        "title": "Hermes One 是什么？",
        "content": [
          "**Hermes One 是 Hermes Agent 的图形前端。该智能体能保存记忆、编写可复用技能并按计划执行任务。** 首次启动时可选择安装到本地 `~/.hermes`，或连接远程 Hermes API 服务器。",
          "应用本身不运行模型。回答来自云服务商或您自行运行的本地服务器。智能体的行为来自上游项目，详见我们的 [Hermes Agent](/zh/power-local-llm/hermes-agent-review) 评测。项目还提供中文 README。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从[下载页面](https://hermesone.org/download)或[发布页面](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)获取安装包。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS",
            "获取方式": "适用于 Apple Silicon 和 Intel 的 `.dmg`，macOS 11 及以上"
          },
          {
            "项目": "Windows",
            "获取方式": "安装版或便携版 `.exe`，64 位 Windows 10 及以上"
          },
          {
            "项目": "Linux",
            "获取方式": "AppImage、`.deb` 或 `.rpm`"
          },
          {
            "项目": "官网",
            "获取方式": "[hermesone.org](https://hermesone.org)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/fathah/hermes-desktop](https://github.com/fathah/hermes-desktop)"
          },
          {
            "项目": "价格",
            "获取方式": "免费；模型服务商另行收费"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[hermesone.org/privacy](https://hermesone.org/privacy)"
          }
        ],
        "note": "README 说明，`npm install` 不是受支持的桌面应用获取方式。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Hermes One",
        "content": [
          "**首次启动是引导流程。**"
        ],
        "numberedItems": [
          "从[下载页面](https://hermesone.org/download)下载适合系统的安装包。",
          "打开应用，选择本地安装或远程 Hermes API 服务器。",
          "本地模式下，如果 `~/.hermes` 中还没有 Hermes，让应用运行官方安装脚本。",
          "选择云服务商，或填入本地服务器的 OpenAI 兼容地址。",
          "开始对话，然后检查启用了哪些工具集。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**使用本地模型时最关键的是上下文长度：[Hermes Agent 文档](https://hermesagent.com/docs/integrations/providers)要求带工具的智能体用途至少有 64,000 个令牌。**"
        ],
        "columns": [
          "项目",
          "项目方说明"
        ],
        "rows": [
          {
            "项目": "系统",
            "项目方说明": "macOS 11+、64 位 Windows 10+、Linux"
          },
          {
            "项目": "设置时安装",
            "项目方说明": "Git、uv、Python 3.11 及以上"
          },
          {
            "项目": "本地服务器",
            "项目方说明": "必须已在运行"
          },
          {
            "项目": "上下文",
            "项目方说明": "至少 64,000 个令牌"
          },
          {
            "项目": "内存和显卡",
            "项目方说明": "未针对应用说明"
          },
          {
            "项目": "本地地址",
            "项目方说明": "127.0.0.1 端口 8642"
          }
        ],
        "note": "在性能一般的显卡上，Ollama 启动时的上下文可能小得多，连接前请调大。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "服务器",
          "连接方式"
        ],
        "rows": [
          {
            "服务器": "LM Studio, Atomic Chat",
            "连接方式": "内置预设"
          },
          {
            "服务器": "Ollama",
            "连接方式": "内置预设"
          },
          {
            "服务器": "vLLM, llama.cpp",
            "连接方式": "内置预设"
          },
          {
            "服务器": "其他 OpenAI 兼容服务器",
            "连接方式": "OpenAI 兼容基础 URL"
          }
        ],
        "note": "请先启动模型服务器；应用本身不运行模型。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**定时报告：**在应用里建立 cron 任务，把结果发送到聊天服务。",
          "**用手机对话：**配置 Telegram 或 Signal 等网关。",
          "**任务分开：**每项任务一个档案，各有记忆和设置。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "项目声明的功能",
        "content": [
          "**应用把智能体的日常操作集中在一个窗口。**"
        ],
        "items": [
          "**引导设置。** 安装 Hermes Agent 并配置服务商。",
          "**对话与会话。** 流式回复、斜杠命令和全文搜索。",
          "**记忆、人设和技能。** 查看并编辑智能体保存的内容。",
          "**定时任务。** cron 任务并推送到聊天服务。",
          "**消息网关。** 列出 16 种，包括 Telegram、Discord、Slack 和 Signal。",
          "**备份与日志。** 导出、恢复和查看日志。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**用 `npm install` 获取应用。**README 称这不是受支持的安装方式。",
          "**以为应用会运行模型。**需要服务商或已启动的本地服务器。",
          "**Windows 安装程序停在 100%。**这是[用户报告](https://github.com/fathah/hermes-desktop/issues/104)。",
          "**服务商返回 401 错误。**[用户报告](https://github.com/fathah/hermes-desktop/issues/302)；请检查所选服务商的 API 密钥。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**根据2026年6月28日版[隐私政策](https://hermesone.org/privacy)，本地模式下对话和记忆保存在您的电脑上。** 提示词和附件会发送给您连接的模型与消息服务商。官网使用 Google Analytics。",
          "[0.8.0 版设计说明](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)另有两点是政策未涵盖的。登录 Hermes One 账户后，人设、记忆和模型选择可与云端智能体同步。[0.7.0 更新日志](https://github.com/fathah/hermes-desktop/blob/main/changelogs/0.7.0.md)中的钱包功能会显示公共网络上的代币余额。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**Hermes Agent 用户**中偏好图形界面的人。",
          "**本地模型用户**，且服务器能提供足够上下文。",
          "**远程部署**中需要连接 Hermes API 服务器的场景。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限制",
        "items": [
          "**不是 Nous Research 的官方应用。**",
          "**不适合未经许可的受管工作电脑**：它会安装软件并执行命令。",
          "**不是模型运行器。** 需要服务商或本地服务器。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代工具",
        "columns": [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "智能体本体，自带命令行"
          },
          {
            "工具": "[OpenWork](/zh/power-local-llm/openwork-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT + OpenWork EE",
            "主要区别": "基于 OpenCode、处理自有文件的桌面智能体"
          },
          {
            "工具": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "通过聊天应用访问的自托管助手"
          }
        ],
        "note": "平台与许可证依据本站对各项目的评测。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Hermes One 和 Hermes Agent 是一回事吗？",
            "a": "不是。Hermes Agent 是 Nous Research 的智能体，Hermes One 是安装并控制它的独立社区应用。"
          },
          {
            "q": "需要账户吗？",
            "a": "官网称下载和运行应用无需账户。登录功能是为云同步而描述的。"
          },
          {
            "q": "能离线使用吗？",
            "a": "使用本地服务器和本地模式时，对话可留在本机。网页工具、消息网关和云服务商需要联网。"
          },
          {
            "q": "项目由谁维护？",
            "a": "官网署名 Hermes One 团队，仓库属于 GitHub 账户 fathah。所读页面未说明公司所在国家。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "**Hermes One 适合想不用命令行使用 Hermes Agent、并能接受社区应用快速变化的人。** 若要只在本地使用，请不要登录账户，使用自己的模型服务器，并限制智能体的工具。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub 仓库与 README](https://github.com/fathah/hermes-desktop)",
          "[0.8.0 版发布页](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)",
          "[0.8.0 版设计说明](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)",
          "[Hermes One 官网](https://hermesone.org)",
          "[隐私政策](https://hermesone.org/privacy) / [Terms](https://hermesone.org/terms)",
          "[Hermes Agent 服务商文档](https://hermesagent.com/docs/integrations/providers)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Hermes Agent 评测](/zh/power-local-llm/hermes-agent-review)",
          "[OpenWork 评测](/zh/power-local-llm/openwork-review)",
          "[OpenClaw 评测](/zh/power-local-llm/openclaw-review)",
          "[本地 AI 应用目录](/zh/directory)"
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
    "title": "مراجعة Hermes One: ‏Hermes Agent دون سطر أوامر",
    "seoTitle": "مراجعة Hermes One: تطبيق سطح مكتب لـ Hermes Agent",
    "intro": "[Hermes One](https://hermesone.org)، المعروف سابقًا باسم Hermes Desktop، تطبيق سطح مكتب برخصة MIT يثبّت Hermes Agent ويضبطه ويحاوره. وهو مشروع مجتمعي لفريق Hermes One ولا يرتبط بشركة Nous Research المطوِّرة للوكيل.",
    "metaDescription": "Hermes One (سابقاً Hermes Desktop) يستحق التجربة: تطبيق مجاني يثبّت Hermes Agent مع إعدادات جاهزة لـ Ollama وLM Studio وllama.cpp.",
    "twitterDescription": "Hermes One (سابقاً Hermes Desktop) يستحق التجربة: تطبيق مجاني يثبّت Hermes Agent مع إعدادات جاهزة لـ Ollama وLM Studio وllama.cpp.",
    "audience": "من يريد استخدام Hermes Agent دون سطر أوامر ويحتاج إلى معرفة ما يبقى على جهازه.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Hermes One",
    "targetKeywords": [
      "مراجعة Hermes One",
      "Hermes Desktop",
      "تطبيق Hermes Agent",
      "واجهة Hermes Agent",
      "Hermes One نموذج محلي",
      "Hermes Desktop Ollama",
      "وكيل ذكاء اصطناعي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يضع Hermes One وكيل Hermes Agent في تطبيق سطح مكتب بإعداد موجَّه، فتثبّته وتضبطه وتحادثه دون سطر أوامر.** التطبيق مجاني ويعمل على macOS وWindows وLinux، وفيه إعدادات جاهزة لخوادم النماذج المحلية مثل Ollama وLM Studio.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق Hermes One الاستخدام؟",
        "answer": "نعم إن أردت Hermes Agent دون طرفية: يقول المشروع إن التطبيق يقودك في التثبيت وإعداد المزوّد والاستخدام اليومي في مكان واحد. الإعدادات المحلية تشمل LM Studio وAtomic Chat وOllama وvLLM وllama.cpp، ويجب أن يكون الخادم المحلي قيد التشغيل.",
        "bullets": [
          "نُشر الإصدار 0.8.0 في 14 ديسمبر 2026.",
          "حزم تثبيت لـ macOS وWindows وLinux.",
          "ليس من إنتاج Nous Research.",
          "يشترط Hermes Agent سياقًا لا يقل عن 64,000 رمز."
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
        "label": "ما هو Hermes One؟",
        "anchor": "what-is-hermes-desktop"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Hermes One",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "الميزات التي يعلنها المشروع",
        "anchor": "key-features"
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
        "label": "لمن يصلح",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود",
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
            "text": "Hermes One تطبيق سطح مكتب يثبّت Hermes Agent ويشغّله عبر النوافذ والأزرار."
          },
          {
            "type": "plain-terms",
            "text": "بدل كتابة الأوامر تختار نموذجًا ثم تحاور وتدير الذاكرة وتجدول المهام داخل التطبيق."
          }
        ],
        "items": [
          "الصيانة: الإصدار 0.8.0 مؤرخ في 14 ديسمبر 2026، فلا ينطبق تحذير التوقف.",
          "الرخصة: MIT.",
          "الاستخدام المحلي: عبر خادم نماذج تشغّله أنت.",
          "تنبيه: يستطيع الوكيل استخدام الطرفية وتنفيذ الشيفرة، وللتطبيق ميزات حساب ومحفظة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى مستودع المشروع وصفحة الإصدارات والموقع، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Hermes One ولم تشغّله."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "content": "**اعرف من يطوّره، وما يستطيع الوكيل فعله على جهازك، وأي الميزات تتصل بالخارج.**",
        "items": [
          "**الاسم:** تقدّم Nous Research مع [Hermes Agent](/ar/power-local-llm/hermes-agent-review) تنزيلًا خاصًا بها باسم Hermes Desktop. تتناول هذه الصفحة التطبيق المجتمعي الذي صار اسمه Hermes One.",
          "**صلاحيات الوكيل:** تشمل الأدوات الطرفية والملفات وتنفيذ الشيفرة والمتصفح. ابدأ بمجلد تجريبي ودون حسابات حساسة.",
          "**الحساب والمحافظ:** تصف [ملاحظات التصميم في المستودع](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) تسجيل دخول اختياريًا يزامن الملفات الشخصية مع وكلاء سحابيين، ومحافظ Ethereum على شبكة Base. ولا تذكر صفحة الخصوصية التي قرأناها أيًا منهما.",
          "**المفاتيح:** تُحفظ مفاتيح API افتراضيًا نصًا صريحًا في `~/.hermes/.env`.",
          "**حزم التثبيت:** مثبّت Windows غير موقّع برمجيًا، وحزمة `.rpm` لـ Fedora بلا توقيع GPG. ويصف README المشروع بأنه قيد التطوير النشط.",
          "**WSL:** إذا توقف الإعداد يقترح README صلاحية sudo مؤقتة دون كلمة مرور. هذا يمنح صلاحيات واسعة، فاحذف القاعدة فورًا بعده."
        ]
      },
      "overview": {
        "id": "what-is-hermes-desktop",
        "title": "ما هو Hermes One؟",
        "content": [
          "**Hermes One واجهة رسومية لوكيل Hermes Agent الذي يحتفظ بالذاكرة ويكتب مهارات قابلة لإعادة الاستخدام ويعمل وفق جدول.** عند التشغيل الأول تختار تثبيتًا محليًا في `~/.hermes` أو خادم Hermes API بعيدًا.",
          "التطبيق نفسه لا يشغّل النماذج. تأتي الإجابات من مزوّد سحابي أو من خادم محلي تديره. أما سلوك الوكيل فمن المشروع الأصلي، وتجده في مراجعتنا لـ [Hermes Agent](/ar/power-local-llm/hermes-agent-review)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**نزّل حزمة التثبيت من [صفحة التنزيل](https://hermesone.org/download) أو [صفحة الإصدار](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0).**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "كيفية الحصول عليه": "ملف `.dmg` لمعالجات Apple Silicon وIntel، macOS 11 أو أحدث"
          },
          {
            "الخيار": "Windows",
            "كيفية الحصول عليه": "ملف `.exe` للتثبيت أو محمول، Windows 10 أو أحدث 64 بت"
          },
          {
            "الخيار": "Linux",
            "كيفية الحصول عليه": "AppImage أو `.deb` أو `.rpm`"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[hermesone.org](https://hermesone.org)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[github.com/fathah/hermes-desktop](https://github.com/fathah/hermes-desktop)"
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "مجاني؛ مزوّدو النماذج يحاسبون على حدة"
          },
          {
            "الخيار": "الخصوصية",
            "كيفية الحصول عليه": "[hermesone.org/privacy](https://hermesone.org/privacy)"
          }
        ],
        "note": "يذكر README أن `npm install` ليس طريقة مدعومة للحصول على تطبيق سطح المكتب."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Hermes One",
        "content": [
          "**التشغيل الأول خطوات موجَّهة.**"
        ],
        "numberedItems": [
          "نزّل مثبّت نظامك من [صفحة التنزيل](https://hermesone.org/download).",
          "افتح التطبيق واختر تثبيتاً محلياً أو خادم Hermes API بعيداً.",
          "في الوضع المحلي دع التطبيق يشغّل مثبّت Hermes الرسمي إن لم يكن موجوداً في `~/.hermes`.",
          "اختر مزوّداً سحابياً أو أدخل عنوان خادمك المحلي المتوافق مع OpenAI.",
          "ابدأ المحادثة ثم راجع مجموعات الأدوات المفعّلة."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**أهم ما في النماذج المحلية نافذة السياق: تشترط [وثائق Hermes Agent](https://hermesagent.com/docs/integrations/providers) 64,000 رمز على الأقل للعمل كوكيل مع الأدوات.**"
        ],
        "columns": [
          "العنصر",
          "ما يذكره المشروع"
        ],
        "rows": [
          {
            "العنصر": "الأنظمة",
            "ما يذكره المشروع": "macOS 11+ وWindows 10+ 64 بت وLinux"
          },
          {
            "العنصر": "يُثبَّت عند الإعداد",
            "ما يذكره المشروع": "Git وuv وPython 3.11 أو أحدث"
          },
          {
            "العنصر": "الخادم المحلي",
            "ما يذكره المشروع": "يجب أن يكون قيد التشغيل"
          },
          {
            "العنصر": "السياق",
            "ما يذكره المشروع": "64,000 رمز على الأقل"
          },
          {
            "العنصر": "الذاكرة والمعالج الرسومي",
            "ما يذكره المشروع": "غير محددين للتطبيق"
          },
          {
            "العنصر": "العنوان المحلي",
            "ما يذكره المشروع": "127.0.0.1 المنفذ 8642"
          }
        ],
        "note": "قد يبدأ Ollama بسياق أصغر كثيرًا على البطاقات المتواضعة، فارفعه قبل الاتصال."
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "الخادم",
          "طريقة الاتصال"
        ],
        "rows": [
          {
            "الخادم": "LM Studio, Atomic Chat",
            "طريقة الاتصال": "إعداد مدمج"
          },
          {
            "الخادم": "Ollama",
            "طريقة الاتصال": "إعداد مدمج"
          },
          {
            "الخادم": "vLLM, llama.cpp",
            "طريقة الاتصال": "إعداد مدمج"
          },
          {
            "الخادم": "خوادم أخرى متوافقة مع OpenAI",
            "طريقة الاتصال": "عنوان أساسي متوافق مع OpenAI"
          }
        ],
        "note": "شغّل خادم النماذج أولاً؛ التطبيق لا يشغّل النماذج بنفسه."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**تقرير مجدول:** أنشئ مهمة cron في التطبيق لتصلك النتيجة في خدمة محادثة.",
          "**المحادثة من الهاتف:** اضبط بوابة مثل Telegram أو Signal.",
          "**فصل المهام:** ملف لكل مهمة بذاكرته وإعداداته."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي يعلنها المشروع",
        "content": [
          "**يجمع التطبيق العمل اليومي مع الوكيل في نافذة واحدة.**"
        ],
        "items": [
          "**إعداد موجَّه.** يثبّت Hermes Agent ويضبط المزوّد.",
          "**المحادثة والجلسات.** ردود متدفقة وأوامر مائلة وبحث نصي كامل.",
          "**الذاكرة والشخصية والمهارات.** عرض ما يحتفظ به الوكيل وتعديله.",
          "**الجدولة.** مهام cron مع الإرسال إلى خدمات المراسلة.",
          "**بوابات المراسلة.** تُذكر 16 بوابة منها Telegram وDiscord وSlack وSignal.",
          "**النسخ الاحتياطي والسجلات.** تصدير واستعادة وقراءة السجلات."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام `npm install` للحصول على التطبيق.** يذكر README أنها ليست طريقة تثبيت مدعومة.",
          "**توقع أن يشغّل التطبيق نموذجاً.** يلزم مزوّد أو خادم محلي قيد التشغيل.",
          "**توقف مثبّت Windows عند 100%.** هذا [بلاغ من مستخدم](https://github.com/fathah/hermes-desktop/issues/104).",
          "**خطأ 401 مع أحد المزوّدين.** [بلاغ من مستخدم](https://github.com/fathah/hermes-desktop/issues/302)؛ تحقق من مفتاح API للمزوّد المختار."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**في الوضع المحلي تُحفظ المحادثات والذاكرة على جهازك بحسب [سياسة الخصوصية](https://hermesone.org/privacy) المؤرخة في 28 يونيو 2026.** وتذهب الطلبات والمرفقات إلى مزوّدي النماذج والمراسلة الذين تربطهم. ويستخدم الموقع Google Analytics.",
          "تضيف [ملاحظات تصميم الإصدار 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md) أمرين لا تغطيهما السياسة. فعند تسجيل الدخول إلى حساب Hermes One يمكن مزامنة الشخصية والذاكرة واختيار النموذج مع وكلاء سحابيين. وتعرض ميزة المحفظة، الواردة في [سجل تغييرات 0.7.0](https://github.com/fathah/hermes-desktop/blob/main/changelogs/0.7.0.md)، أرصدة رموز من شبكة عامة."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يصلح",
        "items": [
          "**مستخدمو Hermes Agent** الذين يفضلون النوافذ على الطرفية.",
          "**مستخدمو النماذج المحلية** الذين لديهم خادم بسياق كافٍ.",
          "**الإعدادات البعيدة** التي تتصل بخادم Hermes API."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "الحدود",
        "items": [
          "**ليس تطبيقًا رسميًا من Nous Research.**",
          "**لا يصلح لأجهزة العمل المُدارة** دون إذن، فهو يثبّت برمجيات وينفّذ أوامر.",
          "**ليس مشغّل نماذج.** تحتاج إلى مزوّد أو خادم محلي."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الرخصة",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "المنصات": "macOS, Windows, Linux",
            "الرخصة": "MIT",
            "الفرق الأساسي": "الوكيل نفسه بواجهة سطر أوامر"
          },
          {
            "الأداة": "[OpenWork](/ar/power-local-llm/openwork-review)",
            "المنصات": "macOS, Windows, Linux",
            "الرخصة": "MIT + OpenWork EE",
            "الفرق الأساسي": "وكيل سطح مكتب لملفاتك مبني على OpenCode"
          },
          {
            "الأداة": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "المنصات": "macOS, Windows, Linux",
            "الرخصة": "MIT",
            "الفرق الأساسي": "مساعد ذاتي الاستضافة عبر تطبيقات المحادثة"
          }
        ],
        "note": "المنصات والتراخيص بحسب مراجعة كل مشروع في هذا الموقع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Hermes One هو Hermes Agent نفسه؟",
            "a": "لا. Hermes Agent هو وكيل Nous Research، أما Hermes One فتطبيق مجتمعي منفصل يثبّته ويتحكم فيه."
          },
          {
            "q": "هل أحتاج إلى حساب؟",
            "a": "يقول الموقع إن التنزيل والتشغيل لا يتطلبان حسابًا. وتسجيل الدخول موصوف للمزامنة السحابية."
          },
          {
            "q": "هل يعمل دون اتصال؟",
            "a": "مع خادم محلي ووضع محلي يمكن أن تبقى المحادثة على الجهاز. أدوات الويب والمراسلة والمزوّدون السحابيون تحتاج إلى اتصال."
          },
          {
            "q": "من يدير المشروع؟",
            "a": "يذكر الموقع فريق Hermes One، والمستودع يتبع حساب fathah على GitHub. ولا تذكر الصفحات المقروءة بلد الشركة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "**يناسب Hermes One من يريد Hermes Agent دون سطر أوامر ويقبل تطبيقًا مجتمعيًا سريع التغير.** للبقاء محليًا لا تسجّل الدخول، واستخدم خادم نماذجك، وقيّد أدوات الوكيل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع GitHub وملف README](https://github.com/fathah/hermes-desktop)",
          "[الإصدار 0.8.0](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)",
          "[ملاحظات التصميم، الإصدار 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)",
          "[موقع Hermes One](https://hermesone.org)",
          "[سياسة الخصوصية](https://hermesone.org/privacy) / [Terms](https://hermesone.org/terms)",
          "[وثائق مزوّدي Hermes Agent](https://hermesagent.com/docs/integrations/providers)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
          "[مراجعة OpenWork](/ar/power-local-llm/openwork-review)",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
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
    "title": "Hermes One 리뷰: 명령어 없이 Hermes Agent",
    "seoTitle": "Hermes One 리뷰: Hermes Agent 데스크톱 앱",
    "intro": "[Hermes One](https://hermesone.org)(이전 이름 Hermes Desktop)은 Hermes Agent를 설치하고 설정하고 대화하는 MIT 라이선스 데스크톱 앱입니다. Hermes One 팀이 만드는 커뮤니티 프로젝트이며, 에이전트 개발사인 Nous Research와는 관계가 없습니다.",
    "metaDescription": "Hermes One(옛 Hermes Desktop)은 써 볼 만합니다. Hermes Agent를 설치하는 무료 앱이며 Ollama, LM Studio, llama.cpp 프리셋이 있습니다.",
    "twitterDescription": "Hermes One(옛 Hermes Desktop)은 써 볼 만합니다. Hermes Agent를 설치하는 무료 앱이며 Ollama, LM Studio, llama.cpp 프리셋이 있습니다.",
    "audience": "명령줄 없이 Hermes Agent를 쓰고 싶고 무엇이 내 컴퓨터에 남는지 알아야 하는 사람.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Hermes One 리뷰",
    "targetKeywords": [
      "Hermes One 리뷰",
      "Hermes Desktop 리뷰",
      "Hermes Agent 데스크톱 앱",
      "Hermes Agent GUI",
      "Hermes One 로컬 모델",
      "Hermes Desktop Ollama",
      "AI 에이전트 앱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Hermes One은 안내식 설치를 갖춘 데스크톱 앱으로, 명령줄 없이 Hermes Agent를 설치하고 설정하고 대화할 수 있게 합니다.** 무료이며 macOS, Windows, Linux에서 실행되고 Ollama, LM Studio 같은 로컬 모델 서버 프리셋이 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Hermes One은 쓸 만합니까?",
        "answer": "터미널 없이 Hermes Agent를 쓰고 싶다면 그렇습니다. 프로젝트에 따르면 설치, 제공업체 설정, 일상 사용을 한곳에서 안내합니다. 로컬 프리셋은 LM Studio, Atomic Chat, Ollama, vLLM, llama.cpp이며 로컬 서버가 먼저 실행 중이어야 합니다.",
        "bullets": [
          "0.8.0 버전은 2026년 12월 14일에 공개되었습니다.",
          "macOS, Windows, Linux 설치 파일을 제공합니다.",
          "Nous Research의 제품이 아닙니다.",
          "Hermes Agent는 최소 64,000 토큰의 컨텍스트를 요구합니다."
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
        "label": "Hermes One란?",
        "anchor": "what-is-hermes-desktop"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "Hermes One 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "프로젝트가 밝힌 기능",
        "anchor": "key-features"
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
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "제한 사항",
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
            "text": "Hermes One은 창과 버튼으로 Hermes Agent를 설치하고 운영하는 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "명령어를 입력하는 대신 모델을 고른 뒤 대화하고, 메모리를 관리하고, 작업을 예약합니다."
          }
        ],
        "items": [
          "유지보수: 0.8.0 버전은 2026년 12월 14일자이므로 업데이트 중단 경고 대상이 아닙니다.",
          "라이선스: MIT.",
          "로컬 사용: 직접 실행하는 모델 서버를 통해 가능합니다.",
          "주의: 에이전트는 터미널과 코드를 실행할 수 있고, 앱에는 계정과 지갑 기능이 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 저장소, 릴리스 페이지, 공식 사이트를 바탕으로 합니다. PromptQuorum은 Hermes One을 설치하거나 실행하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**누가 만드는지, 에이전트가 컴퓨터에서 무엇을 할 수 있는지, 어떤 기능이 외부와 연결되는지 확인하십시오.**",
        "items": [
          "**이름:** Nous Research는 [Hermes Agent](/ko/power-local-llm/hermes-agent-review)용으로 Hermes Desktop이라는 자체 다운로드도 제공합니다. 이 페이지는 현재 Hermes One으로 불리는 커뮤니티 앱을 다룹니다.",
          "**에이전트 권한:** 도구에는 터미널, 파일, 코드 실행, 브라우저가 포함됩니다. 테스트 폴더로 시작하고 민감한 계정은 연결하지 마십시오.",
          "**계정과 지갑:** [저장소의 설계 노트](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)에는 프로필을 클라우드 에이전트와 동기화하는 선택형 로그인과 Base 네트워크의 이더리움 지갑이 설명되어 있습니다. 읽은 개인정보 페이지에는 둘 다 언급이 없습니다.",
          "**키:** 기본적으로 API 키는 `~/.hermes/.env`에 평문으로 저장됩니다.",
          "**설치 파일:** Windows 설치 파일은 코드 서명이 없고 Fedora `.rpm`은 GPG 서명이 없습니다. README는 활발히 개발 중이라고 밝힙니다.",
          "**WSL:** 설치가 멈추면 README는 임시로 암호 없는 sudo를 안내합니다. 넓은 권한이므로 작업 직후 규칙을 삭제하십시오."
        ]
      },
      "overview": {
        "id": "what-is-hermes-desktop",
        "title": "Hermes One란?",
        "content": [
          "**Hermes One은 Hermes Agent의 그래픽 화면입니다. 이 에이전트는 기억을 유지하고, 재사용 스킬을 만들고, 일정에 따라 작업할 수 있습니다.** 첫 실행 때 `~/.hermes` 로컬 설치 또는 원격 Hermes API 서버 중 하나를 선택합니다.",
          "앱 자체는 모델을 실행하지 않습니다. 답변은 클라우드 제공업체나 직접 운영하는 로컬 서버에서 옵니다. 에이전트의 동작은 원 프로젝트에서 오며 [Hermes Agent](/ko/power-local-llm/hermes-agent-review) 리뷰에서 다룹니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**[다운로드 페이지](https://hermesone.org/download) 또는 [릴리스 페이지](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)에서 설치 파일을 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS",
            "받는 방법": "Apple Silicon·Intel용 `.dmg`, macOS 11 이상"
          },
          {
            "항목": "Windows",
            "받는 방법": "설치형 또는 포터블 `.exe`, 64비트 Windows 10 이상"
          },
          {
            "항목": "Linux",
            "받는 방법": "AppImage, `.deb`, `.rpm`"
          },
          {
            "항목": "공식 사이트",
            "받는 방법": "[hermesone.org](https://hermesone.org)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/fathah/hermes-desktop](https://github.com/fathah/hermes-desktop)"
          },
          {
            "항목": "가격",
            "받는 방법": "무료. 모델 제공업체 요금은 별도"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[hermesone.org/privacy](https://hermesone.org/privacy)"
          }
        ],
        "note": "README에 따르면 `npm install`은 지원되는 데스크톱 앱 설치 방법이 아닙니다."
      },
      "setup": {
        "id": "setup",
        "title": "Hermes One 설정 방법",
        "content": [
          "**첫 실행은 안내를 따라 진행합니다.**"
        ],
        "numberedItems": [
          "[다운로드 페이지](https://hermesone.org/download)에서 운영체제에 맞는 설치 파일을 받습니다.",
          "앱을 열고 로컬 설치 또는 원격 Hermes API 서버를 선택합니다.",
          "로컬 모드에서 `~/.hermes`에 Hermes가 없으면 앱이 공식 설치 스크립트를 실행하게 둡니다.",
          "클라우드 제공업체를 고르거나 로컬 서버의 OpenAI 호환 주소를 입력합니다.",
          "대화를 시작하고 활성화된 도구 모음을 확인합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**로컬 모델에서는 컨텍스트 길이가 가장 중요합니다. [Hermes Agent 문서](https://hermesagent.com/docs/integrations/providers)는 도구를 쓰는 에이전트 용도에 최소 64,000 토큰을 요구합니다.**"
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "운영체제",
            "프로젝트의 설명": "macOS 11+, 64비트 Windows 10+, Linux"
          },
          {
            "항목": "설정 시 설치",
            "프로젝트의 설명": "Git, uv, Python 3.11 이상"
          },
          {
            "항목": "로컬 서버",
            "프로젝트의 설명": "미리 실행 중이어야 함"
          },
          {
            "항목": "컨텍스트",
            "프로젝트의 설명": "최소 64,000 토큰"
          },
          {
            "항목": "RAM과 GPU",
            "프로젝트의 설명": "앱 기준 명시 없음"
          },
          {
            "항목": "로컬 주소",
            "프로젝트의 설명": "127.0.0.1 포트 8642"
          }
        ],
        "note": "성능이 낮은 그래픽 카드에서는 Ollama가 훨씬 작은 컨텍스트로 시작할 수 있으니 연결 전에 늘리십시오."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "서버",
          "연결 방식"
        ],
        "rows": [
          {
            "서버": "LM Studio, Atomic Chat",
            "연결 방식": "내장 프리셋"
          },
          {
            "서버": "Ollama",
            "연결 방식": "내장 프리셋"
          },
          {
            "서버": "vLLM, llama.cpp",
            "연결 방식": "내장 프리셋"
          },
          {
            "서버": "기타 OpenAI 호환 서버",
            "연결 방식": "OpenAI 호환 기본 URL"
          }
        ],
        "note": "모델 서버를 먼저 실행하세요. 앱 자체는 모델을 실행하지 않습니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**예약 보고:** 앱에서 cron 작업을 만들고 결과를 채팅 서비스로 받습니다.",
          "**휴대폰에서 대화:** Telegram이나 Signal 같은 게이트웨이를 설정합니다.",
          "**작업 분리:** 작업마다 메모리와 설정이 다른 프로필을 만듭니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "프로젝트가 밝힌 기능",
        "content": [
          "**에이전트의 일상 작업을 한 창에 모았습니다.**"
        ],
        "items": [
          "**안내형 설정.** Hermes Agent 설치와 제공업체 설정.",
          "**대화와 세션.** 스트리밍 응답, 슬래시 명령, 전문 검색.",
          "**메모리·페르소나·스킬.** 에이전트가 보관하는 내용을 보고 편집.",
          "**예약 작업.** cron 작업과 메신저 전달.",
          "**메시징 게이트웨이.** Telegram, Discord, Slack, Signal 등 16종을 안내.",
          "**백업과 로그.** 내보내기, 복원, 로그 확인."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**`npm install`로 앱 받기.** README는 지원되는 설치 방법이 아니라고 합니다.",
          "**앱이 모델을 실행한다고 생각하기.** 제공업체나 실행 중인 로컬 서버가 필요합니다.",
          "**Windows 설치가 100%에서 멈춤.** [사용자 보고](https://github.com/fathah/hermes-desktop/issues/104)가 있습니다.",
          "**제공업체에서 401 오류.** [사용자 보고](https://github.com/fathah/hermes-desktop/issues/302)입니다. 선택한 제공업체의 API 키를 확인하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**2026년 6월 28일자 [개인정보 처리방침](https://hermesone.org/privacy)에 따르면 로컬 모드에서 대화와 메모리는 내 컴퓨터에 저장됩니다.** 입력과 첨부 파일은 연결한 모델·메시징 제공업체로 전송됩니다. 웹사이트는 Google Analytics를 사용합니다.",
          "[0.8.0 설계 노트](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)에는 처리방침이 다루지 않는 두 가지가 있습니다. Hermes One 계정에 로그인하면 페르소나, 메모리, 모델 선택을 클라우드 에이전트와 동기화할 수 있습니다. [0.7.0 변경 기록](https://github.com/fathah/hermes-desktop/blob/main/changelogs/0.7.0.md)의 지갑 기능은 공개 네트워크의 토큰 잔액을 보여 줍니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**Hermes Agent 사용자** 중 터미널보다 화면 조작을 선호하는 사람.",
          "**로컬 모델 사용자**로 충분한 컨텍스트의 서버가 있는 사람.",
          "**원격 구성**으로 Hermes API 서버에 접속하는 경우."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "제한 사항",
        "items": [
          "**Nous Research의 공식 앱이 아닙니다.**",
          "**관리되는 업무용 PC**에는 승인 없이 부적합합니다. 소프트웨어를 설치하고 명령을 실행합니다.",
          "**모델 실행기가 아닙니다.** 제공업체나 로컬 서버가 필요합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "에이전트 본체, 자체 명령줄 제공"
          },
          {
            "도구": "[OpenWork](/ko/power-local-llm/openwork-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT + OpenWork EE",
            "주요 차이": "OpenCode 기반의 내 파일용 데스크톱 에이전트"
          },
          {
            "도구": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "채팅 앱으로 쓰는 자체 호스팅 도우미"
          }
        ],
        "note": "플랫폼과 라이선스는 이 사이트의 각 프로젝트 리뷰를 따릅니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Hermes One과 Hermes Agent는 같은 것입니까?",
            "a": "아닙니다. Hermes Agent는 Nous Research의 에이전트이고, Hermes One은 이를 설치하고 조작하는 별도의 커뮤니티 앱입니다."
          },
          {
            "q": "계정이 필요합니까?",
            "a": "공식 사이트는 다운로드와 실행에 계정이 필요 없다고 밝힙니다. 로그인은 클라우드 동기화용으로 설명됩니다."
          },
          {
            "q": "오프라인에서 쓸 수 있습니까?",
            "a": "로컬 서버와 로컬 모드를 쓰면 대화를 내 컴퓨터에 둘 수 있습니다. 웹 도구, 메시징, 클라우드 제공업체는 연결이 필요합니다."
          },
          {
            "q": "누가 운영합니까?",
            "a": "공식 사이트는 Hermes One 팀이라 밝히고, 저장소는 GitHub 계정 fathah의 것입니다. 읽은 페이지에는 회사 소재 국가가 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "**Hermes One은 명령줄 없이 Hermes Agent를 쓰고 싶고 빠르게 바뀌는 커뮤니티 앱을 받아들일 수 있는 사람에게 맞습니다.** 로컬에만 두려면 로그인하지 말고, 자체 모델 서버를 쓰고, 에이전트의 도구를 제한하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub 저장소와 README](https://github.com/fathah/hermes-desktop)",
          "[릴리스 0.8.0](https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0)",
          "[설계 노트 0.8.0](https://github.com/fathah/hermes-desktop/tree/v0.8.0/lat.md)",
          "[Hermes One 공식 사이트](https://hermesone.org)",
          "[개인정보 처리방침](https://hermesone.org/privacy) / [Terms](https://hermesone.org/terms)",
          "[Hermes Agent 제공업체 문서](https://hermesagent.com/docs/integrations/providers)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review)",
          "[OpenWork 리뷰](/ko/power-local-llm/openwork-review)",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
