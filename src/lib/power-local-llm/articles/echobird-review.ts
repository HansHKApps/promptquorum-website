// EchoBird Review: AI Agent Installer With Local Models
// Slug: echobird-review
// Companion to: cc-switch-review, pinokio-review, dreamserver-review, codex-cli-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/edison7009/EchoBird (README, NOTICE, AGENTS.md, GitHub API repo + release v6.5.8, asset list),
// echobird.ai (home, /docs/quick-start/, /docs/local-models/, /docs/smart-access/, /docs/accounts/, /docs/troubleshooting/).
// License/source: NOTICE says v5.0.0-v6.4.9 stays MIT, v4.x and earlier AGPL-3.0-or-later, v6.4.9 last version with complete public desktop source. No license statement for v6.5.x binaries found.
// No price on site/README/docs; no privacy-policy/terms/imprint page (paths 404), so no HQ country. No USD prices, so non-EN blocks carry no currency figures.
// Locale links: echobird.ai home has de, fr, es, ja, ko, ar, pt-BR and zh versions; docs exist only in en and zh (checked 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://echobird.ai/",
    "nugget": {
      "angle": "its desktop source was last public at v6.4.9",
      "fact": "The NOTICE file says v6.4.9 was the last version with complete public desktop source, while the earlier v5.0.0 to v6.4.9 source remains under the MIT License.",
      "sourceUrl": "https://github.com/edison7009/EchoBird/blob/main/NOTICE",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "EchoBird Review: AI Agent Installer With Local Models",
    "seoTitle": "Before You Install EchoBird: Source Not Fully Public",
    "intro": "EchoBird is a desktop app for Windows, macOS and Linux that installs and repairs AI coding agents, manages model and account sources and can start a local model server. This review reflects its README, NOTICE file, documentation site and the v6.5.8 release, as checked on 25 December 2026.",
    "metaDescription": "EchoBird installs AI coding agents and runs local models, but its desktop source was last public at v6.4.9 and no price is listed. Limits, options.",
    "twitterDescription": "EchoBird installs AI coding agents and runs local models, but its desktop source was last public at v6.4.9 and no price is listed. Limits, options.",
    "audience": "Developers and tinkerers who want to know what EchoBird installs, what it stores, which parts of its source are public and which of its claims the sources leave unconfirmed.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "EchoBird review",
    "targetKeywords": [
      "EchoBird review",
      "EchoBird AI agent installer",
      "EchoBird local LLM",
      "EchoBird smart routes",
      "EchoBird open source",
      "EchoBird license",
      "EchoBird vs cc switch"
    ],
    "leadAnswerBlock": "**EchoBird (version 6.5.8, released 15 December 2026) is a desktop app that installs AI coding agents, manages model and account sources and can run a local model.** **Its public repository says v6.4.9 was the last version with complete public desktop source, and no price is listed.** PromptQuorum has not installed or tested it.",
    "quickAnswerTop": {
      "en": {
        "question": "Is EchoBird open source?",
        "answer": "Only in part. The NOTICE file says the desktop source published from v5.0.0 through v6.4.9 remains under the MIT License and that v6.4.9 was the last version with complete public desktop source. The README says access to existing product source is restricted for now, and no license statement for the v6.5.x binaries was found.",
        "bullets": [
          "Installs and repairs AI coding agents, and manages model and account sources, per the README.",
          "Local LLM runs through llama.cpp on all three systems; vLLM and SGLang appear only on Linux with a detected NVIDIA or AMD GPU.",
          "Smart Routes gives your tools one local endpoint with priority failover; the docs say it does not pool quotas.",
          "No price is listed on the site, in the README or in the docs."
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
        "label": "Before You Install EchoBird",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is EchoBird?",
        "anchor": "what-is-echobird"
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
            "text": "EchoBird is a desktop app that installs AI coding agents, stores your model and account settings and can serve a local model through one local endpoint."
          },
          {
            "type": "plain-terms",
            "text": "You install the app, import or add an account or an API key, pick a tool and apply the setting; for local models it downloads files and starts a runtime such as llama.cpp."
          }
        ],
        "items": [
          "Maintenance: version 6.5.8 was released on 15 December 2026, with ten releases since 23 November 2026, and the repository dates from 15 February 2026; no stale-project warning applies.",
          "License: MIT for source up to v6.4.9, AGPL-3.0-or-later for v4.x and earlier, per the NOTICE file; no license statement for later binaries was found.",
          "Data flow: requests go to the account or provider you select; the docs do not say what else leaves your computer.",
          "Installers: Windows .exe and .msi, macOS Apple silicon and Intel .dmg, Linux .deb and .rpm, per the release page.",
          "Basis: the README, NOTICE, documentation site and release page, read on 25 December 2026, with no hands-on testing."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, tested or benchmarked EchoBird. Statements about features, routing and privacy below are the project’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install EchoBird",
        "content": "**EchoBird’s desktop source has not been fully public since v6.4.9, and it can hold your account sign-ins and API keys, so read this before the first start.**",
        "items": [
          "What a quick install does not show: the [NOTICE file](https://github.com/edison7009/EchoBird/blob/main/NOTICE) says v6.4.9 was the last version with complete public desktop source; the README says access to existing product source is restricted for now, and the repository hosts the website, docs, downloads and release workflows.",
          "Data leaving the machine: the [troubleshooting and settings pages](https://echobird.ai/docs/troubleshooting/) do not state what the app sends out, no privacy-policy page was found, and the Smart Routes docs mention request records tied to TokenPet credit.",
          "Be careful: the quick-start guide says EchoBird scans supported local configurations and saves readable account authorizations and API model settings, so you would hand your sign-ins and keys to a desktop app whose source is no longer fully public.",
          "Alternatives: [CC Switch](/power-local-llm/cc-switch-review), [Pinokio](/power-local-llm/pinokio-review) or [DreamServer](/power-local-llm/dreamserver-review).",
          "What this page adds: the source and license history, the local-versus-cloud split and the install limits in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested EchoBird."
      },
      "overview": {
        "id": "what-is-echobird",
        "title": "What Is EchoBird?",
        "content": [
          "**EchoBird is a desktop app that installs, repairs and configures AI coding agents.** Per the README it has four scenarios: Install & Repair Agent, a one-click local LLM, a built-in app store and an App Manager, with a shared model source called Model Nexus. The docs list Claude Code, Codex CLI, Aider and OpenCode among the tools it can configure.",
          "The app is built with Tauri and Rust per the README. The public repository is at [edison7009/EchoBird](https://github.com/edison7009/EchoBird) and the site and docs at [echobird.ai](https://echobird.ai/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**EchoBird installs from a package for your system or with a one-line terminal command.**"
        ],
        "columns": [
          "Option",
          "Download or link"
        ],
        "rows": [
          {
            "Option": "Windows (x64)",
            "Download or link": "[EchoBird_6.5.8_Windows_x64-setup.exe](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64-setup.exe) or [EchoBird_6.5.8_Windows_x64.msi](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64.msi)"
          },
          {
            "Option": "Mac (Apple silicon, Intel)",
            "Download or link": "[EchoBird_6.5.8_macOS_arm64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_arm64.dmg) or [EchoBird_6.5.8_macOS_x64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_x64.dmg)"
          },
          {
            "Option": "Linux (x64, arm64)",
            "Download or link": "[EchoBird_6.5.8_Linux_x64.deb](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.deb) or [EchoBird_6.5.8_Linux_x64.rpm](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.rpm); arm64 files are on the release page"
          },
          {
            "Option": "Terminal",
            "Download or link": "`irm https://echobird.ai/install.ps1 | iex` (Windows PowerShell) or `curl -fsSL https://echobird.ai/install.sh | sh`"
          },
          {
            "Option": "Price",
            "Download or link": "No price listed on the site, README or docs"
          },
          {
            "Option": "Website",
            "Download or link": "[echobird.ai](https://echobird.ai/)"
          },
          {
            "Option": "Source code",
            "Download or link": "[github.com/edison7009/EchoBird](https://github.com/edison7009/EchoBird), website, docs and downloads only after v6.4.9"
          },
          {
            "Option": "Privacy policy",
            "Download or link": "No separate page found"
          }
        ],
        "note": "Version reviewed: 6.5.8, released on 15 December 2026 per the GitHub release page, the latest upstream update at the time of checking. Windows, macOS and Linux packages are not interchangeable; pick the one that matches your processor."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "What You Need",
        "content": [
          "**The docs give no hardware figures; what you run locally decides the load.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Systems",
            "What the sources say": "Windows x64, macOS (arm64 and x64) and Linux (x64 and arm64) packages are published"
          },
          {
            "Item": "Source",
            "What the sources say": "An official account, an API key or a local model, per the quick-start guide"
          },
          {
            "Item": "Local runtime",
            "What the sources say": "llama.cpp is the basic path on all three systems; Metal on supported Apple hardware, CUDA on supported NVIDIA setups, or CPU"
          },
          {
            "Item": "vLLM, SGLang",
            "What the sources say": "Offered only on Linux when an NVIDIA or AMD GPU is detected"
          },
          {
            "Item": "Hardware",
            "What the sources say": "No RAM or VRAM figures are stated; the docs say larger models and longer contexts need more memory"
          }
        ],
        "note": "The Local LLM docs say the feature is included in the full edition and controlled by an optional-page switch in Settings; the sources do not define the editions further."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "How to Get Started",
        "content": [
          "**The steps follow the project’s quick-start and Local LLM guides; PromptQuorum has not run them.**"
        ],
        "numberedItems": [
          {
            "title": "Install and open it",
            "whyItMatters": "Download the package that matches your system and processor from the official download area and open EchoBird."
          },
          {
            "title": "Check the detected tools",
            "whyItMatters": "Open App Desktop to see which tools were found; use Refresh and the tool-path settings if one is missing."
          },
          {
            "title": "Add one working source",
            "whyItMatters": "Add an official account under Accounts or an API key under Models, or import existing configurations from the first-use guide."
          },
          {
            "title": "Apply it to a tool",
            "whyItMatters": "Select an installed tool in App Desktop, choose the account or model and apply or launch; an account and an API model are mutually exclusive."
          },
          {
            "title": "Optional: start a local model",
            "whyItMatters": "In Local LLM, download or scan model files, install a runtime, set model, port and context length, then click Start and later Stop."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the README or the documentation site; none has been tested.**"
        ],
        "items": [
          "**Install & Repair Agent.** Installs and repairs supported AI coding agents and shows which tools were detected in App Desktop.",
          "**Local LLM.** Downloads or scans model files, installs a runtime engine and starts a local service; stopping it requires the Stop button, and leaving the page does not stop it.",
          "**Smart Routes.** One local OpenAI-compatible and Anthropic-compatible endpoint with ordered sources and cooldown-based failover; the docs say it does not pool quotas.",
          "**Accounts and Models.** Saves accounts and API settings, shows quota where supported and imports existing local configurations.",
          "**Store and workflows.** A built-in app store and request statistics are described in the docs.",
          "**Multiple accounts.** The docs say not to assume allowances from several subscription accounts can be pooled."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**The documentation does not say what EchoBird sends out of your computer.** The quick-start guide says it scans supported local configurations and stores readable account authorizations and API model settings in Account Center and Model Center. Requests go to the account or provider source you apply, or to your local model service.",
          "The Smart Routes docs mention request information shown in a terminal view and request records connected to TokenPet credit. No privacy-policy, terms or imprint page was found on the site, so the company behind it is not named in what PromptQuorum read."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements. PromptQuorum has not inspected the code, the binaries or the network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers who want one app to install and switch several AI coding agents** and accept that the desktop source is no longer fully public.",
          "**People who want a guided route to a local model** through llama.cpp, with a local endpoint other tools can use.",
          "**Users comfortable reading release notes and a young, fast-moving project** (ten releases in about three weeks)."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Hands-on quality.** PromptQuorum ran no tasks, so how well installs, routes and local models work is the project’s statement.",
          "**License of current releases.** The NOTICE file covers v4.x and v5.0.0 to v6.4.9; no license statement for v6.5.x binaries was found.",
          "**Source access.** The README calls the restriction temporary; whether and when source returns is not stated.",
          "**Data sent out.** The docs do not describe telemetry or request storage in full, and nothing was checked in network traffic.",
          "**Price.** No price or edition table was found, so what “full edition” means is not confirmed."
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
            "App": "[Pinokio](/power-local-llm/pinokio-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop launcher that installs and runs open-source AI apps from Git repositories with one click"
          },
          {
            "App": "[DreamServer](/power-local-llm/dreamserver-review)",
            "Platforms": "Linux, Windows, Mac",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Self-hosted local AI server: one installer sets up local inference, a dashboard and chat"
          }
        ],
        "note": "Compare current price, license and platforms on each app’s own page before choosing; none of these was tested against EchoBird."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is EchoBird open source?",
            "a": "Partly. The NOTICE file says source up to v6.4.9 stays under MIT and that v6.4.9 was the last version with complete public desktop source; the README calls the current restriction temporary."
          },
          {
            "q": "Can EchoBird run a model on my own computer?",
            "a": "Yes, per the Local LLM docs: it manages model files, installs a runtime such as llama.cpp and starts a local service; the docs state no hardware figures."
          },
          {
            "q": "Does Smart Routes combine my subscriptions?",
            "a": "No. The docs say Smart Routes tries sources in priority order with cooldown-based failover and does not pool quotas from different providers."
          },
          {
            "q": "What is the latest version of EchoBird?",
            "a": "The latest release on GitHub is [v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8), published on 15 December 2026. Checked on 25 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "EchoBird is a desktop app that, per its README and docs, installs AI coding agents, manages model and account sources and can serve a local model, and it ships updates often. Against that, its desktop source has not been fully public since v6.4.9, no license statement for the v6.5.x binaries or price was found, the docs do not describe what leaves your computer, and the app stores account sign-ins and API keys. It suits developers who accept a desktop build without full public source for the convenience; readers who need auditable source should start with an app whose code is fully public."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[EchoBird on GitHub](https://github.com/edison7009/EchoBird) — README, license and sponsors list, checked 25 December 2026.",
          "[EchoBird v6.5.8 release](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8) — release date and installer files.",
          "[NOTICE file](https://github.com/edison7009/EchoBird/blob/main/NOTICE) — license history and the v6.4.9 source statement.",
          "[echobird.ai](https://echobird.ai/) — product page and download links, checked 25 December 2026.",
          "[Quick start](https://echobird.ai/docs/quick-start/), [Local LLM](https://echobird.ai/docs/local-models/), [Smart Routes](https://echobird.ai/docs/smart-access/) and [Accounts](https://echobird.ai/docs/accounts/) — setup, local runtimes, routing and account handling."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[CC Switch Review](/power-local-llm/cc-switch-review) — a desktop manager for AI coding tool providers.",
          "[Pinokio Review](/power-local-llm/pinokio-review) — a one-click launcher for AI apps.",
          "[DreamServer Review](/power-local-llm/dreamserver-review) — a self-hosted local AI stack.",
          "[Codex CLI Review](/power-local-llm/codex-cli-review) — one of the coding agents EchoBird can configure.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "EchoBird Review: AI Agent Installer With Local Models",
      "description": "EchoBird review: a desktop app that installs AI coding agents, manages model and account sources and can run a local model. Source and license history, local runtimes, routing, data handling and what the sources leave unconfirmed.",
      "url": "https://www.promptquorum.com/power-local-llm/echobird-review",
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
        "audienceType": "Developers evaluating a desktop installer and router for AI coding agents"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "EchoBird"
        },
        {
          "@type": "Thing",
          "name": "Local AI agent installer"
        },
        {
          "@type": "Thing",
          "name": "Smart Routes"
        },
        {
          "@type": "Thing",
          "name": "Local LLM"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/echobird-review"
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
          "name": "EchoBird Review",
          "item": "https://www.promptquorum.com/power-local-llm/echobird-review"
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
    "title": "EchoBird-Rezension: KI-Agenten-Installer mit lokalen Modellen",
    "seoTitle": "Vor der EchoBird-Installation: Quellcode nicht ganz offen",
    "intro": "EchoBird ist eine Desktop-App für Windows, macOS und Linux, die KI-Coding-Agenten installiert und repariert, Modell- und Kontoquellen verwaltet und einen lokalen Modellserver starten kann. Diese Rezension gibt README, NOTICE-Datei, Dokumentationsseite und das Release v6.5.8 wieder, Stand 25. Dezember 2026.",
    "metaDescription": "EchoBird installiert KI-Coding-Agenten und startet lokale Modelle; der Desktop-Quellcode ist nur bis v6.4.9 öffentlich, ein Preis fehlt. Grenzen, Optionen.",
    "twitterDescription": "EchoBird installiert KI-Coding-Agenten und startet lokale Modelle; der Desktop-Quellcode ist nur bis v6.4.9 öffentlich, ein Preis fehlt. Grenzen, Optionen.",
    "audience": "Entwickler und Tüftler, die wissen möchten, was EchoBird installiert, was es speichert, welche Teile des Quellcodes öffentlich sind und welche Angaben die Quellen unbestätigt lassen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "EchoBird Rezension",
    "targetKeywords": [
      "EchoBird Rezension",
      "EchoBird KI-Agenten Installer",
      "EchoBird lokales LLM",
      "EchoBird Smart Routes",
      "EchoBird Open Source",
      "EchoBird Lizenz",
      "EchoBird vs cc switch"
    ],
    "leadAnswerBlock": "**EchoBird (Version 6.5.8, veröffentlicht am 15. Dezember 2026) ist eine Desktop-App, die KI-Coding-Agenten installiert, Modell- und Kontoquellen verwaltet und ein lokales Modell ausführen kann.** **Laut öffentlichem Repository war v6.4.9 die letzte Version mit vollständigem öffentlichem Desktop-Quellcode; ein Preis ist nicht angegeben.** PromptQuorum hat es weder installiert noch getestet.",
    "quickAnswerTop": {
      "de": {
        "question": "Ist EchoBird Open Source?",
        "answer": "Nur teilweise. Die NOTICE-Datei sagt, der von v5.0.0 bis v6.4.9 veröffentlichte Desktop-Quellcode bleibe unter der MIT-Lizenz und v6.4.9 sei die letzte Version mit vollständigem öffentlichem Desktop-Quellcode. Laut README ist der Zugriff auf den bestehenden Produktquellcode vorerst eingeschränkt; eine Lizenzangabe für die v6.5.x-Binärdateien wurde nicht gefunden.",
        "bullets": [
          "Installiert und repariert laut README KI-Coding-Agenten und verwaltet Modell- und Kontoquellen.",
          "Das lokale LLM läuft auf allen drei Systemen über llama.cpp; vLLM und SGLang erscheinen nur unter Linux mit erkannter NVIDIA- oder AMD-GPU.",
          "Smart Routes gibt Ihren Werkzeugen einen lokalen Endpunkt mit Failover nach Priorität; laut Dokumentation werden Kontingente nicht gebündelt.",
          "Auf der Website, in der README und in der Dokumentation ist kein Preis angegeben."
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
        "label": "Bevor Sie EchoBird installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist EchoBird?",
        "anchor": "what-is-echobird"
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
            "text": "EchoBird ist eine Desktop-App, die KI-Coding-Agenten installiert, Ihre Modell- und Kontoeinstellungen speichert und ein lokales Modell über einen lokalen Endpunkt bereitstellen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die App, importieren oder fügen ein Konto oder einen API-Schlüssel hinzu, wählen ein Werkzeug und wenden die Einstellung an; für lokale Modelle lädt sie Dateien herunter und startet eine Laufzeit wie llama.cpp."
          }
        ],
        "items": [
          "Pflege: Version 6.5.8 erschien am 15. Dezember 2026, seit dem 23. November 2026 gab es zehn Releases, das Repository stammt vom 15. Februar 2026; eine Warnung vor veralteten Projekten entfällt.",
          "Lizenz: laut NOTICE-Datei MIT für Quellcode bis v6.4.9 und AGPL-3.0-or-later für v4.x und früher; eine Lizenzangabe für spätere Binärdateien wurde nicht gefunden.",
          "Datenfluss: Anfragen gehen an das gewählte Konto oder den gewählten Anbieter; was darüber hinaus Ihren Rechner verlässt, sagt die Dokumentation nicht.",
          "Installer: laut Release-Seite Windows .exe und .msi, macOS .dmg für Apple Silicon und Intel, Linux .deb und .rpm.",
          "Grundlage: README, NOTICE, Dokumentationsseite und Release-Seite, gelesen am 25. Dezember 2026, ohne eigenen Praxistest."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat EchoBird weder installiert noch getestet oder gemessen. Aussagen zu Funktionen, Routing und Datenschutz unten stammen vom Projekt selbst."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie EchoBird installieren",
        "content": "**EchoBirds Desktop-Quellcode ist seit v6.4.9 nicht mehr vollständig öffentlich, und die App kann Ihre Kontoanmeldungen und API-Schlüssel speichern; lesen Sie das vor dem ersten Start.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Laut [NOTICE-Datei](https://github.com/edison7009/EchoBird/blob/main/NOTICE) war v6.4.9 die letzte Version mit vollständigem öffentlichem Desktop-Quellcode; laut README ist der Zugriff auf bestehenden Produktquellcode vorerst eingeschränkt, und das Repository enthält Website, Dokumentation, Downloads und Release-Workflows.",
          "Daten, die den Rechner verlassen: Die [Seiten zu Fehlerbehebung und Einstellungen](https://echobird.ai/docs/troubleshooting/) sagen nicht, was die App nach außen sendet, eine Datenschutzerklärung wurde nicht gefunden, und die Smart-Routes-Dokumentation erwähnt Anfrageprotokolle, die mit TokenPet-Guthaben zusammenhängen.",
          "Vorsicht: Laut Schnellstart-Anleitung durchsucht EchoBird unterstützte lokale Konfigurationen und speichert lesbare Kontoautorisierungen und API-Modelleinstellungen; Sie würden also einer Desktop-App, deren Quellcode nicht mehr vollständig öffentlich ist, Ihre Anmeldungen und Schlüssel anvertrauen.",
          "Alternativen: [CC Switch](/de/power-local-llm/cc-switch-review), [Pinokio](/de/power-local-llm/pinokio-review) oder [DreamServer](/de/power-local-llm/dreamserver-review).",
          "Was diese Seite ergänzt: die Quellcode- und Lizenzgeschichte, die Trennung zwischen lokal und Cloud und die Installationsgrenzen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat EchoBird nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-echobird",
        "title": "Was ist EchoBird?",
        "content": [
          "**EchoBird ist eine Desktop-App, die KI-Coding-Agenten installiert, repariert und konfiguriert.** Laut README hat sie vier Szenarien: Agent installieren und reparieren, ein lokales LLM mit einem Klick, einen integrierten App-Store und einen App-Manager, mit einer gemeinsamen Modellquelle namens Model Nexus. Die Dokumentation nennt unter den konfigurierbaren Werkzeugen Claude Code, Codex CLI, Aider und OpenCode.",
          "Laut README ist die App mit Tauri und Rust gebaut. Das öffentliche Repository liegt unter [edison7009/EchoBird](https://github.com/edison7009/EchoBird), Website und Dokumentation unter [echobird.ai](https://echobird.ai/de/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**EchoBird installiert sich aus einem Paket für Ihr System oder mit einem einzeiligen Terminal-Befehl.**"
        ],
        "columns": [
          "Option",
          "Download oder Link"
        ],
        "rows": [
          {
            "Option": "Windows (x64)",
            "Download oder Link": "[EchoBird_6.5.8_Windows_x64-setup.exe](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64-setup.exe) oder [EchoBird_6.5.8_Windows_x64.msi](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64.msi)"
          },
          {
            "Option": "Mac (Apple Silicon, Intel)",
            "Download oder Link": "[EchoBird_6.5.8_macOS_arm64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_arm64.dmg) oder [EchoBird_6.5.8_macOS_x64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_x64.dmg)"
          },
          {
            "Option": "Linux (x64, arm64)",
            "Download oder Link": "[EchoBird_6.5.8_Linux_x64.deb](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.deb) oder [EchoBird_6.5.8_Linux_x64.rpm](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.rpm); arm64-Dateien stehen auf der Release-Seite"
          },
          {
            "Option": "Terminal",
            "Download oder Link": "`irm https://echobird.ai/install.ps1 | iex` (Windows PowerShell) oder `curl -fsSL https://echobird.ai/install.sh | sh`"
          },
          {
            "Option": "Preis",
            "Download oder Link": "Auf Website, README und Dokumentation ist kein Preis angegeben"
          },
          {
            "Option": "Website",
            "Download oder Link": "[echobird.ai](https://echobird.ai/de/)"
          },
          {
            "Option": "Quellcode",
            "Download oder Link": "[github.com/edison7009/EchoBird](https://github.com/edison7009/EchoBird), nach v6.4.9 nur Website, Dokumentation und Downloads"
          },
          {
            "Option": "Datenschutzerklärung",
            "Download oder Link": "Keine eigene Seite gefunden"
          }
        ],
        "note": "Geprüfte Version: 6.5.8, laut GitHub-Release-Seite am 15. Dezember 2026 veröffentlicht und zum Zeitpunkt der Prüfung das jüngste Upstream-Update. Pakete für Windows, macOS und Linux sind nicht austauschbar; wählen Sie das passende zu Ihrem Prozessor."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Das brauchen Sie",
        "content": [
          "**Die Dokumentation nennt keine Hardwarewerte; was Sie lokal ausführen, bestimmt die Last.**"
        ],
        "columns": [
          "Punkt",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Punkt": "Systeme",
            "Das sagen die Quellen": "Pakete für Windows x64, macOS (arm64 und x64) und Linux (x64 und arm64) werden veröffentlicht"
          },
          {
            "Punkt": "Quelle",
            "Das sagen die Quellen": "Ein offizielles Konto, ein API-Schlüssel oder ein lokales Modell, laut Schnellstart-Anleitung"
          },
          {
            "Punkt": "Lokale Laufzeit",
            "Das sagen die Quellen": "llama.cpp ist der Basispfad auf allen drei Systemen; Metal auf unterstützter Apple-Hardware, CUDA auf unterstützten NVIDIA-Setups oder CPU"
          },
          {
            "Punkt": "vLLM, SGLang",
            "Das sagen die Quellen": "Nur unter Linux, wenn eine NVIDIA- oder AMD-GPU erkannt wird"
          },
          {
            "Punkt": "Hardware",
            "Das sagen die Quellen": "RAM- oder VRAM-Werte sind nicht angegeben; laut Dokumentation brauchen größere Modelle und längere Kontexte mehr Speicher"
          }
        ],
        "note": "Laut Dokumentation zum lokalen LLM ist die Funktion in der Vollversion enthalten und über einen Schalter für optionale Seiten in den Einstellungen steuerbar; die Editionen werden in den Quellen nicht weiter erklärt."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "So gelingt der Einstieg",
        "content": [
          "**Die Schritte folgen den Schnellstart- und Lokal-LLM-Anleitungen des Projekts; PromptQuorum hat sie nicht ausgeführt.**"
        ],
        "numberedItems": [
          {
            "title": "Installieren und öffnen",
            "whyItMatters": "Laden Sie aus dem offiziellen Download-Bereich das zu Ihrem System und Prozessor passende Paket herunter und öffnen Sie EchoBird."
          },
          {
            "title": "Erkannte Werkzeuge prüfen",
            "whyItMatters": "Öffnen Sie den App-Desktop, um zu sehen, welche Werkzeuge gefunden wurden; fehlt eines, helfen „Aktualisieren“ und die Pfadeinstellungen."
          },
          {
            "title": "Eine funktionierende Quelle hinzufügen",
            "whyItMatters": "Fügen Sie unter „Konten“ ein offizielles Konto oder unter „Modelle“ einen API-Schlüssel hinzu oder importieren Sie bestehende Konfigurationen über die Erststart-Anleitung."
          },
          {
            "title": "Auf ein Werkzeug anwenden",
            "whyItMatters": "Wählen Sie im App-Desktop ein installiertes Werkzeug, das Konto oder Modell und wenden Sie es an oder starten Sie es; Konto und API-Modell schließen sich gegenseitig aus."
          },
          {
            "title": "Optional: lokales Modell starten",
            "whyItMatters": "Laden Sie unter „Lokales LLM“ Modelldateien herunter oder scannen Sie sie, installieren Sie eine Laufzeit, legen Sie Modell, Port und Kontextlänge fest, klicken Sie auf „Start“ und später auf „Stopp“."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Alle Punkte unten stammen aus README oder Dokumentationsseite; keiner wurde getestet.**"
        ],
        "items": [
          "**Agent installieren und reparieren.** Installiert und repariert unterstützte KI-Coding-Agenten und zeigt im App-Desktop, welche Werkzeuge erkannt wurden.",
          "**Lokales LLM.** Lädt Modelldateien herunter oder scannt sie, installiert eine Laufzeit und startet einen lokalen Dienst; beendet wird er nur mit der Stopp-Schaltfläche, das Verlassen der Seite genügt nicht.",
          "**Smart Routes.** Ein lokaler OpenAI- und Anthropic-kompatibler Endpunkt mit geordneten Quellen und Failover mit Abkühlzeit; laut Dokumentation werden Kontingente nicht gebündelt.",
          "**Konten und Modelle.** Speichert Konten und API-Einstellungen, zeigt wo unterstützt das Kontingent und importiert bestehende lokale Konfigurationen.",
          "**Store und Workflows.** Ein integrierter App-Store und Anfragestatistiken werden in der Dokumentation beschrieben.",
          "**Mehrere Konten.** Die Dokumentation rät, nicht anzunehmen, dass sich Kontingente mehrerer Abo-Konten bündeln lassen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerknutzung",
        "content": [
          "**Die Dokumentation sagt nicht, was EchoBird von Ihrem Rechner nach außen sendet.** Laut Schnellstart-Anleitung durchsucht die App unterstützte lokale Konfigurationen und speichert lesbare Kontoautorisierungen und API-Modelleinstellungen im Kontocenter und im Modellcenter. Anfragen gehen an die angewendete Konto- oder Anbieterquelle oder an Ihren lokalen Modelldienst.",
          "Die Smart-Routes-Dokumentation erwähnt Anfrageinformationen in einer Terminal-Ansicht und Anfrageprotokolle im Zusammenhang mit TokenPet-Guthaben. Auf der Website wurde weder eine Datenschutzerklärung noch ein Impressum oder eine Nutzungsbedingung gefunden; das Unternehmen dahinter wird in dem, was PromptQuorum gelesen hat, nicht genannt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Aussagen des Herstellers. PromptQuorum hat weder Code noch Binärdateien noch Netzwerkverkehr geprüft."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Entwickler, die mit einer App mehrere KI-Coding-Agenten installieren und umschalten möchten** und akzeptieren, dass der Desktop-Quellcode nicht mehr vollständig öffentlich ist.",
          "**Nutzer, die einen geführten Weg zu einem lokalen Modell** über llama.cpp suchen, mit einem lokalen Endpunkt, den andere Werkzeuge nutzen können.",
          "**Nutzer, die Release-Hinweise lesen und ein junges, schnell wachsendes Projekt** akzeptieren (zehn Releases in etwa drei Wochen)."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Qualität in der Praxis.** PromptQuorum hat keine Aufgaben ausgeführt; wie gut Installation, Routing und lokale Modelle funktionieren, ist die Aussage des Projekts.",
          "**Lizenz aktueller Releases.** Die NOTICE-Datei deckt v4.x sowie v5.0.0 bis v6.4.9 ab; eine Lizenzangabe für v6.5.x-Binärdateien wurde nicht gefunden.",
          "**Zugriff auf den Quellcode.** Die README nennt die Einschränkung vorübergehend; ob und wann der Quellcode zurückkehrt, steht nicht dort.",
          "**Gesendete Daten.** Die Dokumentation beschreibt Telemetrie oder die Speicherung von Anfragen nicht vollständig, und im Netzwerkverkehr wurde nichts geprüft.",
          "**Preis.** Eine Preis- oder Editionstabelle wurde nicht gefunden; was „Vollversion“ bedeutet, ist nicht bestätigt."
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
            "App": "[Pinokio](/de/power-local-llm/pinokio-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Desktop-Starter, der Open-Source-KI-Apps aus Git-Repositories mit einem Klick installiert und ausführt"
          },
          {
            "App": "[DreamServer](/de/power-local-llm/dreamserver-review)",
            "Plattformen": "Linux, Windows, Mac",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Hauptunterschied": "Selbst gehosteter lokaler KI-Server: ein Installer richtet lokale Inferenz, Dashboard und Chat ein"
          }
        ],
        "note": "Vergleichen Sie vor der Wahl aktuellen Preis, Lizenz und Plattformen auf der Seite der jeweiligen App; keine davon wurde gegen EchoBird getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist EchoBird Open Source?",
            "a": "Teilweise. Die NOTICE-Datei sagt, Quellcode bis v6.4.9 bleibe unter MIT und v6.4.9 sei die letzte Version mit vollständigem öffentlichem Desktop-Quellcode; die README nennt die aktuelle Einschränkung vorübergehend."
          },
          {
            "q": "Kann EchoBird ein Modell auf meinem eigenen Rechner ausführen?",
            "a": "Ja, laut Dokumentation zum lokalen LLM: Es verwaltet Modelldateien, installiert eine Laufzeit wie llama.cpp und startet einen lokalen Dienst; Hardwarewerte nennt die Dokumentation nicht."
          },
          {
            "q": "Bündelt Smart Routes meine Abos?",
            "a": "Nein. Laut Dokumentation probiert Smart Routes Quellen in Prioritätsreihenfolge mit Failover und Abkühlzeit und bündelt keine Kontingente verschiedener Anbieter."
          },
          {
            "q": "Was ist die aktuelle Version von EchoBird?",
            "a": "Das neueste Release auf GitHub ist [v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8), veröffentlicht am 15. Dezember 2026. Geprüft am 25. Dezember 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "EchoBird ist laut README und Dokumentation eine Desktop-App, die KI-Coding-Agenten installiert, Modell- und Kontoquellen verwaltet und ein lokales Modell bereitstellen kann, und sie erhält häufig Updates. Dagegen ist der Desktop-Quellcode seit v6.4.9 nicht mehr vollständig öffentlich, eine Lizenzangabe für die v6.5.x-Binärdateien und ein Preis wurden nicht gefunden, die Dokumentation beschreibt nicht, was Ihren Rechner verlässt, und die App speichert Kontoanmeldungen und API-Schlüssel. Sie eignet sich für Entwickler, die einen Desktop-Build ohne vollständigen öffentlichen Quellcode wegen der Bequemlichkeit akzeptieren; wer prüfbaren Quellcode braucht, sollte mit einer App beginnen, deren Code vollständig öffentlich ist."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[EchoBird auf GitHub](https://github.com/edison7009/EchoBird) — README, Lizenz und Sponsorenliste, geprüft am 25. Dezember 2026.",
          "[Release EchoBird v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8) — Veröffentlichungsdatum und Installer-Dateien.",
          "[NOTICE-Datei](https://github.com/edison7009/EchoBird/blob/main/NOTICE) — Lizenzgeschichte und Aussage zu v6.4.9.",
          "[echobird.ai](https://echobird.ai/de/) — Produktseite und Download-Links, geprüft am 25. Dezember 2026.",
          "[Schnellstart](https://echobird.ai/docs/quick-start/), [Lokales LLM](https://echobird.ai/docs/local-models/), [Smart Routes](https://echobird.ai/docs/smart-access/) und [Konten](https://echobird.ai/docs/accounts/) — Einrichtung, lokale Laufzeiten, Routing und Kontoverwaltung."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[CC-Switch-Rezension](/de/power-local-llm/cc-switch-review) — ein Desktop-Manager für Anbieter von KI-Coding-Werkzeugen.",
          "[Pinokio-Rezension](/de/power-local-llm/pinokio-review) — ein Ein-Klick-Starter für KI-Apps.",
          "[DreamServer-Rezension](/de/power-local-llm/dreamserver-review) — ein selbst gehosteter lokaler KI-Stack.",
          "[Codex-CLI-Rezension](/de/power-local-llm/codex-cli-review) — einer der Coding-Agenten, die EchoBird konfigurieren kann.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Reseña de EchoBird: instalador de agentes de IA con modelos locales",
    "seoTitle": "Antes de instalar EchoBird: código no totalmente público",
    "intro": "EchoBird es una aplicación de escritorio para Windows, macOS y Linux que instala y repara agentes de programación con IA, gestiona fuentes de modelos y cuentas y puede iniciar un servidor de modelos local. Esta reseña refleja su README, el archivo NOTICE, el sitio de documentación y la versión v6.5.8, según lo comprobado el 25 de diciembre de 2026.",
    "metaDescription": "EchoBird instala agentes de programación con IA y ejecuta modelos locales, pero su código de escritorio es público solo hasta la v6.4.9; sin precio.",
    "twitterDescription": "EchoBird instala agentes de programación con IA y ejecuta modelos locales, pero su código de escritorio es público solo hasta la v6.4.9; sin precio.",
    "audience": "Desarrolladores y aficionados que quieren saber qué instala EchoBird, qué guarda, qué partes de su código son públicas y qué afirmaciones dejan sin confirmar las fuentes.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de EchoBird",
    "targetKeywords": [
      "reseña de EchoBird",
      "EchoBird instalador de agentes de IA",
      "EchoBird LLM local",
      "EchoBird Smart Routes",
      "EchoBird código abierto",
      "EchoBird licencia",
      "EchoBird vs cc switch"
    ],
    "leadAnswerBlock": "**EchoBird (versión 6.5.8, publicada el 15 de diciembre de 2026) es una aplicación de escritorio que instala agentes de programación con IA, gestiona fuentes de modelos y cuentas y puede ejecutar un modelo local.** **Según su repositorio público, la v6.4.9 fue la última versión con el código de escritorio completo a la vista, y no se indica ningún precio.** PromptQuorum no la ha instalado ni probado.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Es EchoBird de código abierto?",
        "answer": "Solo en parte. El archivo NOTICE dice que el código de escritorio publicado de la v5.0.0 a la v6.4.9 sigue bajo licencia MIT y que la v6.4.9 fue la última versión con el código de escritorio público completo. El README dice que el acceso al código existente del producto está restringido por ahora, y no se encontró declaración de licencia para los binarios v6.5.x.",
        "bullets": [
          "Instala y repara agentes de programación con IA y gestiona fuentes de modelos y cuentas, según el README.",
          "El LLM local funciona con llama.cpp en los tres sistemas; vLLM y SGLang solo aparecen en Linux con una GPU NVIDIA o AMD detectada.",
          "Smart Routes ofrece a tus herramientas un único endpoint local con conmutación por prioridad; la documentación dice que no agrupa cuotas.",
          "No se indica precio en el sitio, el README ni la documentación."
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
        "label": "Antes de instalar EchoBird",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es EchoBird?",
        "anchor": "what-is-echobird"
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
            "text": "EchoBird es una aplicación de escritorio que instala agentes de programación con IA, guarda tus ajustes de modelos y cuentas y puede servir un modelo local mediante un endpoint local."
          },
          {
            "type": "plain-terms",
            "text": "Instalas la aplicación, importas o añades una cuenta o una clave de API, eliges una herramienta y aplicas el ajuste; para modelos locales descarga archivos e inicia un entorno de ejecución como llama.cpp."
          }
        ],
        "items": [
          "Mantenimiento: la versión 6.5.8 se publicó el 15 de diciembre de 2026, con diez versiones desde el 23 de noviembre de 2026, y el repositorio data del 15 de febrero de 2026; no se aplica ninguna advertencia de proyecto abandonado.",
          "Licencia: MIT para el código hasta la v6.4.9 y AGPL-3.0-or-later para la v4.x y anteriores, según el archivo NOTICE; no se encontró declaración de licencia para binarios posteriores.",
          "Flujo de datos: las peticiones van a la cuenta o proveedor que elijas; la documentación no dice qué más sale de tu equipo.",
          "Instaladores: Windows .exe y .msi, macOS .dmg para Apple silicon e Intel, Linux .deb y .rpm, según la página de la versión.",
          "Base: el README, NOTICE, el sitio de documentación y la página de la versión, leídos el 25 de diciembre de 2026, sin pruebas prácticas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, probado ni evaluado EchoBird. Las afirmaciones sobre funciones, enrutamiento y privacidad que siguen son del propio proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar EchoBird",
        "content": "**El código de escritorio de EchoBird no es completamente público desde la v6.4.9 y la aplicación puede guardar tus inicios de sesión y claves de API; léelo antes del primer arranque.**",
        "items": [
          "Lo que una instalación rápida no muestra: según el [archivo NOTICE](https://github.com/edison7009/EchoBird/blob/main/NOTICE), la v6.4.9 fue la última versión con el código de escritorio público completo; el README dice que el acceso al código existente del producto está restringido por ahora, y el repositorio aloja el sitio web, la documentación, las descargas y los flujos de publicación.",
          "Datos que salen del equipo: las [páginas de solución de problemas y ajustes](https://echobird.ai/docs/troubleshooting/) no indican qué envía la aplicación, no se encontró una política de privacidad y la documentación de Smart Routes menciona registros de peticiones vinculados al crédito de TokenPet.",
          "Ten cuidado: según la guía de inicio rápido, EchoBird analiza las configuraciones locales compatibles y guarda autorizaciones de cuentas y ajustes de modelos de API legibles, así que entregarías tus inicios de sesión y claves a una aplicación de escritorio cuyo código ya no es totalmente público.",
          "Alternativas: [CC Switch](/es/power-local-llm/cc-switch-review), [Pinokio](/es/power-local-llm/pinokio-review) o [DreamServer](/es/power-local-llm/dreamserver-review).",
          "Lo que añade esta página: la historia del código y la licencia, la separación entre local y nube y los límites de instalación en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado EchoBird."
      },
      "overview": {
        "id": "what-is-echobird",
        "title": "¿Qué es EchoBird?",
        "content": [
          "**EchoBird es una aplicación de escritorio que instala, repara y configura agentes de programación con IA.** Según el README tiene cuatro escenarios: instalar y reparar agentes, un LLM local con un clic, una tienda de aplicaciones integrada y un gestor de aplicaciones, con una fuente de modelos compartida llamada Model Nexus. La documentación cita Claude Code, Codex CLI, Aider y OpenCode entre las herramientas que puede configurar.",
          "Según el README, la aplicación está hecha con Tauri y Rust. El repositorio público está en [edison7009/EchoBird](https://github.com/edison7009/EchoBird) y el sitio y la documentación en [echobird.ai](https://echobird.ai/es/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**EchoBird se instala desde un paquete para tu sistema o con un comando de una línea en la terminal.**"
        ],
        "columns": [
          "Opción",
          "Descarga o enlace"
        ],
        "rows": [
          {
            "Opción": "Windows (x64)",
            "Descarga o enlace": "[EchoBird_6.5.8_Windows_x64-setup.exe](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64-setup.exe) o [EchoBird_6.5.8_Windows_x64.msi](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64.msi)"
          },
          {
            "Opción": "Mac (Apple silicon, Intel)",
            "Descarga o enlace": "[EchoBird_6.5.8_macOS_arm64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_arm64.dmg) o [EchoBird_6.5.8_macOS_x64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_x64.dmg)"
          },
          {
            "Opción": "Linux (x64, arm64)",
            "Descarga o enlace": "[EchoBird_6.5.8_Linux_x64.deb](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.deb) o [EchoBird_6.5.8_Linux_x64.rpm](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.rpm); los archivos arm64 están en la página de la versión"
          },
          {
            "Opción": "Terminal",
            "Descarga o enlace": "`irm https://echobird.ai/install.ps1 | iex` (Windows PowerShell) o `curl -fsSL https://echobird.ai/install.sh | sh`"
          },
          {
            "Opción": "Precio",
            "Descarga o enlace": "No se indica precio en el sitio, el README ni la documentación"
          },
          {
            "Opción": "Sitio web",
            "Descarga o enlace": "[echobird.ai](https://echobird.ai/es/)"
          },
          {
            "Opción": "Código fuente",
            "Descarga o enlace": "[github.com/edison7009/EchoBird](https://github.com/edison7009/EchoBird), solo sitio, documentación y descargas tras la v6.4.9"
          },
          {
            "Opción": "Política de privacidad",
            "Descarga o enlace": "No se encontró una página aparte"
          }
        ],
        "note": "Versión revisada: 6.5.8, publicada el 15 de diciembre de 2026 según la página de versiones de GitHub, la última actualización upstream en el momento de la comprobación. Los paquetes de Windows, macOS y Linux no son intercambiables; elige el que corresponda a tu procesador."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Qué necesitas",
        "content": [
          "**La documentación no da cifras de hardware; lo que ejecutes en local determina la carga.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Sistemas",
            "Qué dicen las fuentes": "Se publican paquetes para Windows x64, macOS (arm64 y x64) y Linux (x64 y arm64)"
          },
          {
            "Elemento": "Fuente",
            "Qué dicen las fuentes": "Una cuenta oficial, una clave de API o un modelo local, según la guía de inicio rápido"
          },
          {
            "Elemento": "Entorno local",
            "Qué dicen las fuentes": "llama.cpp es la vía básica en los tres sistemas; Metal en hardware Apple compatible, CUDA en configuraciones NVIDIA compatibles o CPU"
          },
          {
            "Elemento": "vLLM, SGLang",
            "Qué dicen las fuentes": "Solo en Linux cuando se detecta una GPU NVIDIA o AMD"
          },
          {
            "Elemento": "Hardware",
            "Qué dicen las fuentes": "No se indican cifras de RAM ni de VRAM; la documentación dice que los modelos grandes y los contextos largos necesitan más memoria"
          }
        ],
        "note": "La documentación del LLM local dice que la función está incluida en la edición completa y se controla con un interruptor de páginas opcionales en Ajustes; las fuentes no definen más las ediciones."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Cómo empezar",
        "content": [
          "**Los pasos siguen las guías de inicio rápido y de LLM local del proyecto; PromptQuorum no los ha ejecutado.**"
        ],
        "numberedItems": [
          {
            "title": "Instala y abre",
            "whyItMatters": "Descarga del área oficial de descargas el paquete que corresponda a tu sistema y procesador y abre EchoBird."
          },
          {
            "title": "Revisa las herramientas detectadas",
            "whyItMatters": "Abre App Desktop para ver qué herramientas se encontraron; si falta alguna, usa Actualizar y los ajustes de ruta."
          },
          {
            "title": "Añade una fuente que funcione",
            "whyItMatters": "Añade una cuenta oficial en Cuentas o una clave de API en Modelos, o importa configuraciones existentes desde la guía del primer uso."
          },
          {
            "title": "Aplícala a una herramienta",
            "whyItMatters": "En App Desktop elige una herramienta instalada, la cuenta o el modelo y aplica o inicia; una cuenta y un modelo de API son excluyentes."
          },
          {
            "title": "Opcional: inicia un modelo local",
            "whyItMatters": "En LLM local descarga o escanea archivos de modelo, instala un entorno de ejecución, fija modelo, puerto y longitud de contexto, pulsa Iniciar y después Detener."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Todo lo que sigue procede del README o del sitio de documentación; nada se ha probado.**"
        ],
        "items": [
          "**Instalar y reparar agentes.** Instala y repara agentes de programación con IA compatibles y muestra en App Desktop qué herramientas se detectaron.",
          "**LLM local.** Descarga o escanea archivos de modelo, instala un entorno de ejecución e inicia un servicio local; solo se detiene con el botón Detener, salir de la página no lo detiene.",
          "**Smart Routes.** Un endpoint local compatible con OpenAI y con Anthropic, con fuentes ordenadas y conmutación con tiempo de espera; la documentación dice que no agrupa cuotas.",
          "**Cuentas y modelos.** Guarda cuentas y ajustes de API, muestra la cuota cuando es posible e importa configuraciones locales existentes.",
          "**Tienda y flujos de trabajo.** La documentación describe una tienda de aplicaciones integrada y estadísticas de peticiones.",
          "**Varias cuentas.** La documentación dice que no se debe suponer que las cuotas de varias cuentas de suscripción puedan agruparse."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**La documentación no dice qué envía EchoBird fuera de tu equipo.** Según la guía de inicio rápido, analiza las configuraciones locales compatibles y guarda autorizaciones de cuentas y ajustes de modelos de API legibles en el Centro de cuentas y el Centro de modelos. Las peticiones van a la cuenta o proveedor que apliques o a tu servicio de modelo local.",
          "La documentación de Smart Routes menciona información de peticiones en una vista de terminal y registros de peticiones vinculados al crédito de TokenPet. No se encontró en el sitio política de privacidad, términos ni aviso legal, así que la empresa responsable no se nombra en lo que PromptQuorum leyó."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del fabricante. PromptQuorum no ha inspeccionado el código, los binarios ni el tráfico de red."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que quieren una sola aplicación para instalar y cambiar entre varios agentes de programación con IA** y aceptan que el código de escritorio ya no es totalmente público.",
          "**Quienes buscan una vía guiada hacia un modelo local** mediante llama.cpp, con un endpoint local que otras herramientas puedan usar.",
          "**Usuarios que leen las notas de versión y aceptan un proyecto joven y de cambios rápidos** (diez versiones en unas tres semanas)."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad en la práctica.** PromptQuorum no ejecutó tareas, así que lo bien que funcionen las instalaciones, el enrutamiento y los modelos locales es lo que afirma el proyecto.",
          "**Licencia de las versiones actuales.** El archivo NOTICE cubre la v4.x y de la v5.0.0 a la v6.4.9; no se encontró declaración de licencia para los binarios v6.5.x.",
          "**Acceso al código.** El README llama temporal a la restricción; no indica si el código volverá ni cuándo.",
          "**Datos enviados.** La documentación no describe por completo la telemetría ni el almacenamiento de peticiones, y no se comprobó nada en el tráfico de red.",
          "**Precio.** No se encontró tabla de precios ni de ediciones, así que no se confirma qué significa «edición completa»."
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
            "Diferencia clave": "Gestor de escritorio que cambia de proveedor para herramientas de programación con IA, con enrutamiento local y conmutación opcionales"
          },
          {
            "App": "[Pinokio](/es/power-local-llm/pinokio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Lanzador de escritorio que instala y ejecuta aplicaciones de IA de código abierto desde repositorios Git con un clic"
          },
          {
            "App": "[DreamServer](/es/power-local-llm/dreamserver-review)",
            "Plataformas": "Linux, Windows, Mac",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Servidor de IA local autoalojado: un instalador prepara inferencia local, panel y chat"
          }
        ],
        "note": "Compara el precio, la licencia y las plataformas actuales en la página de cada aplicación antes de elegir; ninguna se probó frente a EchoBird."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es EchoBird de código abierto?",
            "a": "En parte. El archivo NOTICE dice que el código hasta la v6.4.9 sigue bajo MIT y que la v6.4.9 fue la última versión con el código de escritorio público completo; el README califica de temporal la restricción actual."
          },
          {
            "q": "¿Puede EchoBird ejecutar un modelo en mi propio equipo?",
            "a": "Sí, según la documentación del LLM local: gestiona archivos de modelo, instala un entorno como llama.cpp e inicia un servicio local; la documentación no da cifras de hardware."
          },
          {
            "q": "¿Smart Routes combina mis suscripciones?",
            "a": "No. Según la documentación, Smart Routes prueba las fuentes por orden de prioridad con conmutación y tiempo de espera, y no agrupa cuotas de distintos proveedores."
          },
          {
            "q": "¿Cuál es la última versión de EchoBird?",
            "a": "La última versión en GitHub es [v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8), publicada el 15 de diciembre de 2026. Comprobado el 25 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Según su README y su documentación, EchoBird es una aplicación de escritorio que instala agentes de programación con IA, gestiona fuentes de modelos y cuentas y puede servir un modelo local, y recibe actualizaciones con frecuencia. En contra, su código de escritorio ya no es totalmente público desde la v6.4.9, no se encontró declaración de licencia para los binarios v6.5.x ni precio, la documentación no describe qué sale de tu equipo y la aplicación guarda inicios de sesión y claves de API. Encaja con desarrolladores que aceptan una compilación de escritorio cerrada por comodidad; quien necesite código auditable debería empezar por una aplicación con el código totalmente público."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[EchoBird en GitHub](https://github.com/edison7009/EchoBird) — README, licencia y lista de patrocinadores, comprobado el 25 de diciembre de 2026.",
          "[Versión EchoBird v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8) — fecha de publicación y archivos de instalación.",
          "[Archivo NOTICE](https://github.com/edison7009/EchoBird/blob/main/NOTICE) — historia de licencias y declaración sobre la v6.4.9.",
          "[echobird.ai](https://echobird.ai/es/) — página del producto y enlaces de descarga, comprobado el 25 de diciembre de 2026.",
          "[Inicio rápido](https://echobird.ai/docs/quick-start/), [LLM local](https://echobird.ai/docs/local-models/), [Smart Routes](https://echobird.ai/docs/smart-access/) y [Cuentas](https://echobird.ai/docs/accounts/) — configuración, entornos locales, enrutamiento y gestión de cuentas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de CC Switch](/es/power-local-llm/cc-switch-review) — un gestor de escritorio para proveedores de herramientas de programación con IA.",
          "[Reseña de Pinokio](/es/power-local-llm/pinokio-review) — un lanzador de aplicaciones de IA con un clic.",
          "[Reseña de DreamServer](/es/power-local-llm/dreamserver-review) — una pila de IA local autoalojada.",
          "[Reseña de Codex CLI](/es/power-local-llm/codex-cli-review) — uno de los agentes de programación que EchoBird puede configurar.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Avis sur EchoBird : installeur d’agents IA et modèles locaux",
    "seoTitle": "Avant d’installer EchoBird : code partiellement public",
    "intro": "EchoBird est une application de bureau pour Windows, macOS et Linux qui installe et répare des agents de programmation IA, gère des sources de modèles et de comptes et peut lancer un serveur de modèles local. Cet avis reflète son README, son fichier NOTICE, son site de documentation et la version v6.5.8, vérifiés le 25 décembre 2026.",
    "metaDescription": "EchoBird installe des agents IA de programmation et lance des modèles locaux, mais son code de bureau n’est plus public après la v6.4.9 ; aucun prix.",
    "twitterDescription": "EchoBird installe des agents IA de programmation et lance des modèles locaux, mais son code de bureau n’est plus public après la v6.4.9 ; aucun prix.",
    "audience": "Développeurs et bricoleurs qui veulent savoir ce qu’EchoBird installe, ce qu’il enregistre, quelles parties de son code sont publiques et quelles affirmations les sources laissent non confirmées.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis sur EchoBird",
    "targetKeywords": [
      "avis sur EchoBird",
      "EchoBird installeur d’agents IA",
      "EchoBird LLM local",
      "EchoBird Smart Routes",
      "EchoBird open source",
      "EchoBird licence",
      "EchoBird vs cc switch"
    ],
    "leadAnswerBlock": "**EchoBird (version 6.5.8, publiée le 15 décembre 2026) est une application de bureau qui installe des agents de programmation IA, gère des sources de modèles et de comptes et peut exécuter un modèle local.** **Selon son dépôt public, la v6.4.9 était la dernière version dont le code de bureau complet était public ; aucun prix n’est indiqué.** PromptQuorum ne l’a ni installé ni testé.",
    "quickAnswerTop": {
      "fr": {
        "question": "EchoBird est-il open source ?",
        "answer": "Seulement en partie. Le fichier NOTICE indique que le code de bureau publié de la v5.0.0 à la v6.4.9 reste sous licence MIT et que la v6.4.9 était la dernière version avec le code de bureau public complet. Le README dit que l’accès au code existant du produit est restreint pour le moment, et aucune déclaration de licence n’a été trouvée pour les binaires v6.5.x.",
        "bullets": [
          "Installe et répare des agents de programmation IA et gère des sources de modèles et de comptes, d’après le README.",
          "Le LLM local passe par llama.cpp sur les trois systèmes ; vLLM et SGLang n’apparaissent que sous Linux avec un GPU NVIDIA ou AMD détecté.",
          "Smart Routes donne à vos outils un seul point d’accès local avec basculement par priorité ; la documentation dit qu’il ne mutualise pas les quotas.",
          "Aucun prix n’est indiqué sur le site, dans le README ni dans la documentation."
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
        "label": "Avant d’installer EchoBird",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que EchoBird ?",
        "anchor": "what-is-echobird"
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
            "text": "EchoBird est une application de bureau qui installe des agents de programmation IA, enregistre vos réglages de modèles et de comptes et peut servir un modèle local via un point d’accès local."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l’application, importez ou ajoutez un compte ou une clé d’API, choisissez un outil et appliquez le réglage ; pour les modèles locaux, elle télécharge des fichiers et lance un moteur comme llama.cpp."
          }
        ],
        "items": [
          "Maintenance : la version 6.5.8 est sortie le 15 décembre 2026, avec dix versions depuis le 23 novembre 2026, et le dépôt date du 15 février 2026 ; aucun avertissement de projet abandonné ne s’applique.",
          "Licence : MIT pour le code jusqu’à la v6.4.9 et AGPL-3.0-or-later pour la v4.x et antérieures, d’après le fichier NOTICE ; aucune déclaration de licence n’a été trouvée pour les binaires suivants.",
          "Flux de données : les requêtes vont au compte ou au fournisseur choisi ; la documentation ne dit pas ce qui quitte d’autre votre ordinateur.",
          "Installeurs : Windows .exe et .msi, macOS .dmg pour Apple silicon et Intel, Linux .deb et .rpm, d’après la page de la version.",
          "Base : le README, NOTICE, le site de documentation et la page de la version, lus le 25 décembre 2026, sans test pratique."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni testé, ni évalué EchoBird. Les affirmations sur les fonctions, le routage et la confidentialité ci-dessous viennent du projet lui-même."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer EchoBird",
        "content": "**Le code de bureau d’EchoBird n’est plus entièrement public depuis la v6.4.9 et l’application peut conserver vos connexions et clés d’API ; lisez ceci avant le premier lancement.**",
        "items": [
          "Ce qu’une installation rapide ne montre pas : d’après le [fichier NOTICE](https://github.com/edison7009/EchoBird/blob/main/NOTICE), la v6.4.9 était la dernière version avec le code de bureau public complet ; le README dit que l’accès au code existant du produit est restreint pour le moment, et le dépôt héberge le site, la documentation, les téléchargements et les workflows de publication.",
          "Données qui quittent la machine : les [pages de dépannage et de réglages](https://echobird.ai/docs/troubleshooting/) n’indiquent pas ce que l’application envoie, aucune politique de confidentialité n’a été trouvée et la documentation de Smart Routes mentionne des enregistrements de requêtes liés au crédit TokenPet.",
          "Soyez prudent : d’après le guide de démarrage rapide, EchoBird analyse les configurations locales prises en charge et enregistre des autorisations de compte et des réglages de modèles d’API lisibles ; vous confieriez donc vos connexions et vos clés à une application de bureau dont le code n’est plus entièrement public.",
          "Alternatives : [CC Switch](/fr/power-local-llm/cc-switch-review), [Pinokio](/fr/power-local-llm/pinokio-review) ou [DreamServer](/fr/power-local-llm/dreamserver-review).",
          "Ce que cette page ajoute : l’historique du code et de la licence, la séparation local/cloud et les limites d’installation au même endroit."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé EchoBird."
      },
      "overview": {
        "id": "what-is-echobird",
        "title": "Qu’est-ce que EchoBird ?",
        "content": [
          "**EchoBird est une application de bureau qui installe, répare et configure des agents de programmation IA.** D’après le README, elle propose quatre scénarios : installer et réparer un agent, un LLM local en un clic, une boutique d’applications intégrée et un gestionnaire d’applications, avec une source de modèles partagée appelée Model Nexus. La documentation cite Claude Code, Codex CLI, Aider et OpenCode parmi les outils configurables.",
          "D’après le README, l’application est construite avec Tauri et Rust. Le dépôt public se trouve sur [edison7009/EchoBird](https://github.com/edison7009/EchoBird), le site et la documentation sur [echobird.ai](https://echobird.ai/fr/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**EchoBird s’installe depuis un paquet adapté à votre système ou avec une commande d’une ligne dans le terminal.**"
        ],
        "columns": [
          "Option",
          "Téléchargement ou lien"
        ],
        "rows": [
          {
            "Option": "Windows (x64)",
            "Téléchargement ou lien": "[EchoBird_6.5.8_Windows_x64-setup.exe](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64-setup.exe) ou [EchoBird_6.5.8_Windows_x64.msi](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64.msi)"
          },
          {
            "Option": "Mac (Apple silicon, Intel)",
            "Téléchargement ou lien": "[EchoBird_6.5.8_macOS_arm64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_arm64.dmg) ou [EchoBird_6.5.8_macOS_x64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_x64.dmg)"
          },
          {
            "Option": "Linux (x64, arm64)",
            "Téléchargement ou lien": "[EchoBird_6.5.8_Linux_x64.deb](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.deb) ou [EchoBird_6.5.8_Linux_x64.rpm](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.rpm) ; les fichiers arm64 sont sur la page de la version"
          },
          {
            "Option": "Terminal",
            "Téléchargement ou lien": "`irm https://echobird.ai/install.ps1 | iex` (Windows PowerShell) ou `curl -fsSL https://echobird.ai/install.sh | sh`"
          },
          {
            "Option": "Prix",
            "Téléchargement ou lien": "Aucun prix indiqué sur le site, le README ni la documentation"
          },
          {
            "Option": "Site web",
            "Téléchargement ou lien": "[echobird.ai](https://echobird.ai/fr/)"
          },
          {
            "Option": "Code source",
            "Téléchargement ou lien": "[github.com/edison7009/EchoBird](https://github.com/edison7009/EchoBird), seulement site, documentation et téléchargements après la v6.4.9"
          },
          {
            "Option": "Politique de confidentialité",
            "Téléchargement ou lien": "Aucune page distincte trouvée"
          }
        ],
        "note": "Version examinée : 6.5.8, publiée le 15 décembre 2026 d’après la page de version GitHub, dernière mise à jour amont au moment de la vérification. Les paquets Windows, macOS et Linux ne sont pas interchangeables ; choisissez celui qui correspond à votre processeur."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Ce qu’il vous faut",
        "content": [
          "**La documentation ne donne aucun chiffre de matériel ; ce que vous exécutez en local détermine la charge.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Systèmes",
            "Ce que disent les sources": "Des paquets sont publiés pour Windows x64, macOS (arm64 et x64) et Linux (x64 et arm64)"
          },
          {
            "Élément": "Source",
            "Ce que disent les sources": "Un compte officiel, une clé d’API ou un modèle local, d’après le guide de démarrage rapide"
          },
          {
            "Élément": "Moteur local",
            "Ce que disent les sources": "llama.cpp est la voie de base sur les trois systèmes ; Metal sur le matériel Apple pris en charge, CUDA sur les configurations NVIDIA prises en charge, ou le CPU"
          },
          {
            "Élément": "vLLM, SGLang",
            "Ce que disent les sources": "Proposés uniquement sous Linux lorsqu’un GPU NVIDIA ou AMD est détecté"
          },
          {
            "Élément": "Matériel",
            "Ce que disent les sources": "Aucun chiffre de RAM ou de VRAM n’est donné ; la documentation indique que les gros modèles et les longs contextes demandent plus de mémoire"
          }
        ],
        "note": "La documentation du LLM local indique que la fonction est incluse dans l’édition complète et pilotée par un interrupteur de pages optionnelles dans les réglages ; les sources ne définissent pas davantage les éditions."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Premiers pas",
        "content": [
          "**Les étapes suivent les guides de démarrage rapide et de LLM local du projet ; PromptQuorum ne les a pas exécutées.**"
        ],
        "numberedItems": [
          {
            "title": "Installer et ouvrir",
            "whyItMatters": "Téléchargez depuis l’espace de téléchargement officiel le paquet correspondant à votre système et à votre processeur, puis ouvrez EchoBird."
          },
          {
            "title": "Vérifier les outils détectés",
            "whyItMatters": "Ouvrez App Desktop pour voir les outils trouvés ; s’il en manque un, utilisez Actualiser et les réglages de chemin."
          },
          {
            "title": "Ajouter une source fonctionnelle",
            "whyItMatters": "Ajoutez un compte officiel dans Comptes ou une clé d’API dans Modèles, ou importez des configurations existantes depuis le guide de première utilisation."
          },
          {
            "title": "L’appliquer à un outil",
            "whyItMatters": "Dans App Desktop, choisissez un outil installé, le compte ou le modèle, puis appliquez ou lancez ; un compte et un modèle d’API s’excluent mutuellement."
          },
          {
            "title": "Facultatif : lancer un modèle local",
            "whyItMatters": "Dans LLM local, téléchargez ou analysez des fichiers de modèle, installez un moteur, réglez modèle, port et longueur de contexte, puis cliquez sur Démarrer et plus tard sur Arrêter."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Tout ce qui suit provient du README ou du site de documentation ; rien n’a été testé.**"
        ],
        "items": [
          "**Installer et réparer des agents.** Installe et répare les agents de programmation IA pris en charge et montre dans App Desktop quels outils ont été détectés.",
          "**LLM local.** Télécharge ou analyse des fichiers de modèle, installe un moteur et démarre un service local ; il ne s’arrête qu’avec le bouton Arrêter, quitter la page ne suffit pas.",
          "**Smart Routes.** Un point d’accès local compatible OpenAI et Anthropic, avec des sources ordonnées et un basculement avec délai de refroidissement ; la documentation dit qu’il ne mutualise pas les quotas.",
          "**Comptes et modèles.** Enregistre comptes et réglages d’API, affiche le quota lorsque c’est possible et importe les configurations locales existantes.",
          "**Boutique et workflows.** La documentation décrit une boutique d’applications intégrée et des statistiques de requêtes.",
          "**Plusieurs comptes.** La documentation déconseille de supposer que les quotas de plusieurs comptes d’abonnement puissent être mutualisés."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et usage du réseau",
        "content": [
          "**La documentation ne dit pas ce qu’EchoBird envoie hors de votre ordinateur.** D’après le guide de démarrage rapide, l’application analyse les configurations locales prises en charge et enregistre des autorisations de compte et des réglages de modèles d’API lisibles dans le Centre de comptes et le Centre de modèles. Les requêtes vont à la source de compte ou de fournisseur appliquée, ou à votre service de modèle local.",
          "La documentation de Smart Routes mentionne des informations de requêtes dans une vue terminal et des enregistrements de requêtes liés au crédit TokenPet. Aucune politique de confidentialité, aucune condition d’utilisation ni aucune mention légale n’ont été trouvées sur le site, donc l’entreprise derrière le produit n’est pas nommée dans ce que PromptQuorum a lu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur. PromptQuorum n’a inspecté ni le code, ni les binaires, ni le trafic réseau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les développeurs qui veulent une seule application pour installer et basculer entre plusieurs agents de programmation IA** et acceptent que le code de bureau ne soit plus entièrement public.",
          "**Ceux qui cherchent un chemin guidé vers un modèle local** via llama.cpp, avec un point d’accès local utilisable par d’autres outils.",
          "**Les utilisateurs qui lisent les notes de version et acceptent un projet jeune et très actif** (dix versions en environ trois semaines)."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité en pratique.** PromptQuorum n’a exécuté aucune tâche : le bon fonctionnement des installations, du routage et des modèles locaux est la déclaration du projet.",
          "**Licence des versions actuelles.** Le fichier NOTICE couvre la v4.x et la v5.0.0 à la v6.4.9 ; aucune déclaration de licence n’a été trouvée pour les binaires v6.5.x.",
          "**Accès au code source.** Le README qualifie la restriction de temporaire ; il n’indique ni si ni quand le code reviendra.",
          "**Données envoyées.** La documentation ne décrit pas entièrement la télémétrie ni l’enregistrement des requêtes, et rien n’a été vérifié dans le trafic réseau.",
          "**Prix.** Aucun tableau de prix ou d’éditions n’a été trouvé ; le sens d’« édition complète » n’est pas confirmé."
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
            "Différence clé": "Gestionnaire de bureau qui change de fournisseur pour les outils de programmation IA, avec routage local et basculement en option"
          },
          {
            "Application": "[Pinokio](/fr/power-local-llm/pinokio-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Lanceur de bureau qui installe et exécute des applications d’IA open source depuis des dépôts Git en un clic"
          },
          {
            "Application": "[DreamServer](/fr/power-local-llm/dreamserver-review)",
            "Plateformes": "Linux, Windows, Mac",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Serveur d’IA local auto-hébergé : un installeur met en place inférence locale, tableau de bord et chat"
          }
        ],
        "note": "Comparez le prix, la licence et les plateformes actuels sur la page de chaque application avant de choisir ; aucune n’a été testée face à EchoBird."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "EchoBird est-il open source ?",
            "a": "En partie. Le fichier NOTICE indique que le code jusqu’à la v6.4.9 reste sous MIT et que la v6.4.9 était la dernière version avec le code de bureau public complet ; le README qualifie la restriction actuelle de temporaire."
          },
          {
            "q": "EchoBird peut-il exécuter un modèle sur mon propre ordinateur ?",
            "a": "Oui, d’après la documentation du LLM local : il gère des fichiers de modèle, installe un moteur comme llama.cpp et démarre un service local ; la documentation ne donne aucun chiffre de matériel."
          },
          {
            "q": "Smart Routes combine-t-il mes abonnements ?",
            "a": "Non. D’après la documentation, Smart Routes essaie les sources par ordre de priorité avec basculement et délai de refroidissement, et ne mutualise pas les quotas de fournisseurs différents."
          },
          {
            "q": "Quelle est la dernière version d’EchoBird ?",
            "a": "La dernière version sur GitHub est [v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8), publiée le 15 décembre 2026. Vérifié le 25 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "D’après son README et sa documentation, EchoBird est une application de bureau qui installe des agents de programmation IA, gère des sources de modèles et de comptes et peut servir un modèle local, avec des mises à jour fréquentes. En contrepartie, son code de bureau n’est plus entièrement public depuis la v6.4.9, aucune déclaration de licence pour les binaires v6.5.x ni aucun prix n’ont été trouvés, la documentation ne décrit pas ce qui quitte votre ordinateur et l’application enregistre des connexions et des clés d’API. Elle convient aux développeurs qui acceptent par commodité une version de bureau sans code entièrement public ; qui exige un code auditable devrait commencer par une application dont le code est entièrement public."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[EchoBird sur GitHub](https://github.com/edison7009/EchoBird) — README, licence et liste de sponsors, vérifiés le 25 décembre 2026.",
          "[Version EchoBird v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8) — date de publication et fichiers d’installation.",
          "[Fichier NOTICE](https://github.com/edison7009/EchoBird/blob/main/NOTICE) — historique des licences et déclaration sur la v6.4.9.",
          "[echobird.ai](https://echobird.ai/fr/) — page du produit et liens de téléchargement, vérifiés le 25 décembre 2026.",
          "[Démarrage rapide](https://echobird.ai/docs/quick-start/), [LLM local](https://echobird.ai/docs/local-models/), [Smart Routes](https://echobird.ai/docs/smart-access/) et [Comptes](https://echobird.ai/docs/accounts/) — configuration, moteurs locaux, routage et gestion des comptes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur CC Switch](/fr/power-local-llm/cc-switch-review) — un gestionnaire de bureau pour les fournisseurs d’outils de programmation IA.",
          "[Avis sur Pinokio](/fr/power-local-llm/pinokio-review) — un lanceur d’applications d’IA en un clic.",
          "[Avis sur DreamServer](/fr/power-local-llm/dreamserver-review) — une pile d’IA locale auto-hébergée.",
          "[Avis sur Codex CLI](/fr/power-local-llm/codex-cli-review) — l’un des agents de programmation qu’EchoBird peut configurer.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "EchoBirdレビュー：AIエージェント導入とローカルモデル",
    "seoTitle": "EchoBird導入前に：ソースは全体が公開ではない",
    "intro": "EchoBirdは、AIコーディングエージェントのインストールと修復、モデルとアカウントの管理、ローカルモデルサーバーの起動ができるWindows・macOS・Linux向けデスクトップアプリです。本レビューは、2026年12月25日に確認したREADME、NOTICEファイル、ドキュメントサイト、v6.5.8リリースの内容を反映しています。",
    "metaDescription": "EchoBirdはAIコーディングエージェントとローカルモデルを扱いますが、デスクトップのソースはv6.4.9まで公開で、価格の記載はありません。制限と選択肢。",
    "twitterDescription": "EchoBirdはAIコーディングエージェントとローカルモデルを扱いますが、デスクトップのソースはv6.4.9まで公開で、価格の記載はありません。制限と選択肢。",
    "audience": "EchoBirdが何をインストールし、何を保存し、ソースのどこまでが公開で、どの主張が未確認かを知りたい開発者や技術好きの方。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "EchoBird レビュー",
    "targetKeywords": [
      "EchoBird レビュー",
      "EchoBird AIエージェント インストーラー",
      "EchoBird ローカルLLM",
      "EchoBird Smart Routes",
      "EchoBird オープンソース",
      "EchoBird ライセンス",
      "EchoBird cc switch 比較"
    ],
    "leadAnswerBlock": "**EchoBird（バージョン6.5.8、2026年12月15日公開）は、AIコーディングエージェントをインストールし、モデルとアカウントのソースを管理し、ローカルモデルを実行できるデスクトップアプリです。** **公開リポジトリによると、デスクトップのソース全体が公開されていた最後のバージョンはv6.4.9で、価格の記載はありません。** PromptQuorumはインストールもテストもしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "EchoBirdはオープンソースですか？",
        "answer": "一部のみです。NOTICEファイルによると、v5.0.0からv6.4.9までに公開されたデスクトップのソースはMITライセンスのままで、v6.4.9がデスクトップのソース全体が公開されていた最後のバージョンです。READMEは既存の製品ソースへのアクセスを当面制限するとしており、v6.5.xのバイナリのライセンス表記は見つかりませんでした。",
        "bullets": [
          "READMEによると、AIコーディングエージェントのインストールと修復、モデルとアカウントのソース管理を行います。",
          "ローカルLLMは3つのOSでllama.cppを使います。vLLMとSGLangはNVIDIAまたはAMDのGPUを検出したLinuxにのみ表示されます。",
          "Smart Routesはツールに優先順位付きフェイルオーバーを備えた単一のローカルエンドポイントを提供しますが、ドキュメントによれば利用枠はまとめません。",
          "サイト、README、ドキュメントのいずれにも価格の記載はありません。"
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
        "label": "EchoBirdをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "EchoBirdとは",
        "anchor": "what-is-echobird"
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
            "text": "EchoBirdは、AIコーディングエージェントをインストールし、モデルとアカウントの設定を保存し、ローカルモデルを単一のローカルエンドポイントで提供できるデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリをインストールし、アカウントまたはAPIキーを取り込むか追加し、ツールを選んで設定を適用します。ローカルモデルの場合はファイルをダウンロードしてllama.cppなどのランタイムを起動します。"
          }
        ],
        "items": [
          "メンテナンス：バージョン6.5.8は2026年12月15日に公開され、2026年11月23日以降に10回のリリースがありました。リポジトリは2026年2月15日の作成で、放置プロジェクトの警告は該当しません。",
          "ライセンス：NOTICEファイルによると、v6.4.9までのソースはMIT、v4.x以前はAGPL-3.0-or-laterです。それ以降のバイナリのライセンス表記は見つかりませんでした。",
          "データの流れ：リクエストは選択したアカウントまたはプロバイダーへ送られます。それ以外に何がコンピューターから出るかはドキュメントに記載がありません。",
          "インストーラー：リリースページによると、Windowsは.exeと.msi、macOSはApple siliconとIntel向けの.dmg、Linuxは.debと.rpmです。",
          "根拠：2026年12月25日に読んだREADME、NOTICE、ドキュメントサイト、リリースページで、実機での検証は行っていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはEchoBirdをインストールも、テストも、ベンチマークもしていません。以下の機能、ルーティング、プライバシーに関する記述はプロジェクト自身の主張です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "EchoBirdをインストールする前に",
        "content": "**EchoBirdのデスクトップのソースはv6.4.9以降、全体が公開されておらず、アプリはアカウントのサインイン情報やAPIキーを保存することがあります。初回起動の前にお読みください。**",
        "items": [
          "手軽なインストールでは分からないこと：[NOTICEファイル](https://github.com/edison7009/EchoBird/blob/main/NOTICE)によると、v6.4.9がデスクトップのソース全体が公開されていた最後のバージョンです。READMEは既存の製品ソースへのアクセスを当面制限するとし、リポジトリにはサイト、ドキュメント、ダウンロード、リリースワークフローが置かれています。",
          "端末の外へ出るデータ：[トラブルシューティングと設定のページ](https://echobird.ai/docs/troubleshooting/)にはアプリが何を送信するかの記載がなく、プライバシーポリシーのページも見つかりませんでした。Smart RoutesのドキュメントにはTokenPetのクレジットに関連するリクエスト記録への言及があります。",
          "注意：クイックスタートガイドによると、EchoBirdは対応するローカル設定をスキャンし、読み取り可能なアカウント認可とAPIモデル設定を保存します。つまり、ソースが全体公開ではなくなったデスクトップアプリにサインイン情報とキーを預けることになります。",
          "代替案：[CC Switch](/ja/power-local-llm/cc-switch-review)、[Pinokio](/ja/power-local-llm/pinokio-review)、[DreamServer](/ja/power-local-llm/dreamserver-review)。",
          "このページが加えること：ソースとライセンスの経緯、ローカルとクラウドの区別、導入時の制限を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはEchoBirdをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-echobird",
        "title": "EchoBirdとは",
        "content": [
          "**EchoBirdは、AIコーディングエージェントのインストール、修復、設定を行うデスクトップアプリです。** READMEによると、エージェントのインストールと修復、ワンクリックのローカルLLM、内蔵アプリストア、アプリマネージャーの4つのシナリオがあり、Model Nexusと呼ばれる共有のモデルソースを備えています。ドキュメントは、設定できるツールとしてClaude Code、Codex CLI、Aider、OpenCodeを挙げています。",
          "READMEによると、アプリはTauriとRustで構築されています。公開リポジトリは[edison7009/EchoBird](https://github.com/edison7009/EchoBird)、サイトとドキュメントは[echobird.ai](https://echobird.ai/ja/)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**EchoBirdは、お使いのOS向けのパッケージまたは1行のターミナルコマンドでインストールします。**"
        ],
        "columns": [
          "入手先",
          "ダウンロードまたはリンク"
        ],
        "rows": [
          {
            "入手先": "Windows（x64）",
            "ダウンロードまたはリンク": "[EchoBird_6.5.8_Windows_x64-setup.exe](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64-setup.exe)、または[EchoBird_6.5.8_Windows_x64.msi](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64.msi)"
          },
          {
            "入手先": "Mac（Apple silicon、Intel）",
            "ダウンロードまたはリンク": "[EchoBird_6.5.8_macOS_arm64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_arm64.dmg)、または[EchoBird_6.5.8_macOS_x64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_x64.dmg)"
          },
          {
            "入手先": "Linux（x64、arm64）",
            "ダウンロードまたはリンク": "[EchoBird_6.5.8_Linux_x64.deb](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.deb)、または[EchoBird_6.5.8_Linux_x64.rpm](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.rpm)。arm64のファイルはリリースページにあります"
          },
          {
            "入手先": "ターミナル",
            "ダウンロードまたはリンク": "`irm https://echobird.ai/install.ps1 | iex`（Windows PowerShell）、または`curl -fsSL https://echobird.ai/install.sh | sh`"
          },
          {
            "入手先": "価格",
            "ダウンロードまたはリンク": "サイト、README、ドキュメントに価格の記載なし"
          },
          {
            "入手先": "ウェブサイト",
            "ダウンロードまたはリンク": "[echobird.ai](https://echobird.ai/ja/)"
          },
          {
            "入手先": "ソースコード",
            "ダウンロードまたはリンク": "[github.com/edison7009/EchoBird](https://github.com/edison7009/EchoBird)、v6.4.9以降はサイト、ドキュメント、ダウンロードのみ"
          },
          {
            "入手先": "プライバシーポリシー",
            "ダウンロードまたはリンク": "独立したページは見つかりませんでした"
          }
        ],
        "note": "確認したバージョン：6.5.8。GitHubのリリースページによると2026年12月15日に公開され、確認時点で最新のアップストリーム更新です。Windows、macOS、Linuxのパッケージは互換性がないため、お使いのプロセッサーに合うものを選んでください。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要な環境",
        "content": [
          "**ドキュメントにハードウェアの数値はなく、ローカルで何を動かすかが負荷を決めます。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "対応OS",
            "情報源の記載": "Windows x64、macOS（arm64とx64）、Linux（x64とarm64）のパッケージが公開されています"
          },
          {
            "項目": "ソース",
            "情報源の記載": "クイックスタートガイドによると、公式アカウント、APIキー、またはローカルモデル"
          },
          {
            "項目": "ローカルランタイム",
            "情報源の記載": "3つのOSで基本はllama.cpp。対応するApple環境ではMetal、対応するNVIDIA環境ではCUDA、またはCPU"
          },
          {
            "項目": "vLLM、SGLang",
            "情報源の記載": "NVIDIAまたはAMDのGPUを検出したLinuxでのみ提供"
          },
          {
            "項目": "ハードウェア",
            "情報源の記載": "RAMやVRAMの数値の記載はありません。ドキュメントは、大きなモデルや長いコンテキストにはより多くのメモリが必要としています"
          }
        ],
        "note": "ローカルLLMのドキュメントによると、この機能はフルエディションに含まれ、設定のオプションページスイッチで制御されます。エディションの詳細は資料では定義されていません。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "始め方",
        "content": [
          "**手順はプロジェクトのクイックスタートとローカルLLMのガイドに沿っています。PromptQuorumは実行していません。**"
        ],
        "numberedItems": [
          {
            "title": "インストールして開く",
            "whyItMatters": "公式ダウンロードページから、お使いのOSとプロセッサーに合うパッケージを入手してEchoBirdを開きます。"
          },
          {
            "title": "検出されたツールを確認",
            "whyItMatters": "App Desktopで見つかったツールを確認します。足りない場合は更新とパス設定を使います。"
          },
          {
            "title": "動作するソースを1つ追加",
            "whyItMatters": "アカウントで公式アカウントを、モデルでAPIキーを追加するか、初回ガイドから既存の設定を取り込みます。"
          },
          {
            "title": "ツールに適用",
            "whyItMatters": "App Desktopでインストール済みのツールとアカウントまたはモデルを選び、適用または起動します。アカウントとAPIモデルは同時には選べません。"
          },
          {
            "title": "任意：ローカルモデルを起動",
            "whyItMatters": "ローカルLLMでモデルファイルをダウンロードまたはスキャンし、ランタイムをインストールして、モデル、ポート、コンテキスト長を設定し、開始を押します。終了時は停止を押します。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべてREADMEまたはドキュメントサイトに基づく内容で、検証はしていません。**"
        ],
        "items": [
          "**エージェントのインストールと修復。** 対応するAIコーディングエージェントをインストール・修復し、App Desktopで検出されたツールを表示します。",
          "**ローカルLLM。** モデルファイルをダウンロードまたはスキャンし、ランタイムをインストールしてローカルサービスを起動します。停止には停止ボタンが必要で、ページを離れても止まりません。",
          "**Smart Routes。** OpenAI互換とAnthropic互換の単一ローカルエンドポイントで、順序付きソースとクールダウン付きフェイルオーバーを備えます。ドキュメントによれば利用枠はまとめません。",
          "**アカウントとモデル。** アカウントとAPI設定を保存し、対応していれば利用枠を表示し、既存のローカル設定を取り込みます。",
          "**ストアとワークフロー。** 内蔵アプリストアとリクエスト統計がドキュメントに記載されています。",
          "**複数アカウント。** ドキュメントは、複数のサブスクリプションアカウントの利用枠をまとめられると考えないよう述べています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとネットワーク利用",
        "content": [
          "**ドキュメントには、EchoBirdがコンピューターの外へ何を送るかの記載がありません。** クイックスタートガイドによると、対応するローカル設定をスキャンし、読み取り可能なアカウント認可とAPIモデル設定をアカウントセンターとモデルセンターに保存します。リクエストは、適用したアカウントまたはプロバイダーのソース、もしくはローカルのモデルサービスへ送られます。",
          "Smart Routesのドキュメントには、ターミナル表示のリクエスト情報と、TokenPetのクレジットに関連するリクエスト記録への言及があります。サイトにはプライバシーポリシー、利用規約、運営者情報のページが見つからなかったため、PromptQuorumが読んだ範囲では運営会社が明記されていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは提供元の説明です。PromptQuorumはコード、バイナリ、ネットワーク通信を確認していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**1つのアプリで複数のAIコーディングエージェントをインストール・切り替えたい開発者**で、デスクトップのソースが全体公開ではなくなったことを許容できる方。",
          "**llama.cppによるローカルモデルへのガイド付きの道筋を求める方**で、他のツールが使えるローカルエンドポイントが欲しい方。",
          "**リリースノートを読み、若くて動きの速いプロジェクトを許容できる方**（約3週間で10回のリリース）。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**実際の品質。** PromptQuorumはタスクを実行していないため、インストール、ルーティング、ローカルモデルの動作はプロジェクト自身の説明です。",
          "**現行リリースのライセンス。** NOTICEファイルはv4.xとv5.0.0からv6.4.9までを対象としており、v6.5.xのバイナリのライセンス表記は見つかりませんでした。",
          "**ソースへのアクセス。** READMEは制限を一時的としていますが、ソースが戻るかどうか、いつ戻るかは書かれていません。",
          "**送信されるデータ。** ドキュメントはテレメトリやリクエスト保存を網羅的には説明しておらず、ネットワーク通信では何も確認していません。",
          "**価格。** 価格表やエディション表は見つからず、「フルエディション」が何を指すかは確認できていません。"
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
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "AIコーディングツールのプロバイダーを切り替えるデスクトップ管理ツール。ローカルルーティングとフェイルオーバーは任意"
          },
          {
            "アプリ": "[Pinokio](/ja/power-local-llm/pinokio-review)",
            "対応プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "GitリポジトリからオープンソースのAIアプリをワンクリックでインストール・実行するデスクトップランチャー"
          },
          {
            "アプリ": "[DreamServer](/ja/power-local-llm/dreamserver-review)",
            "対応プラットフォーム": "Linux、Windows、Mac",
            "価格／ライセンス": "無料 / Apache-2.0",
            "主な違い": "セルフホストのローカルAIサーバー。1つのインストーラーでローカル推論、ダッシュボード、チャットを構築"
          }
        ],
        "note": "選ぶ前に、各アプリのページで現在の価格、ライセンス、対応プラットフォームを比較してください。いずれもEchoBirdとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "EchoBirdはオープンソースですか？",
            "a": "一部のみです。NOTICEファイルによると、v6.4.9までのソースはMITのままで、v6.4.9がデスクトップのソース全体が公開されていた最後のバージョンです。READMEは現在の制限を一時的としています。"
          },
          {
            "q": "EchoBirdは自分のコンピューターでモデルを動かせますか？",
            "a": "はい、ローカルLLMのドキュメントによると、モデルファイルを管理し、llama.cppなどのランタイムをインストールしてローカルサービスを起動します。ハードウェアの数値はドキュメントにありません。"
          },
          {
            "q": "Smart Routesは複数のサブスクリプションをまとめますか？",
            "a": "いいえ。ドキュメントによると、Smart Routesは優先順位順にソースを試し、クールダウン付きでフェイルオーバーし、異なるプロバイダーの利用枠はまとめません。"
          },
          {
            "q": "EchoBirdの最新バージョンは何ですか？",
            "a": "GitHubの最新リリースは[v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8)で、2026年12月15日に公開されました。2026年12月25日に確認しました。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "READMEとドキュメントによると、EchoBirdはAIコーディングエージェントをインストールし、モデルとアカウントのソースを管理し、ローカルモデルを提供できるデスクトップアプリで、更新も頻繁です。一方で、デスクトップのソースはv6.4.9以降全体が公開されておらず、v6.5.xのバイナリのライセンス表記も価格も見つからず、コンピューターから出るデータの説明もなく、アプリはサインイン情報とAPIキーを保存します。利便性のためにソースが全体公開ではないデスクトップビルドを受け入れる開発者向けです。監査可能なソースが必要な方は、コードが完全に公開されているアプリから始めるのがよいでしょう。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHubのEchoBird](https://github.com/edison7009/EchoBird) — README、ライセンス、スポンサー一覧。2026年12月25日に確認しました。",
          "[EchoBird v6.5.8リリース](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8) — 公開日とインストーラーファイル。",
          "[NOTICEファイル](https://github.com/edison7009/EchoBird/blob/main/NOTICE) — ライセンスの経緯とv6.4.9に関する記述。",
          "[echobird.ai](https://echobird.ai/ja/) — 製品ページとダウンロードリンク。2026年12月25日に確認しました。",
          "[クイックスタート](https://echobird.ai/docs/quick-start/)、[ローカルLLM](https://echobird.ai/docs/local-models/)、[Smart Routes](https://echobird.ai/docs/smart-access/)、[アカウント](https://echobird.ai/docs/accounts/) — セットアップ、ローカルランタイム、ルーティング、アカウント管理。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[CC Switchレビュー](/ja/power-local-llm/cc-switch-review) — AIコーディングツールのプロバイダーを管理するデスクトップツール。",
          "[Pinokioレビュー](/ja/power-local-llm/pinokio-review) — AIアプリのワンクリックランチャー。",
          "[DreamServerレビュー](/ja/power-local-llm/dreamserver-review) — セルフホストのローカルAIスタック。",
          "[Codex CLIレビュー](/ja/power-local-llm/codex-cli-review) — EchoBirdが設定できるコーディングエージェントの1つ。",
          "[ローカルAIソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの完全なカタログ。"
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
    "title": "Análise do EchoBird: instalador de agentes de IA e modelos locais",
    "seoTitle": "Antes de instalar o EchoBird: código só em parte público",
    "intro": "O EchoBird é um aplicativo de desktop para Windows, macOS e Linux que instala e repara agentes de programação com IA, gerencia fontes de modelos e contas e pode iniciar um servidor de modelos local. Esta análise reflete o README, o arquivo NOTICE, o site de documentação e a versão v6.5.8, conforme verificado em 25 de dezembro de 2026.",
    "metaDescription": "O EchoBird instala agentes de programação com IA e roda modelos locais, mas o código do desktop é público só até a v6.4.9; sem preço. Limites.",
    "twitterDescription": "O EchoBird instala agentes de programação com IA e roda modelos locais, mas o código do desktop é público só até a v6.4.9; sem preço. Limites.",
    "audience": "Desenvolvedores e entusiastas que querem saber o que o EchoBird instala, o que armazena, quais partes do código são públicas e quais afirmações as fontes deixam sem confirmação.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do EchoBird",
    "targetKeywords": [
      "análise do EchoBird",
      "EchoBird instalador de agentes de IA",
      "EchoBird LLM local",
      "EchoBird Smart Routes",
      "EchoBird código aberto",
      "EchoBird licença",
      "EchoBird vs cc switch"
    ],
    "leadAnswerBlock": "**O EchoBird (versão 6.5.8, publicada em 15 de dezembro de 2026) é um aplicativo de desktop que instala agentes de programação com IA, gerencia fontes de modelos e contas e pode executar um modelo local.** **Segundo o repositório público, a v6.4.9 foi a última versão com o código de desktop completo à vista, e nenhum preço é indicado.** A PromptQuorum não o instalou nem testou.",
    "quickAnswerTop": {
      "pt": {
        "question": "O EchoBird é de código aberto?",
        "answer": "Só em parte. O arquivo NOTICE diz que o código de desktop publicado da v5.0.0 à v6.4.9 continua sob a licença MIT e que a v6.4.9 foi a última versão com o código de desktop público completo. O README diz que o acesso ao código existente do produto está restrito por enquanto, e não foi encontrada declaração de licença para os binários v6.5.x.",
        "bullets": [
          "Instala e repara agentes de programação com IA e gerencia fontes de modelos e contas, segundo o README.",
          "O LLM local roda com llama.cpp nos três sistemas; vLLM e SGLang só aparecem no Linux com uma GPU NVIDIA ou AMD detectada.",
          "O Smart Routes dá às suas ferramentas um único endpoint local com failover por prioridade; a documentação diz que ele não agrupa cotas.",
          "Nenhum preço é indicado no site, no README nem na documentação."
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
        "label": "Antes de instalar o EchoBird",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o EchoBird?",
        "anchor": "what-is-echobird"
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
            "text": "O EchoBird é um aplicativo de desktop que instala agentes de programação com IA, guarda suas configurações de modelos e contas e pode servir um modelo local por um endpoint local."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o aplicativo, importa ou adiciona uma conta ou uma chave de API, escolhe uma ferramenta e aplica a configuração; para modelos locais, ele baixa arquivos e inicia um ambiente de execução como o llama.cpp."
          }
        ],
        "items": [
          "Manutenção: a versão 6.5.8 saiu em 15 de dezembro de 2026, com dez versões desde 23 de novembro de 2026, e o repositório é de 15 de fevereiro de 2026; nenhum aviso de projeto abandonado se aplica.",
          "Licença: MIT para o código até a v6.4.9 e AGPL-3.0-or-later para a v4.x e anteriores, segundo o arquivo NOTICE; não foi encontrada declaração de licença para binários posteriores.",
          "Fluxo de dados: as requisições vão para a conta ou o provedor escolhido; a documentação não diz o que mais sai do seu computador.",
          "Instaladores: Windows .exe e .msi, macOS .dmg para Apple silicon e Intel, Linux .deb e .rpm, segundo a página da versão.",
          "Base: o README, o NOTICE, o site de documentação e a página da versão, lidos em 25 de dezembro de 2026, sem teste prático."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, testou nem mediu o EchoBird. As afirmações sobre recursos, roteamento e privacidade abaixo são do próprio projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o EchoBird",
        "content": "**O código de desktop do EchoBird não é totalmente público desde a v6.4.9 e o aplicativo pode guardar seus logins e chaves de API; leia isto antes da primeira execução.**",
        "items": [
          "O que uma instalação rápida não mostra: segundo o [arquivo NOTICE](https://github.com/edison7009/EchoBird/blob/main/NOTICE), a v6.4.9 foi a última versão com o código de desktop público completo; o README diz que o acesso ao código existente do produto está restrito por enquanto, e o repositório hospeda o site, a documentação, os downloads e os fluxos de publicação.",
          "Dados que saem da máquina: as [páginas de solução de problemas e configurações](https://echobird.ai/docs/troubleshooting/) não dizem o que o aplicativo envia, não foi encontrada política de privacidade e a documentação do Smart Routes menciona registros de requisições ligados ao crédito do TokenPet.",
          "Cuidado: segundo o guia de início rápido, o EchoBird examina as configurações locais compatíveis e guarda autorizações de contas e configurações de modelos de API legíveis; você entregaria seus logins e chaves a um aplicativo de desktop cujo código não é mais totalmente público.",
          "Alternativas: [CC Switch](/pt/power-local-llm/cc-switch-review), [Pinokio](/pt/power-local-llm/pinokio-review) ou [DreamServer](/pt/power-local-llm/dreamserver-review).",
          "O que esta página acrescenta: o histórico de código e licença, a separação entre local e nuvem e os limites de instalação em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o EchoBird."
      },
      "overview": {
        "id": "what-is-echobird",
        "title": "O que é o EchoBird?",
        "content": [
          "**O EchoBird é um aplicativo de desktop que instala, repara e configura agentes de programação com IA.** Segundo o README, tem quatro cenários: instalar e reparar agentes, um LLM local com um clique, uma loja de aplicativos integrada e um gerenciador de aplicativos, com uma fonte de modelos compartilhada chamada Model Nexus. A documentação cita Claude Code, Codex CLI, Aider e OpenCode entre as ferramentas que ele pode configurar.",
          "Segundo o README, o aplicativo é feito com Tauri e Rust. O repositório público está em [edison7009/EchoBird](https://github.com/edison7009/EchoBird) e o site e a documentação em [echobird.ai](https://echobird.ai/pt-BR/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O EchoBird é instalado a partir de um pacote para o seu sistema ou com um comando de uma linha no terminal.**"
        ],
        "columns": [
          "Opção",
          "Download ou link"
        ],
        "rows": [
          {
            "Opção": "Windows (x64)",
            "Download ou link": "[EchoBird_6.5.8_Windows_x64-setup.exe](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64-setup.exe) ou [EchoBird_6.5.8_Windows_x64.msi](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64.msi)"
          },
          {
            "Opção": "Mac (Apple silicon, Intel)",
            "Download ou link": "[EchoBird_6.5.8_macOS_arm64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_arm64.dmg) ou [EchoBird_6.5.8_macOS_x64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_x64.dmg)"
          },
          {
            "Opção": "Linux (x64, arm64)",
            "Download ou link": "[EchoBird_6.5.8_Linux_x64.deb](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.deb) ou [EchoBird_6.5.8_Linux_x64.rpm](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.rpm); os arquivos arm64 estão na página da versão"
          },
          {
            "Opção": "Terminal",
            "Download ou link": "`irm https://echobird.ai/install.ps1 | iex` (Windows PowerShell) ou `curl -fsSL https://echobird.ai/install.sh | sh`"
          },
          {
            "Opção": "Preço",
            "Download ou link": "Nenhum preço indicado no site, no README nem na documentação"
          },
          {
            "Opção": "Site",
            "Download ou link": "[echobird.ai](https://echobird.ai/pt-BR/)"
          },
          {
            "Opção": "Código-fonte",
            "Download ou link": "[github.com/edison7009/EchoBird](https://github.com/edison7009/EchoBird), só site, documentação e downloads após a v6.4.9"
          },
          {
            "Opção": "Política de privacidade",
            "Download ou link": "Nenhuma página separada encontrada"
          }
        ],
        "note": "Versão analisada: 6.5.8, publicada em 15 de dezembro de 2026 segundo a página de versões do GitHub, a última atualização upstream no momento da verificação. Os pacotes de Windows, macOS e Linux não são intercambiáveis; escolha o que corresponde ao seu processador."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "O que você precisa",
        "content": [
          "**A documentação não dá números de hardware; o que você executa localmente define a carga.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Sistemas",
            "O que dizem as fontes": "Há pacotes publicados para Windows x64, macOS (arm64 e x64) e Linux (x64 e arm64)"
          },
          {
            "Item": "Fonte",
            "O que dizem as fontes": "Uma conta oficial, uma chave de API ou um modelo local, segundo o guia de início rápido"
          },
          {
            "Item": "Ambiente local",
            "O que dizem as fontes": "O llama.cpp é o caminho básico nos três sistemas; Metal em hardware Apple compatível, CUDA em configurações NVIDIA compatíveis, ou CPU"
          },
          {
            "Item": "vLLM, SGLang",
            "O que dizem as fontes": "Oferecidos apenas no Linux quando uma GPU NVIDIA ou AMD é detectada"
          },
          {
            "Item": "Hardware",
            "O que dizem as fontes": "Não há números de RAM nem de VRAM; a documentação diz que modelos maiores e contextos mais longos exigem mais memória"
          }
        ],
        "note": "A documentação do LLM local diz que o recurso está incluído na edição completa e é controlado por uma chave de páginas opcionais nas configurações; as fontes não definem melhor as edições."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Como começar",
        "content": [
          "**Os passos seguem os guias de início rápido e de LLM local do projeto; a PromptQuorum não os executou.**"
        ],
        "numberedItems": [
          {
            "title": "Instale e abra",
            "whyItMatters": "Baixe da área oficial de downloads o pacote que corresponde ao seu sistema e processador e abra o EchoBird."
          },
          {
            "title": "Confira as ferramentas detectadas",
            "whyItMatters": "Abra o App Desktop para ver quais ferramentas foram encontradas; se faltar alguma, use Atualizar e as configurações de caminho."
          },
          {
            "title": "Adicione uma fonte que funcione",
            "whyItMatters": "Adicione uma conta oficial em Contas ou uma chave de API em Modelos, ou importe configurações existentes pelo guia do primeiro uso."
          },
          {
            "title": "Aplique a uma ferramenta",
            "whyItMatters": "No App Desktop, escolha uma ferramenta instalada e a conta ou o modelo, e aplique ou inicie; conta e modelo de API são mutuamente exclusivos."
          },
          {
            "title": "Opcional: inicie um modelo local",
            "whyItMatters": "Em LLM local, baixe ou examine arquivos de modelo, instale um ambiente de execução, defina modelo, porta e tamanho de contexto, clique em Iniciar e depois em Parar."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Tudo abaixo vem do README ou do site de documentação; nada foi testado.**"
        ],
        "items": [
          "**Instalar e reparar agentes.** Instala e repara agentes de programação com IA compatíveis e mostra no App Desktop quais ferramentas foram detectadas.",
          "**LLM local.** Baixa ou examina arquivos de modelo, instala um ambiente de execução e inicia um serviço local; ele só para com o botão Parar, sair da página não o interrompe.",
          "**Smart Routes.** Um endpoint local compatível com OpenAI e Anthropic, com fontes ordenadas e failover com tempo de espera; a documentação diz que ele não agrupa cotas.",
          "**Contas e modelos.** Guarda contas e configurações de API, mostra a cota quando possível e importa configurações locais existentes.",
          "**Loja e fluxos de trabalho.** A documentação descreve uma loja de aplicativos integrada e estatísticas de requisições.",
          "**Várias contas.** A documentação diz para não presumir que as cotas de várias contas de assinatura possam ser agrupadas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**A documentação não diz o que o EchoBird envia para fora do seu computador.** Segundo o guia de início rápido, ele examina as configurações locais compatíveis e guarda autorizações de contas e configurações de modelos de API legíveis na Central de Contas e na Central de Modelos. As requisições vão para a fonte de conta ou provedor aplicada, ou para o seu serviço de modelo local.",
          "A documentação do Smart Routes menciona informações de requisições numa visão de terminal e registros de requisições ligados ao crédito do TokenPet. Não foram encontrados no site política de privacidade, termos nem aviso legal, então a empresa por trás dele não é nomeada no que a PromptQuorum leu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Estas são declarações do fabricante. A PromptQuorum não inspecionou o código, os binários nem o tráfego de rede."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Desenvolvedores que querem um aplicativo para instalar e alternar vários agentes de programação com IA** e aceitam que o código de desktop não seja mais totalmente público.",
          "**Quem procura um caminho guiado para um modelo local** com llama.cpp, com um endpoint local que outras ferramentas possam usar.",
          "**Usuários que leem notas de versão e aceitam um projeto jovem e de mudanças rápidas** (dez versões em cerca de três semanas)."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade na prática.** A PromptQuorum não executou tarefas, então o bom funcionamento das instalações, do roteamento e dos modelos locais é o que o projeto afirma.",
          "**Licença das versões atuais.** O arquivo NOTICE cobre a v4.x e da v5.0.0 à v6.4.9; não foi encontrada declaração de licença para os binários v6.5.x.",
          "**Acesso ao código.** O README chama a restrição de temporária; não diz se nem quando o código voltará.",
          "**Dados enviados.** A documentação não descreve por completo a telemetria nem o armazenamento de requisições, e nada foi verificado no tráfego de rede.",
          "**Preço.** Não foi encontrada tabela de preços nem de edições, então o que significa «edição completa» não está confirmado."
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
            "Diferença principal": "Gerenciador de desktop que troca de provedor para ferramentas de programação com IA, com roteamento local e failover opcionais"
          },
          {
            "App": "[Pinokio](/pt/power-local-llm/pinokio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Lançador de desktop que instala e executa aplicativos de IA de código aberto a partir de repositórios Git com um clique"
          },
          {
            "App": "[DreamServer](/pt/power-local-llm/dreamserver-review)",
            "Plataformas": "Linux, Windows, Mac",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Servidor de IA local auto-hospedado: um instalador configura inferência local, painel e chat"
          }
        ],
        "note": "Compare preço, licença e plataformas atuais na página de cada aplicativo antes de escolher; nenhum foi testado contra o EchoBird."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O EchoBird é de código aberto?",
            "a": "Em parte. O arquivo NOTICE diz que o código até a v6.4.9 continua sob MIT e que a v6.4.9 foi a última versão com o código de desktop público completo; o README chama a restrição atual de temporária."
          },
          {
            "q": "O EchoBird pode executar um modelo no meu próprio computador?",
            "a": "Sim, segundo a documentação do LLM local: ele gerencia arquivos de modelo, instala um ambiente como o llama.cpp e inicia um serviço local; a documentação não dá números de hardware."
          },
          {
            "q": "O Smart Routes combina minhas assinaturas?",
            "a": "Não. Segundo a documentação, o Smart Routes tenta as fontes por ordem de prioridade com failover e tempo de espera, e não agrupa cotas de provedores diferentes."
          },
          {
            "q": "Qual é a versão mais recente do EchoBird?",
            "a": "A versão mais recente no GitHub é a [v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8), publicada em 15 de dezembro de 2026. Verificado em 25 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Segundo o README e a documentação, o EchoBird é um aplicativo de desktop que instala agentes de programação com IA, gerencia fontes de modelos e contas e pode servir um modelo local, e recebe atualizações com frequência. Em contrapartida, seu código de desktop não é totalmente público desde a v6.4.9, não foram encontrados declaração de licença para os binários v6.5.x nem preço, a documentação não descreve o que sai do seu computador e o aplicativo guarda logins e chaves de API. Serve para desenvolvedores que aceitam uma versão de desktop fechada pela conveniência; quem precisa de código auditável deve começar por um aplicativo com o código totalmente público."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[EchoBird no GitHub](https://github.com/edison7009/EchoBird) — README, licença e lista de patrocinadores, verificados em 25 de dezembro de 2026.",
          "[Versão EchoBird v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8) — data de publicação e arquivos de instalação.",
          "[Arquivo NOTICE](https://github.com/edison7009/EchoBird/blob/main/NOTICE) — histórico de licenças e declaração sobre a v6.4.9.",
          "[echobird.ai](https://echobird.ai/pt-BR/) — página do produto e links de download, verificados em 25 de dezembro de 2026.",
          "[Início rápido](https://echobird.ai/docs/quick-start/), [LLM local](https://echobird.ai/docs/local-models/), [Smart Routes](https://echobird.ai/docs/smart-access/) e [Contas](https://echobird.ai/docs/accounts/) — configuração, ambientes locais, roteamento e gerenciamento de contas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do CC Switch](/pt/power-local-llm/cc-switch-review) — um gerenciador de desktop para provedores de ferramentas de programação com IA.",
          "[Análise do Pinokio](/pt/power-local-llm/pinokio-review) — um lançador de aplicativos de IA com um clique.",
          "[Análise do DreamServer](/pt/power-local-llm/dreamserver-review) — uma pilha de IA local auto-hospedada.",
          "[Análise do Codex CLI](/pt/power-local-llm/codex-cli-review) — um dos agentes de programação que o EchoBird pode configurar.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة EchoBird: مثبّت وكلاء الذكاء الاصطناعي مع نماذج محلية",
    "seoTitle": "قبل تثبيت EchoBird: المصدر ليس عامًا بالكامل بعد v6.4.9",
    "intro": "EchoBird تطبيق سطح مكتب لأنظمة Windows وmacOS وLinux يثبّت وكلاء البرمجة بالذكاء الاصطناعي ويصلحهم، ويدير مصادر النماذج والحسابات، ويمكنه تشغيل خادم نماذج محلي. تعكس هذه المراجعة ملف README وملف NOTICE وموقع التوثيق والإصدار v6.5.8 كما جرى التحقق منها في 25 ديسمبر 2026.",
    "metaDescription": "يثبّت EchoBird وكلاء البرمجة بالذكاء الاصطناعي ويشغّل نماذج محلية، لكن مصدر سطح المكتب لم يعد عامًا بعد v6.4.9 ولا يوجد سعر معلن. الحدود والخيارات.",
    "twitterDescription": "يثبّت EchoBird وكلاء البرمجة بالذكاء الاصطناعي ويشغّل نماذج محلية، لكن مصدر سطح المكتب لم يعد عامًا بعد v6.4.9 ولا يوجد سعر معلن. الحدود والخيارات.",
    "audience": "المطوّرون والهواة الذين يريدون معرفة ما يثبّته EchoBird وما يخزّنه وأي أجزاء من مصدره عامة وأي ادعاءات تتركها المصادر دون تأكيد.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة EchoBird",
    "targetKeywords": [
      "مراجعة EchoBird",
      "EchoBird مثبّت وكلاء الذكاء الاصطناعي",
      "EchoBird نموذج لغوي محلي",
      "EchoBird Smart Routes",
      "EchoBird مفتوح المصدر",
      "EchoBird الترخيص",
      "EchoBird مقابل cc switch"
    ],
    "leadAnswerBlock": "**EchoBird (الإصدار 6.5.8، الصادر في 15 ديسمبر 2026) تطبيق سطح مكتب يثبّت وكلاء البرمجة بالذكاء الاصطناعي ويدير مصادر النماذج والحسابات ويمكنه تشغيل نموذج محلي.** **بحسب مستودعه العام، كان الإصدار v6.4.9 آخر إصدار بمصدر سطح مكتب عام كامل، ولا يُذكر أي سعر.** لم تثبّته PromptQuorum ولم تختبره.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل EchoBird مفتوح المصدر؟",
        "answer": "جزئيًا فقط. يقول ملف NOTICE إن مصدر سطح المكتب المنشور من v5.0.0 إلى v6.4.9 ما زال بموجب رخصة MIT وإن v6.4.9 كان آخر إصدار بمصدر سطح مكتب عام كامل. ويقول README إن الوصول إلى مصدر المنتج الحالي مقيّد مؤقتًا، ولم يُعثر على بيان ترخيص للملفات الثنائية v6.5.x.",
        "bullets": [
          "يثبّت ويصلح وكلاء البرمجة بالذكاء الاصطناعي ويدير مصادر النماذج والحسابات، بحسب README.",
          "يعمل النموذج المحلي عبر llama.cpp على الأنظمة الثلاثة؛ ولا يظهر vLLM وSGLang إلا على Linux مع بطاقة NVIDIA أو AMD مكتشفة.",
          "يمنح Smart Routes أدواتك نقطة نهاية محلية واحدة مع تبديل حسب الأولوية؛ وتقول الوثائق إنه لا يجمع الحصص.",
          "لا يُذكر سعر في الموقع ولا في README ولا في الوثائق."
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
        "label": "قبل تثبيت EchoBird",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو EchoBird؟",
        "anchor": "what-is-echobird"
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
            "text": "EchoBird تطبيق سطح مكتب يثبّت وكلاء البرمجة بالذكاء الاصطناعي ويحفظ إعدادات النماذج والحسابات ويمكنه تقديم نموذج محلي عبر نقطة نهاية محلية واحدة."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت التطبيق وتستورد حسابًا أو مفتاح API أو تضيفه، ثم تختار أداة وتطبّق الإعداد؛ وللنماذج المحلية ينزّل ملفات ويشغّل بيئة تنفيذ مثل llama.cpp."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 6.5.8 في 15 ديسمبر 2026 مع عشرة إصدارات منذ 23 نوفمبر 2026، ويعود المستودع إلى 15 فبراير 2026؛ ولا ينطبق تحذير المشروع المهجور.",
          "الرخصة: MIT للمصدر حتى v6.4.9 وAGPL-3.0-or-later للإصدار v4.x وما قبله، بحسب ملف NOTICE؛ ولم يُعثر على بيان ترخيص للملفات الثنائية اللاحقة.",
          "مسار البيانات: تذهب الطلبات إلى الحساب أو المزوّد الذي تختاره؛ ولا تذكر الوثائق ما الذي يغادر حاسوبك سوى ذلك.",
          "المثبّتات: بحسب صفحة الإصدار، ملفات .exe و.msi لنظام Windows، و.dmg لـ macOS على Apple silicon وIntel، و.deb و.rpm لنظام Linux.",
          "الأساس: README وNOTICE وموقع التوثيق وصفحة الإصدار، قُرئت في 25 ديسمبر 2026، دون اختبار عملي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum أداة EchoBird ولم تختبرها ولم تقِس أداءها. ما يرد أدناه عن الميزات والتوجيه والخصوصية هو من المشروع نفسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت EchoBird",
        "content": "**لم يعد مصدر سطح المكتب في EchoBird عامًا بالكامل منذ v6.4.9، وقد يحفظ التطبيق عمليات تسجيل الدخول ومفاتيح API الخاصة بك؛ فاقرأ هذا قبل التشغيل الأول.**",
        "items": [
          "ما لا يظهره التثبيت السريع: بحسب [ملف NOTICE](https://github.com/edison7009/EchoBird/blob/main/NOTICE) كان v6.4.9 آخر إصدار بمصدر سطح مكتب عام كامل؛ ويقول README إن الوصول إلى مصدر المنتج الحالي مقيّد مؤقتًا، ويستضيف المستودع الموقع والوثائق والتنزيلات وسير عمل الإصدارات.",
          "البيانات التي تغادر الجهاز: لا تذكر [صفحات استكشاف الأخطاء والإعدادات](https://echobird.ai/docs/troubleshooting/) ما يرسله التطبيق، ولم يُعثر على سياسة خصوصية، وتشير وثائق Smart Routes إلى سجلات طلبات مرتبطة برصيد TokenPet.",
          "احذر: بحسب دليل البدء السريع، يفحص EchoBird الإعدادات المحلية المدعومة ويحفظ تفويضات الحسابات وإعدادات نماذج API بشكل مقروء؛ أي أنك ستسلّم عمليات تسجيل الدخول والمفاتيح لتطبيق سطح مكتب لم يعد مصدره عامًا بالكامل.",
          "البدائل: [CC Switch](/ar/power-local-llm/cc-switch-review) أو [Pinokio](/ar/power-local-llm/pinokio-review) أو [DreamServer](/ar/power-local-llm/dreamserver-review).",
          "ما تضيفه هذه الصفحة: تاريخ المصدر والترخيص، والفصل بين المحلي والسحابي، وحدود التثبيت في مكان واحد."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت EchoBird أو اختباره."
      },
      "overview": {
        "id": "what-is-echobird",
        "title": "ما هو EchoBird؟",
        "content": [
          "**EchoBird تطبيق سطح مكتب يثبّت وكلاء البرمجة بالذكاء الاصطناعي ويصلحهم ويضبطهم.** بحسب README فيه أربعة سيناريوهات: تثبيت الوكيل وإصلاحه، ونموذج محلي بنقرة واحدة، ومتجر تطبيقات مدمج، ومدير تطبيقات، مع مصدر نماذج مشترك اسمه Model Nexus. وتذكر الوثائق Claude Code وCodex CLI وAider وOpenCode ضمن الأدوات التي يمكنه ضبطها.",
          "بحسب README بُني التطبيق بـ Tauri وRust. المستودع العام في [edison7009/EchoBird](https://github.com/edison7009/EchoBird) والموقع والوثائق في [echobird.ai](https://echobird.ai/ar/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُثبَّت EchoBird من حزمة تناسب نظامك أو بأمر طرفية من سطر واحد.**"
        ],
        "columns": [
          "الخيار",
          "التنزيل أو الرابط"
        ],
        "rows": [
          {
            "الخيار": "Windows (x64)",
            "التنزيل أو الرابط": "[EchoBird_6.5.8_Windows_x64-setup.exe](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64-setup.exe) أو [EchoBird_6.5.8_Windows_x64.msi](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64.msi)"
          },
          {
            "الخيار": "Mac (Apple silicon وIntel)",
            "التنزيل أو الرابط": "[EchoBird_6.5.8_macOS_arm64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_arm64.dmg) أو [EchoBird_6.5.8_macOS_x64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_x64.dmg)"
          },
          {
            "الخيار": "Linux (x64 وarm64)",
            "التنزيل أو الرابط": "[EchoBird_6.5.8_Linux_x64.deb](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.deb) أو [EchoBird_6.5.8_Linux_x64.rpm](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.rpm)؛ ملفات arm64 في صفحة الإصدار"
          },
          {
            "الخيار": "الطرفية",
            "التنزيل أو الرابط": "`irm https://echobird.ai/install.ps1 | iex` (Windows PowerShell) أو `curl -fsSL https://echobird.ai/install.sh | sh`"
          },
          {
            "الخيار": "السعر",
            "التنزيل أو الرابط": "لا يُذكر سعر في الموقع ولا في README ولا في الوثائق"
          },
          {
            "الخيار": "الموقع",
            "التنزيل أو الرابط": "[echobird.ai](https://echobird.ai/ar/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التنزيل أو الرابط": "[github.com/edison7009/EchoBird](https://github.com/edison7009/EchoBird)، الموقع والوثائق والتنزيلات فقط بعد v6.4.9"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التنزيل أو الرابط": "لم نعثر على صفحة منفصلة"
          }
        ],
        "note": "الإصدار الذي روجع: 6.5.8، صدر في 15 ديسمبر 2026 بحسب صفحة الإصدار على GitHub، وهو آخر تحديث من المصدر وقت التحقق. حزم Windows وmacOS وLinux غير قابلة للتبادل؛ اختر ما يوافق معالجك."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "ما تحتاجه",
        "content": [
          "**لا تقدّم الوثائق أرقامًا للعتاد؛ وما تشغّله محليًا هو الذي يحدد الحمل.**"
        ],
        "columns": [
          "البند",
          "ما تذكره المصادر"
        ],
        "rows": [
          {
            "البند": "الأنظمة",
            "ما تذكره المصادر": "تُنشر حزم لـ Windows x64 وmacOS (arm64 وx64) وLinux (x64 وarm64)"
          },
          {
            "البند": "المصدر",
            "ما تذكره المصادر": "حساب رسمي أو مفتاح API أو نموذج محلي، بحسب دليل البدء السريع"
          },
          {
            "البند": "بيئة التنفيذ المحلية",
            "ما تذكره المصادر": "llama.cpp هو المسار الأساسي على الأنظمة الثلاثة؛ وMetal على عتاد Apple المدعوم، وCUDA على إعدادات NVIDIA المدعومة، أو المعالج"
          },
          {
            "البند": "vLLM وSGLang",
            "ما تذكره المصادر": "يُعرضان على Linux فقط عند اكتشاف بطاقة NVIDIA أو AMD"
          },
          {
            "البند": "العتاد",
            "ما تذكره المصادر": "لا تُذكر أرقام للذاكرة أو VRAM؛ وتقول الوثائق إن النماذج الأكبر والسياقات الأطول تحتاج إلى ذاكرة أكثر"
          }
        ],
        "note": "تقول وثائق النموذج المحلي إن الميزة مضمّنة في الإصدار الكامل وتتحكم بها خانة الصفحات الاختيارية في الإعدادات؛ ولا تحدد المصادر الإصدارات أكثر من ذلك."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "كيف تبدأ",
        "content": [
          "**تتبع الخطوات دليلي البدء السريع والنموذج المحلي في المشروع؛ ولم تنفّذها PromptQuorum.**"
        ],
        "numberedItems": [
          {
            "title": "ثبّت وافتح",
            "whyItMatters": "نزّل من منطقة التنزيل الرسمية الحزمة التي توافق نظامك ومعالجك ثم افتح EchoBird."
          },
          {
            "title": "راجع الأدوات المكتشفة",
            "whyItMatters": "افتح App Desktop لترى الأدوات التي عُثر عليها؛ وإن غابت أداة فاستخدم التحديث وإعدادات المسار."
          },
          {
            "title": "أضف مصدرًا يعمل",
            "whyItMatters": "أضف حسابًا رسميًا في الحسابات أو مفتاح API في النماذج، أو استورد الإعدادات الحالية من دليل الاستخدام الأول."
          },
          {
            "title": "طبّقه على أداة",
            "whyItMatters": "في App Desktop اختر أداة مثبّتة والحساب أو النموذج، ثم طبّق أو شغّل؛ والحساب ونموذج API يستبعد أحدهما الآخر."
          },
          {
            "title": "اختياري: شغّل نموذجًا محليًا",
            "whyItMatters": "في النموذج المحلي نزّل ملفات النموذج أو افحصها، وثبّت بيئة تنفيذ، واضبط النموذج والمنفذ وطول السياق، ثم اضغط بدء وبعدها إيقاف."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل ما يلي من README أو موقع التوثيق؛ ولم يُختبر شيء منه.**"
        ],
        "items": [
          "**تثبيت الوكلاء وإصلاحهم.** يثبّت ويصلح وكلاء البرمجة بالذكاء الاصطناعي المدعومين ويعرض في App Desktop الأدوات المكتشفة.",
          "**النموذج المحلي.** ينزّل ملفات النموذج أو يفحصها ويثبّت بيئة تنفيذ ويشغّل خدمة محلية؛ ولا تتوقف إلا بزر الإيقاف، ومغادرة الصفحة لا توقفها.",
          "**Smart Routes.** نقطة نهاية محلية واحدة متوافقة مع OpenAI وAnthropic بمصادر مرتبة وتبديل مع مهلة تهدئة؛ وتقول الوثائق إنها لا تجمع الحصص.",
          "**الحسابات والنماذج.** يحفظ الحسابات وإعدادات API ويعرض الحصة حيث يكون ذلك مدعومًا ويستورد الإعدادات المحلية الحالية.",
          "**المتجر وسير العمل.** تصف الوثائق متجر تطبيقات مدمجًا وإحصاءات للطلبات.",
          "**حسابات متعددة.** تنصح الوثائق بعدم افتراض إمكانية جمع حصص عدة حسابات اشتراك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية واستخدام الشبكة",
        "content": [
          "**لا تذكر الوثائق ما الذي يرسله EchoBird خارج حاسوبك.** بحسب دليل البدء السريع يفحص التطبيق الإعدادات المحلية المدعومة ويحفظ تفويضات الحسابات وإعدادات نماذج API المقروءة في مركز الحسابات ومركز النماذج. وتذهب الطلبات إلى مصدر الحساب أو المزوّد الذي تطبّقه، أو إلى خدمة النموذج المحلي لديك.",
          "تشير وثائق Smart Routes إلى معلومات طلبات في عرض الطرفية وإلى سجلات طلبات مرتبطة برصيد TokenPet. ولم يُعثر في الموقع على سياسة خصوصية أو شروط أو صفحة تعريف قانونية، فلا تُذكر الشركة المسؤولة عنه في ما قرأته PromptQuorum."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الجهة المطوّرة. لم تفحص PromptQuorum الشيفرة ولا الملفات الثنائية ولا حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطوّرون الذين يريدون تطبيقًا واحدًا لتثبيت عدة وكلاء برمجة بالذكاء الاصطناعي والتبديل بينهم** ويقبلون أن مصدر سطح المكتب لم يعد عامًا بالكامل.",
          "**من يريدون مسارًا موجّهًا إلى نموذج محلي** عبر llama.cpp، مع نقطة نهاية محلية تستخدمها أدوات أخرى.",
          "**المستخدمون الذين يقرؤون ملاحظات الإصدارات ويقبلون مشروعًا حديثًا سريع التغير** (عشرة إصدارات في نحو ثلاثة أسابيع)."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الجودة عمليًا.** لم تنفّذ PromptQuorum أي مهام، فما يقال عن أداء التثبيت والتوجيه والنماذج المحلية هو ما يقوله المشروع.",
          "**ترخيص الإصدارات الحالية.** يغطي ملف NOTICE الإصدار v4.x ومن v5.0.0 إلى v6.4.9؛ ولم يُعثر على بيان ترخيص للملفات الثنائية v6.5.x.",
          "**الوصول إلى المصدر.** يصف README القيد بأنه مؤقت؛ ولا يذكر هل سيعود المصدر ولا متى.",
          "**البيانات المرسلة.** لا تصف الوثائق القياس عن بُعد أو تخزين الطلبات بشكل كامل، ولم يُفحص شيء في حركة الشبكة.",
          "**السعر.** لم يُعثر على جدول أسعار أو إصدارات، فمعنى «الإصدار الكامل» غير مؤكد."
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
            "الفرق الأبرز": "مدير سطح مكتب يبدّل مزوّدي أدوات البرمجة بالذكاء الاصطناعي، مع توجيه محلي وتبديل عند الفشل اختياريين"
          },
          {
            "التطبيق": "[Pinokio](/ar/power-local-llm/pinokio-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "مشغّل سطح مكتب يثبّت تطبيقات الذكاء الاصطناعي مفتوحة المصدر من مستودعات Git ويشغّلها بنقرة واحدة"
          },
          {
            "التطبيق": "[DreamServer](/ar/power-local-llm/dreamserver-review)",
            "المنصات": "Linux وWindows وMac",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الأبرز": "خادم ذكاء اصطناعي محلي مستضاف ذاتيًا: مثبّت واحد يهيّئ الاستدلال المحلي ولوحة التحكم والدردشة"
          }
        ],
        "note": "قارن السعر والرخصة والمنصات الحالية في صفحة كل تطبيق قبل الاختيار؛ ولم يُختبر أي منها مقابل EchoBird."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل EchoBird مفتوح المصدر؟",
            "a": "جزئيًا. يقول ملف NOTICE إن المصدر حتى v6.4.9 ما زال بموجب MIT وإن v6.4.9 كان آخر إصدار بمصدر سطح مكتب عام كامل؛ ويصف README القيد الحالي بأنه مؤقت."
          },
          {
            "q": "هل يستطيع EchoBird تشغيل نموذج على حاسوبي؟",
            "a": "نعم، بحسب وثائق النموذج المحلي: يدير ملفات النموذج ويثبّت بيئة مثل llama.cpp ويشغّل خدمة محلية؛ ولا تذكر الوثائق أرقامًا للعتاد."
          },
          {
            "q": "هل يجمع Smart Routes اشتراكاتي؟",
            "a": "لا. بحسب الوثائق يجرّب Smart Routes المصادر بترتيب الأولوية مع التبديل ومهلة التهدئة، ولا يجمع حصص مزوّدين مختلفين."
          },
          {
            "q": "ما أحدث إصدار من EchoBird؟",
            "a": "أحدث إصدار على GitHub هو [v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8)، صدر في 15 ديسمبر 2026. جرى التحقق في 25 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "EchoBird تطبيق سطح مكتب يثبّت، بحسب README والوثائق، وكلاء البرمجة بالذكاء الاصطناعي ويدير مصادر النماذج والحسابات ويمكنه تقديم نموذج محلي، ويتلقى تحديثات كثيرة. في المقابل لم يعد مصدر سطح المكتب عامًا بالكامل منذ v6.4.9، ولم يُعثر على بيان ترخيص للملفات الثنائية v6.5.x ولا على سعر، ولا تصف الوثائق ما يغادر حاسوبك، ويحفظ التطبيق عمليات تسجيل الدخول ومفاتيح API. يناسب المطوّرين الذين يقبلون من أجل الراحة نسخة سطح مكتب لا يتوفر مصدرها العام كاملًا؛ ومن يحتاج إلى مصدر قابل للتدقيق فليبدأ بتطبيق شيفرته عامة بالكامل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[EchoBird على GitHub](https://github.com/edison7009/EchoBird) — README والترخيص وقائمة الرعاة، جرى التحقق في 25 ديسمبر 2026.",
          "[إصدار EchoBird v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8) — تاريخ الإصدار وملفات التثبيت.",
          "[ملف NOTICE](https://github.com/edison7009/EchoBird/blob/main/NOTICE) — تاريخ التراخيص والبيان الخاص بـ v6.4.9.",
          "[echobird.ai](https://echobird.ai/ar/) — صفحة المنتج وروابط التنزيل، جرى التحقق في 25 ديسمبر 2026.",
          "[البدء السريع](https://echobird.ai/docs/quick-start/) و[النموذج المحلي](https://echobird.ai/docs/local-models/) و[Smart Routes](https://echobird.ai/docs/smart-access/) و[الحسابات](https://echobird.ai/docs/accounts/) — الإعداد وبيئات التنفيذ المحلية والتوجيه وإدارة الحسابات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة CC Switch](/ar/power-local-llm/cc-switch-review) — مدير سطح مكتب لمزوّدي أدوات البرمجة بالذكاء الاصطناعي.",
          "[مراجعة Pinokio](/ar/power-local-llm/pinokio-review) — مشغّل بنقرة واحدة لتطبيقات الذكاء الاصطناعي.",
          "[مراجعة DreamServer](/ar/power-local-llm/dreamserver-review) — حزمة ذكاء اصطناعي محلي مستضافة ذاتيًا.",
          "[مراجعة Codex CLI](/ar/power-local-llm/codex-cli-review) — أحد وكلاء البرمجة الذين يمكن لـ EchoBird ضبطهم.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "EchoBird 点评：AI 智能体安装器与本地模型",
    "seoTitle": "EchoBird 安装前须知：v6.4.9 后源码不再完整公开",
    "intro": "EchoBird 是适用于 Windows、macOS 和 Linux 的桌面应用，可安装和修复 AI 编程智能体、管理模型与账号来源，并能启动本地模型服务器。本文依据其 README、NOTICE 文件、文档网站和 v6.5.8 版本，核查日期为 2026年12月25日。",
    "metaDescription": "EchoBird 可安装 AI 编程智能体并运行本地模型，但桌面源码在 v6.4.9 之后不再完整公开，也未标明价格。本文介绍它的限制与可选方案。",
    "twitterDescription": "EchoBird 可安装 AI 编程智能体并运行本地模型，但桌面源码在 v6.4.9 之后不再完整公开，也未标明价格。本文介绍它的限制与可选方案。",
    "audience": "想了解 EchoBird 安装什么、保存什么、源码哪些部分公开、哪些说法来源未能证实的开发者和技术爱好者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "EchoBird 点评",
    "targetKeywords": [
      "EchoBird 点评",
      "EchoBird AI 智能体安装器",
      "EchoBird 本地大模型",
      "EchoBird Smart Routes",
      "EchoBird 开源",
      "EchoBird 许可证",
      "EchoBird 对比 cc switch"
    ],
    "leadAnswerBlock": "**EchoBird（版本 6.5.8，2026年12月15日发布）是一款桌面应用，可安装 AI 编程智能体、管理模型与账号来源，并能运行本地模型。** **据其公开仓库，v6.4.9 是最后一个公开完整桌面源码的版本，且未标明价格。** PromptQuorum 没有安装或测试过它。",
    "quickAnswerTop": {
      "zh": {
        "question": "EchoBird 是开源的吗？",
        "answer": "只有一部分。NOTICE 文件称，v5.0.0 至 v6.4.9 期间发布的桌面源码仍采用 MIT 许可证，v6.4.9 是最后一个公开完整桌面源码的版本。README 称现有产品源码的访问暂时受限，且未找到 v6.5.x 二进制文件的许可证声明。",
        "bullets": [
          "据 README，可安装和修复 AI 编程智能体，并管理模型与账号来源。",
          "本地大模型在三个系统上都通过 llama.cpp 运行；vLLM 和 SGLang 仅在检测到 NVIDIA 或 AMD 显卡的 Linux 上出现。",
          "Smart Routes 为你的工具提供一个带优先级故障转移的本地端点；文档称它不会合并额度。",
          "网站、README 和文档中均未标明价格。"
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
        "label": "安装 EchoBird 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "EchoBird 是什么？",
        "anchor": "what-is-echobird"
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
            "text": "EchoBird 是一款桌面应用，可安装 AI 编程智能体、保存你的模型和账号设置，并通过一个本地端点提供本地模型。"
          },
          {
            "type": "plain-terms",
            "text": "你安装应用，导入或添加账号或 API 密钥，选择工具并应用设置；对于本地模型，它会下载文件并启动 llama.cpp 等运行时。"
          }
        ],
        "items": [
          "维护情况：版本 6.5.8 于 2026年12月15日发布，自 2026年11月23日以来共有十次发布，仓库创建于 2026年2月15日；不适用“项目已停更”警告。",
          "许可证：据 NOTICE 文件，v6.4.9 及之前的源码为 MIT，v4.x 及更早为 AGPL-3.0-or-later；未找到之后二进制文件的许可证声明。",
          "数据流向：请求发往你选择的账号或服务商；文档未说明还有什么数据离开你的电脑。",
          "安装包：据发布页面，Windows 为 .exe 和 .msi，macOS 为 Apple silicon 和 Intel 的 .dmg，Linux 为 .deb 和 .rpm。",
          "依据：2026年12月25日阅读的 README、NOTICE、文档网站和发布页面，未进行实际测试。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、测试或评测 EchoBird。下文关于功能、路由和隐私的说法均来自项目方。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 EchoBird 之前",
        "content": "**自 v6.4.9 起，EchoBird 的桌面源码不再完整公开，应用还可能保存你的账号登录信息和 API 密钥；首次启动前请先阅读这些内容。**",
        "items": [
          "快速安装时看不到的内容：据 [NOTICE 文件](https://github.com/edison7009/EchoBird/blob/main/NOTICE)，v6.4.9 是最后一个公开完整桌面源码的版本；README 称现有产品源码的访问暂时受限，仓库中托管的是网站、文档、下载和发布工作流。",
          "离开设备的数据：[故障排除和设置页面](https://echobird.ai/zh/docs/troubleshooting/)没有说明应用会发送什么，未找到隐私政策页面，Smart Routes 文档提到了与 TokenPet 额度相关的请求记录。",
          "注意：据快速入门指南，EchoBird 会扫描受支持的本地配置，并保存可读取的账号授权和 API 模型设置，也就是说你要把登录信息和密钥交给一款源码已不再完整公开的桌面应用。",
          "替代方案：[CC Switch](/zh/power-local-llm/cc-switch-review)、[Pinokio](/zh/power-local-llm/pinokio-review) 或 [DreamServer](/zh/power-local-llm/dreamserver-review)。",
          "本页的补充：把源码与许可证的变迁、本地与云端的区别和安装限制汇总在一处。"
        ],
        "note": "查阅日期：2026年12月25日；PromptQuorum 未安装或测试 EchoBird。"
      },
      "overview": {
        "id": "what-is-echobird",
        "title": "EchoBird 是什么？",
        "content": [
          "**EchoBird 是一款用于安装、修复和配置 AI 编程智能体的桌面应用。** 据 README，它有四个场景：安装与修复智能体、一键本地大模型、内置应用商店和应用管理器，并有名为 Model Nexus 的共享模型来源。文档把 Claude Code、Codex CLI、Aider 和 OpenCode 列为它能配置的工具。",
          "据 README，应用基于 Tauri 和 Rust 构建。公开仓库位于 [edison7009/EchoBird](https://github.com/edison7009/EchoBird)，网站和文档位于 [echobird.ai](https://echobird.ai/zh/)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**EchoBird 可通过适合你系统的安装包或一行终端命令安装。**"
        ],
        "columns": [
          "选项",
          "下载或链接"
        ],
        "rows": [
          {
            "选项": "Windows（x64）",
            "下载或链接": "[EchoBird_6.5.8_Windows_x64-setup.exe](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64-setup.exe) 或 [EchoBird_6.5.8_Windows_x64.msi](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64.msi)"
          },
          {
            "选项": "Mac（Apple silicon、Intel）",
            "下载或链接": "[EchoBird_6.5.8_macOS_arm64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_arm64.dmg) 或 [EchoBird_6.5.8_macOS_x64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_x64.dmg)"
          },
          {
            "选项": "Linux（x64、arm64）",
            "下载或链接": "[EchoBird_6.5.8_Linux_x64.deb](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.deb) 或 [EchoBird_6.5.8_Linux_x64.rpm](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.rpm)；arm64 文件见发布页面"
          },
          {
            "选项": "终端",
            "下载或链接": "`irm https://echobird.ai/install.ps1 | iex`（Windows PowerShell）或 `curl -fsSL https://echobird.ai/install.sh | sh`"
          },
          {
            "选项": "价格",
            "下载或链接": "网站、README 和文档中均未标明价格"
          },
          {
            "选项": "官方网站",
            "下载或链接": "[echobird.ai](https://echobird.ai/zh/)"
          },
          {
            "选项": "源代码",
            "下载或链接": "[github.com/edison7009/EchoBird](https://github.com/edison7009/EchoBird)，v6.4.9 之后仅含网站、文档和下载"
          },
          {
            "选项": "隐私政策",
            "下载或链接": "未找到独立页面"
          }
        ],
        "note": "核查的版本：6.5.8，据 GitHub 发布页面于 2026年12月15日发布，是核查时最新的上游更新。Windows、macOS 和 Linux 的安装包不能通用，请选择与你的处理器匹配的版本。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "配置要求",
        "content": [
          "**文档没有给出硬件数值；你在本地运行什么决定负载。**"
        ],
        "columns": [
          "项目",
          "来源的说明"
        ],
        "rows": [
          {
            "项目": "系统",
            "来源的说明": "已发布 Windows x64、macOS（arm64 和 x64）和 Linux（x64 和 arm64）安装包"
          },
          {
            "项目": "来源",
            "来源的说明": "据快速入门指南，需要官方账号、API 密钥或本地模型"
          },
          {
            "项目": "本地运行时",
            "来源的说明": "三个系统上的基础路径是 llama.cpp；受支持的 Apple 硬件可用 Metal，受支持的 NVIDIA 环境可用 CUDA，或使用 CPU"
          },
          {
            "项目": "vLLM、SGLang",
            "来源的说明": "仅在检测到 NVIDIA 或 AMD 显卡的 Linux 上提供"
          },
          {
            "项目": "硬件",
            "来源的说明": "未给出内存或显存数值；文档称更大的模型和更长的上下文需要更多内存"
          }
        ],
        "note": "本地大模型文档称该功能包含在完整版中，并由设置里的可选页面开关控制；资料没有进一步定义各版本。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "上手步骤",
        "content": [
          "**以下步骤依据项目的快速入门和本地大模型指南；PromptQuorum 没有执行过。**"
        ],
        "numberedItems": [
          {
            "title": "安装并打开",
            "whyItMatters": "从官方下载区下载与你的系统和处理器匹配的安装包，然后打开 EchoBird。"
          },
          {
            "title": "检查已检测到的工具",
            "whyItMatters": "打开 App Desktop 查看找到了哪些工具；缺少时使用刷新和路径设置。"
          },
          {
            "title": "添加一个可用来源",
            "whyItMatters": "在“账号”中添加官方账号，或在“模型”中添加 API 密钥，也可通过首次使用指南导入现有配置。"
          },
          {
            "title": "应用到工具",
            "whyItMatters": "在 App Desktop 选择已安装的工具以及账号或模型，然后应用或启动；账号与 API 模型互斥。"
          },
          {
            "title": "可选：启动本地模型",
            "whyItMatters": "在本地大模型中下载或扫描模型文件，安装运行时，设置模型、端口和上下文长度，点击开始，用完后点击停止。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下内容均来自 README 或文档网站，均未经测试。**"
        ],
        "items": [
          "**安装与修复智能体。** 安装并修复受支持的 AI 编程智能体，并在 App Desktop 中显示检测到的工具。",
          "**本地大模型。** 下载或扫描模型文件，安装运行时并启动本地服务；只有点击停止按钮才会停止，离开页面不会停止。",
          "**Smart Routes。** 一个兼容 OpenAI 和 Anthropic 的本地端点，带有序来源和冷却式故障转移；文档称它不会合并额度。",
          "**账号与模型。** 保存账号和 API 设置，在支持时显示额度，并导入现有本地配置。",
          "**商店与工作流。** 文档介绍了内置应用商店和请求统计。",
          "**多个账号。** 文档提醒不要假设多个订阅账号的额度可以合并。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与网络使用",
        "content": [
          "**文档没有说明 EchoBird 会向你的电脑之外发送什么。** 据快速入门指南，它会扫描受支持的本地配置，并把可读取的账号授权和 API 模型设置保存到账号中心和模型中心。请求发往你所应用的账号或服务商来源，或发往你的本地模型服务。",
          "Smart Routes 文档提到终端视图中的请求信息，以及与 TokenPet 额度相关的请求记录。网站上没有找到隐私政策、条款或法律声明页面，因此 PromptQuorum 所读内容中没有点明背后的公司。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发方的说明。PromptQuorum 没有检查代码、二进制文件或网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**希望用一个应用安装并切换多个 AI 编程智能体的开发者**，并能接受桌面源码不再完整公开。",
          "**想通过 llama.cpp 获得本地模型引导路径的用户**，并希望有本地端点供其他工具使用。",
          "**会阅读发布说明、能接受年轻且迭代很快的项目的用户**（约三周十次发布）。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**实际质量。** PromptQuorum 没有运行任何任务，因此安装、路由和本地模型的表现只是项目方的说法。",
          "**当前版本的许可证。** NOTICE 文件涵盖 v4.x 以及 v5.0.0 至 v6.4.9；未找到 v6.5.x 二进制文件的许可证声明。",
          "**源码访问。** README 称这一限制是暂时的；源码是否回归、何时回归均未说明。",
          "**发送的数据。** 文档没有完整描述遥测或请求存储，也没有在网络流量中核实任何内容。",
          "**价格。** 没有找到价格表或版本表，因此“完整版”具体指什么未得到确认。"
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
            "应用": "[Pinokio](/zh/power-local-llm/pinokio-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "从 Git 仓库一键安装并运行开源 AI 应用的桌面启动器"
          },
          {
            "应用": "[DreamServer](/zh/power-local-llm/dreamserver-review)",
            "平台": "Linux、Windows、Mac",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "自托管的本地 AI 服务器：一个安装程序配置本地推理、仪表板和聊天"
          }
        ],
        "note": "选择前请在各应用自己的页面核对当前价格、许可证和平台；以上均未与 EchoBird 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "EchoBird 是开源的吗？",
            "a": "部分是。NOTICE 文件称 v6.4.9 及之前的源码仍为 MIT，v6.4.9 是最后一个公开完整桌面源码的版本；README 称当前的限制是暂时的。"
          },
          {
            "q": "EchoBird 能在我自己的电脑上运行模型吗？",
            "a": "可以，据本地大模型文档：它管理模型文件、安装 llama.cpp 等运行时并启动本地服务；文档没有给出硬件数值。"
          },
          {
            "q": "Smart Routes 会合并我的订阅吗？",
            "a": "不会。据文档，Smart Routes 按优先级依次尝试来源，并带冷却式故障转移，不会合并不同服务商的额度。"
          },
          {
            "q": "EchoBird 的最新版本是什么？",
            "a": "GitHub 上的最新发布是 [v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8)，发布于 2026年12月15日。核查日期：2026年12月25日。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "据其 README 和文档，EchoBird 是一款可安装 AI 编程智能体、管理模型与账号来源并能提供本地模型的桌面应用，更新也很频繁。不足之处在于：桌面源码自 v6.4.9 起不再完整公开，没有找到 v6.5.x 二进制文件的许可证声明和价格，文档没有说明哪些数据会离开你的电脑，应用还会保存账号登录信息和 API 密钥。它适合为了方便而接受源码不完整公开的桌面版本的开发者；需要可审计源码的读者，应先从代码完全公开的应用开始。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub 上的 EchoBird](https://github.com/edison7009/EchoBird) — README、许可证和赞助商列表，核查于 2026年12月25日。",
          "[EchoBird v6.5.8 发布页](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8) — 发布日期和安装包文件。",
          "[NOTICE 文件](https://github.com/edison7009/EchoBird/blob/main/NOTICE) — 许可证变迁和关于 v6.4.9 的声明。",
          "[echobird.ai](https://echobird.ai/zh/) — 产品页面和下载链接，核查于 2026年12月25日。",
          "[快速入门](https://echobird.ai/zh/docs/quick-start/)、[本地大模型](https://echobird.ai/zh/docs/local-models/)、[Smart Routes](https://echobird.ai/zh/docs/smart-access/)和[账号](https://echobird.ai/zh/docs/accounts/) — 设置、本地运行时、路由和账号管理。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[CC Switch 点评](/zh/power-local-llm/cc-switch-review) — AI 编程工具服务商的桌面管理器。",
          "[Pinokio 点评](/zh/power-local-llm/pinokio-review) — AI 应用的一键启动器。",
          "[DreamServer 点评](/zh/power-local-llm/dreamserver-review) — 自托管的本地 AI 套件。",
          "[Codex CLI 点评](/zh/power-local-llm/codex-cli-review) — EchoBird 可配置的编程智能体之一。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "title": "EchoBird 리뷰: 로컬 모델 지원 AI 에이전트 설치 도구",
    "seoTitle": "EchoBird 설치 전 확인: 소스가 전부 공개는 아님",
    "intro": "EchoBird는 AI 코딩 에이전트를 설치하고 복구하며, 모델과 계정 소스를 관리하고, 로컬 모델 서버를 시작할 수 있는 Windows·macOS·Linux용 데스크톱 앱입니다. 이 글은 2026년 12월 25일에 확인한 README, NOTICE 파일, 문서 사이트, v6.5.8 릴리스를 반영합니다.",
    "metaDescription": "EchoBird는 AI 코딩 에이전트와 로컬 모델을 다루지만 데스크톱 소스는 v6.4.9까지만 공개되었고 가격 표기는 없습니다. 제한과 대안.",
    "twitterDescription": "EchoBird는 AI 코딩 에이전트와 로컬 모델을 다루지만 데스크톱 소스는 v6.4.9까지만 공개되었고 가격 표기는 없습니다. 제한과 대안.",
    "audience": "EchoBird가 무엇을 설치하고 무엇을 저장하는지, 소스의 어느 부분이 공개인지, 출처가 확인하지 못한 주장이 무엇인지 알고 싶은 개발자와 애호가.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "EchoBird 리뷰",
    "targetKeywords": [
      "EchoBird 리뷰",
      "EchoBird AI 에이전트 설치 도구",
      "EchoBird 로컬 LLM",
      "EchoBird Smart Routes",
      "EchoBird 오픈소스",
      "EchoBird 라이선스",
      "EchoBird cc switch 비교"
    ],
    "leadAnswerBlock": "**EchoBird(버전 6.5.8, 2026년 12월 15일 공개)는 AI 코딩 에이전트를 설치하고 모델과 계정 소스를 관리하며 로컬 모델을 실행할 수 있는 데스크톱 앱입니다.** **공개 저장소에 따르면 데스크톱 소스 전체가 공개된 마지막 버전은 v6.4.9이며, 가격은 표기되어 있지 않습니다.** PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "EchoBird는 오픈소스입니까?",
        "answer": "일부만 그렇습니다. NOTICE 파일에 따르면 v5.0.0부터 v6.4.9까지 공개된 데스크톱 소스는 MIT 라이선스로 유지되며, v6.4.9가 데스크톱 소스 전체가 공개된 마지막 버전입니다. README는 기존 제품 소스에 대한 접근을 당분간 제한한다고 하며, v6.5.x 바이너리의 라이선스 표기는 찾지 못했습니다.",
        "bullets": [
          "README에 따르면 AI 코딩 에이전트를 설치·복구하고 모델과 계정 소스를 관리합니다.",
          "로컬 LLM은 세 가지 OS에서 llama.cpp로 실행되며, vLLM과 SGLang은 NVIDIA 또는 AMD GPU가 감지된 Linux에만 나타납니다.",
          "Smart Routes는 도구에 우선순위 장애 조치가 있는 하나의 로컬 엔드포인트를 제공하며, 문서에 따르면 사용 한도를 합치지 않습니다.",
          "사이트, README, 문서 어디에도 가격이 표기되어 있지 않습니다."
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
        "label": "EchoBird를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "EchoBird란?",
        "anchor": "what-is-echobird"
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
            "text": "EchoBird는 AI 코딩 에이전트를 설치하고, 모델과 계정 설정을 저장하며, 로컬 모델을 하나의 로컬 엔드포인트로 제공할 수 있는 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 설치하고 계정이나 API 키를 가져오거나 추가한 뒤 도구를 골라 설정을 적용합니다. 로컬 모델은 파일을 내려받고 llama.cpp 같은 런타임을 시작합니다."
          }
        ],
        "items": [
          "유지보수: 버전 6.5.8은 2026년 12월 15일에 공개됐고 2026년 11월 23일 이후 10번의 릴리스가 있었으며, 저장소는 2026년 2월 15일에 만들어졌습니다. 방치 프로젝트 경고는 해당되지 않습니다.",
          "라이선스: NOTICE 파일에 따르면 v6.4.9까지의 소스는 MIT, v4.x 이전은 AGPL-3.0-or-later입니다. 이후 바이너리의 라이선스 표기는 찾지 못했습니다.",
          "데이터 흐름: 요청은 선택한 계정이나 제공업체로 갑니다. 그 밖에 컴퓨터에서 무엇이 나가는지는 문서에 나와 있지 않습니다.",
          "설치 파일: 릴리스 페이지에 따르면 Windows는 .exe와 .msi, macOS는 Apple silicon과 Intel용 .dmg, Linux는 .deb와 .rpm입니다.",
          "근거: 2026년 12월 25일에 읽은 README, NOTICE, 문서 사이트, 릴리스 페이지이며 직접 테스트는 하지 않았습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 EchoBird를 설치하거나 테스트하거나 벤치마크하지 않았습니다. 아래의 기능, 라우팅, 개인정보 관련 설명은 프로젝트 자체의 주장입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "EchoBird를 설치하기 전에",
        "content": "**EchoBird의 데스크톱 소스는 v6.4.9 이후 전체가 공개되어 있지 않고, 앱은 계정 로그인 정보와 API 키를 저장할 수 있으므로 처음 실행하기 전에 확인하십시오.**",
        "items": [
          "빠른 설치로는 알 수 없는 점: [NOTICE 파일](https://github.com/edison7009/EchoBird/blob/main/NOTICE)에 따르면 v6.4.9가 데스크톱 소스 전체가 공개된 마지막 버전입니다. README는 기존 제품 소스에 대한 접근을 당분간 제한한다고 하며, 저장소에는 웹사이트, 문서, 다운로드, 릴리스 워크플로가 있습니다.",
          "기기 밖으로 나가는 데이터: [문제 해결 및 설정 페이지](https://echobird.ai/docs/troubleshooting/)에는 앱이 무엇을 보내는지 적혀 있지 않고, 개인정보 처리방침 페이지도 찾지 못했으며, Smart Routes 문서에는 TokenPet 크레딧과 관련된 요청 기록이 언급됩니다.",
          "주의: 빠른 시작 가이드에 따르면 EchoBird는 지원되는 로컬 설정을 스캔하고 읽을 수 있는 계정 인증과 API 모델 설정을 저장합니다. 즉 소스가 더는 전체 공개가 아닌 데스크톱 앱에 로그인 정보와 키를 맡기게 됩니다.",
          "대안: [CC Switch](/ko/power-local-llm/cc-switch-review), [Pinokio](/ko/power-local-llm/pinokio-review), [DreamServer](/ko/power-local-llm/dreamserver-review).",
          "이 페이지가 더하는 것: 소스와 라이선스의 변천, 로컬과 클라우드의 구분, 설치 제한을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 EchoBird를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-echobird",
        "title": "EchoBird란?",
        "content": [
          "**EchoBird는 AI 코딩 에이전트를 설치, 복구, 설정하는 데스크톱 앱입니다.** README에 따르면 에이전트 설치 및 복구, 원클릭 로컬 LLM, 내장 앱 스토어, 앱 관리자의 네 가지 시나리오가 있으며 Model Nexus라는 공유 모델 소스가 있습니다. 문서는 설정할 수 있는 도구로 Claude Code, Codex CLI, Aider, OpenCode를 듭니다.",
          "README에 따르면 앱은 Tauri와 Rust로 만들어졌습니다. 공개 저장소는 [edison7009/EchoBird](https://github.com/edison7009/EchoBird), 사이트와 문서는 [echobird.ai](https://echobird.ai/ko/)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**EchoBird는 사용하는 시스템에 맞는 패키지 또는 한 줄 터미널 명령으로 설치합니다.**"
        ],
        "columns": [
          "옵션",
          "다운로드 또는 링크"
        ],
        "rows": [
          {
            "옵션": "Windows(x64)",
            "다운로드 또는 링크": "[EchoBird_6.5.8_Windows_x64-setup.exe](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64-setup.exe) 또는 [EchoBird_6.5.8_Windows_x64.msi](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Windows_x64.msi)"
          },
          {
            "옵션": "Mac(Apple silicon, Intel)",
            "다운로드 또는 링크": "[EchoBird_6.5.8_macOS_arm64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_arm64.dmg) 또는 [EchoBird_6.5.8_macOS_x64.dmg](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_macOS_x64.dmg)"
          },
          {
            "옵션": "Linux(x64, arm64)",
            "다운로드 또는 링크": "[EchoBird_6.5.8_Linux_x64.deb](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.deb) 또는 [EchoBird_6.5.8_Linux_x64.rpm](https://github.com/edison7009/EchoBird/releases/download/v6.5.8/EchoBird_6.5.8_Linux_x64.rpm). arm64 파일은 릴리스 페이지에 있습니다"
          },
          {
            "옵션": "터미널",
            "다운로드 또는 링크": "`irm https://echobird.ai/install.ps1 | iex`(Windows PowerShell) 또는 `curl -fsSL https://echobird.ai/install.sh | sh`"
          },
          {
            "옵션": "가격",
            "다운로드 또는 링크": "사이트, README, 문서에 가격 표기 없음"
          },
          {
            "옵션": "웹사이트",
            "다운로드 또는 링크": "[echobird.ai](https://echobird.ai/ko/)"
          },
          {
            "옵션": "소스 코드",
            "다운로드 또는 링크": "[github.com/edison7009/EchoBird](https://github.com/edison7009/EchoBird), v6.4.9 이후에는 사이트, 문서, 다운로드만 포함"
          },
          {
            "옵션": "개인정보 처리방침",
            "다운로드 또는 링크": "별도 페이지를 찾지 못했습니다"
          }
        ],
        "note": "확인한 버전: 6.5.8. GitHub 릴리스 페이지에 따르면 2026년 12월 15일에 공개됐으며, 확인 시점의 최신 업스트림 업데이트입니다. Windows, macOS, Linux 패키지는 서로 호환되지 않으므로 사용하는 프로세서에 맞는 것을 선택하십시오."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "필요한 사양",
        "content": [
          "**문서에는 하드웨어 수치가 없으며, 로컬에서 무엇을 실행하느냐가 부하를 결정합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "시스템",
            "출처의 설명": "Windows x64, macOS(arm64 및 x64), Linux(x64 및 arm64) 패키지가 공개되어 있습니다"
          },
          {
            "항목": "소스",
            "출처의 설명": "빠른 시작 가이드에 따르면 공식 계정, API 키 또는 로컬 모델"
          },
          {
            "항목": "로컬 런타임",
            "출처의 설명": "세 시스템의 기본 경로는 llama.cpp이며, 지원되는 Apple 하드웨어에서는 Metal, 지원되는 NVIDIA 환경에서는 CUDA, 또는 CPU"
          },
          {
            "항목": "vLLM, SGLang",
            "출처의 설명": "NVIDIA 또는 AMD GPU가 감지된 Linux에서만 제공"
          },
          {
            "항목": "하드웨어",
            "출처의 설명": "RAM이나 VRAM 수치는 없으며, 문서는 더 큰 모델과 긴 컨텍스트에 더 많은 메모리가 필요하다고 합니다"
          }
        ],
        "note": "로컬 LLM 문서에 따르면 이 기능은 전체 에디션에 포함되며 설정의 선택 페이지 스위치로 제어됩니다. 에디션에 대한 자세한 정의는 자료에 없습니다."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "시작하는 방법",
        "content": [
          "**아래 단계는 프로젝트의 빠른 시작과 로컬 LLM 가이드를 따랐으며, PromptQuorum이 직접 실행하지는 않았습니다.**"
        ],
        "numberedItems": [
          {
            "title": "설치하고 열기",
            "whyItMatters": "공식 다운로드 영역에서 시스템과 프로세서에 맞는 패키지를 내려받아 EchoBird를 엽니다."
          },
          {
            "title": "감지된 도구 확인",
            "whyItMatters": "App Desktop에서 발견된 도구를 확인합니다. 빠진 것이 있으면 새로고침과 경로 설정을 사용합니다."
          },
          {
            "title": "작동하는 소스 하나 추가",
            "whyItMatters": "계정에서 공식 계정을, 모델에서 API 키를 추가하거나 첫 사용 가이드에서 기존 설정을 가져옵니다."
          },
          {
            "title": "도구에 적용",
            "whyItMatters": "App Desktop에서 설치된 도구와 계정 또는 모델을 선택하고 적용하거나 실행합니다. 계정과 API 모델은 동시에 선택할 수 없습니다."
          },
          {
            "title": "선택: 로컬 모델 시작",
            "whyItMatters": "로컬 LLM에서 모델 파일을 내려받거나 스캔하고, 런타임을 설치하고, 모델·포트·컨텍스트 길이를 정한 뒤 시작을 누릅니다. 끝나면 중지를 누릅니다."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 내용은 모두 README 또는 문서 사이트에서 가져왔으며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**에이전트 설치 및 복구.** 지원되는 AI 코딩 에이전트를 설치·복구하고 App Desktop에 감지된 도구를 보여 줍니다.",
          "**로컬 LLM.** 모델 파일을 내려받거나 스캔하고 런타임을 설치해 로컬 서비스를 시작합니다. 중지 버튼으로만 멈추며 페이지를 벗어나도 멈추지 않습니다.",
          "**Smart Routes.** OpenAI 호환 및 Anthropic 호환 단일 로컬 엔드포인트로, 순서가 있는 소스와 쿨다운 방식 장애 조치를 갖췄습니다. 문서에 따르면 사용 한도를 합치지 않습니다.",
          "**계정과 모델.** 계정과 API 설정을 저장하고, 지원되는 경우 한도를 보여 주며, 기존 로컬 설정을 가져옵니다.",
          "**스토어와 워크플로.** 문서에는 내장 앱 스토어와 요청 통계가 설명되어 있습니다.",
          "**여러 계정.** 문서는 여러 구독 계정의 한도를 합칠 수 있다고 가정하지 말라고 합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보 보호와 네트워크 사용",
        "content": [
          "**문서에는 EchoBird가 컴퓨터 밖으로 무엇을 보내는지 나와 있지 않습니다.** 빠른 시작 가이드에 따르면 지원되는 로컬 설정을 스캔해 읽을 수 있는 계정 인증과 API 모델 설정을 계정 센터와 모델 센터에 저장합니다. 요청은 적용한 계정 또는 제공업체 소스, 혹은 로컬 모델 서비스로 갑니다.",
          "Smart Routes 문서에는 터미널 보기의 요청 정보와 TokenPet 크레딧과 관련된 요청 기록이 언급됩니다. 사이트에서 개인정보 처리방침, 약관, 사업자 정보 페이지를 찾지 못했으므로 PromptQuorum이 읽은 내용에는 운영 회사가 명시되어 있지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발 측의 설명입니다. PromptQuorum은 코드, 바이너리, 네트워크 트래픽을 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**하나의 앱으로 여러 AI 코딩 에이전트를 설치하고 전환하려는 개발자**로, 데스크톱 소스가 더는 전체 공개가 아니라는 점을 받아들일 수 있는 경우.",
          "**llama.cpp로 로컬 모델에 이르는 안내된 경로를 원하는 사용자**로, 다른 도구가 쓸 수 있는 로컬 엔드포인트가 필요한 경우.",
          "**릴리스 노트를 읽고 젊고 빠르게 바뀌는 프로젝트를 감수할 수 있는 사용자**(약 3주 동안 10번의 릴리스)."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**실제 품질.** PromptQuorum은 작업을 실행하지 않았으므로 설치, 라우팅, 로컬 모델의 동작은 프로젝트의 설명입니다.",
          "**현재 릴리스의 라이선스.** NOTICE 파일은 v4.x와 v5.0.0부터 v6.4.9까지를 다루며, v6.5.x 바이너리의 라이선스 표기는 찾지 못했습니다.",
          "**소스 접근.** README는 제한을 일시적이라고 하지만 소스가 돌아올지, 언제 돌아올지는 적혀 있지 않습니다.",
          "**전송되는 데이터.** 문서는 텔레메트리나 요청 저장을 완전히 설명하지 않으며, 네트워크 트래픽으로는 아무것도 확인하지 않았습니다.",
          "**가격.** 가격표나 에디션 표를 찾지 못했으므로 “전체 에디션”이 무엇을 뜻하는지 확인되지 않았습니다."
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
            "앱": "[Pinokio](/ko/power-local-llm/pinokio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "Git 저장소의 오픈소스 AI 앱을 한 번의 클릭으로 설치하고 실행하는 데스크톱 런처"
          },
          {
            "앱": "[DreamServer](/ko/power-local-llm/dreamserver-review)",
            "플랫폼": "Linux, Windows, Mac",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "셀프 호스팅 로컬 AI 서버. 설치 프로그램 하나로 로컬 추론, 대시보드, 채팅을 구성"
          }
        ],
        "note": "선택하기 전에 각 앱 자체 페이지에서 현재 가격, 라이선스, 플랫폼을 비교하십시오. 어느 것도 EchoBird와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "EchoBird는 오픈소스입니까?",
            "a": "일부만 그렇습니다. NOTICE 파일에 따르면 v6.4.9까지의 소스는 MIT로 유지되며 v6.4.9가 데스크톱 소스 전체가 공개된 마지막 버전입니다. README는 현재의 제한을 일시적이라고 설명합니다."
          },
          {
            "q": "EchoBird는 내 컴퓨터에서 모델을 실행할 수 있습니까?",
            "a": "예, 로컬 LLM 문서에 따르면 모델 파일을 관리하고 llama.cpp 같은 런타임을 설치해 로컬 서비스를 시작합니다. 문서에는 하드웨어 수치가 없습니다."
          },
          {
            "q": "Smart Routes는 내 구독을 합쳐 줍니까?",
            "a": "아닙니다. 문서에 따르면 Smart Routes는 우선순위 순서로 소스를 시도하고 쿨다운 방식으로 장애 조치하며 서로 다른 제공업체의 한도를 합치지 않습니다."
          },
          {
            "q": "EchoBird의 최신 버전은 무엇입니까?",
            "a": "GitHub의 최신 릴리스는 [v6.5.8](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8)이며 2026년 12월 15일에 공개됐습니다. 2026년 12월 25일에 확인했습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "README와 문서에 따르면 EchoBird는 AI 코딩 에이전트를 설치하고, 모델과 계정 소스를 관리하며, 로컬 모델을 제공할 수 있는 데스크톱 앱이고 업데이트도 잦습니다. 반면 데스크톱 소스는 v6.4.9 이후 전체가 공개되어 있지 않고, v6.5.x 바이너리의 라이선스 표기와 가격을 찾지 못했으며, 컴퓨터에서 무엇이 나가는지 문서에 설명이 없고, 앱은 계정 로그인 정보와 API 키를 저장합니다. 편의를 위해 소스가 전체 공개가 아닌 데스크톱 빌드를 받아들일 수 있는 개발자에게 알맞습니다. 감사 가능한 소스가 필요하다면 코드가 완전히 공개된 앱에서 시작하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub의 EchoBird](https://github.com/edison7009/EchoBird) — README, 라이선스, 후원사 목록. 2026년 12월 25일에 확인했습니다.",
          "[EchoBird v6.5.8 릴리스](https://github.com/edison7009/EchoBird/releases/tag/v6.5.8) — 공개일과 설치 파일.",
          "[NOTICE 파일](https://github.com/edison7009/EchoBird/blob/main/NOTICE) — 라이선스 변천과 v6.4.9에 관한 설명.",
          "[echobird.ai](https://echobird.ai/ko/) — 제품 페이지와 다운로드 링크. 2026년 12월 25일에 확인했습니다.",
          "[빠른 시작](https://echobird.ai/docs/quick-start/), [로컬 LLM](https://echobird.ai/docs/local-models/), [Smart Routes](https://echobird.ai/docs/smart-access/), [계정](https://echobird.ai/docs/accounts/) — 설정, 로컬 런타임, 라우팅, 계정 관리."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[CC Switch 리뷰](/ko/power-local-llm/cc-switch-review) — AI 코딩 도구 제공업체를 위한 데스크톱 관리 도구.",
          "[Pinokio 리뷰](/ko/power-local-llm/pinokio-review) — AI 앱을 위한 원클릭 런처.",
          "[DreamServer 리뷰](/ko/power-local-llm/dreamserver-review) — 셀프 호스팅 로컬 AI 스택.",
          "[Codex CLI 리뷰](/ko/power-local-llm/codex-cli-review) — EchoBird가 설정할 수 있는 코딩 에이전트 중 하나.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  },
}
