// openSkydive Review: unsigned installers, plain-text logs, local Ollama use and data flow (FeatureAppPost)
// Slug: openskydive-review
// Companion to: cua-review, usecomputer-review, open-interpreter-review, openclaw-review
// Sources (all read 2026-12-25, no hands-on testing): thinkflowlab.ai/openskydive (robots.txt allows all agents; /privacy, /about and /impressum return 404),
// the ThinkFlowLab/openSkydive GitHub repository (README, docs/privacy.md, docs/models.md, SECURITY.md, LICENSE Apache-2.0),
// release v0.3.2 published 2026-12-25 with assets and SHA256SUMS. The "10x faster" figure, the click-test numbers and the 93.5% OSWorld-Verified score are
// maker claims and are attributed, never stated as fact; the README and site comparison tables against OpenAI Skydive are deliberately not repeated.
// The operator is the ThinkFlow Lab project; no address or country on the site, in the repository privacy document or on GitHub: no HQ country, no flag.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found. No currency figures (free app, model costs depend on the provider), so no currency localisation.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://thinkflowlab.ai/openskydive/",
    "nugget": {
      "angle": "free open-source desktop agent that can run on a local model",
      "fact": "openSkydive clicks and types through your apps from a spoken or typed task and can use a local model in Ollama or LM Studio, per the README.",
      "sourceUrl": "https://github.com/ThinkFlowLab/openSkydive#readme",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "openSkydive Review: Free Desktop Agent With Local Ollama",
    "seoTitle": "openSkydive Review: Free Desktop Agent With Local Ollama",
    "intro": "openSkydive is a free desktop agent from ThinkFlow Lab: you say or type a task and it clicks and types through your apps on macOS, Windows and Linux. This review covers version 0.4.0 of 31 December 2026 and is based on the website, documentation and release notes, read on 1 January 2027.",
    "metaDescription": "openSkydive is a free open-source desktop agent that clicks and types for you, with cloud models or a local Ollama model. Installers, setup and safety.",
    "twitterDescription": "openSkydive is a free open-source desktop agent that clicks and types for you, with cloud models or a local Ollama model. Installers, setup and safety.",
    "audience": "People who want a desktop agent and want to know how it runs with a local model, what its safety modes do and what leaves the computer.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openSkydive review",
    "targetKeywords": [
      "openskydive review",
      "openskydive",
      "openskydive ollama",
      "openskydive local model",
      "openskydive mcp",
      "openskydive privacy",
      "thinkflowlab openskydive"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC",
      "Mac Studio"
    ],
    "leadAnswerBlock": "**openSkydive is a free, Apache-2.0 desktop agent for macOS, Windows and Linux: say or type a task and it clicks and types through your apps, with a cloud model or a local one in Ollama or LM Studio.** **The current release is 0.4.0 of 31 December 2026. Choose Safe mode if you want to be asked before sending, deleting or paying.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can openSkydive run with a local model?",
        "answer": "Yes, per its documentation: pick Ollama or LM Studio in Settings and model calls stay on your computer unless you enter another computer’s address. The model must accept images and call tools, and the maker reports tests with Qwen3.5 9B in Ollama.",
        "bullets": [
          "It installs from a Mac disk image, a Windows setup file or a Linux .deb package.",
          "Cloud models use your own API key, or a ChatGPT plan sign-in.",
          "Cloud voice sends speech to its provider, even with a local model.",
          "The default Normal mode asks rarely; Safe mode asks before risky steps."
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
        "label": "Before You Install openSkydive",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is openSkydive?",
        "anchor": "what-is-openskydive"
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
        "label": "How to Set Up openSkydive With Ollama",
        "anchor": "setup"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "openSkydive is a free open-source desktop agent that clicks and types through your apps from a spoken or typed task, using a cloud model or a local one."
          },
          {
            "type": "plain-terms",
            "text": "You install it, connect a model or the built-in demo, press a shortcut, and describe the task; other coding agents can also start tasks over MCP."
          }
        ],
        "items": [
          "Maintenance: version 0.4.0 was published on 31 December 2026.",
          "Setup: one installer per system; a scripted demo needs no key and clicks nothing.",
          "Models: OpenRouter, Anthropic, OpenAI, a ChatGPT plan, Google, DeepSeek, Ollama, LM Studio or another OpenAI-compatible server.",
          "Licence and price: Apache-2.0, free, no account; you pay your model provider.",
          "Maker: ThinkFlow Lab; the source code is on GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, documentation and release notes; openSkydive was not hands-on tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install openSkydive",
        "content": "**openSkydive can click and type in your apps and sends screenshots to the model provider you pick, so set its safety mode first.**",
        "items": [
          "**Safety mode:** in Normal mode, the default, it sends, runs terminal commands and moves files to the trash without asking; Safe mode asks first. Both miss some steps, so use *Ask before every click or keystroke* for a hard limit ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**Typed text is logged:** the driver’s log in `~/.computer-use/logs` keeps what the agent types, passwords included, in plain text; the app has no setting to turn it off ([privacy document](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)).",
          "**Passwords in a request** go to your model provider; type them yourself to keep them on your computer ([release notes](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)).",
          "**Installers:** the Mac build is not notarized and the Windows installer is unsigned, so verify the SHA-256 value first ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**Linux:** use an X11 session; Wayland is not supported for desktop control."
        ]
      },
      "overview": {
        "id": "what-is-openskydive",
        "title": "What Is openSkydive?",
        "content": [
          "**openSkydive is an overlay app, built with Tauri, Rust and a Python bridge, that lets a model read an app’s accessibility text and screenshots and then click and type for you.** Per the README, you press a shortcut, say or type a task, and an agent built on the openJiuwen framework carries it out; Claude Code, Codex or Cursor can also start tasks through its MCP server, which is off until you turn it on.",
          "It is published on [GitHub](https://github.com/ThinkFlowLab/openSkydive) and on [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/) by ThinkFlow Lab and presents itself as an independent open-source alternative to OpenAI Skydive. The site names no person, company address or country."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**openSkydive is downloaded as one installer per system from GitHub Releases, or built from source.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac, Apple Silicon",
            "How to get it": "[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-macOS.dmg)"
          },
          {
            "Option": "Windows (x64)",
            "How to get it": "[Setup .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Windows-setup.exe)"
          },
          {
            "Option": "Linux x64 (Debian, Ubuntu)",
            "How to get it": "[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Linux.deb)"
          },
          {
            "Option": "Checksums",
            "How to get it": "[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/SHA256SUMS)"
          },
          {
            "Option": "Website",
            "How to get it": "[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)"
          },
          {
            "Option": "Privacy document",
            "How to get it": "[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)"
          }
        ],
        "note": "Version reviewed: 0.4.0, published on 31 December 2026 per the GitHub release page. Compare each installer with SHA256SUMS before opening it. The project is free under Apache-2.0 and needs no account; you pay only your model provider."
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "content": [
          "**openSkydive needs no graphics card by default; what you need depends on the model you connect and on your system.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "macOS",
            "What the sources say": "14 or later, Apple Silicon; Accessibility and Screen Recording permissions"
          },
          {
            "Item": "Windows",
            "What the sources say": "x64, Windows 10 build 19041 or later, .NET Framework 4.8"
          },
          {
            "Item": "Linux",
            "What the sources say": "x64 Debian or Ubuntu, X11 session, Python 3.11 to 3.14"
          },
          {
            "Item": "Model",
            "What the sources say": "Must accept images and call tools"
          },
          {
            "Item": "Local model",
            "What the sources say": "Ollama or LM Studio; maker advises a 64k context in Ollama"
          },
          {
            "Item": "Source build",
            "What the sources say": "Git, uv, Rust and Node.js 22.12 or later"
          }
        ],
        "note": "The maker reports local tests with Qwen3.5 9B (about 7 GB) in Ollama on a 36 GB Mac Studio: Calculator 4 of 4 runs, a web form 2 of 4 within 130 seconds."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up openSkydive With Ollama",
        "numberedItems": [
          "**Install** from the [latest release](https://github.com/ThinkFlowLab/openSkydive/releases/latest) and verify the file against SHA256SUMS.",
          "**Pull a model** with `ollama pull qwen3.5:9b`.",
          "**Set the context to 64k** if memory allows, in the Ollama app or with `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`.",
          "**Pick Ollama** in Settings, Models, and save ([models guide](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**On a Mac,** allow Jiuwen CUA under Accessibility and Screen & System Audio Recording.",
          "**Select Safe mode** in Settings, Privacy and safety.",
          "**Try a task:** press Option+Space (Mac), Alt+Space (Windows) or Ctrl+Shift+Space (Linux) and ask it to multiply 12 by 7 in Calculator."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Listed in the README and the project’s pages.**"
        ],
        "items": [
          "**Four modes.** Act does the task, Background does it without bringing the app to the front, Dry run shows each step and clicks nothing, Guide shows you each step to do yourself.",
          "**Stop and pause.** Esc twice stops a task; touching the mouse or keyboard pauses it in Act mode.",
          "**Private mode.** The agent works in one app you pick; code written to get past its check could still reach another app.",
          "**MCP server.** Claude Code, Codex, Cursor and other clients can start tasks; it is off until you turn it on.",
          "**Voice.** Dictation, or experimental cloud voice on Mac and Windows that you can talk to during a task.",
          "**Local history.** Finished tasks are listed on your computer without screenshots."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "items": [
          "**Calculator or form check** as a first task on a test window without private data.",
          "**Quick commands** such as “scroll to Delivery dates” on Windows and Mac, without a model call, per the release notes.",
          "**File tasks** such as creating a named folder in Downloads.",
          "**Let a coding agent drive your desktop** through the MCP server."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the maker, your model provider receives your task and the screenshots and accessibility text of the apps the agent works in; with Ollama or LM Studio those calls stay on your computer unless you enter another computer’s address.** Outside Private mode the provider also gets the names of running apps, and cloud voice sends speech to the voice provider you choose.",
          "Keys are kept in the system keychain. History is a plain-text file that you can switch off, run logs are kept for 7 days, and the driver’s log with typed text stays until you delete it. The app asks GitHub for updates once a day, which you can turn off ([privacy document](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Leaving Ollama at its default context.** It is 4k on a GPU with less than 24 GB, and the agent needs far more ([models guide](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**Choosing a model without vision or tool calls.** The agent needs both.",
          "**Expecting Normal mode to ask before sending.** It does not; switch to Safe mode.",
          "**Assuming a local model keeps voice local.** Cloud voice sends speech to its provider.",
          "**Treating Dry run as free with a cloud model.** It clicks nothing, but screen content is still sent and may be billed."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People who want to try a desktop agent** with a local Ollama model on a Mac and accept an alpha project.",
          "**Developers who use Claude Code, Codex or Cursor** and want them to drive a desktop through MCP.",
          "**Windows and Linux users** looking for a free open-source overlay, as long as Linux runs an X11 session."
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
            "App": "[Cua](/power-local-llm/cua-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free tools, paid hosted plans / MIT (parts FSL-1.1-MIT)",
            "Key difference": "Open-source tools and sandboxes that let agents operate desktop apps"
          },
          {
            "App": "[usecomputer](/power-local-llm/usecomputer-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Command-line tool for screenshots, clicks and typing; no model included"
          },
          {
            "App": "[Open Interpreter](/power-local-llm/open-interpreter-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Lets a model run code and control the computer"
          },
          {
            "App": "[OpenClaw](/power-local-llm/openclaw-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Orchestration framework for agent workflows"
          }
        ],
        "note": "Competitor details change often; confirm each app’s current price, licence and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can openSkydive work without internet?",
            "a": "Yes for the model calls: with Ollama or LM Studio they stay on your computer, and typing tasks keeps voice local. The update check still contacts GitHub unless you turn it off."
          },
          {
            "q": "Does it need a ChatGPT subscription?",
            "a": "No. Use a cloud API key or a local model; signing in with a ChatGPT plan is optional, per the README."
          },
          {
            "q": "Is it safe to let it control my computer?",
            "a": "It can be used with precautions: choose Safe mode or Ask before every click or keystroke, start with Dry run, and keep private data off the screen. This is not security advice."
          },
          {
            "q": "Do the unsigned installers matter?",
            "a": "Your system may warn you when you open them, so compare each installer’s SHA-256 value with SHA256SUMS first, as the README advises."
          },
          {
            "q": "Who makes openSkydive, and what is the latest version?",
            "a": "ThinkFlow Lab makes it; the site and repository name no company address or country. The latest release is [v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0), published on 31 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "openSkydive is worth trying if you want a free, open-source desktop agent that can run on a local Ollama or LM Studio model. Start in Safe mode or Dry run, check the installer’s hash, and remember that typed text is logged in plain text. For sandboxed agents, look at Cua."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[openSkydive website](https://thinkflowlab.ai/openskydive/) — product summary, install notes and maker figures, checked 1 January 2027.",
          "[openSkydive on GitHub](https://github.com/ThinkFlowLab/openSkydive) — README, Apache-2.0 license and SECURITY.md.",
          "[Privacy document](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — what leaves the computer and what is kept locally.",
          "[Models guide](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — providers, requirements and the local-model test.",
          "[Release v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) — release notes, installers and signing status."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Cua Review](/power-local-llm/cua-review) — open-source tools that let agents operate desktop apps.",
          "[usecomputer Review](/power-local-llm/usecomputer-review) — a command-line layer for screenshots and input.",
          "[Open Interpreter Review](/power-local-llm/open-interpreter-review) — a model that runs code and controls the computer.",
          "[OpenClaw Review](/power-local-llm/openclaw-review) — an orchestration framework for agent workflows."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "openSkydive Review: Free Desktop Agent With Local Ollama",
      "description": "openSkydive is a free open-source desktop agent that clicks and types for you, with cloud models or a local Ollama model. Installers, setup and safety.",
      "url": "https://www.promptquorum.com/power-local-llm/openskydive-review",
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
        "audienceType": "People evaluating a desktop-control agent that can use local models"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "openSkydive",
          "url": "https://thinkflowlab.ai/openskydive/",
          "applicationCategory": "DeveloperApplication",
          "operatingSystem": "macOS, Windows, Linux",
          "softwareVersion": "0.4.0",
          "license": "https://www.apache.org/licenses/LICENSE-2.0",
          "offers": {
            "@type": "Offer",
            "price": 0,
            "priceCurrency": "USD"
          }
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openskydive-review"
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
          "name": "openSkydive Review",
          "item": "https://www.promptquorum.com/power-local-llm/openskydive-review"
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
    "title": "openSkydive Review: gratis Desktop-Agent mit Ollama",
    "seoTitle": "openSkydive Review: gratis Desktop-Agent mit Ollama",
    "intro": "openSkydive ist ein kostenloser Desktop-Agent von ThinkFlow Lab: Sie sprechen oder tippen eine Aufgabe, und er klickt und tippt sich unter macOS, Windows und Linux durch Ihre Apps. Diese Übersicht behandelt Version 0.4.0 vom 31. Dezember 2026 und stützt sich auf Website, Dokumentation und Release-Notizen, gelesen am 1. Januar 2027.",
    "metaDescription": "openSkydive ist ein kostenloser Open-Source-Desktop-Agent, der für Sie klickt und tippt, mit Cloud oder lokal mit Ollama. Einrichtung und Sicherheit.",
    "twitterDescription": "openSkydive ist ein kostenloser Open-Source-Desktop-Agent, der für Sie klickt und tippt, mit Cloud oder lokal mit Ollama. Einrichtung und Sicherheit.",
    "audience": "Wer einen Desktop-Agenten sucht und wissen will, wie er mit lokalem Modell läuft, was seine Sicherheitsmodi tun und was den Rechner verlässt.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openSkydive Rezension",
    "targetKeywords": [
      "openskydive rezension",
      "openskydive",
      "openskydive ollama",
      "openskydive lokales modell",
      "openskydive mcp",
      "openskydive datenschutz",
      "thinkflowlab openskydive"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC",
      "Mac Studio"
    ],
    "leadAnswerBlock": "**openSkydive ist ein kostenloser Desktop-Agent unter Apache-2.0 für macOS, Windows und Linux: Aufgabe sprechen oder tippen, und er klickt und tippt in Ihren Apps, mit einem Cloud-Modell oder lokal in Ollama oder LM Studio.** **Aktuell ist Version 0.4.0 vom 31. Dezember 2026. Wählen Sie den Safe-Modus, wenn er vor Senden, Löschen oder Zahlen fragen soll.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft openSkydive mit einem lokalen Modell?",
        "answer": "Ja, laut Dokumentation: In den Einstellungen Ollama oder LM Studio wählen, dann bleiben die Modellaufrufe auf Ihrem Rechner, sofern Sie keine Adresse eines anderen Rechners eintragen. Das Modell muss Bilder annehmen und Werkzeuge aufrufen; der Hersteller berichtet von Tests mit Qwen3.5 9B in Ollama.",
        "bullets": [
          "Installation per Mac-Disk-Image, Windows-Setup oder Linux-.deb.",
          "Cloud-Modelle nutzen Ihren API-Schlüssel oder eine ChatGPT-Anmeldung.",
          "Cloud-Sprache sendet Audio an den Anbieter, auch mit lokalem Modell.",
          "Der Standardmodus Normal fragt selten; der Safe-Modus fragt vor riskanten Schritten."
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
        "label": "Vor der Installation von openSkydive",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist openSkydive?",
        "anchor": "what-is-openskydive"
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
        "label": "openSkydive mit Ollama einrichten",
        "anchor": "setup"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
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
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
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
            "text": "openSkydive ist ein kostenloser Open-Source-Desktop-Agent, der aus einer gesprochenen oder getippten Aufgabe durch Ihre Apps klickt und tippt, mit einem Cloud-Modell oder einem lokalen."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren es, verbinden ein Modell oder die integrierte Demo, drücken ein Tastenkürzel und beschreiben die Aufgabe; andere Coding-Agenten können Aufgaben auch per MCP starten."
          }
        ],
        "items": [
          "Pflege: Version 0.4.0 erschien am 31. Dezember 2026.",
          "Einrichtung: ein Installer je System; eine Demo braucht keinen Schlüssel und klickt nichts.",
          "Modelle: OpenRouter, Anthropic, OpenAI, ChatGPT-Tarif, Google, DeepSeek, Ollama, LM Studio oder ein anderer OpenAI-kompatibler Server.",
          "Lizenz und Preis: Apache-2.0, kostenlos, ohne Konto; bezahlt wird der Modellanbieter.",
          "Hersteller: ThinkFlow Lab; der Quellcode liegt auf GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Dokumentation und Release-Notizen; openSkydive wurde nicht praktisch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von openSkydive",
        "content": "**openSkydive kann in Ihren Apps klicken und tippen und sendet Bildschirmfotos an den gewählten Anbieter; stellen Sie zuerst den Sicherheitsmodus ein.**",
        "items": [
          "**Sicherheitsmodus:** Im Standardmodus Normal sendet er, führt Terminalbefehle aus und verschiebt Dateien in den Papierkorb, ohne zu fragen; der Safe-Modus fragt vorher. Beide übersehen manches, für eine harte Grenze dient *Vor jedem Klick oder Tastendruck fragen* ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**Getippter Text wird protokolliert:** Das Treiberprotokoll in `~/.computer-use/logs` speichert Getipptes samt Passwörtern im Klartext; eine Abschaltung gibt es nicht ([Datenschutzdokument](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)).",
          "**Passwörter in der Anfrage** gehen an Ihren Modellanbieter; selbst eingeben, wenn sie auf dem Rechner bleiben sollen ([Release-Notizen](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)).",
          "**Installer:** Der Mac-Build ist nicht notarisiert, der Windows-Installer unsigniert; zuerst den SHA-256-Wert prüfen ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**Linux:** Nutzen Sie eine X11-Sitzung; unter Wayland wird die Desktop-Steuerung nicht unterstützt."
        ]
      },
      "overview": {
        "id": "what-is-openskydive",
        "title": "Was ist openSkydive?",
        "content": [
          "**openSkydive ist eine Overlay-App, gebaut mit Tauri, Rust und einer Python-Brücke, mit der ein Modell den Zugänglichkeitstext und Bildschirmfotos einer App liest und dann für Sie klickt und tippt.** Laut README drücken Sie ein Tastenkürzel, sprechen oder tippen eine Aufgabe, und ein auf dem openJiuwen-Framework aufbauender Agent führt sie aus; auch Claude Code, Codex oder Cursor können Aufgaben über den MCP-Server starten, der ausgeschaltet ist, bis Sie ihn aktivieren.",
          "ThinkFlow Lab veröffentlicht es auf [GitHub](https://github.com/ThinkFlowLab/openSkydive) und [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/) als unabhängige Open-Source-Alternative zu OpenAI Skydive. Die Website nennt weder Person noch Firmenadresse noch Land."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**openSkydive wird als ein Installer pro System von GitHub Releases geladen oder aus dem Quellcode gebaut.**"
        ],
        "columns": [
          "Option",
          "Bezugsquelle"
        ],
        "rows": [
          {
            "Option": "Mac, Apple Silicon",
            "Bezugsquelle": "[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-macOS.dmg)"
          },
          {
            "Option": "Windows (x64)",
            "Bezugsquelle": "[Setup-.exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Windows-setup.exe)"
          },
          {
            "Option": "Linux x64 (Debian, Ubuntu)",
            "Bezugsquelle": "[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Linux.deb)"
          },
          {
            "Option": "Prüfsummen",
            "Bezugsquelle": "[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/SHA256SUMS)"
          },
          {
            "Option": "Website",
            "Bezugsquelle": "[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)"
          },
          {
            "Option": "Datenschutzdokument",
            "Bezugsquelle": "[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)"
          },
          {
            "Option": "Quellcode",
            "Bezugsquelle": "[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)"
          }
        ],
        "note": "Geprüfte Version: 0.4.0, laut GitHub-Release-Seite am 31. Dezember 2026 veröffentlicht. Vergleichen Sie jeden Installer vor dem Öffnen mit SHA256SUMS. Das Projekt ist unter Apache-2.0 kostenlos und braucht kein Konto; Sie bezahlen nur den Modellanbieter."
      },
      "requirements": {
        "id": "requirements",
        "title": "Das brauchen Sie",
        "content": [
          "**openSkydive braucht standardmäßig keine Grafikkarte; was Sie brauchen, hängt vom verbundenen Modell und Ihrem System ab.**"
        ],
        "columns": [
          "Punkt",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Punkt": "macOS",
            "Das sagen die Quellen": "14 oder neuer, Apple Silicon; Rechte für Bedienungshilfen und Bildschirmaufnahme"
          },
          {
            "Punkt": "Windows",
            "Das sagen die Quellen": "x64, Windows 10 ab Build 19041, .NET Framework 4.8"
          },
          {
            "Punkt": "Linux",
            "Das sagen die Quellen": "x64 Debian oder Ubuntu, X11-Sitzung, Python 3.11 bis 3.14"
          },
          {
            "Punkt": "Modell",
            "Das sagen die Quellen": "Muss Bilder annehmen und Werkzeuge aufrufen"
          },
          {
            "Punkt": "Lokales Modell",
            "Das sagen die Quellen": "Ollama oder LM Studio; Hersteller rät in Ollama zu 64k Kontext"
          },
          {
            "Punkt": "Quellcode-Build",
            "Das sagen die Quellen": "Git, uv, Rust und Node.js ab 22.12"
          }
        ],
        "note": "Der Hersteller berichtet von lokalen Tests mit Qwen3.5 9B (ca. 7 GB) in Ollama auf einem Mac Studio mit 36 GB: Rechner 4 von 4 Läufen, Webformular 2 von 4 innerhalb von 130 Sekunden."
      },
      "setup": {
        "id": "setup",
        "title": "openSkydive mit Ollama einrichten",
        "numberedItems": [
          "**Installieren** aus dem [neuesten Release](https://github.com/ThinkFlowLab/openSkydive/releases/latest) und Datei mit SHA256SUMS prüfen.",
          "**Modell laden** mit `ollama pull qwen3.5:9b`.",
          "**Kontext auf 64k setzen,** wenn der Speicher reicht, in der Ollama-App oder mit `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`.",
          "**Ollama wählen** unter Einstellungen, Modelle, und speichern ([Modellanleitung](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**Am Mac** Jiuwen CUA für Bedienungshilfen und Bildschirmaufnahme freigeben.",
          "**Safe-Modus wählen** unter Einstellungen, Datenschutz und Sicherheit.",
          "**Testaufgabe:** Option+Leertaste (Mac), Alt+Leertaste (Windows) oder Strg+Umschalt+Leertaste (Linux) und im Rechner 12 mal 7 rechnen lassen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Im README und auf den Projektseiten aufgeführt.**"
        ],
        "items": [
          "**Vier Modi.** Act führt aus, Background ohne die App nach vorn zu holen, Dry run zeigt Schritte und klickt nichts, Guide zeigt, was Sie selbst tun.",
          "**Stoppen und Pausieren.** Zweimal Esc stoppt; Maus oder Tastatur berühren pausiert im Act-Modus.",
          "**Private-Modus.** Der Agent arbeitet in einer gewählten App; gezielt dagegen geschriebener Code könnte eine andere erreichen.",
          "**MCP-Server.** Claude Code, Codex, Cursor und andere Clients starten Aufgaben; standardmäßig aus.",
          "**Sprache.** Diktat oder experimentelle Cloud-Stimme auf Mac und Windows, mit der Sie während der Aufgabe sprechen.",
          "**Lokaler Verlauf.** Erledigte Aufgaben stehen ohne Screenshots auf Ihrem Rechner."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Rechner oder Formular** als erste Aufgabe in einem Testfenster ohne private Daten.",
          "**Schnellbefehle** wie Scrollen zu einem Abschnitt unter Windows und Mac ohne Modellaufruf, laut Release-Notizen (Englisch und Chinesisch).",
          "**Dateiaufgaben** wie einen benannten Ordner in Downloads anlegen.",
          "**Einen Coding-Agenten den Desktop steuern lassen** über den MCP-Server."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Hersteller erhält Ihr Modellanbieter die Aufgabe sowie Screenshots und Bedienungshilfen-Text der bearbeiteten Apps; mit Ollama oder LM Studio bleiben die Aufrufe auf Ihrem Rechner, sofern Sie keine fremde Adresse eintragen.** Außerhalb des Private-Modus erhält er auch die Namen laufender Apps, und Cloud-Sprache sendet Audio an den gewählten Sprachanbieter.",
          "Schlüssel liegen im Schlüsselbund des Systems. Der Verlauf ist eine abschaltbare Klartextdatei, Laufprotokolle bleiben 7 Tage, das Treiberprotokoll mit Getipptem bleibt, bis Sie es löschen. Die App fragt einmal täglich bei GitHub nach Updates, abschaltbar ([Datenschutzdokument](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Ollama mit Standardkontext lassen.** Bei unter 24 GB Grafikspeicher sind es 4k, der Agent braucht weit mehr ([Modellanleitung](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**Ein Modell ohne Bildeingabe oder Werkzeugaufrufe wählen.** Beides ist nötig.",
          "**Erwarten, dass Normal vor dem Senden fragt.** Tut er nicht; auf Safe umstellen.",
          "**Glauben, ein lokales Modell halte auch die Stimme lokal.** Cloud-Sprache sendet Audio an den Anbieter.",
          "**Dry run mit Cloud-Modell für kostenlos halten.** Es klickt nichts, sendet aber Bildschirminhalte und kann berechnet werden."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Menschen, die einen Desktop-Agenten ausprobieren möchten**, mit lokalem Ollama-Modell auf einem Mac und bereit für ein Alpha-Projekt.",
          "**Entwickler, die Claude Code, Codex oder Cursor nutzen** und diese per MCP einen Desktop bedienen lassen wollen.",
          "**Windows- und Linux-Nutzer**, die ein kostenloses Open-Source-Overlay suchen, sofern Linux eine X11-Sitzung hat."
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
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[Cua](/de/power-local-llm/cua-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Werkzeuge kostenlos, gehostete Tarife kostenpflichtig / MIT (Teile FSL-1.1-MIT)",
            "Wesentlicher Unterschied": "Open-Source-Werkzeuge und Sandboxes, mit denen Agenten Desktop-Apps bedienen"
          },
          {
            "App": "[usecomputer](/de/power-local-llm/usecomputer-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Kommandozeilenwerkzeug für Bildschirmfotos, Klicks und Eingaben; ohne Modell"
          },
          {
            "App": "[Open Interpreter](/de/power-local-llm/open-interpreter-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wesentlicher Unterschied": "Lässt ein Modell Code ausführen und den Computer steuern"
          },
          {
            "App": "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Orchestrierungs-Framework für Agent-Workflows"
          }
        ],
        "note": "Angaben zu Alternativen ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen auf den jeweiligen Seiten."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Läuft openSkydive ohne Internet?",
            "a": "Für die Modellaufrufe ja: Mit Ollama oder LM Studio bleiben sie auf Ihrem Rechner, und getippte Aufgaben halten die Sprache lokal. Die Updateprüfung fragt weiter bei GitHub an, sofern nicht abgeschaltet."
          },
          {
            "q": "Braucht es ein ChatGPT-Abo?",
            "a": "Nein. Nutzen Sie einen Cloud-API-Schlüssel oder ein lokales Modell; die Anmeldung mit einem ChatGPT-Tarif ist laut README optional."
          },
          {
            "q": "Ist es sicher, es meinen Rechner steuern zu lassen?",
            "a": "Mit Vorsichtsmaßnahmen nutzbar: Safe-Modus oder Nachfrage vor jedem Klick wählen, mit Dry run beginnen und private Daten vom Bildschirm fernhalten. Das ist keine Sicherheitsberatung."
          },
          {
            "q": "Spielen die unsignierten Installer eine Rolle?",
            "a": "Das System kann beim Öffnen warnen; vergleichen Sie deshalb wie im README den SHA-256-Wert mit SHA256SUMS."
          },
          {
            "q": "Wer entwickelt openSkydive, und welche Version ist aktuell?",
            "a": "ThinkFlow Lab; Website und Repository nennen keine Firmenadresse und kein Land. Aktuell ist [v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) vom 31. Dezember 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "openSkydive lohnt einen Versuch, wenn Sie einen kostenlosen, quelloffenen Desktop-Agenten wollen, der mit einem lokalen Ollama- oder LM-Studio-Modell läuft. Beginnen Sie im Safe-Modus oder mit Dry run, prüfen Sie den Hash des Installers und denken Sie daran, dass Getipptes im Klartext protokolliert wird. Für Agenten in Sandboxes lohnt ein Blick auf Cua."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[openSkydive-Website](https://thinkflowlab.ai/openskydive/) — Produktüberblick, Installationshinweise und Herstellerwerte, geprüft am 1. Januar 2027.",
          "[openSkydive auf GitHub](https://github.com/ThinkFlowLab/openSkydive) — README, Apache-2.0-Lizenz und SECURITY.md.",
          "[Datenschutzdokument](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — was den Rechner verlässt und was lokal gespeichert bleibt.",
          "[Modellanleitung](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — Anbieter, Anforderungen und der Test mit lokalem Modell.",
          "[Release v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) — Release-Notizen, Installer und Signaturstatus."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Cua-Rezension](/de/power-local-llm/cua-review) — Open-Source-Werkzeuge, mit denen Agenten Desktop-Apps bedienen.",
          "[usecomputer-Rezension](/de/power-local-llm/usecomputer-review) — eine Kommandozeilenschicht für Bildschirmfotos und Eingaben.",
          "[Open-Interpreter-Rezension](/de/power-local-llm/open-interpreter-review) — ein Modell, das Code ausführt und den Computer steuert.",
          "[OpenClaw-Rezension](/de/power-local-llm/openclaw-review) — ein Orchestrierungs-Framework für Agent-Workflows."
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
    "title": "openSkydive Review: agente de escritorio gratis con Ollama",
    "seoTitle": "openSkydive Review: agente de escritorio gratis con Ollama",
    "intro": "openSkydive es un agente de escritorio gratuito de ThinkFlow Lab: dices o escribes una tarea y hace clic y teclea en tus apps de macOS, Windows y Linux. Este análisis cubre la versión 0.4.0 del 31 de diciembre de 2026 y se basa en la web, la documentación y las notas de versión, leídas el 1 de enero de 2027.",
    "metaDescription": "openSkydive es un agente de escritorio gratuito y de código abierto que hace clic y escribe por ti, con la nube u Ollama local. Instalación y seguridad.",
    "twitterDescription": "openSkydive es un agente de escritorio gratuito y de código abierto que hace clic y escribe por ti, con la nube u Ollama local. Instalación y seguridad.",
    "audience": "Para quien busca un agente de escritorio y quiere saber cómo funciona con un modelo local, qué hacen sus modos de seguridad y qué sale del equipo.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de openSkydive",
    "targetKeywords": [
      "reseña openskydive",
      "openskydive",
      "openskydive ollama",
      "openskydive modelo local",
      "openskydive mcp",
      "openskydive privacidad",
      "thinkflowlab openskydive"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC",
      "Mac Studio"
    ],
    "leadAnswerBlock": "**openSkydive es un agente de escritorio gratuito con licencia Apache-2.0 para macOS, Windows y Linux: di o escribe una tarea y hace clic y teclea en tus apps, con un modelo en la nube o local en Ollama o LM Studio.** **La versión actual es la 0.4.0 del 31 de diciembre de 2026. Elige el modo Safe si quieres que pregunte antes de enviar, borrar o pagar.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿openSkydive funciona con un modelo local?",
        "answer": "Sí, según su documentación: elige Ollama o LM Studio en Ajustes y las llamadas al modelo se quedan en tu equipo salvo que indiques la dirección de otro. El modelo debe aceptar imágenes y llamar a herramientas; el creador informa de pruebas con Qwen3.5 9B en Ollama.",
        "bullets": [
          "Se instala con imagen de disco para Mac, instalador de Windows o paquete .deb de Linux.",
          "Los modelos en la nube usan tu clave de API o el inicio de sesión de ChatGPT.",
          "La voz en la nube envía el audio a su proveedor, incluso con modelo local.",
          "El modo Normal, por defecto, pregunta poco; Safe pregunta antes de pasos arriesgados."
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
        "label": "Antes de instalar openSkydive",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es openSkydive?",
        "anchor": "what-is-openskydive"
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
        "label": "Cómo instalar openSkydive con Ollama",
        "anchor": "setup"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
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
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "openSkydive es un agente de escritorio de código abierto y gratuito que hace clic y teclea en tus apps a partir de una tarea hablada o escrita, con un modelo en la nube o uno local."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas, conectas un modelo o la demostración integrada, pulsas un atajo y describes la tarea; otros agentes de programación también pueden lanzar tareas por MCP."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.4.0 se publicó el 31 de diciembre de 2026.",
          "Instalación: un instalador por sistema; una demo sin clave no hace clic en nada.",
          "Modelos: OpenRouter, Anthropic, OpenAI, plan de ChatGPT, Google, DeepSeek, Ollama, LM Studio u otro servidor compatible con OpenAI.",
          "Licencia y precio: Apache-2.0, gratis, sin cuenta; pagas al proveedor del modelo.",
          "Creador: ThinkFlow Lab; el código está en GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, la documentación y las notas de versión; no se ha probado openSkydive de forma práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar openSkydive",
        "content": "**openSkydive puede hacer clic y escribir en tus apps y envía capturas al proveedor que elijas, así que configura primero su modo de seguridad.**",
        "items": [
          "**Modo de seguridad:** en el modo Normal, por defecto, envía, ejecuta comandos de terminal y mueve archivos a la papelera sin preguntar; Safe pregunta antes. Ambos pasan algo por alto: *Preguntar antes de cada clic o pulsación* marca un límite firme ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**El texto escrito queda registrado:** el registro del controlador en `~/.computer-use/logs` guarda en texto plano lo que teclea el agente, contraseñas incluidas; no hay ajuste para desactivarlo ([documento de privacidad](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)).",
          "**Las contraseñas en una petición** van a tu proveedor del modelo; escríbelas tú si deben quedarse en el equipo ([notas de versión](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)).",
          "**Instaladores:** la versión de Mac no está notarizada y el instalador de Windows no está firmado; comprueba antes el SHA-256 ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**Linux:** usa una sesión X11; el control del escritorio en Wayland no está disponible."
        ]
      },
      "overview": {
        "id": "what-is-openskydive",
        "title": "¿Qué es openSkydive?",
        "content": [
          "**openSkydive es una app superpuesta, creada con Tauri, Rust y un puente en Python, con la que un modelo lee el texto de accesibilidad y las capturas de una app y luego hace clic y teclea por ti.** Según el README, pulsas un atajo, dices o escribes una tarea y un agente basado en el marco openJiuwen la ejecuta; Claude Code, Codex o Cursor también pueden lanzar tareas mediante su servidor MCP, desactivado hasta que lo actives.",
          "ThinkFlow Lab lo publica en [GitHub](https://github.com/ThinkFlowLab/openSkydive) y [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/) como alternativa independiente de código abierto a OpenAI Skydive. La web no nombra a ninguna persona, dirección de empresa ni país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**openSkydive se descarga como un instalador por sistema desde GitHub Releases, o se compila desde el código fuente.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Mac, Apple Silicon",
            "Cómo conseguirlo": "[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-macOS.dmg)"
          },
          {
            "Opción": "Windows (x64)",
            "Cómo conseguirlo": "[Instalador .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Windows-setup.exe)"
          },
          {
            "Opción": "Linux x64 (Debian, Ubuntu)",
            "Cómo conseguirlo": "[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Linux.deb)"
          },
          {
            "Opción": "Sumas de verificación",
            "Cómo conseguirlo": "[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/SHA256SUMS)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)"
          },
          {
            "Opción": "Documento de privacidad",
            "Cómo conseguirlo": "[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)"
          }
        ],
        "note": "Versión analizada: 0.4.0, publicada el 31 de diciembre de 2026 según la página de GitHub. Compara cada instalador con SHA256SUMS antes de abrirlo. El proyecto es gratuito con Apache-2.0 y no requiere cuenta; solo pagas al proveedor del modelo."
      },
      "requirements": {
        "id": "requirements",
        "title": "Qué necesitas",
        "content": [
          "**openSkydive no necesita tarjeta gráfica por defecto; lo que necesites depende del modelo que conectes y de tu sistema.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "macOS",
            "Lo que dicen las fuentes": "14 o posterior, Apple Silicon; permisos de Accesibilidad y Grabación de pantalla"
          },
          {
            "Elemento": "Windows",
            "Lo que dicen las fuentes": "x64, Windows 10 compilación 19041 o posterior, .NET Framework 4.8"
          },
          {
            "Elemento": "Linux",
            "Lo que dicen las fuentes": "x64 Debian o Ubuntu, sesión X11, Python 3.11 a 3.14"
          },
          {
            "Elemento": "Modelo",
            "Lo que dicen las fuentes": "Debe aceptar imágenes y llamar a herramientas"
          },
          {
            "Elemento": "Modelo local",
            "Lo que dicen las fuentes": "Ollama o LM Studio; el creador aconseja 64k de contexto en Ollama"
          },
          {
            "Elemento": "Compilación",
            "Lo que dicen las fuentes": "Git, uv, Rust y Node.js 22.12 o posterior"
          }
        ],
        "note": "El creador informa de pruebas locales con Qwen3.5 9B (unos 7 GB) en Ollama en un Mac Studio de 36 GB: calculadora 4 de 4 veces, formulario web 2 de 4 en 130 segundos."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar openSkydive con Ollama",
        "numberedItems": [
          "**Instala** la [última versión](https://github.com/ThinkFlowLab/openSkydive/releases/latest) y verifica el archivo con SHA256SUMS.",
          "**Descarga un modelo** con `ollama pull qwen3.5:9b`.",
          "**Pon el contexto en 64k** si la memoria alcanza, en la app de Ollama o con `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`.",
          "**Elige Ollama** en Ajustes, Modelos, y guarda ([guía de modelos](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**En Mac,** permite Jiuwen CUA en Accesibilidad y Grabación de pantalla.",
          "**Activa el modo Safe** en Ajustes, Privacidad y seguridad.",
          "**Prueba una tarea:** Opción+Espacio (Mac), Alt+Espacio (Windows) o Ctrl+Mayús+Espacio (Linux) y pide 12 × 7 en la calculadora."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Funciones que figuran en el README y en las páginas del proyecto.**"
        ],
        "items": [
          "**Cuatro modos.** Act hace la tarea, Background sin traer la app al frente, Dry run muestra los pasos sin hacer clic, Guide te indica qué hacer.",
          "**Parar y pausar.** Pulsar Esc dos veces detiene; tocar ratón o teclado pausa en modo Act.",
          "**Modo privado.** El agente trabaja en una sola app elegida; un código pensado para saltarse el control podría alcanzar otra.",
          "**Servidor MCP.** Claude Code, Codex, Cursor y otros clientes lanzan tareas; desactivado por defecto.",
          "**Voz.** Dictado o voz en la nube experimental en Mac y Windows para hablar durante la tarea.",
          "**Historial local.** Las tareas terminadas quedan en tu equipo, sin capturas."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "items": [
          "**Calculadora o formulario** como primera tarea en una ventana de prueba sin datos privados.",
          "**Órdenes rápidas** como desplazarse hasta un apartado en Windows y Mac sin llamar al modelo, según las notas de versión (inglés y chino).",
          "**Tareas con archivos,** como crear una carpeta con nombre en Descargas.",
          "**Dejar que un agente de código maneje el escritorio** con el servidor MCP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el creador, tu proveedor del modelo recibe la tarea y las capturas y el texto de accesibilidad de las apps en uso; con Ollama o LM Studio esas llamadas se quedan en tu equipo salvo que indiques otra dirección.** Fuera del modo privado también recibe los nombres de las apps abiertas, y la voz en la nube envía el audio al proveedor elegido.",
          "Las claves se guardan en el llavero del sistema. El historial es un archivo de texto que puedes desactivar, los registros de ejecución duran 7 días y el registro del controlador con lo escrito permanece hasta que lo borres. La app consulta GitHub una vez al día por actualizaciones, desactivable ([documento de privacidad](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Dejar el contexto por defecto de Ollama.** Es de 4k con menos de 24 GB de memoria gráfica y el agente necesita mucho más ([guía de modelos](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**Elegir un modelo sin visión o sin llamadas a herramientas.** Hacen falta ambas.",
          "**Esperar que el modo Normal pregunte antes de enviar.** No lo hace; cambia a Safe.",
          "**Creer que un modelo local también mantiene la voz local.** La voz en la nube envía el audio a su proveedor.",
          "**Pensar que Dry run es gratis con un modelo en la nube.** No hace clic, pero envía el contenido de pantalla y puede cobrarse."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Personas que quieren probar un agente de escritorio** con un modelo Ollama local en un Mac y aceptan un proyecto en alfa.",
          "**Desarrolladores que usan Claude Code, Codex o Cursor** y quieren que manejen un escritorio por MCP.",
          "**Usuarios de Windows y Linux** que buscan una capa gratuita de código abierto, siempre que Linux ejecute una sesión X11."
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
            "App": "[Cua](/es/power-local-llm/cua-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Herramientas gratuitas, planes alojados de pago / MIT (partes FSL-1.1-MIT)",
            "Diferencia clave": "Herramientas de código abierto y sandboxes para que los agentes manejen apps de escritorio"
          },
          {
            "App": "[usecomputer](/es/power-local-llm/usecomputer-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Herramienta de línea de comandos para capturas, clics y escritura; sin modelo incluido"
          },
          {
            "App": "[Open Interpreter](/es/power-local-llm/open-interpreter-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Deja que un modelo ejecute código y controle el equipo"
          },
          {
            "App": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Marco de orquestación para flujos de trabajo de agentes"
          }
        ],
        "note": "Los datos de las alternativas cambian a menudo; confirma precio, licencia y plataformas en cada sitio."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿openSkydive funciona sin internet?",
            "a": "Para las llamadas al modelo, sí: con Ollama o LM Studio se quedan en tu equipo, y escribir la tarea mantiene la voz local. La búsqueda de actualizaciones sigue contactando con GitHub si no la desactivas."
          },
          {
            "q": "¿Necesita suscripción a ChatGPT?",
            "a": "No. Usa una clave de API en la nube o un modelo local; iniciar sesión con un plan de ChatGPT es opcional, según el README."
          },
          {
            "q": "¿Es seguro dejar que controle mi ordenador?",
            "a": "Puede usarse con precauciones: modo Safe o preguntar antes de cada clic, empezar con Dry run y sin datos privados en pantalla. Esto no es asesoramiento de seguridad."
          },
          {
            "q": "¿Importan los instaladores sin firma?",
            "a": "El sistema puede avisar al abrirlos; compara antes el SHA-256 con SHA256SUMS, como aconseja el README."
          },
          {
            "q": "¿Quién crea openSkydive y cuál es la última versión?",
            "a": "ThinkFlow Lab; ni la web ni el repositorio indican dirección de empresa o país. La última es la [v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) del 31 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Merece la pena probar openSkydive si quieres un agente de escritorio gratuito y de código abierto que funcione con un modelo local de Ollama o LM Studio. Empieza en modo Safe o Dry run, comprueba el hash del instalador y recuerda que lo escrito se registra en texto plano. Para agentes en sandbox, mira Cua."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de openSkydive](https://thinkflowlab.ai/openskydive/) — resumen del producto, notas de instalación y cifras del creador, consultado el 1 de enero de 2027.",
          "[openSkydive en GitHub](https://github.com/ThinkFlowLab/openSkydive) — README, licencia Apache-2.0 y SECURITY.md.",
          "[Documento de privacidad](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — qué sale del equipo y qué se guarda en local.",
          "[Guía de modelos](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — proveedores, requisitos y la prueba con modelo local.",
          "[Versión v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) — notas de versión, instaladores y estado de firma."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Cua](/es/power-local-llm/cua-review) — herramientas de código abierto para que los agentes manejen apps de escritorio.",
          "[Reseña de usecomputer](/es/power-local-llm/usecomputer-review) — una capa de línea de comandos para capturas y entradas.",
          "[Reseña de Open Interpreter](/es/power-local-llm/open-interpreter-review) — un modelo que ejecuta código y controla el equipo.",
          "[Reseña de OpenClaw](/es/power-local-llm/openclaw-review) — un marco de orquestación para flujos de trabajo de agentes."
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
    "title": "openSkydive Review : agent de bureau gratuit avec Ollama",
    "seoTitle": "openSkydive Review : agent de bureau gratuit avec Ollama",
    "intro": "openSkydive est un agent de bureau gratuit de ThinkFlow Lab : vous dictez ou saisissez une tâche et il clique et tape dans vos applications sous macOS, Windows et Linux. Cet article porte sur la version 0.4.0 du 31 décembre 2026 et s’appuie sur le site, la documentation et les notes de version lus le 1er janvier 2027.",
    "metaDescription": "openSkydive est un agent de bureau libre et gratuit qui clique et tape pour vous, avec modèles cloud ou Ollama en local. Installation, sécurité et limites.",
    "twitterDescription": "openSkydive est un agent de bureau libre et gratuit qui clique et tape pour vous, avec modèles cloud ou Ollama en local. Installation, sécurité et limites.",
    "audience": "Pour qui cherche un agent de bureau et veut savoir comment il fonctionne avec un modèle local, ce que font ses modes de sécurité et ce qui quitte l’ordinateur.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis openSkydive",
    "targetKeywords": [
      "avis openskydive",
      "openskydive",
      "openskydive ollama",
      "openskydive modèle local",
      "openskydive mcp",
      "openskydive confidentialité",
      "thinkflowlab openskydive"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC",
      "Mac Studio"
    ],
    "leadAnswerBlock": "**openSkydive est un agent de bureau gratuit sous licence Apache-2.0 pour macOS, Windows et Linux : dictez ou saisissez une tâche et il clique et tape dans vos applications, avec un modèle cloud ou local via Ollama ou LM Studio.** **La version actuelle est la 0.4.0 du 31 décembre 2026. Choisissez le mode Safe pour être consulté avant un envoi, une suppression ou un paiement.**",
    "quickAnswerTop": {
      "fr": {
        "question": "openSkydive fonctionne-t-il avec un modèle local ?",
        "answer": "Oui, d’après sa documentation : choisissez Ollama ou LM Studio dans les réglages et les appels au modèle restent sur votre ordinateur, sauf si vous saisissez l’adresse d’une autre machine. Le modèle doit accepter les images et appeler des outils ; l’éditeur rapporte des essais avec Qwen3.5 9B dans Ollama.",
        "bullets": [
          "Installation par image disque Mac, programme Windows ou paquet .deb Linux.",
          "Les modèles cloud utilisent votre clé d’API ou une connexion ChatGPT.",
          "La voix cloud envoie la parole à son fournisseur, même avec un modèle local.",
          "Le mode Normal, par défaut, demande rarement ; le mode Safe demande avant les étapes à risque."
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
        "label": "Avant d’installer openSkydive",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce qu’openSkydive ?",
        "anchor": "what-is-openskydive"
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
        "label": "Installer openSkydive avec Ollama",
        "anchor": "setup"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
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
        "label": "À qui il s’adresse",
        "anchor": "who-should-use"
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
            "text": "openSkydive est un agent de bureau open source gratuit qui clique et tape dans vos applications à partir d’une tâche dictée ou saisie, avec un modèle cloud ou local."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez, connectez un modèle ou la démo intégrée, appuyez sur un raccourci et décrivez la tâche ; d’autres agents de programmation peuvent aussi lancer des tâches via MCP."
          }
        ],
        "items": [
          "Maintenance : la version 0.4.0 a été publiée le 31 décembre 2026.",
          "Installation : un installateur par système ; une démo sans clé ne clique sur rien.",
          "Modèles : OpenRouter, Anthropic, OpenAI, forfait ChatGPT, Google, DeepSeek, Ollama, LM Studio ou autre serveur compatible OpenAI.",
          "Licence et prix : Apache-2.0, gratuit, sans compte ; vous payez le fournisseur du modèle.",
          "Éditeur : ThinkFlow Lab ; le code source est sur GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, la documentation et les notes de version ; openSkydive n’a pas été essayé en pratique."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer openSkydive",
        "content": "**openSkydive peut cliquer et saisir dans vos applications et envoie des captures au fournisseur choisi : réglez d’abord son mode de sécurité.**",
        "items": [
          "**Mode de sécurité :** en mode Normal, par défaut, il envoie, exécute des commandes de terminal et met des fichiers à la corbeille sans demander ; le mode Safe demande d’abord. Les deux en manquent certaines : *Demander avant chaque clic ou frappe* fixe une limite stricte ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**Le texte saisi est journalisé :** le journal du pilote dans `~/.computer-use/logs` conserve en clair ce que l’agent tape, mots de passe compris ; aucun réglage ne le désactive ([document de confidentialité](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)).",
          "**Les mots de passe dans une demande** partent chez le fournisseur du modèle ; saisissez-les vous-même pour les garder sur la machine ([notes de version](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)).",
          "**Installateurs :** la version Mac n’est pas notarisée et l’installateur Windows n’est pas signé ; vérifiez d’abord l’empreinte SHA-256 ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**Linux :** utilisez une session X11 ; le contrôle du bureau sous Wayland n’est pas pris en charge."
        ]
      },
      "overview": {
        "id": "what-is-openskydive",
        "title": "Qu’est-ce qu’openSkydive ?",
        "content": [
          "**openSkydive est une app en surimpression, construite avec Tauri, Rust et un pont Python, qui laisse un modèle lire le texte d’accessibilité et les captures d’une app, puis cliquer et taper à votre place.** Selon le README, vous appuyez sur un raccourci, dites ou saisissez une tâche et un agent construit sur le cadre openJiuwen l’exécute ; Claude Code, Codex ou Cursor peuvent aussi lancer des tâches via son serveur MCP, désactivé tant que vous ne l’activez pas.",
          "ThinkFlow Lab le publie sur [GitHub](https://github.com/ThinkFlowLab/openSkydive) et [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/) comme alternative open source indépendante à OpenAI Skydive. Le site ne nomme ni personne, ni adresse d’entreprise, ni pays."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**openSkydive se télécharge sous forme d’un installateur par système depuis GitHub Releases, ou se compile depuis les sources.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac, Apple Silicon",
            "Comment l’obtenir": "[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-macOS.dmg)"
          },
          {
            "Option": "Windows (x64)",
            "Comment l’obtenir": "[Installateur .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Windows-setup.exe)"
          },
          {
            "Option": "Linux x64 (Debian, Ubuntu)",
            "Comment l’obtenir": "[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Linux.deb)"
          },
          {
            "Option": "Sommes de contrôle",
            "Comment l’obtenir": "[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/SHA256SUMS)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)"
          },
          {
            "Option": "Document de confidentialité",
            "Comment l’obtenir": "[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)"
          }
        ],
        "note": "Version étudiée : 0.4.0, publiée le 31 décembre 2026 d’après la page GitHub. Comparez chaque installateur avec SHA256SUMS avant de l’ouvrir. Le projet est gratuit sous Apache-2.0, sans compte ; vous ne payez que le fournisseur du modèle."
      },
      "requirements": {
        "id": "requirements",
        "title": "Ce qu’il vous faut",
        "content": [
          "**openSkydive n’exige pas de carte graphique par défaut ; ce qu’il vous faut dépend du modèle connecté et de votre système.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "macOS",
            "Ce que disent les sources": "14 ou plus récent, Apple Silicon ; autorisations Accessibilité et Enregistrement d’écran"
          },
          {
            "Élément": "Windows",
            "Ce que disent les sources": "x64, Windows 10 build 19041 ou plus, .NET Framework 4.8"
          },
          {
            "Élément": "Linux",
            "Ce que disent les sources": "x64 Debian ou Ubuntu, session X11, Python 3.11 à 3.14"
          },
          {
            "Élément": "Modèle",
            "Ce que disent les sources": "Doit accepter les images et appeler des outils"
          },
          {
            "Élément": "Modèle local",
            "Ce que disent les sources": "Ollama ou LM Studio ; l’éditeur conseille un contexte de 64k dans Ollama"
          },
          {
            "Élément": "Compilation",
            "Ce que disent les sources": "Git, uv, Rust et Node.js 22.12 ou plus"
          }
        ],
        "note": "L’éditeur rapporte des essais locaux avec Qwen3.5 9B (environ 7 Go) dans Ollama sur un Mac Studio de 36 Go : calculatrice 4 fois sur 4, formulaire web 2 fois sur 4 en 130 secondes."
      },
      "setup": {
        "id": "setup",
        "title": "Installer openSkydive avec Ollama",
        "numberedItems": [
          "**Installez** la [dernière version](https://github.com/ThinkFlowLab/openSkydive/releases/latest) et vérifiez le fichier avec SHA256SUMS.",
          "**Téléchargez un modèle** avec `ollama pull qwen3.5:9b`.",
          "**Réglez le contexte à 64k** si la mémoire le permet, dans l’app Ollama ou avec `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`.",
          "**Choisissez Ollama** dans Réglages, Modèles, puis enregistrez ([guide des modèles](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**Sur Mac,** autorisez Jiuwen CUA dans Accessibilité et Enregistrement de l’écran.",
          "**Activez le mode Safe** dans Réglages, Confidentialité et sécurité.",
          "**Essayez une tâche :** Option+Espace (Mac), Alt+Espace (Windows) ou Ctrl+Maj+Espace (Linux), puis demandez 12 × 7 dans la calculatrice."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Fonctions indiquées dans le README et sur les pages du projet.**"
        ],
        "items": [
          "**Quatre modes.** Act exécute, Background sans amener l’app au premier plan, Dry run montre les étapes sans cliquer, Guide vous indique quoi faire.",
          "**Arrêt et pause.** Deux fois Échap arrête ; toucher la souris ou le clavier met en pause en mode Act.",
          "**Mode privé.** L’agent travaille dans une seule application choisie ; un code conçu pour contourner le contrôle pourrait en atteindre une autre.",
          "**Serveur MCP.** Claude Code, Codex, Cursor et d’autres clients lancent des tâches ; désactivé par défaut.",
          "**Voix.** Dictée, ou voix cloud expérimentale sur Mac et Windows pour parler pendant la tâche.",
          "**Historique local.** Les tâches terminées sont listées sur votre ordinateur, sans captures."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "items": [
          "**Calculatrice ou formulaire** comme première tâche, dans une fenêtre d’essai sans données privées.",
          "**Commandes rapides** comme faire défiler jusqu’à une rubrique sous Windows et Mac sans appel au modèle, selon les notes de version (anglais et chinois).",
          "**Tâches de fichiers,** par exemple créer un dossier nommé dans Téléchargements.",
          "**Laisser un agent de code piloter le bureau** via le serveur MCP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon l’éditeur, le fournisseur du modèle reçoit la tâche ainsi que les captures et le texte d’accessibilité des applications utilisées ; avec Ollama ou LM Studio, ces appels restent sur votre ordinateur, sauf adresse d’une autre machine.** Hors mode privé, il reçoit aussi les noms des applications ouvertes, et la voix cloud envoie la parole au fournisseur vocal choisi.",
          "Les clés sont gardées dans le trousseau du système. L’historique est un fichier texte désactivable, les journaux d’exécution sont conservés 7 jours, et le journal du pilote avec le texte saisi reste jusqu’à suppression. L’app interroge GitHub une fois par jour pour les mises à jour, désactivable ([document de confidentialité](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Garder le contexte par défaut d’Ollama.** Il est de 4k avec moins de 24 Go de mémoire graphique, l’agent a besoin de bien plus ([guide des modèles](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**Choisir un modèle sans vision ni appel d’outils.** Les deux sont nécessaires.",
          "**Croire que le mode Normal demande avant d’envoyer.** Ce n’est pas le cas ; passez en mode Safe.",
          "**Penser qu’un modèle local garde aussi la voix en local.** La voix cloud envoie la parole à son fournisseur.",
          "**Croire Dry run gratuit avec un modèle cloud.** Il ne clique pas, mais envoie le contenu de l’écran et peut être facturé."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les personnes qui veulent essayer un agent de bureau** avec un modèle Ollama local sur un Mac et acceptent un projet en alpha.",
          "**Les développeurs qui utilisent Claude Code, Codex ou Cursor** et veulent qu’ils pilotent un bureau via MCP.",
          "**Les utilisateurs de Windows et Linux** qui cherchent une surcouche open source gratuite, tant que Linux tourne en session X11."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "App": "[Cua](/fr/power-local-llm/cua-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Outils gratuits, offres hébergées payantes / MIT (parties FSL-1.1-MIT)",
            "Différence clé": "Outils open source et bacs à sable pour que les agents pilotent des applications de bureau"
          },
          {
            "App": "[usecomputer](/fr/power-local-llm/usecomputer-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Outil en ligne de commande pour captures, clics et saisie ; aucun modèle inclus"
          },
          {
            "App": "[Open Interpreter](/fr/power-local-llm/open-interpreter-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Laisse un modèle exécuter du code et contrôler l’ordinateur"
          },
          {
            "App": "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Cadre d’orchestration pour des flux de travail d’agents"
          }
        ],
        "note": "Les données sur les alternatives changent souvent ; vérifiez prix, licence et plateformes sur chaque site."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "openSkydive fonctionne-t-il sans internet ?",
            "a": "Pour les appels au modèle, oui : avec Ollama ou LM Studio ils restent sur votre ordinateur, et taper la tâche garde la voix en local. La recherche de mises à jour contacte encore GitHub sauf désactivation."
          },
          {
            "q": "Faut-il un abonnement ChatGPT ?",
            "a": "Non. Utilisez une clé d’API cloud ou un modèle local ; la connexion avec un forfait ChatGPT est facultative, selon le README."
          },
          {
            "q": "Est-il sûr de le laisser contrôler mon ordinateur ?",
            "a": "Il s’utilise avec des précautions : mode Safe ou demande avant chaque clic, essai en Dry run, et aucune donnée privée à l’écran. Ceci n’est pas un conseil de sécurité."
          },
          {
            "q": "Les installateurs non signés posent-ils problème ?",
            "a": "Le système peut avertir à l’ouverture ; comparez d’abord l’empreinte SHA-256 avec SHA256SUMS, comme le conseille le README."
          },
          {
            "q": "Qui développe openSkydive et quelle est la dernière version ?",
            "a": "ThinkFlow Lab ; ni le site ni le dépôt ne donnent d’adresse d’entreprise ou de pays. La dernière version est la [v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) du 31 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "openSkydive vaut un essai si vous voulez un agent de bureau libre et gratuit qui fonctionne avec un modèle local Ollama ou LM Studio. Commencez en mode Safe ou Dry run, vérifiez l’empreinte de l’installateur et gardez en tête que le texte saisi est journalisé en clair. Pour des agents en bac à sable, voyez Cua."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’openSkydive](https://thinkflowlab.ai/openskydive/) — présentation du produit, notes d’installation et chiffres de l’éditeur, consultés le 1er janvier 2027.",
          "[openSkydive sur GitHub](https://github.com/ThinkFlowLab/openSkydive) — README, licence Apache-2.0 et SECURITY.md.",
          "[Document de confidentialité](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — ce qui quitte l’ordinateur et ce qui reste en local.",
          "[Guide des modèles](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — fournisseurs, prérequis et test avec un modèle local.",
          "[Version v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) — notes de version, installateurs et état de la signature."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Cua](/fr/power-local-llm/cua-review) — des outils open source pour que les agents pilotent des applications de bureau.",
          "[Avis sur usecomputer](/fr/power-local-llm/usecomputer-review) — une couche en ligne de commande pour captures et saisies.",
          "[Avis sur Open Interpreter](/fr/power-local-llm/open-interpreter-review) — un modèle qui exécute du code et contrôle l’ordinateur.",
          "[Avis sur OpenClaw](/fr/power-local-llm/openclaw-review) — un cadre d’orchestration pour des flux de travail d’agents."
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
    "title": "openSkydiveレビュー：Ollama対応の無料AI",
    "seoTitle": "openSkydiveレビュー：Ollama対応の無料AI",
    "intro": "openSkydiveはThinkFlow Labの無料デスクトップエージェントです。作業を話すか入力すると、macOS・Windows・Linuxのアプリを操作します。本記事は2026年12月31日公開のバージョン0.4.0を対象に、2027年1月1日に確認した公式サイト、ドキュメント、リリースノートに基づきます。",
    "metaDescription": "openSkydiveは代わりにクリックと入力をする無料のオープンソースAI。Ollama接続と安全設定を解説。",
    "twitterDescription": "openSkydiveは代わりにクリックと入力をする無料のオープンソースAI。Ollama接続と安全設定を解説。",
    "audience": "デスクトップエージェントを探し、ローカルモデルでの動き方、安全モード、端末の外に出る情報を知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openSkydive レビュー",
    "targetKeywords": [
      "openskydive レビュー",
      "openskydive",
      "openskydive ollama",
      "openskydive ローカルモデル",
      "openskydive mcp",
      "openskydive プライバシー",
      "thinkflowlab openskydive"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC",
      "Mac Studio"
    ],
    "leadAnswerBlock": "**openSkydiveはmacOS・Windows・Linux向けの無料デスクトップエージェント（Apache-2.0）です。作業を話すか入力すると、クラウドモデルやOllama、LM Studioのローカルモデルでアプリを操作します。** **最新版は2026年12月31日公開の0.4.0です。送信・削除・支払いの前に確認してほしい場合はSafeモードを選びます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "openSkydiveはローカルモデルで動きますか？",
        "answer": "ドキュメントによると動きます。設定でOllamaかLM Studioを選ぶと、別のマシンのアドレスを入れない限りモデル呼び出しは端末内に留まります。画像入力とツール呼び出しに対応したモデルが必要で、開発元はOllamaのQwen3.5 9Bでの試験を報告しています。",
        "bullets": [
          "Macはディスクイメージ、Windowsはセットアップ、Linuxは.debで導入します。",
          "クラウドモデルは自分のAPIキーかChatGPTのサインインを使います。",
          "クラウド音声は、ローカルモデルでも音声を事業者に送ります。",
          "既定のNormalモードはほとんど確認しません。Safeモードは危険な操作の前に確認します。"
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
        "label": "openSkydiveをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "openSkydiveとは",
        "anchor": "what-is-openskydive"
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
        "label": "OllamaでopenSkydiveを使う手順",
        "anchor": "setup"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "よくあるミス",
        "anchor": "common-mistakes"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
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
            "text": "openSkydiveは、音声または文字で伝えた作業をアプリ上のクリックと入力で実行する無料のオープンソースのデスクトップエージェントで、クラウドモデルもローカルモデルも使えます。"
          },
          {
            "type": "plain-terms",
            "text": "インストールし、モデルか内蔵デモを接続してショートカットを押し、作業を伝えます。ほかのコーディングエージェントもMCP経由で作業を開始できます。"
          }
        ],
        "items": [
          "保守状況：バージョン0.4.0は2026年12月31日公開です。",
          "導入：OSごとにインストーラーがあります。デモはキー不要で何もクリックしません。",
          "モデル：OpenRouter、Anthropic、OpenAI、ChatGPTプラン、Google、DeepSeek、Ollama、LM Studio、その他のOpenAI互換サーバー。",
          "ライセンスと料金：Apache-2.0、無料、アカウント不要。支払いはモデル事業者へ。",
          "開発元：ThinkFlow Lab。ソースコードはGitHubで公開されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、ドキュメント、リリースノートに基づきます。openSkydiveは実機で検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "openSkydiveをインストールする前に",
        "content": "**openSkydiveはアプリをクリック・入力で操作し、画面の画像を選んだ事業者に送ります。まず安全モードを設定してください。**",
        "items": [
          "**安全モード：**既定のNormalモードは送信、ターミナルコマンドの実行、ゴミ箱への移動を確認なしで行います。Safeモードは事前に確認します。どちらも見落としがあるため、確実に止めるには「毎回のクリックや入力の前に確認」を使います（[README](https://github.com/ThinkFlowLab/openSkydive#readme)）。",
          "**入力内容は記録されます：**`~/.computer-use/logs`のドライバーログには、エージェントが入力した内容（パスワードを含む）が平文で残り、停止する設定はありません（[プライバシー文書](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)）。",
          "**依頼文に含めたパスワード**はモデル事業者に送られます。端末に留めるなら自分で入力してください（[リリースノート](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)）。",
          "**インストーラー：**Mac版は公証されておらず、Windows版は未署名です。先にSHA-256値を確認します（[README](https://github.com/ThinkFlowLab/openSkydive#readme)）。",
          "**Linux：**X11セッションを使います。Waylandでのデスクトップ操作には対応していません。"
        ]
      },
      "overview": {
        "id": "what-is-openskydive",
        "title": "openSkydiveとは",
        "content": [
          "**openSkydiveは、Tauri、Rust、Pythonブリッジで作られたオーバーレイ型アプリで、モデルがアプリのアクセシビリティ情報とスクリーンショットを読み取り、代わりにクリックと入力を行います。** READMEによると、ショートカットを押して作業を話すか入力すると、openJiuwenフレームワーク上に作られたエージェントが実行します。Claude Code、Codex、CursorもMCPサーバー経由で作業を開始できますが、MCPサーバーは有効にするまでオフです。",
          "ThinkFlow Labが[GitHub](https://github.com/ThinkFlowLab/openSkydive)と[thinkflowlab.ai](https://thinkflowlab.ai/openskydive/)で公開しており、OpenAI Skydiveの独立したオープンソース代替を名乗っています。サイトは個人名も会社所在地も国も挙げていません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**openSkydiveはGitHub Releasesからシステムごとのインストーラーをダウンロードするか、ソースからビルドして使います。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Mac（Apple Silicon）",
            "入手方法": "[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-macOS.dmg)"
          },
          {
            "項目": "Windows（x64）",
            "入手方法": "[セットアップ.exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Windows-setup.exe)"
          },
          {
            "項目": "Linux x64（Debian、Ubuntu）",
            "入手方法": "[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Linux.deb)"
          },
          {
            "項目": "チェックサム",
            "入手方法": "[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/SHA256SUMS)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)"
          },
          {
            "項目": "プライバシー文書",
            "入手方法": "[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)"
          }
        ],
        "note": "対象バージョンは、GitHubのリリースページによると2026年12月31日公開の0.4.0です。開く前に各インストーラーをSHA256SUMSと照合してください。Apache-2.0で無料、アカウント不要で、支払いはモデル事業者のみです。"
      },
      "requirements": {
        "id": "requirements",
        "title": "必要な環境",
        "content": [
          "**openSkydiveは初期設定ではグラフィックスカードを必要としません。必要なものは接続するモデルとお使いのシステムによって変わります。**"
        ],
        "columns": [
          "項目",
          "情報源の記述"
        ],
        "rows": [
          {
            "項目": "macOS",
            "情報源の記述": "14以降、Apple Silicon。アクセシビリティと画面収録の許可"
          },
          {
            "項目": "Windows",
            "情報源の記述": "x64、Windows 10 ビルド19041以降、.NET Framework 4.8"
          },
          {
            "項目": "Linux",
            "情報源の記述": "x64のDebianまたはUbuntu、X11セッション、Python 3.11〜3.14"
          },
          {
            "項目": "モデル",
            "情報源の記述": "画像を受け取りツールを呼び出せること"
          },
          {
            "項目": "ローカルモデル",
            "情報源の記述": "OllamaまたはLM Studio。開発元はOllamaで64kのコンテキストを推奨"
          },
          {
            "項目": "ソースビルド",
            "情報源の記述": "Git、uv、Rust、Node.js 22.12以降"
          }
        ],
        "note": "開発元は、36GBのMac StudioでOllamaのQwen3.5 9B（約7GB）を使ったローカル試験を報告しています。電卓は4回中4回、Webフォームは130秒以内に4回中2回成功しました。"
      },
      "setup": {
        "id": "setup",
        "title": "OllamaでopenSkydiveを使う手順",
        "numberedItems": [
          "**[最新リリース](https://github.com/ThinkFlowLab/openSkydive/releases/latest)から導入し、**SHA256SUMSでファイルを確認します。",
          "**モデルを取得：**`ollama pull qwen3.5:9b`。",
          "**コンテキストを64kに**（メモリが許せば）。Ollamaアプリか`OLLAMA_CONTEXT_LENGTH=64000 ollama serve`で設定します。",
          "**設定のModelsでOllamaを選び、**保存します（[モデルガイド](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)）。",
          "**Macでは**アクセシビリティと画面収録でJiuwen CUAを許可します。",
          "**Safeモードを選択：**設定のプライバシーと安全の項目です。",
          "**試す：**Option+Space（Mac）、Alt+Space（Windows）、Ctrl+Shift+Space（Linux）を押し、電卓で12×7を依頼します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**READMEとプロジェクトのページに記載の機能です。**"
        ],
        "items": [
          "**4つのモード。**Actは実行、Backgroundはアプリを前面に出さず実行、Dry runはクリックせず手順表示、Guideは手順を案内します。",
          "**停止と一時停止。**Escを2回で停止。Actモードではマウスやキーに触れると一時停止します。",
          "**プライベートモード。**指定した1つのアプリ内で作業します。確認をすり抜けるコードは他アプリに届く可能性があります。",
          "**MCPサーバー。**Claude Code、Codex、Cursorなどからタスクを開始できます。初期状態はオフです。",
          "**音声。**ディクテーション、またはMacとWindowsの実験的クラウド音声で作業中に話せます。",
          "**ローカル履歴。**完了した作業はスクリーンショットなしで端末に記録されます。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "items": [
          "**最初の作業に電卓やフォーム：**個人データのないテスト画面で行います。",
          "**クイックコマンド：**WindowsとMacでは特定の項目までのスクロールなどをモデル呼び出しなしで実行します（リリースノートによる、英語と中国語）。",
          "**ファイル操作：**ダウンロード内に名前付きフォルダを作るなど。",
          "**コーディングエージェントにデスクトップを操作させる：**MCPサーバー経由です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発元によると、モデル事業者は依頼内容と、操作中アプリのスクリーンショットおよびアクセシビリティ情報を受け取ります。OllamaやLM Studioでは、別のアドレスを指定しない限り端末内に留まります。**プライベートモード以外では起動中アプリ名も送られ、クラウド音声は選んだ音声事業者に送られます。",
          "キーはシステムのキーチェーンに保存されます。履歴はオフにできる平文ファイル、実行ログは7日間保存、入力内容を含むドライバーログは削除するまで残ります。更新確認は1日1回GitHubに問い合わせ、オフにできます（[プライバシー文書](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるミス",
        "items": [
          "**Ollamaのコンテキストを既定のままにする。**グラフィックメモリ24GB未満では4kで、エージェントには足りません（[モデルガイド](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)）。",
          "**画像入力やツール呼び出しのないモデルを選ぶ。**両方必要です。",
          "**Normalモードが送信前に確認すると思う。**確認しません。Safeに切り替えます。",
          "**ローカルモデルなら音声も端末内だと思う。**クラウド音声は事業者に送られます。",
          "**クラウドモデルのDry runを無料だと思う。**クリックはしませんが画面内容は送られ、課金される場合があります。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**デスクトップエージェントを試したい人**。MacのローカルOllamaモデルで、アルファ版のプロジェクトを許容できる場合。",
          "**Claude Code、Codex、Cursorを使う開発者**で、MCP経由でデスクトップを操作させたい人。",
          "**WindowsやLinuxのユーザー**で、無料のオープンソースのオーバーレイを探していて、LinuxがX11セッションの人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "料金／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Cua](/ja/power-local-llm/cua-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "ツールは無料、ホスト型は有料／MIT（一部FSL-1.1-MIT）",
            "主な違い": "エージェントがデスクトップアプリを操作するためのオープンソースのツールとサンドボックス"
          },
          {
            "アプリ": "[usecomputer](/ja/power-local-llm/usecomputer-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "無料／MIT",
            "主な違い": "スクリーンショット、クリック、入力のためのコマンドラインツール。モデルは含まれない"
          },
          {
            "アプリ": "[Open Interpreter](/ja/power-local-llm/open-interpreter-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "無料／Apache-2.0",
            "主な違い": "モデルにコードを実行させ、コンピューターを操作させる"
          },
          {
            "アプリ": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "無料／MIT",
            "主な違い": "エージェントのワークフロー向けオーケストレーションフレームワーク"
          }
        ],
        "note": "代替ツールの情報は変わりやすいため、料金・ライセンス・対応OSは各公式ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "openSkydiveはインターネットなしで使えますか？",
            "a": "モデル呼び出しは可能です。OllamaやLM Studioなら端末内に留まり、文字入力なら音声も送りません。更新確認はオフにしない限りGitHubに接続します。"
          },
          {
            "q": "ChatGPTの契約は必要ですか？",
            "a": "不要です。クラウドのAPIキーかローカルモデルを使えます。READMEによるとChatGPTプランでのサインインは任意です。"
          },
          {
            "q": "パソコンを操作させても安全ですか？",
            "a": "対策をして使えます。Safeモードか毎回確認を選び、Dry runから始め、画面に個人データを出さないでください。これはセキュリティ助言ではありません。"
          },
          {
            "q": "未署名のインストーラーは問題ですか？",
            "a": "開くときに警告が出る場合があります。READMEの案内どおり、先にSHA-256値をSHA256SUMSと照合してください。"
          },
          {
            "q": "開発元と最新版は？",
            "a": "ThinkFlow Labです。サイトもリポジトリも会社所在地や国を示していません。最新版は2026年12月31日公開の[v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "ローカルのOllamaやLM Studioで動く、無料のオープンソースのデスクトップエージェントを求めるなら、openSkydiveは試す価値があります。SafeモードかDry runから始め、インストーラーのハッシュを確認し、入力内容が平文で記録される点に注意してください。サンドボックス型ならCuaも検討できます。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[openSkydive公式サイト](https://thinkflowlab.ai/openskydive/) — 製品概要、インストール案内、開発元の数値。2027年1月1日に確認。",
          "[GitHubのopenSkydive](https://github.com/ThinkFlowLab/openSkydive) — README、Apache-2.0ライセンス、SECURITY.md。",
          "[プライバシー文書](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — 端末の外へ出るものとローカルに残るもの。",
          "[モデルガイド](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — 事業者、要件、ローカルモデルのテスト。",
          "[リリースv0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) — リリースノート、インストーラー、署名の状況。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Cuaレビュー](/ja/power-local-llm/cua-review) — エージェントにデスクトップアプリを操作させるオープンソースのツール。",
          "[usecomputerレビュー](/ja/power-local-llm/usecomputer-review) — スクリーンショットと入力のためのコマンドライン層。",
          "[Open Interpreterレビュー](/ja/power-local-llm/open-interpreter-review) — コードを実行しコンピューターを操作するモデル。",
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — エージェントのワークフロー向けオーケストレーションフレームワーク。"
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
    "title": "openSkydive Review: agente de desktop grátis com Ollama",
    "seoTitle": "openSkydive Review: agente de desktop grátis com Ollama",
    "intro": "O openSkydive é um agente de desktop gratuito da ThinkFlow Lab: você fala ou digita uma tarefa e ele clica e digita nos seus apps no macOS, Windows e Linux. Esta análise cobre a versão 0.4.0 de 31 de dezembro de 2026 e se baseia no site, na documentação e nas notas de versão, lidos em 1º de janeiro de 2027.",
    "metaDescription": "openSkydive é um agente de desktop gratuito e de código aberto que clica e digita por você, com modelos na nuvem ou Ollama local. Instalação e segurança.",
    "twitterDescription": "openSkydive é um agente de desktop gratuito e de código aberto que clica e digita por você, com modelos na nuvem ou Ollama local. Instalação e segurança.",
    "audience": "Para quem procura um agente de desktop e quer saber como ele roda com um modelo local, o que fazem os modos de segurança e o que sai do computador.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do openSkydive",
    "targetKeywords": [
      "análise openskydive",
      "openskydive",
      "openskydive ollama",
      "openskydive modelo local",
      "openskydive mcp",
      "openskydive privacidade",
      "thinkflowlab openskydive"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC",
      "Mac Studio"
    ],
    "leadAnswerBlock": "**O openSkydive é um agente de desktop gratuito, sob licença Apache-2.0, para macOS, Windows e Linux: fale ou digite uma tarefa e ele clica e digita nos seus apps, com um modelo na nuvem ou local no Ollama ou LM Studio.** **A versão atual é a 0.4.0 de 31 de dezembro de 2026. Escolha o modo Safe se quiser ser consultado antes de enviar, apagar ou pagar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O openSkydive roda com um modelo local?",
        "answer": "Sim, segundo a documentação: escolha Ollama ou LM Studio nas configurações e as chamadas ao modelo ficam no seu computador, a menos que informe o endereço de outro. O modelo precisa aceitar imagens e chamar ferramentas; o criador relata testes com Qwen3.5 9B no Ollama.",
        "bullets": [
          "Instala por imagem de disco no Mac, instalador no Windows ou pacote .deb no Linux.",
          "Modelos na nuvem usam sua chave de API ou o login do ChatGPT.",
          "A voz na nuvem envia o áudio ao provedor, mesmo com modelo local.",
          "O modo Normal, padrão, pergunta pouco; o Safe pergunta antes de passos arriscados."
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
        "label": "Antes de instalar o openSkydive",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o openSkydive?",
        "anchor": "what-is-openskydive"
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
        "label": "Como instalar o openSkydive com Ollama",
        "anchor": "setup"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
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
        "label": "Para quem serve",
        "anchor": "who-should-use"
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
            "text": "O openSkydive é um agente de desktop de código aberto e gratuito que clica e digita nos seus apps a partir de uma tarefa falada ou digitada, com um modelo na nuvem ou local."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala, conecta um modelo ou a demonstração integrada, aperta um atalho e descreve a tarefa; outros agentes de programação também podem iniciar tarefas por MCP."
          }
        ],
        "items": [
          "Manutenção: a versão 0.4.0 foi publicada em 31 de dezembro de 2026.",
          "Instalação: um instalador por sistema; uma demo sem chave não clica em nada.",
          "Modelos: OpenRouter, Anthropic, OpenAI, plano ChatGPT, Google, DeepSeek, Ollama, LM Studio ou outro servidor compatível com OpenAI.",
          "Licença e preço: Apache-2.0, grátis, sem conta; você paga o provedor do modelo.",
          "Criador: ThinkFlow Lab; o código está no GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, na documentação e nas notas de versão; o openSkydive não foi testado na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o openSkydive",
        "content": "**O openSkydive pode clicar e digitar nos seus apps e envia capturas ao provedor escolhido, então configure primeiro o modo de segurança.**",
        "items": [
          "**Modo de segurança:** no modo Normal, padrão, ele envia, executa comandos de terminal e move arquivos para a lixeira sem perguntar; o Safe pergunta antes. Ambos deixam passar algo: *Perguntar antes de cada clique ou tecla* é o limite firme ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**O texto digitado é registrado:** o log do driver em `~/.computer-use/logs` guarda em texto puro o que o agente digita, inclusive senhas; não há opção para desligar ([documento de privacidade](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)).",
          "**Senhas em um pedido** vão para o provedor do modelo; digite-as você mesmo para ficarem no computador ([notas de versão](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)).",
          "**Instaladores:** a versão de Mac não é notarizada e o instalador do Windows não é assinado; confira antes o SHA-256 ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**Linux:** use uma sessão X11; o controle do desktop no Wayland não é suportado."
        ]
      },
      "overview": {
        "id": "what-is-openskydive",
        "title": "O que é o openSkydive?",
        "content": [
          "**O openSkydive é um app de sobreposição, feito com Tauri, Rust e uma ponte em Python, com o qual um modelo lê o texto de acessibilidade e as capturas de um app e depois clica e digita por você.** Segundo o README, você aperta um atalho, fala ou digita uma tarefa e um agente construído sobre o framework openJiuwen a executa; Claude Code, Codex ou Cursor também podem iniciar tarefas pelo servidor MCP, que fica desligado até você ativá-lo.",
          "A ThinkFlow Lab publica o projeto no [GitHub](https://github.com/ThinkFlowLab/openSkydive) e em [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/) como alternativa independente de código aberto ao OpenAI Skydive. O site não cita pessoa, endereço de empresa nem país."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O openSkydive é baixado como um instalador por sistema no GitHub Releases, ou compilado a partir do código-fonte.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac, Apple Silicon",
            "Como obter": "[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-macOS.dmg)"
          },
          {
            "Opção": "Windows (x64)",
            "Como obter": "[Instalador .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Windows-setup.exe)"
          },
          {
            "Opção": "Linux x64 (Debian, Ubuntu)",
            "Como obter": "[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Linux.deb)"
          },
          {
            "Opção": "Somas de verificação",
            "Como obter": "[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/SHA256SUMS)"
          },
          {
            "Opção": "Site",
            "Como obter": "[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)"
          },
          {
            "Opção": "Documento de privacidade",
            "Como obter": "[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)"
          }
        ],
        "note": "Versão analisada: 0.4.0, publicada em 31 de dezembro de 2026 segundo a página do GitHub. Compare cada instalador com SHA256SUMS antes de abrir. O projeto é gratuito sob Apache-2.0 e não exige conta; você paga só o provedor do modelo."
      },
      "requirements": {
        "id": "requirements",
        "title": "O que você precisa",
        "content": [
          "**O openSkydive não exige placa de vídeo por padrão; o que você precisa depende do modelo conectado e do seu sistema.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "macOS",
            "O que dizem as fontes": "14 ou posterior, Apple Silicon; permissões de Acessibilidade e Gravação de Tela"
          },
          {
            "Item": "Windows",
            "O que dizem as fontes": "x64, Windows 10 build 19041 ou posterior, .NET Framework 4.8"
          },
          {
            "Item": "Linux",
            "O que dizem as fontes": "x64 Debian ou Ubuntu, sessão X11, Python 3.11 a 3.14"
          },
          {
            "Item": "Modelo",
            "O que dizem as fontes": "Precisa aceitar imagens e chamar ferramentas"
          },
          {
            "Item": "Modelo local",
            "O que dizem as fontes": "Ollama ou LM Studio; o criador aconselha contexto de 64k no Ollama"
          },
          {
            "Item": "Compilação",
            "O que dizem as fontes": "Git, uv, Rust e Node.js 22.12 ou posterior"
          }
        ],
        "note": "O criador relata testes locais com Qwen3.5 9B (cerca de 7 GB) no Ollama em um Mac Studio de 36 GB: calculadora 4 de 4 vezes, formulário web 2 de 4 em até 130 segundos."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o openSkydive com Ollama",
        "numberedItems": [
          "**Instale** pela [versão mais recente](https://github.com/ThinkFlowLab/openSkydive/releases/latest) e confira o arquivo com SHA256SUMS.",
          "**Baixe um modelo** com `ollama pull qwen3.5:9b`.",
          "**Ajuste o contexto para 64k** se a memória permitir, no app do Ollama ou com `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`.",
          "**Escolha Ollama** em Configurações, Modelos, e salve ([guia de modelos](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**No Mac,** permita o Jiuwen CUA em Acessibilidade e Gravação de Tela.",
          "**Selecione o modo Safe** em Configurações, Privacidade e segurança.",
          "**Teste uma tarefa:** Option+Espaço (Mac), Alt+Espaço (Windows) ou Ctrl+Shift+Espaço (Linux) e peça 12 × 7 na calculadora."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Recursos listados no README e nas páginas do projeto.**"
        ],
        "items": [
          "**Quatro modos.** Act executa, Background sem trazer o app à frente, Dry run mostra os passos sem clicar, Guide indica o que você deve fazer.",
          "**Parar e pausar.** Apertar Esc duas vezes para; tocar mouse ou teclado pausa no modo Act.",
          "**Modo privado.** O agente trabalha em um app escolhido; código feito para burlar a verificação ainda poderia alcançar outro.",
          "**Servidor MCP.** Claude Code, Codex, Cursor e outros clientes iniciam tarefas; desligado por padrão.",
          "**Voz.** Ditado ou voz na nuvem experimental em Mac e Windows para falar durante a tarefa.",
          "**Histórico local.** Tarefas concluídas ficam no seu computador, sem capturas."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "items": [
          "**Calculadora ou formulário** como primeira tarefa em uma janela de teste sem dados privados.",
          "**Comandos rápidos** como rolar até uma seção no Windows e no Mac sem chamar o modelo, segundo as notas de versão (inglês e chinês).",
          "**Tarefas com arquivos,** como criar uma pasta nomeada em Downloads.",
          "**Deixar um agente de código controlar o desktop** pelo servidor MCP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o criador, o provedor do modelo recebe a tarefa e as capturas e o texto de acessibilidade dos apps em uso; com Ollama ou LM Studio essas chamadas ficam no seu computador, a menos que informe outro endereço.** Fora do modo privado ele também recebe os nomes dos apps abertos, e a voz na nuvem envia o áudio ao provedor escolhido.",
          "As chaves ficam no chaveiro do sistema. O histórico é um arquivo de texto que pode ser desligado, os logs de execução duram 7 dias e o log do driver com o que foi digitado fica até você apagar. O app consulta o GitHub uma vez por dia por atualizações, o que pode ser desligado ([documento de privacidade](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Manter o contexto padrão do Ollama.** São 4k com menos de 24 GB de memória de vídeo, e o agente precisa de muito mais ([guia de modelos](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**Escolher um modelo sem visão ou sem chamada de ferramentas.** Precisa de ambos.",
          "**Esperar que o modo Normal pergunte antes de enviar.** Não pergunta; troque para Safe.",
          "**Achar que um modelo local também mantém a voz local.** A voz na nuvem envia o áudio ao provedor.",
          "**Achar o Dry run grátis com modelo na nuvem.** Não clica, mas envia o conteúdo da tela e pode ser cobrado."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Pessoas que querem experimentar um agente de desktop** com um modelo Ollama local em um Mac e aceitam um projeto em alfa.",
          "**Desenvolvedores que usam Claude Code, Codex ou Cursor** e querem que eles operem um desktop por MCP.",
          "**Usuários de Windows e Linux** que procuram uma camada gratuita de código aberto, desde que o Linux rode uma sessão X11."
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
            "App": "[Cua](/pt/power-local-llm/cua-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Ferramentas gratuitas, planos hospedados pagos / MIT (partes FSL-1.1-MIT)",
            "Diferença principal": "Ferramentas de código aberto e sandboxes para agentes operarem apps de desktop"
          },
          {
            "App": "[usecomputer](/pt/power-local-llm/usecomputer-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Ferramenta de linha de comando para capturas, cliques e digitação; sem modelo incluído"
          },
          {
            "App": "[Open Interpreter](/pt/power-local-llm/open-interpreter-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Deixa um modelo executar código e controlar o computador"
          },
          {
            "App": "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Framework de orquestração para fluxos de trabalho de agentes"
          }
        ],
        "note": "Os dados das alternativas mudam com frequência; confirme preço, licença e plataformas em cada site."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O openSkydive funciona sem internet?",
            "a": "Para as chamadas ao modelo, sim: com Ollama ou LM Studio elas ficam no seu computador, e digitar a tarefa mantém a voz local. A checagem de atualizações ainda contata o GitHub se não for desligada."
          },
          {
            "q": "Precisa de assinatura do ChatGPT?",
            "a": "Não. Use uma chave de API na nuvem ou um modelo local; entrar com um plano ChatGPT é opcional, segundo o README."
          },
          {
            "q": "É seguro deixar que controle meu computador?",
            "a": "Pode ser usado com cuidados: modo Safe ou perguntar antes de cada clique, começar com Dry run e sem dados privados na tela. Isto não é aconselhamento de segurança."
          },
          {
            "q": "Os instaladores sem assinatura importam?",
            "a": "O sistema pode avisar ao abrir; compare antes o SHA-256 com SHA256SUMS, como o README aconselha."
          },
          {
            "q": "Quem faz o openSkydive e qual a versão mais recente?",
            "a": "ThinkFlow Lab; nem o site nem o repositório informam endereço de empresa ou país. A mais recente é a [v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0), de 31 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Vale a pena experimentar o openSkydive se você quer um agente de desktop gratuito e de código aberto que roda com um modelo local do Ollama ou LM Studio. Comece no modo Safe ou em Dry run, confira o hash do instalador e lembre que o que é digitado fica registrado em texto puro. Para agentes em sandbox, veja o Cua."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do openSkydive](https://thinkflowlab.ai/openskydive/) — resumo do produto, notas de instalação e números do criador, consultado em 1º de janeiro de 2027.",
          "[openSkydive no GitHub](https://github.com/ThinkFlowLab/openSkydive) — README, licença Apache-2.0 e SECURITY.md.",
          "[Documento de privacidade](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — o que sai do computador e o que fica guardado localmente.",
          "[Guia de modelos](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — provedores, requisitos e o teste com modelo local.",
          "[Versão v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) — notas de versão, instaladores e situação da assinatura."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Cua](/pt/power-local-llm/cua-review) — ferramentas de código aberto para agentes operarem apps de desktop.",
          "[Análise do usecomputer](/pt/power-local-llm/usecomputer-review) — uma camada de linha de comando para capturas e entradas.",
          "[Análise do Open Interpreter](/pt/power-local-llm/open-interpreter-review) — um modelo que executa código e controla o computador.",
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — um framework de orquestração para fluxos de trabalho de agentes."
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
    "title": "مراجعة openSkydive: وكيل سطح مكتب مجاني مع Ollama",
    "seoTitle": "مراجعة openSkydive: وكيل سطح مكتب مجاني مع Ollama",
    "intro": "openSkydive وكيل مجاني لسطح المكتب من ThinkFlow Lab: تقول المهمة أو تكتبها فينقر ويكتب داخل تطبيقاتك على macOS وWindows وLinux. تتناول هذه المراجعة الإصدار 0.4.0 بتاريخ 31 ديسمبر 2026 وتستند إلى الموقع والوثائق وملاحظات الإصدار كما قُرئت في 1 يناير 2027.",
    "metaDescription": "openSkydive وكيل مجاني مفتوح المصدر ينقر ويكتب بدلاً عنك بنماذج سحابية أو عبر Ollama محلياً. خطوات التثبيت وأوضاع الأمان والقيود.",
    "twitterDescription": "openSkydive وكيل مجاني مفتوح المصدر ينقر ويكتب بدلاً عنك بنماذج سحابية أو عبر Ollama محلياً. خطوات التثبيت وأوضاع الأمان والقيود.",
    "audience": "لمن يبحث عن وكيل لسطح المكتب ويريد أن يعرف كيف يعمل مع نموذج محلي وما تفعله أوضاع الأمان وما يغادر الحاسوب.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة openSkydive",
    "targetKeywords": [
      "مراجعة openskydive",
      "openskydive",
      "openskydive ollama",
      "openskydive نموذج محلي",
      "openskydive mcp",
      "openskydive الخصوصية",
      "thinkflowlab openskydive"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC",
      "Mac Studio"
    ],
    "leadAnswerBlock": "**openSkydive وكيل مجاني لسطح المكتب برخصة Apache-2.0 على macOS وWindows وLinux: قل المهمة أو اكتبها فينقر ويكتب داخل تطبيقاتك، بنموذج سحابي أو محلي عبر Ollama أو LM Studio.** **الإصدار الحالي 0.4.0 بتاريخ 31 ديسمبر 2026. اختر وضع Safe إذا أردت أن يسأل قبل الإرسال أو الحذف أو الدفع.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل openSkydive بنموذج محلي؟",
        "answer": "نعم بحسب وثائقه: اختر Ollama أو LM Studio في الإعدادات فتبقى استدعاءات النموذج على حاسوبك ما لم تُدخل عنوان جهاز آخر. يجب أن يقبل النموذج الصور ويستدعي الأدوات، ويذكر المطوّر اختبارات بنموذج Qwen3.5 9B في Ollama.",
        "bullets": [
          "يُثبَّت بصورة قرص على Mac أو ملف إعداد على Windows أو حزمة .deb على Linux.",
          "النماذج السحابية تستخدم مفتاحك أو تسجيل دخول ChatGPT.",
          "الصوت السحابي يرسل الكلام إلى مزوّده حتى مع نموذج محلي.",
          "الوضع الافتراضي Normal نادراً ما يسأل، ووضع Safe يسأل قبل الخطوات الخطرة."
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
        "label": "قبل تثبيت openSkydive",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو openSkydive؟",
        "anchor": "what-is-openskydive"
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
        "label": "إعداد openSkydive مع Ollama",
        "anchor": "setup"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage"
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
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
            "text": "openSkydive وكيل مجاني ومفتوح المصدر لسطح المكتب ينقر ويكتب داخل تطبيقاتك انطلاقًا من مهمة منطوقة أو مكتوبة، بنموذج سحابي أو محلي."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته وتربطه بنموذج أو بالعرض التجريبي المدمج وتضغط اختصارًا وتصف المهمة؛ ويمكن لوكلاء برمجة آخرين بدء المهام عبر MCP."
          }
        ],
        "items": [
          "الصيانة: نُشر الإصدار 0.4.0 في 31 ديسمبر 2026.",
          "الإعداد: مثبّت لكل نظام، ونسخة تجريبية لا تحتاج مفتاحاً ولا تنقر على شيء.",
          "النماذج: OpenRouter وAnthropic وOpenAI وخطة ChatGPT وGoogle وDeepSeek وOllama وLM Studio أو خادم آخر متوافق مع OpenAI.",
          "الترخيص والسعر: Apache-2.0، مجاني، دون حساب؛ وتدفع لمزوّد النموذج.",
          "المطوّر: ThinkFlow Lab؛ والشيفرة المصدرية على GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند إلى الموقع والوثائق وملاحظات الإصدار؛ ولم يُختبر openSkydive عملياً."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت openSkydive",
        "content": "**يستطيع openSkydive النقر والكتابة في تطبيقاتك ويرسل لقطات الشاشة إلى المزوّد الذي تختاره، فاضبط وضع الأمان أولاً.**",
        "items": [
          "**وضع الأمان:** في الوضع الافتراضي Normal يرسل وينفّذ أوامر الطرفية وينقل الملفات إلى سلة المهملات دون سؤال، بينما يسأل وضع Safe أولاً. وكلاهما قد يفوّت خطوات، وللحد الصارم استخدم خيار السؤال قبل كل نقرة أو ضغطة ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**النص المكتوب يُسجَّل:** سجل برنامج التشغيل في `~/.computer-use/logs` يحفظ ما يكتبه الوكيل، ومنه كلمات المرور، نصاً صريحاً، ولا يوجد إعداد لإيقافه ([وثيقة الخصوصية](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)).",
          "**كلمات المرور داخل الطلب** تُرسل إلى مزوّد النموذج؛ اكتبها بنفسك لتبقى على جهازك ([ملاحظات الإصدار](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)).",
          "**المثبّتات:** نسخة Mac غير موثّقة ومثبّت Windows غير موقّع، فتحقق أولاً من قيمة SHA-256 ([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**Linux:** استخدم جلسة X11؛ فالتحكم بسطح المكتب في Wayland غير مدعوم."
        ]
      },
      "overview": {
        "id": "what-is-openskydive",
        "title": "ما هو openSkydive؟",
        "content": [
          "**openSkydive تطبيق بطبقة علوية مبني بـ Tauri وRust وجسر Python، يتيح لنموذج قراءة نص إمكانية الوصول ولقطات الشاشة لتطبيق ما ثم النقر والكتابة نيابةً عنك.** بحسب README تضغط اختصارًا وتنطق مهمة أو تكتبها فينفّذها وكيل مبني على إطار openJiuwen؛ ويمكن لـ Claude Code أو Codex أو Cursor بدء المهام عبر خادم MCP الخاص به، وهو متوقف حتى تفعّله.",
          "ينشره ThinkFlow Lab على [GitHub](https://github.com/ThinkFlowLab/openSkydive) و[thinkflowlab.ai](https://thinkflowlab.ai/openskydive/) بوصفه بديلاً مستقلاً مفتوح المصدر لـ OpenAI Skydive. ولا يذكر الموقع شخصاً ولا عنوان شركة ولا بلداً."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُنزَّل openSkydive كمثبّت واحد لكل نظام من GitHub Releases، أو يُبنى من الشيفرة المصدرية.**"
        ],
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
          {
            "الخيار": "Mac (Apple Silicon)",
            "كيف تحصل عليه": "[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-macOS.dmg)"
          },
          {
            "الخيار": "Windows (x64)",
            "كيف تحصل عليه": "[ملف الإعداد .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Windows-setup.exe)"
          },
          {
            "الخيار": "Linux x64 (Debian وUbuntu)",
            "كيف تحصل عليه": "[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Linux.deb)"
          },
          {
            "الخيار": "مجاميع التحقق",
            "كيف تحصل عليه": "[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/SHA256SUMS)"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)"
          },
          {
            "الخيار": "وثيقة الخصوصية",
            "كيف تحصل عليه": "[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)"
          }
        ],
        "note": "الإصدار المراجَع 0.4.0، المنشور في 31 ديسمبر 2026 بحسب صفحة GitHub. قارن كل مثبّت بملف SHA256SUMS قبل فتحه. المشروع مجاني برخصة Apache-2.0 ولا يحتاج حساباً، وتدفع لمزوّد النموذج فقط."
      },
      "requirements": {
        "id": "requirements",
        "title": "ما تحتاجه",
        "content": [
          "**لا يحتاج openSkydive إلى بطاقة رسوميات افتراضيًا؛ وما تحتاجه يتوقف على النموذج الذي تربطه ونظامك.**"
        ],
        "columns": [
          "العنصر",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "العنصر": "macOS",
            "ما تقوله المصادر": "الإصدار 14 أو أحدث، Apple Silicon؛ أذونات إمكانية الوصول وتسجيل الشاشة"
          },
          {
            "العنصر": "Windows",
            "ما تقوله المصادر": "x64، نظام Windows 10 بناء 19041 أو أحدث، و.NET Framework 4.8"
          },
          {
            "العنصر": "Linux",
            "ما تقوله المصادر": "x64 على Debian أو Ubuntu، جلسة X11، وPython من 3.11 إلى 3.14"
          },
          {
            "العنصر": "النموذج",
            "ما تقوله المصادر": "يجب أن يقبل الصور ويستدعي الأدوات"
          },
          {
            "العنصر": "نموذج محلي",
            "ما تقوله المصادر": "Ollama أو LM Studio؛ وينصح المطوّر بسياق 64k في Ollama"
          },
          {
            "العنصر": "البناء من المصدر",
            "ما تقوله المصادر": "Git وuv وRust وNode.js 22.12 أو أحدث"
          }
        ],
        "note": "يذكر المطوّر اختبارات محلية بنموذج Qwen3.5 9B (نحو 7 غيغابايت) في Ollama على Mac Studio بذاكرة 36 غيغابايت: الآلة الحاسبة 4 من 4، ونموذج ويب 2 من 4 خلال 130 ثانية."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد openSkydive مع Ollama",
        "numberedItems": [
          "**ثبّت** من [أحدث إصدار](https://github.com/ThinkFlowLab/openSkydive/releases/latest) وتحقق من الملف بـ SHA256SUMS.",
          "**نزّل نموذجاً** بالأمر `ollama pull qwen3.5:9b`.",
          "**اضبط السياق على 64k** إذا سمحت الذاكرة، من تطبيق Ollama أو بالأمر `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`.",
          "**اختر Ollama** في الإعدادات ثم النماذج واحفظ ([دليل النماذج](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**على Mac** اسمح لـ Jiuwen CUA في إمكانية الوصول وتسجيل الشاشة.",
          "**اختر وضع Safe** من إعدادات الخصوصية والأمان.",
          "**جرّب مهمة:** اضغط Option+Space (Mac) أو Alt+Space (Windows) أو Ctrl+Shift+Space (Linux) واطلب حساب 12×7 في الآلة الحاسبة."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**ميزات مذكورة في README وصفحات المشروع.**"
        ],
        "items": [
          "**أربعة أوضاع.** Act ينفّذ المهمة، وBackground دون إظهار التطبيق، وDry run يعرض الخطوات دون نقر، وGuide يرشدك لتنفيذها.",
          "**الإيقاف.** الضغط على Esc مرتين يوقف المهمة، ولمس الفأرة أو لوحة المفاتيح يوقفها مؤقتاً في وضع Act.",
          "**الوضع الخاص.** يعمل الوكيل في تطبيق تختاره؛ وقد تصل شيفرة مكتوبة لتجاوز الفحص إلى تطبيق آخر.",
          "**خادم MCP.** يمكن لـ Claude Code وCodex وCursor وغيرها بدء المهام، وهو متوقف افتراضياً.",
          "**الصوت.** إملاء أو صوت سحابي تجريبي على Mac وWindows للتحدث أثناء المهمة.",
          "**سجل محلي.** تُحفظ المهام المنجزة على حاسوبك دون لقطات شاشة."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**الآلة الحاسبة أو نموذج** كأول مهمة في نافذة تجريبية دون بيانات خاصة.",
          "**أوامر سريعة** مثل التمرير إلى قسم معين على Windows وMac دون استدعاء النموذج، بحسب ملاحظات الإصدار (بالإنجليزية والصينية).",
          "**مهام الملفات** مثل إنشاء مجلد باسم محدد في التنزيلات.",
          "**ترك وكيل برمجة يتحكم بسطح المكتب** عبر خادم MCP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب المطوّر، يتلقى مزوّد النموذج المهمة ولقطات الشاشة ونص إمكانية الوصول للتطبيقات المستخدمة؛ ومع Ollama أو LM Studio تبقى الاستدعاءات على حاسوبك ما لم تُدخل عنواناً آخر.** وخارج الوضع الخاص تُرسل أيضاً أسماء التطبيقات المفتوحة، ويرسل الصوت السحابي الكلام إلى المزوّد المختار.",
          "تُحفظ المفاتيح في سلسلة مفاتيح النظام. السجل ملف نصي يمكن إيقافه، وسجلات التشغيل تُحفظ 7 أيام، وسجل برنامج التشغيل بما كُتب يبقى حتى تحذفه. يفحص التطبيق التحديثات على GitHub مرة يومياً ويمكن إيقاف ذلك ([وثيقة الخصوصية](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**ترك سياق Ollama الافتراضي.** وهو 4k مع أقل من 24 غيغابايت من ذاكرة الرسوميات، والوكيل يحتاج أكثر بكثير ([دليل النماذج](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**اختيار نموذج دون رؤية أو استدعاء أدوات.** كلاهما مطلوب.",
          "**توقع أن يسأل وضع Normal قبل الإرسال.** لا يفعل؛ انتقل إلى Safe.",
          "**ظنّ أن النموذج المحلي يبقي الصوت محلياً.** الصوت السحابي يذهب إلى مزوّده.",
          "**ظنّ أن Dry run مجاني مع نموذج سحابي.** لا ينقر لكن محتوى الشاشة يُرسل وقد يُحتسب."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يريد تجربة وكيل لسطح المكتب** مع نموذج Ollama محلي على Mac ويقبل مشروعًا في مرحلة ألفا.",
          "**المطورون الذين يستخدمون Claude Code أو Codex أو Cursor** ويريدون أن يشغّلوا سطح المكتب عبر MCP.",
          "**مستخدمو Windows وLinux** الباحثون عن طبقة مفتوحة المصدر ومجانية، ما دام Linux يعمل بجلسة X11."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Cua](/ar/power-local-llm/cua-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "أدوات مجانية وخطط استضافة مدفوعة / MIT (أجزاء FSL-1.1-MIT)",
            "الفرق الرئيسي": "أدوات مفتوحة المصدر وبيئات معزولة تتيح للوكلاء تشغيل تطبيقات سطح المكتب"
          },
          {
            "التطبيق": "[usecomputer](/ar/power-local-llm/usecomputer-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "أداة سطر أوامر للقطات الشاشة والنقر والكتابة؛ دون نموذج"
          },
          {
            "التطبيق": "[Open Interpreter](/ar/power-local-llm/open-interpreter-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "يتيح لنموذج تنفيذ الشيفرة والتحكم في الحاسوب"
          },
          {
            "التطبيق": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "إطار تنسيق لسير عمل الوكلاء"
          }
        ],
        "note": "تتغير تفاصيل البدائل كثيراً؛ تحقق من السعر والترخيص والمنصات في صفحة كل منها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل openSkydive دون إنترنت؟",
            "a": "استدعاءات النموذج نعم: مع Ollama أو LM Studio تبقى على حاسوبك، وكتابة المهمة تبقي الصوت محلياً. ويظل فحص التحديثات يتصل بـ GitHub ما لم توقفه."
          },
          {
            "q": "هل يحتاج إلى اشتراك ChatGPT؟",
            "a": "لا. استخدم مفتاح API سحابياً أو نموذجاً محلياً؛ وتسجيل الدخول بخطة ChatGPT اختياري بحسب README."
          },
          {
            "q": "هل من الآمن تركه يتحكم بحاسوبي؟",
            "a": "يمكن استخدامه مع احتياطات: اختر وضع Safe أو السؤال قبل كل نقرة، وابدأ بـ Dry run، ولا تعرض بيانات خاصة على الشاشة. وهذا ليس استشارة أمنية."
          },
          {
            "q": "هل تؤثر المثبّتات غير الموقّعة؟",
            "a": "قد يحذّرك النظام عند فتحها؛ قارن أولاً قيمة SHA-256 بملف SHA256SUMS كما ينصح README."
          },
          {
            "q": "من يطوّر openSkydive وما أحدث إصدار؟",
            "a": "يطوّره ThinkFlow Lab؛ ولا يذكر الموقع ولا المستودع عنوان شركة أو بلداً. وأحدث إصدار [v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) بتاريخ 31 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق openSkydive التجربة إن أردت وكيلاً مجانياً مفتوح المصدر يعمل بنموذج محلي عبر Ollama أو LM Studio. ابدأ بوضع Safe أو Dry run، وتحقق من بصمة المثبّت، وتذكّر أن ما يُكتب يُسجَّل نصاً صريحاً. وللوكلاء في بيئة معزولة انظر Cua."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع openSkydive](https://thinkflowlab.ai/openskydive/) — ملخص المنتج وملاحظات التثبيت وأرقام المطوّر، اطُّلع عليه في 1 يناير 2027.",
          "[openSkydive على GitHub](https://github.com/ThinkFlowLab/openSkydive) — README وترخيص Apache-2.0 وSECURITY.md.",
          "[وثيقة الخصوصية](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — ما يغادر الحاسوب وما يُحفظ محليًا.",
          "[دليل النماذج](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — المزوّدون والمتطلبات واختبار النموذج المحلي.",
          "[الإصدار v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) — ملاحظات الإصدار والمثبّتات وحالة التوقيع."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Cua](/ar/power-local-llm/cua-review) — أدوات مفتوحة المصدر تتيح للوكلاء تشغيل تطبيقات سطح المكتب.",
          "[مراجعة usecomputer](/ar/power-local-llm/usecomputer-review) — طبقة سطر أوامر للقطات الشاشة والإدخال.",
          "[مراجعة Open Interpreter](/ar/power-local-llm/open-interpreter-review) — نموذج ينفّذ الشيفرة ويتحكم في الحاسوب.",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — إطار تنسيق لسير عمل الوكلاء."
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
    "title": "openSkydive 评测：支持 Ollama 的免费桌面代理",
    "seoTitle": "openSkydive 评测：支持 Ollama 的免费桌面代理",
    "intro": "openSkydive 是 ThinkFlow Lab 的免费桌面代理：说出或输入任务，它就在 macOS、Windows 和 Linux 的应用中点击和输入。本文针对 2026 年 12 月 31 日发布的 0.4.0 版，依据 2027 年 1 月 1 日阅读的官网、文档和发布说明撰写。",
    "metaDescription": "openSkydive 是替你点击和输入的免费开源桌面代理，可接本地 Ollama。含安装与安全设置。",
    "twitterDescription": "openSkydive 是替你点击和输入的免费开源桌面代理，可接本地 Ollama。含安装与安全设置。",
    "audience": "想找桌面代理，并希望了解它如何使用本地模型、安全模式做什么、哪些数据离开电脑的读者。",
    "readTime": "阅读约 7 分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openSkydive 点评",
    "targetKeywords": [
      "openskydive 点评",
      "openskydive",
      "openskydive ollama",
      "openskydive 本地模型",
      "openskydive mcp",
      "openskydive 隐私",
      "thinkflowlab openskydive"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC",
      "Mac Studio"
    ],
    "leadAnswerBlock": "**openSkydive 是面向 macOS、Windows 和 Linux 的免费桌面代理（Apache-2.0）：说出或输入任务，它就用云端模型或 Ollama、LM Studio 的本地模型操作你的应用。** **当前版本是 2026 年 12 月 31 日发布的 0.4.0。如需在发送、删除或付款前确认，请选择 Safe 模式。**",
    "quickAnswerTop": {
      "zh": {
        "question": "openSkydive 能用本地模型吗？",
        "answer": "据文档可以：在设置中选择 Ollama 或 LM Studio，除非填写另一台电脑的地址，模型调用都留在本机。模型须能接收图像并调用工具；开发者称在 Ollama 中用 Qwen3.5 9B 做过测试。",
        "bullets": [
          "Mac 用磁盘映像，Windows 用安装程序，Linux 用 .deb 包。",
          "云端模型使用自己的 API 密钥或 ChatGPT 登录。",
          "即使用本地模型，云端语音仍会把语音发给服务商。",
          "默认的 Normal 模式很少询问；Safe 模式会在风险步骤前询问。"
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
        "label": "安装 openSkydive 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "openSkydive 是什么",
        "anchor": "what-is-openskydive"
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
        "label": "用 Ollama 配置 openSkydive",
        "anchor": "setup"
      },
      {
        "label": "来源已证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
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
        "label": "适合哪些人",
        "anchor": "who-should-use"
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
            "text": "openSkydive 是免费开源的桌面智能体，根据语音或文字任务在你的应用里点击和输入，可使用云端模型或本地模型。"
          },
          {
            "type": "plain-terms",
            "text": "安装后连接一个模型或内置演示，按下快捷键并描述任务；其他编程智能体也可以通过 MCP 发起任务。"
          }
        ],
        "items": [
          "维护情况：0.4.0 版发布于 2026 年 12 月 31 日。",
          "安装：每个系统一个安装包；演示模式无需密钥，也不会点击任何东西。",
          "模型：OpenRouter、Anthropic、OpenAI、ChatGPT 套餐、Google、DeepSeek、Ollama、LM Studio 或其他兼容 OpenAI 的服务器。",
          "许可与价格：Apache-2.0，免费，无需账户；费用付给模型服务商。",
          "开发方：ThinkFlow Lab；源代码在 GitHub 上。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、文档和发布说明撰写；未对 openSkydive 进行实际测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 openSkydive 之前",
        "content": "**openSkydive 能在应用中点击和输入，并把截图发给你选的服务商，请先设置安全模式。**",
        "items": [
          "**安全模式：**默认的 Normal 模式会不经询问地发送内容、运行终端命令、把文件移入回收站；Safe 模式会先询问。两者都可能遗漏，要硬性限制请开启“每次点击或按键前询问”（[README](https://github.com/ThinkFlowLab/openSkydive#readme)）。",
          "**输入内容会被记录：**`~/.computer-use/logs` 中的驱动日志以明文保存代理输入的内容（包括密码），没有关闭选项（[隐私文档](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)）。",
          "**请求里写的密码**会发给模型服务商；若要留在本机，请自己输入（[发布说明](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)）。",
          "**安装包：**Mac 版未经公证，Windows 安装程序未签名，请先核对 SHA-256（[README](https://github.com/ThinkFlowLab/openSkydive#readme)）。",
          "**Linux：**请使用 X11 会话；不支持在 Wayland 下控制桌面。"
        ]
      },
      "overview": {
        "id": "what-is-openskydive",
        "title": "openSkydive 是什么",
        "content": [
          "**openSkydive 是一款覆盖层应用，用 Tauri、Rust 和 Python 桥接构建，让模型读取应用的辅助功能文本和屏幕截图，然后替你点击和输入。** 据 README，你按下快捷键，说出或输入任务，由基于 openJiuwen 框架的智能体执行；Claude Code、Codex 或 Cursor 也能通过它的 MCP 服务器发起任务，该服务器默认关闭，需要你手动开启。",
          "ThinkFlow Lab 在 [GitHub](https://github.com/ThinkFlowLab/openSkydive) 和 [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/) 发布它，自称是 OpenAI Skydive 的独立开源替代品。官网没有写明个人、公司地址或国家。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**openSkydive 从 GitHub Releases 下载各系统的安装包，或从源码构建。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Mac（Apple Silicon）",
            "获取方式": "[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-macOS.dmg)"
          },
          {
            "选项": "Windows（x64）",
            "获取方式": "[安装程序 .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Windows-setup.exe)"
          },
          {
            "选项": "Linux x64（Debian、Ubuntu）",
            "获取方式": "[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Linux.deb)"
          },
          {
            "选项": "校验和",
            "获取方式": "[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/SHA256SUMS)"
          },
          {
            "选项": "官网",
            "获取方式": "[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)"
          },
          {
            "选项": "隐私文档",
            "获取方式": "[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)"
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)"
          }
        ],
        "note": "评测版本：据 GitHub 发布页，0.4.0 发布于 2026 年 12 月 31 日。打开前请将每个安装包与 SHA256SUMS 核对。项目以 Apache-2.0 免费提供，无需账户，只需向模型服务商付费。"
      },
      "requirements": {
        "id": "requirements",
        "title": "配置要求",
        "content": [
          "**openSkydive 默认不需要显卡；所需配置取决于你连接的模型和你的系统。**"
        ],
        "columns": [
          "项目",
          "来源所述"
        ],
        "rows": [
          {
            "项目": "macOS",
            "来源所述": "14 或更高版本，Apple Silicon；需要辅助功能和屏幕录制权限"
          },
          {
            "项目": "Windows",
            "来源所述": "x64，Windows 10 build 19041 或更高，.NET Framework 4.8"
          },
          {
            "项目": "Linux",
            "来源所述": "x64 Debian 或 Ubuntu，X11 会话，Python 3.11 至 3.14"
          },
          {
            "项目": "模型",
            "来源所述": "必须能接收图像并调用工具"
          },
          {
            "项目": "本地模型",
            "来源所述": "Ollama 或 LM Studio；开发方建议 Ollama 使用 64k 上下文"
          },
          {
            "项目": "源码构建",
            "来源所述": "Git、uv、Rust 和 Node.js 22.12 或更高"
          }
        ],
        "note": "开发者称在 36 GB 的 Mac Studio 上用 Ollama 的 Qwen3.5 9B（约 7 GB）做过本地测试：计算器 4 次全成功，网页表单 130 秒内 4 次成功 2 次。"
      },
      "setup": {
        "id": "setup",
        "title": "用 Ollama 配置 openSkydive",
        "numberedItems": [
          "**从[最新版本](https://github.com/ThinkFlowLab/openSkydive/releases/latest)安装，**并用 SHA256SUMS 核对文件。",
          "**下载模型：**`ollama pull qwen3.5:9b`。",
          "**内存允许时把上下文设为 64k，**在 Ollama 应用中设置或使用 `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`。",
          "**在设置的 Models 中选择 Ollama** 并保存（[模型指南](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)）。",
          "**Mac 上**在辅助功能和屏幕录制中允许 Jiuwen CUA。",
          "**在隐私与安全设置中选择 Safe 模式。**",
          "**试一个任务：**按 Option+Space（Mac）、Alt+Space（Windows）或 Ctrl+Shift+Space（Linux），让它在计算器里算 12×7。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下功能见 README 和项目页面。**"
        ],
        "items": [
          "**四种模式。**Act 直接执行，Background 不把应用切到前台，Dry run 只演示不点击，Guide 指导你自己操作。",
          "**停止与暂停。**连按两次 Esc 停止；Act 模式下触碰鼠标或键盘即暂停。",
          "**隐私模式。**代理只在你选的一个应用内工作；刻意绕过检查的代码仍可能触及其他应用。",
          "**MCP 服务器。**Claude Code、Codex、Cursor 等客户端可发起任务；默认关闭。",
          "**语音。**听写，或 Mac 和 Windows 上的实验性云端语音，可在任务进行中对话。",
          "**本地历史。**已完成任务记录在本机，不含截图。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "items": [
          "**先试计算器或表单，**在没有私人数据的测试窗口中进行。",
          "**快捷命令：**据发布说明，Windows 和 Mac 上滚动到某一节等操作无需调用模型（支持英语和中文）。",
          "**文件任务，**如在下载文件夹中新建指定名称的文件夹。",
          "**让编程代理操作桌面，**通过 MCP 服务器实现。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**开发者称，模型服务商会收到任务以及代理所操作应用的截图和无障碍文本；使用 Ollama 或 LM Studio 时，除非填写其他地址，这些调用留在本机。**隐私模式之外还会发送正在运行的应用名称，云端语音则发给所选语音服务商。",
          "密钥保存在系统钥匙串中。历史记录是可关闭的明文文件，运行日志保留 7 天，含输入内容的驱动日志会一直保留到你删除。应用每天向 GitHub 检查一次更新，可关闭（[隐私文档](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**保留 Ollama 默认上下文。**显存低于 24 GB 时默认 4k，代理需要大得多（[模型指南](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)）。",
          "**选了不支持图像或工具调用的模型。**两者缺一不可。",
          "**以为 Normal 模式发送前会询问。**它不会，请改用 Safe。",
          "**以为用本地模型语音也留在本机。**云端语音会发给服务商。",
          "**以为用云端模型做 Dry run 不花钱。**它不点击，但屏幕内容仍会发送并可能计费。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**想试用桌面智能体的人**：在 Mac 上用本地 Ollama 模型，并能接受 alpha 阶段的项目。",
          "**使用 Claude Code、Codex 或 Cursor 的开发者**，想让它们通过 MCP 操作桌面。",
          "**Windows 和 Linux 用户**：在找免费的开源覆盖层，且 Linux 运行 X11 会话。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Cua](/zh/power-local-llm/cua-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "工具免费，托管方案付费 / MIT（部分 FSL-1.1-MIT）",
            "主要区别": "让智能体操作桌面应用的开源工具和沙盒"
          },
          {
            "应用": "[usecomputer](/zh/power-local-llm/usecomputer-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "用于截图、点击和输入的命令行工具；不含模型"
          },
          {
            "应用": "[Open Interpreter](/zh/power-local-llm/open-interpreter-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "让模型运行代码并控制电脑"
          },
          {
            "应用": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "面向智能体工作流的编排框架"
          }
        ],
        "note": "替代品信息变化较快，请在各自页面确认价格、许可和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "openSkydive 能离线使用吗？",
            "a": "模型调用可以：使用 Ollama 或 LM Studio 时留在本机，打字输入则语音也不外发。除非关闭，更新检查仍会连接 GitHub。"
          },
          {
            "q": "需要 ChatGPT 订阅吗？",
            "a": "不需要。可用云端 API 密钥或本地模型；README 称用 ChatGPT 套餐登录是可选项。"
          },
          {
            "q": "让它控制电脑安全吗？",
            "a": "采取防护后可以使用：选择 Safe 模式或每次点击前询问，先用 Dry run，屏幕上不要出现私人数据。这不是安全建议。"
          },
          {
            "q": "安装包未签名有影响吗？",
            "a": "打开时系统可能警告；按 README 建议先将 SHA-256 与 SHA256SUMS 核对。"
          },
          {
            "q": "openSkydive 由谁开发，最新版本是什么？",
            "a": "由 ThinkFlow Lab 开发；官网和仓库都未写明公司地址或国家。最新版本是 2026 年 12 月 31 日发布的 [v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想要一款能跑本地 Ollama 或 LM Studio 模型的免费开源桌面代理，openSkydive 值得一试。先用 Safe 模式或 Dry run，核对安装包哈希，并记住输入内容会以明文记录。需要沙盒型代理可以看看 Cua。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[openSkydive 官网](https://thinkflowlab.ai/openskydive/) — 产品概述、安装说明和开发方给出的数字，2027 年 1 月 1 日查阅。",
          "[GitHub 上的 openSkydive](https://github.com/ThinkFlowLab/openSkydive) — README、Apache-2.0 许可和 SECURITY.md。",
          "[隐私文档](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — 哪些数据离开电脑、哪些保存在本地。",
          "[模型指南](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — 服务商、要求和本地模型测试。",
          "[v0.4.0 发布页](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) — 发布说明、安装包和签名状态。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Cua 点评](/zh/power-local-llm/cua-review) — 让智能体操作桌面应用的开源工具。",
          "[usecomputer 点评](/zh/power-local-llm/usecomputer-review) — 用于截图和输入的命令行层。",
          "[Open Interpreter 点评](/zh/power-local-llm/open-interpreter-review) — 能运行代码并控制电脑的模型。",
          "[OpenClaw 点评](/zh/power-local-llm/openclaw-review) — 面向智能体工作流的编排框架。"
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
    "title": "openSkydive 리뷰: Ollama 지원 무료 에이전트",
    "seoTitle": "openSkydive 리뷰: Ollama 지원 무료 에이전트",
    "intro": "openSkydive는 ThinkFlow Lab의 무료 데스크톱 에이전트입니다. 작업을 말하거나 입력하면 macOS, Windows, Linux 앱에서 클릭하고 입력합니다. 이 글은 2026년 12월 31일에 공개된 0.4.0 버전을 대상으로 하며, 2027년 1월 1일에 확인한 공식 사이트, 문서, 릴리스 노트를 바탕으로 합니다.",
    "metaDescription": "openSkydive는 대신 클릭하고 입력해 주는 무료 오픈소스 데스크톱 에이전트입니다. Ollama 연결, 설치와 안전 설정을 정리했습니다.",
    "twitterDescription": "openSkydive는 대신 클릭하고 입력해 주는 무료 오픈소스 데스크톱 에이전트입니다. Ollama 연결, 설치와 안전 설정을 정리했습니다.",
    "audience": "데스크톱 에이전트를 찾으며 로컬 모델 사용법, 안전 모드, 컴퓨터 밖으로 나가는 정보를 알고 싶은 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openSkydive 리뷰",
    "targetKeywords": [
      "openskydive 리뷰",
      "openskydive",
      "openskydive ollama",
      "openskydive 로컬 모델",
      "openskydive mcp",
      "openskydive 개인정보",
      "thinkflowlab openskydive"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC",
      "Mac Studio"
    ],
    "leadAnswerBlock": "**openSkydive는 macOS, Windows, Linux용 무료 데스크톱 에이전트(Apache-2.0)로, 작업을 말하거나 입력하면 클라우드 모델이나 Ollama, LM Studio의 로컬 모델로 앱을 클릭하고 입력합니다.** **현재 버전은 2026년 12월 31일의 0.4.0입니다. 전송, 삭제, 결제 전에 확인받으려면 Safe 모드를 선택하세요.**",
    "quickAnswerTop": {
      "ko": {
        "question": "openSkydive는 로컬 모델로 쓸 수 있나요?",
        "answer": "문서에 따르면 가능합니다. 설정에서 Ollama나 LM Studio를 선택하면 다른 컴퓨터 주소를 입력하지 않는 한 모델 호출은 내 컴퓨터에 남습니다. 모델은 이미지를 받고 도구를 호출해야 하며, 개발사는 Ollama의 Qwen3.5 9B 시험을 보고합니다.",
        "bullets": [
          "Mac은 디스크 이미지, Windows는 설치 파일, Linux는 .deb로 설치합니다.",
          "클라우드 모델은 본인 API 키나 ChatGPT 로그인을 씁니다.",
          "클라우드 음성은 로컬 모델이어도 음성을 제공사로 보냅니다.",
          "기본 Normal 모드는 거의 묻지 않고, Safe 모드는 위험한 단계 전에 묻습니다."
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
        "label": "openSkydive를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "openSkydive란",
        "anchor": "what-is-openskydive"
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
        "label": "Ollama로 openSkydive 설정하기",
        "anchor": "setup"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "활용 예시",
        "anchor": "usage"
      },
      {
        "label": "데이터 흐름과 개인정보 보호",
        "anchor": "privacy"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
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
            "text": "openSkydive는 음성이나 글로 전달한 작업을 앱에서 클릭과 입력으로 수행하는 무료 오픈소스 데스크톱 에이전트로, 클라우드 모델과 로컬 모델을 모두 쓸 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "설치한 뒤 모델이나 내장 데모를 연결하고 단축키를 눌러 작업을 설명합니다. 다른 코딩 에이전트도 MCP로 작업을 시작할 수 있습니다."
          }
        ],
        "items": [
          "유지 관리: 0.4.0은 2026년 12월 31일에 공개됐습니다.",
          "설치: 시스템별 설치 파일이 있고, 데모는 키 없이 실행되며 아무것도 클릭하지 않습니다.",
          "모델: OpenRouter, Anthropic, OpenAI, ChatGPT 요금제, Google, DeepSeek, Ollama, LM Studio 또는 다른 OpenAI 호환 서버.",
          "라이선스와 가격: Apache-2.0, 무료, 계정 불필요. 비용은 모델 제공사에 지불합니다.",
          "개발사: ThinkFlow Lab. 소스 코드는 GitHub에 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 사이트, 문서, 릴리스 노트를 바탕으로 하며, openSkydive를 직접 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "openSkydive를 설치하기 전에",
        "content": "**openSkydive는 앱에서 클릭하고 입력하며 화면 캡처를 선택한 제공사로 보냅니다. 먼저 안전 모드를 설정하세요.**",
        "items": [
          "**안전 모드:** 기본 Normal 모드는 전송, 터미널 명령 실행, 휴지통 이동을 묻지 않고 합니다. Safe 모드는 먼저 묻습니다. 둘 다 놓칠 수 있으므로 확실히 막으려면 ‘매 클릭이나 입력 전에 묻기’를 사용하세요([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**입력 내용이 기록됩니다:** `~/.computer-use/logs`의 드라이버 로그는 에이전트가 입력한 내용(비밀번호 포함)을 평문으로 저장하며 끄는 설정이 없습니다([개인정보 문서](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)).",
          "**요청에 적은 비밀번호**는 모델 제공사로 전송됩니다. 컴퓨터에만 두려면 직접 입력하세요([릴리스 노트](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)).",
          "**설치 파일:** Mac 버전은 공증되지 않았고 Windows 설치 파일은 서명이 없습니다. 먼저 SHA-256 값을 확인하세요([README](https://github.com/ThinkFlowLab/openSkydive#readme)).",
          "**Linux:** X11 세션을 사용하세요. Wayland의 데스크톱 제어는 지원되지 않습니다."
        ]
      },
      "overview": {
        "id": "what-is-openskydive",
        "title": "openSkydive란",
        "content": [
          "**openSkydive는 Tauri, Rust, Python 브리지로 만든 오버레이 앱으로, 모델이 앱의 접근성 텍스트와 스크린샷을 읽은 뒤 대신 클릭하고 입력합니다.** README에 따르면 단축키를 누르고 작업을 말하거나 입력하면 openJiuwen 프레임워크 위에 만든 에이전트가 수행합니다. Claude Code, Codex, Cursor도 MCP 서버로 작업을 시작할 수 있으며, 이 서버는 켜기 전까지 꺼져 있습니다.",
          "ThinkFlow Lab이 [GitHub](https://github.com/ThinkFlowLab/openSkydive)와 [thinkflowlab.ai](https://thinkflowlab.ai/openskydive/)에 공개하며 OpenAI Skydive의 독립 오픈소스 대안을 자처합니다. 사이트는 개인, 회사 주소, 국가를 밝히지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**openSkydive는 GitHub Releases에서 시스템별 설치 파일을 내려받거나 소스에서 빌드합니다.**"
        ],
        "columns": [
          "항목",
          "입수 방법"
        ],
        "rows": [
          {
            "항목": "Mac(Apple Silicon)",
            "입수 방법": "[DMG](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-macOS.dmg)"
          },
          {
            "항목": "Windows(x64)",
            "입수 방법": "[설치 .exe](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Windows-setup.exe)"
          },
          {
            "항목": "Linux x64(Debian, Ubuntu)",
            "입수 방법": "[.deb](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/openSkydive-Linux.deb)"
          },
          {
            "항목": "체크섬",
            "입수 방법": "[SHA256SUMS](https://github.com/ThinkFlowLab/openSkydive/releases/download/v0.4.0/SHA256SUMS)"
          },
          {
            "항목": "공식 사이트",
            "입수 방법": "[thinkflowlab.ai/openskydive](https://thinkflowlab.ai/openskydive/)"
          },
          {
            "항목": "개인정보 문서",
            "입수 방법": "[docs/privacy.md](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md)"
          },
          {
            "항목": "소스 코드",
            "입수 방법": "[github.com/ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive)"
          }
        ],
        "note": "검토 버전은 GitHub 릴리스 페이지 기준 2026년 12월 31일에 공개된 0.4.0입니다. 열기 전에 각 설치 파일을 SHA256SUMS와 비교하세요. Apache-2.0 무료이며 계정이 필요 없고, 비용은 모델 제공사에만 냅니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "필요한 사양",
        "content": [
          "**openSkydive는 기본적으로 그래픽 카드가 필요 없으며, 필요한 사양은 연결하는 모델과 시스템에 따라 달라집니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "macOS",
            "출처의 설명": "14 이상, Apple Silicon. 손쉬운 사용과 화면 기록 권한"
          },
          {
            "항목": "Windows",
            "출처의 설명": "x64, Windows 10 빌드 19041 이상, .NET Framework 4.8"
          },
          {
            "항목": "Linux",
            "출처의 설명": "x64 Debian 또는 Ubuntu, X11 세션, Python 3.11~3.14"
          },
          {
            "항목": "모델",
            "출처의 설명": "이미지를 받고 도구를 호출할 수 있어야 함"
          },
          {
            "항목": "로컬 모델",
            "출처의 설명": "Ollama 또는 LM Studio. 개발사는 Ollama에서 64k 컨텍스트를 권장"
          },
          {
            "항목": "소스 빌드",
            "출처의 설명": "Git, uv, Rust, Node.js 22.12 이상"
          }
        ],
        "note": "개발사는 36GB Mac Studio의 Ollama에서 Qwen3.5 9B(약 7GB)로 한 로컬 시험을 보고합니다. 계산기는 4번 중 4번, 웹 양식은 130초 안에 4번 중 2번 성공했습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Ollama로 openSkydive 설정하기",
        "numberedItems": [
          "**[최신 릴리스](https://github.com/ThinkFlowLab/openSkydive/releases/latest)에서 설치하고** SHA256SUMS로 파일을 확인합니다.",
          "**모델 받기:** `ollama pull qwen3.5:9b`.",
          "**메모리가 되면 컨텍스트를 64k로** Ollama 앱이나 `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`로 설정합니다.",
          "**설정의 Models에서 Ollama를 선택하고** 저장합니다([모델 가이드](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**Mac에서는** 손쉬운 사용과 화면 녹화에서 Jiuwen CUA를 허용합니다.",
          "**개인정보 및 안전 설정에서 Safe 모드를 선택합니다.**",
          "**작업 시험:** Option+Space(Mac), Alt+Space(Windows), Ctrl+Shift+Space(Linux)를 눌러 계산기에서 12×7을 시킵니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**README와 프로젝트 페이지에 나온 기능입니다.**"
        ],
        "items": [
          "**네 가지 모드.** Act는 실행, Background는 앱을 앞으로 가져오지 않고 실행, Dry run은 클릭 없이 단계 표시, Guide는 직접 하도록 안내합니다.",
          "**중지와 일시정지.** Esc를 두 번 누르면 중지하고, Act 모드에서는 마우스나 키보드를 건드리면 멈춥니다.",
          "**비공개 모드.** 선택한 앱 하나에서만 작업합니다. 검사를 우회하도록 짠 코드는 다른 앱에 닿을 수 있습니다.",
          "**MCP 서버.** Claude Code, Codex, Cursor 등에서 작업을 시작할 수 있고 기본은 꺼져 있습니다.",
          "**음성.** 받아쓰기 또는 Mac과 Windows의 실험적 클라우드 음성으로 작업 중에 말할 수 있습니다.",
          "**로컬 기록.** 완료한 작업은 캡처 없이 내 컴퓨터에 남습니다."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "활용 예시",
        "items": [
          "**첫 작업은 계산기나 양식으로,** 개인 데이터가 없는 시험 창에서 합니다.",
          "**빠른 명령:** 릴리스 노트에 따르면 Windows와 Mac에서 특정 항목까지 스크롤하는 등의 작업은 모델 호출 없이 실행됩니다(영어와 중국어).",
          "**파일 작업:** 다운로드에 이름을 정한 폴더를 만드는 식입니다.",
          "**코딩 에이전트가 데스크톱을 조작하게** MCP 서버를 씁니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**개발사에 따르면 모델 제공사는 작업 내용과 사용 중인 앱의 화면 캡처 및 접근성 텍스트를 받습니다. Ollama나 LM Studio는 다른 주소를 입력하지 않는 한 호출이 내 컴퓨터에 남습니다.** 비공개 모드가 아니면 실행 중인 앱 이름도 전송되고, 클라우드 음성은 선택한 음성 제공사로 전달됩니다.",
          "키는 시스템 키체인에 보관됩니다. 기록은 끌 수 있는 평문 파일이며, 실행 로그는 7일간, 입력 내용이 담긴 드라이버 로그는 삭제할 때까지 남습니다. 업데이트 확인은 하루 한 번 GitHub에 요청하며 끌 수 있습니다([개인정보 문서](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**Ollama 기본 컨텍스트 그대로 두기.** 그래픽 메모리 24GB 미만이면 4k이며 에이전트는 훨씬 더 필요합니다([모델 가이드](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md)).",
          "**이미지 입력이나 도구 호출이 없는 모델 고르기.** 둘 다 필요합니다.",
          "**Normal 모드가 전송 전에 묻는다고 생각하기.** 묻지 않으므로 Safe로 바꾸세요.",
          "**로컬 모델이면 음성도 로컬이라고 생각하기.** 클라우드 음성은 제공사로 전송됩니다.",
          "**클라우드 모델의 Dry run이 무료라고 생각하기.** 클릭은 안 해도 화면 내용은 전송되며 요금이 붙을 수 있습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**데스크톱 에이전트를 써 보고 싶은 사람.** Mac에서 로컬 Ollama 모델로, 알파 단계 프로젝트를 감수할 수 있는 경우.",
          "**Claude Code, Codex, Cursor를 쓰는 개발자.** MCP로 데스크톱을 조작하게 하려는 경우.",
          "**Windows와 Linux 사용자.** 무료 오픈소스 오버레이를 찾고, Linux가 X11 세션인 경우."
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
            "앱": "[Cua](/ko/power-local-llm/cua-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "도구는 무료, 호스팅 요금제는 유료 / MIT(일부 FSL-1.1-MIT)",
            "핵심 차이": "에이전트가 데스크톱 앱을 조작하게 하는 오픈 소스 도구와 샌드박스"
          },
          {
            "앱": "[usecomputer](/ko/power-local-llm/usecomputer-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "스크린샷, 클릭, 입력을 위한 명령줄 도구. 모델은 포함되지 않음"
          },
          {
            "앱": "[Open Interpreter](/ko/power-local-llm/open-interpreter-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "모델이 코드를 실행하고 컴퓨터를 제어하게 함"
          },
          {
            "앱": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "에이전트 워크플로를 위한 오케스트레이션 프레임워크"
          }
        ],
        "note": "대안 제품의 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "openSkydive는 인터넷 없이 쓸 수 있나요?",
            "a": "모델 호출은 가능합니다. Ollama나 LM Studio면 내 컴퓨터에 남고, 작업을 입력하면 음성도 나가지 않습니다. 업데이트 확인은 끄지 않으면 GitHub에 접속합니다."
          },
          {
            "q": "ChatGPT 구독이 필요한가요?",
            "a": "아닙니다. 클라우드 API 키나 로컬 모델을 쓰면 되고, README에 따르면 ChatGPT 요금제 로그인은 선택 사항입니다."
          },
          {
            "q": "컴퓨터를 맡겨도 안전한가요?",
            "a": "주의하면 사용할 수 있습니다. Safe 모드나 매 클릭 전 확인을 고르고 Dry run부터 시작하며 화면에 개인 데이터를 두지 마세요. 보안 자문은 아닙니다."
          },
          {
            "q": "서명 없는 설치 파일이 문제인가요?",
            "a": "열 때 시스템이 경고할 수 있으니 README 안내대로 SHA-256 값을 SHA256SUMS와 먼저 비교하세요."
          },
          {
            "q": "개발사와 최신 버전은?",
            "a": "ThinkFlow Lab입니다. 사이트와 저장소는 회사 주소나 국가를 밝히지 않습니다. 최신 버전은 2026년 12월 31일의 [v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0)입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "로컬 Ollama나 LM Studio 모델로 돌아가는 무료 오픈소스 데스크톱 에이전트를 원한다면 openSkydive는 써 볼 만합니다. Safe 모드나 Dry run으로 시작하고 설치 파일 해시를 확인하며 입력 내용이 평문으로 기록된다는 점을 기억하세요. 샌드박스형 에이전트라면 Cua도 살펴보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[openSkydive 공식 사이트](https://thinkflowlab.ai/openskydive/) — 제품 개요, 설치 안내, 개발사 수치. 2027년 1월 1일 확인.",
          "[GitHub의 openSkydive](https://github.com/ThinkFlowLab/openSkydive) — README, Apache-2.0 라이선스, SECURITY.md.",
          "[개인정보 문서](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md) — 컴퓨터 밖으로 나가는 것과 로컬에 남는 것.",
          "[모델 가이드](https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md) — 사업자, 요구 사항, 로컬 모델 시험.",
          "[릴리스 v0.4.0](https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.4.0) — 릴리스 노트, 설치 파일, 서명 상태."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Cua 리뷰](/ko/power-local-llm/cua-review) — 에이전트가 데스크톱 앱을 조작하게 하는 오픈 소스 도구.",
          "[usecomputer 리뷰](/ko/power-local-llm/usecomputer-review) — 스크린샷과 입력을 위한 명령줄 계층.",
          "[Open Interpreter 리뷰](/ko/power-local-llm/open-interpreter-review) — 코드를 실행하고 컴퓨터를 제어하는 모델.",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 에이전트 워크플로를 위한 오케스트레이션 프레임워크."
        ]
      }
    }
  }
}
