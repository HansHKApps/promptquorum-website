// OpenBot Review. Slug: openbot-review
// Sources (all read 2026-12-25, no hands-on testing): openbot.run (home, pricing, privacy, download pages, robots), github.com/openbot-hub/openbot
// (README, PRIVACY.md, LICENSE, docs/architecture/providers.md, releases). The GitHub homepage field status.openbot.run returned a 404; openbot.run is used.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://openbot.run",
    "nugget": {
      "angle": "a team of agents from different providers",
      "fact": "Agents from different providers work in shared channels with one task owner, delegate and send each other messages, per the README.",
      "sourceUrl": "https://github.com/openbot-hub/openbot#readme",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "OpenBot Review: A Team of AI Agents on Your Computer",
    "seoTitle": "OpenBot Review: A Team of AI Agents on Your Computer",
    "intro": "[OpenBot](https://openbot.run) is a source-available desktop app from Synthetify Labs that runs a team of AI agents, such as Codex, Claude Code and Gemini, on your own computer. The latest release we read is version 0.98.1 of 1 January 2027. This review is based on the website, repository and privacy texts.",
    "metaDescription": "OpenBot runs Codex, Claude Code, Gemini and other agents as one team on your computer. Setup, local models, permissions, licence and alternatives.",
    "twitterDescription": "Codex, Claude Code and Gemini as one team on your computer. Setup, local models, licence.",
    "audience": "People who want several coding agents in one desktop app and need to know the permissions and licence.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openbot review",
    "targetKeywords": [
      "openbot review",
      "openbot ai agents",
      "openbot download",
      "openbot license",
      "openbot ollama",
      "openbot permissions",
      "openbot alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenBot puts Codex, Claude Code, Gemini and other agents into one team on your own computer: they work in shared channels, delegate tasks and send each other messages, according to the project.** Personal and noncommercial use is free, and local Ollama or LM Studio servers can be used too.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Codex, Claude Code and Gemini work together in OpenBot?",
        "answer": "Yes. According to the [README](https://github.com/openbot-hub/openbot#readme), agents from different providers share channels with one task owner and can message each other. It is local-first, not offline-only: cloud agents connect to their providers, and local Ollama and LM Studio servers are detected.",
        "bullets": [
          "Personal and noncommercial use is free.",
          "Installers exist for macOS, Windows and Linux.",
          "Agents reuse sign-ins of the provider tools you choose."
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
        "label": "Before You Install OpenBot",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OpenBot?",
        "anchor": "what-is-openbot"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Setup Steps",
        "anchor": "setup"
      },
      {
        "label": "Hardware and System Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "OpenBot is a desktop workspace where several AI agents work in chats and shared channels using the coding tools you connect."
          },
          {
            "type": "plain-terms",
            "text": "You install one app, connect the agent tools or model servers you already use, and give each agent its own chat and folder."
          }
        ],
        "items": [
          "Latest release: version 0.98.1 of 1 January 2027.",
          "Source-available under PolyForm Noncommercial 1.0.0: free for personal and noncommercial use, with a paid licence for work use.",
          "Local models work through custom OpenAI-compatible endpoints, Ollama or LM Studio.",
          "The publisher is Synthetify Labs sp. z o.o., a company registered in Poland."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on published material. OpenBot is not hands-on tested by PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenBot",
        "content": "**Check the permissions and the licence first.**",
        "items": [
          "**Full access by default:** the [README](https://github.com/openbot-hub/openbot#readme) says agents can change files, run commands and use the network without asking. Choose **Workspace only** or **Ask first** under Permissions; options depend on provider and system.",
          "**Commercial use:** the [licence](https://github.com/openbot-hub/openbot/blob/main/LICENSE) allows noncommercial purposes; commercial use needs a paid licence from the app’s billing settings.",
          "**Analytics:** the [privacy policy](https://openbot.run/privacy) says product analytics is collected; outside the EEA, UK and Switzerland it is linked to a signed-in account by default and can be turned off.",
          "**Several accounts:** the [developer docs](https://github.com/openbot-hub/openbot/blob/main/docs/architecture/providers.md) describe an account pool that moves agents between accounts of a provider. Check that provider’s terms before using it."
        ]
      },
      "overview": {
        "id": "what-is-openbot",
        "title": "What Is OpenBot?",
        "content": [
          "**Each agent keeps its own session, conversation and local folder.** Agents can message each other, work in shared channels, use a built-in browser and, optionally, control the computer.",
          "Besides Codex, Claude Code and Gemini, the README names Grok, OpenCode, Cursor, Cline, Copilot and others, plus custom agents that speak the Agent Client Protocol."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the installer for your system from GitHub Releases or the website.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[openbot.run](https://openbot.run)"
          },
          {
            "Option": "macOS",
            "How to get it": "DMG for macOS 13+ (Apple Silicon or Intel), [releases](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Option": "Windows",
            "How to get it": "x64 installer for Windows 10+, [releases](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Option": "Linux",
            "How to get it": "AppImage, x64 or arm64, [releases](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Option": "iPhone / Android",
            "How to get it": "[App Store](https://apps.apple.com/us/app/openbot-run/id6807024266) · [Google Play](https://play.google.com/store/apps/details?id=run.openbot.mobile); companion that needs OpenBot on a computer"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/openbot-hub/openbot)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[openbot.run/privacy](https://openbot.run/privacy)"
          }
        ],
        "note": "The README says Windows releases are now signed by Synthetify Labs, older ones are not, and SmartScreen can still warn. A server install and a Docker image are also documented."
      },
      "setup": {
        "id": "setup",
        "title": "Setup Steps",
        "content": [
          "**Install the app, connect an agent, then create your team.**"
        ],
        "numberedItems": [
          "Download the installer for your system from [GitHub Releases](https://github.com/openbot-hub/openbot/releases).",
          "Open OpenBot and select `Download` for a provider, or use a coding agent CLI you already have.",
          "Sign in to that provider, or add a local model server.",
          "Open **Permissions** in each agent’s settings and select **Workspace only** or **Ask first** if you do not want Full access.",
          "Create more agents and a shared channel."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware and System Requirements",
        "content": [
          "**The README names operating systems rather than memory or graphics minimums.**"
        ],
        "items": [
          "macOS 13 or newer, Apple Silicon or Intel.",
          "Windows 10 or newer on x64.",
          "Linux x64 or arm64 as an AppImage; remote desktop needs an X11 session.",
          "A local model needs whatever your model server needs."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Ollama and LM Studio servers on your computer are detected, and other OpenAI-compatible endpoints can be added.**"
        ],
        "items": [
          "Custom OpenAI-compatible endpoints are supported, per the [README](https://github.com/openbot-hub/openbot#readme).",
          "Custom agents that speak the Agent Client Protocol can be added.",
          "Cloud agents such as Codex or Claude Code still talk to their own providers."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**This is what the project says OpenBot does.**"
        ],
        "items": [
          "**Own models.** Custom OpenAI-compatible endpoints, with detection of local Ollama and LM Studio servers.",
          "**Proactive follow-ups.** On by default; agents may ask or draft before a deadline and can use your plan or credits.",
          "**Teamwork.** Shared channels with one task owner, delegation and agent-to-agent messages.",
          "**Phone access.** Mobile apps connect to the computer that runs your agents."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": [
          "**The README shows these ways of working.**"
        ],
        "items": [
          "Plan a product launch with several agents in one shared channel, as in the project’s demo.",
          "Open Glide with `Control+Space` on Mac or `Ctrl+Space` on Windows and Linux and ask for help with the app in front of you.",
          "Invite an agent to a Google Meet with `/meet` and the link; tell participants about transcription first.",
          "Follow your agents from the iPhone or Android app while the computer does the work."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the project, workspaces, conversations and attachments stay on the host computer.** The encrypted copy kept by the signed-in mobile app is the stated exception.",
          "Prompts and files an agent reads can go to that agent’s cloud provider. An optional OpenBot account stores sign-in and server data."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Run agents with limited permissions on any machine holding sensitive files, and keep backups. Not legal advice."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**Most problems are covered in the README and the troubleshooting guide.**"
        ],
        "items": [
          "**Leaving every agent on Full access:** narrow it under Permissions for sensitive folders.",
          "**Expecting scheduled routines to run during sleep:** they need the computer awake and OpenBot open ([troubleshooting](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md)).",
          "**AppImage exits on Ubuntu 23.10+ or Debian 13:** install the AppArmor profile instead of using `--no-sandbox` ([README](https://github.com/openbot-hub/openbot#readme)).",
          "**Agent reports that CLI setup is required:** check the CLI in a terminal, for example with `codex --version` ([troubleshooting](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[AionUi](/power-local-llm/aionui-review)",
            "Platforms": "Mac, Windows, Linux, self-hosted",
            "Price / license": "Free core, paid options / Apache-2.0",
            "Key difference": "Desktop agent app for local or cloud models"
          },
          {
            "App": "[OpenChamber](/power-local-llm/openchamber-review)",
            "Platforms": "Mac, Windows, Linux, self-hosted",
            "Price / license": "Free / MIT",
            "Key difference": "Workspace for coding agents built on OpenCode"
          },
          {
            "App": "[Eigent](/power-local-llm/eigent-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free core, paid options / Apache-2.0",
            "Key difference": "Agent workspace for files, browser and terminal; asks for sign-in"
          },
          {
            "App": "[T3 Code](/power-local-llm/t3-code-review)",
            "Platforms": "Desktop, web, phones",
            "Price / license": "Free / MIT",
            "Key difference": "Coding threads with git worktrees"
          }
        ],
        "note": "Short notes from our own reviews."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need an OpenBot account?",
            "a": "The README calls accounts optional. Pairing a phone and the server install use an account sign-in."
          },
          {
            "q": "Can I use my own ChatGPT or Claude plan?",
            "a": "The website says Codex signs in with a ChatGPT plan and Claude Code with a Claude plan. Each provider’s limits and terms still apply."
          },
          {
            "q": "Is OpenBot free?",
            "a": "For personal and noncommercial use on your own computer, yes, with the AI plans you already pay for, says the [pricing page](https://openbot.run/pricing). Work use needs a paid licence."
          },
          {
            "q": "How does OpenBot differ from T3 Code?",
            "a": "OpenBot centres on agents that share channels and message each other. [T3 Code](/power-local-llm/t3-code-review) centres on coding threads with git worktrees and is MIT-licensed, so work use needs no paid licence."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenBot suits a person who wants a whole team of agents in one desktop app for noncommercial use. Set each agent’s permissions to match the files it can reach, and price the licence first for work use."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OpenBot README](https://github.com/openbot-hub/openbot#readme) — agents, install, permissions, read 1 January 2027",
          "[LICENSE](https://github.com/openbot-hub/openbot/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[Privacy policy](https://openbot.run/privacy) and [PRIVACY.md](https://github.com/openbot-hub/openbot/blob/main/PRIVACY.md) — publisher, data and analytics",
          "[Pricing page](https://openbot.run/pricing) — personal use and licences",
          "[Releases](https://github.com/openbot-hub/openbot/releases) — version 0.98.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AionUi](/power-local-llm/aionui-review) — another desktop agent app.",
          "[OpenChamber](/power-local-llm/openchamber-review) — a workspace for coding agents.",
          "[Eigent](/power-local-llm/eigent-review) — an agent team for files and browser.",
          "[Local AI software directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OpenBot Review: A Team of AI Agents on Your Computer",
      "description": "OpenBot runs Codex, Claude Code, Gemini and other agents as one team on your computer. Setup, local models, permissions, licence and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/openbot-review",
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
          "@type": "Thing",
          "name": "OpenBot"
        },
        {
          "@type": "Thing",
          "name": "AI agent workspace"
        },
        {
          "@type": "Thing",
          "name": "Coding agents"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openbot-review"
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
          "name": "OpenBot Review",
          "item": "https://www.promptquorum.com/power-local-llm/openbot-review"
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
    "title": "OpenBot Review: Ein Team von KI-Agenten auf Ihrem Rechner",
    "seoTitle": "OpenBot Review: Ein Team von KI-Agenten auf Ihrem Rechner",
    "intro": "[OpenBot](https://openbot.run) ist eine Desktop-App mit einsehbarem Quellcode von Synthetify Labs, die ein Team von KI-Agenten wie Codex, Claude Code und Gemini auf Ihrem Rechner ausführt. Die neueste gelesene Version ist 0.98.1 vom 1. Januar 2027. Grundlage sind Website, Repository und Datenschutztexte.",
    "metaDescription": "OpenBot führt Codex, Claude Code, Gemini und weitere Agenten als Team auf Ihrem Rechner aus. Einrichtung, lokale Modelle, Rechte und Lizenz.",
    "twitterDescription": "Codex, Claude Code und Gemini als Team auf Ihrem Rechner. Einrichtung, lokale Modelle, Lizenz.",
    "audience": "Wer mehrere Coding-Agenten in einer Desktop-App will und Rechte und Lizenz kennen muss.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openbot review",
    "targetKeywords": [
      "openbot review",
      "openbot ki agenten",
      "openbot download",
      "openbot lizenz",
      "openbot ollama",
      "openbot berechtigungen",
      "openbot alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenBot macht aus Codex, Claude Code, Gemini und weiteren Agenten ein Team auf Ihrem Rechner: Laut Projekt arbeiten sie in gemeinsamen Kanälen, delegieren Aufgaben und schreiben einander.** Private und nichtkommerzielle Nutzung ist kostenlos; auch lokale Ollama- oder LM-Studio-Server lassen sich nutzen.",
    "quickAnswerTop": {
      "de": {
        "question": "Können Codex, Claude Code und Gemini in OpenBot zusammenarbeiten?",
        "answer": "Ja. Laut [README](https://github.com/openbot-hub/openbot#readme) teilen sich Agenten verschiedener Anbieter Kanäle mit einem Aufgabenverantwortlichen und schreiben einander. Die App ist local-first, nicht offline-only: Cloud-Agenten verbinden sich mit ihren Anbietern, lokale Ollama- und LM-Studio-Server werden erkannt.",
        "bullets": [
          "Private und nichtkommerzielle Nutzung ist kostenlos.",
          "Installer gibt es für macOS, Windows und Linux.",
          "Agenten nutzen die Anmeldungen der gewählten Anbieterwerkzeuge."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von OpenBot",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenBot?",
        "anchor": "what-is-openbot"
      },
      {
        "label": "Download und Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Einrichtung",
        "anchor": "setup"
      },
      {
        "label": "Hardware- und Systemanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativen und Konkurrenten",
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
            "text": "OpenBot ist eine Desktop-Arbeitsumgebung, in der mehrere KI-Agenten in Chats und Kanälen mit den angebundenen Coding-Werkzeugen arbeiten."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren eine App, verbinden vorhandene Agentenwerkzeuge oder Modellserver und geben jedem Agenten einen eigenen Chat und Ordner."
          }
        ],
        "items": [
          "Neueste Version: 0.98.1 vom 1. Januar 2027.",
          "Quellcode einsehbar unter PolyForm Noncommercial 1.0.0: privat und nichtkommerziell kostenlos, mit Bezahllizenz für die Arbeit.",
          "Lokale Modelle laufen über eigene OpenAI-kompatible Endpunkte, Ollama oder LM Studio.",
          "Herausgeber ist die in Polen registrierte Synthetify Labs sp. z o.o."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Beruht auf veröffentlichten Unterlagen. PromptQuorum hat OpenBot nicht selbst getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von OpenBot",
        "content": "**Prüfen Sie zuerst Berechtigungen und Lizenz.**",
        "items": [
          "**Vollzugriff ab Werk:** Laut [README](https://github.com/openbot-hub/openbot#readme) können Agenten ohne Nachfrage Dateien ändern, Befehle ausführen und das Netz nutzen. Wählen Sie unter Permissions **Workspace only** oder **Ask first**; die Optionen hängen von Anbieter und System ab.",
          "**Gewerbliche Nutzung:** Die [Lizenz](https://github.com/openbot-hub/openbot/blob/main/LICENSE) erlaubt nichtkommerzielle Zwecke; für gewerbliche Nutzung ist eine kostenpflichtige Lizenz aus den Abrechnungseinstellungen nötig.",
          "**Analyse:** Laut [Datenschutzerklärung](https://openbot.run/privacy) werden Nutzungsdaten erhoben; außerhalb von EWR, Großbritannien und Schweiz werden sie standardmäßig mit dem angemeldeten Konto verknüpft, was sich abschalten lässt.",
          "**Mehrere Konten:** Die [Entwicklerdoku](https://github.com/openbot-hub/openbot/blob/main/docs/architecture/providers.md) beschreibt einen Kontenpool, der Agenten zwischen Konten eines Anbieters verschiebt. Prüfen Sie dessen Bedingungen, bevor Sie ihn nutzen."
        ]
      },
      "overview": {
        "id": "what-is-openbot",
        "title": "Was ist OpenBot?",
        "content": [
          "**Jeder Agent hat eine eigene Sitzung, Unterhaltung und einen lokalen Ordner.** Agenten schreiben sich gegenseitig, arbeiten in Kanälen, nutzen einen eingebauten Browser und steuern auf Wunsch den Rechner.",
          "Neben Codex, Claude Code und Gemini nennt das README Grok, OpenCode, Cursor, Cline, Copilot und weitere sowie eigene Agenten mit dem Agent Client Protocol."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Bezug",
        "content": [
          "**Laden Sie den Installer für Ihr System von GitHub Releases oder der Website.**"
        ],
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "Website",
            "Bezugsweg": "[openbot.run](https://openbot.run)"
          },
          {
            "Option": "macOS",
            "Bezugsweg": "DMG ab macOS 13 (Apple Silicon oder Intel), [Releases](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Option": "Windows",
            "Bezugsweg": "x64-Installer ab Windows 10, [Releases](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Option": "Linux",
            "Bezugsweg": "AppImage, x64 oder arm64, [Releases](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Option": "iPhone / Android",
            "Bezugsweg": "[App Store](https://apps.apple.com/us/app/openbot-run/id6807024266) · [Google Play](https://play.google.com/store/apps/details?id=run.openbot.mobile); Begleit-App, braucht OpenBot auf einem Rechner"
          },
          {
            "Option": "Quellcode",
            "Bezugsweg": "[GitHub](https://github.com/openbot-hub/openbot)"
          },
          {
            "Option": "Datenschutz",
            "Bezugsweg": "[openbot.run/privacy](https://openbot.run/privacy)"
          }
        ],
        "note": "Laut README sind Windows-Versionen inzwischen von Synthetify Labs signiert, ältere nicht; SmartScreen kann dennoch warnen. Dokumentiert sind auch eine Serverinstallation und ein Docker-Image."
      },
      "setup": {
        "id": "setup",
        "title": "Einrichtung",
        "content": [
          "**App installieren, Agenten verbinden, dann das Team anlegen.**"
        ],
        "numberedItems": [
          "Installer für Ihr System von [GitHub Releases](https://github.com/openbot-hub/openbot/releases) laden.",
          "OpenBot öffnen und bei einem Anbieter `Download` wählen oder eine vorhandene Agenten-CLI nutzen.",
          "Beim Anbieter anmelden oder einen lokalen Modellserver hinzufügen.",
          "In den Agenteneinstellungen unter **Permissions** **Workspace only** oder **Ask first** wählen, wenn Sie keinen Vollzugriff wollen.",
          "Weitere Agenten und einen gemeinsamen Kanal anlegen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware- und Systemanforderungen",
        "content": [
          "**Das README nennt Betriebssysteme, keine Mindestwerte für Speicher oder Grafik.**"
        ],
        "items": [
          "macOS 13 oder neuer, Apple Silicon oder Intel.",
          "Windows 10 oder neuer, x64.",
          "Linux x64 oder arm64 als AppImage; Remote Desktop braucht eine X11-Sitzung.",
          "Ein lokales Modell braucht, was Ihr Modellserver verlangt."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Ollama- und LM-Studio-Server auf Ihrem Rechner werden erkannt, weitere OpenAI-kompatible Endpunkte lassen sich hinzufügen.**"
        ],
        "items": [
          "Eigene OpenAI-kompatible Endpunkte werden laut [README](https://github.com/openbot-hub/openbot#readme) unterstützt.",
          "Eigene Agenten mit dem Agent Client Protocol lassen sich ergänzen.",
          "Cloud-Agenten wie Codex oder Claude Code sprechen weiter mit ihren Anbietern."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Das kann OpenBot laut Projekt.**"
        ],
        "items": [
          "**Eigene Modelle.** Eigene OpenAI-kompatible Endpunkte, mit Erkennung lokaler Ollama- und LM-Studio-Server.",
          "**Eigeninitiative.** Ab Werk aktiv: Agenten fragen vor Fristen nach oder liefern Entwürfe und können dabei Ihr Abo oder Guthaben verbrauchen.",
          "**Teamarbeit.** Gemeinsame Kanäle mit einem Aufgabenverantwortlichen, Delegation und Nachrichten zwischen Agenten.",
          "**Zugriff vom Handy.** Die Mobil-Apps verbinden sich mit dem Rechner, auf dem die Agenten laufen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Diese Arbeitsweisen zeigt das README.**"
        ],
        "items": [
          "Einen Produktstart mit mehreren Agenten in einem gemeinsamen Kanal planen, wie in der Demo des Projekts.",
          "Glide mit `Control+Space` (Mac) oder `Ctrl+Space` (Windows, Linux) öffnen und Hilfe zur vorderen App erfragen.",
          "Einen Agenten mit `/meet` und dem Link zu Google Meet einladen; vorher alle über die Transkription informieren.",
          "Die Agenten per iPhone- oder Android-App verfolgen, während der Rechner arbeitet."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Nach Angaben des Projekts bleiben Arbeitsordner, Unterhaltungen und Anhänge auf dem Host-Rechner.** Als Ausnahme genannt ist die verschlüsselte Kopie in der angemeldeten Mobil-App.",
          "Eingaben und gelesene Dateien können an den Cloud-Anbieter des jeweiligen Agenten gehen. Ein optionales OpenBot-Konto speichert Anmelde- und Serverdaten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Schränken Sie die Rechte auf Rechnern mit sensiblen Dateien ein und halten Sie Sicherungen vor. Keine Rechtsberatung."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Die meisten Probleme behandeln README und Fehlerbehebung.**"
        ],
        "items": [
          "**Alle Agenten auf Vollzugriff lassen:** Bei sensiblen Ordnern unter Permissions einschränken.",
          "**Routinen während des Ruhezustands erwarten:** Der Rechner muss wach und OpenBot offen sein ([Fehlerbehebung](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md)).",
          "**AppImage beendet sich unter Ubuntu 23.10+ oder Debian 13:** Das AppArmor-Profil installieren statt `--no-sandbox` zu nutzen ([README](https://github.com/openbot-hub/openbot#readme)).",
          "**Agent meldet, die CLI müsse eingerichtet werden:** Die CLI im Terminal prüfen, etwa mit `codex --version` ([Fehlerbehebung](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen und Konkurrenten",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[AionUi](/de/power-local-llm/aionui-review)",
            "Plattformen": "Mac, Windows, Linux, self-hosted",
            "Preis / Lizenz": "Kern kostenlos, Bezahloptionen / Apache-2.0",
            "Wichtigster Unterschied": "Desktop-Agenten-App für lokale oder Cloud-Modelle"
          },
          {
            "App": "[OpenChamber](/de/power-local-llm/openchamber-review)",
            "Plattformen": "Mac, Windows, Linux, self-hosted",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Arbeitsumgebung für Coding-Agenten auf OpenCode-Basis"
          },
          {
            "App": "[Eigent](/de/power-local-llm/eigent-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kern kostenlos, Bezahloptionen / Apache-2.0",
            "Wichtigster Unterschied": "Agenten-Arbeitsplatz für Dateien, Browser, Terminal; verlangt Anmeldung"
          },
          {
            "App": "[T3 Code](/de/power-local-llm/t3-code-review)",
            "Plattformen": "Desktop, Web, Handy",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Coding-Threads mit Git-Worktrees"
          }
        ],
        "note": "Kurzangaben aus unseren eigenen Reviews."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich ein OpenBot-Konto?",
            "a": "Laut README sind Konten optional. Das Koppeln eines Telefons und die Serverinstallation laufen über eine Anmeldung."
          },
          {
            "q": "Kann ich mein ChatGPT- oder Claude-Abo nutzen?",
            "a": "Laut Website meldet sich Codex mit dem ChatGPT-Abo und Claude Code mit dem Claude-Abo an. Grenzen und Bedingungen der Anbieter gelten weiter."
          },
          {
            "q": "Ist OpenBot kostenlos?",
            "a": "Für private und nichtkommerzielle Nutzung auf dem eigenen Rechner ja, mit den KI-Abos, die Sie schon bezahlen, so die [Preisseite](https://openbot.run/pricing). Für die Arbeit braucht es eine kostenpflichtige Lizenz."
          },
          {
            "q": "Worin unterscheidet sich OpenBot von T3 Code?",
            "a": "Bei OpenBot stehen Agenten im Mittelpunkt, die Kanäle teilen und einander schreiben. [T3 Code](/de/power-local-llm/t3-code-review) dreht sich um Coding-Threads mit Git-Worktrees und steht unter MIT-Lizenz, sodass die berufliche Nutzung keine Bezahllizenz braucht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenBot passt für Privatnutzer, die ein ganzes Agententeam in einer App wollen. Passen Sie die Rechte jedes Agenten an die erreichbaren Dateien an und kalkulieren Sie für die Arbeit zuerst die Lizenz."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[OpenBot-README](https://github.com/openbot-hub/openbot#readme) — Agenten, Installation, Rechte, gelesen am 1. Januar 2027",
          "[LICENSE](https://github.com/openbot-hub/openbot/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[Datenschutzerklärung](https://openbot.run/privacy) und [PRIVACY.md](https://github.com/openbot-hub/openbot/blob/main/PRIVACY.md) — Herausgeber, Daten, Analyse",
          "[Preisseite](https://openbot.run/pricing) — private Nutzung und Lizenzen",
          "[Releases](https://github.com/openbot-hub/openbot/releases) — Version 0.98.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[AionUi](/de/power-local-llm/aionui-review) — eine weitere Desktop-Agenten-App.",
          "[OpenChamber](/de/power-local-llm/openchamber-review) — Arbeitsumgebung für Coding-Agenten.",
          "[Eigent](/de/power-local-llm/eigent-review) — Agententeam für Dateien und Browser.",
          "[Verzeichnis für lokale KI-Software](/de/directory)"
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
    "title": "OpenBot Review : une équipe d’agents d’IA chez vous",
    "seoTitle": "OpenBot Review : une équipe d’agents d’IA chez vous",
    "intro": "[OpenBot](https://openbot.run) est une application de bureau au code source disponible de Synthetify Labs, qui fait fonctionner une équipe d’agents d’IA comme Codex, Claude Code et Gemini sur votre ordinateur. La dernière version lue est la 0.98.1 du 1er janvier 2027. Cet article s’appuie sur le site, le dépôt et les textes de confidentialité.",
    "metaDescription": "OpenBot fait travailler Codex, Claude Code, Gemini et d’autres agents en équipe sur votre ordinateur. Installation, modèles locaux, droits, licence.",
    "twitterDescription": "Codex, Claude Code et Gemini en équipe sur votre ordinateur. Installation, modèles locaux, licence.",
    "audience": "Ceux qui veulent plusieurs agents de code dans une seule application et doivent connaître permissions et licence.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openbot avis",
    "targetKeywords": [
      "openbot avis",
      "openbot agents ia",
      "télécharger openbot",
      "openbot licence",
      "openbot ollama",
      "openbot permissions",
      "alternative openbot"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenBot réunit Codex, Claude Code, Gemini et d’autres agents en une équipe sur votre ordinateur : selon le projet, ils partagent des canaux, délèguent des tâches et s’envoient des messages.** L’usage personnel et non commercial est gratuit, et les serveurs locaux Ollama ou LM Studio sont utilisables.",
    "quickAnswerTop": {
      "fr": {
        "question": "Codex, Claude Code et Gemini peuvent-ils travailler ensemble dans OpenBot ?",
        "answer": "Oui. Selon le [README](https://github.com/openbot-hub/openbot#readme), des agents de fournisseurs différents partagent des canaux avec un responsable de tâche et s’écrivent. L’application est locale d’abord, pas seulement hors ligne : les agents cloud se connectent à leurs fournisseurs, et Ollama et LM Studio locaux sont détectés.",
        "bullets": [
          "L’usage personnel et non commercial est gratuit.",
          "Des installateurs existent pour macOS, Windows et Linux.",
          "Les agents reprennent les connexions des outils choisis."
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
        "label": "Avant d’installer OpenBot",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OpenBot ?",
        "anchor": "what-is-openbot"
      },
      {
        "label": "Se procurer l’application",
        "anchor": "get-it"
      },
      {
        "label": "Installation pas à pas",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "OpenBot est un espace de travail où plusieurs agents d’IA agissent dans des conversations et des canaux avec les outils de code connectés."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez une application, reliez vos outils d’agent ou serveurs de modèles et donnez à chaque agent sa conversation et son dossier."
          }
        ],
        "items": [
          "Dernière version : 0.98.1 du 1er janvier 2027.",
          "Code source disponible sous PolyForm Noncommercial 1.0.0 : gratuit en usage personnel et non commercial, licence payante au travail.",
          "Les modèles locaux passent par des points d’accès compatibles OpenAI, Ollama ou LM Studio.",
          "L’éditeur est Synthetify Labs sp. z o.o., société enregistrée en Pologne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur des documents publiés. PromptQuorum n’a pas pris OpenBot en main."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenBot",
        "content": "**Vérifiez d’abord les permissions et la licence.**",
        "items": [
          "**Accès total par défaut :** selon le [README](https://github.com/openbot-hub/openbot#readme), les agents peuvent modifier des fichiers, lancer des commandes et utiliser le réseau sans demander. Choisissez **Workspace only** ou **Ask first** dans Permissions ; les options varient selon fournisseur et système.",
          "**Usage commercial :** la [licence](https://github.com/openbot-hub/openbot/blob/main/LICENSE) autorise les usages non commerciaux ; pour un usage commercial, une licence payante s’achète dans les réglages de facturation.",
          "**Statistiques :** la [politique de confidentialité](https://openbot.run/privacy) indique une collecte de données d’usage ; hors EEE, Royaume-Uni et Suisse, elles sont liées par défaut au compte connecté, ce qui se désactive.",
          "**Plusieurs comptes :** la [documentation développeur](https://github.com/openbot-hub/openbot/blob/main/docs/architecture/providers.md) décrit un groupe de comptes qui déplace les agents d’un compte à l’autre. Vérifiez les conditions du fournisseur avant usage."
        ]
      },
      "overview": {
        "id": "what-is-openbot",
        "title": "Qu’est-ce que OpenBot ?",
        "content": [
          "**Chaque agent a sa session, sa conversation et son dossier local.** Les agents s’écrivent, travaillent dans des canaux, utilisent un navigateur intégré et peuvent, en option, piloter l’ordinateur.",
          "Outre Codex, Claude Code et Gemini, le README cite Grok, OpenCode, Cursor, Cline, Copilot et d’autres, ainsi que des agents personnalisés parlant l’Agent Client Protocol."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se procurer l’application",
        "content": [
          "**Téléchargez l’installateur de votre système depuis GitHub Releases ou le site.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[openbot.run](https://openbot.run)"
          },
          {
            "Option": "macOS",
            "Comment l’obtenir": "DMG à partir de macOS 13 (Apple Silicon ou Intel), [versions](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "installateur x64 à partir de Windows 10, [versions](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "AppImage x64 ou arm64, [versions](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Option": "iPhone / Android",
            "Comment l’obtenir": "[App Store](https://apps.apple.com/us/app/openbot-run/id6807024266) · [Google Play](https://play.google.com/store/apps/details?id=run.openbot.mobile) ; application compagnon qui exige OpenBot sur un ordinateur"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/openbot-hub/openbot)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[openbot.run/privacy](https://openbot.run/privacy)"
          }
        ],
        "note": "D’après le README, les versions Windows sont désormais signées par Synthetify Labs, pas les anciennes, et SmartScreen peut encore alerter. Une installation serveur et une image Docker sont aussi documentées."
      },
      "setup": {
        "id": "setup",
        "title": "Installation pas à pas",
        "content": [
          "**Installez l’application, connectez un agent, puis composez l’équipe.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur pour votre système depuis [GitHub Releases](https://github.com/openbot-hub/openbot/releases).",
          "Ouvrez OpenBot et choisissez `Download` pour un fournisseur, ou utilisez une CLI d’agent déjà installée.",
          "Connectez-vous au fournisseur ou ajoutez un serveur de modèles local.",
          "Dans **Permissions** de chaque agent, choisissez **Workspace only** ou **Ask first** si vous ne voulez pas l’accès total.",
          "Créez d’autres agents et un canal partagé."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration requise",
        "content": [
          "**Le README cite des systèmes, sans minimum de mémoire ni de carte graphique.**"
        ],
        "items": [
          "macOS 13 ou plus, Apple Silicon ou Intel.",
          "Windows 10 ou plus, x64.",
          "Linux x64 ou arm64 en AppImage ; le bureau à distance demande une session X11.",
          "Un modèle local a les besoins de votre serveur de modèles."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Les serveurs Ollama et LM Studio de votre machine sont détectés, et d’autres points d’accès compatibles OpenAI peuvent être ajoutés.**"
        ],
        "items": [
          "Les points d’accès compatibles OpenAI sont pris en charge, selon le [README](https://github.com/openbot-hub/openbot#readme).",
          "Des agents personnalisés parlant l’Agent Client Protocol peuvent être ajoutés.",
          "Les agents cloud comme Codex ou Claude Code continuent de joindre leur fournisseur."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Voici ce qu’OpenBot fait selon le projet.**"
        ],
        "items": [
          "**Vos modèles.** Points d’accès compatibles OpenAI, avec détection des serveurs Ollama et LM Studio locaux.",
          "**Initiative.** Activée par défaut : les agents relancent avant une échéance ou préparent un brouillon, avec votre abonnement ou vos crédits.",
          "**Travail d’équipe.** Canaux partagés avec un responsable de tâche, délégation et messages entre agents.",
          "**Accès mobile.** Les applications mobiles se connectent à l’ordinateur qui exécute les agents."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": [
          "**Le README montre ces façons de travailler.**"
        ],
        "items": [
          "Préparer un lancement avec plusieurs agents dans un canal partagé, comme dans la démo du projet.",
          "Ouvrir Glide avec `Control+Space` (Mac) ou `Ctrl+Space` (Windows, Linux) pour être aidé dans l’application affichée.",
          "Inviter un agent dans un Google Meet avec `/meet` et le lien ; prévenez d’abord de la transcription.",
          "Suivre les agents sur iPhone ou Android pendant que l’ordinateur travaille."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le projet, dossiers, conversations et pièces jointes restent sur l’ordinateur hôte.** L’exception annoncée est la copie chiffrée de l’application mobile connectée.",
          "Les requêtes et les fichiers lus par un agent peuvent être transmis au fournisseur cloud de cet agent. Un compte OpenBot facultatif stocke les données de connexion et de serveur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Limitez les permissions sur les machines contenant des fichiers sensibles et gardez des sauvegardes. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": [
          "**Le README et le guide de dépannage couvrent la plupart des soucis.**"
        ],
        "items": [
          "**Laisser tous les agents en accès total :** restreignez-les dans Permissions pour les dossiers sensibles.",
          "**Attendre des routines pendant la veille :** l’ordinateur doit être éveillé et OpenBot ouvert ([dépannage](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md)).",
          "**L’AppImage se ferme sur Ubuntu 23.10+ ou Debian 13 :** installez le profil AppArmor plutôt que `--no-sandbox` ([README](https://github.com/openbot-hub/openbot#readme)).",
          "**L’agent réclame la configuration de la CLI :** vérifiez-la au terminal, par exemple avec `codex --version` ([dépannage](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[AionUi](/fr/power-local-llm/aionui-review)",
            "Plateformes": "Mac, Windows, Linux, self-hosted",
            "Prix / licence": "Cœur gratuit, options payantes / Apache-2.0",
            "Différence principale": "Application d’agents pour modèles locaux ou cloud"
          },
          {
            "Application": "[OpenChamber](/fr/power-local-llm/openchamber-review)",
            "Plateformes": "Mac, Windows, Linux, self-hosted",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Espace pour agents de code bâti sur OpenCode"
          },
          {
            "Application": "[Eigent](/fr/power-local-llm/eigent-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Cœur gratuit, options payantes / Apache-2.0",
            "Différence principale": "Agents sur fichiers, navigateur et terminal ; connexion demandée"
          },
          {
            "Application": "[T3 Code](/fr/power-local-llm/t3-code-review)",
            "Plateformes": "Bureau, web, mobile",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Fils de code avec worktrees git"
          }
        ],
        "note": "Notes brèves tirées de nos propres reviews."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il un compte OpenBot ?",
            "a": "Le README les dit facultatifs. L’appairage d’un téléphone et l’installation serveur passent par une connexion."
          },
          {
            "q": "Puis-je utiliser mon abonnement ChatGPT ou Claude ?",
            "a": "Le site indique que Codex se connecte avec l’abonnement ChatGPT et Claude Code avec l’abonnement Claude. Limites et conditions des fournisseurs restent applicables."
          },
          {
            "q": "OpenBot est-il gratuit ?",
            "a": "Oui pour un usage personnel et non commercial sur votre machine, avec les abonnements d’IA que vous payez déjà, selon la [page des tarifs](https://openbot.run/pricing). L’usage professionnel exige une licence payante."
          },
          {
            "q": "Quelle différence entre OpenBot et T3 Code ?",
            "a": "OpenBot mise sur des agents qui partagent des canaux et s’écrivent. [T3 Code](/fr/power-local-llm/t3-code-review) mise sur des fils de code avec worktrees git et sa licence MIT n’exige pas de licence payante au travail."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenBot convient à qui veut toute une équipe d’agents dans une application pour un usage non commercial. Réglez les droits de chaque agent selon les fichiers accessibles et chiffrez d’abord la licence pour le travail."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README d’OpenBot](https://github.com/openbot-hub/openbot#readme) — agents, installation, permissions, consulté le 1er janvier 2027",
          "[LICENSE](https://github.com/openbot-hub/openbot/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[Politique de confidentialité](https://openbot.run/privacy) et [PRIVACY.md](https://github.com/openbot-hub/openbot/blob/main/PRIVACY.md) — éditeur, données, statistiques",
          "[Page des prix](https://openbot.run/pricing) — usage personnel et licences",
          "[Versions](https://github.com/openbot-hub/openbot/releases) — version 0.98.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[AionUi](/fr/power-local-llm/aionui-review) — une autre application d’agents.",
          "[OpenChamber](/fr/power-local-llm/openchamber-review) — un espace pour agents de code.",
          "[Eigent](/fr/power-local-llm/eigent-review) — une équipe d’agents pour fichiers et navigateur.",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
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
    "title": "OpenBot Review: un equipo de agentes de IA en tu ordenador",
    "seoTitle": "OpenBot Review: un equipo de agentes de IA en tu ordenador",
    "intro": "[OpenBot](https://openbot.run) es una app de escritorio con código disponible de Synthetify Labs que hace funcionar un equipo de agentes de IA, como Codex, Claude Code y Gemini, en tu ordenador. La última versión que leímos es la 0.98.1 del 1 de enero de 2027. La reseña se basa en la web, el repositorio y los textos de privacidad.",
    "metaDescription": "OpenBot pone a Codex, Claude Code, Gemini y otros agentes a trabajar en equipo en tu ordenador. Instalación, modelos locales, permisos y licencia.",
    "twitterDescription": "Codex, Claude Code y Gemini como un equipo en tu ordenador. Instalación, modelos locales y licencia.",
    "audience": "Quien quiere varios agentes de programación en una app y necesita conocer permisos y licencia.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openbot análisis",
    "targetKeywords": [
      "openbot análisis",
      "openbot agentes ia",
      "descargar openbot",
      "openbot licencia",
      "openbot ollama",
      "openbot permisos",
      "alternativa a openbot"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenBot reúne Codex, Claude Code, Gemini y otros agentes en un equipo en tu ordenador: según el proyecto, comparten canales, delegan tareas y se envían mensajes.** El uso personal y no comercial es gratis, y también puedes usar servidores locales de Ollama o LM Studio.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Pueden Codex, Claude Code y Gemini trabajar juntos en OpenBot?",
        "answer": "Sí. Según el [README](https://github.com/openbot-hub/openbot#readme), agentes de distintos proveedores comparten canales con un responsable por tarea y se escriben. Es local primero, no solo sin conexión: los agentes en la nube se conectan a sus proveedores y detecta Ollama y LM Studio locales.",
        "bullets": [
          "El uso personal y no comercial es gratis.",
          "Hay instaladores para macOS, Windows y Linux.",
          "Los agentes usan los inicios de sesión de las herramientas elegidas."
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
        "label": "Antes de instalar OpenBot",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OpenBot?",
        "anchor": "what-is-openbot"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Pasos de instalación",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de sistema y hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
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
            "text": "OpenBot es un espacio de escritorio donde varios agentes de IA trabajan en chats y canales con las herramientas de programación que conectes."
          },
          {
            "type": "plain-terms",
            "text": "Instalas una app, conectas tus herramientas de agente o servidores de modelos y das a cada agente su chat y su carpeta."
          }
        ],
        "items": [
          "Última versión: 0.98.1 del 1 de enero de 2027.",
          "Código disponible bajo PolyForm Noncommercial 1.0.0: gratis para uso personal y no comercial, con licencia de pago para el trabajo.",
          "Los modelos locales entran por endpoints compatibles con OpenAI, Ollama o LM Studio.",
          "La editora es Synthetify Labs sp. z o.o., empresa registrada en Polonia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en material publicado. PromptQuorum no ha probado OpenBot de forma práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenBot",
        "content": "**Revisa primero los permisos y la licencia.**",
        "items": [
          "**Acceso total por defecto:** según el [README](https://github.com/openbot-hub/openbot#readme), los agentes pueden cambiar archivos, ejecutar comandos y usar la red sin preguntar. Elige **Workspace only** o **Ask first** en Permissions; las opciones dependen del proveedor y del sistema.",
          "**Uso comercial:** la [licencia](https://github.com/openbot-hub/openbot/blob/main/LICENSE) permite fines no comerciales; para uso comercial hace falta una licencia de pago desde los ajustes de facturación.",
          "**Analítica:** la [política de privacidad](https://openbot.run/privacy) indica que se recogen datos de uso; fuera del EEE, Reino Unido y Suiza se vinculan por defecto a la cuenta iniciada y puede desactivarse.",
          "**Varias cuentas:** la [documentación técnica](https://github.com/openbot-hub/openbot/blob/main/docs/architecture/providers.md) describe un grupo de cuentas que mueve agentes entre cuentas de un proveedor. Revisa sus condiciones antes de usarlo."
        ]
      },
      "overview": {
        "id": "what-is-openbot",
        "title": "¿Qué es OpenBot?",
        "content": [
          "**Cada agente mantiene su sesión, conversación y carpeta local.** Los agentes se escriben, trabajan en canales, usan un navegador integrado y, si quieres, controlan el ordenador.",
          "Además de Codex, Claude Code y Gemini, el README nombra Grok, OpenCode, Cursor, Cline, Copilot y otros, y agentes propios con Agent Client Protocol."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga el instalador de tu sistema desde GitHub Releases o la web.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[openbot.run](https://openbot.run)"
          },
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "DMG desde macOS 13 (Apple Silicon o Intel), [versiones](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "instalador x64 desde Windows 10, [versiones](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "AppImage x64 o arm64, [versiones](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Opción": "iPhone / Android",
            "Cómo obtenerlo": "[App Store](https://apps.apple.com/us/app/openbot-run/id6807024266) · [Google Play](https://play.google.com/store/apps/details?id=run.openbot.mobile); app complementaria que necesita OpenBot en un ordenador"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/openbot-hub/openbot)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[openbot.run/privacy](https://openbot.run/privacy)"
          }
        ],
        "note": "Según el README, las versiones para Windows ya van firmadas por Synthetify Labs, las antiguas no, y SmartScreen puede avisar. También hay instalación en servidor e imagen Docker."
      },
      "setup": {
        "id": "setup",
        "title": "Pasos de instalación",
        "content": [
          "**Instala la app, conecta un agente y después crea el equipo.**"
        ],
        "numberedItems": [
          "Descarga el instalador para tu sistema desde [GitHub Releases](https://github.com/openbot-hub/openbot/releases).",
          "Abre OpenBot y elige `Download` en un proveedor, o usa una CLI de agente que ya tengas.",
          "Inicia sesión en el proveedor o añade un servidor de modelos local.",
          "En **Permissions** de cada agente, elige **Workspace only** o **Ask first** si no quieres acceso total.",
          "Crea más agentes y un canal compartido."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de sistema y hardware",
        "content": [
          "**El README indica sistemas, sin mínimos de memoria ni de gráfica.**"
        ],
        "items": [
          "macOS 13 o posterior, Apple Silicon o Intel.",
          "Windows 10 o posterior, x64.",
          "Linux x64 o arm64 como AppImage; el escritorio remoto requiere sesión X11.",
          "Un modelo local pide lo que pida tu servidor de modelos."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "content": [
          "**Detecta los servidores Ollama y LM Studio de tu equipo y admite otros puntos de acceso compatibles con OpenAI.**"
        ],
        "items": [
          "Admite puntos de acceso compatibles con OpenAI, según el [README](https://github.com/openbot-hub/openbot#readme).",
          "Se pueden añadir agentes propios que hablen Agent Client Protocol.",
          "Los agentes en la nube como Codex o Claude Code siguen conectando con su proveedor."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Esto es lo que hace OpenBot según el proyecto.**"
        ],
        "items": [
          "**Tus modelos.** Endpoints compatibles con OpenAI, con detección de servidores locales Ollama y LM Studio.",
          "**Iniciativa propia.** Activada de serie: los agentes preguntan o redactan antes de un plazo y pueden gastar tu plan o créditos.",
          "**Trabajo en equipo.** Canales compartidos con un responsable, delegación y mensajes entre agentes.",
          "**Desde el móvil.** Las apps móviles se conectan al ordenador que ejecuta los agentes."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": [
          "**El README muestra estas formas de trabajo.**"
        ],
        "items": [
          "Planificar un lanzamiento con varios agentes en un canal compartido, como en la demo del proyecto.",
          "Abrir Glide con `Control+Space` (Mac) o `Ctrl+Space` (Windows, Linux) y pedir ayuda con la app en pantalla.",
          "Invitar a un agente a Google Meet con `/meet` y el enlace; avisa antes de la transcripción.",
          "Seguir a los agentes desde iPhone o Android mientras el ordenador trabaja."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, carpetas, conversaciones y adjuntos se quedan en el equipo anfitrión.** La excepción indicada es la copia cifrada de la app móvil con sesión iniciada.",
          "Las indicaciones y los archivos que lee un agente pueden ir al proveedor en la nube de ese agente. Una cuenta opcional de OpenBot guarda datos de inicio de sesión y de servidores."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Limita los permisos en equipos con archivos sensibles y guarda copias de seguridad. No es asesoramiento legal."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": [
          "**El README y la guía de problemas cubren casi todos los casos.**"
        ],
        "items": [
          "**Dejar todos los agentes con acceso total:** limítalo en Permissions para carpetas sensibles.",
          "**Esperar rutinas con el equipo dormido:** debe estar despierto y OpenBot abierto ([solución de problemas](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md)).",
          "**La AppImage se cierra en Ubuntu 23.10+ o Debian 13:** instala el perfil de AppArmor en lugar de usar `--no-sandbox` ([README](https://github.com/openbot-hub/openbot#readme)).",
          "**El agente pide configurar la CLI:** compruébala en el terminal, por ejemplo con `codex --version` ([solución de problemas](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[AionUi](/es/power-local-llm/aionui-review)",
            "Plataformas": "Mac, Windows, Linux, self-hosted",
            "Precio / licencia": "Núcleo gratis, opciones de pago / Apache-2.0",
            "Diferencia principal": "App de agentes para modelos locales o en la nube"
          },
          {
            "Aplicación": "[OpenChamber](/es/power-local-llm/openchamber-review)",
            "Plataformas": "Mac, Windows, Linux, self-hosted",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Espacio para agentes de código basado en OpenCode"
          },
          {
            "Aplicación": "[Eigent](/es/power-local-llm/eigent-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Núcleo gratis, opciones de pago / Apache-2.0",
            "Diferencia principal": "Agentes para archivos, navegador y terminal; pide iniciar sesión"
          },
          {
            "Aplicación": "[T3 Code](/es/power-local-llm/t3-code-review)",
            "Plataformas": "Escritorio, web, móvil",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Hilos de código con worktrees de git"
          }
        ],
        "note": "Notas breves de nuestras propias reseñas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una cuenta de OpenBot?",
            "a": "El README las llama opcionales. Emparejar un teléfono y la instalación en servidor usan inicio de sesión."
          },
          {
            "q": "¿Puedo usar mi plan de ChatGPT o Claude?",
            "a": "La web dice que Codex inicia sesión con el plan de ChatGPT y Claude Code con el de Claude. Siguen valiendo sus límites y condiciones."
          },
          {
            "q": "¿Es OpenBot gratis?",
            "a": "Para uso personal y no comercial en tu equipo, sí, con los planes de IA que ya pagas, según la [página de precios](https://openbot.run/pricing). El uso en el trabajo requiere licencia de pago."
          },
          {
            "q": "¿En qué se diferencia OpenBot de T3 Code?",
            "a": "OpenBot se centra en agentes que comparten canales y se escriben. [T3 Code](/es/power-local-llm/t3-code-review) se centra en hilos de código con worktrees de git y tiene licencia MIT, así que usarlo en el trabajo no exige licencia de pago."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OpenBot conviene a quien quiere un equipo entero de agentes en una app para uso no comercial. Ajusta los permisos de cada agente a los archivos que alcanza y calcula antes la licencia si es para trabajar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de OpenBot](https://github.com/openbot-hub/openbot#readme) — agentes, instalación, permisos, consultado el 1 de enero de 2027",
          "[LICENSE](https://github.com/openbot-hub/openbot/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[Política de privacidad](https://openbot.run/privacy) y [PRIVACY.md](https://github.com/openbot-hub/openbot/blob/main/PRIVACY.md) — editora, datos, analítica",
          "[Página de precios](https://openbot.run/pricing) — uso personal y licencias",
          "[Versiones](https://github.com/openbot-hub/openbot/releases) — versión 0.98.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[AionUi](/es/power-local-llm/aionui-review) — otra app de agentes de escritorio.",
          "[OpenChamber](/es/power-local-llm/openchamber-review) — espacio para agentes de código.",
          "[Eigent](/es/power-local-llm/eigent-review) — equipo de agentes para archivos y navegador.",
          "[Directorio de software de IA local](/es/directory)"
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
    "title": "OpenBot Review: uma equipe de agentes de IA no seu PC",
    "seoTitle": "OpenBot Review: uma equipe de agentes de IA no seu PC",
    "intro": "O [OpenBot](https://openbot.run) é um aplicativo de desktop com código disponível da Synthetify Labs que executa uma equipe de agentes de IA, como Codex, Claude Code e Gemini, no seu computador. A versão mais recente que lemos é a 0.98.1 de 1º de janeiro de 2027. A análise se baseia no site, no repositório e nos textos de privacidade.",
    "metaDescription": "O OpenBot coloca Codex, Claude Code, Gemini e outros agentes em equipe no seu computador. Instalação, modelos locais, permissões, licença e opções.",
    "twitterDescription": "Codex, Claude Code e Gemini como uma equipe no seu computador. Instalação, modelos locais e licença.",
    "audience": "Quem quer vários agentes de programação em um só app e precisa conhecer permissões e licença.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openbot análise",
    "targetKeywords": [
      "openbot análise",
      "openbot agentes de ia",
      "baixar openbot",
      "openbot licença",
      "openbot ollama",
      "openbot permissões",
      "alternativa ao openbot"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O OpenBot reúne Codex, Claude Code, Gemini e outros agentes em uma equipe no seu computador: segundo o projeto, eles compartilham canais, delegam tarefas e trocam mensagens.** O uso pessoal e não comercial é gratuito, e servidores locais Ollama ou LM Studio também funcionam.",
    "quickAnswerTop": {
      "pt": {
        "question": "Codex, Claude Code e Gemini podem trabalhar juntos no OpenBot?",
        "answer": "Sim. Segundo o [README](https://github.com/openbot-hub/openbot#readme), agentes de provedores diferentes dividem canais com um responsável por tarefa e escrevem uns aos outros. Ele é local em primeiro lugar, não só offline: agentes na nuvem se conectam aos provedores, e Ollama e LM Studio locais são detectados.",
        "bullets": [
          "Uso pessoal e não comercial é grátis.",
          "Há instaladores para macOS, Windows e Linux.",
          "Os agentes usam os logins das ferramentas escolhidas."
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
        "label": "Antes de instalar o OpenBot",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OpenBot?",
        "anchor": "what-is-openbot"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Passos de instalação",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de sistema e hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O OpenBot é um ambiente de desktop em que vários agentes de IA trabalham em chats e canais com as ferramentas de programação conectadas."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um app, conecta suas ferramentas de agente ou servidores de modelos e dá a cada agente um chat e uma pasta."
          }
        ],
        "items": [
          "Versão mais recente: 0.98.1 de 1º de janeiro de 2027.",
          "Código disponível sob PolyForm Noncommercial 1.0.0: grátis para uso pessoal e não comercial, com licença paga para o trabalho.",
          "Modelos locais entram por endpoints compatíveis com a OpenAI, Ollama ou LM Studio.",
          "A responsável é a Synthetify Labs sp. z o.o., empresa registrada na Polônia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado em material publicado. O PromptQuorum não testou o OpenBot na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenBot",
        "content": "**Confira primeiro as permissões e a licença.**",
        "items": [
          "**Acesso total por padrão:** segundo o [README](https://github.com/openbot-hub/openbot#readme), os agentes podem alterar arquivos, executar comandos e usar a rede sem perguntar. Escolha **Workspace only** ou **Ask first** em Permissions; as opções variam por provedor e sistema.",
          "**Uso comercial:** a [licença](https://github.com/openbot-hub/openbot/blob/main/LICENSE) permite fins não comerciais; no uso comercial é preciso uma licença paga nas configurações de cobrança.",
          "**Analytics:** a [política de privacidade](https://openbot.run/privacy) informa coleta de dados de uso; fora do EEE, Reino Unido e Suíça eles são vinculados por padrão à conta conectada, o que pode ser desligado.",
          "**Várias contas:** a [documentação técnica](https://github.com/openbot-hub/openbot/blob/main/docs/architecture/providers.md) descreve um grupo de contas que move agentes entre contas de um provedor. Leia os termos dele antes de usar."
        ]
      },
      "overview": {
        "id": "what-is-openbot",
        "title": "O que é o OpenBot?",
        "content": [
          "**Cada agente mantém sua sessão, conversa e pasta local.** Os agentes trocam mensagens, atuam em canais, usam um navegador embutido e, se você quiser, controlam o computador.",
          "Além de Codex, Claude Code e Gemini, o README cita Grok, OpenCode, Cursor, Cline, Copilot e outros, além de agentes próprios com Agent Client Protocol."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o instalador do seu sistema no GitHub Releases ou no site.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[openbot.run](https://openbot.run)"
          },
          {
            "Opção": "macOS",
            "Como obter": "DMG a partir do macOS 13 (Apple Silicon ou Intel), [versões](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Opção": "Windows",
            "Como obter": "instalador x64 a partir do Windows 10, [versões](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage x64 ou arm64, [versões](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "Opção": "iPhone / Android",
            "Como obter": "[App Store](https://apps.apple.com/us/app/openbot-run/id6807024266) · [Google Play](https://play.google.com/store/apps/details?id=run.openbot.mobile); app complementar que exige OpenBot em um computador"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/openbot-hub/openbot)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[openbot.run/privacy](https://openbot.run/privacy)"
          }
        ],
        "note": "Segundo o README, as versões para Windows agora são assinadas pela Synthetify Labs, as antigas não, e o SmartScreen ainda pode alertar. Há também instalação em servidor e imagem Docker."
      },
      "setup": {
        "id": "setup",
        "title": "Passos de instalação",
        "content": [
          "**Instale o aplicativo, conecte um agente e depois monte a equipe.**"
        ],
        "numberedItems": [
          "Baixe o instalador do seu sistema no [GitHub Releases](https://github.com/openbot-hub/openbot/releases).",
          "Abra o OpenBot e escolha `Download` em um provedor, ou use uma CLI de agente que já tenha.",
          "Entre no provedor ou adicione um servidor de modelos local.",
          "Em **Permissions** de cada agente, escolha **Workspace only** ou **Ask first** se não quiser acesso total.",
          "Crie mais agentes e um canal compartilhado."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de sistema e hardware",
        "content": [
          "**O README cita sistemas, sem mínimos de memória ou placa de vídeo.**"
        ],
        "items": [
          "macOS 13 ou mais novo, Apple Silicon ou Intel.",
          "Windows 10 ou mais novo, x64.",
          "Linux x64 ou arm64 como AppImage; a área de trabalho remota exige sessão X11.",
          "Um modelo local pede o que o seu servidor de modelos pedir."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "content": [
          "**Servidores Ollama e LM Studio do seu computador são detectados, e outros endpoints compatíveis com OpenAI podem ser adicionados.**"
        ],
        "items": [
          "Endpoints compatíveis com OpenAI são aceitos, segundo o [README](https://github.com/openbot-hub/openbot#readme).",
          "É possível adicionar agentes próprios que falem Agent Client Protocol.",
          "Agentes na nuvem como Codex ou Claude Code continuam falando com o provedor."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Isto é o que o projeto diz que o OpenBot faz.**"
        ],
        "items": [
          "**Seus modelos.** Endpoints compatíveis com a OpenAI, com detecção de servidores locais Ollama e LM Studio.",
          "**Proatividade.** Ligada por padrão: os agentes perguntam ou preparam rascunhos antes de um prazo e podem gastar seu plano ou créditos.",
          "**Trabalho em equipe.** Canais compartilhados com um responsável, delegação e mensagens entre agentes.",
          "**Acesso pelo celular.** Os apps móveis se conectam ao computador que roda os agentes."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": [
          "**O README mostra estas formas de trabalhar.**"
        ],
        "items": [
          "Planejar um lançamento com vários agentes em um canal compartilhado, como na demo do projeto.",
          "Abrir o Glide com `Control+Space` (Mac) ou `Ctrl+Space` (Windows, Linux) e pedir ajuda com o app na tela.",
          "Convidar um agente para um Google Meet com `/meet` e o link; avise antes sobre a transcrição.",
          "Acompanhar os agentes pelo iPhone ou Android enquanto o computador trabalha."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, pastas, conversas e anexos ficam no computador anfitrião.** A exceção citada é a cópia criptografada no app móvel conectado.",
          "Prompts e arquivos lidos por um agente podem ir ao provedor de nuvem desse agente. Uma conta OpenBot opcional guarda dados de login e de servidores."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Limite as permissões em máquinas com arquivos sensíveis e mantenha backups. Não é orientação jurídica."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**O README e o guia de problemas cobrem quase tudo.**"
        ],
        "items": [
          "**Deixar todos os agentes com acesso total:** restrinja em Permissions nas pastas sensíveis.",
          "**Esperar rotinas com o computador suspenso:** ele precisa estar acordado e o OpenBot aberto ([solução de problemas](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md)).",
          "**AppImage fecha no Ubuntu 23.10+ ou Debian 13:** instale o perfil AppArmor em vez de usar `--no-sandbox` ([README](https://github.com/openbot-hub/openbot#readme)).",
          "**O agente pede para configurar a CLI:** confira no terminal, por exemplo com `codex --version` ([solução de problemas](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[AionUi](/pt/power-local-llm/aionui-review)",
            "Plataformas": "Mac, Windows, Linux, self-hosted",
            "Preço / licença": "Núcleo grátis, opções pagas / Apache-2.0",
            "Principal diferença": "App de agentes para modelos locais ou na nuvem"
          },
          {
            "App": "[OpenChamber](/pt/power-local-llm/openchamber-review)",
            "Plataformas": "Mac, Windows, Linux, self-hosted",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Ambiente para agentes de código baseado no OpenCode"
          },
          {
            "App": "[Eigent](/pt/power-local-llm/eigent-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Núcleo grátis, opções pagas / Apache-2.0",
            "Principal diferença": "Agentes para arquivos, navegador e terminal; pede login"
          },
          {
            "App": "[T3 Code](/pt/power-local-llm/t3-code-review)",
            "Plataformas": "Desktop, web, celular",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Threads de código com worktrees do git"
          }
        ],
        "note": "Notas curtas das nossas próprias análises."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de uma conta OpenBot?",
            "a": "O README as chama de opcionais. Parear um celular e instalar em servidor usam login."
          },
          {
            "q": "Posso usar meu plano do ChatGPT ou do Claude?",
            "a": "O site diz que o Codex entra com o plano do ChatGPT e o Claude Code com o do Claude. Os limites e termos dos provedores continuam valendo."
          },
          {
            "q": "O OpenBot é gratuito?",
            "a": "Para uso pessoal e não comercial no seu computador, sim, com os planos de IA que você já paga, segundo a [página de preços](https://openbot.run/pricing). O uso no trabalho exige licença paga."
          },
          {
            "q": "Qual a diferença entre OpenBot e T3 Code?",
            "a": "O OpenBot foca agentes que dividem canais e trocam mensagens. O [T3 Code](/pt/power-local-llm/t3-code-review) foca threads de código com worktrees do git e tem licença MIT, então o uso no trabalho não exige licença paga."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OpenBot serve para quem quer uma equipe inteira de agentes em um app para uso não comercial. Ajuste as permissões de cada agente aos arquivos que ele alcança e calcule antes a licença para trabalho."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do OpenBot](https://github.com/openbot-hub/openbot#readme) — agentes, instalação, permissões, lido em 1º de janeiro de 2027",
          "[LICENSE](https://github.com/openbot-hub/openbot/blob/main/LICENSE) — PolyForm Noncommercial 1.0.0",
          "[Política de privacidade](https://openbot.run/privacy) e [PRIVACY.md](https://github.com/openbot-hub/openbot/blob/main/PRIVACY.md) — responsável, dados, analytics",
          "[Página de preços](https://openbot.run/pricing) — uso pessoal e licenças",
          "[Versões](https://github.com/openbot-hub/openbot/releases) — versão 0.98.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[AionUi](/pt/power-local-llm/aionui-review) — outro app de agentes de desktop.",
          "[OpenChamber](/pt/power-local-llm/openchamber-review) — ambiente para agentes de código.",
          "[Eigent](/pt/power-local-llm/eigent-review) — equipe de agentes para arquivos e navegador.",
          "[Diretório de software de IA local](/pt/directory)"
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
    "title": "OpenBotレビュー：AIエージェントのチームを自分のPCに",
    "seoTitle": "OpenBotレビュー：AIエージェントのチームを自分のPCに",
    "intro": "[OpenBot](https://openbot.run)は、Synthetify Labsがソースを公開しているデスクトップアプリで、Codex、Claude Code、GeminiなどのAIエージェントのチームを自分のPCで動かします。確認した最新版は2027年1月1日の0.98.1です。本レビューは公式サイト、リポジトリ、プライバシー文書に基づきます。",
    "metaDescription": "OpenBotはCodex、Claude Code、Geminiなどを自分のPC上で1つのチームとして動かします。導入手順、ローカルモデル、権限、ライセンス、代替ツールを解説。",
    "twitterDescription": "Codex、Claude Code、Geminiを自分のPCで1つのチームに。導入とライセンス。",
    "audience": "複数のコーディングエージェントを一つのアプリで使いたく、権限とライセンスを知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openbot レビュー",
    "targetKeywords": [
      "openbot レビュー",
      "openbot AIエージェント",
      "openbot ダウンロード",
      "openbot ライセンス",
      "openbot ollama",
      "openbot 権限",
      "openbot 代替"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenBotはCodex、Claude Code、Geminiなどのエージェントを自分のPC上の1つのチームにします。プロジェクトによると、共有チャンネルで働き、タスクを任せ合い、メッセージを送り合います。** 個人・非商用の利用は無料で、ローカルのOllamaやLM Studioのサーバーも使えます。",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenBotでCodex、Claude Code、Geminiは協力できますか？",
        "answer": "できます。[README](https://github.com/openbot-hub/openbot#readme)によると、別々の提供元のエージェントがタスク担当を1人決めた共有チャンネルを使い、互いに連絡できます。ローカル優先でありオフライン専用ではなく、クラウドのエージェントは提供元に接続し、ローカルのOllamaとLM Studioは検出されます。",
        "bullets": [
          "個人利用と非商用利用は無料です。",
          "macOS、Windows、Linux向けのインストーラーがあります。",
          "各ツールのサインインをそのまま使います。"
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
        "label": "OpenBotをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenBotとは",
        "anchor": "what-is-openbot"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なシステムとハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
        "label": "まとめ",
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
            "text": "OpenBotは、接続したコーディングツールを使って複数のAIエージェントが会話やチャンネルで作業するデスクトップ環境です。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを一つ入れ、手持ちのエージェントツールやモデルサーバーをつなぎ、エージェントごとに会話とフォルダを与えます。"
          }
        ],
        "items": [
          "最新版：0.98.1（2027年1月1日）。",
          "PolyForm Noncommercial 1.0.0でソースを公開。個人・非商用は無料で、業務利用には有料ライセンスがあります。",
          "ローカルモデルはOpenAI互換の接続先、Ollama、LM Studio経由で使います。",
          "発行元はポーランドで登記されたSynthetify Labs sp. z o.o.です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公開資料に基づきます。PromptQuorumはOpenBotを実機で試していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenBotをインストールする前に",
        "content": "**まず権限とライセンスを確認してください。**",
        "items": [
          "**初期はフルアクセス：** [README](https://github.com/openbot-hub/openbot#readme)によれば、エージェントは確認なしにファイル変更、コマンド実行、ネット利用ができます。Permissionsで **Workspace only** か **Ask first** を選びます。選択肢は事業者とOSで異なります。",
          "**商用利用：** [ライセンス](https://github.com/openbot-hub/openbot/blob/main/LICENSE)は非商用目的を認めています。商用利用には請求設定から有料ライセンスを購入します。",
          "**利用状況データ：** [プライバシーポリシー](https://openbot.run/privacy)は収集を明記しています。EEA、英国、スイス以外では初期状態でログイン中のアカウントに紐づき、無効にできます。",
          "**複数アカウント：** [開発者向け資料](https://github.com/openbot-hub/openbot/blob/main/docs/architecture/providers.md)は、同じ事業者のアカウント間でエージェントを移すアカウントプールを説明しています。使う前に各社の規約を確認してください。"
        ]
      },
      "overview": {
        "id": "what-is-openbot",
        "title": "OpenBotとは",
        "content": [
          "**各エージェントは独自のセッション、会話、ローカルフォルダを持ちます。** エージェント同士でやり取りし、チャンネルで作業し、内蔵ブラウザを使い、任意でPCも操作します。",
          "READMEにはCodex、Claude Code、GeminiのほかGrok、OpenCode、Cursor、Cline、Copilotなどと、Agent Client Protocol対応の独自エージェントが挙げられています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**GitHub Releasesか公式サイトからOSに合うインストーラーを入手します。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手先・内容": "[openbot.run](https://openbot.run)"
          },
          {
            "項目": "macOS",
            "入手先・内容": "macOS 13以降向けDMG（Apple Silicon・Intel）、[リリース](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "項目": "Windows",
            "入手先・内容": "Windows 10以降向けx64インストーラー、[リリース](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "項目": "Linux",
            "入手先・内容": "x64・arm64のAppImage、[リリース](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "項目": "iPhone / Android",
            "入手先・内容": "[App Store](https://apps.apple.com/us/app/openbot-run/id6807024266) · [Google Play](https://play.google.com/store/apps/details?id=run.openbot.mobile)。PC上のOpenBotが必要な連携アプリ"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[GitHub](https://github.com/openbot-hub/openbot)"
          },
          {
            "項目": "プライバシー",
            "入手先・内容": "[openbot.run/privacy](https://openbot.run/privacy)"
          }
        ],
        "note": "READMEによれば現在のWindows版はSynthetify Labsが署名し、古い版は未署名で、SmartScreenの警告が出ることもあります。サーバー導入とDockerイメージも文書化されています。公式サイトには日本語ページがあります。"
      },
      "setup": {
        "id": "setup",
        "title": "導入手順",
        "content": [
          "**アプリを入れ、エージェントを接続し、チームを作ります。**"
        ],
        "numberedItems": [
          "[GitHub Releases](https://github.com/openbot-hub/openbot/releases)から自分のOS用インストーラーを入手します。",
          "OpenBotを開き、提供元の`Download`を選ぶか、手持ちのエージェントCLIを使います。",
          "提供元にサインインするか、ローカルのモデルサーバーを追加します。",
          "フルアクセスを避けるなら、各エージェント設定の**Permissions**で**Workspace only**か**Ask first**を選びます。",
          "エージェントを増やし、共有チャンネルを作ります。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なシステムとハードウェア",
        "content": [
          "**READMEはOSを示していますが、メモリーやGPUの最低値は書いていません。**"
        ],
        "items": [
          "macOS 13以降（Apple SiliconまたはIntel）。",
          "Windows 10以降のx64。",
          "Linux x64／arm64のAppImage。リモートデスクトップにはX11セッションが必要です。",
          "ローカルモデルの要件は使うモデルサーバー次第です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**自分のPCのOllamaやLM Studioは検出され、その他のOpenAI互換エンドポイントも追加できます。**"
        ],
        "items": [
          "[README](https://github.com/openbot-hub/openbot#readme)によると、独自のOpenAI互換エンドポイントに対応します。",
          "Agent Client Protocol対応の独自エージェントも追加できます。",
          "CodexやClaude Codeなどのクラウドエージェントは、引き続き各提供元と通信します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**プロジェクトが説明するOpenBotの機能です。**"
        ],
        "items": [
          "**自分のモデル。** OpenAI互換の接続先に対応し、ローカルのOllamaやLM Studioを検出します。",
          "**先回り支援。** 初期状態で有効です。期限前に質問や下書きを行い、プランやクレジットを消費することがあります。",
          "**チーム作業。** 担当者を一人置く共有チャンネル、委任、エージェント間メッセージがあります。",
          "**スマホから利用。** モバイルアプリはエージェントを動かすPCに接続します。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "content": [
          "**READMEが紹介している使い方です。**"
        ],
        "items": [
          "公式デモのように、共有チャンネルで複数のエージェントと製品発表を計画します。",
          "Macは`Control+Space`、WindowsとLinuxは`Ctrl+Space`でGlideを開き、表示中のアプリについて尋ねます。",
          "`/meet`とリンクでエージェントをGoogle Meetに招きます。先に文字起こしを参加者に伝えます。",
          "PCで作業させながら、iPhoneやAndroidのアプリで様子を追います。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトによれば、作業フォルダ、会話、添付はホストPCに残ります。** 例外として、ログイン中のモバイルアプリが暗号化コピーを保持します。",
          "エージェントが読む指示やファイルは、そのエージェントのクラウド提供元に送られることがあります。任意のOpenBotアカウントはサインインとサーバーの情報を保存します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "機密ファイルのあるPCでは権限を絞り、バックアップを取ってください。法的助言ではありません。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "content": [
          "**多くはREADMEとトラブル対応ガイドに載っています。**"
        ],
        "items": [
          "**全エージェントをフルアクセスのままにする：** 重要なフォルダーではPermissionsで制限します。",
          "**スリープ中も定期処理が動くと思う：** PCが起きていてOpenBotが開いている必要があります（[トラブル対応](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md)）。",
          "**Ubuntu 23.10以降やDebian 13でAppImageが終了する：** `--no-sandbox`ではなくAppArmorプロファイルを入れます（[README](https://github.com/openbot-hub/openbot#readme)）。",
          "**CLIの設定が必要と表示される：** ターミナルで`codex --version`などを実行して確認します（[トラブル対応](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md)）。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[AionUi](/ja/power-local-llm/aionui-review)",
            "対応環境": "Mac, Windows, Linux, self-hosted",
            "価格／ライセンス": "本体無料・有料オプション／Apache-2.0",
            "主な違い": "ローカル・クラウド両対応のエージェントアプリ"
          },
          {
            "アプリ": "[OpenChamber](/ja/power-local-llm/openchamber-review)",
            "対応環境": "Mac, Windows, Linux, self-hosted",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "OpenCodeを基盤とするコーディング環境"
          },
          {
            "アプリ": "[Eigent](/ja/power-local-llm/eigent-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "本体無料・有料オプション／Apache-2.0",
            "主な違い": "ファイル・ブラウザ・端末向け、サインインが必要"
          },
          {
            "アプリ": "[T3 Code](/ja/power-local-llm/t3-code-review)",
            "対応環境": "デスクトップ、Web、スマホ",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "git worktree付きの開発スレッド"
          }
        ],
        "note": "当サイトの各レビューからの要約です。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenBotのアカウントは必要ですか。",
            "a": "READMEでは任意です。スマホの連携とサーバー導入ではサインインを使います。"
          },
          {
            "q": "ChatGPTやClaudeのプランを使えますか。",
            "a": "公式サイトは、CodexはChatGPTプラン、Claude CodeはClaudeプランでサインインすると説明しています。各社の制限と規約は適用されます。"
          },
          {
            "q": "OpenBotは無料ですか？",
            "a": "[料金ページ](https://openbot.run/pricing)によると、自分のPCでの個人・非商用利用は、すでに契約しているAIプランを使って無料です。業務利用には有料ライセンスが必要です。"
          },
          {
            "q": "OpenBotとT3 Codeの違いは？",
            "a": "OpenBotはチャンネルを共有して連絡し合うエージェントが中心です。[T3 Code](/ja/power-local-llm/t3-code-review)はgit worktreeを使う開発スレッドが中心で、MITライセンスのため業務利用に有料ライセンスは要りません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "OpenBotは、非商用でエージェントのチームを1つのアプリにまとめたい人に向いています。各エージェントの権限は届くファイルに合わせて設定し、業務利用ならまずライセンス費用を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[OpenBotのREADME](https://github.com/openbot-hub/openbot#readme)：エージェント、導入、権限（2027年1月1日確認）",
          "[LICENSE](https://github.com/openbot-hub/openbot/blob/main/LICENSE)：PolyForm Noncommercial 1.0.0",
          "[プライバシーポリシー](https://openbot.run/privacy)と[PRIVACY.md](https://github.com/openbot-hub/openbot/blob/main/PRIVACY.md)：発行元、データ、利用状況",
          "[料金ページ](https://openbot.run/pricing)：個人利用とライセンス",
          "[リリース](https://github.com/openbot-hub/openbot/releases)：バージョン0.98.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AionUi](/ja/power-local-llm/aionui-review)：別のデスクトップ型エージェントアプリ。",
          "[OpenChamber](/ja/power-local-llm/openchamber-review)：コーディングエージェント用の作業環境。",
          "[Eigent](/ja/power-local-llm/eigent-review)：ファイルとブラウザ向けのエージェントチーム。",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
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
    "title": "OpenBot 评测：在自己电脑上组建 AI 智能体团队",
    "seoTitle": "OpenBot 评测：在自己电脑上组建 AI 智能体团队",
    "intro": "[OpenBot](https://openbot.run) 是 Synthetify Labs 开放源代码查看的桌面应用，在你的电脑上运行由 Codex、Claude Code、Gemini 等组成的智能体团队。我们查阅的最新版本是 2027年1月1日的 0.98.1。本文依据官网、代码仓库和隐私文本撰写。",
    "metaDescription": "OpenBot 让 Codex、Claude Code、Gemini 等智能体在你的电脑上组成团队协作。本文介绍安装步骤、本地模型、权限设置、许可证和替代工具。",
    "twitterDescription": "让 Codex、Claude Code、Gemini 在你的电脑上组队。安装、本地模型与许可证。",
    "audience": "想在一个桌面应用中使用多个编程智能体，并需要了解权限和许可证的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openbot 介绍",
    "targetKeywords": [
      "openbot 介绍",
      "openbot ai 智能体",
      "openbot 下载",
      "openbot 许可证",
      "openbot ollama",
      "openbot 权限",
      "openbot 替代"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenBot 把 Codex、Claude Code、Gemini 等智能体组成你电脑上的一支团队：据项目介绍，它们在共享频道协作、互派任务并互发消息。** 个人与非商业使用免费，也可使用本机的 Ollama 或 LM Studio 服务。",
    "quickAnswerTop": {
      "zh": {
        "question": "Codex、Claude Code 和 Gemini 能在 OpenBot 里协作吗？",
        "answer": "可以。据 [README](https://github.com/openbot-hub/openbot#readme)，不同提供方的智能体共用频道，每项任务有一个负责人，并能互发消息。它本地优先而非仅限离线：云端智能体连接各自提供方，本机的 Ollama 和 LM Studio 会被检测到。",
        "bullets": [
          "个人和非商业用途免费。",
          "提供 macOS、Windows 和 Linux 安装包。",
          "智能体沿用所选工具的登录状态。"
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
        "label": "安装 OpenBot 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 OpenBot？",
        "anchor": "what-is-openbot"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装步骤",
        "anchor": "setup"
      },
      {
        "label": "系统与硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "OpenBot 是一个桌面工作区，多个 AI 智能体借助你接入的编程工具在对话和频道中协作。"
          },
          {
            "type": "plain-terms",
            "text": "安装一个应用，接入现有的智能体工具或模型服务器，再给每个智能体单独的对话和文件夹。"
          }
        ],
        "items": [
          "最新版本：0.98.1（2027年1月1日）。",
          "以 PolyForm Noncommercial 1.0.0 开放源代码查看：个人与非商业使用免费，工作用途使用付费许可证。",
          "本地模型可经 OpenAI 兼容端点、Ollama 或 LM Studio 接入。",
          "发行方是在波兰注册的 Synthetify Labs sp. z o.o.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据公开资料撰写。PromptQuorum 未上手测试 OpenBot。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenBot 之前",
        "content": "**先确认权限和许可证。**",
        "items": [
          "**默认完全访问：** 据 [README](https://github.com/openbot-hub/openbot#readme)，智能体可不经询问修改文件、执行命令和访问网络。请在 Permissions 中选择 **Workspace only** 或 **Ask first**；可选项因服务商和系统而异。",
          "**商业用途：** [许可证](https://github.com/openbot-hub/openbot/blob/main/LICENSE)允许非商业目的；商业使用需在计费设置中购买许可证。",
          "**使用数据：** [隐私政策](https://openbot.run/privacy)说明会收集产品分析数据；在欧洲经济区、英国和瑞士以外，默认与已登录账户关联，可关闭。",
          "**多账户：** [开发文档](https://github.com/openbot-hub/openbot/blob/main/docs/architecture/providers.md)描述了在同一服务商多个账户间调度智能体的账户池。使用前请查看该服务商条款。"
        ]
      },
      "overview": {
        "id": "what-is-openbot",
        "title": "什么是 OpenBot？",
        "content": [
          "**每个智能体都有自己的会话、对话和本地文件夹。** 智能体之间可发消息、在频道协作、使用内置浏览器，并可选择控制电脑。",
          "除 Codex、Claude Code、Gemini 外，README 还列出 Grok、OpenCode、Cursor、Cline、Copilot 等，以及支持 Agent Client Protocol 的自定义智能体。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从 GitHub Releases 或官网下载适合你系统的安装包。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[openbot.run](https://openbot.run)"
          },
          {
            "项目": "macOS",
            "获取方式": "适用于 macOS 13+ 的 DMG（Apple Silicon 或 Intel），[版本发布](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "项目": "Windows",
            "获取方式": "适用于 Windows 10+ 的 x64 安装程序，[版本发布](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "项目": "Linux",
            "获取方式": "x64 或 arm64 的 AppImage，[版本发布](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "项目": "iPhone / Android",
            "获取方式": "[App Store](https://apps.apple.com/us/app/openbot-run/id6807024266) · [Google Play](https://play.google.com/store/apps/details?id=run.openbot.mobile)；配套应用，需电脑上运行 OpenBot"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/openbot-hub/openbot)"
          },
          {
            "项目": "隐私",
            "获取方式": "[openbot.run/privacy](https://openbot.run/privacy)"
          }
        ],
        "note": "README 称当前 Windows 版本由 Synthetify Labs 签名，旧版本未签名，SmartScreen 仍可能提示。另有服务器安装和 Docker 镜像的文档。"
      },
      "setup": {
        "id": "setup",
        "title": "安装步骤",
        "content": [
          "**先装应用、连接智能体，再组建团队。**"
        ],
        "numberedItems": [
          "从 [GitHub Releases](https://github.com/openbot-hub/openbot/releases) 下载对应系统的安装包。",
          "打开 OpenBot，对某个提供方选择 `Download`，或使用已有的智能体命令行工具。",
          "登录该提供方，或添加本地模型服务器。",
          "若不想给予完全访问权限，在各智能体的 **Permissions** 中选择 **Workspace only** 或 **Ask first**。",
          "再创建几个智能体和一个共享频道。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "系统与硬件要求",
        "content": [
          "**README 列出操作系统，未给出内存或显卡的最低要求。**"
        ],
        "items": [
          "macOS 13 及以上，Apple Silicon 或 Intel。",
          "Windows 10 及以上，x64。",
          "Linux x64 或 arm64 的 AppImage；远程桌面需要 X11 会话。",
          "本地模型的要求取决于你的模型服务器。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**本机的 Ollama 和 LM Studio 服务会被检测到，也可添加其他 OpenAI 兼容端点。**"
        ],
        "items": [
          "据 [README](https://github.com/openbot-hub/openbot#readme)，支持自定义 OpenAI 兼容端点。",
          "可添加支持 Agent Client Protocol 的自定义智能体。",
          "Codex、Claude Code 等云端智能体仍与各自提供方通信。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下是项目介绍的 OpenBot 功能。**"
        ],
        "items": [
          "**自选模型。** 支持 OpenAI 兼容端点，并能检测本地 Ollama 和 LM Studio 服务器。",
          "**主动跟进。** 默认开启：智能体可能在截止日期前提问或起草，并消耗你的套餐或额度。",
          "**团队协作。** 设有唯一任务负责人的共享频道、委派和智能体互发消息。",
          "**手机访问。** 移动应用连接到运行智能体的电脑。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": [
          "**README 展示了这些用法。**"
        ],
        "items": [
          "像项目演示那样，在共享频道里与多个智能体一起策划产品发布。",
          "Mac 按 `Control+Space`，Windows 和 Linux 按 `Ctrl+Space` 打开 Glide，就当前应用提问。",
          "发送 `/meet` 和链接邀请智能体加入 Google Meet，事先告知与会者会有转写。",
          "让电脑干活，同时用 iPhone 或 Android 应用查看进展。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目称工作目录、对话和附件留在主机电脑上。** 其说明的例外是已登录移动应用保存的加密副本。",
          "智能体读取的指令和文件可能发送给该智能体的云端提供方。可选的 OpenBot 账户保存登录和服务器数据。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "在存有敏感文件的电脑上请收紧权限并做好备份。本文不构成法律意见。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**大多数问题在 README 和故障排查指南里都有说明。**"
        ],
        "items": [
          "**让所有智能体保持完全访问权限：** 涉及敏感文件夹时在 Permissions 中收紧。",
          "**以为电脑睡眠时定时任务仍会运行：** 电脑需保持唤醒且 OpenBot 处于打开状态（[故障排查](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md)）。",
          "**AppImage 在 Ubuntu 23.10+ 或 Debian 13 上退出：** 应安装 AppArmor 配置，而不是使用 `--no-sandbox`（[README](https://github.com/openbot-hub/openbot#readme)）。",
          "**提示需要设置命令行工具：** 在终端检查，例如运行 `codex --version`（[故障排查](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md)）。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[AionUi](/zh/power-local-llm/aionui-review)",
            "平台": "Mac, Windows, Linux, self-hosted",
            "价格／许可证": "核心免费，另有付费项／Apache-2.0",
            "主要区别": "支持本地或云端模型的桌面智能体应用"
          },
          {
            "应用": "[OpenChamber](/zh/power-local-llm/openchamber-review)",
            "平台": "Mac, Windows, Linux, self-hosted",
            "价格／许可证": "免费／MIT",
            "主要区别": "基于 OpenCode 的编程智能体工作区"
          },
          {
            "应用": "[Eigent](/zh/power-local-llm/eigent-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "核心免费，另有付费项／Apache-2.0",
            "主要区别": "处理文件、浏览器和终端的智能体，需登录"
          },
          {
            "应用": "[T3 Code](/zh/power-local-llm/t3-code-review)",
            "平台": "桌面、网页、手机",
            "价格／许可证": "免费 / MIT",
            "主要区别": "带 git worktree 的编程线程"
          }
        ],
        "note": "摘自本站各评测的简要说明。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要 OpenBot 账户吗？",
            "a": "README 称账户为可选项。手机配对和服务器安装需要登录。"
          },
          {
            "q": "能用自己的 ChatGPT 或 Claude 订阅吗？",
            "a": "官网称 Codex 用 ChatGPT 订阅登录，Claude Code 用 Claude 订阅登录；各服务商的限制与条款仍然适用。"
          },
          {
            "q": "OpenBot 免费吗？",
            "a": "据[价格页](https://openbot.run/pricing)，在自己电脑上做个人与非商业使用免费，使用你已付费的 AI 套餐。工作用途需要付费许可证。"
          },
          {
            "q": "OpenBot 和 T3 Code 有什么区别？",
            "a": "OpenBot 以共用频道、互发消息的智能体为核心。[T3 Code](/zh/power-local-llm/t3-code-review) 以带 git worktree 的编程线程为核心，采用 MIT 许可证，工作使用无需付费许可证。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OpenBot 适合希望在一个应用里拥有整支智能体团队、用于非商业用途的人。请按智能体能接触的文件设置权限；工作使用先核算许可证费用。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[OpenBot README](https://github.com/openbot-hub/openbot#readme)：智能体、安装、权限，2026 年 12 月 25 日读取",
          "[LICENSE](https://github.com/openbot-hub/openbot/blob/main/LICENSE)：PolyForm Noncommercial 1.0.0",
          "[隐私政策](https://openbot.run/privacy)和 [PRIVACY.md](https://github.com/openbot-hub/openbot/blob/main/PRIVACY.md)：发行方、数据与分析",
          "[价格页](https://openbot.run/pricing)：个人使用与许可证",
          "[版本发布](https://github.com/openbot-hub/openbot/releases)：版本 0.98.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AionUi](/zh/power-local-llm/aionui-review)：另一款桌面智能体应用。",
          "[OpenChamber](/zh/power-local-llm/openchamber-review)：编程智能体工作区。",
          "[Eigent](/zh/power-local-llm/eigent-review)：处理文件和浏览器的智能体团队。",
          "[本地 AI 软件目录](/zh/directory)"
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
    "title": "مراجعة OpenBot: فريق وكلاء ذكاء اصطناعي على جهازك",
    "seoTitle": "مراجعة OpenBot: فريق وكلاء ذكاء اصطناعي على جهازك",
    "intro": "[OpenBot](https://openbot.run) تطبيق مكتبي متاح المصدر من Synthetify Labs يشغّل فريقا من وكلاء الذكاء الاصطناعي مثل Codex وClaude Code وGemini على حاسوبك. أحدث إصدار قرأناه هو 0.98.1 بتاريخ 1 يناير 2027. تعتمد المراجعة على الموقع والمستودع ونصوص الخصوصية.",
    "metaDescription": "يشغّل OpenBot وكلاء مثل Codex وClaude Code وGemini كفريق واحد على حاسوبك. الإعداد والنماذج المحلية والصلاحيات والترخيص والبدائل.",
    "twitterDescription": "Codex وClaude Code وGemini فريق واحد على حاسوبك. الإعداد والنماذج المحلية والترخيص.",
    "audience": "من يريد عدة وكلاء برمجة في تطبيق واحد ويحتاج إلى معرفة الأذونات والرخصة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة openbot",
    "targetKeywords": [
      "مراجعة openbot",
      "وكلاء openbot",
      "تنزيل openbot",
      "رخصة openbot",
      "openbot ollama",
      "أذونات openbot",
      "بديل openbot"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**يجمع OpenBot وكلاء مثل Codex وClaude Code وGemini في فريق على حاسوبك، وبحسب المشروع يعملون في قنوات مشتركة ويفوّضون المهام ويتبادلون الرسائل.** الاستخدام الشخصي وغير التجاري مجاني، ويمكن استخدام خوادم Ollama أو LM Studio المحلية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Codex وClaude Code وGemini معا داخل OpenBot؟",
        "answer": "نعم. بحسب [README](https://github.com/openbot-hub/openbot#readme) يشترك وكلاء من مزوّدين مختلفين في قنوات لها مسؤول مهمة واحد ويتراسلون. التطبيق محلي أولا وليس للعمل دون اتصال فقط: الوكلاء السحابيون يتصلون بمزوّديهم، ويُكتشف Ollama وLM Studio المحليان.",
        "bullets": [
          "الاستخدام الشخصي وغير التجاري مجاني.",
          "تتوفر ملفات تثبيت لأنظمة macOS وWindows وLinux.",
          "يستخدم الوكلاء تسجيل الدخول الخاص بالأدوات المختارة."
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
        "label": "قبل تثبيت OpenBot",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OpenBot؟",
        "anchor": "what-is-openbot"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "خطوات الإعداد",
        "anchor": "setup"
      },
      {
        "label": "متطلبات النظام والعتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
        "label": "مقالات ذات صلة",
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
            "text": "OpenBot بيئة مكتبية يعمل فيها عدة وكلاء ذكاء اصطناعي في محادثات وقنوات بأدوات البرمجة التي تربطها."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت تطبيقًا واحدًا وتربط أدوات الوكلاء أو خوادم النماذج لديك وتمنح كل وكيل محادثة ومجلدًا."
          }
        ],
        "items": [
          "أحدث إصدار: 0.98.1 بتاريخ 1 يناير 2027.",
          "المصدر متاح برخصة PolyForm Noncommercial 1.0.0: مجاني للاستخدام الشخصي وغير التجاري، مع ترخيص مدفوع للعمل.",
          "تعمل النماذج المحلية عبر نقاط متوافقة مع OpenAI أو Ollama أو LM Studio.",
          "الجهة الناشرة Synthetify Labs sp. z o.o. شركة مسجلة في بولندا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد على مواد منشورة. لم يجرّب PromptQuorum أداة OpenBot عمليا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenBot",
        "content": "**تحقق أولًا من الأذونات والرخصة.**",
        "items": [
          "**وصول كامل افتراضيًا:** بحسب [ملف README](https://github.com/openbot-hub/openbot#readme) يستطيع الوكلاء تعديل الملفات وتنفيذ الأوامر واستخدام الشبكة دون سؤال. اختر **Workspace only** أو **Ask first** من Permissions، وتختلف الخيارات حسب المزود والنظام.",
          "**الاستخدام التجاري:** تسمح [الرخصة](https://github.com/openbot-hub/openbot/blob/main/LICENSE) بالأغراض غير التجارية، وللاستخدام التجاري تلزم رخصة مدفوعة من إعدادات الفوترة.",
          "**بيانات الاستخدام:** تذكر [سياسة الخصوصية](https://openbot.run/privacy) أنها تُجمع، وخارج المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا تُربط بالحساب المسجل افتراضيًا ويمكن إيقاف ذلك.",
          "**عدة حسابات:** تصف [وثائق المطورين](https://github.com/openbot-hub/openbot/blob/main/docs/architecture/providers.md) مجمّع حسابات ينقل الوكلاء بين حسابات المزود الواحد. راجع شروط المزود قبل استخدامه."
        ]
      },
      "overview": {
        "id": "what-is-openbot",
        "title": "ما هو OpenBot؟",
        "content": [
          "**لكل وكيل جلسته ومحادثته ومجلده المحلي.** يتراسل الوكلاء ويعملون في قنوات ويستخدمون متصفحًا مدمجًا، ويمكنهم اختياريًا التحكم بالحاسوب.",
          "إلى جانب Codex وClaude Code وGemini يذكر README أدوات مثل Grok وOpenCode وCursor وCline وCopilot ووكلاء مخصصين يدعمون Agent Client Protocol."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**نزّل ملف التثبيت المناسب لنظامك من GitHub Releases أو من الموقع.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[openbot.run](https://openbot.run)"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول": "ملف DMG لنظام macOS 13 فأحدث (Apple Silicon أو Intel)، [الإصدارات](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "مثبّت x64 لنظام Windows 10 فأحدث، [الإصدارات](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "AppImage لمعالجات x64 أو arm64، [الإصدارات](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "الخيار": "iPhone / Android",
            "طريقة الحصول": "[App Store](https://apps.apple.com/us/app/openbot-run/id6807024266) · [Google Play](https://play.google.com/store/apps/details?id=run.openbot.mobile)؛ تطبيق مرافق يحتاج إلى OpenBot على حاسوب"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/openbot-hub/openbot)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[openbot.run/privacy](https://openbot.run/privacy)"
          }
        ],
        "note": "بحسب README أصبحت إصدارات Windows موقعة من Synthetify Labs بينما القديمة غير موقعة، وقد يظهر تحذير SmartScreen. ويوثَّق أيضًا تثبيت على خادم وصورة Docker."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات الإعداد",
        "content": [
          "**ثبّت التطبيق ثم اربط وكيلا ثم أنشئ الفريق.**"
        ],
        "numberedItems": [
          "نزّل المثبّت المناسب لنظامك من [GitHub Releases](https://github.com/openbot-hub/openbot/releases).",
          "افتح OpenBot واختر `Download` لأحد المزوّدين أو استخدم أداة وكيل موجودة لديك.",
          "سجّل الدخول إلى المزوّد أو أضف خادم نماذج محليا.",
          "من **Permissions** في إعدادات كل وكيل اختر **Workspace only** أو **Ask first** إن كنت لا تريد الوصول الكامل.",
          "أنشئ وكلاء آخرين وقناة مشتركة."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات النظام والعتاد",
        "content": [
          "**يذكر README أنظمة التشغيل دون حدود دنيا للذاكرة أو بطاقة الرسوم.**"
        ],
        "items": [
          "macOS 13 أو أحدث على Apple Silicon أو Intel.",
          "Windows 10 أو أحدث بمعمارية x64.",
          "Linux x64 أو arm64 بصيغة AppImage، ويتطلب سطح المكتب البعيد جلسة X11.",
          "متطلبات النموذج المحلي يحددها خادم النماذج لديك."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**تُكتشف خوادم Ollama وLM Studio على حاسوبك ويمكن إضافة نقاط أخرى متوافقة مع OpenAI.**"
        ],
        "items": [
          "تُدعم نقاط النهاية المتوافقة مع OpenAI بحسب [README](https://github.com/openbot-hub/openbot#readme).",
          "يمكن إضافة وكلاء مخصصين يدعمون Agent Client Protocol.",
          "يظل الوكلاء السحابيون مثل Codex وClaude Code يتصلون بمزوّديهم."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**هذا ما يقول المشروع إن OpenBot يفعله.**"
        ],
        "items": [
          "**نماذجك الخاصة.** نقاط متوافقة مع OpenAI مع اكتشاف خوادم Ollama وLM Studio المحلية.",
          "**المبادرة.** مفعّلة افتراضيًا: قد يسأل الوكلاء أو يعدّون مسودة قبل موعد نهائي مع استهلاك خطتك أو رصيدك.",
          "**العمل الجماعي.** قنوات مشتركة بمسؤول واحد للمهمة وتفويض ورسائل بين الوكلاء.",
          "**من الهاتف.** تتصل تطبيقات الهاتف بالحاسوب الذي يشغّل الوكلاء."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "content": [
          "**يعرض README طرق العمل التالية.**"
        ],
        "items": [
          "خطط لإطلاق منتج مع عدة وكلاء في قناة مشتركة كما في العرض التجريبي للمشروع.",
          "افتح Glide بالاختصار `Control+Space` على Mac أو `Ctrl+Space` على Windows وLinux واسأل عن التطبيق الظاهر.",
          "ادعُ وكيلا إلى Google Meet بالأمر `/meet` مع الرابط، وأخبر المشاركين بالتفريغ النصي أولا.",
          "تابع الوكلاء من تطبيق iPhone أو Android بينما يعمل الحاسوب."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب المشروع تبقى المجلدات والمحادثات والمرفقات على الحاسوب المضيف.** والاستثناء المذكور هو النسخة المشفرة في تطبيق الهاتف المسجَّل دخوله.",
          "قد تُرسل المطالبات والملفات التي يقرؤها الوكيل إلى مزوّده السحابي. ويخزّن حساب OpenBot الاختياري بيانات الدخول والخوادم."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قيّد الأذونات على الأجهزة التي تحوي ملفات حساسة واحتفظ بنسخ احتياطية. وليس هذا مشورة قانونية."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**يغطي README ودليل حل المشكلات معظم الحالات.**"
        ],
        "items": [
          "**إبقاء كل الوكلاء على الوصول الكامل:** قيّده من Permissions للمجلدات الحساسة.",
          "**توقع تشغيل المهام المجدولة أثناء السكون:** يجب أن يبقى الحاسوب مستيقظا وOpenBot مفتوحا ([حل المشكلات](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md)).",
          "**إغلاق AppImage على Ubuntu 23.10+ أو Debian 13:** ثبّت ملف AppArmor بدلا من `--no-sandbox` ([README](https://github.com/openbot-hub/openbot#readme)).",
          "**رسالة بأن إعداد سطر الأوامر مطلوب:** تحقق في الطرفية، مثلا بالأمر `codex --version` ([حل المشكلات](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[AionUi](/ar/power-local-llm/aionui-review)",
            "المنصات": "Mac, Windows, Linux, self-hosted",
            "السعر / الترخيص": "أساس مجاني وخيارات مدفوعة / Apache-2.0",
            "الفرق الرئيسي": "تطبيق وكلاء للنماذج المحلية أو السحابية"
          },
          {
            "التطبيق": "[OpenChamber](/ar/power-local-llm/openchamber-review)",
            "المنصات": "Mac, Windows, Linux, self-hosted",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "بيئة لوكلاء البرمجة مبنية على OpenCode"
          },
          {
            "التطبيق": "[Eigent](/ar/power-local-llm/eigent-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "أساس مجاني وخيارات مدفوعة / Apache-2.0",
            "الفرق الرئيسي": "وكلاء للملفات والمتصفح والطرفية ويطلب تسجيل الدخول"
          },
          {
            "التطبيق": "[T3 Code](/ar/power-local-llm/t3-code-review)",
            "المنصات": "مكتبي وويب وهاتف",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "خيوط برمجة مع git worktree"
          }
        ],
        "note": "ملاحظات قصيرة من مراجعاتنا."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى حساب OpenBot؟",
            "a": "يصف README الحسابات بأنها اختيارية. ويستخدم إقران الهاتف وتثبيت الخادم تسجيل الدخول."
          },
          {
            "q": "هل يمكنني استخدام اشتراكي في ChatGPT أو Claude؟",
            "a": "يذكر الموقع أن Codex يسجّل الدخول باشتراك ChatGPT وأن Claude Code يستخدم اشتراك Claude، وتبقى حدود المزودين وشروطهم سارية."
          },
          {
            "q": "هل OpenBot مجاني؟",
            "a": "نعم للاستخدام الشخصي وغير التجاري على حاسوبك باشتراكات الذكاء الاصطناعي التي تدفعها أصلا، وفق [صفحة الأسعار](https://openbot.run/pricing). ويتطلب استخدام العمل ترخيصا مدفوعا."
          },
          {
            "q": "بم يختلف OpenBot عن T3 Code؟",
            "a": "يركّز OpenBot على وكلاء يشتركون في قنوات ويتراسلون. أما [T3 Code](/ar/power-local-llm/t3-code-review) فيركّز على خيوط برمجة مع git worktree ورخصته MIT، فلا يحتاج استخدامه في العمل إلى ترخيص مدفوع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب OpenBot من يريد فريقا كاملا من الوكلاء في تطبيق واحد للاستخدام غير التجاري. اضبط صلاحيات كل وكيل بحسب الملفات التي يصل إليها، واحسب تكلفة الترخيص أولا للعمل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README لـ OpenBot](https://github.com/openbot-hub/openbot#readme): الوكلاء والتثبيت والأذونات، اطُّلع عليه في 1 يناير 2027",
          "[LICENSE](https://github.com/openbot-hub/openbot/blob/main/LICENSE): PolyForm Noncommercial 1.0.0",
          "[سياسة الخصوصية](https://openbot.run/privacy) و[PRIVACY.md](https://github.com/openbot-hub/openbot/blob/main/PRIVACY.md): الناشر والبيانات والتحليلات",
          "[صفحة الأسعار](https://openbot.run/pricing): الاستخدام الشخصي والرخص",
          "[الإصدارات](https://github.com/openbot-hub/openbot/releases): الإصدار 0.98.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[AionUi](/ar/power-local-llm/aionui-review): تطبيق وكلاء مكتبي آخر.",
          "[OpenChamber](/ar/power-local-llm/openchamber-review): بيئة لوكلاء البرمجة.",
          "[Eigent](/ar/power-local-llm/eigent-review): فريق وكلاء للملفات والمتصفح.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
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
    "title": "OpenBot 리뷰: 내 컴퓨터에서 일하는 AI 에이전트 팀",
    "seoTitle": "OpenBot 리뷰: 내 컴퓨터에서 일하는 AI 에이전트 팀",
    "intro": "[OpenBot](https://openbot.run)은 Synthetify Labs가 소스를 공개한 데스크톱 앱으로, Codex, Claude Code, Gemini 같은 AI 에이전트 팀을 내 컴퓨터에서 실행합니다. 확인한 최신 버전은 2027년 1월 1일의 0.98.1입니다. 이 리뷰는 웹사이트, 저장소, 개인정보 문서를 바탕으로 합니다.",
    "metaDescription": "OpenBot은 Codex, Claude Code, Gemini 등을 내 컴퓨터에서 한 팀으로 움직입니다. 설치 단계, 로컬 모델, 권한, 라이선스, 대안을 정리합니다.",
    "twitterDescription": "Codex, Claude Code, Gemini를 내 컴퓨터에서 한 팀으로. 설치와 라이선스.",
    "audience": "여러 코딩 에이전트를 앱 하나에서 쓰고 싶고 권한과 라이선스를 알아야 하는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openbot 리뷰",
    "targetKeywords": [
      "openbot 리뷰",
      "openbot AI 에이전트",
      "openbot 다운로드",
      "openbot 라이선스",
      "openbot ollama",
      "openbot 권한",
      "openbot 대안"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**OpenBot은 Codex, Claude Code, Gemini 같은 에이전트를 내 컴퓨터의 한 팀으로 만듭니다. 프로젝트에 따르면 공유 채널에서 일하고 작업을 위임하며 서로 메시지를 보냅니다.** 개인·비상업적 사용은 무료이며 로컬 Ollama나 LM Studio 서버도 사용할 수 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenBot에서 Codex, Claude Code, Gemini가 함께 일할 수 있나요?",
        "answer": "가능합니다. [README](https://github.com/openbot-hub/openbot#readme)에 따르면 서로 다른 제공자의 에이전트가 작업 책임자가 한 명인 채널을 공유하고 서로 메시지를 보냅니다. 로컬 우선이지 오프라인 전용은 아니어서 클라우드 에이전트는 각 제공자에 연결하며, 로컬 Ollama와 LM Studio는 감지됩니다.",
        "bullets": [
          "개인 및 비상업적 사용은 무료입니다.",
          "macOS, Windows, Linux 설치 파일이 있습니다.",
          "선택한 도구의 로그인을 그대로 사용합니다."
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
        "label": "OpenBot 설치 전에 알아둘 점",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenBot란?",
        "anchor": "what-is-openbot"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "설치 단계",
        "anchor": "setup"
      },
      {
        "label": "시스템 및 하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "OpenBot은 연결한 코딩 도구로 여러 AI 에이전트가 대화와 채널에서 작업하는 데스크톱 작업 공간입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱 하나를 설치하고 기존 에이전트 도구나 모델 서버를 연결한 뒤 에이전트마다 대화와 폴더를 줍니다."
          }
        ],
        "items": [
          "최신 버전: 0.98.1, 2027년 1월 1일.",
          "PolyForm Noncommercial 1.0.0으로 소스 공개: 개인·비상업적 사용은 무료, 업무용은 유료 라이선스.",
          "로컬 모델은 OpenAI 호환 엔드포인트, Ollama, LM Studio로 연결합니다.",
          "발행사는 폴란드에 등록된 Synthetify Labs sp. z o.o.입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공개 자료를 바탕으로 합니다. PromptQuorum은 OpenBot을 직접 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenBot 설치 전에 알아둘 점",
        "content": "**먼저 권한과 라이선스를 확인하십시오.**",
        "items": [
          "**기본 전체 권한:** [README](https://github.com/openbot-hub/openbot#readme)에 따르면 에이전트는 묻지 않고 파일 변경, 명령 실행, 네트워크 사용이 가능합니다. Permissions에서 **Workspace only** 또는 **Ask first**를 고르십시오. 선택지는 제공업체와 운영체제에 따라 다릅니다.",
          "**상업적 사용:** [라이선스](https://github.com/openbot-hub/openbot/blob/main/LICENSE)는 비상업 목적을 허용합니다. 상업적 용도는 결제 설정에서 유료 라이선스를 구입해야 합니다.",
          "**사용 분석:** [개인정보처리방침](https://openbot.run/privacy)은 수집을 명시합니다. EEA, 영국, 스위스 밖에서는 로그인 계정에 기본 연결되며 끌 수 있습니다.",
          "**여러 계정:** [개발자 문서](https://github.com/openbot-hub/openbot/blob/main/docs/architecture/providers.md)는 한 제공업체의 계정 사이에서 에이전트를 옮기는 계정 풀을 설명합니다. 사용 전에 해당 약관을 확인하십시오."
        ]
      },
      "overview": {
        "id": "what-is-openbot",
        "title": "OpenBot란?",
        "content": [
          "**에이전트마다 고유한 세션, 대화, 로컬 폴더가 있습니다.** 에이전트끼리 메시지를 주고받고 채널에서 작업하며 내장 브라우저를 쓰고, 원하면 컴퓨터도 제어합니다.",
          "README에는 Codex, Claude Code, Gemini 외에 Grok, OpenCode, Cursor, Cline, Copilot 등과 Agent Client Protocol을 쓰는 사용자 에이전트가 나옵니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**GitHub Releases나 웹사이트에서 운영체제에 맞는 설치 파일을 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳·내용"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 곳·내용": "[openbot.run](https://openbot.run)"
          },
          {
            "항목": "macOS",
            "받는 곳·내용": "macOS 13 이상용 DMG(Apple Silicon 또는 Intel), [릴리스](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "항목": "Windows",
            "받는 곳·내용": "Windows 10 이상 x64 설치 파일, [릴리스](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "항목": "Linux",
            "받는 곳·내용": "x64 또는 arm64 AppImage, [릴리스](https://github.com/openbot-hub/openbot/releases)"
          },
          {
            "항목": "iPhone / Android",
            "받는 곳·내용": "[App Store](https://apps.apple.com/us/app/openbot-run/id6807024266) · [Google Play](https://play.google.com/store/apps/details?id=run.openbot.mobile); 컴퓨터의 OpenBot이 필요한 동반 앱"
          },
          {
            "항목": "소스 코드",
            "받는 곳·내용": "[GitHub](https://github.com/openbot-hub/openbot)"
          },
          {
            "항목": "개인정보",
            "받는 곳·내용": "[openbot.run/privacy](https://openbot.run/privacy)"
          }
        ],
        "note": "README에 따르면 현재 Windows 릴리스는 Synthetify Labs가 서명하며 이전 버전은 서명이 없고 SmartScreen 경고가 뜰 수 있습니다. 서버 설치와 Docker 이미지도 문서화되어 있습니다. 공식 웹사이트에는 한국어 페이지가 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "설치 단계",
        "content": [
          "**앱을 설치하고 에이전트를 연결한 뒤 팀을 만듭니다.**"
        ],
        "numberedItems": [
          "[GitHub Releases](https://github.com/openbot-hub/openbot/releases)에서 내 시스템용 설치 파일을 받습니다.",
          "OpenBot을 열어 제공자의 `Download`를 선택하거나 이미 있는 에이전트 CLI를 사용합니다.",
          "제공자에 로그인하거나 로컬 모델 서버를 추가합니다.",
          "전체 권한을 원하지 않으면 각 에이전트의 **Permissions**에서 **Workspace only** 또는 **Ask first**를 선택합니다.",
          "에이전트를 더 만들고 공유 채널을 만듭니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "시스템 및 하드웨어 요구 사항",
        "content": [
          "**README는 운영체제를 안내하며 메모리나 그래픽 최소 사양은 적지 않습니다.**"
        ],
        "items": [
          "macOS 13 이상, Apple Silicon 또는 Intel.",
          "Windows 10 이상 x64.",
          "Linux x64 또는 arm64 AppImage. 원격 데스크톱에는 X11 세션이 필요합니다.",
          "로컬 모델 요구 사항은 사용하는 모델 서버에 따릅니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**내 컴퓨터의 Ollama와 LM Studio 서버를 감지하며 다른 OpenAI 호환 엔드포인트도 추가할 수 있습니다.**"
        ],
        "items": [
          "[README](https://github.com/openbot-hub/openbot#readme)에 따르면 사용자 지정 OpenAI 호환 엔드포인트를 지원합니다.",
          "Agent Client Protocol을 지원하는 사용자 에이전트를 추가할 수 있습니다.",
          "Codex나 Claude Code 같은 클라우드 에이전트는 각 제공자와 계속 통신합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**프로젝트가 설명하는 OpenBot의 기능입니다.**"
        ],
        "items": [
          "**원하는 모델.** OpenAI 호환 엔드포인트를 지원하고 로컬 Ollama, LM Studio 서버를 감지합니다.",
          "**선제 지원.** 기본으로 켜져 있어 마감 전에 질문하거나 초안을 만들며 구독이나 크레딧을 쓸 수 있습니다.",
          "**팀 작업.** 작업 책임자가 한 명인 공유 채널, 위임, 에이전트 간 메시지가 있습니다.",
          "**휴대폰 접속.** 모바일 앱은 에이전트를 실행하는 컴퓨터에 연결합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "content": [
          "**README가 소개하는 사용 방식입니다.**"
        ],
        "items": [
          "프로젝트 데모처럼 공유 채널에서 여러 에이전트와 제품 출시를 계획합니다.",
          "Mac은 `Control+Space`, Windows와 Linux는 `Ctrl+Space`로 Glide를 열어 화면의 앱에 대해 묻습니다.",
          "`/meet`과 링크로 에이전트를 Google Meet에 초대합니다. 먼저 참가자에게 받아쓰기를 알립니다.",
          "컴퓨터가 일하는 동안 iPhone이나 Android 앱으로 진행 상황을 봅니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트에 따르면 작업 폴더, 대화, 첨부 파일은 호스트 컴퓨터에 남습니다.** 로그인한 모바일 앱의 암호화 사본이 명시된 예외입니다.",
          "에이전트가 읽는 프롬프트와 파일은 해당 에이전트의 클라우드 제공자로 전송될 수 있습니다. 선택 사항인 OpenBot 계정은 로그인과 서버 데이터를 저장합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "민감한 파일이 있는 컴퓨터에서는 권한을 제한하고 백업하십시오. 법률 자문이 아닙니다."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "content": [
          "**대부분은 README와 문제 해결 안내에 나와 있습니다.**"
        ],
        "items": [
          "**모든 에이전트를 전체 권한으로 두기:** 민감한 폴더는 Permissions에서 제한합니다.",
          "**절전 중에도 예약 작업이 돌 것이라 기대:** 컴퓨터가 깨어 있고 OpenBot이 열려 있어야 합니다([문제 해결](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md)).",
          "**Ubuntu 23.10 이상이나 Debian 13에서 AppImage 종료:** `--no-sandbox` 대신 AppArmor 프로필을 설치합니다([README](https://github.com/openbot-hub/openbot#readme)).",
          "**CLI 설정이 필요하다는 메시지:** 터미널에서 `codex --version` 등으로 확인합니다([문제 해결](https://github.com/openbot-hub/openbot/blob/main/docs/TROUBLESHOOTING.md))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[AionUi](/ko/power-local-llm/aionui-review)",
            "플랫폼": "Mac, Windows, Linux, self-hosted",
            "가격 / 라이선스": "핵심 무료·유료 옵션 / Apache-2.0",
            "주요 차이": "로컬·클라우드 모델용 데스크톱 에이전트 앱"
          },
          {
            "앱": "[OpenChamber](/ko/power-local-llm/openchamber-review)",
            "플랫폼": "Mac, Windows, Linux, self-hosted",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "OpenCode 기반 코딩 에이전트 작업 공간"
          },
          {
            "앱": "[Eigent](/ko/power-local-llm/eigent-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "핵심 무료·유료 옵션 / Apache-2.0",
            "주요 차이": "파일·브라우저·터미널용 에이전트, 로그인 필요"
          },
          {
            "앱": "[T3 Code](/ko/power-local-llm/t3-code-review)",
            "플랫폼": "데스크톱, 웹, 휴대폰",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "git worktree를 쓰는 코딩 스레드"
          }
        ],
        "note": "자체 리뷰를 짧게 정리했습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenBot 계정이 필요합니까?",
            "a": "README는 계정을 선택 사항으로 설명합니다. 휴대폰 연결과 서버 설치는 로그인을 사용합니다."
          },
          {
            "q": "ChatGPT나 Claude 구독을 쓸 수 있습니까?",
            "a": "웹사이트는 Codex가 ChatGPT 구독으로, Claude Code가 Claude 구독으로 로그인한다고 설명합니다. 제공업체의 한도와 약관은 그대로 적용됩니다."
          },
          {
            "q": "OpenBot은 무료인가요?",
            "a": "[가격 페이지](https://openbot.run/pricing)에 따르면 내 컴퓨터에서의 개인·비상업적 사용은 이미 결제 중인 AI 요금제로 무료입니다. 업무용은 유료 라이선스가 필요합니다."
          },
          {
            "q": "OpenBot과 T3 Code는 어떻게 다른가요?",
            "a": "OpenBot은 채널을 공유하고 서로 메시지를 보내는 에이전트가 중심입니다. [T3 Code](/ko/power-local-llm/t3-code-review)는 git worktree를 쓰는 코딩 스레드가 중심이며 MIT 라이선스라 업무용에도 유료 라이선스가 필요 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OpenBot은 비상업적 용도로 에이전트 팀 전체를 한 앱에 두고 싶은 사람에게 어울립니다. 각 에이전트 권한은 접근하는 파일에 맞추고, 업무용이라면 라이선스 비용부터 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OpenBot README](https://github.com/openbot-hub/openbot#readme): 에이전트, 설치, 권한(2027년 1월 1일 확인)",
          "[LICENSE](https://github.com/openbot-hub/openbot/blob/main/LICENSE): PolyForm Noncommercial 1.0.0",
          "[개인정보처리방침](https://openbot.run/privacy)과 [PRIVACY.md](https://github.com/openbot-hub/openbot/blob/main/PRIVACY.md): 발행사, 데이터, 분석",
          "[요금 페이지](https://openbot.run/pricing): 개인 사용과 라이선스",
          "[릴리스](https://github.com/openbot-hub/openbot/releases): 버전 0.98.1"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AionUi](/ko/power-local-llm/aionui-review): 또 다른 데스크톱 에이전트 앱.",
          "[OpenChamber](/ko/power-local-llm/openchamber-review): 코딩 에이전트 작업 공간.",
          "[Eigent](/ko/power-local-llm/eigent-review): 파일과 브라우저용 에이전트 팀.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
