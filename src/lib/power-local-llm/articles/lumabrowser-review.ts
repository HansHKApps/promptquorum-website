// LumaBrowser Review: What Its Agents Can See in Your Tabs
// Slug: lumabrowser-review
// Companion to: browseros-review, nanobrowser-review, jan-review, lm-studio-review
// Sources (all read 2026-12-25, no hands-on testing): lumabyte.com (home, /getting-started, /privacy, /terms), the amurgola/LumaBrowser README and its 2.3.12 release
// (published 2026-12-25, asset list). robots.txt of lumabyte.com allows ClaudeBot and other agents.
// HQ US: privacy policy "We're a US limited liability company"; terms name an Ohio limited liability company. No prices: the app is free, so no currency figures in any block.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://lumabyte.com",
    nugget: {
      angle: "fit check before download",
      fact: "The README says LumaBrowser reads your hardware and puts a fit badge and a predicted speed on every model before you download it.",
      sourceUrl: "https://github.com/amurgola/LumaBrowser#first-run",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "LumaBrowser Review: See If a Model Fits Before You Download",
    seoTitle: "LumaBrowser Review: Model Fit Check Before Download",
    intro: "LumaBrowser is a free, AGPL-licensed desktop browser for Windows, macOS and Linux that runs language, image, video and voice models on your own computer and can let agents work in the tabs you are signed in to. It is owned by Lumabyte, LLC, an Ohio company. This review covers setup, hardware, privacy, common mistakes and alternatives, based on the official site, the README and the 2.3.15 release.",
    metaDescription: "LumaBrowser shows if a model fits your GPU before you download it, then runs it in a free AGPL browser. Setup, privacy, agent access and alternatives.",
    twitterDescription: "A free AGPL browser that rates each local model for your graphics card before the download. Setup, privacy, agent access and alternatives.",
    audience: "People who want to know what LumaBrowser runs on their own computer, what a connected agent can see and what leaves the machine.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LumaBrowser review",
    targetKeywords: [
      "lumabrowser review",
      "lumabrowser local ai",
      "local ai browser",
      "browser agent mcp",
      "lumabrowser privacy",
      "lumabrowser agpl",
      "llama.cpp browser"
    ],
    current_hardware_mentioned: [
      "Mac with Apple Silicon",
      "Windows PC with NVIDIA, AMD or Intel GPU",
      "Linux PC"
    ],
    leadAnswerBlock: "**Per its README, LumaBrowser reads your hardware and shows whether a model fits, and how fast it is predicted to run, before you download it.** It is a free AGPL browser that runs local language, image and voice models (version 2.3.15, published 30 December 2026). Anything a connected agent can see in your browser, the model behind it can see, so connect only agents you trust. Per the README, chats and files stay on your computer unless you choose a cloud model, while a usage ping and an update check go to the maker by default.",
    quickAnswerTop: {
      en: {
        question: "Does LumaBrowser keep everything on my computer?",
        answer: "Per the maker, your browsing, chats, models, generated media and files stay on your machine, and nothing you type into a chat is sent anywhere unless you choose a cloud model. A usage ping every five minutes and an update check go to lumabyte.com by default and can be turned off in Settings. Before a download, the app also shows whether a model fits your graphics card.",
        bullets: [
          "Runs on Windows (x64 and Arm64), macOS with Apple Silicon and Linux.",
          "Free and open source under the AGPL-3.0-or-later; a commercial license is offered separately.",
          "Agent connections over MCP, WebDriver and CDP give a model access to your browser.",
          "Model speed depends on your graphics card; the app shows a fit estimate before download, per the maker."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install LumaBrowser",
        anchor: "before-you-install"
      },
      {
        label: "What Is LumaBrowser?",
        anchor: "what-is-lumabrowser"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "What You Need",
        anchor: "requirements"
      },
      {
        label: "How to Set Up LumaBrowser",
        anchor: "setup"
      },
      {
        label: "LumaBrowser Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "Privacy and Network Use",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LumaBrowser is a free desktop browser that bundles local model runtimes, chat, image and voice tools and a way to connect outside agents."
          },
          {
            type: "plain-terms",
            text: "You download a model sized for your hardware, chat with it or let an agent browse for you, and you can point tools such as Claude Code or Playwright at it; the maker says nothing leaves the machine unless you choose a cloud model."
          }
        ],
        items: [
          "Maintenance: release 2.3.15 was published on 30 December 2026.",
          "License: AGPL-3.0-or-later per the README; Lumabyte, LLC offers a commercial license for private modifications.",
          "Installers: the getting-started page describes a Windows SmartScreen prompt and a macOS developer-not-verified prompt; Mac builds are for Apple Silicon only.",
          "Maker: Lumabyte, LLC, an Ohio company per the README and the terms page."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested. This review rests on the official site, privacy page, README and release page, read on 1 January 2027; statements on privacy and speed are the maker’s own."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install LumaBrowser",
        content: "**LumaBrowser can hand an agent your signed-in browser, so decide which agents you connect before you turn any of the connections on.**",
        items: [
          "The [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) warns that anything an MCP, WebDriver or CDP client can see, the model behind it can see, and that its REST API on port 3000 needs no key by default in Docker.",
          "Known limits: per the maker, a usage ping with version, platform and machine id goes to lumabyte.com every five minutes by default, Mac builds need Apple Silicon, and image generation on a Mac runs on the CPU.",
          "Be careful: the README lists voice cloning among its voice features and gives no consent guidance, so clone only a voice you have the right to use.",
          "Alternatives: [BrowserOS](/power-local-llm/browseros-review), [Nanobrowser](/power-local-llm/nanobrowser-review) or [Jan](/power-local-llm/jan-review)."
        ]
      },
      overview: {
        id: "what-is-lumabrowser",
        title: "What Is LumaBrowser?",
        content: [
          "**LumaBrowser is a Chromium-based desktop browser that bundles runtimes for local language, image, video and voice models, a chat with web browsing and agents that work in your tabs.** Per the [official site](https://lumabyte.com), it aims to replace a separate model server, chat interface, image tool and voice stack with one app.",
          "It also exposes a local OpenAI- and Anthropic-compatible API, a command-line tool and connections for outside agents over MCP, ACP, WebDriver and CDP. The code lives at [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        itemHeadings: true,
        content: [
          "**LumaBrowser is downloaded from the GitHub release page or started with a single terminal command; the Windows, Mac and Linux files are listed below.**"
        ],
        columns: [
          "System",
          "Download"
        ],
        rows: [
          {
            System: "Windows (x64)",
            Download: "[LumaBrowser.Setup.2.3.15.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15.exe)"
          },
          {
            System: "Windows (Arm64)",
            Download: "[LumaBrowser.Setup.2.3.15-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15-arm64.exe)"
          },
          {
            System: "Windows (portable)",
            Download: "[LumaBrowser-2.3.15-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-portable.exe)"
          },
          {
            System: "Mac, Apple Silicon",
            Download: "[LumaBrowser-2.3.15-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.dmg)"
          },
          {
            System: "Linux (x64)",
            Download: "[LumaBrowser-2.3.15.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15.AppImage)"
          },
          {
            System: "Linux (arm64)",
            Download: "[LumaBrowser-2.3.15-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.AppImage)"
          },
          {
            System: "Terminal (Node 18 or newer)",
            Download: "npx lumabrowser start (command from the README)"
          },
          {
            System: "Website",
            Download: "[lumabyte.com](https://lumabyte.com)"
          },
          {
            System: "Privacy policy",
            Download: "[lumabyte.com/privacy](https://lumabyte.com/privacy)"
          },
          {
            System: "Source code",
            Download: "[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)"
          },
          {
            System: "Price and license",
            Download: "Free; AGPL-3.0-or-later, commercial license on request"
          }
        ],
        note: "Version reviewed: 2.3.15, published on 30 December 2026 per the GitHub release page. The getting-started page, read on 1 January 2027, still showed version 2.2.6 in its file names, so take the file from the latest GitHub release. It says Windows may show a \"Windows protected your PC\" SmartScreen box (More info, then Run anyway) and macOS may say the developer cannot be verified (right-click, Open)."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "What You Need",
        content: [
          "**LumaBrowser needs Windows, an Apple Silicon Mac or Linux, and the maker sorts hardware into three tiers by video memory.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Operating system",
            "What the sources say": "Windows x64 or Arm64, macOS on Apple Silicon (M1 or later), Linux x64 or arm64 AppImage"
          },
          {
            Item: "Laptop tier",
            "What the sources say": "Under 8 GB video memory or no GPU: small language models, speech and voices"
          },
          {
            Item: "Gaming tier",
            "What the sources say": "8 to 24 GB: mid-size language models and image generation"
          },
          {
            Item: "High-end tier",
            "What the sources say": "24 GB or more, or a Mac with 32 GB+: large models and video; music needs about 34 GB"
          },
          {
            Item: "GPU support",
            "What the sources say": "NVIDIA, AMD, Intel, Qualcomm Adreno and Apple Silicon; CPU builds of every runtime"
          },
          {
            Item: "Disk",
            "What the sources say": "Installer about 160 MB per the getting-started page; each model is extra"
          }
        ],
        note: "Tiers follow your largest single card, per the README. Mac image generation runs on the CPU, so pictures take longer than on a gaming graphics card."
      },
      setup: {
        id: "setup",
        title: "How to Set Up LumaBrowser",
        content: [
          "**The order follows the README and the [getting-started page](https://lumabyte.com/getting-started).**"
        ],
        numberedItems: [
          "Download the file for your system from the [latest GitHub release](https://github.com/amurgola/LumaBrowser/releases/latest), or run `npx lumabrowser start` with Node 18 or newer.",
          "Open the app. In the setup wizard, pick \"Chat privately\" unless you need images or agents.",
          "Check the proposed model, its download size and the free disk space, then click \"Set it up\".",
          "Send a first message. The first reply takes a few extra seconds while the model loads.",
          "Optional: open Models to try others, or link models you already have in LM Studio, Ollama or the Hugging Face cache."
        ]
      },
      usage: {
        id: "usage",
        title: "LumaBrowser Usage Examples",
        items: [
          "**Web research in chat.** The README example: \"Search the web for the latest llama.cpp release and tell me in a few bullets what changed.\"",
          "**A browser for coding agents.** Settings > Editors & agents writes the MCP setup for Claude Code, Codex, Cline or OpenCode.",
          "**Local API for your own code.** An OpenAI- and Anthropic-compatible API listens on 127.0.0.1:8317 once you turn it on."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Picking a model that is too big.** The getting-started page says slow replies on a gaming card usually mean the model spills into system memory.",
          "**Missing Linux libraries.** On Ubuntu 24.04 the page lists `sudo apt install libfuse2t64 libnspr4 libnss3 libasound2t64 libgomp1` before first start.",
          "**Exposing port 3000 without a key.** The README says to set an API key under Settings > API & MCP first, and to connect only agents you trust.",
          "**Leaving models behind after uninstalling.** Delete the models folder shown in Settings as a second step."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        items: [
          "**Local models.** llama.cpp and MLX runtimes; a fit badge and predicted speed appear on each model before download, and models already in LM Studio, Ollama or the Hugging Face cache can be linked.",
          "**Images, video, music and voice.** Image, video and music generation, speech to text, text to speech and voice cloning; the README lists no consent guidance for cloning.",
          "**Agents and coding.** Named agents, a coding agent that also runs in a terminal and editor, and connections for Claude Code, Codex, Cline and OpenCode from Settings.",
          "**Computer use.** The agent can operate other apps on your desktop and, per the README, always asks before a password field or a checkout.",
          "**Local API.** An OpenAI- and Anthropic-compatible API on 127.0.0.1:8317, and WebDriver and CDP ports, all off by default."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Network Use",
        content: [
          "**The README says your browsing, chats, models, generated media and files stay on your machine, and nothing you type into a chat is sent anywhere unless you choose a cloud model.** It lists what does go out: a usage ping (version, platform and machine id, every five minutes) and an update check to lumabyte.com, both on by default.",
          "Other connections happen on use: extension downloads to Google, CivitAI searches and downloads, ad-block lists, runtimes and models from their hosts. The ping and the update check can be turned off in Settings, and the README says no feature depends on the ping."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements. What a cloud model provider keeps is governed by that provider’s own terms. No independent security audit was found."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Users who want models, chat and a browser in one app** and have a graphics card or Apple Silicon Mac that fits the tiers.",
          "**Developers who want a local browser for their coding agents** and will keep the connection ports on localhost.",
          "**Anyone who reads the agent-access and data-sent lists first,** because connected agents see the same tabs you do."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[BrowserOS](/power-local-llm/browseros-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Chromium AI browser whose Chat Mode can use local Ollama or LM Studio models"
          },
          {
            App: "[Nanobrowser](/power-local-llm/nanobrowser-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Chrome and Edge extension agent in a side panel; no bundled model"
          },
          {
            App: "[Jan](/power-local-llm/jan-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache 2.0 variant",
            "Key difference": "Offline chat app with its own engine; not a web browser"
          },
          {
            App: "[LM Studio](/power-local-llm/lm-studio-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / proprietary",
            "Key difference": "Model browser and local server with a polished GUI; closed source"
          }
        ],
        note: "Competitor details change often; confirm each app's current price, license and platforms on its own listing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can an agent see the sites I am signed in to?",
            a: "Per the README, yes if you connect one: anything an MCP, WebDriver or CDP client can see, the model behind it can see. The README advises connecting only agents you trust and keeping the ports on localhost, and says saved passwords are never shown to a model."
          },
          {
            q: "What does LumaBrowser send to the maker?",
            a: "The README lists a usage ping (version, platform and machine id, every five minutes) and an update check, both on by default and switchable in Settings."
          },
          {
            q: "Does it run on an Intel Mac?",
            a: "The README and the getting-started page list Mac downloads only for Apple Silicon (M1 or later)."
          },
          {
            q: "Can a company use it?",
            a: "The README says running unmodified official builds, including inside a company, needs nothing more; publishing modified versions, or running them for others over a network, falls under the AGPL, and a commercial license is available. Check the license text for your case."
          },
          {
            q: "What is the latest version of LumaBrowser?",
            a: "The latest release on GitHub is [2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15), published on 30 December 2026. Checked on 1 January 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "LumaBrowser is a free, open-source browser that puts local language, image and voice models, chat and agent connections in one app, with a published list of what leaves the machine. Against that, a usage ping is on by default, connected agents see your signed-in tabs, Mac builds need Apple Silicon and the project is a few months old with a download page that lags the release. It suits people who will read the agent-access warning and the data list first; readers who want a narrower tool can compare [Jan](/power-local-llm/jan-review) or [Nanobrowser](/power-local-llm/nanobrowser-review)."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[LumaBrowser website](https://lumabyte.com) — features, platforms, downloads and getting-started steps, checked 25 December 2026.",
          "[Privacy policy](https://lumabyte.com/privacy) — data practices and the company statement.",
          "[LumaBrowser on GitHub](https://github.com/amurgola/LumaBrowser) — README, hardware tiers, data-sent list and license.",
          "[2.3.15 release](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15) — release date and installer files."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[BrowserOS Review](/power-local-llm/browseros-review) — a Chromium AI browser with local chat models.",
          "[Nanobrowser Review](/power-local-llm/nanobrowser-review) — a browser agent in a side panel.",
          "[Jan Review](/power-local-llm/jan-review) — an offline chat app with its own engine.",
          "[LM Studio Review](/power-local-llm/lm-studio-review) — a model browser and local server.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "LumaBrowser Review: See If a Model Fits Before You Download",
      description: "LumaBrowser shows if a model fits your GPU before you download it, then runs it in a free AGPL browser. Setup, privacy, agent access and alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/lumabrowser-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "People evaluating a local AI browser that can run models and let agents use their tabs"
      },
      about: [
        {
          "@type": "Thing",
          name: "LumaBrowser"
        },
        {
          "@type": "Thing",
          name: "Local AI browser"
        },
        {
          "@type": "Thing",
          name: "llama.cpp"
        },
        {
          "@type": "Thing",
          name: "Model Context Protocol"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lumabrowser-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "LumaBrowser Review",
          item: "https://www.promptquorum.com/power-local-llm/lumabrowser-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "LumaBrowser im Überblick: Passt das Modell? Vor dem Download sehen",
    seoTitle: "LumaBrowser-Rezension: Modellcheck vor dem Download",
    intro: "LumaBrowser ist ein kostenloser Desktop-Browser unter AGPL für Windows, macOS und Linux, der Sprach-, Bild-, Video- und Stimmmodelle auf Ihrem Rechner ausführt und Agenten in Ihren angemeldeten Tabs arbeiten lassen kann. Er gehört der Lumabyte, LLC aus Ohio. Diese Rezension behandelt Einrichtung, Hardware, Datenschutz, häufige Fehler und Alternativen auf Basis der offiziellen Website, der README und des Releases 2.3.15.",
    metaDescription: "LumaBrowser zeigt vor dem Download, ob ein Modell zu Ihrer Grafikkarte passt. Einrichtung, Datenschutz, Agentenzugriff und Alternativen zum AGPL-Browser.",
    twitterDescription: "Ein kostenloser AGPL-Browser, der jedes lokale Modell vor dem Download für Ihre Grafikkarte bewertet. Einrichtung, Datenschutz und Alternativen.",
    audience: "Menschen, die wissen möchten, was LumaBrowser auf dem eigenen Rechner ausführt, was ein verbundener Agent sehen kann und was den Rechner verlässt.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LumaBrowser Rezension",
    targetKeywords: [
      "lumabrowser rezension",
      "lumabrowser lokale ki",
      "lokaler ki browser",
      "browser agent mcp",
      "lumabrowser datenschutz",
      "lumabrowser agpl",
      "llama.cpp browser"
    ],
    current_hardware_mentioned: [
      "Mac with Apple Silicon",
      "Windows PC with NVIDIA, AMD or Intel GPU",
      "Linux PC"
    ],
    leadAnswerBlock: "**Laut README liest LumaBrowser Ihre Hardware aus und zeigt schon vor dem Download, ob ein Modell passt und wie schnell es voraussichtlich läuft.** Der kostenlose AGPL-Browser führt lokale Sprach-, Bild- und Stimmmodelle aus (Version 2.3.15 vom 30. Dezember 2026). Das Modell hinter einem angebundenen Agenten sieht alles, was der Agent in Ihrem Browser sieht; binden Sie daher nur vertrauenswürdige Agenten an. Laut README bleiben Chats und Dateien auf Ihrem Rechner, solange Sie kein Cloud-Modell wählen; ein Nutzungs-Ping und eine Update-Prüfung gehen standardmäßig an den Hersteller.",
    quickAnswerTop: {
      de: {
        question: "Bleibt bei LumaBrowser alles auf meinem Rechner?",
        answer: "Laut Hersteller bleiben Browsing, Chats, Modelle, erzeugte Medien und Dateien auf Ihrem Rechner, und nichts, was Sie in einen Chat eingeben, wird gesendet, solange Sie kein Cloud-Modell wählen. Ein Nutzungs-Ping alle fünf Minuten und eine Update-Prüfung gehen standardmäßig an lumabyte.com und lassen sich in den Einstellungen abschalten. Vor einem Download zeigt die App außerdem, ob ein Modell zu Ihrer Grafikkarte passt.",
        bullets: [
          "Läuft unter Windows (x64 und Arm64), macOS mit Apple Silicon und Linux.",
          "Kostenlos und quelloffen unter der AGPL-3.0-or-later; eine kommerzielle Lizenz wird separat angeboten.",
          "Agenten-Verbindungen über MCP, WebDriver und CDP geben einem Modell Zugriff auf Ihren Browser.",
          "Die Modellgeschwindigkeit hängt von Ihrer Grafikkarte ab; laut Hersteller zeigt die App vor dem Download eine Eignungsschätzung."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie LumaBrowser installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist LumaBrowser?",
        anchor: "what-is-lumabrowser"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Das brauchen Sie",
        anchor: "requirements"
      },
      {
        label: "LumaBrowser einrichten",
        anchor: "setup"
      },
      {
        label: "Anwendungsbeispiele für LumaBrowser",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Datenschutz und Netzwerknutzung",
        anchor: "privacy"
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LumaBrowser ist ein kostenloser Desktop-Browser, der lokale Modell-Laufzeiten, Chat, Bild- und Stimmwerkzeuge und eine Anbindung externer Agenten bündelt."
          },
          {
            type: "plain-terms",
            text: "Sie laden ein zu Ihrer Hardware passendes Modell, chatten damit oder lassen einen Agenten für sich surfen und können Werkzeuge wie Claude Code oder Playwright anbinden; laut Hersteller verlässt nichts den Rechner, solange Sie kein Cloud-Modell wählen."
          }
        ],
        items: [
          "Pflege: Release 2.3.15 erschien am 30. Dezember 2026.",
          "Lizenz: laut README AGPL-3.0-or-later; Lumabyte, LLC bietet für private Änderungen eine kommerzielle Lizenz an.",
          "Installer: Die Einstieg-Seite beschreibt eine SmartScreen-Meldung unter Windows und eine Meldung zum nicht verifizierten Entwickler unter macOS; Mac-Builds gibt es nur für Apple Silicon.",
          "Hersteller: Lumabyte, LLC, ein Unternehmen aus Ohio laut README und Nutzungsbedingungen."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst ausprobiert. Die Rezension stützt sich auf Website, Datenschutzseite, README und Release-Seite, gelesen am 1. Januar 2027; Angaben zu Datenschutz und Tempo stammen vom Hersteller."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie LumaBrowser installieren",
        content: "**LumaBrowser kann einem Agenten Ihren angemeldeten Browser überlassen; entscheiden Sie daher, welche Agenten Sie anbinden, bevor Sie eine Verbindung einschalten.**",
        items: [
          "Die [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) warnt, dass das Modell hinter einem MCP-, WebDriver- oder CDP-Client alles sehen kann, was dieser sieht, und dass die REST-API auf Port 3000 in Docker standardmäßig keinen Schlüssel verlangt.",
          "Bekannte Grenzen: Laut Hersteller geht standardmäßig alle fünf Minuten ein Nutzungs-Ping mit Version, Plattform und Geräte-ID an lumabyte.com, Mac-Builds brauchen Apple Silicon, und die Bilderzeugung läuft auf dem Mac auf der CPU.",
          "Vorsicht: Die README nennt Stimmklonen unter den Sprachfunktionen und gibt keine Hinweise zur Einwilligung; klonen Sie daher nur eine Stimme, deren Nutzung Ihnen erlaubt ist.",
          "Alternativen: [BrowserOS](/de/power-local-llm/browseros-review), [Nanobrowser](/de/power-local-llm/nanobrowser-review) oder [Jan](/de/power-local-llm/jan-review)."
        ]
      },
      overview: {
        id: "what-is-lumabrowser",
        title: "Was ist LumaBrowser?",
        content: [
          "**LumaBrowser ist ein Desktop-Browser auf Chromium-Basis, der Laufzeiten für lokale Sprach-, Bild-, Video- und Stimmmodelle, einen Chat mit Websuche und Agenten bündelt, die in Ihren Tabs arbeiten.** Laut [offizieller Website](https://lumabyte.com) soll er einen separaten Modellserver, eine Chat-Oberfläche, ein Bildwerkzeug und einen Sprachstack durch eine App ersetzen.",
          "Er stellt außerdem eine lokale, zu OpenAI und Anthropic kompatible API, ein Kommandozeilenwerkzeug und Verbindungen für externe Agenten über MCP, ACP, WebDriver und CDP bereit. Der Code liegt unter [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        itemHeadings: true,
        content: [
          "**LumaBrowser wird von der GitHub-Release-Seite geladen oder mit einem einzigen Terminal-Befehl gestartet; die Dateien für Windows, Mac und Linux stehen unten.**"
        ],
        columns: [
          "System",
          "Download"
        ],
        rows: [
          {
            System: "Windows (x64)",
            Download: "[LumaBrowser.Setup.2.3.15.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15.exe)"
          },
          {
            System: "Windows (Arm64)",
            Download: "[LumaBrowser.Setup.2.3.15-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15-arm64.exe)"
          },
          {
            System: "Windows (portabel)",
            Download: "[LumaBrowser-2.3.15-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-portable.exe)"
          },
          {
            System: "Mac, Apple Silicon",
            Download: "[LumaBrowser-2.3.15-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.dmg)"
          },
          {
            System: "Linux (x64)",
            Download: "[LumaBrowser-2.3.15.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15.AppImage)"
          },
          {
            System: "Linux (arm64)",
            Download: "[LumaBrowser-2.3.15-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.AppImage)"
          },
          {
            System: "Terminal (Node 18 oder neuer)",
            Download: "npx lumabrowser start (Befehl aus der README)"
          },
          {
            System: "Website",
            Download: "[lumabyte.com](https://lumabyte.com)"
          },
          {
            System: "Datenschutzerklärung",
            Download: "[lumabyte.com/privacy](https://lumabyte.com/privacy)"
          },
          {
            System: "Quellcode",
            Download: "[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)"
          },
          {
            System: "Preis und Lizenz",
            Download: "Kostenlos; AGPL-3.0-or-later, kommerzielle Lizenz auf Anfrage"
          }
        ],
        note: "Besprochene Version: 2.3.15, laut GitHub-Release-Seite am 30. Dezember 2026 veröffentlicht. Die Einstieg-Seite zeigte am 1. Januar 2027 in den Dateinamen noch Version 2.2.6; laden Sie die Datei daher aus dem neuesten GitHub-Release. Laut der Seite kann Windows die SmartScreen-Meldung „Windows protected your PC“ zeigen (More info, dann Run anyway), und macOS kann den Entwickler als nicht verifiziert melden (Rechtsklick, Öffnen)."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Das brauchen Sie",
        content: [
          "**LumaBrowser braucht Windows, einen Mac mit Apple Silicon oder Linux, und der Hersteller teilt die Hardware nach Grafikspeicher in drei Stufen ein.**"
        ],
        columns: [
          "Posten",
          "Was die Quellen sagen"
        ],
        rows: [
          {
            Posten: "Betriebssystem",
            "Was die Quellen sagen": "Windows x64 oder Arm64, macOS mit Apple Silicon (M1 oder neuer), Linux x64 oder arm64 als AppImage"
          },
          {
            Posten: "Laptop-Stufe",
            "Was die Quellen sagen": "Unter 8 GB Grafikspeicher oder keine GPU: kleine Sprachmodelle, Sprache und Stimmen"
          },
          {
            Posten: "Gaming-Stufe",
            "Was die Quellen sagen": "8 bis 24 GB: mittelgroße Sprachmodelle und Bilderzeugung"
          },
          {
            Posten: "High-End-Stufe",
            "Was die Quellen sagen": "24 GB oder mehr, oder ein Mac mit 32 GB+: große Modelle und Video; Musik braucht etwa 34 GB"
          },
          {
            Posten: "GPU-Unterstützung",
            "Was die Quellen sagen": "NVIDIA, AMD, Intel, Qualcomm Adreno und Apple Silicon; CPU-Builds jeder Laufzeit"
          },
          {
            Posten: "Speicherplatz",
            "Was die Quellen sagen": "Installer etwa 160 MB laut Einstieg-Seite; jedes Modell kommt hinzu"
          }
        ],
        note: "Die Stufen richten sich laut README nach Ihrer größten einzelnen Karte. Die Bilderzeugung läuft auf dem Mac auf der CPU, Bilder dauern daher länger als auf einer Gaming-Grafikkarte."
      },
      setup: {
        id: "setup",
        title: "LumaBrowser einrichten",
        content: [
          "**Die Reihenfolge folgt der README und der [Einstieg-Seite](https://lumabyte.com/getting-started).**"
        ],
        numberedItems: [
          "Laden Sie die Datei für Ihr System aus dem [neuesten GitHub-Release](https://github.com/amurgola/LumaBrowser/releases/latest) oder starten Sie `npx lumabrowser start` mit Node 18 oder neuer.",
          "Öffnen Sie die App und wählen Sie im Assistenten „Chat privately“, sofern Sie keine Bilder oder Agenten brauchen.",
          "Prüfen Sie vorgeschlagenes Modell, Downloadgröße und freien Speicherplatz und klicken Sie auf „Set it up“.",
          "Senden Sie eine erste Nachricht. Die erste Antwort braucht einige Sekunden länger, während das Modell lädt.",
          "Optional: Unter Models weitere Modelle ausprobieren oder vorhandene aus LM Studio, Ollama oder dem Hugging-Face-Cache verknüpfen."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele für LumaBrowser",
        items: [
          "**Webrecherche im Chat.** Beispiel aus der README: „Search the web for the latest llama.cpp release and tell me in a few bullets what changed.“",
          "**Browser für Coding-Agenten.** Unter Settings > Editors & agents wird die MCP-Einrichtung für Claude Code, Codex, Cline oder OpenCode geschrieben.",
          "**Lokale API für eigenen Code.** Eine OpenAI- und Anthropic-kompatible API läuft auf 127.0.0.1:8317, sobald Sie sie einschalten."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ein zu großes Modell wählen.** Laut Einstieg-Seite bedeuten langsame Antworten auf einer Gaming-Karte meist, dass das Modell in den Arbeitsspeicher ausweicht.",
          "**Fehlende Linux-Bibliotheken.** Für Ubuntu 24.04 nennt die Seite vor dem ersten Start `sudo apt install libfuse2t64 libnspr4 libnss3 libasound2t64 libgomp1`.",
          "**Port 3000 ohne Schlüssel öffnen.** Laut README zuerst unter Settings > API & MCP einen API-Schlüssel setzen und nur vertrauenswürdige Agenten anbinden.",
          "**Modelle nach der Deinstallation vergessen.** Löschen Sie in einem zweiten Schritt den in den Einstellungen angezeigten Modellordner."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        items: [
          "**Lokale Modelle.** Laufzeiten für llama.cpp und MLX; vor dem Download erscheinen bei jedem Modell ein Eignungs-Badge und die erwartete Geschwindigkeit, und Modelle aus LM Studio, Ollama oder dem Hugging-Face-Cache lassen sich verknüpfen.",
          "**Bilder, Video, Musik und Stimme.** Bild-, Video- und Musikerzeugung, Spracherkennung, Sprachausgabe und Stimmklonen; die README nennt keine Hinweise zur Einwilligung beim Klonen.",
          "**Agenten und Programmieren.** Benannte Agenten, ein Coding-Agent, der auch im Terminal und im Editor läuft, und in den Einstellungen Verbindungen für Claude Code, Codex, Cline und OpenCode.",
          "**Computersteuerung.** Der Agent kann andere Apps auf Ihrem Desktop bedienen und fragt laut README vor einem Passwortfeld oder einem Bezahlvorgang immer nach.",
          "**Lokale API.** Eine zu OpenAI und Anthropic kompatible API auf 127.0.0.1:8317 sowie WebDriver- und CDP-Ports, alle standardmäßig aus."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Netzwerknutzung",
        content: [
          "**Die README sagt, Browsing, Chats, Modelle, erzeugte Medien und Dateien blieben auf Ihrem Rechner, und nichts, was Sie in einen Chat eingeben, werde gesendet, solange Sie kein Cloud-Modell wählen.** Sie listet auf, was hinausgeht: ein Nutzungs-Ping (Version, Plattform und Geräte-ID, alle fünf Minuten) und eine Update-Prüfung an lumabyte.com, beide standardmäßig aktiv.",
          "Weitere Verbindungen entstehen bei Nutzung: Erweiterungs-Downloads bei Google, CivitAI-Suchen und -Downloads, Werbeblocker-Listen, Laufzeiten und Modelle von ihren Hosts. Ping und Update-Prüfung lassen sich in den Einstellungen abschalten, und laut README hängt keine Funktion vom Ping ab."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Aussagen des Herstellers. Was ein Cloud-Modellanbieter speichert, richtet sich nach dessen eigenen Bedingungen. Ein unabhängiges Sicherheitsaudit wurde nicht gefunden."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Nutzer, die Modelle, Chat und Browser in einer App wollen** und eine Grafikkarte oder einen Apple-Silicon-Mac haben, die zu den Stufen passen.",
          "**Entwickler, die einen lokalen Browser für ihre Coding-Agenten suchen** und die Verbindungsports auf localhost halten.",
          "**Alle, die zuerst die Listen zu Agentenzugriff und gesendeten Daten lesen,** denn verbundene Agenten sehen dieselben Tabs wie Sie."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[BrowserOS](/de/power-local-llm/browseros-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            Hauptunterschied: "Chromium-KI-Browser, dessen Chat-Modus lokale Ollama- oder LM-Studio-Modelle nutzen kann"
          },
          {
            App: "[Nanobrowser](/de/power-local-llm/nanobrowser-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            Hauptunterschied: "Agent als Chrome- und Edge-Erweiterung in der Seitenleiste; kein mitgeliefertes Modell"
          },
          {
            App: "[Jan](/de/power-local-llm/jan-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0-Variante",
            Hauptunterschied: "Offline-Chat-App mit eigener Engine; kein Webbrowser"
          },
          {
            App: "[LM Studio](/de/power-local-llm/lm-studio-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / proprietär",
            Hauptunterschied: "Modellbrowser und lokaler Server mit ausgereifter Oberfläche; Closed Source"
          }
        ],
        note: "Wettbewerberdaten ändern sich häufig; prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Kann ein Agent die Seiten sehen, bei denen ich angemeldet bin?",
            a: "Laut README ja, wenn Sie einen anbinden: Das Modell hinter einem MCP-, WebDriver- oder CDP-Client sieht alles, was dieser sieht. Die README rät, nur vertrauenswürdige Agenten anzubinden und die Ports auf localhost zu halten, und sagt, gespeicherte Passwörter würden einem Modell nie gezeigt."
          },
          {
            q: "Was sendet LumaBrowser an den Hersteller?",
            a: "Die README nennt einen Nutzungs-Ping (Version, Plattform und Geräte-ID, alle fünf Minuten) und eine Update-Prüfung, beide standardmäßig aktiv und in den Einstellungen abschaltbar."
          },
          {
            q: "Läuft es auf einem Intel-Mac?",
            a: "README und Einstieg-Seite nennen Mac-Downloads nur für Apple Silicon (M1 oder neuer)."
          },
          {
            q: "Kann ein Unternehmen es nutzen?",
            a: "Laut README braucht der Betrieb unveränderter offizieller Builds, auch in einem Unternehmen, nichts weiter; veränderte Versionen zu veröffentlichen oder für andere über ein Netzwerk zu betreiben, fällt unter die AGPL, und eine kommerzielle Lizenz ist erhältlich. Prüfen Sie den Lizenztext für Ihren Fall."
          },
          {
            q: "Was ist die neueste Version von LumaBrowser?",
            a: "Das neueste Release auf GitHub ist [2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15), veröffentlicht am 30. Dezember 2026. Geprüft am 1. Januar 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "LumaBrowser ist ein kostenloser, quelloffener Browser, der lokale Sprach-, Bild- und Stimmmodelle, Chat und Agentenanbindung in einer App vereint und offenlegt, was den Rechner verlässt. Dagegen ist ein Nutzungs-Ping standardmäßig aktiv, verbundene Agenten sehen Ihre angemeldeten Tabs, Mac-Builds brauchen Apple Silicon, und das Projekt ist erst wenige Monate alt, mit einer Download-Seite, die dem Release hinterherhinkt. Er eignet sich für Menschen, die zuerst die Warnung zum Agentenzugriff und die Datenliste lesen; wer ein schlankeres Werkzeug möchte, kann [Jan](/de/power-local-llm/jan-review) oder [Nanobrowser](/de/power-local-llm/nanobrowser-review) vergleichen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[LumaBrowser-Website](https://lumabyte.com) — Funktionen, Plattformen, Downloads und Einstiegsschritte, geprüft am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://lumabyte.com/privacy) — Datenpraxis und Angaben zum Unternehmen.",
          "[LumaBrowser auf GitHub](https://github.com/amurgola/LumaBrowser) — README, Hardware-Stufen, Liste gesendeter Daten und Lizenz.",
          "[Release 2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15) — Veröffentlichungsdatum und Installer-Dateien."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[BrowserOS-Rezension](/de/power-local-llm/browseros-review) — ein Chromium-KI-Browser mit lokalen Chat-Modellen.",
          "[Nanobrowser-Rezension](/de/power-local-llm/nanobrowser-review) — ein Browser-Agent in der Seitenleiste.",
          "[Jan-Rezension](/de/power-local-llm/jan-review) — eine Offline-Chat-App mit eigener Engine.",
          "[LM-Studio-Rezension](/de/power-local-llm/lm-studio-review) — ein Modellbrowser und lokaler Server.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Avis LumaBrowser : savoir si un modèle passe avant de le télécharger",
    seoTitle: "Avis LumaBrowser : tester l’ajustement avant de charger",
    intro: "LumaBrowser est un navigateur de bureau gratuit sous licence AGPL pour Windows, macOS et Linux, qui exécute des modèles de langage, d’image, de vidéo et de voix sur votre ordinateur et peut laisser des agents travailler dans vos onglets connectés. Il appartient à Lumabyte, LLC, une société de l’Ohio. Cet avis couvre l’installation, le matériel, la confidentialité, les erreurs courantes et les alternatives, à partir du site officiel, du README et de la version 2.3.15.",
    metaDescription: "LumaBrowser indique avant le téléchargement si un modèle convient à votre carte graphique. Installation, confidentialité, accès des agents et alternatives.",
    twitterDescription: "Un navigateur AGPL gratuit qui évalue chaque modèle local pour votre carte graphique avant le téléchargement. Installation, confidentialité, alternatives.",
    audience: "Les personnes qui veulent savoir ce que LumaBrowser exécute sur leur ordinateur, ce qu’un agent connecté peut voir et ce qui quitte la machine.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis LumaBrowser",
    targetKeywords: [
      "avis lumabrowser",
      "lumabrowser ia locale",
      "navigateur ia local",
      "agent navigateur mcp",
      "lumabrowser confidentialité",
      "lumabrowser agpl",
      "navigateur llama.cpp"
    ],
    current_hardware_mentioned: [
      "Mac with Apple Silicon",
      "Windows PC with NVIDIA, AMD or Intel GPU",
      "Linux PC"
    ],
    leadAnswerBlock: "**Selon son README, LumaBrowser analyse votre matériel et indique avant le téléchargement si un modèle convient et à quelle vitesse il devrait tourner.** Ce navigateur AGPL gratuit exécute des modèles locaux de langage, d’image et de voix (version 2.3.15 du 30 décembre 2026). Tout ce qu’un agent connecté voit dans votre navigateur, le modèle derrière lui le voit aussi : ne connectez que des agents de confiance. Selon le README, discussions et fichiers restent sur votre machine sauf si vous choisissez un modèle cloud, tandis qu’un signal d’usage et une recherche de mise à jour vont à l’éditeur par défaut.",
    quickAnswerTop: {
      fr: {
        question: "LumaBrowser garde-t-il tout sur mon ordinateur ?",
        answer: "Selon l’éditeur, votre navigation, vos conversations, vos modèles, vos médias générés et vos fichiers restent sur votre machine, et rien de ce que vous saisissez dans une conversation n’est envoyé sauf si vous choisissez un modèle cloud. Un ping d’usage toutes les cinq minutes et une vérification de mise à jour partent par défaut vers lumabyte.com et peuvent être désactivés dans les réglages. Avant un téléchargement, l’application indique aussi si un modèle convient à votre carte graphique.",
        bullets: [
          "Fonctionne sous Windows (x64 et Arm64), macOS avec Apple Silicon et Linux.",
          "Gratuit et open source sous AGPL-3.0-or-later ; une licence commerciale est proposée séparément.",
          "Les connexions d’agents via MCP, WebDriver et CDP donnent à un modèle accès à votre navigateur.",
          "La vitesse dépend de votre carte graphique ; selon l’éditeur, l’application affiche une estimation d’adéquation avant le téléchargement."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer LumaBrowser",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que LumaBrowser ?",
        anchor: "what-is-lumabrowser"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Ce qu’il vous faut",
        anchor: "requirements"
      },
      {
        label: "Installer et configurer LumaBrowser",
        anchor: "setup"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Confidentialité et usage du réseau",
        anchor: "privacy"
      },
      {
        label: "À qui il s’adresse",
        anchor: "who-should-use"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Lectures associées",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LumaBrowser est un navigateur de bureau gratuit qui réunit des moteurs de modèles locaux, un chat, des outils d’image et de voix et un moyen de connecter des agents externes."
          },
          {
            type: "plain-terms",
            text: "Vous téléchargez un modèle adapté à votre matériel, vous discutez avec lui ou laissez un agent naviguer pour vous, et vous pouvez y brancher des outils comme Claude Code ou Playwright ; selon l’éditeur, rien ne quitte la machine sauf si vous choisissez un modèle cloud."
          }
        ],
        items: [
          "Maintenance : la version 2.3.15 a été publiée le 30 décembre 2026.",
          "Licence : AGPL-3.0-or-later selon le README ; Lumabyte, LLC propose une licence commerciale pour les modifications privées.",
          "Installateurs : la page de prise en main décrit une alerte SmartScreen sous Windows et une alerte de développeur non vérifié sous macOS ; les versions Mac ne sont fournies que pour Apple Silicon.",
          "Éditeur : Lumabyte, LLC, une société de l’Ohio selon le README et les conditions d’utilisation."
        ],
        callouts: [
          {
            type: "note",
            text: "Pas d’essai pratique de notre part. Cet avis repose sur le site officiel, la page de confidentialité, le README et la page des versions, lus le 1er janvier 2027 ; les affirmations sur la confidentialité et la vitesse sont celles de l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer LumaBrowser",
        content: "**LumaBrowser peut confier à un agent votre navigateur connecté ; décidez donc quels agents vous branchez avant d’activer la moindre connexion.**",
        items: [
          "Le [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) avertit que le modèle derrière un client MCP, WebDriver ou CDP voit tout ce que ce client voit, et que son API REST sur le port 3000 n’exige aucune clé par défaut dans Docker.",
          "Limites connues : selon l’éditeur, un ping d’usage avec version, plateforme et identifiant de machine part par défaut toutes les cinq minutes vers lumabyte.com, les versions Mac exigent Apple Silicon, et la génération d’images sur Mac s’exécute sur le processeur.",
          "Prudence : le README cite le clonage de voix parmi ses fonctions vocales sans donner de consigne sur le consentement ; ne clonez donc qu’une voix dont vous avez le droit de vous servir.",
          "Alternatives : [BrowserOS](/fr/power-local-llm/browseros-review), [Nanobrowser](/fr/power-local-llm/nanobrowser-review) ou [Jan](/fr/power-local-llm/jan-review)."
        ]
      },
      overview: {
        id: "what-is-lumabrowser",
        title: "Qu’est-ce que LumaBrowser ?",
        content: [
          "**LumaBrowser est un navigateur de bureau basé sur Chromium qui réunit des moteurs pour modèles locaux de langage, d’image, de vidéo et de voix, un chat avec navigation web et des agents qui travaillent dans vos onglets.** Selon le [site officiel](https://lumabyte.com), il vise à remplacer un serveur de modèles, une interface de chat, un outil d’image et une pile vocale séparés par une seule application.",
          "Il expose aussi une API locale compatible OpenAI et Anthropic, un outil en ligne de commande et des connexions pour agents externes via MCP, ACP, WebDriver et CDP. Le code se trouve sur [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        itemHeadings: true,
        content: [
          "**LumaBrowser se télécharge depuis la page de versions GitHub ou se lance avec une seule commande de terminal ; les fichiers pour Windows, Mac et Linux sont listés ci-dessous.**"
        ],
        columns: [
          "Système",
          "Téléchargement"
        ],
        rows: [
          {
            "Système": "Windows (x64)",
            "Téléchargement": "[LumaBrowser.Setup.2.3.15.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15.exe)"
          },
          {
            "Système": "Windows (Arm64)",
            "Téléchargement": "[LumaBrowser.Setup.2.3.15-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15-arm64.exe)"
          },
          {
            "Système": "Windows (portable)",
            "Téléchargement": "[LumaBrowser-2.3.15-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-portable.exe)"
          },
          {
            "Système": "Mac, Apple Silicon",
            "Téléchargement": "[LumaBrowser-2.3.15-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.dmg)"
          },
          {
            "Système": "Linux (x64)",
            "Téléchargement": "[LumaBrowser-2.3.15.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15.AppImage)"
          },
          {
            "Système": "Linux (arm64)",
            "Téléchargement": "[LumaBrowser-2.3.15-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.AppImage)"
          },
          {
            "Système": "Terminal (Node 18 ou plus)",
            "Téléchargement": "npx lumabrowser start (commande du README)"
          },
          {
            "Système": "Site web",
            "Téléchargement": "[lumabyte.com](https://lumabyte.com)"
          },
          {
            "Système": "Politique de confidentialité",
            "Téléchargement": "[lumabyte.com/privacy](https://lumabyte.com/privacy)"
          },
          {
            "Système": "Code source",
            "Téléchargement": "[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)"
          },
          {
            "Système": "Prix et licence",
            "Téléchargement": "Gratuit ; AGPL-3.0-or-later, licence commerciale sur demande"
          }
        ],
        note: "Version examinée : 2.3.15, publiée le 30 décembre 2026 selon la page des versions GitHub. La page de démarrage, lue le 1er janvier 2027, affichait encore la version 2.2.6 dans ses noms de fichiers : prenez le fichier dans la dernière version GitHub. Elle indique que Windows peut afficher l’alerte SmartScreen « Windows protected your PC » (More info puis Run anyway) et que macOS peut signaler un développeur non vérifié (clic droit, Ouvrir)."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Ce qu’il vous faut",
        content: [
          "**LumaBrowser demande Windows, un Mac Apple Silicon ou Linux, et l’éditeur classe le matériel en trois niveaux selon la mémoire vidéo.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Système d’exploitation",
            "Ce que disent les sources": "Windows x64 ou Arm64, macOS avec Apple Silicon (M1 ou plus récent), Linux x64 ou arm64 en AppImage"
          },
          {
            "Élément": "Niveau portable",
            "Ce que disent les sources": "Moins de 8 Go de mémoire vidéo ou pas de GPU : petits modèles de langage, voix et parole"
          },
          {
            "Élément": "Niveau gaming",
            "Ce que disent les sources": "8 à 24 Go : modèles de langage de taille moyenne et génération d’images"
          },
          {
            "Élément": "Niveau haut de gamme",
            "Ce que disent les sources": "24 Go ou plus, ou un Mac avec 32 Go et plus : grands modèles et vidéo ; la musique demande environ 34 Go"
          },
          {
            "Élément": "Prise en charge GPU",
            "Ce que disent les sources": "NVIDIA, AMD, Intel, Qualcomm Adreno et Apple Silicon ; versions CPU de chaque moteur"
          },
          {
            "Élément": "Disque",
            "Ce que disent les sources": "Installateur d’environ 160 Mo selon la page de prise en main ; chaque modèle s’ajoute"
          }
        ],
        note: "Les niveaux suivent votre plus grande carte seule, selon le README. Sur Mac, la génération d’images s’exécute sur le processeur : les images demandent plus de temps que sur une carte graphique de joueur."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer LumaBrowser",
        content: [
          "**L’ordre suit le README et la [page de démarrage](https://lumabyte.com/getting-started).**"
        ],
        numberedItems: [
          "Téléchargez le fichier de votre système depuis la [dernière version GitHub](https://github.com/amurgola/LumaBrowser/releases/latest), ou lancez `npx lumabrowser start` avec Node 18 ou plus récent.",
          "Ouvrez l’application et choisissez « Chat privately » dans l’assistant, sauf si vous avez besoin d’images ou d’agents.",
          "Vérifiez le modèle proposé, la taille du téléchargement et l’espace libre, puis cliquez sur « Set it up ».",
          "Envoyez un premier message. La première réponse prend quelques secondes de plus le temps de charger le modèle.",
          "Facultatif : essayez d’autres modèles dans Models, ou reliez ceux de LM Studio, d’Ollama ou du cache Hugging Face."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Recherche web dans le chat.** Exemple du README : « Search the web for the latest llama.cpp release and tell me in a few bullets what changed. »",
          "**Un navigateur pour agents de code.** Settings > Editors & agents écrit la configuration MCP pour Claude Code, Codex, Cline ou OpenCode.",
          "**API locale pour votre code.** Une API compatible OpenAI et Anthropic écoute sur 127.0.0.1:8317 une fois activée."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Choisir un modèle trop grand.** Selon la page de démarrage, des réponses lentes avec une carte de jeu signifient souvent que le modèle déborde dans la mémoire système.",
          "**Bibliothèques Linux manquantes.** Pour Ubuntu 24.04, la page indique `sudo apt install libfuse2t64 libnspr4 libnss3 libasound2t64 libgomp1` avant le premier lancement.",
          "**Exposer le port 3000 sans clé.** Le README demande de définir d’abord une clé API dans Settings > API & MCP et de ne connecter que des agents de confiance.",
          "**Oublier les modèles après désinstallation.** Supprimez dans un second temps le dossier des modèles indiqué dans les réglages."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        items: [
          "**Modèles locaux.** Moteurs llama.cpp et MLX ; un badge d’adéquation et la vitesse prévue s’affichent sur chaque modèle avant le téléchargement, et les modèles déjà présents dans LM Studio, Ollama ou le cache Hugging Face peuvent être liés.",
          "**Images, vidéo, musique et voix.** Génération d’images, de vidéo et de musique, reconnaissance vocale, synthèse vocale et clonage de voix ; le README ne donne aucune consigne de consentement pour le clonage.",
          "**Agents et programmation.** Agents nommés, un agent de code qui tourne aussi dans le terminal et l’éditeur, et des connexions pour Claude Code, Codex, Cline et OpenCode depuis les réglages.",
          "**Contrôle de l’ordinateur.** L’agent peut piloter d’autres applications de votre bureau et, selon le README, demande toujours avant un champ de mot de passe ou un paiement.",
          "**API locale.** Une API compatible OpenAI et Anthropic sur 127.0.0.1:8317, ainsi que des ports WebDriver et CDP, tous désactivés par défaut."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et usage du réseau",
        content: [
          "**Le README indique que votre navigation, vos conversations, vos modèles, vos médias générés et vos fichiers restent sur votre machine, et que rien de ce que vous saisissez dans une conversation n’est envoyé sauf si vous choisissez un modèle cloud.** Il liste ce qui sort : un ping d’usage (version, plateforme et identifiant de machine, toutes les cinq minutes) et une vérification de mise à jour vers lumabyte.com, tous deux actifs par défaut.",
          "D’autres connexions ont lieu à l’usage : téléchargements d’extensions chez Google, recherches et téléchargements CivitAI, listes de blocage de publicité, moteurs et modèles depuis leurs hébergeurs. Le ping et la vérification de mise à jour peuvent être désactivés dans les réglages, et selon le README aucune fonction ne dépend du ping."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations de l’éditeur. Ce que conserve un fournisseur de modèles cloud dépend de ses propres conditions. Aucun audit de sécurité indépendant n’a été trouvé."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les utilisateurs qui veulent modèles, chat et navigateur dans une seule application** et disposent d’une carte graphique ou d’un Mac Apple Silicon correspondant aux niveaux.",
          "**Les développeurs qui veulent un navigateur local pour leurs agents de code** et garderont les ports de connexion sur localhost.",
          "**Toute personne qui lit d’abord les listes sur l’accès des agents et les données envoyées,** car les agents connectés voient les mêmes onglets que vous."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        rows: [
          {
            Application: "[BrowserOS](/fr/power-local-llm/browseros-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Navigateur IA Chromium dont le mode Chat peut utiliser des modèles locaux Ollama ou LM Studio"
          },
          {
            Application: "[Nanobrowser](/fr/power-local-llm/nanobrowser-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Agent en extension Chrome et Edge dans un panneau latéral ; aucun modèle inclus"
          },
          {
            Application: "[Jan](/fr/power-local-llm/jan-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / variante d’Apache 2.0",
            "Différence clé": "Application de chat hors ligne avec son propre moteur ; pas un navigateur web"
          },
          {
            Application: "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / propriétaire",
            "Différence clé": "Navigateur de modèles et serveur local à l’interface soignée ; code fermé"
          }
        ],
        note: "Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes de chaque application sur sa propre page."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Un agent peut-il voir les sites où je suis connecté ?",
            a: "Selon le README, oui si vous en connectez un : le modèle derrière un client MCP, WebDriver ou CDP voit tout ce que ce client voit. Le README conseille de ne connecter que des agents de confiance et de garder les ports sur localhost, et dit que les mots de passe enregistrés ne sont jamais montrés à un modèle."
          },
          {
            q: "Qu’envoie LumaBrowser à l’éditeur ?",
            a: "Le README cite un ping d’usage (version, plateforme et identifiant de machine, toutes les cinq minutes) et une vérification de mise à jour, tous deux actifs par défaut et désactivables dans les réglages."
          },
          {
            q: "Fonctionne-t-il sur un Mac Intel ?",
            a: "Le README et la page de prise en main ne listent des téléchargements Mac que pour Apple Silicon (M1 ou plus récent)."
          },
          {
            q: "Une entreprise peut-elle l’utiliser ?",
            a: "Selon le README, exécuter des versions officielles non modifiées, y compris dans une entreprise, ne demande rien de plus ; publier des versions modifiées ou les exécuter pour d’autres via un réseau relève de l’AGPL, et une licence commerciale est disponible. Vérifiez le texte de la licence pour votre cas."
          },
          {
            q: "Quelle est la dernière version de LumaBrowser ?",
            a: "La dernière version sur GitHub est la [2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15), publiée le 30 décembre 2026. Vérifié le 1er janvier 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "LumaBrowser est un navigateur gratuit et open source qui réunit dans une application des modèles locaux de langage, d’image et de voix, un chat et des connexions d’agents, avec une liste publiée de ce qui quitte la machine. En revanche, un ping d’usage est actif par défaut, les agents connectés voient vos onglets ouverts, les versions Mac exigent Apple Silicon et le projet n’a que quelques mois, avec une page de téléchargement en retard sur la version. Il convient à ceux qui liront d’abord l’avertissement sur l’accès des agents et la liste des données ; qui veut un outil plus étroit peut comparer [Jan](/fr/power-local-llm/jan-review) ou [Nanobrowser](/fr/power-local-llm/nanobrowser-review)."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site LumaBrowser](https://lumabyte.com) — fonctions, plateformes, téléchargements et étapes de prise en main, vérifiés le 25 décembre 2026.",
          "[Politique de confidentialité](https://lumabyte.com/privacy) — pratiques de données et mention de la société.",
          "[LumaBrowser sur GitHub](https://github.com/amurgola/LumaBrowser) — README, niveaux matériels, liste des données envoyées et licence.",
          "[Version 2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15) — date de publication et fichiers d’installation."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis BrowserOS](/fr/power-local-llm/browseros-review) — un navigateur IA Chromium avec modèles de chat locaux.",
          "[Avis Nanobrowser](/fr/power-local-llm/nanobrowser-review) — un agent de navigateur dans un panneau latéral.",
          "[Avis Jan](/fr/power-local-llm/jan-review) — une application de chat hors ligne avec son propre moteur.",
          "[Avis LM Studio](/fr/power-local-llm/lm-studio-review) — un navigateur de modèles et serveur local.",
          "[Répertoire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Reseña de LumaBrowser: saber si un modelo cabe antes de descargarlo",
    seoTitle: "Reseña de LumaBrowser: ajuste del modelo antes de bajar",
    intro: "LumaBrowser es un navegador de escritorio gratuito con licencia AGPL para Windows, macOS y Linux que ejecuta modelos de lenguaje, imagen, vídeo y voz en tu ordenador y puede dejar que agentes trabajen en las pestañas donde has iniciado sesión. Pertenece a Lumabyte, LLC, una empresa de Ohio. Esta reseña cubre instalación, hardware, privacidad, errores frecuentes y alternativas, a partir del sitio oficial, el README y la versión 2.3.15.",
    metaDescription: "LumaBrowser muestra antes de descargar si un modelo se ajusta a tu tarjeta gráfica. Instalación, privacidad, acceso de agentes y alternativas.",
    twitterDescription: "Un navegador AGPL gratuito que valora cada modelo local para tu tarjeta gráfica antes de la descarga. Instalación, privacidad y alternativas.",
    audience: "Personas que quieren saber qué ejecuta LumaBrowser en su propio equipo, qué puede ver un agente conectado y qué sale de la máquina.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de LumaBrowser",
    targetKeywords: [
      "reseña lumabrowser",
      "lumabrowser ia local",
      "navegador ia local",
      "agente de navegador mcp",
      "lumabrowser privacidad",
      "lumabrowser agpl",
      "navegador llama.cpp"
    ],
    current_hardware_mentioned: [
      "Mac with Apple Silicon",
      "Windows PC with NVIDIA, AMD or Intel GPU",
      "Linux PC"
    ],
    leadAnswerBlock: "**Según su README, LumaBrowser analiza tu equipo y muestra antes de la descarga si un modelo se ajusta y qué velocidad se prevé.** Es un navegador AGPL gratuito que ejecuta modelos locales de lenguaje, imagen y voz (versión 2.3.15, del 30 de diciembre de 2026). Todo lo que un agente conectado ve en tu navegador lo ve el modelo que hay detrás, así que conecta solo agentes de confianza. Según el README, los chats y archivos se quedan en tu equipo salvo que elijas un modelo en la nube, mientras que un aviso de uso y una comprobación de actualizaciones llegan por defecto al desarrollador.",
    quickAnswerTop: {
      es: {
        question: "¿LumaBrowser mantiene todo en mi equipo?",
        answer: "Según el fabricante, tu navegación, tus chats, los modelos, los medios generados y los archivos permanecen en tu máquina, y nada de lo que escribes en un chat se envía salvo que elijas un modelo en la nube. Un ping de uso cada cinco minutos y una comprobación de actualizaciones van por defecto a lumabyte.com y se pueden desactivar en los ajustes. Antes de una descarga, la aplicación también muestra si un modelo se ajusta a tu tarjeta gráfica.",
        bullets: [
          "Funciona en Windows (x64 y Arm64), macOS con Apple Silicon y Linux.",
          "Gratuito y de código abierto bajo la AGPL-3.0-or-later; se ofrece aparte una licencia comercial.",
          "Las conexiones de agentes por MCP, WebDriver y CDP dan a un modelo acceso a tu navegador.",
          "La velocidad depende de tu tarjeta gráfica; según el fabricante, la app muestra una estimación de compatibilidad antes de la descarga."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar LumaBrowser",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es LumaBrowser?",
        anchor: "what-is-lumabrowser"
      },
      {
        label: "Dónde conseguirla",
        anchor: "get-it"
      },
      {
        label: "Qué necesitas",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar LumaBrowser",
        anchor: "setup"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Privacidad y uso de la red",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LumaBrowser es un navegador de escritorio gratuito que reúne motores de modelos locales, chat, herramientas de imagen y voz y una vía para conectar agentes externos."
          },
          {
            type: "plain-terms",
            text: "Descargas un modelo ajustado a tu hardware, chateas con él o dejas que un agente navegue por ti, y puedes conectar herramientas como Claude Code o Playwright; según el fabricante, nada sale de la máquina salvo que elijas un modelo en la nube."
          }
        ],
        items: [
          "Mantenimiento: la versión 2.3.15 se publicó el 30 de diciembre de 2026.",
          "Licencia: AGPL-3.0-or-later según el README; Lumabyte, LLC ofrece una licencia comercial para modificaciones privadas.",
          "Instaladores: la página de primeros pasos describe un aviso de SmartScreen en Windows y un aviso de desarrollador no verificado en macOS; las versiones para Mac son solo para Apple Silicon.",
          "Fabricante: Lumabyte, LLC, una empresa de Ohio según el README y los términos."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin pruebas prácticas propias. La reseña se basa en el sitio oficial, la página de privacidad, el README y la página de versiones, leídos el 1 de enero de 2027; lo dicho sobre privacidad y velocidad procede del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar LumaBrowser",
        content: "**LumaBrowser puede entregar a un agente tu navegador con la sesión iniciada, así que decide qué agentes conectas antes de activar cualquier conexión.**",
        items: [
          "El [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) advierte de que el modelo detrás de un cliente MCP, WebDriver o CDP ve todo lo que ese cliente ve, y de que su API REST en el puerto 3000 no pide clave por defecto en Docker.",
          "Límites conocidos: según el fabricante, un ping de uso con versión, plataforma e identificador de máquina va por defecto cada cinco minutos a lumabyte.com, las versiones para Mac necesitan Apple Silicon y la generación de imágenes en Mac se ejecuta en la CPU.",
          "Precaución: el README menciona la clonación de voz entre sus funciones de voz y no da pautas sobre el consentimiento, así que clona solo una voz que tengas derecho a usar.",
          "Alternativas: [BrowserOS](/es/power-local-llm/browseros-review), [Nanobrowser](/es/power-local-llm/nanobrowser-review) o [Jan](/es/power-local-llm/jan-review)."
        ]
      },
      overview: {
        id: "what-is-lumabrowser",
        title: "¿Qué es LumaBrowser?",
        content: [
          "**LumaBrowser es un navegador de escritorio basado en Chromium que reúne motores para modelos locales de lenguaje, imagen, vídeo y voz, un chat con navegación web y agentes que trabajan en tus pestañas.** Según el [sitio oficial](https://lumabyte.com), pretende sustituir un servidor de modelos, una interfaz de chat, una herramienta de imagen y una pila de voz por separado por una sola app.",
          "También ofrece una API local compatible con OpenAI y Anthropic, una herramienta de línea de comandos y conexiones para agentes externos por MCP, ACP, WebDriver y CDP. El código está en [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirla",
        itemHeadings: true,
        content: [
          "**LumaBrowser se descarga desde la página de versiones de GitHub o se inicia con un solo comando de terminal; los archivos para Windows, Mac y Linux aparecen abajo.**"
        ],
        columns: [
          "Sistema",
          "Descarga"
        ],
        rows: [
          {
            Sistema: "Windows (x64)",
            Descarga: "[LumaBrowser.Setup.2.3.15.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15.exe)"
          },
          {
            Sistema: "Windows (Arm64)",
            Descarga: "[LumaBrowser.Setup.2.3.15-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15-arm64.exe)"
          },
          {
            Sistema: "Windows (portátil)",
            Descarga: "[LumaBrowser-2.3.15-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-portable.exe)"
          },
          {
            Sistema: "Mac, Apple Silicon",
            Descarga: "[LumaBrowser-2.3.15-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.dmg)"
          },
          {
            Sistema: "Linux (x64)",
            Descarga: "[LumaBrowser-2.3.15.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15.AppImage)"
          },
          {
            Sistema: "Linux (arm64)",
            Descarga: "[LumaBrowser-2.3.15-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.AppImage)"
          },
          {
            Sistema: "Terminal (Node 18 o superior)",
            Descarga: "npx lumabrowser start (comando del README)"
          },
          {
            Sistema: "Sitio web",
            Descarga: "[lumabyte.com](https://lumabyte.com)"
          },
          {
            Sistema: "Política de privacidad",
            Descarga: "[lumabyte.com/privacy](https://lumabyte.com/privacy)"
          },
          {
            Sistema: "Código fuente",
            Descarga: "[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)"
          },
          {
            Sistema: "Precio y licencia",
            Descarga: "Gratis; AGPL-3.0-or-later, licencia comercial bajo petición"
          }
        ],
        note: "Versión analizada: 2.3.15, publicada el 30 de diciembre de 2026 según la página de versiones de GitHub. La página de primeros pasos, leída el 1 de enero de 2027, aún mostraba la versión 2.2.6 en los nombres de archivo, así que descarga el archivo desde la última versión de GitHub. Indica que Windows puede mostrar el aviso SmartScreen «Windows protected your PC» (More info y luego Run anyway) y que macOS puede decir que no se puede verificar al desarrollador (clic derecho, Abrir)."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Qué necesitas",
        content: [
          "**LumaBrowser necesita Windows, un Mac con Apple Silicon o Linux, y el fabricante agrupa el hardware en tres niveles según la memoria de vídeo.**"
        ],
        columns: [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Lo que dicen las fuentes": "Windows x64 o Arm64, macOS con Apple Silicon (M1 o posterior), Linux x64 o arm64 en AppImage"
          },
          {
            Elemento: "Nivel portátil",
            "Lo que dicen las fuentes": "Menos de 8 GB de memoria de vídeo o sin GPU: modelos de lenguaje pequeños, voz y habla"
          },
          {
            Elemento: "Nivel gaming",
            "Lo que dicen las fuentes": "De 8 a 24 GB: modelos de lenguaje medianos y generación de imágenes"
          },
          {
            Elemento: "Nivel alto",
            "Lo que dicen las fuentes": "24 GB o más, o un Mac con 32 GB o más: modelos grandes y vídeo; la música necesita unos 34 GB"
          },
          {
            Elemento: "Compatibilidad de GPU",
            "Lo que dicen las fuentes": "NVIDIA, AMD, Intel, Qualcomm Adreno y Apple Silicon; versiones para CPU de cada motor"
          },
          {
            Elemento: "Disco",
            "Lo que dicen las fuentes": "Instalador de unos 160 MB según la página de primeros pasos; cada modelo se suma"
          }
        ],
        note: "Los niveles siguen tu mayor tarjeta individual, según el README. En Mac la generación de imágenes se ejecuta en la CPU, por lo que tarda más que en una tarjeta gráfica para juegos."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar LumaBrowser",
        content: [
          "**El orden sigue el README y la [página de primeros pasos](https://lumabyte.com/getting-started).**"
        ],
        numberedItems: [
          "Descarga el archivo de tu sistema desde la [última versión en GitHub](https://github.com/amurgola/LumaBrowser/releases/latest) o ejecuta `npx lumabrowser start` con Node 18 o posterior.",
          "Abre la aplicación y elige «Chat privately» en el asistente, salvo que necesites imágenes o agentes.",
          "Revisa el modelo propuesto, el tamaño de la descarga y el espacio libre y pulsa «Set it up».",
          "Envía un primer mensaje. La primera respuesta tarda unos segundos más mientras carga el modelo.",
          "Opcional: prueba otros modelos en Models o enlaza los que ya tengas en LM Studio, Ollama o la caché de Hugging Face."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Búsqueda web en el chat.** Ejemplo del README: «Search the web for the latest llama.cpp release and tell me in a few bullets what changed».",
          "**Un navegador para agentes de programación.** Settings > Editors & agents escribe la configuración MCP para Claude Code, Codex, Cline u OpenCode.",
          "**API local para tu código.** Una API compatible con OpenAI y Anthropic escucha en 127.0.0.1:8317 cuando la activas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Elegir un modelo demasiado grande.** Según la página de primeros pasos, las respuestas lentas con una tarjeta de juego suelen indicar que el modelo se desborda a la memoria del sistema.",
          "**Faltan bibliotecas en Linux.** Para Ubuntu 24.04 la página indica `sudo apt install libfuse2t64 libnspr4 libnss3 libasound2t64 libgomp1` antes del primer arranque.",
          "**Exponer el puerto 3000 sin clave.** El README pide definir antes una clave API en Settings > API & MCP y conectar solo agentes de confianza.",
          "**Dejar los modelos tras desinstalar.** Borra como segundo paso la carpeta de modelos que muestran los ajustes."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        items: [
          "**Modelos locales.** Motores llama.cpp y MLX; antes de descargar cada modelo aparecen una insignia de compatibilidad y la velocidad prevista, y se pueden enlazar los modelos que ya tengas en LM Studio, Ollama o la caché de Hugging Face.",
          "**Imágenes, vídeo, música y voz.** Generación de imágenes, vídeo y música, voz a texto, texto a voz y clonación de voz; el README no da pautas de consentimiento para clonar.",
          "**Agentes y programación.** Agentes con nombre, un agente de código que también funciona en el terminal y el editor, y conexiones para Claude Code, Codex, Cline y OpenCode desde los ajustes.",
          "**Control del equipo.** El agente puede manejar otras apps de tu escritorio y, según el README, siempre pregunta antes de un campo de contraseña o un pago.",
          "**API local.** Una API compatible con OpenAI y Anthropic en 127.0.0.1:8317, además de puertos WebDriver y CDP, todos desactivados por defecto."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y uso de la red",
        content: [
          "**El README dice que tu navegación, tus chats, los modelos, los medios generados y los archivos permanecen en tu máquina, y que nada de lo que escribes en un chat se envía salvo que elijas un modelo en la nube.** Enumera lo que sí sale: un ping de uso (versión, plataforma e identificador de máquina, cada cinco minutos) y una comprobación de actualizaciones a lumabyte.com, ambos activados por defecto.",
          "Otras conexiones ocurren al usar la app: descargas de extensiones desde Google, búsquedas y descargas de CivitAI, listas de bloqueo de anuncios, motores y modelos desde sus alojamientos. El ping y la comprobación de actualizaciones se pueden desactivar en los ajustes, y según el README ninguna función depende del ping."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del fabricante. Lo que conserve un proveedor de modelos en la nube depende de sus propios términos. No se encontró ninguna auditoría de seguridad independiente."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios que quieren modelos, chat y navegador en una sola app** y tienen una tarjeta gráfica o un Mac con Apple Silicon que encaje en los niveles.",
          "**Desarrolladores que quieren un navegador local para sus agentes de código** y mantendrán los puertos de conexión en localhost.",
          "**Quienes leen primero las listas sobre acceso de agentes y datos enviados,** porque los agentes conectados ven las mismas pestañas que tú."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[BrowserOS](/es/power-local-llm/browseros-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Navegador de IA basado en Chromium cuyo modo Chat puede usar modelos locales de Ollama o LM Studio"
          },
          {
            App: "[Nanobrowser](/es/power-local-llm/nanobrowser-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Agente como extensión de Chrome y Edge en un panel lateral; sin modelo incluido"
          },
          {
            App: "[Jan](/es/power-local-llm/jan-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / variante de Apache 2.0",
            "Diferencia clave": "App de chat sin conexión con motor propio; no es un navegador web"
          },
          {
            App: "[LM Studio](/es/power-local-llm/lm-studio-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / propietaria",
            "Diferencia clave": "Explorador de modelos y servidor local con interfaz cuidada; código cerrado"
          }
        ],
        note: "Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia página."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puede un agente ver los sitios en los que he iniciado sesión?",
            a: "Según el README, sí si conectas uno: el modelo detrás de un cliente MCP, WebDriver o CDP ve todo lo que ese cliente ve. El README aconseja conectar solo agentes de confianza y mantener los puertos en localhost, y dice que las contraseñas guardadas nunca se muestran a un modelo."
          },
          {
            q: "¿Qué envía LumaBrowser al fabricante?",
            a: "El README cita un ping de uso (versión, plataforma e identificador de máquina, cada cinco minutos) y una comprobación de actualizaciones, ambos activados por defecto y desactivables en los ajustes."
          },
          {
            q: "¿Funciona en un Mac con Intel?",
            a: "El README y la página de primeros pasos solo listan descargas para Mac con Apple Silicon (M1 o posterior)."
          },
          {
            q: "¿Puede usarlo una empresa?",
            a: "Según el README, ejecutar las versiones oficiales sin modificar, también dentro de una empresa, no requiere nada más; publicar versiones modificadas o ejecutarlas para otros a través de una red entra en la AGPL, y hay una licencia comercial disponible. Revisa el texto de la licencia para tu caso."
          },
          {
            q: "¿Cuál es la última versión de LumaBrowser?",
            a: "La última versión en GitHub es la [2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15), publicada el 30 de diciembre de 2026. Comprobado el 1 de enero de 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "LumaBrowser es un navegador gratuito y de código abierto que reúne en una app modelos locales de lenguaje, imagen y voz, chat y conexiones de agentes, con una lista publicada de lo que sale de la máquina. En contra, un ping de uso viene activado por defecto, los agentes conectados ven tus pestañas con sesión iniciada, las versiones para Mac necesitan Apple Silicon y el proyecto tiene pocos meses, con una página de descarga que va por detrás de la versión. Encaja con quienes lean primero la advertencia sobre el acceso de los agentes y la lista de datos; quien busque una herramienta más acotada puede comparar [Jan](/es/power-local-llm/jan-review) o [Nanobrowser](/es/power-local-llm/nanobrowser-review)."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de LumaBrowser](https://lumabyte.com) — funciones, plataformas, descargas y pasos de inicio, comprobado el 25 de diciembre de 2026.",
          "[Política de privacidad](https://lumabyte.com/privacy) — prácticas de datos e indicación de la empresa.",
          "[LumaBrowser en GitHub](https://github.com/amurgola/LumaBrowser) — README, niveles de hardware, lista de datos enviados y licencia.",
          "[Versión 2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15) — fecha de publicación y archivos del instalador."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de BrowserOS](/es/power-local-llm/browseros-review) — un navegador de IA basado en Chromium con modelos de chat locales.",
          "[Reseña de Nanobrowser](/es/power-local-llm/nanobrowser-review) — un agente de navegador en un panel lateral.",
          "[Reseña de Jan](/es/power-local-llm/jan-review) — una app de chat sin conexión con motor propio.",
          "[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — un explorador de modelos y servidor local.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Análise do LumaBrowser: saiba se o modelo cabe antes de baixar",
    seoTitle: "Análise do LumaBrowser: o modelo cabe na sua GPU?",
    intro: "O LumaBrowser é um navegador de desktop gratuito, com licença AGPL, para Windows, macOS e Linux, que executa modelos de linguagem, imagem, vídeo e voz no seu computador e pode deixar agentes trabalharem nas abas em que você está logado. Pertence à Lumabyte, LLC, uma empresa de Ohio. Esta análise cobre instalação, hardware, privacidade, erros comuns e alternativas, com base no site oficial, no README e na versão 2.3.15.",
    metaDescription: "O LumaBrowser mostra antes do download se um modelo cabe na sua placa de vídeo. Instalação, privacidade, acesso de agentes e alternativas.",
    twitterDescription: "Um navegador AGPL gratuito que avalia cada modelo local para a sua placa de vídeo antes do download. Instalação, privacidade e alternativas.",
    audience: "Pessoas que querem saber o que o LumaBrowser executa no próprio computador, o que um agente conectado pode ver e o que sai da máquina.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do LumaBrowser",
    targetKeywords: [
      "análise lumabrowser",
      "lumabrowser ia local",
      "navegador ia local",
      "agente de navegador mcp",
      "lumabrowser privacidade",
      "lumabrowser agpl",
      "navegador llama.cpp"
    ],
    current_hardware_mentioned: [
      "Mac with Apple Silicon",
      "Windows PC with NVIDIA, AMD or Intel GPU",
      "Linux PC"
    ],
    leadAnswerBlock: "**Segundo o README, o LumaBrowser lê o seu hardware e mostra antes do download se um modelo cabe e qual velocidade é prevista.** É um navegador AGPL gratuito que executa modelos locais de linguagem, imagem e voz (versão 2.3.15, de 30 de dezembro de 2026). Tudo o que um agente conectado vê no seu navegador, o modelo por trás dele também vê; conecte apenas agentes de confiança. Segundo o README, conversas e arquivos ficam no seu computador, a menos que você escolha um modelo em nuvem, enquanto um sinal de uso e uma checagem de atualização vão para o desenvolvedor por padrão.",
    quickAnswerTop: {
      pt: {
        question: "O LumaBrowser mantém tudo no meu computador?",
        answer: "Segundo o fabricante, sua navegação, seus chats, os modelos, as mídias geradas e os arquivos ficam na sua máquina, e nada do que você digita em um chat é enviado, a menos que você escolha um modelo na nuvem. Um ping de uso a cada cinco minutos e uma verificação de atualização vão por padrão para lumabyte.com e podem ser desativados nas configurações. Antes de um download, o aplicativo também mostra se um modelo cabe na sua placa de vídeo.",
        bullets: [
          "Roda no Windows (x64 e Arm64), no macOS com Apple Silicon e no Linux.",
          "Gratuito e de código aberto sob a AGPL-3.0-or-later; uma licença comercial é oferecida à parte.",
          "As conexões de agentes por MCP, WebDriver e CDP dão a um modelo acesso ao seu navegador.",
          "A velocidade depende da sua placa de vídeo; segundo o fabricante, o app mostra uma estimativa de compatibilidade antes do download."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o LumaBrowser",
        anchor: "before-you-install"
      },
      {
        label: "O que é o LumaBrowser?",
        anchor: "what-is-lumabrowser"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "O que você precisa",
        anchor: "requirements"
      },
      {
        label: "Como configurar o LumaBrowser",
        anchor: "setup"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Privacidade e uso da rede",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O LumaBrowser é um navegador de desktop gratuito que reúne motores de modelos locais, chat, ferramentas de imagem e voz e uma forma de conectar agentes externos."
          },
          {
            type: "plain-terms",
            text: "Você baixa um modelo ajustado ao seu hardware, conversa com ele ou deixa um agente navegar por você, e pode conectar ferramentas como Claude Code ou Playwright; segundo o fabricante, nada sai da máquina, a menos que você escolha um modelo na nuvem."
          }
        ],
        items: [
          "Manutenção: a versão 2.3.15 foi publicada em 30 de dezembro de 2026.",
          "Licença: AGPL-3.0-or-later segundo o README; a Lumabyte, LLC oferece uma licença comercial para modificações privadas.",
          "Instaladores: a página de primeiros passos descreve um aviso do SmartScreen no Windows e um aviso de desenvolvedor não verificado no macOS; as versões para Mac são apenas para Apple Silicon.",
          "Fabricante: Lumabyte, LLC, uma empresa de Ohio segundo o README e os termos."
        ],
        callouts: [
          {
            type: "note",
            text: "Não foi usado na prática por nós. A análise se baseia no site oficial, na página de privacidade, no README e na página de versões, lidos em 1º de janeiro de 2027; o que se diz sobre privacidade e velocidade é do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o LumaBrowser",
        content: "**O LumaBrowser pode entregar a um agente o seu navegador com sessões abertas; por isso, decida quais agentes você conecta antes de ligar qualquer conexão.**",
        items: [
          "O [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) avisa que o modelo por trás de um cliente MCP, WebDriver ou CDP vê tudo o que esse cliente vê, e que sua API REST na porta 3000 não exige chave por padrão no Docker.",
          "Limites conhecidos: segundo o fabricante, um ping de uso com versão, plataforma e ID da máquina vai por padrão a cada cinco minutos para lumabyte.com, as versões para Mac exigem Apple Silicon e a geração de imagens no Mac roda na CPU.",
          "Cuidado: o README cita a clonagem de voz entre os recursos de voz e não traz orientação sobre consentimento; por isso, clone apenas uma voz que você tenha direito de usar.",
          "Alternativas: [BrowserOS](/pt/power-local-llm/browseros-review), [Nanobrowser](/pt/power-local-llm/nanobrowser-review) ou [Jan](/pt/power-local-llm/jan-review)."
        ]
      },
      overview: {
        id: "what-is-lumabrowser",
        title: "O que é o LumaBrowser?",
        content: [
          "**O LumaBrowser é um navegador de desktop baseado em Chromium que reúne motores para modelos locais de linguagem, imagem, vídeo e voz, um chat com navegação na web e agentes que trabalham nas suas abas.** Segundo o [site oficial](https://lumabyte.com), ele pretende substituir um servidor de modelos, uma interface de chat, uma ferramenta de imagem e uma pilha de voz separados por um único app.",
          "Ele também oferece uma API local compatível com OpenAI e Anthropic, uma ferramenta de linha de comando e conexões para agentes externos por MCP, ACP, WebDriver e CDP. O código está em [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        itemHeadings: true,
        content: [
          "**O LumaBrowser é baixado na página de versões do GitHub ou iniciado com um único comando de terminal; os arquivos para Windows, Mac e Linux estão listados abaixo.**"
        ],
        columns: [
          "Sistema",
          "Download"
        ],
        rows: [
          {
            Sistema: "Windows (x64)",
            Download: "[LumaBrowser.Setup.2.3.15.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15.exe)"
          },
          {
            Sistema: "Windows (Arm64)",
            Download: "[LumaBrowser.Setup.2.3.15-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15-arm64.exe)"
          },
          {
            Sistema: "Windows (portátil)",
            Download: "[LumaBrowser-2.3.15-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-portable.exe)"
          },
          {
            Sistema: "Mac, Apple Silicon",
            Download: "[LumaBrowser-2.3.15-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.dmg)"
          },
          {
            Sistema: "Linux (x64)",
            Download: "[LumaBrowser-2.3.15.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15.AppImage)"
          },
          {
            Sistema: "Linux (arm64)",
            Download: "[LumaBrowser-2.3.15-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.AppImage)"
          },
          {
            Sistema: "Terminal (Node 18 ou mais novo)",
            Download: "npx lumabrowser start (comando do README)"
          },
          {
            Sistema: "Site",
            Download: "[lumabyte.com](https://lumabyte.com)"
          },
          {
            Sistema: "Política de privacidade",
            Download: "[lumabyte.com/privacy](https://lumabyte.com/privacy)"
          },
          {
            Sistema: "Código-fonte",
            Download: "[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)"
          },
          {
            Sistema: "Preço e licença",
            Download: "Grátis; AGPL-3.0-or-later, licença comercial sob consulta"
          }
        ],
        note: "Versão analisada: 2.3.15, publicada em 30 de dezembro de 2026 segundo a página de versões do GitHub. A página de primeiros passos, lida em 1º de janeiro de 2027, ainda mostrava a versão 2.2.6 nos nomes de arquivo; baixe o arquivo da versão mais recente no GitHub. Ela diz que o Windows pode exibir o aviso SmartScreen \"Windows protected your PC\" (More info e depois Run anyway) e que o macOS pode informar que o desenvolvedor não pode ser verificado (clique direito, Abrir)."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "O que você precisa",
        content: [
          "**O LumaBrowser precisa de Windows, de um Mac com Apple Silicon ou de Linux, e o fabricante divide o hardware em três níveis conforme a memória de vídeo.**"
        ],
        columns: [
          "Item",
          "O que as fontes dizem"
        ],
        rows: [
          {
            Item: "Sistema operacional",
            "O que as fontes dizem": "Windows x64 ou Arm64, macOS com Apple Silicon (M1 ou posterior), Linux x64 ou arm64 em AppImage"
          },
          {
            Item: "Nível notebook",
            "O que as fontes dizem": "Menos de 8 GB de memória de vídeo ou sem GPU: modelos de linguagem pequenos, fala e vozes"
          },
          {
            Item: "Nível gamer",
            "O que as fontes dizem": "De 8 a 24 GB: modelos de linguagem médios e geração de imagens"
          },
          {
            Item: "Nível topo de linha",
            "O que as fontes dizem": "24 GB ou mais, ou um Mac com 32 GB ou mais: modelos grandes e vídeo; música exige cerca de 34 GB"
          },
          {
            Item: "Suporte a GPU",
            "O que as fontes dizem": "NVIDIA, AMD, Intel, Qualcomm Adreno e Apple Silicon; versões para CPU de cada motor"
          },
          {
            Item: "Disco",
            "O que as fontes dizem": "Instalador de cerca de 160 MB segundo a página de primeiros passos; cada modelo é um adicional"
          }
        ],
        note: "Os níveis seguem a sua maior placa individual, segundo o README. No Mac a geração de imagens roda na CPU, então as imagens demoram mais do que em uma placa de vídeo gamer."
      },
      setup: {
        id: "setup",
        title: "Como configurar o LumaBrowser",
        content: [
          "**A ordem segue o README e a [página de primeiros passos](https://lumabyte.com/getting-started).**"
        ],
        numberedItems: [
          "Baixe o arquivo do seu sistema na [versão mais recente do GitHub](https://github.com/amurgola/LumaBrowser/releases/latest) ou execute `npx lumabrowser start` com Node 18 ou mais novo.",
          "Abra o aplicativo e escolha \"Chat privately\" no assistente, a menos que precise de imagens ou agentes.",
          "Confira o modelo sugerido, o tamanho do download e o espaço livre e clique em \"Set it up\".",
          "Envie uma primeira mensagem. A primeira resposta demora alguns segundos a mais enquanto o modelo carrega.",
          "Opcional: teste outros modelos em Models ou vincule os que você já tem no LM Studio, no Ollama ou no cache do Hugging Face."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Pesquisa na web pelo chat.** Exemplo do README: \"Search the web for the latest llama.cpp release and tell me in a few bullets what changed.\"",
          "**Um navegador para agentes de programação.** Settings > Editors & agents grava a configuração MCP para Claude Code, Codex, Cline ou OpenCode.",
          "**API local para o seu código.** Uma API compatível com OpenAI e Anthropic escuta em 127.0.0.1:8317 quando ativada."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Escolher um modelo grande demais.** Segundo a página de primeiros passos, respostas lentas em uma placa gamer costumam indicar que o modelo transborda para a memória do sistema.",
          "**Bibliotecas ausentes no Linux.** No Ubuntu 24.04, a página indica `sudo apt install libfuse2t64 libnspr4 libnss3 libasound2t64 libgomp1` antes da primeira execução.",
          "**Expor a porta 3000 sem chave.** O README pede definir antes uma chave de API em Settings > API & MCP e conectar apenas agentes de confiança.",
          "**Esquecer os modelos ao desinstalar.** Apague em um segundo passo a pasta de modelos mostrada nas configurações."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        items: [
          "**Modelos locais.** Motores llama.cpp e MLX; antes do download aparecem em cada modelo um selo de compatibilidade e a velocidade prevista, e modelos que você já tem no LM Studio, no Ollama ou no cache do Hugging Face podem ser vinculados.",
          "**Imagens, vídeo, música e voz.** Geração de imagens, vídeo e música, fala para texto, texto para fala e clonagem de voz; o README não traz orientação de consentimento para clonar.",
          "**Agentes e programação.** Agentes nomeados, um agente de código que também roda no terminal e no editor, e conexões para Claude Code, Codex, Cline e OpenCode nas configurações.",
          "**Controle do computador.** O agente pode operar outros apps da sua área de trabalho e, segundo o README, sempre pergunta antes de um campo de senha ou de um pagamento.",
          "**API local.** Uma API compatível com OpenAI e Anthropic em 127.0.0.1:8317, além de portas WebDriver e CDP, todas desativadas por padrão."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e uso da rede",
        content: [
          "**O README diz que sua navegação, seus chats, os modelos, as mídias geradas e os arquivos ficam na sua máquina, e que nada do que você digita em um chat é enviado, a menos que você escolha um modelo na nuvem.** Ele lista o que sai: um ping de uso (versão, plataforma e ID da máquina, a cada cinco minutos) e uma verificação de atualização para lumabyte.com, ambos ativados por padrão.",
          "Outras conexões acontecem no uso: downloads de extensões do Google, buscas e downloads do CivitAI, listas de bloqueio de anúncios, motores e modelos de seus hospedeiros. O ping e a verificação de atualização podem ser desativados nas configurações, e segundo o README nenhum recurso depende do ping."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do fabricante. O que um provedor de modelos na nuvem guarda é regido pelos termos desse provedor. Nenhuma auditoria de segurança independente foi encontrada."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Usuários que querem modelos, chat e navegador em um só app** e têm uma placa de vídeo ou um Mac com Apple Silicon que se encaixe nos níveis.",
          "**Desenvolvedores que querem um navegador local para seus agentes de código** e vão manter as portas de conexão em localhost.",
          "**Quem lê primeiro as listas sobre acesso de agentes e dados enviados,** porque agentes conectados veem as mesmas abas que você."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[BrowserOS](/pt/power-local-llm/browseros-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Navegador de IA baseado em Chromium cujo modo Chat pode usar modelos locais do Ollama ou LM Studio"
          },
          {
            App: "[Nanobrowser](/pt/power-local-llm/nanobrowser-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Agente como extensão do Chrome e Edge em um painel lateral; sem modelo incluído"
          },
          {
            App: "[Jan](/pt/power-local-llm/jan-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / variante da Apache 2.0",
            "Diferença principal": "App de chat offline com motor próprio; não é um navegador web"
          },
          {
            App: "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / proprietária",
            "Diferença principal": "Navegador de modelos e servidor local com interface polida; código fechado"
          }
        ],
        note: "Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na página própria."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Um agente pode ver os sites em que estou conectado?",
            a: "Segundo o README, sim, se você conectar um: o modelo por trás de um cliente MCP, WebDriver ou CDP vê tudo o que esse cliente vê. O README aconselha conectar apenas agentes de confiança e manter as portas em localhost, e diz que senhas salvas nunca são mostradas a um modelo."
          },
          {
            q: "O que o LumaBrowser envia ao fabricante?",
            a: "O README cita um ping de uso (versão, plataforma e ID da máquina, a cada cinco minutos) e uma verificação de atualização, ambos ativados por padrão e desativáveis nas configurações."
          },
          {
            q: "Funciona em um Mac com Intel?",
            a: "O README e a página de primeiros passos listam downloads para Mac apenas para Apple Silicon (M1 ou posterior)."
          },
          {
            q: "Uma empresa pode usá-lo?",
            a: "Segundo o README, executar as versões oficiais sem modificação, inclusive dentro de uma empresa, não exige nada além disso; publicar versões modificadas ou executá-las para outras pessoas por uma rede cai na AGPL, e há uma licença comercial disponível. Confira o texto da licença para o seu caso."
          },
          {
            q: "Qual é a versão mais recente do LumaBrowser?",
            a: "A versão mais recente no GitHub é a [2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15), publicada em 30 de dezembro de 2026. Verificado em 1º de janeiro de 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O LumaBrowser é um navegador gratuito e de código aberto que reúne em um app modelos locais de linguagem, imagem e voz, chat e conexões de agentes, com uma lista publicada do que sai da máquina. Em contrapartida, um ping de uso vem ativado por padrão, agentes conectados veem suas abas com sessão aberta, as versões para Mac exigem Apple Silicon e o projeto tem poucos meses, com uma página de download que fica atrás da versão. Serve a quem lê primeiro o aviso sobre o acesso dos agentes e a lista de dados; quem quer uma ferramenta mais enxuta pode comparar o [Jan](/pt/power-local-llm/jan-review) ou o [Nanobrowser](/pt/power-local-llm/nanobrowser-review)."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do LumaBrowser](https://lumabyte.com) — recursos, plataformas, downloads e passos iniciais, verificados em 25 de dezembro de 2026.",
          "[Política de privacidade](https://lumabyte.com/privacy) — práticas de dados e indicação da empresa.",
          "[LumaBrowser no GitHub](https://github.com/amurgola/LumaBrowser) — README, níveis de hardware, lista de dados enviados e licença.",
          "[Versão 2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15) — data de lançamento e arquivos do instalador."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do BrowserOS](/pt/power-local-llm/browseros-review) — um navegador de IA baseado em Chromium com modelos de chat locais.",
          "[Análise do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — um agente de navegador em um painel lateral.",
          "[Análise do Jan](/pt/power-local-llm/jan-review) — um app de chat offline com motor próprio.",
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um navegador de modelos e servidor local.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "LumaBrowserレビュー：ダウンロード前にモデルが合うか分かる",
    seoTitle: "LumaBrowserレビュー：DL前にモデル適合を確認",
    intro: "LumaBrowserは、Windows・macOS・Linux向けの無料のAGPLデスクトップブラウザーです。言語・画像・動画・音声モデルを手元のコンピューターで実行し、ログイン中のタブでエージェントに作業させることもできます。米オハイオ州のLumabyte, LLCが所有しています。このレビューでは公式サイト、README、2.3.15のリリースをもとに、導入、ハードウェア、プライバシー、よくある失敗、代替候補を扱います。",
    metaDescription: "LumaBrowserは、モデルがお使いのGPUに合うかをダウンロード前に表示します。導入手順、プライバシー、エージェントのアクセス、代替候補を解説します。",
    twitterDescription: "ダウンロード前にローカルモデルがGPUに合うかを判定する無料のAGPLブラウザー。導入、プライバシー、代替候補を紹介します。",
    audience: "LumaBrowserが自分のコンピューターで何を動かすのか、接続したエージェントに何が見えるのか、何が外部へ送られるのかを知りたい方。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LumaBrowser レビュー",
    targetKeywords: [
      "lumabrowser レビュー",
      "lumabrowser ローカルai",
      "ローカルaiブラウザー",
      "ブラウザーエージェント mcp",
      "lumabrowser プライバシー",
      "lumabrowser agpl",
      "llama.cpp ブラウザー"
    ],
    current_hardware_mentioned: [
      "Mac with Apple Silicon",
      "Windows PC with NVIDIA, AMD or Intel GPU",
      "Linux PC"
    ],
    leadAnswerBlock: "**READMEによると、LumaBrowserはハードウェアを読み取り、モデルが動くか、どの程度の速度が見込めるかをダウンロード前に表示します。** ローカルの言語・画像・音声モデルを実行できる無料のAGPLブラウザーです（バージョン2.3.15、2026年12月30日公開）。接続したエージェントがブラウザーで見られるものは、その背後のモデルにも見えるため、信頼できるエージェントだけを接続してください。READMEによると、クラウドモデルを選ばない限りチャットとファイルは手元に残りますが、利用状況の送信とアップデート確認は初期設定で開発元に送られます。",
    quickAnswerTop: {
      ja: {
        question: "LumaBrowserはすべてを自分のコンピューターに留めますか。",
        answer: "開発元によると、閲覧内容、チャット、モデル、生成したメディア、ファイルはお使いのマシンに残り、クラウドモデルを選ばない限りチャットに入力した内容はどこにも送られません。5分ごとの利用状況の送信とアップデート確認は初期設定でlumabyte.comへ送られ、設定でオフにできます。また、ダウンロード前にモデルがGPUに合うかも表示されます。",
        bullets: [
          "Windows（x64とArm64）、Apple SiliconのmacOS、Linuxで動作します。",
          "無料でオープンソース（AGPL-3.0-or-later）です。商用ライセンスは別に提供されています。",
          "MCP・WebDriver・CDP経由のエージェント接続により、モデルがブラウザーにアクセスできます。",
          "速度はグラフィックスカード次第です。開発元によると、ダウンロード前に適合の目安が表示されます。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "LumaBrowserをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "LumaBrowserとは",
        anchor: "what-is-lumabrowser"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "LumaBrowserの導入手順",
        anchor: "setup"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "プライバシーとネットワーク利用",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総評",
        anchor: "verdict"
      },
      {
        label: "情報源",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LumaBrowserは、ローカルモデルの実行環境、チャット、画像・音声ツール、外部エージェントとの接続をまとめた無料のデスクトップブラウザーです。"
          },
          {
            type: "plain-terms",
            text: "ハードウェアに合ったモデルをダウンロードし、チャットしたり、エージェントに代わりにブラウジングさせたりできます。Claude CodeやPlaywrightなどのツールも接続できます。開発元によると、クラウドモデルを選ばない限り何もマシンの外へ出ません。"
          }
        ],
        items: [
          "保守状況：リリース2.3.15は2026年12月30日に公開されました。",
          "ライセンス：READMEによるとAGPL-3.0-or-laterです。非公開の改変向けにLumabyte, LLCが商用ライセンスを提供しています。",
          "インストーラー：はじめ方のページには、WindowsのSmartScreen警告と、macOSの「開発元を確認できない」警告が記載されています。Mac版はApple Siliconのみです。",
          "開発元：READMEと利用規約によると、米オハイオ州の企業Lumabyte, LLCです。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では使用していません。公式サイト、プライバシーページ、README、リリースページを2027年1月1日に確認してまとめたもので、プライバシーと速度に関する記述は開発元の説明です。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "LumaBrowserをインストールする前に",
        content: "**LumaBrowserはログイン済みのブラウザーをエージェントに渡せるため、接続をオンにする前に、どのエージェントをつなぐかを決めてください。**",
        items: [
          "[README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools)は、MCP・WebDriver・CDPのクライアントが見られるものはその背後のモデルにも見えること、またDockerではポート3000のREST APIが初期設定でキーを要求しないことを警告しています。",
          "既知の制限：開発元によると、バージョン・プラットフォーム・マシンIDを含む利用状況の送信が初期設定で5分ごとにlumabyte.comへ送られます。Mac版にはApple Siliconが必要で、Macでの画像生成はCPUで動きます。",
          "ご注意：READMEは音声機能の一つとして音声クローンを挙げていますが、同意に関する案内はありません。使用する権利のある音声だけをクローンしてください。",
          "代替候補：[BrowserOS](/ja/power-local-llm/browseros-review)、[Nanobrowser](/ja/power-local-llm/nanobrowser-review)、[Jan](/ja/power-local-llm/jan-review)。"
        ]
      },
      overview: {
        id: "what-is-lumabrowser",
        title: "LumaBrowserとは",
        content: [
          "**LumaBrowserは、ローカルの言語・画像・動画・音声モデルの実行環境、Web閲覧付きのチャット、タブ内で動くエージェントをまとめた、Chromiumベースのデスクトップブラウザーです。** [公式サイト](https://lumabyte.com)によると、別々のモデルサーバー、チャット画面、画像ツール、音声環境を1つのアプリに置き換えることを目指しています。",
          "OpenAIとAnthropic互換のローカルAPI、コマンドラインツール、MCP・ACP・WebDriver・CDP経由の外部エージェント接続も備えています。コードは[amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)にあります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        itemHeadings: true,
        content: [
          "**LumaBrowserはGitHubのリリースページからダウンロードするか、端末で1つのコマンドを実行して起動します。Windows・Mac・Linux向けのファイルは下記のとおりです。**"
        ],
        columns: [
          "システム",
          "ダウンロード"
        ],
        rows: [
          {
            "システム": "Windows（x64）",
            "ダウンロード": "[LumaBrowser.Setup.2.3.15.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15.exe)"
          },
          {
            "システム": "Windows（Arm64）",
            "ダウンロード": "[LumaBrowser.Setup.2.3.15-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15-arm64.exe)"
          },
          {
            "システム": "Windows（ポータブル）",
            "ダウンロード": "[LumaBrowser-2.3.15-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-portable.exe)"
          },
          {
            "システム": "Mac（Apple Silicon）",
            "ダウンロード": "[LumaBrowser-2.3.15-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.dmg)"
          },
          {
            "システム": "Linux（x64）",
            "ダウンロード": "[LumaBrowser-2.3.15.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15.AppImage)"
          },
          {
            "システム": "Linux（arm64）",
            "ダウンロード": "[LumaBrowser-2.3.15-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.AppImage)"
          },
          {
            "システム": "端末（Node 18以降）",
            "ダウンロード": "npx lumabrowser start（READMEのコマンド）"
          },
          {
            "システム": "公式サイト",
            "ダウンロード": "[lumabyte.com](https://lumabyte.com)"
          },
          {
            "システム": "プライバシーポリシー",
            "ダウンロード": "[lumabyte.com/privacy](https://lumabyte.com/privacy)"
          },
          {
            "システム": "ソースコード",
            "ダウンロード": "[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)"
          },
          {
            "システム": "価格とライセンス",
            "ダウンロード": "無料。AGPL-3.0-or-later、商用ライセンスは要問い合わせ"
          }
        ],
        note: "対象バージョン：2.3.15（GitHubのリリースページによると2026年12月30日公開）。2027年1月1日に確認した時点で、はじめ方のページのファイル名はまだ2.2.6でした。GitHubの最新リリースから取得してください。同ページによると、WindowsではSmartScreenの「Windows protected your PC」が表示される場合があり（More info→Run anyway）、macOSでは開発元を確認できないと表示される場合があります（右クリック→開く）。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "必要な環境",
        content: [
          "**LumaBrowserにはWindows、Apple SiliconのMac、またはLinuxが必要で、開発元はビデオメモリに応じてハードウェアを3段階に分けています。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "対応OS",
            "情報源の記載": "Windows x64またはArm64、Apple SiliconのmacOS（M1以降）、Linux x64またはarm64のAppImage"
          },
          {
            "項目": "ノートPC向け",
            "情報源の記載": "ビデオメモリ8 GB未満またはGPUなし：小型の言語モデル、音声"
          },
          {
            "項目": "ゲーミング向け",
            "情報源の記載": "8～24 GB：中規模の言語モデルと画像生成"
          },
          {
            "項目": "ハイエンド向け",
            "情報源の記載": "24 GB以上、または32 GB以上のMac：大型モデルと動画。音楽生成には約34 GBが必要"
          },
          {
            "項目": "GPU対応",
            "情報源の記載": "NVIDIA、AMD、Intel、Qualcomm Adreno、Apple Silicon。各ランタイムにCPU版あり"
          },
          {
            "項目": "ディスク",
            "情報源の記載": "はじめ方のページによるとインストーラーは約160 MB。モデルは別途必要"
          }
        ],
        note: "段階はREADMEによると最も大きい単一カードで決まります。Macでは画像生成がCPUで動くため、ゲーミング向けのグラフィックスカードより時間がかかります。"
      },
      setup: {
        id: "setup",
        title: "LumaBrowserの導入手順",
        content: [
          "**順序はREADMEと[はじめ方のページ](https://lumabyte.com/getting-started)に沿っています。**"
        ],
        numberedItems: [
          "[GitHubの最新リリース](https://github.com/amurgola/LumaBrowser/releases/latest)からお使いのOS用ファイルを入手するか、Node 18以降で`npx lumabrowser start`を実行します。",
          "アプリを開き、画像やエージェントが不要ならセットアップ画面で「Chat privately」を選びます。",
          "提案されたモデル、ダウンロード容量、空き容量を確認して「Set it up」をクリックします。",
          "最初のメッセージを送ります。モデルの読み込み中は初回の返答に数秒余分にかかります。",
          "任意：Modelsで別のモデルを試すか、LM Studio・Ollama・Hugging Faceキャッシュにあるモデルをリンクします。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**チャットでのウェブ調査。** READMEの例：「Search the web for the latest llama.cpp release and tell me in a few bullets what changed.」",
          "**コーディングエージェント用のブラウザー。** Settings > Editors & agentsで、Claude Code・Codex・Cline・OpenCode向けのMCP設定が書き込まれます。",
          "**自作コード向けのローカルAPI。** OpenAI・Anthropic互換APIは、有効にすると127.0.0.1:8317で待ち受けます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**大きすぎるモデルを選ぶ。** はじめ方のページによると、ゲーミングGPUで返答が遅い場合、多くはモデルがシステムメモリにあふれています。",
          "**Linuxのライブラリ不足。** Ubuntu 24.04では、初回起動前に`sudo apt install libfuse2t64 libnspr4 libnss3 libasound2t64 libgomp1`が必要と案内されています。",
          "**キーなしでポート3000を公開する。** READMEは、先にSettings > API & MCPでAPIキーを設定し、信頼できるエージェントだけを接続するよう求めています。",
          "**アンインストール後にモデルを残す。** 2段階目として、設定に表示されるモデルフォルダーも削除します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**ローカルモデル。** llama.cppとMLXのランタイム。ダウンロード前に各モデルへ適合バッジと予測速度が表示され、LM Studio、Ollama、Hugging Faceのキャッシュにあるモデルを連携できます。",
          "**画像・動画・音楽・音声。** 画像・動画・音楽の生成、音声認識、音声合成、音声クローン。READMEにはクローンに関する同意の案内はありません。",
          "**エージェントとコーディング。** 名前付きエージェント、端末とエディターでも動くコーディングエージェント、設定から行うClaude Code・Codex・Cline・OpenCodeとの接続。",
          "**コンピューター操作。** エージェントはデスクトップ上の他のアプリを操作でき、READMEによるとパスワード欄や決済の前には必ず確認します。",
          "**ローカルAPI。** 127.0.0.1:8317のOpenAI・Anthropic互換API、およびWebDriverとCDPのポート。いずれも初期設定ではオフです。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーとネットワーク利用",
        content: [
          "**READMEによると、閲覧内容、チャット、モデル、生成したメディア、ファイルはお使いのマシンに残り、クラウドモデルを選ばない限りチャットに入力した内容は送られません。** 外部へ送られるものも列挙されています。5分ごとの利用状況の送信（バージョン、プラットフォーム、マシンID）とアップデート確認がlumabyte.comへ送られ、どちらも初期設定でオンです。",
          "その他の通信は利用時に発生します。Googleからの拡張機能のダウンロード、CivitAIの検索とダウンロード、広告ブロックのリスト、各ホストからのランタイムとモデルです。利用状況の送信とアップデート確認は設定でオフにでき、READMEによると機能は利用状況の送信に依存しません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発元の説明です。クラウドモデル提供元が何を保持するかは、その提供元の規約によります。独立したセキュリティ監査は見つかりませんでした。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**モデル、チャット、ブラウザーを1つのアプリで使いたい方。** 上記の段階に合うグラフィックスカードまたはApple SiliconのMacをお持ちの場合です。",
          "**コーディングエージェント用にローカルのブラウザーを使いたい開発者。** 接続用のポートをlocalhostのままにできる方です。",
          "**エージェントのアクセスと送信データの一覧を先に読む方。** 接続したエージェントはあなたと同じタブを見るためです。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[BrowserOS](/ja/power-local-llm/browseros-review)",
            "対応プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "ChatモードでローカルのOllamaやLM Studioのモデルを使えるChromiumベースのAIブラウザー"
          },
          {
            "アプリ": "[Nanobrowser](/ja/power-local-llm/nanobrowser-review)",
            "対応プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "サイドパネルで動くChrome・Edge拡張のエージェント。モデルは同梱されない"
          },
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "対応プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache 2.0の派生",
            "主な違い": "独自エンジンのオフラインチャットアプリ。Webブラウザーではない"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／プロプライエタリ",
            "主な違い": "洗練されたGUIのモデルブラウザーとローカルサーバー。クローズドソース"
          }
        ],
        note: "競合の情報は頻繁に変わります。価格・ライセンス・対応プラットフォームは各アプリの公式ページでご確認ください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "エージェントは私がログインしているサイトを見られますか。",
            a: "READMEによると、接続した場合は見られます。MCP・WebDriver・CDPのクライアントが見られるものは、その背後のモデルにも見えます。READMEは信頼できるエージェントだけを接続し、ポートをlocalhostに保つよう勧めており、保存されたパスワードがモデルに表示されることはないとしています。"
          },
          {
            q: "LumaBrowserは開発元に何を送りますか。",
            a: "READMEには、5分ごとの利用状況の送信（バージョン、プラットフォーム、マシンID）とアップデート確認が挙げられており、どちらも初期設定でオンで、設定でオフにできます。"
          },
          {
            q: "IntelのMacで動きますか。",
            a: "READMEとはじめ方のページでは、MacのダウンロードはApple Silicon（M1以降）のみです。"
          },
          {
            q: "企業でも使えますか。",
            a: "READMEによると、改変していない公式ビルドを企業内で実行する場合も追加の手続きは不要です。改変版の公開や、ネットワーク経由で他者向けに実行する場合はAGPLの対象となり、商用ライセンスも用意されています。ご自身のケースについてはライセンス本文をご確認ください。"
          },
          {
            q: "LumaBrowserの最新バージョンは何ですか。",
            a: "GitHubの最新リリースは[2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15)で、2026年12月30日に公開されました。2027年1月1日に確認しています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "LumaBrowserは、ローカルの言語・画像・音声モデル、チャット、エージェント接続を1つのアプリにまとめた無料のオープンソースブラウザーで、外部へ送られるものの一覧も公開されています。一方で、利用状況の送信は初期設定でオンで、接続したエージェントはログイン中のタブを見られ、Mac版にはApple Siliconが必要です。プロジェクトは数か月前に始まったばかりで、ダウンロードページはリリースに追いついていません。エージェントのアクセスに関する警告と送信データの一覧を先に読む方に向いており、より用途の絞られたツールをお探しなら[Jan](/ja/power-local-llm/jan-review)や[Nanobrowser](/ja/power-local-llm/nanobrowser-review)と比べてください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[LumaBrowser公式サイト](https://lumabyte.com) — 機能、プラットフォーム、ダウンロード、はじめ方の手順。2026年12月25日に確認。",
          "[プライバシーポリシー](https://lumabyte.com/privacy) — データの取り扱いと会社に関する記載。",
          "[GitHubのLumaBrowser](https://github.com/amurgola/LumaBrowser) — README、ハードウェアの段階、送信データの一覧、ライセンス。",
          "[リリース2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15) — 公開日とインストーラーのファイル。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[BrowserOSのレビュー](/ja/power-local-llm/browseros-review) — ローカルのチャットモデルを使えるChromiumベースのAIブラウザー。",
          "[Nanobrowserのレビュー](/ja/power-local-llm/nanobrowser-review) — サイドパネルで動くブラウザーエージェント。",
          "[Janのレビュー](/ja/power-local-llm/jan-review) — 独自エンジンのオフラインチャットアプリ。",
          "[LM Studioのレビュー](/ja/power-local-llm/lm-studio-review) — モデルブラウザーとローカルサーバー。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "LumaBrowser 评测：下载前就能知道模型是否适合你的显卡",
    seoTitle: "LumaBrowser 评测：下载前检查模型适配",
    intro: "LumaBrowser 是面向 Windows、macOS 和 Linux 的免费 AGPL 桌面浏览器，在你自己的电脑上运行语言、图像、视频和语音模型，并可让代理在你已登录的标签页中工作。它归俄亥俄州的 Lumabyte, LLC 所有。本文依据官网、README 和 2.3.15 发布版，介绍安装、硬件、隐私、常见错误和替代方案。",
    metaDescription: "LumaBrowser 在下载前就显示模型是否适合你的显卡。本文介绍安装步骤、隐私与联网情况、代理访问风险和替代方案。",
    twitterDescription: "一款免费的 AGPL 浏览器，下载前就为你的显卡评估每个本地模型。安装、隐私与替代方案。",
    audience: "想了解 LumaBrowser 在自己电脑上运行什么、连接的代理能看到什么、哪些数据会离开设备的读者。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LumaBrowser 评测",
    targetKeywords: [
      "lumabrowser 评测",
      "lumabrowser 本地ai",
      "本地 ai 浏览器",
      "浏览器代理 mcp",
      "lumabrowser 隐私",
      "lumabrowser agpl",
      "llama.cpp 浏览器"
    ],
    current_hardware_mentioned: [
      "Mac with Apple Silicon",
      "Windows PC with NVIDIA, AMD or Intel GPU",
      "Linux PC"
    ],
    leadAnswerBlock: "**据其 README，LumaBrowser 会读取你的硬件，在下载前显示模型是否适配以及预计运行速度。** 它是一款免费的 AGPL 浏览器，可运行本地语言、图像和语音模型（版本 2.3.15，2026 年 12 月 30 日发布）。已连接代理在浏览器中能看到的内容，其背后的模型也能看到，因此只连接你信任的代理。据 README，除非选择云端模型，聊天和文件都保留在你的电脑上，但使用情况回传和更新检查默认会发给开发者。",
    quickAnswerTop: {
      zh: {
        question: "LumaBrowser 会把所有内容都留在我的电脑上吗？",
        answer: "开发者表示，你的浏览记录、聊天、模型、生成的媒体和文件都留在你的设备上，除非你选择云端模型，否则你在聊天中输入的内容不会被发送到任何地方。每五分钟一次的使用情况上报和更新检查默认会发往 lumabyte.com，可在设置中关闭。下载之前，应用还会显示模型是否适合你的显卡。",
        bullets: [
          "可在 Windows（x64 和 Arm64）、搭载 Apple Silicon 的 macOS 和 Linux 上运行。",
          "免费开源，采用 AGPL-3.0-or-later；另提供商业许可。",
          "通过 MCP、WebDriver 和 CDP 连接的代理会让模型能够访问你的浏览器。",
          "速度取决于你的显卡；开发者称，应用会在下载前显示适配估算。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 LumaBrowser 之前",
        anchor: "before-you-install"
      },
      {
        label: "LumaBrowser 是什么？",
        anchor: "what-is-lumabrowser"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "配置要求",
        anchor: "requirements"
      },
      {
        label: "如何安装和设置 LumaBrowser",
        anchor: "setup"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "隐私与网络使用",
        anchor: "privacy"
      },
      {
        label: "适合哪些人",
        anchor: "who-should-use"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LumaBrowser 是一款免费的桌面浏览器，集成了本地模型运行环境、聊天、图像和语音工具，并支持连接外部代理。"
          },
          {
            type: "plain-terms",
            text: "你下载与自己硬件相匹配的模型，与它聊天或让代理替你浏览，还可以接入 Claude Code 或 Playwright 等工具；开发者称，除非你选择云端模型，否则不会有数据离开设备。"
          }
        ],
        items: [
          "维护情况：2.3.15 版本于 2026 年 12 月 30 日发布。",
          "许可证：根据 README 为 AGPL-3.0-or-later；Lumabyte, LLC 为私有修改提供商业许可。",
          "安装包：入门页面描述了 Windows 的 SmartScreen 提示和 macOS 的“无法验证开发者”提示；Mac 版仅支持 Apple Silicon。",
          "开发者：根据 README 和服务条款，为美国俄亥俄州公司 Lumabyte, LLC。"
        ],
        callouts: [
          {
            type: "note",
            text: "我们未实际上手使用。本文依据官网、隐私页、README 和发布页（2027 年 1 月 1 日查阅）；有关隐私和速度的说法来自开发者。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 LumaBrowser 之前",
        content: "**LumaBrowser 可以把你已登录的浏览器交给代理，因此在开启任何连接之前，请先决定要接入哪些代理。**",
        items: [
          "[README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) 警告，MCP、WebDriver 或 CDP 客户端能看到的内容，其背后的模型也能看到；在 Docker 中，其 3000 端口的 REST API 默认不需要密钥。",
          "已知限制：开发者称，包含版本、平台和设备 ID 的使用情况上报默认每五分钟发送一次到 lumabyte.com，Mac 版需要 Apple Silicon，Mac 上的图像生成在 CPU 上运行。",
          "请注意：README 把语音克隆列为语音功能之一，但没有给出同意方面的指引，因此请只克隆你有权使用的声音。",
          "替代方案：[BrowserOS](/zh/power-local-llm/browseros-review)、[Nanobrowser](/zh/power-local-llm/nanobrowser-review) 或 [Jan](/zh/power-local-llm/jan-review)。"
        ]
      },
      overview: {
        id: "what-is-lumabrowser",
        title: "LumaBrowser 是什么？",
        content: [
          "**LumaBrowser 是基于 Chromium 的桌面浏览器，集成了本地语言、图像、视频和语音模型的运行环境、可联网浏览的聊天，以及在你的标签页中工作的代理。** 根据[官方网站](https://lumabyte.com)，它希望用一个应用取代单独的模型服务器、聊天界面、图像工具和语音套件。",
          "它还提供兼容 OpenAI 和 Anthropic 的本地 API、命令行工具，以及通过 MCP、ACP、WebDriver 和 CDP 连接外部代理的方式。代码位于 [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        itemHeadings: true,
        content: [
          "**LumaBrowser 可从 GitHub 发布页下载，或用一条终端命令启动；Windows、Mac 和 Linux 的文件列在下方。**"
        ],
        columns: [
          "系统",
          "下载"
        ],
        rows: [
          {
            "系统": "Windows（x64）",
            "下载": "[LumaBrowser.Setup.2.3.15.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15.exe)"
          },
          {
            "系统": "Windows（Arm64）",
            "下载": "[LumaBrowser.Setup.2.3.15-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15-arm64.exe)"
          },
          {
            "系统": "Windows（便携版）",
            "下载": "[LumaBrowser-2.3.15-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-portable.exe)"
          },
          {
            "系统": "Mac（Apple Silicon）",
            "下载": "[LumaBrowser-2.3.15-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.dmg)"
          },
          {
            "系统": "Linux（x64）",
            "下载": "[LumaBrowser-2.3.15.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15.AppImage)"
          },
          {
            "系统": "Linux（arm64）",
            "下载": "[LumaBrowser-2.3.15-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.AppImage)"
          },
          {
            "系统": "终端（Node 18 或更高）",
            "下载": "npx lumabrowser start（README 中的命令）"
          },
          {
            "系统": "官方网站",
            "下载": "[lumabyte.com](https://lumabyte.com)"
          },
          {
            "系统": "隐私政策",
            "下载": "[lumabyte.com/privacy](https://lumabyte.com/privacy)"
          },
          {
            "系统": "源代码",
            "下载": "[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)"
          },
          {
            "系统": "价格与许可证",
            "下载": "免费；AGPL-3.0-or-later，商业许可需另行咨询"
          }
        ],
        note: "评测版本：2.3.15，据 GitHub 发布页于 2026 年 12 月 30 日发布。2027 年 1 月 1 日查阅时，入门页面的文件名仍显示 2.2.6，请从 GitHub 最新发布版下载。该页面称 Windows 可能弹出 SmartScreen 的 \"Windows protected your PC\" 提示（点 More info，再点 Run anyway），macOS 可能提示无法验证开发者（右键点按，选择打开）。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "配置要求",
        content: [
          "**LumaBrowser 需要 Windows、Apple Silicon Mac 或 Linux，开发者按显存把硬件分为三个档次。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "操作系统",
            "来源说明": "Windows x64 或 Arm64，搭载 Apple Silicon 的 macOS（M1 或更新），Linux x64 或 arm64 AppImage"
          },
          {
            "项目": "笔记本档",
            "来源说明": "显存不足 8 GB 或无 GPU：小型语言模型、语音"
          },
          {
            "项目": "游戏档",
            "来源说明": "8 至 24 GB：中型语言模型和图像生成"
          },
          {
            "项目": "高端档",
            "来源说明": "24 GB 或以上，或 32 GB 以上的 Mac：大型模型和视频；音乐生成约需 34 GB"
          },
          {
            "项目": "GPU 支持",
            "来源说明": "NVIDIA、AMD、Intel、Qualcomm Adreno 和 Apple Silicon；每个运行环境都有 CPU 版"
          },
          {
            "项目": "磁盘",
            "来源说明": "根据入门页面，安装包约 160 MB；模型另计"
          }
        ],
        note: "根据 README，档次按你最大的单张显卡划分。Mac 上的图像生成在 CPU 上运行，因此比游戏显卡更慢。"
      },
      setup: {
        id: "setup",
        title: "如何安装和设置 LumaBrowser",
        content: [
          "**步骤顺序依据 README 和[入门页面](https://lumabyte.com/getting-started)。**"
        ],
        numberedItems: [
          "从 [GitHub 最新发布版](https://github.com/amurgola/LumaBrowser/releases/latest)下载对应系统的文件，或在 Node 18 及以上环境运行 `npx lumabrowser start`。",
          "打开应用，如果不需要图像或代理功能，在设置向导中选择 \"Chat privately\"。",
          "核对推荐的模型、下载大小和可用磁盘空间，然后点击 \"Set it up\"。",
          "发送第一条消息。模型加载期间，首次回复会多等几秒。",
          "可选：在 Models 中尝试其他模型，或链接 LM Studio、Ollama 或 Hugging Face 缓存中已有的模型。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**在聊天中做网页调研。** README 示例：\"Search the web for the latest llama.cpp release and tell me in a few bullets what changed.\"",
          "**给编程代理用的浏览器。** Settings > Editors & agents 会为 Claude Code、Codex、Cline 或 OpenCode 写入 MCP 配置。",
          "**供自有代码调用的本地 API。** 兼容 OpenAI 和 Anthropic 的 API 在开启后监听 127.0.0.1:8317。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**选了过大的模型。** 入门页面称，游戏显卡上回复缓慢通常说明模型溢出到了系统内存。",
          "**缺少 Linux 依赖库。** 对 Ubuntu 24.04，页面要求首次启动前执行 `sudo apt install libfuse2t64 libnspr4 libnss3 libasound2t64 libgomp1`。",
          "**不设密钥就开放 3000 端口。** README 要求先在 Settings > API & MCP 中设置 API 密钥，并只连接信任的代理。",
          "**卸载后遗留模型。** 第二步还要删除设置中显示的模型文件夹。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        items: [
          "**本地模型。** llama.cpp 和 MLX 运行环境；下载前每个模型都会显示适配徽章和预估速度，已在 LM Studio、Ollama 或 Hugging Face 缓存中的模型可以直接关联。",
          "**图像、视频、音乐和语音。** 图像、视频和音乐生成、语音转文字、文字转语音以及语音克隆；README 没有给出克隆的同意指引。",
          "**代理与编程。** 命名代理、同样可在终端和编辑器中运行的编程代理，以及在设置中为 Claude Code、Codex、Cline 和 OpenCode 建立的连接。",
          "**电脑操作。** 代理可以操作桌面上的其他应用，并且根据 README，在遇到密码输入框或结账时总会先询问。",
          "**本地 API。** 位于 127.0.0.1:8317 的兼容 OpenAI 和 Anthropic 的 API，以及 WebDriver 和 CDP 端口，默认均为关闭。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与网络使用",
        content: [
          "**README 称，你的浏览记录、聊天、模型、生成的媒体和文件都留在你的设备上，除非你选择云端模型，否则你在聊天中输入的内容不会被发送。** 它列出了会外发的内容：每五分钟一次的使用情况上报（版本、平台和设备 ID）和更新检查，发往 lumabyte.com，两者默认开启。",
          "其他连接在使用时发生：从 Google 下载扩展、CivitAI 的搜索和下载、广告拦截列表，以及来自各托管方的运行环境和模型。使用情况上报和更新检查可在设置中关闭，README 称没有任何功能依赖该上报。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是开发者的说法。云端模型提供方保留哪些数据，取决于该提供方自己的条款。未找到独立的安全审计。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**想把模型、聊天和浏览器放进一个应用的用户**，并且拥有符合档次的显卡或 Apple Silicon Mac。",
          "**想为编程代理使用本地浏览器的开发者**，并且会把连接端口保持在 localhost。",
          "**会先阅读代理访问和外发数据清单的人**，因为已连接的代理看到的标签页与你相同。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[BrowserOS](/zh/power-local-llm/browseros-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "基于 Chromium 的 AI 浏览器，聊天模式可使用本地 Ollama 或 LM Studio 模型"
          },
          {
            "应用": "[Nanobrowser](/zh/power-local-llm/nanobrowser-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "侧边栏中的 Chrome 和 Edge 扩展代理；不自带模型"
          },
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / Apache 2.0 变体",
            "主要区别": "带自有引擎的离线聊天应用；不是网页浏览器"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / 专有",
            "主要区别": "界面精致的模型浏览器和本地服务器；闭源"
          }
        ],
        note: "竞品信息经常变化，请以各应用自己的页面为准，确认其当前价格、许可证和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "代理能看到我已登录的网站吗？",
            a: "根据 README，如果你连接了代理就能看到：MCP、WebDriver 或 CDP 客户端能看到的内容，其背后的模型也能看到。README 建议只连接你信任的代理，并把端口保持在 localhost，还称已保存的密码从不会展示给模型。"
          },
          {
            q: "LumaBrowser 会向开发者发送什么？",
            a: "README 列出了每五分钟一次的使用情况上报（版本、平台和设备 ID）和更新检查，两者默认开启，可在设置中关闭。"
          },
          {
            q: "能在 Intel Mac 上运行吗？",
            a: "README 和入门页面只列出了 Apple Silicon（M1 或更新）的 Mac 下载。"
          },
          {
            q: "公司可以使用吗？",
            a: "根据 README，运行未经修改的官方版本（包括在公司内部）无需任何额外手续；发布修改版，或通过网络为他人运行修改版，适用 AGPL，并有商业许可可选。请根据你的情况查阅许可证文本。"
          },
          {
            q: "LumaBrowser 的最新版本是什么？",
            a: "GitHub 上的最新版本是 [2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15)，于 2026 年 12 月 30 日发布。2027 年 1 月 1 日核实。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "LumaBrowser 是一款免费开源浏览器，把本地语言、图像和语音模型、聊天与代理连接集成在一个应用中，并公布了哪些数据会离开设备。不足在于，使用情况上报默认开启，已连接的代理能看到你已登录的标签页，Mac 版需要 Apple Silicon，项目只有几个月，下载页面也落后于最新版本。它适合会先阅读代理访问警告和数据清单的人；想要功能更集中的工具，可以对比 [Jan](/zh/power-local-llm/jan-review) 或 [Nanobrowser](/zh/power-local-llm/nanobrowser-review)。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[LumaBrowser 官方网站](https://lumabyte.com) — 功能、平台、下载和入门步骤，核对日期 2026年12月25日。",
          "[隐私政策](https://lumabyte.com/privacy) — 数据处理方式和公司信息。",
          "[GitHub 上的 LumaBrowser](https://github.com/amurgola/LumaBrowser) — README、硬件档次、外发数据清单和许可证。",
          "[2.3.15 版本发布页](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15) — 发布日期和安装文件。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[BrowserOS 评测](/zh/power-local-llm/browseros-review) — 带本地聊天模型的 Chromium AI 浏览器。",
          "[Nanobrowser 评测](/zh/power-local-llm/nanobrowser-review) — 侧边栏中的浏览器代理。",
          "[Jan 评测](/zh/power-local-llm/jan-review) — 带自有引擎的离线聊天应用。",
          "[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — 模型浏览器和本地服务器。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة LumaBrowser: اعرف ملاءمة النموذج قبل تنزيله",
    seoTitle: "مراجعة LumaBrowser: فحص ملاءمة النموذج قبل التنزيل",
    intro: "LumaBrowser متصفح سطح مكتب مجاني برخصة AGPL لأنظمة Windows وmacOS وLinux، يشغّل نماذج اللغة والصور والفيديو والصوت على جهازك ويمكنه أن يدع وكلاء يعملون في علامات التبويب التي سجّلت الدخول فيها. تملكه شركة Lumabyte, LLC في ولاية أوهايو. تتناول هذه المراجعة الإعداد والعتاد والخصوصية والأخطاء الشائعة والبدائل استنادًا إلى الموقع الرسمي وREADME والإصدار 2.3.15.",
    metaDescription: "يعرض LumaBrowser قبل التنزيل ما إذا كان النموذج يناسب بطاقتك الرسومية. خطوات الإعداد والخصوصية ووصول الوكلاء والبدائل.",
    twitterDescription: "متصفح AGPL مجاني يقيّم كل نموذج محلي مقابل بطاقتك الرسومية قبل التنزيل. الإعداد والخصوصية والبدائل.",
    audience: "من يريدون معرفة ما يشغّله LumaBrowser على حاسوبهم، وما يستطيع الوكيل المتصل رؤيته وما يغادر الجهاز.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة LumaBrowser",
    targetKeywords: [
      "مراجعة lumabrowser",
      "lumabrowser ذكاء اصطناعي محلي",
      "متصفح ذكاء اصطناعي محلي",
      "وكيل متصفح mcp",
      "lumabrowser الخصوصية",
      "lumabrowser agpl",
      "متصفح llama.cpp"
    ],
    current_hardware_mentioned: [
      "Mac with Apple Silicon",
      "Windows PC with NVIDIA, AMD or Intel GPU",
      "Linux PC"
    ],
    leadAnswerBlock: "**بحسب README، يقرأ LumaBrowser عتادك ويعرض قبل التنزيل ما إذا كان النموذج مناسبًا وما السرعة المتوقعة.** وهو متصفح مجاني برخصة AGPL يشغّل نماذج محلية للغة والصور والصوت (الإصدار 2.3.15 المنشور في 30 ديسمبر 2026). كل ما يراه وكيل متصل في متصفحك يراه النموذج الذي خلفه، لذا لا تربط إلا وكلاء تثق بهم. وبحسب README تبقى المحادثات والملفات على جهازك ما لم تختر نموذجًا سحابيًا، بينما يُرسل إشعار استخدام وفحص تحديثات إلى المطوّر افتراضيًا.",
    quickAnswerTop: {
      ar: {
        question: "هل يُبقي LumaBrowser كل شيء على حاسوبي؟",
        answer: "بحسب المطوّر، يبقى التصفح والمحادثات والنماذج والوسائط المولَّدة والملفات على جهازك، ولا يُرسَل أي شيء تكتبه في محادثة ما لم تختر نموذجًا سحابيًا. أما إشعار الاستخدام كل خمس دقائق وفحص التحديثات فيُرسَلان افتراضيًا إلى lumabyte.com ويمكن إيقافهما من الإعدادات. وقبل أي تنزيل يعرض التطبيق أيضًا ما إذا كان النموذج يناسب بطاقتك الرسومية.",
        bullets: [
          "يعمل على Windows (x64 وArm64) وmacOS بمعالج Apple Silicon وLinux.",
          "مجاني ومفتوح المصدر برخصة AGPL-3.0-or-later؛ وتُعرض رخصة تجارية بشكل منفصل.",
          "اتصالات الوكلاء عبر MCP وWebDriver وCDP تمنح النموذج وصولًا إلى متصفحك.",
          "تعتمد السرعة على بطاقة الرسومات؛ وبحسب المطوّر يعرض التطبيق تقديرًا للملاءمة قبل التنزيل."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت LumaBrowser",
        anchor: "before-you-install"
      },
      {
        label: "ما هو LumaBrowser؟",
        anchor: "what-is-lumabrowser"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "ما تحتاجه",
        anchor: "requirements"
      },
      {
        label: "كيفية إعداد LumaBrowser",
        anchor: "setup"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "الخصوصية واستخدام الشبكة",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LumaBrowser متصفح سطح مكتب مجاني يجمع بيئات تشغيل النماذج المحلية والمحادثة وأدوات الصور والصوت وطريقة لربط وكلاء خارجيين."
          },
          {
            type: "plain-terms",
            text: "تنزّل نموذجًا مناسبًا لعتادك، وتحادثه أو تدع وكيلًا يتصفح نيابةً عنك، ويمكنك ربط أدوات مثل Claude Code أو Playwright؛ وبحسب المطوّر لا يغادر شيء الجهاز ما لم تختر نموذجًا سحابيًا."
          }
        ],
        items: [
          "الصيانة: نُشر الإصدار 2.3.15 في 30 ديسمبر 2026.",
          "الرخصة: AGPL-3.0-or-later بحسب README؛ وتعرض Lumabyte, LLC رخصة تجارية للتعديلات الخاصة.",
          "المثبّتات: تصف صفحة البدء تنبيه SmartScreen في Windows وتنبيه المطوّر غير الموثّق في macOS؛ وإصدارات Mac لمعالجات Apple Silicon فقط.",
          "الجهة المطوِّرة: Lumabyte, LLC، شركة في ولاية أوهايو بحسب README وصفحة الشروط."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عمليًا. تستند المراجعة إلى الموقع الرسمي وصفحة الخصوصية وREADME وصفحة الإصدارات، وقد قُرئت في 1 يناير 2027؛ وما يرد عن الخصوصية والسرعة هو من كلام المطوّر."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت LumaBrowser",
        content: "**يمكن لـ LumaBrowser أن يسلّم وكيلًا متصفحك المسجَّل الدخول فيه، لذا حدّد الوكلاء الذين ستربطهم قبل تشغيل أي اتصال.**",
        items: [
          "يحذّر ملف [README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools) من أن ما يراه عميل MCP أو WebDriver أو CDP يراه النموذج خلفه، ومن أن واجهة REST على المنفذ 3000 لا تطلب مفتاحًا افتراضيًا في Docker.",
          "حدود معروفة: بحسب المطوّر، يُرسَل افتراضيًا كل خمس دقائق إشعار استخدام يتضمن الإصدار والمنصة ومعرّف الجهاز إلى lumabyte.com، وإصدارات Mac تتطلب Apple Silicon، وتوليد الصور على Mac يعمل على المعالج.",
          "تنبيه: يذكر README استنساخ الصوت ضمن ميزات الصوت ولا يقدّم إرشادًا بشأن الموافقة، لذا لا تستنسخ إلا صوتًا يحق لك استخدامه.",
          "البدائل: [BrowserOS](/ar/power-local-llm/browseros-review) أو [Nanobrowser](/ar/power-local-llm/nanobrowser-review) أو [Jan](/ar/power-local-llm/jan-review)."
        ]
      },
      overview: {
        id: "what-is-lumabrowser",
        title: "ما هو LumaBrowser؟",
        content: [
          "**LumaBrowser متصفح سطح مكتب مبني على Chromium يجمع بيئات تشغيل لنماذج اللغة والصور والفيديو والصوت المحلية، ومحادثة مع تصفح الويب، ووكلاء يعملون في علامات التبويب لديك.** بحسب [الموقع الرسمي](https://lumabyte.com)، يهدف إلى استبدال خادم نماذج ومحادثة وأداة صور ومنظومة صوت منفصلة بتطبيق واحد.",
          "ويتيح كذلك واجهة محلية متوافقة مع OpenAI وAnthropic وأداة سطر أوامر واتصالات لوكلاء خارجيين عبر MCP وACP وWebDriver وCDP. الشيفرة في [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        itemHeadings: true,
        content: [
          "**يُنزَّل LumaBrowser من صفحة إصدارات GitHub أو يُشغَّل بأمر واحد في الطرفية؛ وملفات Windows وMac وLinux مدرجة أدناه.**"
        ],
        columns: [
          "النظام",
          "التنزيل"
        ],
        rows: [
          {
            "النظام": "Windows (x64)",
            "التنزيل": "[LumaBrowser.Setup.2.3.15.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15.exe)"
          },
          {
            "النظام": "Windows (Arm64)",
            "التنزيل": "[LumaBrowser.Setup.2.3.15-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15-arm64.exe)"
          },
          {
            "النظام": "Windows (محمول)",
            "التنزيل": "[LumaBrowser-2.3.15-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-portable.exe)"
          },
          {
            "النظام": "Mac (Apple Silicon)",
            "التنزيل": "[LumaBrowser-2.3.15-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.dmg)"
          },
          {
            "النظام": "Linux (x64)",
            "التنزيل": "[LumaBrowser-2.3.15.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15.AppImage)"
          },
          {
            "النظام": "Linux (arm64)",
            "التنزيل": "[LumaBrowser-2.3.15-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.AppImage)"
          },
          {
            "النظام": "الطرفية (Node 18 أو أحدث)",
            "التنزيل": "npx lumabrowser start (الأمر من README)"
          },
          {
            "النظام": "الموقع",
            "التنزيل": "[lumabyte.com](https://lumabyte.com)"
          },
          {
            "النظام": "سياسة الخصوصية",
            "التنزيل": "[lumabyte.com/privacy](https://lumabyte.com/privacy)"
          },
          {
            "النظام": "الشيفرة المصدرية",
            "التنزيل": "[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)"
          },
          {
            "النظام": "السعر والرخصة",
            "التنزيل": "مجاني؛ AGPL-3.0-or-later، ورخصة تجارية عند الطلب"
          }
        ],
        note: "الإصدار الذي تتناوله المراجعة: 2.3.15، نُشر في 30 ديسمبر 2026 بحسب صفحة الإصدارات في GitHub. كانت صفحة البدء عند قراءتها في 1 يناير 2027 لا تزال تعرض الإصدار 2.2.6 في أسماء الملفات، لذا نزّل الملف من أحدث إصدار على GitHub. وتقول الصفحة إن Windows قد يعرض تنبيه SmartScreen ‏\"Windows protected your PC\" (اختر More info ثم Run anyway) وإن macOS قد يذكر أنه لا يمكن التحقق من المطوّر (نقرة يمنى ثم فتح)."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "ما تحتاجه",
        content: [
          "**يحتاج LumaBrowser إلى Windows أو Mac بمعالج Apple Silicon أو Linux، ويقسّم المطوّر العتاد إلى ثلاث فئات بحسب ذاكرة الفيديو.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Windows x64 أو Arm64، وmacOS بمعالج Apple Silicon (M1 أو أحدث)، وLinux بصيغة AppImage لمعمارية x64 أو arm64"
          },
          {
            "البند": "فئة الحاسوب المحمول",
            "ما تقوله المصادر": "أقل من 8 GB من ذاكرة الفيديو أو بلا GPU: نماذج لغة صغيرة وكلام وأصوات"
          },
          {
            "البند": "فئة الألعاب",
            "ما تقوله المصادر": "من 8 إلى 24 GB: نماذج لغة متوسطة وتوليد صور"
          },
          {
            "البند": "الفئة العليا",
            "ما تقوله المصادر": "24 GB أو أكثر، أو Mac بذاكرة 32 GB فأكثر: نماذج كبيرة وفيديو؛ والموسيقى تحتاج نحو 34 GB"
          },
          {
            "البند": "دعم GPU",
            "ما تقوله المصادر": "NVIDIA وAMD وIntel وQualcomm Adreno وApple Silicon؛ ونسخ CPU لكل بيئة تشغيل"
          },
          {
            "البند": "القرص",
            "ما تقوله المصادر": "المثبّت نحو 160 MB بحسب صفحة البدء؛ وكل نموذج يُضاف إليه"
          }
        ],
        note: "تُحدَّد الفئات بحسب أكبر بطاقة منفردة لديك، بحسب README. وتوليد الصور على Mac يعمل على المعالج، لذا تستغرق الصور وقتًا أطول من بطاقة رسومات للألعاب."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد LumaBrowser",
        content: [
          "**يتبع الترتيب ملف README و[صفحة البدء](https://lumabyte.com/getting-started).**"
        ],
        numberedItems: [
          "نزّل ملف نظامك من [أحدث إصدار على GitHub](https://github.com/amurgola/LumaBrowser/releases/latest) أو شغّل `npx lumabrowser start` مع Node 18 أو أحدث.",
          "افتح التطبيق واختر \"Chat privately\" في معالج الإعداد ما لم تكن بحاجة إلى الصور أو الوكلاء.",
          "راجع النموذج المقترح وحجم التنزيل والمساحة الحرة ثم انقر \"Set it up\".",
          "أرسل رسالة أولى. يستغرق الرد الأول بضع ثوانٍ إضافية أثناء تحميل النموذج.",
          "اختياري: جرّب نماذج أخرى في Models أو اربط نماذج موجودة لديك في LM Studio أو Ollama أو ذاكرة Hugging Face المؤقتة."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**بحث على الويب من المحادثة.** مثال README: ‏\"Search the web for the latest llama.cpp release and tell me in a few bullets what changed.\"",
          "**متصفح لوكلاء البرمجة.** يكتب Settings > Editors & agents إعداد MCP لـ Claude Code أو Codex أو Cline أو OpenCode.",
          "**واجهة API محلية لشيفرتك.** تستمع واجهة متوافقة مع OpenAI وAnthropic على 127.0.0.1:8317 بعد تفعيلها."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**اختيار نموذج أكبر من اللازم.** تقول صفحة البدء إن بطء الردود على بطاقة ألعاب يعني غالبًا أن النموذج يتجاوز إلى ذاكرة النظام.",
          "**مكتبات Linux ناقصة.** لنظام Ubuntu 24.04 تذكر الصفحة الأمر `sudo apt install libfuse2t64 libnspr4 libnss3 libasound2t64 libgomp1` قبل التشغيل الأول.",
          "**فتح المنفذ 3000 دون مفتاح.** يطلب README تعيين مفتاح API أولًا في Settings > API & MCP وربط وكلاء موثوقين فقط.",
          "**ترك النماذج بعد إلغاء التثبيت.** احذف كخطوة ثانية مجلد النماذج الظاهر في الإعدادات."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        items: [
          "**نماذج محلية.** بيئتا تشغيل llama.cpp وMLX؛ وتظهر شارة ملاءمة وسرعة متوقعة على كل نموذج قبل التنزيل، ويمكن ربط النماذج الموجودة في LM Studio أو Ollama أو ذاكرة Hugging Face المؤقتة.",
          "**الصور والفيديو والموسيقى والصوت.** توليد الصور والفيديو والموسيقى، وتحويل الكلام إلى نص، وتحويل النص إلى كلام، واستنساخ الصوت؛ ولا يقدّم README إرشادًا بشأن الموافقة عند الاستنساخ.",
          "**الوكلاء والبرمجة.** وكلاء مسمّون، ووكيل برمجة يعمل أيضًا في الطرفية والمحرر، واتصالات لـ Claude Code وCodex وCline وOpenCode من الإعدادات.",
          "**التحكم بالحاسوب.** يستطيع الوكيل تشغيل تطبيقات أخرى على سطح مكتبك، وبحسب README يسأل دائمًا قبل حقل كلمة المرور أو الدفع.",
          "**واجهة محلية.** واجهة متوافقة مع OpenAI وAnthropic على 127.0.0.1:8317، ومنفذا WebDriver وCDP، وكلها متوقفة افتراضيًا."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية واستخدام الشبكة",
        content: [
          "**يقول README إن التصفح والمحادثات والنماذج والوسائط المولَّدة والملفات تبقى على جهازك، وإن ما تكتبه في محادثة لا يُرسَل ما لم تختر نموذجًا سحابيًا.** ويسرد ما يخرج فعلًا: إشعار استخدام (الإصدار والمنصة ومعرّف الجهاز، كل خمس دقائق) وفحص تحديثات إلى lumabyte.com، وكلاهما مفعّل افتراضيًا.",
          "وتحدث اتصالات أخرى عند الاستخدام: تنزيل الإضافات من Google، وعمليات البحث والتنزيل من CivitAI، وقوائم حظر الإعلانات، وبيئات التشغيل والنماذج من مضيفيها. ويمكن إيقاف الإشعار وفحص التحديثات من الإعدادات، ويقول README إن لا ميزة تعتمد على الإشعار."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المطوّر. وما يحتفظ به مزوّد النموذج السحابي تحكمه شروطه الخاصة. لم يُعثر على تدقيق أمني مستقل."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**من يريدون النماذج والمحادثة والمتصفح في تطبيق واحد** ولديهم بطاقة رسومات أو Mac بمعالج Apple Silicon تناسب الفئات.",
          "**المطوّرون الذين يريدون متصفحًا محليًا لوكلاء البرمجة** وسيُبقون منافذ الاتصال على localhost.",
          "**من يقرؤون أولًا قائمتي وصول الوكلاء والبيانات المُرسَلة،** لأن الوكلاء المتصلين يرون علامات التبويب نفسها التي تراها."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأبرز"
        ],
        rows: [
          {
            "التطبيق": "[BrowserOS](/ar/power-local-llm/browseros-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / AGPL-3.0",
            "الفرق الأبرز": "متصفح ذكاء اصطناعي مبني على Chromium يمكن لوضع المحادثة فيه استخدام نماذج Ollama أو LM Studio المحلية"
          },
          {
            "التطبيق": "[Nanobrowser](/ar/power-local-llm/nanobrowser-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الأبرز": "وكيل كإضافة لـ Chrome وEdge في لوحة جانبية؛ بلا نموذج مضمَّن"
          },
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / نسخة معدّلة من Apache 2.0",
            "الفرق الأبرز": "تطبيق محادثة دون اتصال بمحرك خاص؛ وليس متصفح ويب"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / مملوك",
            "الفرق الأبرز": "متصفح نماذج وخادم محلي بواجهة متقنة؛ مغلق المصدر"
          }
        ],
        note: "تتغير بيانات المنافسين كثيرًا؛ تحقق من السعر والرخصة والمنصات في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يستطيع وكيل رؤية المواقع التي سجّلت الدخول فيها؟",
            a: "بحسب README، نعم إن ربطتَ واحدًا: ما يراه عميل MCP أو WebDriver أو CDP يراه النموذج خلفه. وينصح README بربط وكلاء موثوقين فقط وإبقاء المنافذ على localhost، ويقول إن كلمات المرور المحفوظة لا تُعرض أبدًا على نموذج."
          },
          {
            q: "ماذا يرسل LumaBrowser إلى المطوّر؟",
            a: "يذكر README إشعار استخدام (الإصدار والمنصة ومعرّف الجهاز، كل خمس دقائق) وفحص تحديثات، وكلاهما مفعّل افتراضيًا ويمكن إيقافه من الإعدادات."
          },
          {
            q: "هل يعمل على Mac بمعالج Intel؟",
            a: "يسرد README وصفحة البدء تنزيلات Mac لمعالجات Apple Silicon فقط (M1 أو أحدث)."
          },
          {
            q: "هل يمكن لشركة استخدامه؟",
            a: "بحسب README، لا يتطلب تشغيل الإصدارات الرسمية غير المعدّلة، ومنه داخل شركة، أي شيء إضافي؛ أما نشر نسخ معدّلة أو تشغيلها للآخرين عبر شبكة فيندرج تحت AGPL، وتتوفر رخصة تجارية. راجع نص الرخصة لحالتك."
          },
          {
            q: "ما أحدث إصدار من LumaBrowser؟",
            a: "أحدث إصدار على GitHub هو [2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15)، نُشر في 30 ديسمبر 2026. جرى التحقق في 1 يناير 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "LumaBrowser متصفح مجاني ومفتوح المصدر يجمع نماذج اللغة والصور والصوت المحلية والمحادثة واتصالات الوكلاء في تطبيق واحد، مع قائمة منشورة بما يغادر الجهاز. في المقابل، إشعار الاستخدام مفعّل افتراضيًا، والوكلاء المتصلون يرون علامات تبويبك المسجَّل الدخول فيها، وإصدارات Mac تتطلب Apple Silicon، والمشروع عمره أشهر قليلة وصفحة تنزيله متأخرة عن الإصدار. يناسب من يقرؤون أولًا تحذير وصول الوكلاء وقائمة البيانات؛ ومن يريد أداة أضيق نطاقًا يمكنه مقارنة [Jan](/ar/power-local-llm/jan-review) أو [Nanobrowser](/ar/power-local-llm/nanobrowser-review)."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع LumaBrowser](https://lumabyte.com) — الميزات والمنصات والتنزيلات وخطوات البدء، جرى التحقق في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://lumabyte.com/privacy) — ممارسات البيانات وبيان الشركة.",
          "[LumaBrowser على GitHub](https://github.com/amurgola/LumaBrowser) — README وفئات العتاد وقائمة البيانات المُرسَلة والرخصة.",
          "[الإصدار 2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15) — تاريخ النشر وملفات المثبّت."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة BrowserOS](/ar/power-local-llm/browseros-review) — متصفح ذكاء اصطناعي مبني على Chromium بنماذج محادثة محلية.",
          "[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review) — وكيل متصفح في لوحة جانبية.",
          "[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق محادثة دون اتصال بمحرك خاص.",
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — متصفح نماذج وخادم محلي.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "LumaBrowser 리뷰: 다운로드 전에 모델 적합 여부 확인",
    seoTitle: "LumaBrowser 리뷰: 다운로드 전 모델 적합 확인",
    intro: "LumaBrowser는 Windows, macOS, Linux용 무료 AGPL 데스크톱 브라우저로, 언어·이미지·동영상·음성 모델을 자신의 컴퓨터에서 실행하고 로그인한 탭에서 에이전트가 작업하게 할 수 있습니다. 미국 오하이오주의 Lumabyte, LLC가 소유합니다. 이 리뷰는 공식 사이트, README, 2.3.15 릴리스를 바탕으로 설치, 하드웨어, 개인정보, 흔한 실수, 대안을 다룹니다.",
    metaDescription: "LumaBrowser는 모델이 그래픽 카드에 맞는지 다운로드 전에 보여 줍니다. 설치 방법, 개인정보와 네트워크, 에이전트 접근, 대안을 정리했습니다.",
    twitterDescription: "다운로드 전에 로컬 모델이 그래픽 카드에 맞는지 알려 주는 무료 AGPL 브라우저. 설치, 개인정보, 대안을 다룹니다.",
    audience: "LumaBrowser가 내 컴퓨터에서 무엇을 실행하는지, 연결된 에이전트가 무엇을 볼 수 있는지, 무엇이 기기 밖으로 나가는지 알고 싶은 분.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "LumaBrowser 리뷰",
    targetKeywords: [
      "lumabrowser 리뷰",
      "lumabrowser 로컬 ai",
      "로컬 ai 브라우저",
      "브라우저 에이전트 mcp",
      "lumabrowser 개인정보",
      "lumabrowser agpl",
      "llama.cpp 브라우저"
    ],
    current_hardware_mentioned: [
      "Mac with Apple Silicon",
      "Windows PC with NVIDIA, AMD or Intel GPU",
      "Linux PC"
    ],
    leadAnswerBlock: "**README에 따르면 LumaBrowser는 하드웨어를 읽어 모델이 맞는지, 예상 속도가 어느 정도인지 다운로드 전에 보여 줍니다.** 로컬 언어·이미지·음성 모델을 실행하는 무료 AGPL 브라우저입니다(2.3.15 버전, 2026년 12월 30일 공개). 연결된 에이전트가 브라우저에서 볼 수 있는 것은 그 뒤의 모델도 볼 수 있으므로 신뢰하는 에이전트만 연결해야 합니다. README에 따르면 클라우드 모델을 선택하지 않는 한 채팅과 파일은 컴퓨터에 남지만, 사용 신호와 업데이트 확인은 기본적으로 개발사에 전송됩니다.",
    quickAnswerTop: {
      ko: {
        question: "LumaBrowser는 모든 것을 내 컴퓨터에만 두나요?",
        answer: "개발사에 따르면 탐색 기록, 채팅, 모델, 생성한 미디어, 파일은 내 기기에 남고, 클라우드 모델을 고르지 않는 한 채팅에 입력한 내용은 어디로도 전송되지 않습니다. 5분마다 보내는 사용 정보와 업데이트 확인은 기본으로 lumabyte.com에 전송되며 설정에서 끌 수 있습니다. 다운로드 전에 모델이 그래픽 카드에 맞는지도 보여 줍니다.",
        bullets: [
          "Windows(x64 및 Arm64), Apple Silicon 기반 macOS, Linux에서 실행됩니다.",
          "무료 오픈 소스(AGPL-3.0-or-later)이며 상용 라이선스는 별도로 제공됩니다.",
          "MCP, WebDriver, CDP로 연결된 에이전트는 모델이 브라우저에 접근하게 합니다.",
          "속도는 그래픽 카드에 따라 달라지며, 개발사에 따르면 다운로드 전에 적합도 추정치를 보여 줍니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "LumaBrowser를 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "LumaBrowser란?",
        anchor: "what-is-lumabrowser"
      },
      {
        label: "입수 방법",
        anchor: "get-it"
      },
      {
        label: "필요한 사양",
        anchor: "requirements"
      },
      {
        label: "LumaBrowser 설치와 설정 방법",
        anchor: "setup"
      },
      {
        label: "활용 예시",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "개인정보 보호와 네트워크 사용",
        anchor: "privacy"
      },
      {
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LumaBrowser는 로컬 모델 실행 환경, 채팅, 이미지·음성 도구, 외부 에이전트 연결을 묶은 무료 데스크톱 브라우저입니다."
          },
          {
            type: "plain-terms",
            text: "하드웨어에 맞는 모델을 내려받아 채팅하거나 에이전트가 대신 브라우징하게 할 수 있고, Claude Code나 Playwright 같은 도구도 연결할 수 있습니다. 개발사에 따르면 클라우드 모델을 고르지 않는 한 어떤 것도 기기를 떠나지 않습니다."
          }
        ],
        items: [
          "유지 관리: 2.3.15 릴리스가 2026년 12월 30일에 공개되었습니다.",
          "라이선스: README에 따르면 AGPL-3.0-or-later이며, Lumabyte, LLC가 비공개 수정용 상용 라이선스를 제공합니다.",
          "설치 파일: 시작하기 페이지는 Windows의 SmartScreen 알림과 macOS의 확인되지 않은 개발자 알림을 설명하며, Mac 빌드는 Apple Silicon 전용입니다.",
          "개발사: README와 이용 약관에 따르면 미국 오하이오주 회사인 Lumabyte, LLC입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. 공식 사이트, 개인정보 페이지, README, 릴리스 페이지를 2027년 1월 1일에 확인해 작성했으며, 개인정보와 속도에 관한 설명은 개발사의 주장입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "LumaBrowser를 설치하기 전에",
        content: "**LumaBrowser는 로그인한 브라우저를 에이전트에 넘길 수 있으므로, 어떤 연결이든 켜기 전에 어떤 에이전트를 연결할지 정하십시오.**",
        items: [
          "[README](https://github.com/amurgola/LumaBrowser#for-your-agents-and-tools)는 MCP, WebDriver, CDP 클라이언트가 볼 수 있는 것은 그 뒤의 모델도 볼 수 있다고, 그리고 Docker에서는 3000번 포트의 REST API가 기본으로 키를 요구하지 않는다고 경고합니다.",
          "알려진 제한: 개발사에 따르면 버전, 플랫폼, 기기 ID가 담긴 사용 정보가 기본으로 5분마다 lumabyte.com에 전송되고, Mac 빌드에는 Apple Silicon이 필요하며, Mac의 이미지 생성은 CPU에서 실행됩니다.",
          "주의: README는 음성 기능 중 하나로 음성 복제를 꼽으면서 동의에 관한 안내는 하지 않으므로, 사용할 권리가 있는 음성만 복제하십시오.",
          "대안: [BrowserOS](/ko/power-local-llm/browseros-review), [Nanobrowser](/ko/power-local-llm/nanobrowser-review), [Jan](/ko/power-local-llm/jan-review)."
        ]
      },
      overview: {
        id: "what-is-lumabrowser",
        title: "LumaBrowser란?",
        content: [
          "**LumaBrowser는 로컬 언어·이미지·영상·음성 모델의 실행 환경, 웹 탐색이 되는 채팅, 탭에서 작업하는 에이전트를 묶은 Chromium 기반 데스크톱 브라우저입니다.** [공식 사이트](https://lumabyte.com)에 따르면 별도의 모델 서버, 채팅 화면, 이미지 도구, 음성 환경을 앱 하나로 대체하는 것을 목표로 합니다.",
          "OpenAI·Anthropic 호환 로컬 API, 명령줄 도구, MCP·ACP·WebDriver·CDP를 통한 외부 에이전트 연결도 제공합니다. 코드는 [amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)에 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        itemHeadings: true,
        content: [
          "**LumaBrowser는 GitHub 릴리스 페이지에서 내려받거나 터미널 명령 하나로 실행합니다. Windows, Mac, Linux용 파일은 아래와 같습니다.**"
        ],
        columns: [
          "시스템",
          "다운로드"
        ],
        rows: [
          {
            "시스템": "Windows(x64)",
            "다운로드": "[LumaBrowser.Setup.2.3.15.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15.exe)"
          },
          {
            "시스템": "Windows(Arm64)",
            "다운로드": "[LumaBrowser.Setup.2.3.15-arm64.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser.Setup.2.3.15-arm64.exe)"
          },
          {
            "시스템": "Windows(포터블)",
            "다운로드": "[LumaBrowser-2.3.15-portable.exe](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-portable.exe)"
          },
          {
            "시스템": "Mac(Apple Silicon)",
            "다운로드": "[LumaBrowser-2.3.15-arm64.dmg](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.dmg)"
          },
          {
            "시스템": "Linux(x64)",
            "다운로드": "[LumaBrowser-2.3.15.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15.AppImage)"
          },
          {
            "시스템": "Linux(arm64)",
            "다운로드": "[LumaBrowser-2.3.15-arm64.AppImage](https://github.com/amurgola/LumaBrowser/releases/download/v2.3.15/LumaBrowser-2.3.15-arm64.AppImage)"
          },
          {
            "시스템": "터미널(Node 18 이상)",
            "다운로드": "npx lumabrowser start(README의 명령)"
          },
          {
            "시스템": "웹사이트",
            "다운로드": "[lumabyte.com](https://lumabyte.com)"
          },
          {
            "시스템": "개인정보 처리방침",
            "다운로드": "[lumabyte.com/privacy](https://lumabyte.com/privacy)"
          },
          {
            "시스템": "소스 코드",
            "다운로드": "[github.com/amurgola/LumaBrowser](https://github.com/amurgola/LumaBrowser)"
          },
          {
            "시스템": "가격과 라이선스",
            "다운로드": "무료, AGPL-3.0-or-later, 상용 라이선스는 문의"
          }
        ],
        note: "검토한 버전: 2.3.15(GitHub 릴리스 페이지 기준 2026년 12월 30일 공개). 2027년 1월 1일에 확인한 시작하기 페이지는 파일 이름에 여전히 2.2.6을 표시하고 있었으므로 GitHub 최신 릴리스에서 파일을 받으십시오. 이 페이지에 따르면 Windows에서 SmartScreen의 \"Windows protected your PC\" 창이 뜰 수 있고(More info 후 Run anyway), macOS에서는 개발자를 확인할 수 없다는 메시지가 나올 수 있습니다(우클릭 후 열기)."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "필요한 사양",
        content: [
          "**LumaBrowser에는 Windows, Apple Silicon Mac 또는 Linux가 필요하며, 개발사는 비디오 메모리에 따라 하드웨어를 세 단계로 나눕니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "운영체제",
            "출처의 설명": "Windows x64 또는 Arm64, Apple Silicon 기반 macOS(M1 이상), Linux x64 또는 arm64 AppImage"
          },
          {
            "항목": "노트북 단계",
            "출처의 설명": "비디오 메모리 8 GB 미만 또는 GPU 없음: 소형 언어 모델, 음성"
          },
          {
            "항목": "게이밍 단계",
            "출처의 설명": "8~24 GB: 중형 언어 모델과 이미지 생성"
          },
          {
            "항목": "고사양 단계",
            "출처의 설명": "24 GB 이상 또는 32 GB 이상의 Mac: 대형 모델과 영상, 음악은 약 34 GB 필요"
          },
          {
            "항목": "GPU 지원",
            "출처의 설명": "NVIDIA, AMD, Intel, Qualcomm Adreno, Apple Silicon, 모든 런타임의 CPU 빌드"
          },
          {
            "항목": "디스크",
            "출처의 설명": "시작하기 페이지에 따르면 설치 파일 약 160 MB, 모델은 별도"
          }
        ],
        note: "README에 따르면 단계는 가장 큰 단일 카드 기준입니다. Mac에서는 이미지 생성이 CPU에서 실행되므로 게이밍 그래픽 카드보다 오래 걸립니다."
      },
      setup: {
        id: "setup",
        title: "LumaBrowser 설치와 설정 방법",
        content: [
          "**순서는 README와 [시작하기 페이지](https://lumabyte.com/getting-started)를 따릅니다.**"
        ],
        numberedItems: [
          "[GitHub 최신 릴리스](https://github.com/amurgola/LumaBrowser/releases/latest)에서 운영체제에 맞는 파일을 받거나 Node 18 이상에서 `npx lumabrowser start`를 실행합니다.",
          "앱을 열고, 이미지나 에이전트가 필요 없으면 설정 마법사에서 \"Chat privately\"를 선택합니다.",
          "제안된 모델, 다운로드 크기, 남은 디스크 공간을 확인한 뒤 \"Set it up\"을 누릅니다.",
          "첫 메시지를 보냅니다. 모델을 불러오는 동안 첫 답변은 몇 초 더 걸립니다.",
          "선택 사항: Models에서 다른 모델을 시험하거나 LM Studio, Ollama, Hugging Face 캐시에 있는 모델을 연결합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예시",
        items: [
          "**채팅에서 웹 조사.** README의 예: \"Search the web for the latest llama.cpp release and tell me in a few bullets what changed.\"",
          "**코딩 에이전트용 브라우저.** Settings > Editors & agents에서 Claude Code, Codex, Cline, OpenCode용 MCP 설정을 작성해 줍니다.",
          "**직접 만든 코드용 로컬 API.** OpenAI·Anthropic 호환 API는 켜면 127.0.0.1:8317에서 대기합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**너무 큰 모델 선택.** 시작하기 페이지에 따르면 게이밍 그래픽 카드에서 답변이 느리면 대개 모델이 시스템 메모리로 넘친 상태입니다.",
          "**Linux 라이브러리 누락.** Ubuntu 24.04에서는 첫 실행 전에 `sudo apt install libfuse2t64 libnspr4 libnss3 libasound2t64 libgomp1`을 안내합니다.",
          "**키 없이 3000번 포트 개방.** README는 먼저 Settings > API & MCP에서 API 키를 설정하고 신뢰하는 에이전트만 연결하라고 합니다.",
          "**삭제 후 모델 방치.** 두 번째 단계로 설정에 표시되는 모델 폴더도 지워야 합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        items: [
          "**로컬 모델.** llama.cpp와 MLX 런타임, 다운로드 전에 모델마다 적합도 배지와 예상 속도가 표시되며, LM Studio, Ollama, Hugging Face 캐시에 있는 모델을 연결할 수 있습니다.",
          "**이미지, 영상, 음악, 음성.** 이미지·영상·음악 생성, 음성 인식, 음성 합성, 음성 복제. README에는 복제에 관한 동의 안내가 없습니다.",
          "**에이전트와 코딩.** 이름이 있는 에이전트, 터미널과 편집기에서도 실행되는 코딩 에이전트, 설정에서 하는 Claude Code·Codex·Cline·OpenCode 연결.",
          "**컴퓨터 사용.** 에이전트가 데스크톱의 다른 앱을 조작할 수 있으며, README에 따르면 비밀번호 입력란이나 결제 전에는 항상 먼저 묻습니다.",
          "**로컬 API.** 127.0.0.1:8317의 OpenAI·Anthropic 호환 API와 WebDriver, CDP 포트이며 모두 기본으로 꺼져 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보 보호와 네트워크 사용",
        content: [
          "**README는 탐색 기록, 채팅, 모델, 생성한 미디어, 파일이 내 기기에 남고, 클라우드 모델을 고르지 않는 한 채팅에 입력한 내용은 전송되지 않는다고 밝힙니다.** 실제로 나가는 항목도 열거합니다. 5분마다의 사용 정보(버전, 플랫폼, 기기 ID)와 업데이트 확인이 lumabyte.com으로 전송되며 둘 다 기본으로 켜져 있습니다.",
          "그 밖의 연결은 사용할 때 발생합니다. Google에서의 확장 프로그램 다운로드, CivitAI 검색과 다운로드, 광고 차단 목록, 각 호스트의 런타임과 모델입니다. 사용 정보 전송과 업데이트 확인은 설정에서 끌 수 있고, README에 따르면 어떤 기능도 사용 정보 전송에 의존하지 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발사의 설명입니다. 클라우드 모델 제공업체가 무엇을 보관하는지는 그 업체의 약관에 따릅니다. 독립적인 보안 감사는 찾지 못했습니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**모델, 채팅, 브라우저를 앱 하나로 쓰고 싶은 분.** 위 단계에 맞는 그래픽 카드나 Apple Silicon Mac이 있는 경우입니다.",
          "**코딩 에이전트용 로컬 브라우저가 필요한 개발자.** 연결 포트를 localhost에 두는 분입니다.",
          "**에이전트 접근과 전송 데이터 목록을 먼저 읽는 분.** 연결된 에이전트는 내가 보는 것과 같은 탭을 보기 때문입니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[BrowserOS](/ko/power-local-llm/browseros-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "채팅 모드에서 로컬 Ollama나 LM Studio 모델을 쓸 수 있는 Chromium 기반 AI 브라우저"
          },
          {
            "앱": "[Nanobrowser](/ko/power-local-llm/nanobrowser-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "사이드 패널에서 동작하는 Chrome·Edge 확장 에이전트, 모델 미포함"
          },
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0 변형",
            "핵심 차이": "자체 엔진을 갖춘 오프라인 채팅 앱, 웹 브라우저는 아님"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / 독점",
            "핵심 차이": "완성도 높은 GUI의 모델 브라우저와 로컬 서버, 비공개 소스"
          }
        ],
        note: "경쟁 제품 정보는 자주 바뀝니다. 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "에이전트가 내가 로그인한 사이트를 볼 수 있나요?",
            a: "README에 따르면 에이전트를 연결하면 볼 수 있습니다. MCP, WebDriver, CDP 클라이언트가 볼 수 있는 것은 그 뒤의 모델도 볼 수 있습니다. README는 신뢰하는 에이전트만 연결하고 포트를 localhost에 두라고 권하며, 저장된 비밀번호는 모델에 표시되지 않는다고 밝힙니다."
          },
          {
            q: "LumaBrowser는 개발사에 무엇을 보내나요?",
            a: "README는 5분마다의 사용 정보(버전, 플랫폼, 기기 ID)와 업데이트 확인을 열거하며, 둘 다 기본으로 켜져 있고 설정에서 끌 수 있습니다."
          },
          {
            q: "Intel Mac에서 실행되나요?",
            a: "README와 시작하기 페이지는 Mac 다운로드를 Apple Silicon(M1 이상)용만 안내합니다."
          },
          {
            q: "기업에서도 쓸 수 있나요?",
            a: "README에 따르면 수정하지 않은 공식 빌드를 기업 내부를 포함해 실행하는 데는 추가 조건이 없습니다. 수정본을 공개하거나 네트워크로 타인에게 실행해 주는 경우에는 AGPL이 적용되며 상용 라이선스를 이용할 수 있습니다. 본인의 경우는 라이선스 본문을 확인하십시오."
          },
          {
            q: "LumaBrowser의 최신 버전은 무엇인가요?",
            a: "GitHub의 최신 릴리스는 [2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15)이며 2026년 12월 30일에 공개되었습니다. 2027년 1월 1일에 확인했습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "LumaBrowser는 로컬 언어·이미지·음성 모델, 채팅, 에이전트 연결을 앱 하나에 담은 무료 오픈 소스 브라우저이며, 기기 밖으로 나가는 항목의 목록도 공개합니다. 반면 사용 정보 전송이 기본으로 켜져 있고, 연결된 에이전트는 로그인한 탭을 볼 수 있으며, Mac 빌드에는 Apple Silicon이 필요하고, 프로젝트는 몇 달밖에 안 되었으며 다운로드 페이지는 릴리스보다 뒤처져 있습니다. 에이전트 접근 경고와 데이터 목록을 먼저 읽는 분께 알맞고, 범위가 더 좁은 도구를 원한다면 [Jan](/ko/power-local-llm/jan-review)이나 [Nanobrowser](/ko/power-local-llm/nanobrowser-review)와 비교해 보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[LumaBrowser 웹사이트](https://lumabyte.com) — 기능, 플랫폼, 다운로드, 시작하기 단계, 2026년 12월 25일 확인.",
          "[개인정보 처리방침](https://lumabyte.com/privacy) — 데이터 처리 방식과 회사 정보.",
          "[GitHub의 LumaBrowser](https://github.com/amurgola/LumaBrowser) — README, 하드웨어 단계, 전송 데이터 목록, 라이선스.",
          "[릴리스 2.3.15](https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15) — 공개 날짜와 설치 파일."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[BrowserOS 리뷰](/ko/power-local-llm/browseros-review) — 로컬 채팅 모델을 쓰는 Chromium 기반 AI 브라우저.",
          "[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 사이드 패널의 브라우저 에이전트.",
          "[Jan 리뷰](/ko/power-local-llm/jan-review) — 자체 엔진을 갖춘 오프라인 채팅 앱.",
          "[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 모델 브라우저와 로컬 서버.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
