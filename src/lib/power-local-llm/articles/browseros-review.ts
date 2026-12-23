// BrowserOS Review: Open-Source AI Browser With Local Ollama and LM Studio Support
// Slug: browseros-review
// Covers the ORIGINAL BrowserOS (Chromium fork, Chat/Agent mode). BrowserOS neo (separate secondary browser for coding agents, same repo/site) is only mentioned.
// Companions: lastbrowser-review (power-local-llm), page-assist-review (local-llms cluster)
// Sources: browseros.com, docs.browseros.com (quick start, local models, BYO LLM, MCP, ad blocking, changelog), browseros.com/privacy (13 March 2026),
// github.com/browseros-ai/BrowserOS (releases), re-checked 2026-12-13 — no hands-on testing.
// Translations: docs/geo-translation.md applied (registers, tldr titles, readTime formats, /<lang>/ internal links); no regional compliance sections (not a compliance article).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-14",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-06-13",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/browseros-review-hero-en.webp",
    "title": "BrowserOS Review: Open-Source AI Browser With Local Ollama and LM Studio Support",
    "seoTitle": "BrowserOS Review: AI Browser With Local Model Support",
    "intro": "BrowserOS is a free, open-source web browser built on Chromium for macOS, Windows and Linux, with an AI assistant built in. Its Chat Mode can use a local model through Ollama or LM Studio on your own machine or a cloud provider you configure, while its Agent Mode, which acts on web pages for you, is recommended with cloud models. This review covers what you download, where your data goes, the licence and what the sources leave unconfirmed.",
    "metaDescription": "BrowserOS review: a free, open-source AI browser for Mac, Windows and Linux that works with local Ollama or LM Studio models. Privacy, licence, risks.",
    "twitterDescription": "BrowserOS review: free open-source AI browser with local Ollama and LM Studio support. Privacy policy, AGPL-3.0 licence and what the sources leave unconfirmed.",
    "audience": "Mac, Windows and Linux users who want to know whether BrowserOS can run on a local Ollama or LM Studio model, what it costs and which claims the sources leave open.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "BrowserOS review",
    "targetKeywords": [
      "browseros review",
      "browseros ollama",
      "browseros lm studio",
      "local ai browser",
      "open source ai browser",
      "browseros privacy",
      "ai browser local llm"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**BrowserOS is a free, open-source (AGPL-3.0) Chromium-based browser for macOS, Windows and Linux with a built-in AI assistant. Its latest release, 0.51.0 of 5 October 2026, retired the built-in AI model, so you connect your own provider — including a local model through Ollama or LM Studio.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can BrowserOS run on a local model?",
        "answer": "Yes for Chat Mode: the documentation describes connecting Ollama or LM Studio. The documentation says local models are not yet powerful enough for Agent Mode.",
        "bullets": [
          "Ollama or LM Studio is a separate installation; the browser does not bundle a model.",
          "The documentation asks for a context window of at least 15,000–20,000 tokens; the Ollama default of 4,096 is too low.",
          "The starter model in the documentation is Qwen3 4B, a 2.28 GB download."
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
        "label": "What Is BrowserOS?",
        "anchor": "what-is-browseros"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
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
        "label": "BrowserOS vs BrowserOS neo",
        "anchor": "browseros-vs-neo"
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
            "text": "BrowserOS is a free, open-source Chromium browser for Mac, Windows and Linux with a built-in AI assistant that can use local Ollama or LM Studio models."
          },
          {
            "type": "plain-terms",
            "text": "You browse in a normal desktop browser and ask an AI assistant about the page you are reading, using either a model running on your own computer or a cloud AI service you set up yourself."
          }
        ],
        "items": [
          "Latest release: 0.51.0 of 5 October 2026 on GitHub; the documentation's changelog page still ends at 0.46.0 of 17 June 2026.",
          "Cost: free and open source under AGPL-3.0; no pricing page was found. Cloud providers you connect may charge you.",
          "Platforms: macOS 13 or later, Windows and Linux; downloads come from the maker's site or GitHub, and macOS also has a Homebrew cask.",
          "AI: no built-in model since 0.51.0; connect provider keys, a ChatGPT Pro or GitHub Copilot subscription, a coding agent, or local Ollama or LM Studio models.",
          "Privacy: the policy says a local model sends no data off the device; a cloud provider you connect receives your prompts."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on browseros.com, its documentation, privacy policy and GitHub releases. PromptQuorum has not installed, run or benchmarked the browser, so speed, stability and answer quality are not assessed. BrowserOS neo is a separate product from the same maker."
          }
        ]
      },
      "overview": {
        "id": "what-is-browseros",
        "title": "What Is BrowserOS?",
        "content": [
          "**BrowserOS is an AI-native web browser, a Chromium fork, with an assistant that can answer questions about pages and, in Agent Mode, act on them.** The documentation lists three modes: Chat Mode, Agent Mode and Graph Mode, which is marked coming soon. It also lists built-in connections to services such as Gmail, Calendar, Docs, Sheets and Notion.",
          "The same website and GitHub repository also host BrowserOS neo, a separate browser built for AI coding agents such as Claude Code and Codex. The website now leads with neo, but the download page still offers the original BrowserOS as the browser for people. The maker's repository names Felafax, Inc. in its copyright line."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**BrowserOS is a free download for macOS, Windows and Linux from the maker's download page; macOS can also be installed with Homebrew.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": "[BrowserOS.dmg](https://files.browseros.com/download/BrowserOS.dmg), or `brew install --cask browseros`; macOS 13 or later"
          },
          {
            "Option": "Windows",
            "How to get it": "[BrowserOS installer](https://files.browseros.com/download/BrowserOS_installer.exe)"
          },
          {
            "Option": "Linux",
            "How to get it": "[BrowserOS AppImage](https://files.browseros.com/download/BrowserOS.AppImage)"
          },
          {
            "Option": "Phone",
            "How to get it": "No mobile version is listed"
          },
          {
            "Option": "Price",
            "How to get it": "Free to download; no pricing page was found"
          },
          {
            "Option": "Website",
            "How to get it": "[browseros.com](https://browseros.com)"
          },
          {
            "Option": "Documentation",
            "How to get it": "[docs.browseros.com](https://docs.browseros.com)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Privacy policy](https://browseros.com/privacy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub, AGPL-3.0](https://github.com/browseros-ai/BrowserOS)"
          }
        ],
        "note": "Latest release: 0.51.0 (5 October 2026). The website's download links carry no version number; the [GitHub release](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) lists versioned files, including a Linux DEB package. PromptQuorum did not download or run any installer."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The sources give a minimum only for macOS (13 Ventura or later); the documentation sizes local models by available RAM.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "macOS",
            "What the sources say": "macOS 13 (Ventura) or later"
          },
          {
            "Item": "Windows and Linux",
            "What the sources say": "No minimum version, RAM or disk figure is given"
          },
          {
            "Item": "Local AI",
            "What the sources say": "Ollama or LM Studio installed separately; models under 5 GB suit 8 GB RAM, 10–15 GB models need 16+ GB RAM, 60+ GB models need 64+ GB RAM"
          },
          {
            "Item": "Context window",
            "What the sources say": "At least 15,000–20,000 tokens; a larger context uses more VRAM"
          }
        ],
        "note": "No GPU model or VRAM amount is stated; hardware needs depend on the model you load."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "How to Get Started",
        "content": [
          "**The steps follow the maker's documentation; PromptQuorum has not run them.**"
        ],
        "numberedItems": [
          {
            "title": "Install the browser",
            "whyItMatters": "Download the installer for your system, or install the macOS Homebrew cask."
          },
          {
            "title": "Install Ollama or LM Studio and a model",
            "whyItMatters": "For Ollama, pull a model and start the server with a 20,000-token context, for example `OLLAMA_CONTEXT_LENGTH=20000 ollama serve`; for LM Studio, load a model on the Developer tab, which serves `http://localhost:1234/v1/`."
          },
          {
            "title": "Connect it in the settings",
            "whyItMatters": "Open `chrome://browseros/settings`, choose Use on the Ollama card (or on the OpenAI Compatible card with that base URL for LM Studio), enter the model ID and set the context window to at least 20,000 tokens."
          },
          {
            "title": "Plan a cloud model for Agent Mode",
            "whyItMatters": "Agent Mode, which acts on pages for you, is where the documentation recommends a cloud model such as Claude Opus 4.5; keep a provider key or subscription ready if you want it."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the maker's documentation or repository; none has been independently tested.**"
        ],
        "items": [
          "**Ad blocking.** The getting-started guide says BrowserOS runs Manifest V3 extensions, so the full uBlock Origin no longer works; it recommends installing uBlock Origin Lite from the Chrome Web Store.",
          "**Built-in MCP server.** An MCP server listens on 127.0.0.1 and exposes 53 browser automation tools; the documentation shows how to add it to Claude Code with `claude mcp add --transport http browseros <mcp_url> --scope user`, copying the URL from `chrome://browseros/mcp`.",
          "**Bring your own model.** Listed providers include Moonshot AI, Gemini, Anthropic, OpenAI, OpenRouter, Azure OpenAI, AWS Bedrock and any OpenAI-compatible endpoint, plus ChatGPT Pro and GitHub Copilot subscriptions.",
          "**Connected apps.** The documentation lists more than 40 external services, such as Gmail, Calendar, Docs, Sheets and Notion.",
          "**Scheduled tasks and Cowork.** The documentation describes agent tasks that run on a schedule, and Cowork, which gives the agent a folder on your computer where it can read and edit files and run shell commands.",
          "**Chrome import.** The getting-started guide says you can import bookmarks, history, passwords and extensions from Chrome.",
          "**Current base.** Release 0.51.0 moved to Chromium 155; 0.50.3 had redesigned the agent interface and removed voice input."
        ],
        "note": "The MCP documentation warns that anyone who can reach the MCP URL has full control of your browser, including every account you are signed into, and says the server only listens on 127.0.0.1."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The privacy policy says browsing history, cookies and visited URLs are stored locally on your computer.** It describes an optional cloud sync, but the 0.51.0 release notes say the sign-in and cloud-sync screens were removed and no BrowserOS account is needed. The policy also says BrowserOS collects your name, email address and engagement with the product, and lists Segment, Mixpanel, June and Airtable as services it uses.",
          "**With your own keys, the policy says BrowserOS does not intercept, store or log the content of prompts or answers, and requests go to the provider you choose.** With a locally hosted model such as Ollama or LM Studio, it says no data leaves your device. The policy still describes a default AI provider, which the 0.51.0 notes say has been retired."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements, not audit results, and PromptQuorum has not inspected network traffic. The policy is dated 13 March 2026, older than the current release, and covers the BrowserOS web browser only, not BrowserOS neo."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Local-model tinkerers** who want a Chromium browser with Ollama or LM Studio built into its settings.",
          "**Extension users** who want a Chromium browser that imports their Chrome setup and runs Manifest V3 extensions.",
          "**Claude Code users** who want a browser their agent can control through a local MCP server and who accept the access that implies."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Performance and stability.** Speed, memory use, crashes and answer quality with local models are untested.",
          "**Agent Mode.** How reliably it completes tasks, with a cloud model or any other, was not tested.",
          "**Documentation currency.** The changelog page, the privacy policy and parts of the documentation predate release 0.51.0 and still mention features it removed. We found no statement on how long the original browser will be maintained alongside neo.",
          "**Signing and checksums.** We did not check the installers' signatures or checksums.",
          "**Wording on local agents.** The documentation says BrowserOS \"runs AI agents locally on your machine\" yet recommends cloud models for Agent Mode, so what runs on your device depends on the provider you choose.",
          "**Ad blocking in practice.** How well uBlock Origin Lite blocks ads in BrowserOS was not tested."
        ]
      },
      "vsNeo": {
        "id": "browseros-vs-neo",
        "title": "BrowserOS vs BrowserOS neo",
        "columns": [
          "Point",
          "BrowserOS",
          "BrowserOS neo"
        ],
        "rows": [
          {
            "Point": "Made for",
            "BrowserOS": "You, with an agent built in",
            "BrowserOS neo": "AI agents such as Claude Code and Codex"
          },
          {
            "Point": "Latest version",
            "BrowserOS": "0.51.0 (5 October 2026)",
            "BrowserOS neo": "0.52.1.1 (1 November 2026)"
          },
          {
            "Point": "macOS minimum",
            "BrowserOS": "13 or later",
            "BrowserOS neo": "12 or later"
          },
          {
            "Point": "AI",
            "BrowserOS": "Your provider, subscription or local model",
            "BrowserOS neo": "The agent you connect over MCP"
          },
          {
            "Point": "Licence",
            "BrowserOS": "AGPL-3.0",
            "BrowserOS neo": "AGPL-3.0"
          }
        ],
        "note": "Sources: the maker's download page and GitHub. PromptQuorum has not tested either browser. Neo has its own privacy page in the documentation."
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
            "App": "[LastBrowser](/power-local-llm/lastbrowser-review)",
            "Platforms": "Windows, Linux preview",
            "Price / license": "Free for personal use / GPL-3.0",
            "Key difference": "Electron-based browser with a Sidekick sidebar that can use Ollama; no macOS version"
          },
          {
            "App": "[Page Assist](/local-llms/page-assist-review)",
            "Platforms": "Chrome and Firefox extension",
            "Price / license": "Free / MIT",
            "Key difference": "Sidebar extension for the browser you already use; works with Ollama"
          }
        ],
        "note": "Confirm each app's current price, license and platforms on its own page before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is BrowserOS neo the same product?",
            "a": "No. BrowserOS neo is a separate browser for AI coding agents; you bring your own AI provider keys, and it has its own privacy policy. This review covers the original BrowserOS only."
          },
          {
            "q": "Which local models does the documentation list?",
            "a": "Beyond the Qwen3 4B starter, its table lists Ministral 3 3B (2.99 GB), two DeepSeek-R1 distills (4.68 and 4.92 GB), gpt-oss-20b (12.11 GB), Magistral Small (13.28 GB), Devstral Small 2 (14.12 GB) and gpt-oss-120b (63.39 GB)."
          },
          {
            "q": "What is the latest version of BrowserOS?",
            "a": "Version 0.51.0, published on GitHub on 5 October 2026. The documentation's changelog page still ends at 0.46.0, so check the [GitHub releases](https://github.com/browseros-ai/BrowserOS/releases) and pick the entries named BrowserOS followed by a version, not the neo or extension builds."
          },
          {
            "q": "Does BrowserOS include a built-in AI model or need an account?",
            "a": "Not since 0.51.0. The release notes say the built-in model has been retired and no BrowserOS account is needed. You connect an LLM provider or a coding agent in AI Settings before you can chat."
          },
          {
            "q": "Does uBlock Origin work in BrowserOS?",
            "a": "The getting-started guide says the full uBlock Origin no longer works because BrowserOS runs Manifest V3 extensions. It recommends uBlock Origin Lite instead."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "BrowserOS is a free, AGPL-3.0 Chromium browser for Mac, Windows and Linux that connects local Ollama or LM Studio models in Chat Mode and exposes a local MCP server. Against that, the built-in model is gone, the documentation advises cloud models for Agent Mode, parts of the documentation and the privacy policy lag behind release 0.51.0, the policy lists several analytics services, and speed, stability and answer quality are untested. It suits people who already run Ollama or LM Studio and want to try an AI browser; treat the documentation as a declaration, not proof."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[BrowserOS website](https://browseros.com) — product overview, now led by BrowserOS neo.",
          "[BrowserOS download page](https://browseros.com/download) — downloads for neo and the original BrowserOS.",
          "[BrowserOS 0.51.0 release](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) — release date, changes and installer files.",
          "[BrowserOS documentation, quick start](https://docs.browseros.com/browseros/index.md) — modes, Homebrew install, macOS requirement.",
          "[BrowserOS documentation, getting started](https://docs.browseros.com/browseros/onboarding.md) — Chrome import and uBlock Origin Lite.",
          "[BrowserOS documentation, local models](https://docs.browseros.com/browseros/features/local-models.md) — Ollama and LM Studio setup, RAM tiers, model list.",
          "[BrowserOS documentation, bring your own LLM](https://docs.browseros.com/browseros/features/bring-your-own-llm.md) — supported providers.",
          "[BrowserOS documentation, MCP clients](https://docs.browseros.com/browseros/features/use-with-claude-code.md) — built-in MCP server.",
          "[BrowserOS documentation, scheduled tasks](https://docs.browseros.com/browseros/features/scheduled-tasks.md) — recurring agent tasks.",
          "[BrowserOS documentation, Cowork](https://docs.browseros.com/browseros/features/cowork.md) — local folder access.",
          "[BrowserOS changelog](https://docs.browseros.com/browseros/changelog.md) — release history up to version 0.46.0.",
          "[BrowserOS privacy policy](https://browseros.com/privacy/) — data flow and analytics services, dated 13 March 2026.",
          "[BrowserOS on GitHub](https://github.com/browseros-ai/BrowserOS) — repository, licence and releases."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LastBrowser Review](/power-local-llm/lastbrowser-review) — a Windows AI browser with a Sidekick sidebar that can use Ollama.",
          "[Page Assist Review](/local-llms/page-assist-review) — a browser-extension sidebar that works with Ollama.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
          "[Nanobrowser Review](/power-local-llm/nanobrowser-review) — a free open-source Chrome and Edge extension whose agent clicks and types in your own browser, with a cloud model or a local Ollama or LM Studio model."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "BrowserOS Review: Open-Source AI Browser With Local Ollama and LM Studio Support",
      "description": "BrowserOS review: a free, open-source Chromium AI browser for macOS, Windows and Linux that works with local Ollama and LM Studio models or cloud providers. Licence, privacy and what the sources leave unconfirmed.",
      "url": "https://www.promptquorum.com/power-local-llm/browseros-review",
      "inLanguage": "en",
      "datePublished": "2026-11-14",
      "dateModified": "2026-12-13",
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
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Mac, Windows and Linux users evaluating an open-source AI browser with optional local Ollama and LM Studio models"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "BrowserOS"
        },
        {
          "@type": "Thing",
          "name": "AI browser"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "LM Studio"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/browseros-review"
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
          "name": "BrowserOS Review",
          "item": "https://www.promptquorum.com/power-local-llm/browseros-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-14",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-06-13",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/browseros-review-hero-de.webp",
    "title": "BrowserOS-Rezension: Quelloffener KI-Browser mit lokaler Ollama- und LM-Studio-Unterstützung",
    "seoTitle": "BrowserOS-Rezension: KI-Browser mit lokalen Modellen",
    "intro": "BrowserOS ist ein kostenloser, quelloffener Webbrowser auf Chromium-Basis für macOS, Windows und Linux mit eingebautem KI-Assistenten. Sein Chat-Modus kann ein lokales Modell über Ollama oder LM Studio auf Ihrem eigenen Rechner oder einen von Ihnen eingerichteten Cloud-Anbieter nutzen, während für den Agent-Modus, der für Sie auf Webseiten handelt, Cloud-Modelle empfohlen werden. Diese Rezension behandelt, was Sie herunterladen, wohin Ihre Daten gehen, welche Lizenz gilt und was die Quellen offenlassen.",
    "metaDescription": "BrowserOS-Rezension: kostenloser, quelloffener KI-Browser für Mac, Windows und Linux mit lokalen Ollama- und LM-Studio-Modellen. Datenschutz, Risiken.",
    "twitterDescription": "BrowserOS-Rezension: kostenloser quelloffener KI-Browser mit lokaler Ollama- und LM-Studio-Unterstützung. Datenschutzerklärung, AGPL-3.0-Lizenz und was die Quellen offenlassen.",
    "audience": "Mac-, Windows- und Linux-Nutzer, die wissen wollen, ob BrowserOS mit einem lokalen Ollama- oder LM-Studio-Modell laufen kann, was es kostet und welche Aussagen die Quellen offenlassen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "BrowserOS Rezension",
    "targetKeywords": [
      "browseros rezension",
      "browseros ollama",
      "browseros lm studio",
      "lokaler ki browser",
      "quelloffener ki browser",
      "browseros datenschutz",
      "ki browser lokales llm"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**BrowserOS ist ein kostenloser, quelloffener (AGPL-3.0) Browser auf Chromium-Basis für macOS, Windows und Linux mit eingebautem KI-Assistenten. Die neueste Version 0.51.0 vom 5. Oktober 2026 hat das eingebaute KI-Modell eingestellt, Sie verbinden also einen eigenen Anbieter — auch ein lokales Modell über Ollama oder LM Studio.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann BrowserOS mit einem lokalen Modell laufen?",
        "answer": "Ja, im Chat-Modus: Die Dokumentation beschreibt die Anbindung von Ollama oder LM Studio. Laut Dokumentation sind lokale Modelle für den Agent-Modus noch nicht leistungsfähig genug.",
        "bullets": [
          "Ollama oder LM Studio ist eine separate Installation; der Browser bringt kein Modell mit.",
          "Die Dokumentation verlangt ein Kontextfenster von mindestens 15.000–20.000 Token; der Ollama-Standard von 4.096 ist zu niedrig.",
          "Das Startmodell in der Dokumentation ist Qwen3 4B, ein Download von 2,28 GB."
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
        "label": "Was ist BrowserOS?",
        "anchor": "what-is-browseros"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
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
        "label": "Datenfluss und Datenschutz",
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
        "label": "BrowserOS vs. BrowserOS neo",
        "anchor": "browseros-vs-neo"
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
            "text": "BrowserOS ist ein kostenloser, quelloffener Chromium-Browser für Mac, Windows und Linux mit eingebautem KI-Assistenten, der lokale Ollama- oder LM-Studio-Modelle nutzen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie surfen in einem normalen Desktop-Browser und fragen einen KI-Assistenten zur gerade gelesenen Seite, entweder mit einem Modell auf Ihrem eigenen Computer oder mit einem Cloud-KI-Dienst, den Sie selbst einrichten."
          }
        ],
        "items": [
          "Neueste Version: 0.51.0 vom 5. Oktober 2026 auf GitHub; die Änderungsprotokoll-Seite der Dokumentation endet noch bei 0.46.0 vom 17. Juni 2026.",
          "Kosten: kostenlos und quelloffen unter AGPL-3.0; eine Preisseite wurde nicht gefunden. Verbundene Cloud-Anbieter können Geld verlangen.",
          "Plattformen: macOS 13 oder neuer, Windows und Linux; die Downloads gibt es beim Hersteller oder auf GitHub, für macOS zusätzlich als Homebrew-Cask.",
          "KI: seit 0.51.0 kein eingebautes Modell mehr; möglich sind Anbieter-Schlüssel, ein Abo von ChatGPT Pro oder GitHub Copilot, ein Coding-Agent oder lokale Modelle über Ollama oder LM Studio.",
          "Datenschutz: laut Erklärung verlassen bei einem lokalen Modell keine Daten das Gerät; ein verbundener Cloud-Anbieter erhält Ihre Prompts."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf browseros.com, die Dokumentation, die Datenschutzerklärung und die GitHub-Releases. PromptQuorum hat den Browser weder installiert noch ausgeführt oder gemessen; Geschwindigkeit, Stabilität und Antwortqualität werden daher nicht bewertet. BrowserOS neo ist ein eigenes Produkt desselben Herstellers."
          }
        ]
      },
      "overview": {
        "id": "what-is-browseros",
        "title": "Was ist BrowserOS?",
        "content": [
          "**BrowserOS ist ein KI-nativer Webbrowser, ein Chromium-Fork, mit einem Assistenten, der Fragen zu Seiten beantworten und im Agent-Modus auf ihnen handeln kann.** Die Dokumentation nennt drei Modi: Chat-Modus, Agent-Modus und Graph-Modus, der als „demnächst“ markiert ist. Außerdem führt sie eingebaute Verbindungen zu Diensten wie Gmail, Calendar, Docs, Sheets und Notion auf.",
          "Dieselbe Website und dasselbe GitHub-Repository beherbergen auch BrowserOS neo, einen eigenen Browser für KI-Coding-Agenten wie Claude Code und Codex. Die Website stellt inzwischen neo in den Vordergrund, die Download-Seite bietet aber weiterhin das ursprüngliche BrowserOS als Browser für Menschen an. Das Repository des Herstellers nennt Felafax, Inc. in der Copyright-Zeile."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**BrowserOS ist ein kostenloser Download für macOS, Windows und Linux von der Download-Seite des Herstellers; unter macOS lässt es sich auch mit Homebrew installieren.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Bezug": "[BrowserOS.dmg](https://files.browseros.com/download/BrowserOS.dmg) oder `brew install --cask browseros`; macOS 13 oder neuer"
          },
          {
            "Option": "Windows",
            "Bezug": "[BrowserOS-Installer](https://files.browseros.com/download/BrowserOS_installer.exe)"
          },
          {
            "Option": "Linux",
            "Bezug": "[BrowserOS-AppImage](https://files.browseros.com/download/BrowserOS.AppImage)"
          },
          {
            "Option": "Handy",
            "Bezug": "Es ist keine mobile Version aufgeführt"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenloser Download; eine Preisseite wurde nicht gefunden"
          },
          {
            "Option": "Website",
            "Bezug": "[browseros.com](https://browseros.com)"
          },
          {
            "Option": "Dokumentation",
            "Bezug": "[docs.browseros.com](https://docs.browseros.com)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[Datenschutzerklärung](https://browseros.com/privacy/)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[GitHub, AGPL-3.0](https://github.com/browseros-ai/BrowserOS)"
          }
        ],
        "note": "Neueste Version: 0.51.0 (5. Oktober 2026). Die Download-Links der Website tragen keine Versionsnummer; das [GitHub-Release](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) führt Dateien mit Versionsnummer auf, darunter ein DEB-Paket für Linux. PromptQuorum hat keinen Installer heruntergeladen oder ausgeführt."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Die Quellen nennen nur für macOS ein Minimum (13 Ventura oder neuer); die Dokumentation ordnet lokale Modelle nach verfügbarem RAM ein.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "macOS",
            "Was die Quellen sagen": "macOS 13 (Ventura) oder neuer"
          },
          {
            "Punkt": "Windows und Linux",
            "Was die Quellen sagen": "Keine Mindestversion und keine RAM- oder Speicherangabe"
          },
          {
            "Punkt": "Lokale KI",
            "Was die Quellen sagen": "Ollama oder LM Studio separat installiert; Modelle unter 5 GB passen zu 8 GB RAM, Modelle mit 10–15 GB brauchen 16+ GB RAM, Modelle ab 60 GB brauchen 64+ GB RAM"
          },
          {
            "Punkt": "Kontextfenster",
            "Was die Quellen sagen": "Mindestens 15.000–20.000 Token; ein größerer Kontext braucht mehr VRAM"
          }
        ],
        "note": "Es wird weder ein GPU-Modell noch eine VRAM-Menge genannt; der Hardwarebedarf hängt vom geladenen Modell ab."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "So gelingt der Einstieg",
        "content": [
          "**Die Schritte folgen der Dokumentation des Herstellers; PromptQuorum hat sie nicht ausgeführt.**"
        ],
        "numberedItems": [
          {
            "title": "Browser installieren",
            "whyItMatters": "Laden Sie den Installer für Ihr System herunter oder installieren Sie das Homebrew-Cask unter macOS."
          },
          {
            "title": "Ollama oder LM Studio und ein Modell installieren",
            "whyItMatters": "Bei Ollama laden Sie ein Modell und starten den Server mit 20.000 Token Kontext, zum Beispiel `OLLAMA_CONTEXT_LENGTH=20000 ollama serve`; bei LM Studio laden Sie im Tab Developer ein Modell, das dann unter `http://localhost:1234/v1/` bereitgestellt wird."
          },
          {
            "title": "In den Einstellungen verbinden",
            "whyItMatters": "Öffnen Sie `chrome://browseros/settings`, wählen Sie bei der Ollama-Karte „Use“ (bei LM Studio bei der Karte „OpenAI Compatible“ mit dieser Basis-URL), tragen Sie die Modell-ID ein und setzen Sie das Kontextfenster auf mindestens 20.000 Token."
          },
          {
            "title": "Für den Agent-Modus ein Cloud-Modell einplanen",
            "whyItMatters": "Für den Agent-Modus, der für Sie auf Seiten handelt, empfiehlt die Dokumentation ein Cloud-Modell wie Claude Opus 4.5; halten Sie dafür einen Anbieter-Schlüssel oder ein Abo bereit."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Alle folgenden Punkte stammen aus der Dokumentation oder dem Repository des Herstellers; keiner wurde unabhängig getestet.**"
        ],
        "items": [
          "**Werbeblocker.** Laut Einstiegsanleitung führt BrowserOS Manifest-V3-Erweiterungen aus, weshalb das vollständige uBlock Origin nicht mehr funktioniert; empfohlen wird uBlock Origin Lite aus dem Chrome Web Store.",
          "**Eingebauter MCP-Server.** Ein MCP-Server lauscht auf 127.0.0.1 und stellt 53 Werkzeuge zur Browser-Automatisierung bereit; die Dokumentation zeigt, wie Sie ihn mit `claude mcp add --transport http browseros <mcp_url> --scope user` zu Claude Code hinzufügen, wobei Sie die URL aus `chrome://browseros/mcp` kopieren.",
          "**Eigenes Modell mitbringen.** Aufgeführte Anbieter sind unter anderem Moonshot AI, Gemini, Anthropic, OpenAI, OpenRouter, Azure OpenAI, AWS Bedrock und jeder OpenAI-kompatible Endpunkt, dazu Abos von ChatGPT Pro und GitHub Copilot.",
          "**Verbundene Apps.** Die Dokumentation führt mehr als 40 externe Dienste auf, etwa Gmail, Calendar, Docs, Sheets und Notion.",
          "**Geplante Aufgaben und Cowork.** Die Dokumentation beschreibt Agent-Aufgaben nach Zeitplan sowie Cowork: Der Agent erhält einen Ordner auf Ihrem Rechner, in dem er Dateien lesen und bearbeiten und Shell-Befehle ausführen kann.",
          "**Import aus Chrome.** Laut Einstiegsanleitung lassen sich Lesezeichen, Verlauf, Passwörter und Erweiterungen aus Chrome importieren.",
          "**Aktuelle Basis.** Version 0.51.0 nutzt Chromium 155; 0.50.3 hatte die Agent-Oberfläche neu gestaltet und die Spracheingabe entfernt."
        ],
        "note": "Die MCP-Dokumentation warnt, dass jeder, der die MCP-URL erreichen kann, die volle Kontrolle über Ihren Browser hat, einschließlich aller Konten, bei denen Sie angemeldet sind, und sagt, dass der Server nur auf 127.0.0.1 lauscht."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung werden Browserverlauf, Cookies und besuchte URLs lokal auf Ihrem Computer gespeichert.** Sie beschreibt eine optionale Cloud-Synchronisierung, die Versionshinweise zu 0.51.0 sagen jedoch, dass Anmelde- und Sync-Bildschirme entfernt wurden und kein BrowserOS-Konto nötig ist. Laut Erklärung erhebt BrowserOS außerdem Name, E-Mail-Adresse und Produktnutzung und setzt Segment, Mixpanel, June und Airtable ein.",
          "**Mit eigenen Schlüsseln fängt BrowserOS laut Erklärung Prompts und Antworten weder ab noch speichert oder protokolliert es sie; die Anfragen gehen an den gewählten Anbieter.** Bei einem lokal gehosteten Modell wie Ollama oder LM Studio verlassen demnach keine Daten das Gerät. Die Erklärung beschreibt noch einen Standard-KI-Anbieter, der laut Versionshinweisen zu 0.51.0 eingestellt wurde."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Aussagen des Herstellers, keine Prüfergebnisse; PromptQuorum hat den Netzwerkverkehr nicht untersucht. Die Erklärung ist vom 13. März 2026, also älter als die aktuelle Version, und gilt nur für den Browser BrowserOS, nicht für BrowserOS neo."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Tüftler mit lokalen Modellen**, die einen Chromium-Browser mit in die Einstellungen eingebautem Ollama oder LM Studio wollen.",
          "**Nutzer von Erweiterungen**, die einen Chromium-Browser wollen, der ihre Chrome-Einrichtung importiert und Manifest-V3-Erweiterungen ausführt.",
          "**Claude-Code-Nutzer**, die einen Browser wollen, den ihr Agent über einen lokalen MCP-Server steuern kann, und die den damit verbundenen Zugriff akzeptieren."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Leistung und Stabilität.** Geschwindigkeit, Speicherverbrauch, Abstürze und die Antwortqualität mit lokalen Modellen sind ungetestet.",
          "**Agent-Modus.** Wie zuverlässig er Aufgaben erledigt, mit einem Cloud-Modell oder einem anderen, wurde nicht getestet.",
          "**Aktualität der Dokumentation.** Änderungsprotokoll, Datenschutzerklärung und Teile der Dokumentation sind älter als Version 0.51.0 und nennen noch entfernte Funktionen. Wie lange der ursprüngliche Browser neben neo gepflegt wird, dazu haben wir keine Aussage gefunden.",
          "**Signaturen und Prüfsummen.** Die Signaturen und Prüfsummen der Installer haben wir nicht geprüft.",
          "**Formulierung zu lokalen Agenten.** Die Dokumentation sagt, BrowserOS „führt KI-Agenten lokal auf Ihrem Rechner aus“, empfiehlt für den Agent-Modus aber Cloud-Modelle; was auf Ihrem Gerät läuft, hängt also vom gewählten Anbieter ab.",
          "**Werbeblocker in der Praxis.** Wie gut uBlock Origin Lite in BrowserOS Werbung blockiert, wurde nicht getestet."
        ]
      },
      "vsNeo": {
        "id": "browseros-vs-neo",
        "title": "BrowserOS vs. BrowserOS neo",
        "columns": [
          "Punkt",
          "BrowserOS",
          "BrowserOS neo"
        ],
        "rows": [
          {
            "Punkt": "Gedacht für",
            "BrowserOS": "Sie selbst, mit eingebautem Agenten",
            "BrowserOS neo": "KI-Agenten wie Claude Code und Codex"
          },
          {
            "Punkt": "Neueste Version",
            "BrowserOS": "0.51.0 (5. Oktober 2026)",
            "BrowserOS neo": "0.52.1.1 (1. November 2026)"
          },
          {
            "Punkt": "macOS mindestens",
            "BrowserOS": "13 oder neuer",
            "BrowserOS neo": "12 oder neuer"
          },
          {
            "Punkt": "KI",
            "BrowserOS": "Eigener Anbieter, Abo oder lokales Modell",
            "BrowserOS neo": "Der per MCP verbundene Agent"
          },
          {
            "Punkt": "Lizenz",
            "BrowserOS": "AGPL-3.0",
            "BrowserOS neo": "AGPL-3.0"
          }
        ],
        "note": "Quellen: Download-Seite des Herstellers und GitHub. PromptQuorum hat keinen der beiden Browser getestet. Neo hat in der Dokumentation eine eigene Datenschutzseite."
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
            "App": "[LastBrowser](/de/power-local-llm/lastbrowser-review)",
            "Plattformen": "Windows, Linux-Vorschau",
            "Preis / Lizenz": "Gratis für private Nutzung / GPL-3.0",
            "Hauptunterschied": "Electron-basierter Browser mit Sidekick-Seitenleiste, die Ollama nutzen kann; keine macOS-Version"
          },
          {
            "App": "[Page Assist](/de/local-llms/page-assist-review)",
            "Plattformen": "Chrome- und Firefox-Erweiterung",
            "Preis / Lizenz": "Gratis / MIT",
            "Hauptunterschied": "Seitenleisten-Erweiterung für den Browser, den Sie schon nutzen; funktioniert mit Ollama"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen jeder App vor der Entscheidung auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist BrowserOS neo dasselbe Produkt?",
            "a": "Nein. BrowserOS neo ist ein eigener Browser für KI-Coding-Agenten; Sie bringen Ihre eigenen KI-Anbieter-Schlüssel mit, und er hat eine eigene Datenschutzerklärung. Diese Rezension behandelt nur das ursprüngliche BrowserOS."
          },
          {
            "q": "Welche lokalen Modelle nennt die Dokumentation?",
            "a": "Über das Startmodell Qwen3 4B hinaus führt ihre Tabelle Ministral 3 3B (2,99 GB), zwei DeepSeek-R1-Destillate (4,68 und 4,92 GB), gpt-oss-20b (12,11 GB), Magistral Small (13,28 GB), Devstral Small 2 (14,12 GB) und gpt-oss-120b (63,39 GB) auf."
          },
          {
            "q": "Was ist die neueste Version von BrowserOS?",
            "a": "Version 0.51.0, am 5. Oktober 2026 auf GitHub veröffentlicht. Die Änderungsprotokoll-Seite der Dokumentation endet noch bei 0.46.0; prüfen Sie daher die [GitHub-Releases](https://github.com/browseros-ai/BrowserOS/releases) und achten Sie auf Einträge mit dem Namen BrowserOS und einer Versionsnummer, nicht auf neo- oder Erweiterungs-Builds."
          },
          {
            "q": "Hat BrowserOS ein eingebautes KI-Modell oder braucht es ein Konto?",
            "a": "Seit 0.51.0 nicht mehr. Laut Versionshinweisen wurde das eingebaute Modell eingestellt, und ein BrowserOS-Konto ist nicht nötig. Vor dem Chatten verbinden Sie in den KI-Einstellungen einen LLM-Anbieter oder Coding-Agenten."
          },
          {
            "q": "Funktioniert uBlock Origin in BrowserOS?",
            "a": "Laut Einstiegsanleitung funktioniert das vollständige uBlock Origin nicht mehr, weil BrowserOS Manifest-V3-Erweiterungen ausführt. Empfohlen wird stattdessen uBlock Origin Lite."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "BrowserOS ist ein kostenloser Chromium-Browser unter AGPL-3.0 für Mac, Windows und Linux, der im Chat-Modus lokale Ollama- oder LM-Studio-Modelle anbindet und einen lokalen MCP-Server bereitstellt. Dagegen steht: Das eingebaute Modell ist weg, laut Dokumentation reichen lokale Modelle für den Agent-Modus noch nicht, Teile der Dokumentation und die Datenschutzerklärung hinken Version 0.51.0 hinterher, die Erklärung nennt mehrere Analysedienste, und Geschwindigkeit, Stabilität und Antwortqualität sind ungetestet. Er passt zu Menschen, die bereits Ollama oder LM Studio nutzen und einen KI-Browser ausprobieren wollen; lesen Sie die Dokumentation als Angabe, nicht als Beweis."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[BrowserOS-Website](https://browseros.com) — Produktüberblick, inzwischen mit BrowserOS neo an erster Stelle.",
          "[BrowserOS-Download-Seite](https://browseros.com/download) — Downloads für neo und das ursprüngliche BrowserOS.",
          "[BrowserOS-Release 0.51.0](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) — Datum, Änderungen und Installer.",
          "[BrowserOS-Dokumentation, Schnellstart](https://docs.browseros.com/browseros/index.md) — Modi, Homebrew-Installation, macOS-Anforderung.",
          "[BrowserOS-Dokumentation, Einstieg](https://docs.browseros.com/browseros/onboarding.md) — Chrome-Import und uBlock Origin Lite.",
          "[BrowserOS-Dokumentation, lokale Modelle](https://docs.browseros.com/browseros/features/local-models.md) — Einrichtung von Ollama und LM Studio, RAM-Stufen, Modellliste.",
          "[BrowserOS-Dokumentation, eigenes LLM](https://docs.browseros.com/browseros/features/bring-your-own-llm.md) — unterstützte Anbieter.",
          "[BrowserOS-Dokumentation, MCP-Clients](https://docs.browseros.com/browseros/features/use-with-claude-code.md) — eingebauter MCP-Server.",
          "[BrowserOS-Dokumentation, geplante Aufgaben](https://docs.browseros.com/browseros/features/scheduled-tasks.md) — wiederkehrende Agent-Aufgaben.",
          "[BrowserOS-Dokumentation, Cowork](https://docs.browseros.com/browseros/features/cowork.md) — Zugriff auf lokale Ordner.",
          "[BrowserOS-Änderungsprotokoll](https://docs.browseros.com/browseros/changelog.md) — Versionsverlauf bis 0.46.0.",
          "[BrowserOS-Datenschutzerklärung](https://browseros.com/privacy/) — Datenfluss und Analysedienste, Stand 13. März 2026.",
          "[BrowserOS auf GitHub](https://github.com/browseros-ai/BrowserOS) — Repository, Lizenz und Releases."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[LastBrowser-Rezension](/de/power-local-llm/lastbrowser-review) — ein Windows-KI-Browser mit Sidekick-Seitenleiste, die Ollama nutzen kann.",
          "[Page-Assist-Rezension](/de/local-llms/page-assist-review) — eine Browser-Erweiterung mit Seitenleiste, die mit Ollama funktioniert.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools.",
          "[Nanobrowser Rezension](/de/power-local-llm/nanobrowser-review) — eine kostenlose, quelloffene Chrome- und Edge-Erweiterung, deren Agent in Ihrem eigenen Browser klickt und tippt, mit Cloud-Modell oder lokalem Ollama- bzw. LM-Studio-Modell."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-14",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-06-13",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/browseros-review-hero-es.webp",
    "title": "Reseña de BrowserOS: navegador de IA de código abierto con Ollama y LM Studio locales",
    "seoTitle": "Reseña de BrowserOS: navegador con IA y modelos locales",
    "intro": "BrowserOS es un navegador web gratuito y de código abierto, basado en Chromium, para macOS, Windows y Linux, con un asistente de IA integrado. Su Modo Chat puede usar un modelo local mediante Ollama o LM Studio en tu propio equipo, o un proveedor en la nube que configures tú, mientras que para su Modo Agente, que actúa por ti en las páginas web, se recomiendan modelos en la nube. Esta reseña explica qué descargas, adónde van tus datos, qué licencia tiene y qué dejan sin confirmar las fuentes.",
    "metaDescription": "Reseña de BrowserOS: navegador de IA gratuito y de código abierto para Mac, Windows y Linux con modelos locales de Ollama o LM Studio. Privacidad.",
    "twitterDescription": "Reseña de BrowserOS: navegador de IA gratuito y de código abierto con Ollama y LM Studio locales. Política de privacidad, licencia AGPL-3.0 y lo que las fuentes dejan sin confirmar.",
    "audience": "Usuarios de Mac, Windows y Linux que quieren saber si BrowserOS puede funcionar con un modelo local de Ollama o LM Studio, cuánto cuesta y qué afirmaciones dejan abiertas las fuentes.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de BrowserOS",
    "targetKeywords": [
      "reseña browseros",
      "browseros ollama",
      "browseros lm studio",
      "navegador ia local",
      "navegador ia código abierto",
      "browseros privacidad",
      "navegador ia llm local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**BrowserOS es un navegador gratuito, de código abierto (AGPL-3.0) y basado en Chromium para macOS, Windows y Linux, con un asistente de IA integrado. Su versión más reciente, la 0.51.0 del 5 de octubre de 2026, retiró el modelo de IA integrado, así que conectas tu propio proveedor — también un modelo local mediante Ollama o LM Studio.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede BrowserOS funcionar con un modelo local?",
        "answer": "Sí, en el Modo Chat: la documentación describe cómo conectar Ollama o LM Studio. Según la documentación, los modelos locales aún no son lo bastante potentes para el Modo Agente.",
        "bullets": [
          "Ollama o LM Studio se instala por separado; el navegador no incluye ningún modelo.",
          "La documentación pide una ventana de contexto de al menos 15,000–20,000 tokens; el valor predeterminado de Ollama, 4,096, es demasiado bajo.",
          "El modelo inicial de la documentación es Qwen3 4B, una descarga de 2.28 GB."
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
        "label": "¿Qué es BrowserOS?",
        "anchor": "what-is-browseros"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Primeros pasos",
        "anchor": "getting-started"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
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
        "label": "BrowserOS frente a BrowserOS neo",
        "anchor": "browseros-vs-neo"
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
            "text": "BrowserOS es un navegador Chromium gratuito y de código abierto para Mac, Windows y Linux, con un asistente de IA integrado que puede usar modelos locales de Ollama o LM Studio."
          },
          {
            "type": "plain-terms",
            "text": "Navegas en un navegador de escritorio normal y le preguntas a un asistente de IA sobre la página que estás leyendo, usando un modelo que corre en tu propio ordenador o un servicio de IA en la nube que configuras tú."
          }
        ],
        "items": [
          "Última versión: 0.51.0 del 5 de octubre de 2026 en GitHub; la página de registro de cambios de la documentación aún termina en la 0.46.0 del 17 de junio de 2026.",
          "Coste: gratuito y de código abierto bajo AGPL-3.0; no se encontró página de precios. Los proveedores en la nube que conectes pueden cobrarte.",
          "Plataformas: macOS 13 o posterior, Windows y Linux; las descargas están en la web del fabricante o en GitHub, y macOS tiene además un cask de Homebrew.",
          "IA: sin modelo integrado desde la 0.51.0; conecta claves de proveedor, una suscripción de ChatGPT Pro o GitHub Copilot, un agente de programación o modelos locales con Ollama o LM Studio.",
          "Privacidad: según la política, con un modelo local no salen datos del dispositivo; un proveedor en la nube que conectes recibe tus prompts."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en browseros.com, su documentación, su política de privacidad y las versiones publicadas en GitHub. PromptQuorum no ha instalado, ejecutado ni medido el navegador, así que no evalúa velocidad, estabilidad ni calidad de las respuestas. BrowserOS neo es un producto distinto del mismo fabricante."
          }
        ]
      },
      "overview": {
        "id": "what-is-browseros",
        "title": "¿Qué es BrowserOS?",
        "content": [
          "**BrowserOS es un navegador web nativo de IA, un fork de Chromium, con un asistente que puede responder preguntas sobre las páginas y, en el Modo Agente, actuar sobre ellas.** La documentación enumera tres modos: Modo Chat, Modo Agente y Modo Graph, marcado como próximamente. También enumera conexiones integradas con servicios como Gmail, Calendar, Docs, Sheets y Notion.",
          "El mismo sitio web y repositorio de GitHub alojan también BrowserOS neo, un navegador aparte creado para agentes de programación de IA como Claude Code y Codex. El sitio ahora destaca neo, pero la página de descargas sigue ofreciendo el BrowserOS original como navegador para personas. El repositorio del fabricante nombra a Felafax, Inc. en la línea de copyright."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**BrowserOS es una descarga gratuita para macOS, Windows y Linux desde la página de descargas del fabricante; en macOS también puede instalarse con Homebrew.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[BrowserOS.dmg](https://files.browseros.com/download/BrowserOS.dmg), o `brew install --cask browseros`; macOS 13 o posterior"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[Instalador de BrowserOS](https://files.browseros.com/download/BrowserOS_installer.exe)"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "[AppImage de BrowserOS](https://files.browseros.com/download/BrowserOS.AppImage)"
          },
          {
            "Opción": "Móvil",
            "Cómo obtenerlo": "No se lista ninguna versión móvil"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Descarga gratuita; no se encontró ninguna página de precios"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[browseros.com](https://browseros.com)"
          },
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[docs.browseros.com](https://docs.browseros.com)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[Política de privacidad](https://browseros.com/privacy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub, AGPL-3.0](https://github.com/browseros-ai/BrowserOS)"
          }
        ],
        "note": "Última versión: 0.51.0 (5 de octubre de 2026). Los enlaces de descarga de la web no llevan número de versión; la [versión en GitHub](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) lista archivos numerados, incluido un paquete DEB para Linux. PromptQuorum no descargó ni ejecutó ningún instalador."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Las fuentes indican un mínimo solo para macOS (13 Ventura o posterior); la documentación clasifica los modelos locales según la RAM disponible.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "macOS",
            "Lo que dicen las fuentes": "macOS 13 (Ventura) o posterior"
          },
          {
            "Elemento": "Windows y Linux",
            "Lo que dicen las fuentes": "No se da ninguna versión mínima ni cifra de RAM o disco"
          },
          {
            "Elemento": "IA local",
            "Lo que dicen las fuentes": "Ollama o LM Studio instalado por separado; los modelos de menos de 5 GB sirven para 8 GB de RAM, los de 10–15 GB necesitan 16+ GB de RAM y los de 60+ GB necesitan 64+ GB de RAM"
          },
          {
            "Elemento": "Ventana de contexto",
            "Lo que dicen las fuentes": "Al menos 15,000–20,000 tokens; un contexto mayor usa más VRAM"
          }
        ],
        "note": "No se indica ningún modelo de GPU ni cantidad de VRAM; las necesidades de hardware dependen del modelo que cargues."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Primeros pasos",
        "content": [
          "**Los pasos siguen la documentación del fabricante; PromptQuorum no los ha ejecutado.**"
        ],
        "numberedItems": [
          {
            "title": "Instala el navegador",
            "whyItMatters": "Descarga el instalador para tu sistema o instala el cask de Homebrew en macOS."
          },
          {
            "title": "Instala Ollama o LM Studio y un modelo",
            "whyItMatters": "Con Ollama, descarga un modelo e inicia el servidor con un contexto de 20,000 tokens, por ejemplo `OLLAMA_CONTEXT_LENGTH=20000 ollama serve`; con LM Studio, carga un modelo en la pestaña Developer, que lo sirve en `http://localhost:1234/v1/`."
          },
          {
            "title": "Conéctalo en los ajustes",
            "whyItMatters": "Abre `chrome://browseros/settings`, elige Use en la tarjeta de Ollama (o en la tarjeta OpenAI Compatible con esa URL base para LM Studio), introduce el ID del modelo y fija la ventana de contexto en al menos 20,000 tokens."
          },
          {
            "title": "Prevé un modelo en la nube para el Modo Agente",
            "whyItMatters": "Para el Modo Agente, que actúa por ti en las páginas, la documentación recomienda un modelo en la nube como Claude Opus 4.5; ten a mano una clave de proveedor o una suscripción si quieres usarlo."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Todo lo que sigue procede de la documentación o del repositorio del fabricante; nada se ha probado de forma independiente.**"
        ],
        "items": [
          "**Bloqueo de anuncios.** La guía de inicio indica que BrowserOS ejecuta extensiones Manifest V3, por lo que el uBlock Origin completo ya no funciona; recomienda instalar uBlock Origin Lite desde Chrome Web Store.",
          "**Servidor MCP integrado.** Un servidor MCP escucha en 127.0.0.1 y expone 53 herramientas de automatización del navegador; la documentación muestra cómo añadirlo a Claude Code con `claude mcp add --transport http browseros <mcp_url> --scope user`, copiando la URL de `chrome://browseros/mcp`.",
          "**Trae tu propio modelo.** Entre los proveedores listados están Moonshot AI, Gemini, Anthropic, OpenAI, OpenRouter, Azure OpenAI, AWS Bedrock y cualquier endpoint compatible con OpenAI, además de suscripciones de ChatGPT Pro y GitHub Copilot.",
          "**Apps conectadas.** La documentación enumera más de 40 servicios externos, como Gmail, Calendar, Docs, Sheets y Notion.",
          "**Tareas programadas y Cowork.** La documentación describe tareas del agente que se ejecutan según un horario y Cowork, que da al agente una carpeta de tu equipo donde puede leer y editar archivos y ejecutar comandos.",
          "**Importación desde Chrome.** La guía de inicio indica que puedes importar marcadores, historial, contraseñas y extensiones de Chrome.",
          "**Base actual.** La versión 0.51.0 pasó a Chromium 155; la 0.50.3 rediseñó la interfaz del agente y quitó la entrada por voz."
        ],
        "note": "La documentación de MCP advierte de que cualquiera que pueda alcanzar la URL de MCP tiene control total de tu navegador, incluidas todas las cuentas en las que hayas iniciado sesión, y dice que el servidor solo escucha en 127.0.0.1."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la política de privacidad, el historial, las cookies y las URL visitadas se guardan localmente en tu equipo.** La política describe una sincronización opcional en la nube, pero las notas de la 0.51.0 dicen que se eliminaron las pantallas de inicio de sesión y sincronización y que no hace falta cuenta de BrowserOS. También indica que BrowserOS recoge tu nombre, correo y uso del producto, y cita Segment, Mixpanel, June y Airtable.",
          "**Con tus propias claves, la política dice que BrowserOS no intercepta, almacena ni registra el contenido de prompts o respuestas, y que las solicitudes van al proveedor que elijas.** Con un modelo local como Ollama o LM Studio, afirma que no salen datos del dispositivo. La política aún describe un proveedor de IA predeterminado que, según las notas de la 0.51.0, se ha retirado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante, no resultados de una auditoría, y PromptQuorum no ha inspeccionado el tráfico de red. La política es del 13 de marzo de 2026, anterior a la versión actual, y cubre solo el navegador BrowserOS, no BrowserOS neo."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Aficionados a los modelos locales** que quieren un navegador Chromium con Ollama o LM Studio integrados en sus ajustes.",
          "**Usuarios de extensiones** que quieran un navegador Chromium que importe su configuración de Chrome y ejecute extensiones Manifest V3.",
          "**Usuarios de Claude Code** que quieren un navegador que su agente pueda controlar mediante un servidor MCP local y que aceptan el acceso que eso implica."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Rendimiento y estabilidad.** La velocidad, el uso de memoria, los cierres inesperados y la calidad de las respuestas con modelos locales no se han probado.",
          "**Modo Agente.** No se probó con qué fiabilidad completa tareas, con un modelo en la nube o con cualquier otro.",
          "**Actualidad de la documentación.** El registro de cambios, la política de privacidad y parte de la documentación son anteriores a la 0.51.0 y aún mencionan funciones retiradas. No encontramos ninguna declaración sobre cuánto tiempo se mantendrá el navegador original junto a neo.",
          "**Firmas y sumas de comprobación.** No comprobamos las firmas ni las sumas de los instaladores.",
          "**Redacción sobre agentes locales.** La documentación dice que BrowserOS «ejecuta agentes de IA localmente en tu equipo», pero recomienda modelos en la nube para el Modo Agente, así que lo que se ejecuta en tu dispositivo depende del proveedor que elijas.",
          "**Bloqueo de anuncios en la práctica.** No se probó lo bien que uBlock Origin Lite bloquea anuncios en BrowserOS."
        ]
      },
      "vsNeo": {
        "id": "browseros-vs-neo",
        "title": "BrowserOS frente a BrowserOS neo",
        "columns": [
          "Aspecto",
          "BrowserOS",
          "BrowserOS neo"
        ],
        "rows": [
          {
            "Aspecto": "Pensado para",
            "BrowserOS": "Ti, con un agente integrado",
            "BrowserOS neo": "Agentes de IA como Claude Code y Codex"
          },
          {
            "Aspecto": "Última versión",
            "BrowserOS": "0.51.0 (5 de octubre de 2026)",
            "BrowserOS neo": "0.52.1.1 (1 de noviembre de 2026)"
          },
          {
            "Aspecto": "macOS mínimo",
            "BrowserOS": "13 o posterior",
            "BrowserOS neo": "12 o posterior"
          },
          {
            "Aspecto": "IA",
            "BrowserOS": "Tu proveedor, suscripción o modelo local",
            "BrowserOS neo": "El agente que conectes por MCP"
          },
          {
            "Aspecto": "Licencia",
            "BrowserOS": "AGPL-3.0",
            "BrowserOS neo": "AGPL-3.0"
          }
        ],
        "note": "Fuentes: página de descargas del fabricante y GitHub. PromptQuorum no ha probado ninguno de los dos. Neo tiene su propia página de privacidad en la documentación."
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
            "App": "[LastBrowser](/es/power-local-llm/lastbrowser-review)",
            "Plataformas": "Windows, Linux en preview",
            "Precio / licencia": "Gratis para uso personal / GPL-3.0",
            "Diferencia clave": "Navegador basado en Electron con barra lateral Sidekick que puede usar Ollama; sin versión para macOS"
          },
          {
            "App": "[Page Assist](/es/local-llms/page-assist-review)",
            "Plataformas": "Extensión de Chrome y Firefox",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Extensión de barra lateral para el navegador que ya usas; funciona con Ollama"
          }
        ],
        "note": "Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿BrowserOS neo es el mismo producto?",
            "a": "No. BrowserOS neo es un navegador distinto para agentes de programación con IA; tú aportas tus propias claves de proveedor de IA y tiene su propia política de privacidad. Esta reseña trata solo el BrowserOS original."
          },
          {
            "q": "¿Qué modelos locales lista la documentación?",
            "a": "Además del modelo inicial Qwen3 4B, su tabla lista Ministral 3 3B (2.99 GB), dos destilaciones de DeepSeek-R1 (4.68 y 4.92 GB), gpt-oss-20b (12.11 GB), Magistral Small (13.28 GB), Devstral Small 2 (14.12 GB) y gpt-oss-120b (63.39 GB)."
          },
          {
            "q": "¿Cuál es la última versión de BrowserOS?",
            "a": "La 0.51.0, publicada en GitHub el 5 de octubre de 2026. La página de registro de cambios aún termina en la 0.46.0, así que consulta las [versiones de GitHub](https://github.com/browseros-ai/BrowserOS/releases) y elige las entradas llamadas BrowserOS con número de versión, no las compilaciones de neo ni de la extensión."
          },
          {
            "q": "¿BrowserOS incluye un modelo de IA o necesita cuenta?",
            "a": "Desde la 0.51.0, no. Las notas de la versión dicen que se retiró el modelo integrado y que no hace falta cuenta de BrowserOS. Antes de chatear conectas un proveedor de LLM o un agente de programación en los ajustes de IA."
          },
          {
            "q": "¿Funciona uBlock Origin en BrowserOS?",
            "a": "La guía de inicio dice que el uBlock Origin completo ya no funciona porque BrowserOS ejecuta extensiones Manifest V3. Recomienda uBlock Origin Lite."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "BrowserOS es un navegador Chromium gratuito bajo AGPL-3.0 para Mac, Windows y Linux que conecta modelos locales de Ollama o LM Studio en Modo Chat y expone un servidor MCP local. En contra: el modelo integrado ya no existe, la documentación dice que los modelos locales aún no bastan para el Modo Agente, parte de la documentación y la política de privacidad van por detrás de la 0.51.0, la política cita varios servicios de analítica y no se han probado velocidad, estabilidad ni calidad de respuesta. Encaja con quien ya usa Ollama o LM Studio y quiere probar un navegador con IA; trata la documentación como una declaración, no como una prueba."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de BrowserOS](https://browseros.com) — resumen del producto, ahora encabezado por BrowserOS neo.",
          "[Página de descargas de BrowserOS](https://browseros.com/download) — descargas de neo y del BrowserOS original.",
          "[Versión 0.51.0 de BrowserOS](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) — fecha, cambios e instaladores.",
          "[Documentación de BrowserOS, inicio rápido](https://docs.browseros.com/browseros/index.md) — modos, instalación con Homebrew, requisito de macOS.",
          "[Documentación de BrowserOS, primeros pasos](https://docs.browseros.com/browseros/onboarding.md) — importación desde Chrome y uBlock Origin Lite.",
          "[Documentación de BrowserOS, modelos locales](https://docs.browseros.com/browseros/features/local-models.md) — configuración de Ollama y LM Studio, niveles de RAM, lista de modelos.",
          "[Documentación de BrowserOS, tu propio LLM](https://docs.browseros.com/browseros/features/bring-your-own-llm.md) — proveedores compatibles.",
          "[Documentación de BrowserOS, clientes MCP](https://docs.browseros.com/browseros/features/use-with-claude-code.md) — servidor MCP integrado.",
          "[Documentación de BrowserOS, tareas programadas](https://docs.browseros.com/browseros/features/scheduled-tasks.md) — tareas recurrentes del agente.",
          "[Documentación de BrowserOS, Cowork](https://docs.browseros.com/browseros/features/cowork.md) — acceso a carpetas locales.",
          "[Registro de cambios de BrowserOS](https://docs.browseros.com/browseros/changelog.md) — historial hasta la versión 0.46.0.",
          "[Política de privacidad de BrowserOS](https://browseros.com/privacy/) — flujo de datos y analítica, fechada el 13 de marzo de 2026.",
          "[BrowserOS en GitHub](https://github.com/browseros-ai/BrowserOS) — repositorio, licencia y versiones."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de LastBrowser](/es/power-local-llm/lastbrowser-review) — un navegador de IA para Windows con barra lateral Sidekick que puede usar Ollama.",
          "[Reseña de Page Assist](/es/local-llms/page-assist-review) — una barra lateral como extensión del navegador que funciona con Ollama.",
          "[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local.",
          "[Reseña de Nanobrowser](/es/power-local-llm/nanobrowser-review) — una extensión gratuita y de código abierto para Chrome y Edge cuyo agente hace clic y escribe en tu propio navegador, con un modelo en la nube o un modelo local de Ollama o LM Studio."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-14",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-06-13",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/browseros-review-hero-fr.webp",
    "title": "Test de BrowserOS : navigateur IA open source avec Ollama et LM Studio en local",
    "seoTitle": "Test de BrowserOS : navigateur IA et modèles locaux",
    "intro": "BrowserOS est un navigateur web gratuit et open source, basé sur Chromium, pour macOS, Windows et Linux, avec un assistant IA intégré. Son mode Chat peut utiliser un modèle local via Ollama ou LM Studio sur votre propre machine, ou un fournisseur cloud que vous configurez, tandis que son mode Agent, qui agit à votre place sur les pages web, est recommandé avec des modèles cloud. Ce test présente ce que vous téléchargez, où vont vos données, la licence et ce que les sources laissent sans confirmation.",
    "metaDescription": "Test de BrowserOS : navigateur IA gratuit et open source pour Mac, Windows et Linux avec modèles locaux Ollama ou LM Studio. Confidentialité.",
    "twitterDescription": "Test de BrowserOS : navigateur IA gratuit et open source avec Ollama et LM Studio en local. Politique de confidentialité, licence AGPL-3.0 et ce que les sources laissent sans confirmation.",
    "audience": "Utilisateurs de Mac, Windows et Linux qui veulent savoir si BrowserOS peut fonctionner avec un modèle local Ollama ou LM Studio, ce qu'il coûte et quelles affirmations les sources laissent ouvertes.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "test de BrowserOS",
    "targetKeywords": [
      "test browseros",
      "browseros ollama",
      "browseros lm studio",
      "navigateur ia local",
      "navigateur ia open source",
      "browseros confidentialité",
      "navigateur ia llm local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**BrowserOS est un navigateur gratuit et open source (AGPL-3.0) basé sur Chromium pour macOS, Windows et Linux, avec un assistant IA intégré. Sa dernière version, la 0.51.0 du 5 octobre 2026, a retiré le modèle d'IA intégré : vous connectez votre propre fournisseur, y compris un modèle local via Ollama ou LM Studio.**",
    "quickAnswerTop": {
      "fr": {
        "question": "BrowserOS peut-il fonctionner avec un modèle local ?",
        "answer": "Oui, en mode Chat : la documentation décrit la connexion d'Ollama ou de LM Studio. Selon la documentation, les modèles locaux ne sont pas encore assez puissants pour le mode Agent.",
        "bullets": [
          "Ollama ou LM Studio s'installe séparément ; le navigateur n'embarque aucun modèle.",
          "La documentation demande une fenêtre de contexte d'au moins 15 000–20 000 jetons ; la valeur par défaut d'Ollama, 4 096, est trop basse.",
          "Le modèle de départ de la documentation est Qwen3 4B, un téléchargement de 2.28 GB."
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
        "label": "Qu'est-ce que BrowserOS ?",
        "anchor": "what-is-browseros"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Pour bien démarrer",
        "anchor": "getting-started"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n'avons pas pu vérifier",
        "anchor": "who-should-not-use"
      },
      {
        "label": "BrowserOS ou BrowserOS neo",
        "anchor": "browseros-vs-neo"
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
            "text": "BrowserOS est un navigateur Chromium gratuit et open source pour Mac, Windows et Linux, avec un assistant IA intégré qui peut utiliser des modèles locaux Ollama ou LM Studio."
          },
          {
            "type": "plain-terms",
            "text": "Vous naviguez dans un navigateur de bureau ordinaire et posez vos questions sur la page lue à un assistant IA, qui s'appuie soit sur un modèle exécuté sur votre propre ordinateur, soit sur un service d'IA cloud que vous configurez vous-même."
          }
        ],
        "items": [
          "Dernière version : 0.51.0 du 5 octobre 2026 sur GitHub ; la page du journal des modifications de la documentation s'arrête encore à la 0.46.0 du 17 juin 2026.",
          "Coût : gratuit et open source sous AGPL-3.0 ; aucune page de tarifs trouvée. Les fournisseurs cloud connectés peuvent vous facturer.",
          "Plateformes : macOS 13 ou ultérieur, Windows et Linux ; téléchargement sur le site du fabricant ou GitHub, et un cask Homebrew pour macOS.",
          "IA : plus de modèle intégré depuis la 0.51.0 ; connectez des clés de fournisseur, un abonnement ChatGPT Pro ou GitHub Copilot, un agent de programmation ou des modèles locaux Ollama ou LM Studio.",
          "Confidentialité : selon la politique, un modèle local ne fait sortir aucune donnée de l'appareil ; un fournisseur cloud connecté reçoit vos prompts."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce test s'appuie sur browseros.com, sa documentation, sa politique de confidentialité et les versions publiées sur GitHub. PromptQuorum n'a ni installé, ni exécuté, ni mesuré le navigateur ; la vitesse, la stabilité et la qualité des réponses ne sont donc pas évaluées. BrowserOS neo est un produit distinct du même fabricant."
          }
        ]
      },
      "overview": {
        "id": "what-is-browseros",
        "title": "Qu'est-ce que BrowserOS ?",
        "content": [
          "**BrowserOS est un navigateur web nativement IA, un fork de Chromium, doté d'un assistant qui peut répondre aux questions sur les pages et, en mode Agent, agir sur elles.** La documentation liste trois modes : le mode Chat, le mode Agent et le mode Graph, indiqué comme à venir. Elle liste aussi des connexions intégrées à des services comme Gmail, Calendar, Docs, Sheets et Notion.",
          "Le même site et le même dépôt GitHub hébergent aussi BrowserOS neo, un navigateur distinct conçu pour des agents de programmation IA comme Claude Code et Codex. Le site met désormais neo en avant, mais la page de téléchargement propose toujours le BrowserOS d'origine comme navigateur destiné aux personnes. Le dépôt du fabricant mentionne Felafax, Inc. dans sa ligne de copyright."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "content": [
          "**BrowserOS se télécharge gratuitement pour macOS, Windows et Linux depuis la page de téléchargement du fabricant ; sous macOS, il s'installe aussi avec Homebrew.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l’obtenir": "[BrowserOS.dmg](https://files.browseros.com/download/BrowserOS.dmg), ou `brew install --cask browseros` ; macOS 13 ou version ultérieure"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Installateur BrowserOS](https://files.browseros.com/download/BrowserOS_installer.exe)"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "[AppImage BrowserOS](https://files.browseros.com/download/BrowserOS.AppImage)"
          },
          {
            "Option": "Mobile",
            "Comment l’obtenir": "Aucune version mobile n'est listée"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Téléchargement gratuit ; aucune page de tarifs trouvée"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[browseros.com](https://browseros.com)"
          },
          {
            "Option": "Documentation",
            "Comment l’obtenir": "[docs.browseros.com](https://docs.browseros.com)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Politique de confidentialité](https://browseros.com/privacy/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub, AGPL-3.0](https://github.com/browseros-ai/BrowserOS)"
          }
        ],
        "note": "Dernière version : 0.51.0 (5 octobre 2026). Les liens du site ne portent pas de numéro de version ; la [version GitHub](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) liste des fichiers numérotés, dont un paquet DEB pour Linux. PromptQuorum n'a téléchargé ni exécuté aucun installateur."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Les sources n'indiquent un minimum que pour macOS (13 Ventura ou version ultérieure) ; la documentation classe les modèles locaux selon la RAM disponible.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "macOS",
            "Ce que disent les sources": "macOS 13 (Ventura) ou version ultérieure"
          },
          {
            "Élément": "Windows et Linux",
            "Ce que disent les sources": "Aucune version minimale ni chiffre de RAM ou d'espace disque n'est donné"
          },
          {
            "Élément": "IA locale",
            "Ce que disent les sources": "Ollama ou LM Studio installé séparément ; les modèles de moins de 5 GB conviennent à 8 GB de RAM, ceux de 10–15 GB demandent 16+ GB de RAM et ceux de 60+ GB demandent 64+ GB de RAM"
          },
          {
            "Élément": "Fenêtre de contexte",
            "Ce que disent les sources": "Au moins 15 000–20 000 jetons ; un contexte plus grand utilise plus de VRAM"
          }
        ],
        "note": "Aucun modèle de GPU ni quantité de VRAM n'est indiqué ; les besoins matériels dépendent du modèle que vous chargez."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Pour bien démarrer",
        "content": [
          "**Les étapes suivent la documentation du fabricant ; PromptQuorum ne les a pas exécutées.**"
        ],
        "numberedItems": [
          {
            "title": "Installer le navigateur",
            "whyItMatters": "Téléchargez l'installateur pour votre système, ou installez le cask Homebrew sous macOS."
          },
          {
            "title": "Installer Ollama ou LM Studio et un modèle",
            "whyItMatters": "Avec Ollama, téléchargez un modèle et démarrez le serveur avec un contexte de 20 000 jetons, par exemple `OLLAMA_CONTEXT_LENGTH=20000 ollama serve` ; avec LM Studio, chargez un modèle dans l'onglet Developer, qui le sert à l'adresse `http://localhost:1234/v1/`."
          },
          {
            "title": "Le connecter dans les réglages",
            "whyItMatters": "Ouvrez `chrome://browseros/settings`, choisissez Use sur la carte Ollama (ou sur la carte OpenAI Compatible avec cette URL de base pour LM Studio), saisissez l'identifiant du modèle et réglez la fenêtre de contexte sur au moins 20 000 jetons."
          },
          {
            "title": "Prévoir un modèle cloud pour le mode Agent",
            "whyItMatters": "Pour le mode Agent, qui agit à votre place sur les pages, la documentation recommande un modèle cloud comme Claude Opus 4.5 ; gardez une clé de fournisseur ou un abonnement sous la main."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Tous les éléments ci-dessous proviennent de la documentation ou du dépôt du fabricant ; aucun n'a été testé de façon indépendante.**"
        ],
        "items": [
          "**Blocage des publicités.** Le guide de démarrage indique que BrowserOS exécute des extensions Manifest V3, de sorte que uBlock Origin complet ne fonctionne plus ; il recommande uBlock Origin Lite, depuis le Chrome Web Store.",
          "**Serveur MCP intégré.** Un serveur MCP écoute sur 127.0.0.1 et expose 53 outils d'automatisation du navigateur ; la documentation montre comment l'ajouter à Claude Code avec `claude mcp add --transport http browseros <mcp_url> --scope user`, en copiant l'URL depuis `chrome://browseros/mcp`.",
          "**Apportez votre propre modèle.** Les fournisseurs listés incluent Moonshot AI, Gemini, Anthropic, OpenAI, OpenRouter, Azure OpenAI, AWS Bedrock et tout point d'accès compatible OpenAI, ainsi que des abonnements ChatGPT Pro et GitHub Copilot.",
          "**Applications connectées.** La documentation liste plus de 40 services externes, comme Gmail, Calendar, Docs, Sheets et Notion.",
          "**Tâches planifiées et Cowork.** La documentation décrit des tâches d'agent exécutées selon un calendrier, et Cowork, qui donne à l'agent un dossier de votre ordinateur où il peut lire et modifier des fichiers et lancer des commandes.",
          "**Importation depuis Chrome.** Le guide de démarrage indique qu'on peut importer favoris, historique, mots de passe et extensions de Chrome.",
          "**Base actuelle.** La version 0.51.0 est passée à Chromium 155 ; la 0.50.3 avait repensé l'interface de l'agent et retiré la saisie vocale."
        ],
        "note": "La documentation MCP avertit que quiconque peut atteindre l'URL MCP a le contrôle total de votre navigateur, y compris de tous les comptes auxquels vous êtes connecté, et indique que le serveur n'écoute que sur 127.0.0.1."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la politique de confidentialité, l'historique, les cookies et les URL visitées sont stockés localement sur votre ordinateur.** Elle décrit une synchronisation cloud facultative, mais les notes de la 0.51.0 indiquent que les écrans de connexion et de synchronisation ont été supprimés et qu'aucun compte BrowserOS n'est nécessaire. Elle indique aussi que BrowserOS collecte nom, adresse e-mail et usage du produit, et cite Segment, Mixpanel, June et Airtable.",
          "**Avec vos propres clés, la politique indique que BrowserOS n'intercepte, ne stocke ni ne journalise le contenu des prompts ou des réponses, et que les requêtes vont au fournisseur choisi.** Avec un modèle local comme Ollama ou LM Studio, elle indique qu'aucune donnée ne quitte l'appareil. La politique décrit encore un fournisseur d'IA par défaut que les notes de la 0.51.0 disent retiré."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations du fabricant, pas des résultats d'audit, et PromptQuorum n'a pas inspecté le trafic réseau. La politique, datée du 13 mars 2026, est antérieure à la version actuelle et ne couvre que le navigateur BrowserOS, pas BrowserOS neo."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Les bidouilleurs de modèles locaux** qui veulent un navigateur Chromium avec Ollama ou LM Studio intégrés à ses réglages.",
          "**Les utilisateurs d'extensions** qui veulent un navigateur Chromium important leur configuration Chrome et exécutant des extensions Manifest V3.",
          "**Les utilisateurs de Claude Code** qui veulent un navigateur que leur agent peut piloter via un serveur MCP local et qui acceptent l'accès que cela implique."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n'avons pas pu vérifier",
        "items": [
          "**Performances et stabilité.** La vitesse, l'utilisation de la mémoire, les plantages et la qualité des réponses avec des modèles locaux n'ont pas été testés.",
          "**Mode Agent.** La fiabilité avec laquelle il mène à bien les tâches, avec un modèle cloud ou un autre, n'a pas été testée.",
          "**Actualité de la documentation.** Le journal des modifications, la politique de confidentialité et une partie de la documentation sont antérieurs à la 0.51.0 et mentionnent encore des fonctions retirées. Nous n'avons trouvé aucune indication sur la durée de maintenance du navigateur d'origine à côté de neo.",
          "**Signatures et sommes de contrôle.** Nous n'avons pas vérifié les signatures ni les sommes de contrôle des installateurs.",
          "**Formulation sur les agents locaux.** La documentation indique que BrowserOS « exécute des agents IA localement sur votre machine », tout en recommandant des modèles cloud pour le mode Agent ; ce qui s'exécute sur votre appareil dépend donc du fournisseur que vous choisissez.",
          "**Blocage des publicités en pratique.** L'efficacité de uBlock Origin Lite dans BrowserOS n'a pas été testée."
        ]
      },
      "vsNeo": {
        "id": "browseros-vs-neo",
        "title": "BrowserOS ou BrowserOS neo",
        "columns": [
          "Point",
          "BrowserOS",
          "BrowserOS neo"
        ],
        "rows": [
          {
            "Point": "Conçu pour",
            "BrowserOS": "Vous, avec un agent intégré",
            "BrowserOS neo": "Agents IA comme Claude Code et Codex"
          },
          {
            "Point": "Dernière version",
            "BrowserOS": "0.51.0 (5 octobre 2026)",
            "BrowserOS neo": "0.52.1.1 (1er novembre 2026)"
          },
          {
            "Point": "macOS minimum",
            "BrowserOS": "13 ou ultérieur",
            "BrowserOS neo": "12 ou ultérieur"
          },
          {
            "Point": "IA",
            "BrowserOS": "Fournisseur, abonnement ou modèle local",
            "BrowserOS neo": "L'agent connecté via MCP"
          },
          {
            "Point": "Licence",
            "BrowserOS": "AGPL-3.0",
            "BrowserOS neo": "AGPL-3.0"
          }
        ],
        "note": "Sources : page de téléchargement du fabricant et GitHub. PromptQuorum n'a testé aucun des deux. Neo a sa propre page de confidentialité dans la documentation."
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
            "Application": "[LastBrowser](/fr/power-local-llm/lastbrowser-review)",
            "Plateformes": "Windows, aperçu Linux",
            "Prix / licence": "Gratuit pour un usage personnel / GPL-3.0",
            "Différence clé": "Navigateur basé sur Electron avec barre latérale Sidekick pouvant utiliser Ollama ; pas de version macOS"
          },
          {
            "Application": "[Page Assist](/fr/local-llms/page-assist-review)",
            "Plateformes": "Extension Chrome et Firefox",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Extension de barre latérale pour le navigateur que vous utilisez déjà ; fonctionne avec Ollama"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes actuels de chaque application sur sa propre page avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "BrowserOS neo est-il le même produit ?",
            "a": "Non. BrowserOS neo est un navigateur distinct pour les agents de programmation IA ; vous apportez vos propres clés de fournisseur d'IA, et il a sa propre politique de confidentialité. Ce test ne porte que sur le BrowserOS d'origine."
          },
          {
            "q": "Quels modèles locaux la documentation liste-t-elle ?",
            "a": "Au-delà du modèle de départ Qwen3 4B, son tableau liste Ministral 3 3B (2.99 GB), deux distillations de DeepSeek-R1 (4.68 et 4.92 GB), gpt-oss-20b (12.11 GB), Magistral Small (13.28 GB), Devstral Small 2 (14.12 GB) et gpt-oss-120b (63.39 GB)."
          },
          {
            "q": "Quelle est la dernière version de BrowserOS ?",
            "a": "La 0.51.0, publiée sur GitHub le 5 octobre 2026. Le journal des modifications s'arrête encore à la 0.46.0 : consultez les [versions GitHub](https://github.com/browseros-ai/BrowserOS/releases) et choisissez les entrées nommées BrowserOS suivies d'un numéro, pas les builds de neo ou de l'extension."
          },
          {
            "q": "BrowserOS inclut-il un modèle d'IA ou exige-t-il un compte ?",
            "a": "Plus depuis la 0.51.0. Les notes de version indiquent que le modèle intégré a été retiré et qu'aucun compte BrowserOS n'est nécessaire. Avant de discuter, vous connectez un fournisseur de LLM ou un agent de programmation dans les réglages IA."
          },
          {
            "q": "uBlock Origin fonctionne-t-il dans BrowserOS ?",
            "a": "Le guide de démarrage indique que uBlock Origin complet ne fonctionne plus, car BrowserOS exécute des extensions Manifest V3. Il recommande uBlock Origin Lite."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "BrowserOS est un navigateur Chromium gratuit sous AGPL-3.0 pour Mac, Windows et Linux, qui connecte des modèles locaux Ollama ou LM Studio en mode Chat et expose un serveur MCP local. En contrepartie, le modèle intégré a disparu, selon la documentation les modèles locaux ne suffisent pas encore pour le mode Agent, une partie de la documentation et la politique de confidentialité sont en retard sur la 0.51.0, la politique cite plusieurs services d'analyse, et vitesse, stabilité et qualité des réponses n'ont pas été testées. Il convient à ceux qui utilisent déjà Ollama ou LM Studio et veulent essayer un navigateur IA ; lisez la documentation comme une déclaration, non comme une preuve."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de BrowserOS](https://browseros.com) — présentation du produit, désormais centrée sur BrowserOS neo.",
          "[Page de téléchargement de BrowserOS](https://browseros.com/download) — téléchargements de neo et du BrowserOS d'origine.",
          "[Version 0.51.0 de BrowserOS](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) — date, changements et installateurs.",
          "[Documentation BrowserOS, démarrage rapide](https://docs.browseros.com/browseros/index.md) — modes, installation Homebrew, exigence macOS.",
          "[Documentation BrowserOS, premiers pas](https://docs.browseros.com/browseros/onboarding.md) — import depuis Chrome et uBlock Origin Lite.",
          "[Documentation BrowserOS, modèles locaux](https://docs.browseros.com/browseros/features/local-models.md) — configuration d'Ollama et LM Studio, paliers de RAM, liste des modèles.",
          "[Documentation BrowserOS, votre propre LLM](https://docs.browseros.com/browseros/features/bring-your-own-llm.md) — fournisseurs pris en charge.",
          "[Documentation BrowserOS, clients MCP](https://docs.browseros.com/browseros/features/use-with-claude-code.md) — serveur MCP intégré.",
          "[Documentation BrowserOS, tâches planifiées](https://docs.browseros.com/browseros/features/scheduled-tasks.md) — tâches récurrentes de l'agent.",
          "[Documentation BrowserOS, Cowork](https://docs.browseros.com/browseros/features/cowork.md) — accès à des dossiers locaux.",
          "[Journal des modifications de BrowserOS](https://docs.browseros.com/browseros/changelog.md) — historique jusqu'à la version 0.46.0.",
          "[Politique de confidentialité de BrowserOS](https://browseros.com/privacy/) — flux de données et services d'analyse, datée du 13 mars 2026.",
          "[BrowserOS sur GitHub](https://github.com/browseros-ai/BrowserOS) — dépôt, licence et versions."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de LastBrowser](/fr/power-local-llm/lastbrowser-review) — un navigateur IA pour Windows avec barre latérale Sidekick pouvant utiliser Ollama.",
          "[Test de Page Assist](/fr/local-llms/page-assist-review) — une barre latérale sous forme d'extension de navigateur qui fonctionne avec Ollama.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.",
          "[Avis sur Nanobrowser](/fr/power-local-llm/nanobrowser-review) — une extension gratuite et open source pour Chrome et Edge dont l'agent clique et saisit du texte dans votre propre navigateur, avec un modèle cloud ou un modèle local Ollama ou LM Studio."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-14",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-06-13",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/browseros-review-hero-ja.webp",
    "title": "BrowserOSレビュー：OllamaとLM Studioのローカルモデルに対応したオープンソースAIブラウザ",
    "seoTitle": "BrowserOSレビュー：ローカルモデル対応AIブラウザ",
    "intro": "BrowserOSは、Chromiumをベースにした無料のオープンソースWebブラウザで、macOS・Windows・Linuxに対応し、AIアシスタントを内蔵しています。チャットモードでは、お使いのマシン上のOllamaやLM Studioのローカルモデル、または自分で設定したクラウドプロバイダーを利用できます。ウェブページ上で代わりに操作するエージェントモードには、クラウドモデルが推奨されています。このレビューでは、ダウンロードするもの、データの行き先、ライセンス、そして情報源では確認できなかった点を整理します。",
    "metaDescription": "BrowserOSのレビュー。Mac・Windows・Linux対応の無料オープンソースAIブラウザで、OllamaやLM Studioのローカルモデルに対応。プライバシーとリスクを解説します。",
    "twitterDescription": "BrowserOSレビュー：OllamaとLM Studioのローカルモデルに対応した無料のオープンソースAIブラウザ。プライバシーポリシー、AGPL-3.0ライセンス、未確認の点を解説します。",
    "audience": "BrowserOSがOllamaやLM Studioのローカルモデルで動くか、費用はいくらか、情報源が確認していない点は何かを知りたいMac・Windows・Linuxユーザー向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "BrowserOS レビュー",
    "targetKeywords": [
      "browseros レビュー",
      "browseros ollama",
      "browseros lm studio",
      "ローカル ai ブラウザ",
      "オープンソース ai ブラウザ",
      "browseros プライバシー",
      "ai ブラウザ ローカル llm"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**BrowserOSは、macOS・Windows・Linuxに対応した無料のオープンソース（AGPL-3.0）Chromiumベースのブラウザで、AIアシスタントを内蔵しています。最新版の0.51.0（2026年10月5日）で内蔵AIモデルは廃止されたため、OllamaやLM Studioのローカルモデルを含め、自分でプロバイダーを接続します。**",
    "quickAnswerTop": {
      "ja": {
        "question": "BrowserOSはローカルモデルで動かせますか？",
        "answer": "はい、チャットモードでは可能です。ドキュメントにOllamaまたはLM Studioの接続方法が載っています。ただしドキュメントによると、ローカルモデルはエージェントモードにはまだ力不足です。",
        "bullets": [
          "OllamaまたはLM Studioは別途インストールが必要で、ブラウザにモデルは同梱されていません。",
          "ドキュメントはコンテキストウィンドウを15,000〜20,000トークン以上に設定するよう求めており、Ollamaの初期値4,096では不足します。",
          "ドキュメントの入門用モデルはQwen3 4Bで、ダウンロードサイズは2.28 GBです。"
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
        "label": "BrowserOSとは",
        "anchor": "what-is-browseros"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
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
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "BrowserOSとBrowserOS neoの違い",
        "anchor": "browseros-vs-neo"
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
            "text": "BrowserOSは、Mac・Windows・Linuxに対応した無料のオープンソースChromiumブラウザで、OllamaやLM Studioのローカルモデルを使えるAIアシスタントを内蔵しています。"
          },
          {
            "type": "plain-terms",
            "text": "通常のデスクトップブラウザで閲覧しながら、読んでいるページについてAIアシスタントに質問できます。使うのは、自分のパソコン上で動くモデルか、自分で設定したクラウドAIサービスのどちらかです。"
          }
        ],
        "items": [
          "最新版：GitHubで公開された2026年10月5日の0.51.0です。ドキュメントの変更履歴ページは、2026年6月17日の0.46.0で止まっています。",
          "費用：無料で、AGPL-3.0のオープンソースです。料金ページは見つかりませんでした。接続するクラウドプロバイダーは課金する場合があります。",
          "対応環境：macOS 13以降、Windows、Linux。提供元サイトまたはGitHubからダウンロードでき、macOSにはHomebrewのcaskもあります。",
          "AI：0.51.0以降は内蔵モデルがありません。プロバイダーキー、ChatGPT ProやGitHub Copilotのサブスクリプション、コーディングエージェント、OllamaやLM Studioのローカルモデルを接続します。",
          "プライバシー：ポリシーによると、ローカルモデルではデータは端末の外に出ません。接続したクラウドプロバイダーはプロンプトを受け取ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、browseros.com、ドキュメント、プライバシーポリシー、GitHubのリリースに基づいています。PromptQuorumはブラウザをインストール・実行・計測していないため、速度、安定性、回答品質は評価していません。BrowserOS neoは同じ提供元の別製品です。"
          }
        ]
      },
      "overview": {
        "id": "what-is-browseros",
        "title": "BrowserOSとは",
        "content": [
          "**BrowserOSは、AIを前提に作られたChromiumフォークのWebブラウザで、ページに関する質問に答えるアシスタントを備え、エージェントモードではページ上の操作も代行します。** ドキュメントには、チャットモード、エージェントモード、近日公開と記されたグラフモードの3つのモードが載っています。Gmail、Calendar、Docs、Sheets、Notionなどのサービスとの内蔵連携も挙げられています。",
          "同じWebサイトとGitHubリポジトリでは、Claude CodeやCodexのようなAIコーディングエージェント向けの別ブラウザ、BrowserOS neoも公開されています。サイトは現在neoを前面に出していますが、ダウンロードページでは、人が使うブラウザとして元のBrowserOSも引き続き配布されています。提供元のリポジトリの著作権表示にはFelafax, Inc.の名前があります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**BrowserOSは、提供元のダウンロードページからmacOS・Windows・Linux向けに無料でダウンロードできます。macOSではHomebrewでもインストールできます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "macOS",
            "入手方法": "[BrowserOS.dmg](https://files.browseros.com/download/BrowserOS.dmg)、または`brew install --cask browseros`。macOS 13以降"
          },
          {
            "項目": "Windows",
            "入手方法": "[BrowserOSインストーラー](https://files.browseros.com/download/BrowserOS_installer.exe)"
          },
          {
            "項目": "Linux",
            "入手方法": "[BrowserOS AppImage](https://files.browseros.com/download/BrowserOS.AppImage)"
          },
          {
            "項目": "スマートフォン",
            "入手方法": "モバイル版は掲載されていません"
          },
          {
            "項目": "価格",
            "入手方法": "無料でダウンロード可能。料金ページは見つかりませんでした"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[browseros.com](https://browseros.com)"
          },
          {
            "項目": "ドキュメント",
            "入手方法": "[docs.browseros.com](https://docs.browseros.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[プライバシーポリシー](https://browseros.com/privacy/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub、AGPL-3.0](https://github.com/browseros-ai/BrowserOS)"
          }
        ],
        "note": "最新版：0.51.0（2026年10月5日）。サイトのダウンロードリンクにはバージョン番号がありません。[GitHubのリリース](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0)には、Linux向けDEBパッケージを含むバージョン番号付きのファイルがあります。PromptQuorumはインストーラーをダウンロードも実行もしていません。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**情報源が最低要件を示しているのはmacOS（13 Ventura以降）のみで、ドキュメントはローカルモデルを利用可能なRAMに応じて分類しています。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "macOS",
            "情報源の記載": "macOS 13（Ventura）以降"
          },
          {
            "項目": "WindowsとLinux",
            "情報源の記載": "最低バージョン、RAM、ディスク容量の記載はありません"
          },
          {
            "項目": "ローカルAI",
            "情報源の記載": "OllamaまたはLM Studioを別途インストール。5 GB未満のモデルは8 GB RAM向け、10〜15 GBのモデルは16 GB以上のRAM、60 GB以上のモデルは64 GB以上のRAMが必要"
          },
          {
            "項目": "コンテキストウィンドウ",
            "情報源の記載": "15,000〜20,000トークン以上。コンテキストを大きくするとVRAMの使用量が増えます"
          }
        ],
        "note": "GPUの機種やVRAM容量の記載はなく、必要なハードウェアは読み込むモデルによって変わります。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "始め方",
        "content": [
          "**手順は提供元のドキュメントに沿っています。PromptQuorumは実行していません。**"
        ],
        "numberedItems": [
          {
            "title": "ブラウザをインストールする",
            "whyItMatters": "お使いのシステム用のインストーラーをダウンロードするか、macOSではHomebrewのcaskをインストールします。"
          },
          {
            "title": "OllamaまたはLM Studioとモデルをインストールする",
            "whyItMatters": "Ollamaの場合は、モデルを取得し、20,000トークンのコンテキストでサーバーを起動します（例：`OLLAMA_CONTEXT_LENGTH=20000 ollama serve`）。LM Studioの場合は、Developerタブでモデルを読み込むと、`http://localhost:1234/v1/`で提供されます。"
          },
          {
            "title": "設定で接続する",
            "whyItMatters": "`chrome://browseros/settings`を開き、Ollamaカードで「Use」を選びます（LM Studioの場合はOpenAI Compatibleカードで上記のベースURLを指定）。モデルIDを入力し、コンテキストウィンドウを20,000トークン以上に設定します。"
          },
          {
            "title": "エージェントモード用にクラウドモデルを用意する",
            "whyItMatters": "ページ上の操作を代行するエージェントモードには、ドキュメントがClaude Opus 4.5などのクラウドモデルを推奨しています。使う場合はプロバイダーキーかサブスクリプションを用意してください。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下の項目はすべて提供元のドキュメントまたはリポジトリに基づくもので、独立した検証は行っていません。**"
        ],
        "items": [
          "**広告ブロック。** 入門ガイドによると、BrowserOSはManifest V3の拡張機能を実行するため、完全版のuBlock Originは動作しなくなりました。Chromeウェブストアから uBlock Origin Liteを入れることが推奨されています。",
          "**内蔵MCPサーバー。** MCPサーバーは127.0.0.1で待ち受け、53個のブラウザ自動化ツールを公開します。ドキュメントには、`chrome://browseros/mcp`のURLをコピーして`claude mcp add --transport http browseros <mcp_url> --scope user`でClaude Codeに追加する方法が載っています。",
          "**自分のモデルを使える。** 掲載されているプロバイダーには、Moonshot AI、Gemini、Anthropic、OpenAI、OpenRouter、Azure OpenAI、AWS Bedrock、OpenAI互換エンドポイントがあり、ChatGPT ProやGitHub Copilotのサブスクリプションも使えます。",
          "**連携アプリ。** ドキュメントには、Gmail、Calendar、Docs、Sheets、Notionなど40以上の外部サービスが載っています。",
          "**定期タスクとCowork。** ドキュメントには、スケジュール実行するエージェントタスクと、Coworkが説明されています。Coworkではエージェントにパソコン内のフォルダーを渡し、ファイルの読み書きやシェルコマンドの実行をさせます。",
          "**Chromeからの取り込み。** 入門ガイドによると、ブックマーク、履歴、パスワード、拡張機能をChromeから取り込めます。",
          "**現在のベース。** 0.51.0でChromium 155になりました。0.50.3ではエージェントの画面が再設計され、音声入力が削除されています。"
        ],
        "note": "MCPのドキュメントは、MCPのURLに到達できる人は、ログイン中のすべてのアカウントを含めてブラウザを完全に操作できると警告しており、サーバーは127.0.0.1でのみ待ち受けるとしています。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プライバシーポリシーによると、閲覧履歴、Cookie、訪問したURLはお使いのコンピューターにローカル保存されます。** ポリシーは任意のクラウド同期を説明していますが、0.51.0のリリースノートは、サインインと同期の画面を削除し、BrowserOSのアカウントは不要だとしています。またポリシーでは、BrowserOSが名前、メールアドレス、利用状況を収集し、Segment、Mixpanel、June、Airtableを利用すると記されています。",
          "**自分のキーを使う場合、BrowserOSはプロンプトや回答の内容を傍受・保存・記録せず、リクエストは選んだプロバイダーに送られるとポリシーは述べています。** OllamaやLM Studioのようなローカルモデルでは、データは端末の外に出ないとしています。ポリシーには既定のAIプロバイダーの説明が残っていますが、0.51.0のノートでは廃止されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは提供元の主張で、監査結果ではありません。PromptQuorumはネットワークトラフィックを検査していません。ポリシーは2026年3月13日付で現行版より古く、対象はBrowserOSのみで、BrowserOS neoは含みません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**ローカルモデルを試したい人。** OllamaやLM Studioを設定に組み込んだChromiumブラウザが欲しい方。",
          "**拡張機能を使う人。** Chromeの設定を取り込み、Manifest V3の拡張機能を使えるChromiumブラウザが欲しい方。",
          "**Claude Codeを使う人。** ローカルのMCPサーバー経由でエージェントに操作させるブラウザが欲しく、それに伴うアクセス権を受け入れられる方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**性能と安定性。** 速度、メモリ使用量、クラッシュ、ローカルモデルでの回答品質は検証していません。",
          "**エージェントモード。** クラウドモデルかどうかを問わず、タスクをどれだけ確実にこなせるかは検証していません。",
          "**ドキュメントの新しさ。** 変更履歴、プライバシーポリシー、ドキュメントの一部は0.51.0より前のもので、削除された機能にも触れています。元のブラウザがneoと並行していつまで保守されるかについての記述は見つかりませんでした。",
          "**署名とチェックサム。** インストーラーの署名やチェックサムは確認していません。",
          "**ローカルエージェントの表現。** ドキュメントはBrowserOSが「AIエージェントをお使いのマシン上でローカルに実行する」と述べる一方、エージェントモードにはクラウドモデルを推奨しています。端末上で何が動くかは、選ぶプロバイダー次第です。",
          "**実際の広告ブロック。** BrowserOSでuBlock Origin Liteがどれだけ広告を防ぐかは検証していません。"
        ]
      },
      "vsNeo": {
        "id": "browseros-vs-neo",
        "title": "BrowserOSとBrowserOS neoの違い",
        "columns": [
          "項目",
          "BrowserOS",
          "BrowserOS neo"
        ],
        "rows": [
          {
            "項目": "対象",
            "BrowserOS": "エージェント内蔵で人が使う",
            "BrowserOS neo": "Claude CodeやCodexなどのAIエージェント"
          },
          {
            "項目": "最新版",
            "BrowserOS": "0.51.0（2026年10月5日）",
            "BrowserOS neo": "0.52.1.1（2026年11月1日）"
          },
          {
            "項目": "必要なmacOS",
            "BrowserOS": "13以降",
            "BrowserOS neo": "12以降"
          },
          {
            "項目": "AI",
            "BrowserOS": "自分のプロバイダー・契約・ローカルモデル",
            "BrowserOS neo": "MCPで接続するエージェント"
          },
          {
            "項目": "ライセンス",
            "BrowserOS": "AGPL-3.0",
            "BrowserOS neo": "AGPL-3.0"
          }
        ],
        "note": "出典：提供元のダウンロードページとGitHub。PromptQuorumはどちらも試していません。neoはドキュメントに独自のプライバシーページがあります。"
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
            "アプリ": "[LastBrowser](/ja/power-local-llm/lastbrowser-review)",
            "対応プラットフォーム": "Windows、Linuxはプレビュー",
            "価格／ライセンス": "個人利用は無料／GPL-3.0",
            "主な違い": "ElectronベースのブラウザでOllamaを使えるSidekickサイドバーを搭載。macOS版なし"
          },
          {
            "アプリ": "[Page Assist](/ja/local-llms/page-assist-review)",
            "対応プラットフォーム": "ChromeとFirefoxの拡張機能",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "今お使いのブラウザに追加するサイドバー拡張機能。Ollamaに対応"
          }
        ],
        "note": "選ぶ前に、各アプリの最新の価格、ライセンス、対応プラットフォームを公式ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "BrowserOS neoは同じ製品ですか？",
            "a": "いいえ。BrowserOS neoはAIコーディングエージェント向けの別のブラウザです。AIプロバイダーのキーは自分で用意し、独自のプライバシーポリシーがあります。このレビューは元のBrowserOSのみを対象としています。"
          },
          {
            "q": "ドキュメントにはどのローカルモデルが載っていますか？",
            "a": "入門用のQwen3 4Bのほかに、表にはMinistral 3 3B（2.99 GB）、DeepSeek-R1の蒸留モデル2種（4.68 GBと4.92 GB）、gpt-oss-20b（12.11 GB）、Magistral Small（13.28 GB）、Devstral Small 2（14.12 GB）、gpt-oss-120b（63.39 GB）が載っています。"
          },
          {
            "q": "BrowserOSの最新版はどれですか？",
            "a": "2026年10月5日にGitHubで公開された0.51.0です。変更履歴ページは0.46.0で止まっているため、[GitHubのリリース](https://github.com/browseros-ai/BrowserOS/releases)で、neoや拡張機能のビルドではなく「BrowserOS」とバージョン番号の付いた項目を確認してください。"
          },
          {
            "q": "BrowserOSにはAIモデルが内蔵されていますか。アカウントは必要ですか？",
            "a": "0.51.0以降はどちらも不要・非搭載です。リリースノートによると内蔵モデルは廃止され、BrowserOSのアカウントは不要です。チャットの前に、AI設定でLLMプロバイダーかコーディングエージェントを接続します。"
          },
          {
            "q": "BrowserOSでuBlock Originは使えますか？",
            "a": "入門ガイドによると、BrowserOSはManifest V3の拡張機能を実行するため、完全版のuBlock Originは動作しません。代わりにuBlock Origin Liteが推奨されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "BrowserOSは、Mac・Windows・Linux向けの無料のAGPL-3.0 Chromiumブラウザで、チャットモードでOllamaやLM Studioのローカルモデルを接続でき、ローカルのMCPサーバーも備えています。一方で、内蔵モデルは廃止され、ドキュメントはローカルモデルがエージェントモードにはまだ不十分としており、ドキュメントの一部とプライバシーポリシーは0.51.0に追いついていません。ポリシーには複数の分析サービスが挙げられ、速度、安定性、回答品質は未検証です。すでにOllamaやLM Studioを使っていて、AIブラウザを試したい人に向いています。ドキュメントは裏付けではなく主張として読んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[BrowserOS公式サイト](https://browseros.com) — 製品概要。現在はBrowserOS neoが中心です。",
          "[BrowserOSダウンロードページ](https://browseros.com/download) — neoと元のBrowserOSのダウンロード。",
          "[BrowserOS 0.51.0リリース](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) — 公開日、変更点、インストーラー。",
          "[BrowserOSドキュメント：クイックスタート](https://docs.browseros.com/browseros/index.md) — モード、Homebrewでの導入、macOS要件。",
          "[BrowserOSドキュメント：入門](https://docs.browseros.com/browseros/onboarding.md) — Chromeからの取り込みとuBlock Origin Lite。",
          "[BrowserOSドキュメント：ローカルモデル](https://docs.browseros.com/browseros/features/local-models.md) — OllamaとLM Studioの設定、RAMの目安、モデル一覧。",
          "[BrowserOSドキュメント：自分のLLM](https://docs.browseros.com/browseros/features/bring-your-own-llm.md) — 対応プロバイダー。",
          "[BrowserOSドキュメント：MCPクライアント](https://docs.browseros.com/browseros/features/use-with-claude-code.md) — 内蔵MCPサーバー。",
          "[BrowserOSドキュメント：定期タスク](https://docs.browseros.com/browseros/features/scheduled-tasks.md) — 繰り返し実行するタスク。",
          "[BrowserOSドキュメント：Cowork](https://docs.browseros.com/browseros/features/cowork.md) — ローカルフォルダーへのアクセス。",
          "[BrowserOS変更履歴](https://docs.browseros.com/browseros/changelog.md) — 0.46.0までの履歴。",
          "[BrowserOSプライバシーポリシー](https://browseros.com/privacy/) — データの流れと分析サービス（2026年3月13日付）。",
          "[GitHubのBrowserOS](https://github.com/browseros-ai/BrowserOS) — リポジトリ、ライセンス、リリース。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LastBrowserレビュー](/ja/power-local-llm/lastbrowser-review) — Ollamaを使えるSidekickサイドバー付きのWindows向けAIブラウザ。",
          "[Page Assistレビュー](/ja/local-llms/page-assist-review) — Ollamaに対応したブラウザ拡張機能のサイドバー。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。",
          "[Nanobrowserレビュー](/ja/power-local-llm/nanobrowser-review) — ご自身のブラウザー内でエージェントがクリックや入力を行う、ChromeとEdge向けの無料オープンソース拡張機能。クラウドモデルまたはローカルのOllama・LM Studioモデルを使えます。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-14",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-06-13",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/browseros-review-hero-pt.webp",
    "title": "Análise do BrowserOS: navegador de IA de código aberto com Ollama e LM Studio locais",
    "seoTitle": "Análise do BrowserOS: navegador de IA com modelos locais",
    "intro": "O BrowserOS é um navegador web gratuito e de código aberto, baseado no Chromium, para macOS, Windows e Linux, com um assistente de IA integrado. O Modo Chat pode usar um modelo local por meio do Ollama ou do LM Studio na sua própria máquina, ou um provedor na nuvem que você configura, enquanto para o Modo Agente, que age por você nas páginas web, são recomendados modelos na nuvem. Esta análise mostra o que você baixa, para onde vão seus dados, qual é a licença e o que as fontes deixam sem confirmação.",
    "metaDescription": "Análise do BrowserOS: navegador de IA gratuito e de código aberto para Mac, Windows e Linux com modelos locais do Ollama ou LM Studio. Privacidade.",
    "twitterDescription": "Análise do BrowserOS: navegador de IA gratuito e de código aberto com Ollama e LM Studio locais. Política de privacidade, licença AGPL-3.0 e o que as fontes deixam sem confirmação.",
    "audience": "Usuários de Mac, Windows e Linux que querem saber se o BrowserOS funciona com um modelo local do Ollama ou do LM Studio, quanto custa e quais afirmações as fontes deixam em aberto.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do BrowserOS",
    "targetKeywords": [
      "análise browseros",
      "browseros ollama",
      "browseros lm studio",
      "navegador ia local",
      "navegador ia código aberto",
      "browseros privacidade",
      "navegador ia llm local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O BrowserOS é um navegador gratuito, de código aberto (AGPL-3.0) e baseado no Chromium para macOS, Windows e Linux, com um assistente de IA integrado. A versão mais recente, a 0.51.0, de 5 de outubro de 2026, retirou o modelo de IA integrado; agora você conecta seu próprio provedor — inclusive um modelo local por Ollama ou LM Studio.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O BrowserOS funciona com um modelo local?",
        "answer": "Sim, no Modo Chat: a documentação descreve como conectar o Ollama ou o LM Studio. Segundo a documentação, os modelos locais ainda não são potentes o bastante para o Modo Agente.",
        "bullets": [
          "Ollama ou LM Studio é uma instalação separada; o navegador não inclui nenhum modelo.",
          "A documentação pede uma janela de contexto de pelo menos 15.000–20.000 tokens; o padrão do Ollama, 4.096, é baixo demais.",
          "O modelo inicial da documentação é o Qwen3 4B, um download de 2.28 GB."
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
        "label": "O que é o BrowserOS?",
        "anchor": "what-is-browseros"
      },
      {
        "label": "Onde baixar",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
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
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "BrowserOS ou BrowserOS neo",
        "anchor": "browseros-vs-neo"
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
            "text": "O BrowserOS é um navegador Chromium gratuito e de código aberto para Mac, Windows e Linux, com um assistente de IA integrado que pode usar modelos locais do Ollama ou do LM Studio."
          },
          {
            "type": "plain-terms",
            "text": "Você navega em um navegador de desktop comum e pergunta a um assistente de IA sobre a página que está lendo, usando um modelo que roda no seu próprio computador ou um serviço de IA na nuvem que você mesmo configura."
          }
        ],
        "items": [
          "Versão mais recente: 0.51.0, de 5 de outubro de 2026, no GitHub; a página de registro de alterações da documentação ainda termina na 0.46.0, de 17 de junho de 2026.",
          "Custo: gratuito e de código aberto sob AGPL-3.0; nenhuma página de preços foi encontrada. Provedores na nuvem que você conectar podem cobrar.",
          "Plataformas: macOS 13 ou posterior, Windows e Linux; downloads no site do fabricante ou no GitHub, e um cask do Homebrew no macOS.",
          "IA: sem modelo integrado desde a 0.51.0; conecte chaves de provedor, uma assinatura do ChatGPT Pro ou do GitHub Copilot, um agente de programação ou modelos locais do Ollama ou LM Studio.",
          "Privacidade: segundo a política, com um modelo local nenhum dado sai do dispositivo; um provedor na nuvem conectado recebe seus prompts."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no browseros.com, na documentação, na política de privacidade e nas versões publicadas no GitHub. A PromptQuorum não instalou, executou nem mediu o navegador; por isso velocidade, estabilidade e qualidade das respostas não são avaliadas. O BrowserOS neo é um produto separado do mesmo fabricante."
          }
        ]
      },
      "overview": {
        "id": "what-is-browseros",
        "title": "O que é o BrowserOS?",
        "content": [
          "**O BrowserOS é um navegador web nativo de IA, um fork do Chromium, com um assistente que responde perguntas sobre as páginas e, no Modo Agente, age sobre elas.** A documentação lista três modos: Modo Chat, Modo Agente e Modo Graph, marcado como em breve. Ela também lista conexões integradas com serviços como Gmail, Calendar, Docs, Sheets e Notion.",
          "O mesmo site e o mesmo repositório no GitHub também hospedam o BrowserOS neo, um navegador separado feito para agentes de programação com IA, como Claude Code e Codex. O site agora destaca o neo, mas a página de download ainda oferece o BrowserOS original como o navegador para pessoas. O repositório do fabricante cita a Felafax, Inc. na linha de copyright."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde baixar",
        "content": [
          "**O BrowserOS é um download gratuito para macOS, Windows e Linux na página de downloads do fabricante; no macOS também dá para instalar com o Homebrew.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": "[BrowserOS.dmg](https://files.browseros.com/download/BrowserOS.dmg), ou `brew install --cask browseros`; macOS 13 ou posterior"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Instalador do BrowserOS](https://files.browseros.com/download/BrowserOS_installer.exe)"
          },
          {
            "Opção": "Linux",
            "Como obter": "[AppImage do BrowserOS](https://files.browseros.com/download/BrowserOS.AppImage)"
          },
          {
            "Opção": "Celular",
            "Como obter": "Nenhuma versão para celular é listada"
          },
          {
            "Opção": "Preço",
            "Como obter": "Download gratuito; nenhuma página de preços foi encontrada"
          },
          {
            "Opção": "Site",
            "Como obter": "[browseros.com](https://browseros.com)"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[docs.browseros.com](https://docs.browseros.com)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Política de privacidade](https://browseros.com/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub, AGPL-3.0](https://github.com/browseros-ai/BrowserOS)"
          }
        ],
        "note": "Versão mais recente: 0.51.0 (5 de outubro de 2026). Os links de download do site não trazem número de versão; a [versão no GitHub](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) lista arquivos numerados, incluindo um pacote DEB para Linux. A PromptQuorum não baixou nem executou nenhum instalador."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**As fontes indicam um mínimo apenas para o macOS (13 Ventura ou posterior); a documentação classifica os modelos locais pela RAM disponível.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "macOS",
            "O que dizem as fontes": "macOS 13 (Ventura) ou posterior"
          },
          {
            "Item": "Windows e Linux",
            "O que dizem as fontes": "Nenhuma versão mínima nem valor de RAM ou disco é informado"
          },
          {
            "Item": "IA local",
            "O que dizem as fontes": "Ollama ou LM Studio instalado separadamente; modelos abaixo de 5 GB servem para 8 GB de RAM, os de 10–15 GB precisam de 16+ GB de RAM e os de 60+ GB precisam de 64+ GB de RAM"
          },
          {
            "Item": "Janela de contexto",
            "O que dizem as fontes": "Pelo menos 15.000–20.000 tokens; um contexto maior usa mais VRAM"
          }
        ],
        "note": "Nenhum modelo de GPU nem quantidade de VRAM é informado; a necessidade de hardware depende do modelo que você carrega."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Como começar",
        "content": [
          "**Os passos seguem a documentação do fabricante; a PromptQuorum não os executou.**"
        ],
        "numberedItems": [
          {
            "title": "Instale o navegador",
            "whyItMatters": "Baixe o instalador para o seu sistema ou instale o cask do Homebrew no macOS."
          },
          {
            "title": "Instale o Ollama ou o LM Studio e um modelo",
            "whyItMatters": "No Ollama, baixe um modelo e inicie o servidor com contexto de 20.000 tokens, por exemplo `OLLAMA_CONTEXT_LENGTH=20000 ollama serve`; no LM Studio, carregue um modelo na aba Developer, que o serve em `http://localhost:1234/v1/`."
          },
          {
            "title": "Conecte nas configurações",
            "whyItMatters": "Abra `chrome://browseros/settings`, escolha Use no cartão do Ollama (ou no cartão OpenAI Compatible com essa URL base, no caso do LM Studio), informe o ID do modelo e defina a janela de contexto para pelo menos 20.000 tokens."
          },
          {
            "title": "Planeje um modelo na nuvem para o Modo Agente",
            "whyItMatters": "Para o Modo Agente, que age nas páginas por você, a documentação recomenda um modelo na nuvem como o Claude Opus 4.5; tenha uma chave de provedor ou assinatura se quiser usá-lo."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Tudo o que segue vem da documentação ou do repositório do fabricante; nada foi testado de forma independente.**"
        ],
        "items": [
          "**Bloqueio de anúncios.** O guia inicial diz que o BrowserOS executa extensões Manifest V3, então o uBlock Origin completo não funciona mais; a recomendação é instalar o uBlock Origin Lite pela Chrome Web Store.",
          "**Servidor MCP integrado.** Um servidor MCP escuta em 127.0.0.1 e expõe 53 ferramentas de automação do navegador; a documentação mostra como adicioná-lo ao Claude Code com `claude mcp add --transport http browseros <mcp_url> --scope user`, copiando a URL de `chrome://browseros/mcp`.",
          "**Traga seu próprio modelo.** Entre os provedores listados estão Moonshot AI, Gemini, Anthropic, OpenAI, OpenRouter, Azure OpenAI, AWS Bedrock e qualquer endpoint compatível com a OpenAI, além de assinaturas do ChatGPT Pro e do GitHub Copilot.",
          "**Apps conectados.** A documentação lista mais de 40 serviços externos, como Gmail, Calendar, Docs, Sheets e Notion.",
          "**Tarefas agendadas e Cowork.** A documentação descreve tarefas do agente executadas em horários definidos e o Cowork, que dá ao agente uma pasta do seu computador para ler e editar arquivos e rodar comandos.",
          "**Importação do Chrome.** O guia inicial diz que é possível importar favoritos, histórico, senhas e extensões do Chrome.",
          "**Base atual.** A versão 0.51.0 passou para o Chromium 155; a 0.50.3 redesenhou a interface do agente e removeu a entrada por voz."
        ],
        "note": "A documentação do MCP alerta que qualquer pessoa que alcance a URL do MCP tem controle total do seu navegador, inclusive de todas as contas em que você está conectado, e diz que o servidor escuta apenas em 127.0.0.1."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a política de privacidade, histórico, cookies e URLs visitadas ficam armazenados localmente no seu computador.** Ela descreve uma sincronização opcional na nuvem, mas as notas da 0.51.0 dizem que as telas de login e sincronização foram removidas e que não é preciso conta do BrowserOS. A política também diz que o BrowserOS coleta nome, e-mail e uso do produto, e cita Segment, Mixpanel, June e Airtable.",
          "**Com suas próprias chaves, a política diz que o BrowserOS não intercepta, armazena nem registra o conteúdo de prompts ou respostas, e que as solicitações vão para o provedor escolhido.** Com um modelo local como Ollama ou LM Studio, afirma que nenhum dado sai do dispositivo. A política ainda descreve um provedor de IA padrão que as notas da 0.51.0 dizem ter sido retirado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante, não resultados de auditoria, e a PromptQuorum não inspecionou o tráfego de rede. A política é de 13 de março de 2026, anterior à versão atual, e cobre só o navegador BrowserOS, não o BrowserOS neo."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Entusiastas de modelos locais** que querem um navegador Chromium com Ollama ou LM Studio integrados às configurações.",
          "**Usuários de extensões** que querem um navegador Chromium que importe a configuração do Chrome e rode extensões Manifest V3.",
          "**Usuários do Claude Code** que querem um navegador que o agente possa controlar por um servidor MCP local e que aceitam o acesso que isso implica."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Desempenho e estabilidade.** Velocidade, uso de memória, travamentos e qualidade das respostas com modelos locais não foram testados.",
          "**Modo Agente.** Não foi testada a confiabilidade com que ele conclui tarefas, com um modelo na nuvem ou com qualquer outro.",
          "**Atualidade da documentação.** O registro de alterações, a política de privacidade e parte da documentação são anteriores à 0.51.0 e ainda citam recursos removidos. Não encontramos nenhuma informação sobre por quanto tempo o navegador original será mantido ao lado do neo.",
          "**Assinaturas e somas de verificação.** Não conferimos as assinaturas nem as somas de verificação dos instaladores.",
          "**Redação sobre agentes locais.** A documentação diz que o BrowserOS «executa agentes de IA localmente na sua máquina», mas recomenda modelos na nuvem para o Modo Agente; o que roda no seu dispositivo depende, portanto, do provedor que você escolher.",
          "**Bloqueio de anúncios na prática.** Não testamos quão bem o uBlock Origin Lite bloqueia anúncios no BrowserOS."
        ]
      },
      "vsNeo": {
        "id": "browseros-vs-neo",
        "title": "BrowserOS ou BrowserOS neo",
        "columns": [
          "Ponto",
          "BrowserOS",
          "BrowserOS neo"
        ],
        "rows": [
          {
            "Ponto": "Feito para",
            "BrowserOS": "Você, com um agente integrado",
            "BrowserOS neo": "Agentes de IA como Claude Code e Codex"
          },
          {
            "Ponto": "Versão mais recente",
            "BrowserOS": "0.51.0 (5 de outubro de 2026)",
            "BrowserOS neo": "0.52.1.1 (1º de novembro de 2026)"
          },
          {
            "Ponto": "macOS mínimo",
            "BrowserOS": "13 ou posterior",
            "BrowserOS neo": "12 ou posterior"
          },
          {
            "Ponto": "IA",
            "BrowserOS": "Seu provedor, assinatura ou modelo local",
            "BrowserOS neo": "O agente conectado via MCP"
          },
          {
            "Ponto": "Licença",
            "BrowserOS": "AGPL-3.0",
            "BrowserOS neo": "AGPL-3.0"
          }
        ],
        "note": "Fontes: página de download do fabricante e GitHub. A PromptQuorum não testou nenhum dos dois. O neo tem sua própria página de privacidade na documentação."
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
            "App": "[LastBrowser](/pt/power-local-llm/lastbrowser-review)",
            "Plataformas": "Windows, prévia para Linux",
            "Preço / licença": "Grátis para uso pessoal / GPL-3.0",
            "Diferença principal": "Navegador baseado em Electron com barra lateral Sidekick que pode usar o Ollama; sem versão para macOS"
          },
          {
            "App": "[Page Assist](/pt/local-llms/page-assist-review)",
            "Plataformas": "Extensão para Chrome e Firefox",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Extensão de barra lateral para o navegador que você já usa; funciona com o Ollama"
          }
        ],
        "note": "Confirme o preço, a licença e as plataformas atuais de cada app na própria página antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O BrowserOS neo é o mesmo produto?",
            "a": "Não. O BrowserOS neo é um navegador separado para agentes de programação com IA; você traz suas próprias chaves de provedor de IA, e ele tem política de privacidade própria. Esta análise trata apenas do BrowserOS original."
          },
          {
            "q": "Quais modelos locais a documentação lista?",
            "a": "Além do modelo inicial Qwen3 4B, a tabela lista Ministral 3 3B (2.99 GB), duas destilações do DeepSeek-R1 (4.68 e 4.92 GB), gpt-oss-20b (12.11 GB), Magistral Small (13.28 GB), Devstral Small 2 (14.12 GB) e gpt-oss-120b (63.39 GB)."
          },
          {
            "q": "Qual é a versão mais recente do BrowserOS?",
            "a": "A 0.51.0, publicada no GitHub em 5 de outubro de 2026. A página de registro de alterações ainda termina na 0.46.0; veja as [versões no GitHub](https://github.com/browseros-ai/BrowserOS/releases) e escolha as entradas chamadas BrowserOS com número de versão, não os builds do neo ou da extensão."
          },
          {
            "q": "O BrowserOS tem um modelo de IA integrado ou exige conta?",
            "a": "Desde a 0.51.0, não. As notas da versão dizem que o modelo integrado foi retirado e que não é preciso conta do BrowserOS. Antes de conversar, você conecta um provedor de LLM ou um agente de programação nas configurações de IA."
          },
          {
            "q": "O uBlock Origin funciona no BrowserOS?",
            "a": "O guia inicial diz que o uBlock Origin completo não funciona mais porque o BrowserOS executa extensões Manifest V3. Ele recomenda o uBlock Origin Lite."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O BrowserOS é um navegador Chromium gratuito sob AGPL-3.0 para Mac, Windows e Linux que conecta modelos locais do Ollama ou LM Studio no Modo Chat e expõe um servidor MCP local. Por outro lado, o modelo integrado acabou, a documentação diz que modelos locais ainda não bastam para o Modo Agente, parte da documentação e a política de privacidade estão atrás da 0.51.0, a política cita vários serviços de análise, e velocidade, estabilidade e qualidade das respostas não foram testadas. Serve para quem já usa Ollama ou LM Studio e quer experimentar um navegador com IA; trate a documentação como declaração, não como prova."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do BrowserOS](https://browseros.com) — visão geral do produto, agora liderada pelo BrowserOS neo.",
          "[Página de downloads do BrowserOS](https://browseros.com/download) — downloads do neo e do BrowserOS original.",
          "[Versão 0.51.0 do BrowserOS](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) — data, mudanças e instaladores.",
          "[Documentação do BrowserOS, início rápido](https://docs.browseros.com/browseros/index.md) — modos, instalação pelo Homebrew, requisito do macOS.",
          "[Documentação do BrowserOS, primeiros passos](https://docs.browseros.com/browseros/onboarding.md) — importação do Chrome e uBlock Origin Lite.",
          "[Documentação do BrowserOS, modelos locais](https://docs.browseros.com/browseros/features/local-models.md) — configuração do Ollama e LM Studio, faixas de RAM, lista de modelos.",
          "[Documentação do BrowserOS, seu próprio LLM](https://docs.browseros.com/browseros/features/bring-your-own-llm.md) — provedores compatíveis.",
          "[Documentação do BrowserOS, clientes MCP](https://docs.browseros.com/browseros/features/use-with-claude-code.md) — servidor MCP integrado.",
          "[Documentação do BrowserOS, tarefas agendadas](https://docs.browseros.com/browseros/features/scheduled-tasks.md) — tarefas recorrentes do agente.",
          "[Documentação do BrowserOS, Cowork](https://docs.browseros.com/browseros/features/cowork.md) — acesso a pastas locais.",
          "[Registro de alterações do BrowserOS](https://docs.browseros.com/browseros/changelog.md) — histórico até a versão 0.46.0.",
          "[Política de privacidade do BrowserOS](https://browseros.com/privacy/) — fluxo de dados e análise, datada de 13 de março de 2026.",
          "[BrowserOS no GitHub](https://github.com/browseros-ai/BrowserOS) — repositório, licença e versões."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do LastBrowser](/pt/power-local-llm/lastbrowser-review) — um navegador de IA para Windows com barra lateral Sidekick que pode usar o Ollama.",
          "[Análise do Page Assist](/pt/local-llms/page-assist-review) — uma barra lateral em forma de extensão de navegador que funciona com o Ollama.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.",
          "[Resenha do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — uma extensão gratuita e de código aberto para Chrome e Edge cujo agente clica e digita no seu próprio navegador, com um modelo na nuvem ou um modelo local do Ollama ou do LM Studio."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-14",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-06-13",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/browseros-review-hero-ar.webp",
    "title": "مراجعة BrowserOS: متصفح ذكاء اصطناعي مفتوح المصدر يدعم Ollama وLM Studio محليًا",
    "seoTitle": "مراجعة BrowserOS: متصفح ذكاء اصطناعي بنماذج محلية",
    "intro": "BrowserOS متصفح ويب مجاني ومفتوح المصدر مبني على Chromium لأنظمة macOS وWindows وLinux، ويتضمن مساعد ذكاء اصطناعي مدمجًا. يمكن لوضع الدردشة فيه استخدام نموذج محلي عبر Ollama أو LM Studio على جهازك، أو مزوّد سحابي تضبطه بنفسك، بينما يُوصى باستخدام نماذج سحابية مع وضع الوكيل الذي ينفّذ المهام على صفحات الويب نيابةً عنك. تتناول هذه المراجعة ما تنزّله، وإلى أين تذهب بياناتك، والترخيص، وما تتركه المصادر دون تأكيد.",
    "metaDescription": "مراجعة BrowserOS: متصفح ذكاء اصطناعي مجاني ومفتوح المصدر لأنظمة Mac وWindows وLinux يعمل مع نماذج Ollama وLM Studio المحلية. الخصوصية والترخيص والمخاطر.",
    "twitterDescription": "مراجعة BrowserOS: متصفح ذكاء اصطناعي مجاني ومفتوح المصدر يدعم Ollama وLM Studio محليًا. سياسة الخصوصية وترخيص AGPL-3.0 وما تتركه المصادر دون تأكيد.",
    "audience": "مستخدمو Mac وWindows وLinux الراغبون في معرفة ما إذا كان BrowserOS يعمل مع نموذج محلي من Ollama أو LM Studio، وكم يكلّف، وما الادعاءات التي تتركها المصادر مفتوحة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة BrowserOS",
    "targetKeywords": [
      "مراجعة browseros",
      "browseros ollama",
      "browseros lm studio",
      "متصفح ذكاء اصطناعي محلي",
      "متصفح ذكاء اصطناعي مفتوح المصدر",
      "خصوصية browseros",
      "متصفح ذكاء اصطناعي llm محلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**BrowserOS متصفح مجاني ومفتوح المصدر (AGPL-3.0) مبني على Chromium لأنظمة macOS وWindows وLinux، مع مساعد ذكاء اصطناعي مدمج. أحدث إصدار منه، 0.51.0 بتاريخ 5 أكتوبر 2026، أوقف النموذج المدمج، لذا تربط مزوّدك الخاص — بما في ذلك نموذج محلي عبر Ollama أو LM Studio.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل BrowserOS مع نموذج محلي؟",
        "answer": "نعم في وضع الدردشة: تشرح الوثائق كيفية ربط Ollama أو LM Studio. وتقول الوثائق إن النماذج المحلية ليست قوية بما يكفي بعد لوضع الوكيل.",
        "bullets": [
          "يُثبَّت Ollama أو LM Studio بشكل منفصل؛ فالمتصفح لا يضمّ أي نموذج.",
          "تطلب الوثائق نافذة سياق لا تقل عن 15,000–20,000 رمز (token)؛ والقيمة الافتراضية في Ollama وهي 4,096 منخفضة جدًا.",
          "النموذج المبدئي في الوثائق هو Qwen3 4B، وحجم تنزيله 2.28 GB."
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
        "label": "ما هو BrowserOS؟",
        "anchor": "what-is-browseros"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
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
        "label": "الفرق بين BrowserOS وBrowserOS neo",
        "anchor": "browseros-vs-neo"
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
            "text": "BrowserOS متصفح Chromium مجاني ومفتوح المصدر لأنظمة Mac وWindows وLinux، يتضمن مساعد ذكاء اصطناعي مدمجًا يمكنه استخدام نماذج Ollama أو LM Studio المحلية."
          },
          {
            "type": "plain-terms",
            "text": "تتصفح في متصفح سطح مكتب عادي وتسأل مساعد ذكاء اصطناعي عن الصفحة التي تقرأها، باستخدام نموذج يعمل على حاسوبك أو خدمة ذكاء اصطناعي سحابية تضبطها بنفسك."
          }
        ],
        "items": [
          "أحدث إصدار: 0.51.0 بتاريخ 5 أكتوبر 2026 على GitHub؛ وصفحة سجل التغييرات في الوثائق ما زالت تنتهي عند 0.46.0 بتاريخ 17 يونيو 2026.",
          "التكلفة: مجاني ومفتوح المصدر برخصة AGPL-3.0؛ لم نجد صفحة أسعار. وقد يفرض مزوّدو السحابة الذين تربطهم رسومًا.",
          "المنصات: macOS 13 أو أحدث وWindows وLinux؛ التنزيل من موقع الشركة أو GitHub، ولنظام macOS أيضًا حزمة Homebrew cask.",
          "الذكاء الاصطناعي: لا نموذج مدمجًا منذ 0.51.0؛ تربط مفاتيح مزوّد أو اشتراك ChatGPT Pro أو GitHub Copilot أو وكيل برمجة أو نماذج Ollama أو LM Studio المحلية.",
          "الخصوصية: تقول السياسة إن النموذج المحلي لا يرسل بيانات خارج الجهاز؛ أما مزوّد السحابة الذي تربطه فيستلم مطالباتك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى browseros.com ووثائقه وسياسة خصوصيته وإصداراته على GitHub. لم تثبّت PromptQuorum المتصفح ولم تشغّله ولم تقِسه، لذا لا نقيّم السرعة أو الاستقرار أو جودة الإجابات. وBrowserOS neo منتج منفصل من الشركة نفسها."
          }
        ]
      },
      "overview": {
        "id": "what-is-browseros",
        "title": "ما هو BrowserOS؟",
        "content": [
          "**BrowserOS متصفح ويب أصيل للذكاء الاصطناعي، وهو تفرّع (fork) من Chromium، مع مساعد يجيب عن الأسئلة حول الصفحات وينفّذ المهام عليها في وضع الوكيل.** تسرد الوثائق ثلاثة أوضاع: وضع الدردشة ووضع الوكيل ووضع Graph المُشار إليه بأنه قادم قريبًا. كما تسرد اتصالات مدمجة بخدمات مثل Gmail وCalendar وDocs وSheets وNotion.",
          "يستضيف الموقع ومستودع GitHub نفساهما أيضًا BrowserOS neo، وهو متصفح منفصل مصمم لوكلاء البرمجة بالذكاء الاصطناعي مثل Claude Code وCodex. يقدّم الموقع الآن neo أولًا، لكن صفحة التنزيل ما زالت تتيح BrowserOS الأصلي بوصفه المتصفح المخصص للأشخاص. ويذكر مستودع الشركة اسم Felafax, Inc. في سطر حقوق النشر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**BrowserOS تنزيل مجاني لأنظمة macOS وWindows وLinux من صفحة التنزيل لدى الشركة المطوّرة؛ ويمكن تثبيته على macOS أيضًا عبر Homebrew.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[BrowserOS.dmg](https://files.browseros.com/download/BrowserOS.dmg)، أو `brew install --cask browseros`؛ macOS 13 أو أحدث"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[مثبّت BrowserOS](https://files.browseros.com/download/BrowserOS_installer.exe)"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[AppImage الخاص بـ BrowserOS](https://files.browseros.com/download/BrowserOS.AppImage)"
          },
          {
            "الخيار": "الهاتف",
            "طريقة الحصول": "لا توجد نسخة للهاتف في القائمة"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "تنزيل مجاني؛ ولم نعثر على صفحة أسعار"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[browseros.com](https://browseros.com)"
          },
          {
            "الخيار": "الوثائق",
            "طريقة الحصول": "[docs.browseros.com](https://docs.browseros.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[سياسة الخصوصية](https://browseros.com/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub، AGPL-3.0](https://github.com/browseros-ai/BrowserOS)"
          }
        ],
        "note": "أحدث إصدار: 0.51.0 (5 أكتوبر 2026). روابط التنزيل في الموقع لا تحمل رقم إصدار؛ أما [إصدار GitHub](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) فيسرد ملفات مرقّمة، منها حزمة DEB لنظام Linux. لم تنزّل PromptQuorum أي مثبّت ولم تشغّله."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تحدد المصادر حدًا أدنى لنظام macOS فقط (13 Ventura أو أحدث)؛ وتصنّف الوثائق النماذج المحلية بحسب الذاكرة العشوائية المتاحة.**"
        ],
        "columns": [
          "العنصر",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "العنصر": "macOS",
            "ما تقوله المصادر": "macOS 13 (Ventura) أو أحدث"
          },
          {
            "العنصر": "Windows وLinux",
            "ما تقوله المصادر": "لا يُذكر حد أدنى للإصدار ولا أرقام للذاكرة العشوائية أو القرص"
          },
          {
            "العنصر": "الذكاء الاصطناعي المحلي",
            "ما تقوله المصادر": "تثبيت Ollama أو LM Studio بشكل منفصل؛ النماذج دون 5 GB تناسب 8 GB من RAM، وتحتاج نماذج 10–15 GB إلى 16+ GB من RAM، وتحتاج نماذج 60+ GB إلى 64+ GB من RAM"
          },
          {
            "العنصر": "نافذة السياق",
            "ما تقوله المصادر": "لا تقل عن 15,000–20,000 رمز؛ والسياق الأكبر يستهلك مزيدًا من VRAM"
          }
        ],
        "note": "لا يُذكر طراز وحدة معالجة رسومية ولا مقدار VRAM؛ وتعتمد احتياجات العتاد على النموذج الذي تحمّله."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "كيف تبدأ",
        "content": [
          "**تتبع الخطوات وثائق الشركة المطوّرة؛ ولم تنفّذها PromptQuorum.**"
        ],
        "numberedItems": [
          {
            "title": "ثبّت المتصفح",
            "whyItMatters": "نزّل المثبّت الخاص بنظامك، أو ثبّت cask الخاص بـ Homebrew على macOS."
          },
          {
            "title": "ثبّت Ollama أو LM Studio ونموذجًا",
            "whyItMatters": "في Ollama، نزّل نموذجًا وشغّل الخادم بسياق قدره 20,000 رمز، مثل `OLLAMA_CONTEXT_LENGTH=20000 ollama serve`؛ وفي LM Studio، حمّل نموذجًا في تبويب Developer فيُقدَّم على `http://localhost:1234/v1/`."
          },
          {
            "title": "اربطه من الإعدادات",
            "whyItMatters": "افتح `chrome://browseros/settings`، واختر Use في بطاقة Ollama (أو في بطاقة OpenAI Compatible مع عنوان URL الأساسي هذا في حالة LM Studio)، وأدخل معرّف النموذج، واضبط نافذة السياق على 20,000 رمز على الأقل."
          },
          {
            "title": "خطّط لنموذج سحابي لوضع الوكيل",
            "whyItMatters": "في وضع الوكيل، الذي يتصرف في الصفحات نيابةً عنك، توصي الوثائق بنموذج سحابي مثل Claude Opus 4.5؛ جهّز مفتاح مزوّد أو اشتراكًا إن أردت استخدامه."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل ما يلي مأخوذ من وثائق الشركة المطوّرة أو مستودعها؛ ولم يُختبر أي منه بشكل مستقل.**"
        ],
        "items": [
          "**حظر الإعلانات.** يقول دليل البدء إن BrowserOS يشغّل إضافات Manifest V3، لذا لم يعد uBlock Origin الكامل يعمل؛ ويوصي بتثبيت uBlock Origin Lite من Chrome Web Store.",
          "**خادم MCP مدمج.** يستمع خادم MCP على 127.0.0.1 ويتيح 53 أداة لأتمتة المتصفح؛ وتوضح الوثائق كيفية إضافته إلى Claude Code بالأمر `claude mcp add --transport http browseros <mcp_url> --scope user` مع نسخ العنوان من `chrome://browseros/mcp`.",
          "**أحضر نموذجك الخاص.** من المزوّدين المدرجين Moonshot AI وGemini وAnthropic وOpenAI وOpenRouter وAzure OpenAI وAWS Bedrock وأي نقطة نهاية متوافقة مع OpenAI، إضافةً إلى اشتراكات ChatGPT Pro وGitHub Copilot.",
          "**تطبيقات متصلة.** تسرد الوثائق أكثر من 40 خدمة خارجية، مثل Gmail وCalendar وDocs وSheets وNotion.",
          "**المهام المجدولة وCowork.** تصف الوثائق مهام للوكيل تعمل وفق جدول زمني، وميزة Cowork التي تمنح الوكيل مجلدًا على حاسوبك يقرأ فيه الملفات ويعدّلها وينفّذ أوامر.",
          "**الاستيراد من Chrome.** يقول دليل البدء إنه يمكنك استيراد الإشارات المرجعية والسجل وكلمات المرور والإضافات من Chrome.",
          "**القاعدة الحالية.** انتقل الإصدار 0.51.0 إلى Chromium 155؛ وكان 0.50.3 قد أعاد تصميم واجهة الوكيل وأزال الإدخال الصوتي."
        ],
        "note": "تحذّر وثائق MCP من أن أي شخص يستطيع الوصول إلى عنوان MCP يملك تحكمًا كاملًا في متصفحك، بما في ذلك كل الحسابات التي سجّلت الدخول إليها، وتقول إن الخادم يستمع على 127.0.0.1 فقط."
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول سياسة الخصوصية إن سجل التصفح وملفات تعريف الارتباط والعناوين المزارة تُخزَّن محليًا على حاسوبك.** وتصف مزامنة سحابية اختيارية، لكن ملاحظات الإصدار 0.51.0 تقول إن شاشتَي تسجيل الدخول والمزامنة أُزيلتا ولا حاجة إلى حساب BrowserOS. وتقول السياسة أيضًا إن BrowserOS يجمع اسمك وبريدك الإلكتروني وتفاعلك مع المنتج، وتذكر Segment وMixpanel وJune وAirtable.",
          "**مع مفاتيحك الخاصة، تقول السياسة إن BrowserOS لا يعترض محتوى المطالبات أو الإجابات ولا يخزنه ولا يسجله، وإن الطلبات تذهب إلى المزوّد الذي تختاره.** ومع نموذج محلي مثل Ollama أو LM Studio تقول إنه لا تغادر أي بيانات جهازك. ولا تزال السياسة تصف مزوّدًا افتراضيًا تقول ملاحظات 0.51.0 إنه أُوقف."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الشركة وليست نتائج تدقيق، ولم تفحص PromptQuorum حركة الشبكة. السياسة مؤرخة في 13 مارس 2026، أي أقدم من الإصدار الحالي، وتغطي متصفح BrowserOS وحده لا BrowserOS neo."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المهتمون بتجربة النماذج المحلية** ممن يريدون متصفح Chromium يضم Ollama أو LM Studio في إعداداته.",
          "**مستخدمو الإضافات** الذين يريدون متصفح Chromium يستورد إعداد Chrome لديهم ويشغّل إضافات Manifest V3.",
          "**مستخدمو Claude Code** ممن يريدون متصفحًا يستطيع وكيلهم التحكم فيه عبر خادم MCP محلي ويقبلون ما يعنيه ذلك من صلاحيات وصول."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الأداء والاستقرار.** لم تُختبر السرعة واستهلاك الذاكرة والأعطال وجودة الإجابات مع النماذج المحلية.",
          "**وضع الوكيل.** لم تُختبر درجة موثوقيته في إنجاز المهام، مع نموذج سحابي أو غيره.",
          "**حداثة الوثائق.** سجل التغييرات وسياسة الخصوصية وأجزاء من الوثائق أقدم من الإصدار 0.51.0 وما زالت تذكر ميزات أُزيلت. ولم نجد تصريحًا بشأن مدة صيانة المتصفح الأصلي إلى جانب neo.",
          "**التوقيعات ومجاميع التحقق.** لم نتحقق من توقيعات المثبّتات ولا من مجاميعها.",
          "**صياغة الوكلاء المحليين.** تقول الوثائق إن BrowserOS «يشغّل وكلاء الذكاء الاصطناعي محليًا على جهازك» لكنها توصي بنماذج سحابية لوضع الوكيل، لذا فإن ما يعمل على جهازك يعتمد على المزوّد الذي تختاره.",
          "**حظر الإعلانات عمليًا.** لم نختبر مدى حظر uBlock Origin Lite للإعلانات في BrowserOS."
        ]
      },
      "vsNeo": {
        "id": "browseros-vs-neo",
        "title": "الفرق بين BrowserOS وBrowserOS neo",
        "columns": [
          "البند",
          "BrowserOS",
          "BrowserOS neo"
        ],
        "rows": [
          {
            "البند": "مصمم لـ",
            "BrowserOS": "لك أنت، مع وكيل مدمج",
            "BrowserOS neo": "وكلاء مثل Claude Code وCodex"
          },
          {
            "البند": "أحدث إصدار",
            "BrowserOS": "0.51.0 (5 أكتوبر 2026)",
            "BrowserOS neo": "0.52.1.1 (1 نوفمبر 2026)"
          },
          {
            "البند": "أدنى macOS",
            "BrowserOS": "13 أو أحدث",
            "BrowserOS neo": "12 أو أحدث"
          },
          {
            "البند": "الذكاء الاصطناعي",
            "BrowserOS": "مزوّدك أو اشتراكك أو نموذج محلي",
            "BrowserOS neo": "الوكيل الذي تربطه عبر MCP"
          },
          {
            "البند": "الرخصة",
            "BrowserOS": "AGPL-3.0",
            "BrowserOS neo": "AGPL-3.0"
          }
        ],
        "note": "المصادر: صفحة تنزيل الشركة وGitHub. لم تختبر PromptQuorum أيًا منهما. ولـ neo صفحة خصوصية خاصة به في الوثائق."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأبرز"
        ],
        "rows": [
          {
            "التطبيق": "[LastBrowser](/ar/power-local-llm/lastbrowser-review)",
            "المنصات": "Windows، ومعاينة Linux",
            "السعر / الترخيص": "مجاني للاستخدام الشخصي / GPL-3.0",
            "الفرق الأبرز": "متصفح مبني على Electron بشريط جانبي Sidekick يمكنه استخدام Ollama؛ بلا نسخة لنظام macOS"
          },
          {
            "التطبيق": "[Page Assist](/ar/local-llms/page-assist-review)",
            "المنصات": "إضافة لـ Chrome وFirefox",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "إضافة شريط جانبي للمتصفح الذي تستخدمه بالفعل؛ تعمل مع Ollama"
          }
        ],
        "note": "تحقق من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته الخاصة قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل BrowserOS neo هو المنتج نفسه؟",
            "a": "لا. BrowserOS neo متصفح منفصل لوكلاء البرمجة بالذكاء الاصطناعي؛ وتحضر مفاتيح مزوّد الذكاء الاصطناعي بنفسك، وله سياسة خصوصية خاصة به. تتناول هذه المراجعة BrowserOS الأصلي فقط."
          },
          {
            "q": "ما النماذج المحلية التي تسردها الوثائق؟",
            "a": "إلى جانب النموذج المبدئي Qwen3 4B، يسرد جدولها Ministral 3 3B (2.99 GB) ونموذجين مقطَّرين من DeepSeek-R1 (4.68 و4.92 GB) وgpt-oss-20b (12.11 GB) وMagistral Small (13.28 GB) وDevstral Small 2 (14.12 GB) وgpt-oss-120b (63.39 GB)."
          },
          {
            "q": "ما أحدث إصدار من BrowserOS؟",
            "a": "الإصدار 0.51.0، المنشور على GitHub في 5 أكتوبر 2026. صفحة سجل التغييرات ما زالت تنتهي عند 0.46.0، فراجع [إصدارات GitHub](https://github.com/browseros-ai/BrowserOS/releases) واختر المدخلات المسماة BrowserOS متبوعة برقم الإصدار، لا نسخ neo أو الإضافة."
          },
          {
            "q": "هل يتضمن BrowserOS نموذجًا مدمجًا أو يتطلب حسابًا؟",
            "a": "ليس منذ 0.51.0. تقول ملاحظات الإصدار إن النموذج المدمج أُوقف وإنه لا حاجة إلى حساب BrowserOS. قبل الدردشة تربط مزوّد LLM أو وكيل برمجة في إعدادات الذكاء الاصطناعي."
          },
          {
            "q": "هل يعمل uBlock Origin في BrowserOS؟",
            "a": "يقول دليل البدء إن uBlock Origin الكامل لم يعد يعمل لأن BrowserOS يشغّل إضافات Manifest V3، ويوصي بدلًا منه بـ uBlock Origin Lite."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "BrowserOS متصفح Chromium مجاني برخصة AGPL-3.0 لأنظمة Mac وWindows وLinux، يربط نماذج Ollama أو LM Studio المحلية في وضع الدردشة ويوفّر خادم MCP محليًا. في المقابل، اختفى النموذج المدمج، وتقول الوثائق إن النماذج المحلية لا تكفي بعد لوضع الوكيل، وأجزاء من الوثائق وسياسة الخصوصية متأخرة عن الإصدار 0.51.0، وتذكر السياسة عدة خدمات تحليل، ولم تُختبر السرعة والاستقرار وجودة الإجابات. يناسب من يستخدم Ollama أو LM Studio ويريد تجربة متصفح بالذكاء الاصطناعي؛ تعامل مع الوثائق على أنها تصريح لا دليل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع BrowserOS](https://browseros.com) — نظرة عامة على المنتج، ويتصدرها الآن BrowserOS neo.",
          "[صفحة تنزيل BrowserOS](https://browseros.com/download) — تنزيلات neo وBrowserOS الأصلي.",
          "[إصدار BrowserOS 0.51.0](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) — التاريخ والتغييرات والمثبّتات.",
          "[وثائق BrowserOS، البدء السريع](https://docs.browseros.com/browseros/index.md) — الأوضاع والتثبيت عبر Homebrew ومتطلب macOS.",
          "[وثائق BrowserOS، دليل البدء](https://docs.browseros.com/browseros/onboarding.md) — الاستيراد من Chrome وuBlock Origin Lite.",
          "[وثائق BrowserOS، النماذج المحلية](https://docs.browseros.com/browseros/features/local-models.md) — إعداد Ollama وLM Studio ومستويات الذاكرة وقائمة النماذج.",
          "[وثائق BrowserOS، نموذجك الخاص](https://docs.browseros.com/browseros/features/bring-your-own-llm.md) — المزوّدون المدعومون.",
          "[وثائق BrowserOS، عملاء MCP](https://docs.browseros.com/browseros/features/use-with-claude-code.md) — خادم MCP المدمج.",
          "[وثائق BrowserOS، المهام المجدولة](https://docs.browseros.com/browseros/features/scheduled-tasks.md) — مهام الوكيل المتكررة.",
          "[وثائق BrowserOS، Cowork](https://docs.browseros.com/browseros/features/cowork.md) — الوصول إلى مجلدات محلية.",
          "[سجل تغييرات BrowserOS](https://docs.browseros.com/browseros/changelog.md) — السجل حتى الإصدار 0.46.0.",
          "[سياسة خصوصية BrowserOS](https://browseros.com/privacy/) — تدفق البيانات وخدمات التحليل، مؤرخة في 13 مارس 2026.",
          "[BrowserOS على GitHub](https://github.com/browseros-ai/BrowserOS) — المستودع والرخصة والإصدارات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة LastBrowser](/ar/power-local-llm/lastbrowser-review) — متصفح ذكاء اصطناعي لنظام Windows بشريط جانبي Sidekick يمكنه استخدام Ollama.",
          "[مراجعة Page Assist](/ar/local-llms/page-assist-review) — شريط جانبي على هيئة إضافة للمتصفح يعمل مع Ollama.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الكتالوج الكامل لأدوات الذكاء الاصطناعي المحلي.",
          "[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review) — إضافة مجانية ومفتوحة المصدر لمتصفحي Chrome وEdge يقوم وكيلها بالنقر والكتابة في متصفحك أنت، بنموذج سحابي أو نموذج Ollama أو LM Studio محلي."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-14",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-06-13",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/browseros-review-hero-zh.webp",
    "title": "BrowserOS 评测：支持本地 Ollama 和 LM Studio 的开源 AI 浏览器",
    "seoTitle": "BrowserOS 评测：支持本地模型的开源 AI 浏览器",
    "intro": "BrowserOS 是一款基于 Chromium 的免费开源网页浏览器，支持 macOS、Windows 和 Linux，并内置 AI 助手。它的聊天模式可以通过 Ollama 或 LM Studio 使用你本机上的本地模型，也可以使用你自行配置的云端提供商；而能替你在网页上执行操作的智能体模式，则建议搭配云端模型。本评测说明你会下载什么、数据流向哪里、许可证是什么，以及资料中尚未确认的部分。",
    "metaDescription": "BrowserOS 评测：支持 Mac、Windows、Linux 的免费开源 AI 浏览器，可使用本地 Ollama 或 LM Studio 模型。涵盖隐私、许可证与风险。",
    "twitterDescription": "BrowserOS 评测：支持本地 Ollama 和 LM Studio 的免费开源 AI 浏览器。隐私政策、AGPL-3.0 许可证，以及资料中尚未确认的部分。",
    "audience": "想了解 BrowserOS 能否搭配本地 Ollama 或 LM Studio 模型运行、费用多少、哪些说法资料尚未证实的 Mac、Windows 和 Linux 用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "BrowserOS 评测",
    "targetKeywords": [
      "browseros 评测",
      "browseros ollama",
      "browseros lm studio",
      "本地 ai 浏览器",
      "开源 ai 浏览器",
      "browseros 隐私",
      "ai 浏览器 本地 llm"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**BrowserOS 是一款免费开源（AGPL-3.0）、基于 Chromium 的浏览器，支持 macOS、Windows 和 Linux，内置 AI 助手。最新版本 0.51.0（2026 年 10 月 5 日）停用了内置 AI 模型，因此你需要接入自己的提供商，包括通过 Ollama 或 LM Studio 使用本地模型。**",
    "quickAnswerTop": {
      "zh": {
        "question": "BrowserOS 能运行本地模型吗？",
        "answer": "聊天模式可以：文档介绍了如何连接 Ollama 或 LM Studio。但文档表示，本地模型目前还不足以胜任智能体模式。",
        "bullets": [
          "Ollama 或 LM Studio 需要单独安装；浏览器不附带任何模型。",
          "文档要求上下文窗口至少设为 15,000–20,000 个 token；Ollama 默认的 4,096 太低。",
          "文档中的入门模型是 Qwen3 4B，下载大小为 2.28 GB。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "BrowserOS 是什么？",
        "anchor": "what-is-browseros"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "上手步骤",
        "anchor": "getting-started"
      },
      {
        "label": "资料确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁用",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法验证的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "BrowserOS 与 BrowserOS neo 的区别",
        "anchor": "browseros-vs-neo"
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
        "label": "资料来源",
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
            "text": "BrowserOS 是一款支持 Mac、Windows 和 Linux 的免费开源 Chromium 浏览器，内置 AI 助手，可使用本地 Ollama 或 LM Studio 模型。"
          },
          {
            "type": "plain-terms",
            "text": "你在普通的桌面浏览器里浏览网页，并向 AI 助手询问当前阅读的页面；助手可以使用你自己电脑上运行的模型，也可以使用你自行配置的云端 AI 服务。"
          }
        ],
        "items": [
          "最新版本：2026 年 10 月 5 日在 GitHub 发布的 0.51.0；文档的更新日志页面仍停在 2026 年 6 月 17 日的 0.46.0。",
          "费用：免费，按 AGPL-3.0 开源；未找到定价页面。你接入的云端提供商可能收费。",
          "平台：macOS 13 或更高版本、Windows 和 Linux；可从厂商网站或 GitHub 下载，macOS 还有 Homebrew cask。",
          "AI：自 0.51.0 起没有内置模型；可接入提供商密钥、ChatGPT Pro 或 GitHub Copilot 订阅、编程智能体，或本地 Ollama、LM Studio 模型。",
          "隐私：政策称使用本地模型时数据不离开设备；你接入的云端提供商会收到你的提示词。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 browseros.com、其文档、隐私政策和 GitHub 发布记录。PromptQuorum 没有安装、运行或实测该浏览器，因此不评价速度、稳定性和回答质量。BrowserOS neo 是同一厂商的另一款产品。"
          }
        ]
      },
      "overview": {
        "id": "what-is-browseros",
        "title": "BrowserOS 是什么？",
        "content": [
          "**BrowserOS 是一款原生面向 AI 的网页浏览器，基于 Chromium 分支，其助手可以回答有关页面的问题，并在智能体模式下对页面执行操作。** 文档列出三种模式：聊天模式、智能体模式，以及标注为即将推出的 Graph 模式。文档还列出了与 Gmail、Calendar、Docs、Sheets 和 Notion 等服务的内置连接。",
          "同一网站和 GitHub 仓库还发布 BrowserOS neo，这是面向 Claude Code、Codex 等 AI 编程智能体的独立浏览器。网站现在主推 neo，但下载页仍提供原版 BrowserOS，作为给人使用的浏览器。厂商仓库的版权行写有 Felafax, Inc.。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**BrowserOS 可从开发方的下载页免费下载，支持 macOS、Windows 和 Linux；macOS 上也可以用 Homebrew 安装。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "macOS",
            "获取方式": "[BrowserOS.dmg](https://files.browseros.com/download/BrowserOS.dmg)，或 `brew install --cask browseros`；macOS 13 或更高版本"
          },
          {
            "选项": "Windows",
            "获取方式": "[BrowserOS 安装程序](https://files.browseros.com/download/BrowserOS_installer.exe)"
          },
          {
            "选项": "Linux",
            "获取方式": "[BrowserOS AppImage](https://files.browseros.com/download/BrowserOS.AppImage)"
          },
          {
            "选项": "手机",
            "获取方式": "未列出移动版本"
          },
          {
            "选项": "价格",
            "获取方式": "可免费下载；未找到定价页面"
          },
          {
            "选项": "官网",
            "获取方式": "[browseros.com](https://browseros.com)"
          },
          {
            "选项": "文档",
            "获取方式": "[docs.browseros.com](https://docs.browseros.com)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[隐私政策](https://browseros.com/privacy/)"
          },
          {
            "选项": "源代码",
            "获取方式": "[GitHub，AGPL-3.0](https://github.com/browseros-ai/BrowserOS)"
          }
        ],
        "note": "最新版本：0.51.0（2026 年 10 月 5 日）。网站下载链接不带版本号；[GitHub 发布页](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0)列出了带版本号的文件，包括 Linux 的 DEB 包。PromptQuorum 没有下载或运行任何安装程序。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**资料只给出了 macOS 的最低要求（13 Ventura 或更高版本）；文档按可用内存对本地模型分档。**"
        ],
        "columns": [
          "项目",
          "资料说明"
        ],
        "rows": [
          {
            "项目": "macOS",
            "资料说明": "macOS 13（Ventura）或更高版本"
          },
          {
            "项目": "Windows 和 Linux",
            "资料说明": "未给出最低版本，也没有内存或磁盘数据"
          },
          {
            "项目": "本地 AI",
            "资料说明": "需单独安装 Ollama 或 LM Studio；5 GB 以下的模型适合 8 GB 内存，10–15 GB 的模型需要 16 GB 以上内存，60 GB 以上的模型需要 64 GB 以上内存"
          },
          {
            "项目": "上下文窗口",
            "资料说明": "至少 15,000–20,000 个 token；上下文越大，占用的 VRAM 越多"
          }
        ],
        "note": "资料没有给出 GPU 型号或 VRAM 容量；硬件需求取决于你加载的模型。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "上手步骤",
        "content": [
          "**以下步骤依据开发方的文档；PromptQuorum 没有实际运行过。**"
        ],
        "numberedItems": [
          {
            "title": "安装浏览器",
            "whyItMatters": "下载适合你系统的安装程序，或在 macOS 上安装 Homebrew cask。"
          },
          {
            "title": "安装 Ollama 或 LM Studio 和模型",
            "whyItMatters": "使用 Ollama 时，先拉取模型，再以 20,000 个 token 的上下文启动服务，例如 `OLLAMA_CONTEXT_LENGTH=20000 ollama serve`；使用 LM Studio 时，在 Developer 标签页加载模型，它会在 `http://localhost:1234/v1/` 提供服务。"
          },
          {
            "title": "在设置中连接",
            "whyItMatters": "打开 `chrome://browseros/settings`，在 Ollama 卡片上点击 Use（使用 LM Studio 时，在 OpenAI Compatible 卡片上填入上述基础 URL），输入模型 ID，并将上下文窗口设为至少 20,000 个 token。"
          },
          {
            "title": "为智能体模式准备云端模型",
            "whyItMatters": "智能体模式会代你操作网页，文档推荐使用 Claude Opus 4.5 等云端模型；如需使用，请备好提供商密钥或订阅。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料确认的功能",
        "content": [
          "**以下各项均来自开发方的文档或仓库，没有一项经过独立测试。**"
        ],
        "items": [
          "**广告拦截。** 入门指南称 BrowserOS 运行 Manifest V3 扩展，因此完整版 uBlock Origin 已无法使用；建议从 Chrome 应用商店安装 uBlock Origin Lite。",
          "**内置 MCP 服务器。** MCP 服务器监听 127.0.0.1，提供 53 个浏览器自动化工具；文档展示了如何用 `claude mcp add --transport http browseros <mcp_url> --scope user` 将其添加到 Claude Code，URL 从 `chrome://browseros/mcp` 复制。",
          "**自带模型。** 列出的提供商包括 Moonshot AI、Gemini、Anthropic、OpenAI、OpenRouter、Azure OpenAI、AWS Bedrock 和任何兼容 OpenAI 的端点，另外还支持 ChatGPT Pro 和 GitHub Copilot 订阅。",
          "**连接的应用。** 文档列出了 40 多个外部服务，例如 Gmail、Calendar、Docs、Sheets 和 Notion。",
          "**定时任务与 Cowork。** 文档介绍了按计划运行的智能体任务，以及 Cowork：把电脑上的一个文件夹交给智能体，让它读写文件、执行命令。",
          "**从 Chrome 导入。** 入门指南称可从 Chrome 导入书签、历史记录、密码和扩展。",
          "**当前基础版本。** 0.51.0 升级到 Chromium 155；0.50.3 重新设计了智能体界面并移除了语音输入。"
        ],
        "note": "MCP 文档警告说，任何能访问该 MCP URL 的人都能完全控制你的浏览器，包括你已登录的所有账号，并表示该服务器只监听 127.0.0.1。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**隐私政策称，浏览历史、Cookie 和访问过的网址保存在你的电脑本地。** 政策描述了可选的云同步，但 0.51.0 发布说明称登录和云同步界面已移除，无需 BrowserOS 账户。政策还称 BrowserOS 收集你的姓名、邮箱和产品使用情况，并列出 Segment、Mixpanel、June 和 Airtable。",
          "**使用你自己的密钥时，政策称 BrowserOS 不拦截、不存储、不记录提示词和回答内容，请求直接发给你选择的提供商。** 使用 Ollama 或 LM Studio 等本地模型时，政策称数据不离开设备。政策仍描述默认 AI 提供商，而 0.51.0 发布说明称其已停用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是厂商的说法，并非审计结果，PromptQuorum 没有检查网络流量。政策日期为 2026 年 3 月 13 日，早于当前版本，且只涵盖 BrowserOS 浏览器，不包括 BrowserOS neo。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁用",
        "items": [
          "**喜欢折腾本地模型的人**：想要一款把 Ollama 或 LM Studio 内置到设置中的 Chromium 浏览器。",
          "**扩展用户**：想要一个能导入 Chrome 配置并运行 Manifest V3 扩展的 Chromium 浏览器。",
          "**Claude Code 用户**：想要一款智能体可通过本地 MCP 服务器控制的浏览器，并接受由此带来的访问权限。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法验证的内容",
        "items": [
          "**性能与稳定性。** 速度、内存占用、崩溃情况以及本地模型下的回答质量均未测试。",
          "**智能体模式。** 无论使用云端模型还是其他模型，它完成任务的可靠程度均未测试。",
          "**文档是否最新。** 更新日志、隐私政策和部分文档早于 0.51.0，仍提及已移除的功能。关于原版浏览器与 neo 并行维护多久，我们没有找到任何说明。",
          "**签名与校验值。** 我们没有核对安装程序的签名或校验值。",
          "**关于本地智能体的措辞。** 文档称 BrowserOS“在你的机器上本地运行 AI 智能体”，却又推荐智能体模式使用云端模型，因此你设备上实际运行什么，取决于你选择的提供商。",
          "**实际广告拦截效果。** uBlock Origin Lite 在 BrowserOS 中的拦截效果未经测试。"
        ]
      },
      "vsNeo": {
        "id": "browseros-vs-neo",
        "title": "BrowserOS 与 BrowserOS neo 的区别",
        "columns": [
          "项目",
          "BrowserOS",
          "BrowserOS neo"
        ],
        "rows": [
          {
            "项目": "面向",
            "BrowserOS": "使用者本人，内置智能体",
            "BrowserOS neo": "Claude Code、Codex 等 AI 智能体"
          },
          {
            "项目": "最新版本",
            "BrowserOS": "0.51.0（2026 年 10 月 5 日）",
            "BrowserOS neo": "0.52.1.1（2026 年 11 月 1 日）"
          },
          {
            "项目": "最低 macOS",
            "BrowserOS": "13 或更高",
            "BrowserOS neo": "12 或更高"
          },
          {
            "项目": "AI",
            "BrowserOS": "自有提供商、订阅或本地模型",
            "BrowserOS neo": "通过 MCP 接入的智能体"
          },
          {
            "项目": "许可证",
            "BrowserOS": "AGPL-3.0",
            "BrowserOS neo": "AGPL-3.0"
          }
        ],
        "note": "来源：厂商下载页和 GitHub。PromptQuorum 未测试这两款浏览器。neo 在文档中有单独的隐私页面。"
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
            "应用": "[LastBrowser](/zh/power-local-llm/lastbrowser-review)",
            "平台": "Windows，Linux 为预览版",
            "价格 / 许可证": "个人使用免费 / GPL-3.0",
            "主要区别": "基于 Electron 的浏览器，Sidekick 侧边栏可使用 Ollama；没有 macOS 版本"
          },
          {
            "应用": "[Page Assist](/zh/local-llms/page-assist-review)",
            "平台": "Chrome 和 Firefox 扩展",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "适用于你现有浏览器的侧边栏扩展；可搭配 Ollama 使用"
          }
        ],
        "note": "选择之前，请在各应用自己的页面上确认其当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "BrowserOS neo 是同一款产品吗？",
            "a": "不是。BrowserOS neo 是一款面向 AI 编程智能体的独立浏览器；你需要自备 AI 提供商密钥，它也有自己的隐私政策。本评测只涵盖原版 BrowserOS。"
          },
          {
            "q": "文档列出了哪些本地模型？",
            "a": "除入门模型 Qwen3 4B 外，其表格还列出 Ministral 3 3B（2.99 GB）、两个 DeepSeek-R1 蒸馏模型（4.68 和 4.92 GB）、gpt-oss-20b（12.11 GB）、Magistral Small（13.28 GB）、Devstral Small 2（14.12 GB）和 gpt-oss-120b（63.39 GB）。"
          },
          {
            "q": "BrowserOS 的最新版本是什么？",
            "a": "0.51.0，于 2026 年 10 月 5 日在 GitHub 发布。文档的更新日志页面仍停在 0.46.0，请查看 [GitHub 发布列表](https://github.com/browseros-ai/BrowserOS/releases)，认准名称为 BrowserOS 加版本号的条目，而不是 neo 或扩展的构建。"
          },
          {
            "q": "BrowserOS 有内置 AI 模型吗？需要账户吗？",
            "a": "自 0.51.0 起两者都不需要、也没有。发布说明称内置模型已停用，无需 BrowserOS 账户。开始聊天前，需在 AI 设置中接入 LLM 提供商或编程智能体。"
          },
          {
            "q": "uBlock Origin 在 BrowserOS 中能用吗？",
            "a": "入门指南称，由于 BrowserOS 运行 Manifest V3 扩展，完整版 uBlock Origin 已无法使用，建议改用 uBlock Origin Lite。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "BrowserOS 是一款按 AGPL-3.0 发布的免费 Chromium 浏览器，支持 Mac、Windows 和 Linux，可在聊天模式接入本地 Ollama 或 LM Studio 模型，并提供本地 MCP 服务器。不足之处：内置模型已取消；文档称本地模型还不足以支撑智能体模式；部分文档和隐私政策落后于 0.51.0；政策列出多项分析服务；速度、稳定性和回答质量未经测试。它适合已经在用 Ollama 或 LM Studio、想试用 AI 浏览器的人；请把文档当作厂商声明，而非证明。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[BrowserOS 官网](https://browseros.com) — 产品概览，现以 BrowserOS neo 为主。",
          "[BrowserOS 下载页](https://browseros.com/download) — neo 与原版 BrowserOS 的下载。",
          "[BrowserOS 0.51.0 发布页](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) — 发布日期、变更和安装文件。",
          "[BrowserOS 文档：快速入门](https://docs.browseros.com/browseros/index.md) — 模式、Homebrew 安装、macOS 要求。",
          "[BrowserOS 文档：入门指南](https://docs.browseros.com/browseros/onboarding.md) — Chrome 导入和 uBlock Origin Lite。",
          "[BrowserOS 文档：本地模型](https://docs.browseros.com/browseros/features/local-models.md) — Ollama 与 LM Studio 设置、内存档位、模型列表。",
          "[BrowserOS 文档：自带 LLM](https://docs.browseros.com/browseros/features/bring-your-own-llm.md) — 支持的提供商。",
          "[BrowserOS 文档：MCP 客户端](https://docs.browseros.com/browseros/features/use-with-claude-code.md) — 内置 MCP 服务器。",
          "[BrowserOS 文档：定时任务](https://docs.browseros.com/browseros/features/scheduled-tasks.md) — 周期性智能体任务。",
          "[BrowserOS 文档：Cowork](https://docs.browseros.com/browseros/features/cowork.md) — 本地文件夹访问。",
          "[BrowserOS 更新日志](https://docs.browseros.com/browseros/changelog.md) — 截至 0.46.0 的历史。",
          "[BrowserOS 隐私政策](https://browseros.com/privacy/) — 数据流向与分析服务，日期为 2026 年 3 月 13 日。",
          "[GitHub 上的 BrowserOS](https://github.com/browseros-ai/BrowserOS) — 仓库、许可证和发布记录。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LastBrowser 评测](/zh/power-local-llm/lastbrowser-review) — 带有可使用 Ollama 的 Sidekick 侧边栏的 Windows AI 浏览器。",
          "[Page Assist 评测](/zh/local-llms/page-assist-review) — 可搭配 Ollama 使用的浏览器扩展侧边栏。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。",
          "[Nanobrowser点评](/zh/power-local-llm/nanobrowser-review) — 适用于 Chrome 和 Edge 的免费开源扩展，其智能体在您自己的浏览器中点击和输入，可搭配云端模型或本地 Ollama、LM Studio 模型。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-14",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-06-13",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/browseros-review-hero-ko.webp",
    "title": "BrowserOS 리뷰: 로컬 Ollama와 LM Studio를 지원하는 오픈소스 AI 브라우저",
    "seoTitle": "BrowserOS 리뷰: 로컬 모델 지원 AI 브라우저",
    "intro": "BrowserOS는 Chromium 기반의 무료 오픈소스 웹 브라우저로, macOS, Windows, Linux를 지원하며 AI 어시스턴트가 내장되어 있습니다. 채팅 모드에서는 사용자의 컴퓨터에서 Ollama나 LM Studio를 통해 로컬 모델을 사용하거나 직접 설정한 클라우드 제공업체를 사용할 수 있고, 사용자를 대신해 웹 페이지에서 작업을 수행하는 에이전트 모드에는 클라우드 모델이 권장됩니다. 이 리뷰는 다운로드하는 항목, 데이터가 가는 곳, 라이선스, 그리고 자료로는 확인되지 않은 내용을 다룹니다.",
    "metaDescription": "BrowserOS 리뷰: Mac, Windows, Linux용 무료 오픈소스 AI 브라우저로 로컬 Ollama와 LM Studio 모델을 사용할 수 있습니다. 개인정보와 위험 요소를 다룹니다.",
    "twitterDescription": "BrowserOS 리뷰: 로컬 Ollama와 LM Studio를 지원하는 무료 오픈소스 AI 브라우저. 개인정보 처리방침, AGPL-3.0 라이선스, 자료로 확인되지 않은 내용.",
    "audience": "BrowserOS가 로컬 Ollama나 LM Studio 모델로 작동하는지, 비용은 얼마인지, 자료가 확인하지 못한 주장이 무엇인지 알고 싶은 Mac, Windows, Linux 사용자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "BrowserOS 리뷰",
    "targetKeywords": [
      "browseros 리뷰",
      "browseros ollama",
      "browseros lm studio",
      "로컬 ai 브라우저",
      "오픈소스 ai 브라우저",
      "browseros 개인정보",
      "ai 브라우저 로컬 llm"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**BrowserOS는 macOS, Windows, Linux용 무료 오픈소스(AGPL-3.0) Chromium 기반 브라우저로, AI 어시스턴트가 내장되어 있습니다. 최신 버전 0.51.0(2026년 10월 5일)에서 내장 AI 모델이 중단되었으므로, Ollama나 LM Studio의 로컬 모델을 포함해 사용할 제공업체를 직접 연결해야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "BrowserOS를 로컬 모델로 실행할 수 있습니까?",
        "answer": "채팅 모드에서는 가능합니다. 문서에 Ollama 또는 LM Studio를 연결하는 방법이 설명되어 있습니다. 다만 문서에 따르면 로컬 모델은 에이전트 모드를 처리하기에는 아직 성능이 부족합니다.",
        "bullets": [
          "Ollama 또는 LM Studio는 별도로 설치해야 하며, 브라우저에 모델은 포함되어 있지 않습니다.",
          "문서는 컨텍스트 윈도를 최소 15,000~20,000토큰으로 설정하도록 요구하며, Ollama 기본값인 4,096은 너무 낮습니다.",
          "문서의 입문용 모델은 Qwen3 4B이며 다운로드 크기는 2.28 GB입니다."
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
        "label": "BrowserOS란?",
        "anchor": "what-is-browseros"
      },
      {
        "label": "구하는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "시작하는 방법",
        "anchor": "getting-started"
      },
      {
        "label": "자료로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 내용",
        "anchor": "who-should-not-use"
      },
      {
        "label": "BrowserOS와 BrowserOS neo의 차이",
        "anchor": "browseros-vs-neo"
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
        "label": "총평",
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
            "text": "BrowserOS는 Mac, Windows, Linux용 무료 오픈소스 Chromium 브라우저로, 로컬 Ollama나 LM Studio 모델을 사용할 수 있는 AI 어시스턴트가 내장되어 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "일반 데스크톱 브라우저로 웹을 탐색하면서 읽고 있는 페이지에 대해 AI 어시스턴트에게 물어볼 수 있습니다. 사용자의 컴퓨터에서 실행되는 모델이나 직접 설정한 클라우드 AI 서비스를 쓸 수 있습니다."
          }
        ],
        "items": [
          "최신 버전: 2026년 10월 5일 GitHub에 공개된 0.51.0입니다. 문서의 변경 내역 페이지는 아직 2026년 6월 17일의 0.46.0에서 끝납니다.",
          "비용: AGPL-3.0 기반의 무료 오픈소스이며 요금 페이지는 찾지 못했습니다. 연결한 클라우드 제공업체는 요금을 청구할 수 있습니다.",
          "플랫폼: macOS 13 이상, Windows, Linux를 지원합니다. 제조사 사이트나 GitHub에서 내려받으며, macOS에는 Homebrew cask도 있습니다.",
          "AI: 0.51.0부터 내장 모델이 없습니다. 제공업체 키, ChatGPT Pro나 GitHub Copilot 구독, 코딩 에이전트, 로컬 Ollama·LM Studio 모델을 연결합니다.",
          "개인정보: 처리방침에 따르면 로컬 모델은 데이터를 기기 밖으로 보내지 않습니다. 연결한 클라우드 제공업체는 프롬프트를 받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 browseros.com, 문서, 개인정보 처리방침, GitHub 릴리스를 근거로 합니다. PromptQuorum은 브라우저를 설치, 실행, 측정하지 않았으므로 속도, 안정성, 답변 품질은 평가하지 않습니다. BrowserOS neo는 같은 제조사의 별도 제품입니다."
          }
        ]
      },
      "overview": {
        "id": "what-is-browseros",
        "title": "BrowserOS란?",
        "content": [
          "**BrowserOS는 AI를 기본으로 설계한 Chromium 포크 웹 브라우저로, 페이지에 관한 질문에 답하고 에이전트 모드에서는 페이지에서 직접 작업까지 수행하는 어시스턴트를 갖추고 있습니다.** 문서에는 채팅 모드, 에이전트 모드, 그리고 곧 제공 예정으로 표시된 그래프 모드의 세 가지 모드가 나옵니다. Gmail, Calendar, Docs, Sheets, Notion 같은 서비스와의 내장 연결도 나열되어 있습니다.",
          "같은 웹사이트와 GitHub 저장소에는 Claude Code, Codex 같은 AI 코딩 에이전트용 별도 브라우저인 BrowserOS neo도 있습니다. 사이트는 이제 neo를 앞세우지만, 다운로드 페이지는 사람이 쓰는 브라우저로 원본 BrowserOS를 계속 제공합니다. 제조사 저장소의 저작권 표시에는 Felafax, Inc.가 적혀 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "구하는 방법",
        "content": [
          "**BrowserOS는 개발사 다운로드 페이지에서 macOS, Windows, Linux용으로 무료 다운로드할 수 있으며, macOS에서는 Homebrew로도 설치할 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "구하는 방법"
        ],
        "rows": [
          {
            "항목": "macOS",
            "구하는 방법": "[BrowserOS.dmg](https://files.browseros.com/download/BrowserOS.dmg) 또는 `brew install --cask browseros`; macOS 13 이상"
          },
          {
            "항목": "Windows",
            "구하는 방법": "[BrowserOS 설치 프로그램](https://files.browseros.com/download/BrowserOS_installer.exe)"
          },
          {
            "항목": "Linux",
            "구하는 방법": "[BrowserOS AppImage](https://files.browseros.com/download/BrowserOS.AppImage)"
          },
          {
            "항목": "휴대폰",
            "구하는 방법": "모바일 버전은 나열되어 있지 않습니다"
          },
          {
            "항목": "가격",
            "구하는 방법": "무료 다운로드. 가격 페이지는 찾지 못했습니다"
          },
          {
            "항목": "웹사이트",
            "구하는 방법": "[browseros.com](https://browseros.com)"
          },
          {
            "항목": "문서",
            "구하는 방법": "[docs.browseros.com](https://docs.browseros.com)"
          },
          {
            "항목": "개인정보 처리방침",
            "구하는 방법": "[개인정보 처리방침](https://browseros.com/privacy/)"
          },
          {
            "항목": "소스 코드",
            "구하는 방법": "[GitHub, AGPL-3.0](https://github.com/browseros-ai/BrowserOS)"
          }
        ],
        "note": "최신 버전: 0.51.0(2026년 10월 5일). 웹사이트 다운로드 링크에는 버전 번호가 없습니다. [GitHub 릴리스](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0)에는 Linux용 DEB 패키지를 포함해 버전이 표시된 파일이 있습니다. PromptQuorum은 설치 프로그램을 다운로드하거나 실행하지 않았습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**자료가 최소 사양을 제시하는 것은 macOS(13 Ventura 이상)뿐이며, 문서는 사용 가능한 RAM에 따라 로컬 모델을 구분합니다.**"
        ],
        "columns": [
          "항목",
          "자료의 설명"
        ],
        "rows": [
          {
            "항목": "macOS",
            "자료의 설명": "macOS 13(Ventura) 이상"
          },
          {
            "항목": "Windows와 Linux",
            "자료의 설명": "최소 버전, RAM, 디스크 용량에 대한 설명이 없습니다"
          },
          {
            "항목": "로컬 AI",
            "자료의 설명": "Ollama 또는 LM Studio를 별도로 설치. 5 GB 미만 모델은 8 GB RAM에 적합하고, 10~15 GB 모델은 16 GB 이상 RAM, 60 GB 이상 모델은 64 GB 이상 RAM이 필요"
          },
          {
            "항목": "컨텍스트 윈도",
            "자료의 설명": "최소 15,000~20,000토큰. 컨텍스트가 클수록 VRAM을 더 많이 사용합니다"
          }
        ],
        "note": "GPU 모델이나 VRAM 용량은 명시되어 있지 않으며, 필요한 하드웨어는 불러오는 모델에 따라 달라집니다."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "시작하는 방법",
        "content": [
          "**단계는 개발사 문서를 따른 것이며 PromptQuorum이 직접 실행하지는 않았습니다.**"
        ],
        "numberedItems": [
          {
            "title": "브라우저 설치",
            "whyItMatters": "사용 중인 시스템용 설치 프로그램을 다운로드하거나 macOS에서는 Homebrew cask를 설치합니다."
          },
          {
            "title": "Ollama 또는 LM Studio와 모델 설치",
            "whyItMatters": "Ollama에서는 모델을 받은 뒤 20,000토큰 컨텍스트로 서버를 시작합니다(예: `OLLAMA_CONTEXT_LENGTH=20000 ollama serve`). LM Studio에서는 Developer 탭에서 모델을 불러오면 `http://localhost:1234/v1/`로 제공됩니다."
          },
          {
            "title": "설정에서 연결",
            "whyItMatters": "`chrome://browseros/settings`를 열고 Ollama 카드에서 Use를 선택합니다(LM Studio는 OpenAI Compatible 카드에서 위의 기본 URL 사용). 모델 ID를 입력하고 컨텍스트 윈도를 최소 20,000토큰으로 설정합니다."
          },
          {
            "title": "에이전트 모드용 클라우드 모델 준비",
            "whyItMatters": "사용자를 대신해 페이지를 조작하는 에이전트 모드에는 문서가 Claude Opus 4.5 같은 클라우드 모델을 권장합니다. 사용하려면 제공업체 키나 구독을 준비하십시오."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인된 기능",
        "content": [
          "**아래 항목은 모두 개발사의 문서나 저장소에서 가져온 것이며, 독립적으로 테스트한 것은 없습니다.**"
        ],
        "items": [
          "**광고 차단.** 시작 안내서에 따르면 BrowserOS는 Manifest V3 확장을 실행하므로 전체 버전의 uBlock Origin은 더 이상 동작하지 않으며, Chrome 웹 스토어의 uBlock Origin Lite 설치를 권장합니다.",
          "**내장 MCP 서버.** MCP 서버는 127.0.0.1에서 수신 대기하며 53개의 브라우저 자동화 도구를 제공합니다. 문서는 `chrome://browseros/mcp`의 URL을 복사해 `claude mcp add --transport http browseros <mcp_url> --scope user`로 Claude Code에 추가하는 방법을 보여 줍니다.",
          "**자체 모델 사용.** 나열된 제공업체에는 Moonshot AI, Gemini, Anthropic, OpenAI, OpenRouter, Azure OpenAI, AWS Bedrock, OpenAI 호환 엔드포인트가 있으며 ChatGPT Pro와 GitHub Copilot 구독도 사용할 수 있습니다.",
          "**연결된 앱.** 문서에는 Gmail, Calendar, Docs, Sheets, Notion 등 40개가 넘는 외부 서비스가 나열되어 있습니다.",
          "**예약 작업과 Cowork.** 문서는 일정에 따라 실행되는 에이전트 작업과, 컴퓨터의 폴더를 에이전트에 맡겨 파일을 읽고 편집하고 셸 명령을 실행하게 하는 Cowork를 설명합니다.",
          "**Chrome 가져오기.** 시작 안내서에 따르면 Chrome에서 북마크, 방문 기록, 비밀번호, 확장을 가져올 수 있습니다.",
          "**현재 기반.** 0.51.0은 Chromium 155로 올라갔고, 0.50.3은 에이전트 화면을 새로 설계하면서 음성 입력을 제거했습니다."
        ],
        "note": "MCP 문서는 MCP URL에 접근할 수 있는 사람은 로그인한 모든 계정을 포함해 브라우저를 완전히 제어할 수 있다고 경고하며, 서버는 127.0.0.1에서만 수신 대기한다고 밝힙니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개인정보 처리방침에 따르면 방문 기록, 쿠키, 방문한 URL은 사용자 컴퓨터에 로컬로 저장됩니다.** 처리방침은 선택형 클라우드 동기화를 설명하지만, 0.51.0 릴리스 노트는 로그인과 동기화 화면을 제거했고 BrowserOS 계정이 필요 없다고 밝힙니다. 처리방침은 또한 이름, 이메일 주소, 제품 이용 정보를 수집하며 Segment, Mixpanel, June, Airtable을 사용한다고 적고 있습니다.",
          "**자체 키를 쓰는 경우 BrowserOS는 프롬프트와 답변 내용을 가로채거나 저장하거나 기록하지 않으며 요청은 선택한 제공업체로 간다고 처리방침은 설명합니다.** Ollama나 LM Studio 같은 로컬 모델에서는 데이터가 기기를 벗어나지 않는다고 합니다. 처리방침에는 기본 AI 제공업체 설명이 남아 있지만 0.51.0 노트는 중단되었다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제조사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 처리방침은 2026년 3월 13일자로 현재 버전보다 오래되었고, BrowserOS 브라우저만 다루며 BrowserOS neo는 포함하지 않습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**로컬 모델을 직접 만져 보고 싶은 사용자**: Ollama나 LM Studio가 설정에 내장된 Chromium 브라우저를 원하는 분.",
          "**확장 사용자**: Chrome 설정을 가져오고 Manifest V3 확장을 실행하는 Chromium 브라우저를 원하는 분.",
          "**Claude Code 사용자**: 로컬 MCP 서버를 통해 에이전트가 제어할 수 있는 브라우저를 원하고, 그에 따른 접근 권한을 받아들일 수 있는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**성능과 안정성.** 속도, 메모리 사용량, 충돌, 로컬 모델에서의 답변 품질은 테스트하지 않았습니다.",
          "**에이전트 모드.** 클라우드 모델이든 다른 모델이든, 작업을 얼마나 안정적으로 끝내는지는 테스트하지 않았습니다.",
          "**문서의 최신성.** 변경 내역, 개인정보 처리방침, 일부 문서는 0.51.0보다 오래되어 제거된 기능을 여전히 언급합니다. 원본 브라우저가 neo와 함께 얼마나 유지될지에 대한 언급은 찾지 못했습니다.",
          "**서명과 체크섬.** 설치 프로그램의 서명이나 체크섬은 확인하지 않았습니다.",
          "**로컬 에이전트 표현.** 문서는 BrowserOS가 \"AI 에이전트를 사용자의 컴퓨터에서 로컬로 실행한다\"고 설명하면서도 에이전트 모드에는 클라우드 모델을 권장합니다. 따라서 기기에서 무엇이 실행되는지는 선택하는 제공업체에 따라 달라집니다.",
          "**실제 광고 차단 효과.** BrowserOS에서 uBlock Origin Lite가 광고를 얼마나 잘 막는지는 시험하지 않았습니다."
        ]
      },
      "vsNeo": {
        "id": "browseros-vs-neo",
        "title": "BrowserOS와 BrowserOS neo의 차이",
        "columns": [
          "항목",
          "BrowserOS",
          "BrowserOS neo"
        ],
        "rows": [
          {
            "항목": "대상",
            "BrowserOS": "에이전트가 내장된 사용자용",
            "BrowserOS neo": "Claude Code, Codex 같은 AI 에이전트"
          },
          {
            "항목": "최신 버전",
            "BrowserOS": "0.51.0 (2026년 10월 5일)",
            "BrowserOS neo": "0.52.1.1 (2026년 11월 1일)"
          },
          {
            "항목": "최소 macOS",
            "BrowserOS": "13 이상",
            "BrowserOS neo": "12 이상"
          },
          {
            "항목": "AI",
            "BrowserOS": "내 제공업체, 구독 또는 로컬 모델",
            "BrowserOS neo": "MCP로 연결한 에이전트"
          },
          {
            "항목": "라이선스",
            "BrowserOS": "AGPL-3.0",
            "BrowserOS neo": "AGPL-3.0"
          }
        ],
        "note": "출처: 제조사 다운로드 페이지와 GitHub. PromptQuorum은 두 브라우저 모두 시험하지 않았습니다. neo는 문서에 별도의 개인정보 페이지가 있습니다."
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
            "앱": "[LastBrowser](/ko/power-local-llm/lastbrowser-review)",
            "플랫폼": "Windows, Linux는 미리보기",
            "가격 / 라이선스": "개인 사용 무료 / GPL-3.0",
            "핵심 차이": "Electron 기반 브라우저로 Ollama를 쓸 수 있는 Sidekick 사이드바 제공. macOS 버전 없음"
          },
          {
            "앱": "[Page Assist](/ko/local-llms/page-assist-review)",
            "플랫폼": "Chrome 및 Firefox 확장 프로그램",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "이미 쓰는 브라우저에 추가하는 사이드바 확장 프로그램. Ollama와 함께 작동"
          }
        ],
        "note": "선택하기 전에 각 앱의 최신 가격, 라이선스, 플랫폼을 해당 앱의 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "BrowserOS neo는 같은 제품입니까?",
            "a": "아닙니다. BrowserOS neo는 AI 코딩 에이전트를 위한 별도의 브라우저입니다. AI 제공업체 키는 직접 준비해야 하며 자체 개인정보 처리방침이 있습니다. 이 리뷰는 원본 BrowserOS만 다룹니다."
          },
          {
            "q": "문서에는 어떤 로컬 모델이 나와 있습니까?",
            "a": "입문용 Qwen3 4B 외에 표에는 Ministral 3 3B(2.99 GB), DeepSeek-R1 증류 모델 두 가지(4.68 GB와 4.92 GB), gpt-oss-20b(12.11 GB), Magistral Small(13.28 GB), Devstral Small 2(14.12 GB), gpt-oss-120b(63.39 GB)가 나와 있습니다."
          },
          {
            "q": "BrowserOS의 최신 버전은 무엇입니까?",
            "a": "2026년 10월 5일 GitHub에 공개된 0.51.0입니다. 변경 내역 페이지는 아직 0.46.0에서 끝나므로 [GitHub 릴리스](https://github.com/browseros-ai/BrowserOS/releases)에서 neo나 확장 빌드가 아니라 BrowserOS와 버전 번호가 붙은 항목을 확인하십시오."
          },
          {
            "q": "BrowserOS에 내장 AI 모델이 있습니까? 계정이 필요합니까?",
            "a": "0.51.0부터는 둘 다 아닙니다. 릴리스 노트에 따르면 내장 모델은 중단되었고 BrowserOS 계정은 필요 없습니다. 대화하기 전에 AI 설정에서 LLM 제공업체나 코딩 에이전트를 연결합니다."
          },
          {
            "q": "BrowserOS에서 uBlock Origin이 동작합니까?",
            "a": "시작 안내서에 따르면 BrowserOS는 Manifest V3 확장을 실행하므로 전체 버전의 uBlock Origin은 동작하지 않으며, 대신 uBlock Origin Lite를 권장합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "BrowserOS는 Mac, Windows, Linux용 AGPL-3.0 무료 Chromium 브라우저로, 채팅 모드에서 로컬 Ollama나 LM Studio 모델을 연결하고 로컬 MCP 서버를 제공합니다. 반면 내장 모델은 사라졌고, 문서는 로컬 모델이 에이전트 모드에는 아직 부족하다고 하며, 일부 문서와 개인정보 처리방침은 0.51.0을 따라가지 못합니다. 처리방침에는 여러 분석 서비스가 나열되어 있고, 속도, 안정성, 답변 품질은 시험하지 않았습니다. 이미 Ollama나 LM Studio를 쓰면서 AI 브라우저를 써 보려는 분에게 맞습니다. 문서는 증거가 아닌 제조사의 설명으로 받아들이십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[BrowserOS 웹사이트](https://browseros.com) — 제품 개요. 현재는 BrowserOS neo가 중심입니다.",
          "[BrowserOS 다운로드 페이지](https://browseros.com/download) — neo와 원본 BrowserOS 다운로드.",
          "[BrowserOS 0.51.0 릴리스](https://github.com/browseros-ai/BrowserOS/releases/tag/v0.51.0) — 날짜, 변경 사항, 설치 파일.",
          "[BrowserOS 문서, 빠른 시작](https://docs.browseros.com/browseros/index.md) — 모드, Homebrew 설치, macOS 요구 사항.",
          "[BrowserOS 문서, 시작 안내](https://docs.browseros.com/browseros/onboarding.md) — Chrome 가져오기와 uBlock Origin Lite.",
          "[BrowserOS 문서, 로컬 모델](https://docs.browseros.com/browseros/features/local-models.md) — Ollama와 LM Studio 설정, RAM 구간, 모델 목록.",
          "[BrowserOS 문서, 자체 LLM 사용](https://docs.browseros.com/browseros/features/bring-your-own-llm.md) — 지원 제공업체.",
          "[BrowserOS 문서, MCP 클라이언트](https://docs.browseros.com/browseros/features/use-with-claude-code.md) — 내장 MCP 서버.",
          "[BrowserOS 문서, 예약 작업](https://docs.browseros.com/browseros/features/scheduled-tasks.md) — 반복 에이전트 작업.",
          "[BrowserOS 문서, Cowork](https://docs.browseros.com/browseros/features/cowork.md) — 로컬 폴더 접근.",
          "[BrowserOS 변경 내역](https://docs.browseros.com/browseros/changelog.md) — 0.46.0까지의 기록.",
          "[BrowserOS 개인정보 처리방침](https://browseros.com/privacy/) — 데이터 흐름과 분석 서비스, 2026년 3월 13일자.",
          "[GitHub의 BrowserOS](https://github.com/browseros-ai/BrowserOS) — 저장소, 라이선스, 릴리스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LastBrowser 리뷰](/ko/power-local-llm/lastbrowser-review) — Ollama를 쓸 수 있는 Sidekick 사이드바가 있는 Windows용 AI 브라우저.",
          "[Page Assist 리뷰](/ko/local-llms/page-assist-review) — Ollama와 함께 작동하는 브라우저 확장 프로그램 사이드바.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.",
          "[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 에이전트가 내 브라우저에서 직접 클릭하고 입력하는 Chrome·Edge용 무료 오픈소스 확장으로, 클라우드 모델이나 로컬 Ollama·LM Studio 모델을 쓸 수 있습니다."
        ]
      }
    }
  },
}
