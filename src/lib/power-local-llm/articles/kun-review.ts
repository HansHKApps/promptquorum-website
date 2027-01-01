// Kun Review: noncommercial license, local-model support and data flow (FeatureAppPost)
// Slug: kun-review
// Companion to: opencode-review, goose-review, atomic-bot-review, hermes-desktop-review
// Sources (all read 2026-12-25, no hands-on testing): kun-agent.com (home, privacy policy /privacy/en updated 2026-10-17), the
// KunAgent/Kun GitHub repository (README, LICENSE = PolyForm Noncommercial 1.0.0, release v0.4.11 published 2026-12-19; re-read 2027-01-01 at v0.4.12 of 2026-12-28) with notes and
// asset list, docs/local-model-gateway.md, docs/local-speech-models.md, open issues). No price page or paid plan found. The privacy policy
// names only "Kun project maintainers" as operator: no HQ country, no flag. Free app, no currency figures, so no currency localisation.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://www.kun-agent.com",
    nugget: {
      angle: "local model gateway for coding agents",
      fact: "Per the docs, Kun’s local model gateway gives Codex, Claude Code, OpenCode and Pi stable model aliases while upstream API credentials stay inside Kun.",
      sourceUrl: "https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Kun Review: One Local Model Gateway for Your Coding Agents",
    seoTitle: "Kun Review: One Model Gateway for Your Coding Agents",
    intro: "Kun is a desktop AI workbench for macOS, Windows and Linux that, per its maker, puts coding, document work and agent chats on one local runtime. This review reflects its GitHub README, license, release notes and privacy policy read on 25 December 2026; PromptQuorum has not installed or run it.",
    metaDescription: "Kun gives Codex, Claude Code, OpenCode and Pi one model alias through its local gateway, per its docs. Setup, Ollama support, license and privacy.",
    twitterDescription: "Kun gives Codex, Claude Code, OpenCode and Pi one model alias through its local gateway, per its docs. Setup, Ollama support, license and privacy.",
    audience: "People who want to manage models for several coding agents in one desktop app, with local or cloud models.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Kun review",
    targetKeywords: [
      "kun review",
      "kun agent",
      "kun ai",
      "kun ai workbench",
      "kun-agent.com",
      "kun ollama lm studio",
      "kun desktop ai agent"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**Kun’s standout, per its docs, is a built-in local model gateway: you point Codex, Claude Code, OpenCode or Pi at one model alias and change the account or model inside Kun.** Kun is a desktop AI workbench for macOS, Windows and Linux that can also use Ollama or LM Studio; version 0.4.12 was released on 28 December 2026.",
    quickAnswerTop: {
      en: {
        question: "Is Kun worth trying?",
        answer: "Yes, if you switch between coding agents: per its docs, Kun’s local gateway gives Codex, Claude Code, OpenCode and Pi one model alias that you manage in one place. Its license is noncommercial, so work use needs written permission.",
        bullets: [
          "Installers for macOS, Windows and Linux are on GitHub Releases.",
          "It connects to local servers such as Ollama and LM Studio, or to cloud providers with your own keys.",
          "Per the README, threads and notes are kept as local files.",
          "The 0.4.12 release notes state the macOS build is Developer ID signed and notarized."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Kun",
        anchor: "before-you-install"
      },
      {
        label: "What Is Kun?",
        anchor: "what-is-kun"
      },
      {
        label: "Download Kun",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Kun",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Key Features",
        anchor: "key-features"
      },
      {
        label: "Data Flow and Privacy",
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
            text: "Kun is a desktop app that runs coding, document and agent work on one local runtime and can use local or cloud models."
          },
          {
            type: "plain-terms",
            text: "You install one app, connect a model such as Ollama or a cloud API key, and work in projects with agents that ask permission before acting, according to the project."
          }
        ],
        items: [
          "Last update: version 0.4.12 was published on 28 December 2026.",
          "Standout: a local model gateway with stable model aliases for other coding clients.",
          "Models: local servers (Ollama, LM Studio) or cloud providers and subscriptions you connect yourself.",
          "License: PolyForm Noncommercial 1.0.0; work use is covered under “Before You Install Kun”.",
          "Maker: the privacy policy names the operator only as “Kun project maintainers”."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Kun. This review reflects the maker's pages and repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Kun",
        content: "**Check two things before using Kun for work: its license is noncommercial, and a cloud model receives the context of your requests.**",
        items: [
          "License: [PolyForm Noncommercial 1.0.0](https://github.com/KunAgent/Kun/blob/master/LICENSE). Commercial use, hosted services and integration into commercial products need separate written permission; companies may ask by email for a free internal-use authorization.",
          "Cloud models: per the README, only the context of the active request leaves for the provider you choose. Kun’s [privacy policy](https://www.kun-agent.com/privacy/en) names the official DeepSeek API as an example of a provider that processes data in China.",
          "Translation and voice: per the [0.4.12 release notes](https://github.com/KunAgent/Kun/releases/tag/v0.4.12), chat translation sends text to the public MyMemory service or your chosen model, and KunDive dictation sends the transcript and selected window context to your model. Avoid sensitive text.",
          "Platform limits: KunDive is available on macOS and Windows only, and standard builds do not edit the window; Linux ARM64 lacks local mouse and keyboard automation, per the release notes."
        ]
      },
      overview: {
        id: "what-is-kun",
        title: "What Is Kun?",
        content: [
          "**Kun is a cross-platform desktop app backed by one local runtime that shares threads, approvals, memory and model setup between its desktop views and a terminal TUI.** Per the README, Code holds projects with a terminal, Git worktrees and diffs; Work holds Markdown, Office files, papers and LaTeX; and Notebook opens Jupyter files on Google Colab or local servers.",
          "The project is published on GitHub as [KunAgent/Kun](https://github.com/KunAgent/Kun) and on [kun-agent.com](https://www.kun-agent.com), whose home page shows Chinese text first with an English summary. The README and release notes also exist in English. The license notice names “xingyu” as copyright holder, while the privacy policy lists “Kun project maintainers” as operator."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download Kun",
        content: [
          "**Download Kun from GitHub Releases; there is one installer per operating system and processor type.**"
        ],
        note: "Version 0.4.12, published on 28 December 2026. The installers are about 257 to 332 MB per the release asset sizes; models are downloaded separately. No paid plan is listed.",
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Mac, Apple Silicon",
            "How to get it": "[Kun-0.4.12-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-arm64.dmg)"
          },
          {
            Option: "Mac, Intel",
            "How to get it": "[Kun-0.4.12-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-x64.dmg)"
          },
          {
            Option: "Windows (x64)",
            "How to get it": "[Kun-0.4.12-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-win-x64.exe)"
          },
          {
            Option: "Linux (x86-64)",
            "How to get it": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-x86_64.AppImage) or [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-amd64.deb)"
          },
          {
            Option: "Linux (ARM64)",
            "How to get it": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.AppImage) or [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.deb)"
          },
          {
            Option: "Website",
            "How to get it": "[kun-agent.com](https://www.kun-agent.com)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Kun",
        content: "**The README gives three steps: install, connect a model or agent, start a task.**",
        numberedItems: [
          "**Install.** Download the package for your platform from [GitHub Releases](https://github.com/KunAgent/Kun/releases). On Debian or Ubuntu use `sudo apt install ./Kun-*.deb` so dependencies are resolved.",
          "**Connect a model or agent.** Enter an API key, sign in to an existing subscription, point Kun at a local server such as Ollama, or pick a coding agent already installed on your computer.",
          "**Start a concrete task.** Open project folders in Code, drop documents or papers into Work, or open Notebook for Colab and Jupyter."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware Requirements",
        content: [
          "**No minimum RAM, disk or GPU figure is published; what you need depends mostly on the model you connect.**"
        ],
        columns: [
          "Item",
          "Requirement"
        ],
        rows: [
          {
            Item: "Operating system",
            Requirement: "macOS (Apple Silicon and Intel), Windows x64, Linux x64 and ARM64"
          },
          {
            Item: "Local models",
            Requirement: "A local server such as Ollama or LM Studio"
          },
          {
            Item: "Cloud models",
            Requirement: "Your own API keys or subscriptions"
          },
          {
            Item: "From source",
            Requirement: "Node.js 22.19 or newer; installed apps need no Rust"
          },
          {
            Item: "Voice assistant",
            Requirement: "KunDive: macOS and Windows"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**Kun treats local servers as one of its model sources, next to API keys and subscriptions.**",
        items: [
          "The README lists Ollama and LM Studio among its provider presets.",
          "The [local model gateway](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) keeps upstream API credentials inside Kun and gives other clients stable model aliases.",
          "Fallback routes can send the same conversation to another provider, so configure only the targets you want, per the gateway docs.",
          "Dictation can use local Whisper, and read-aloud can use local voices downloaded on first use."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Three examples from the project’s own pages:**",
        items: [
          "**Parallel check.** Enable Graph orchestration under Settings → Labs, then send `/swarm Check frontend and backend test coverage separately, then summarize the gaps.`",
          "**One alias everywhere.** Create a routed model named for example `coding` and point Codex, Claude Code, OpenCode or Pi at it once.",
          "**Papers.** Search the paper library by title, DOI or arXiv link and compare papers in Work."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**These pitfalls come from the README and release notes.**",
        items: [
          "Installing the .deb with `dpkg -i` does not pull missing dependencies; use `sudo apt install ./Kun-*.deb`.",
          "Ubuntu 24.04 may block the AppImage under its default security policy; the .deb keeps the Chromium sandbox enabled.",
          "Do not write to the same data directory with an older Kun version: it cannot use converted memory records correctly.",
          "Automatic memory is on for new desktop profiles; turn it off in Settings → Memory if you do not want it."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**Per the README, one local runtime serves the desktop app and the terminal interface.**"
        ],
        items: [
          "**Code and Design.** Terminal, Git worktrees, diffs and a Design canvas for UI prototypes.",
          "**Work and papers.** Markdown and Office files, a PDF paper library and LaTeX projects.",
          "**Agents.** Personal agents and external ones such as Claude Code, Codex and OpenCode in the same chat; Autopilot merges changes locally only after checks and review and never pushes them.",
          "**Extensions.** MCP servers, Skills, scheduled tasks and runtime hooks.",
          "**Voice and remote.** Local Whisper dictation, read-aloud, paired phones and computer-to-computer remote desktop."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per the README, Kun keeps threads, approvals, usage and daily notes on your machine as local logs and Markdown files; with cloud models, the context of the active request leaves for the provider you chose.** Tool calls, workspace roots and remote desktop grants ask for permission first.",
          "Kun’s [privacy policy](https://www.kun-agent.com/privacy/en), last updated 17 October 2026, covers the website, account service and phone app. Sign-in uses Supabase and Cloudflare, Google sign-in requests only basic identity, email and profile, and the site runs Cloudflare Web Analytics. The remote-control relay is hosted by Cloudflare and uses TLS but not yet end-to-end encryption."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maintainers’ statements, not audit results."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Individuals and students** who want one desktop workbench for code, documents and agent chats and can use it noncommercially.",
          "**People who run Ollama or LM Studio** and want an agent app on top of a local model.",
          "**Users of several coding agents** who want them in one chat with shared approvals."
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
            App: "[OpenCode](/power-local-llm/opencode-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free core / MIT",
            "Key difference": "Terminal-first coding agent with many providers, including local models"
          },
          {
            App: "[Goose](/power-local-llm/goose-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Local-first agent for coding and automation, governed by the Linux Foundation"
          },
          {
            App: "[Atomic Bot](/power-local-llm/atomic-bot-review)",
            Platforms: "Mac, Windows",
            "Price / license": "Free local use (PolyForm Noncommercial) / paid hosted plans",
            "Key difference": "Desktop and cloud coworker on the OpenClaw stack"
          },
          {
            App: "[Hermes Desktop](/power-local-llm/hermes-desktop-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Community desktop app for Hermes Agent with local servers or cloud providers"
          }
        ],
        note: "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can my company use Kun?",
            a: "Only with written permission. The license text offers companies a free written internal-use authorization on request by email; it does not cover hosted services or resale. This is not legal advice."
          },
          {
            q: "Does Kun work with local models?",
            a: "Yes. The README says you can point Kun at a local server such as Ollama, and it lists LM Studio among its presets."
          },
          {
            q: "Is Kun open source?",
            a: "The code is public, but the PolyForm Noncommercial license restricts commercial use, so it is better described as source-available."
          },
          {
            q: "Who makes Kun?",
            a: "The privacy policy names “Kun project maintainers” and the license notice names “xingyu”; no company address or country is given."
          },
          {
            q: "What is the latest version of Kun?",
            a: "[v0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12), published on 28 December 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Kun is worth a look if you work with several coding agents and want one place to manage their models: its local gateway and shared desktop and terminal runtime are the draw. Read the noncommercial license before any work use, then start with a non-sensitive project and a local model."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Kun website](https://www.kun-agent.com), checked 1 January 2027.",
          "[Kun on GitHub](https://github.com/KunAgent/Kun): README and installer list, checked 1 January 2027.",
          "[Release 0.4.12 notes](https://github.com/KunAgent/Kun/releases/tag/v0.4.12).",
          "[Kun license](https://github.com/KunAgent/Kun/blob/master/LICENSE): PolyForm Noncommercial 1.0.0.",
          "[Kun privacy policy](https://www.kun-agent.com/privacy/en), last updated 17 October 2026.",
          "[Local model gateway guide](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenCode Review](/power-local-llm/opencode-review) — an open-source terminal coding agent with many providers.",
          "[Goose Review](/power-local-llm/goose-review) — a local-first agent for coding and automation.",
          "[Atomic Bot Review](/power-local-llm/atomic-bot-review) — a desktop and cloud AI coworker with the same PolyForm Noncommercial license for its desktop app.",
          "[Hermes Desktop Review](/power-local-llm/hermes-desktop-review) — a community desktop app for Hermes Agent."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Kun Review: One Local Model Gateway for Your Coding Agents",
      description: "Kun gives Codex, Claude Code, OpenCode and Pi one model alias through its local gateway, per its docs. Setup, Ollama support, license and privacy.",
      url: "https://www.promptquorum.com/power-local-llm/kun-review",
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
        audienceType: "People evaluating a desktop AI workbench that can use local models"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Kun",
          url: "https://www.kun-agent.com",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "macOS, Windows, Linux",
          softwareVersion: "0.4.12",
          license: "https://polyformproject.org/licenses/noncommercial/1.0.0",
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "USD"
          }
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/kun-review"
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
          name: "Kun Review",
          item: "https://www.promptquorum.com/power-local-llm/kun-review"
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
    title: "Kun Rezension: Ein lokales Modell-Gateway für Coding-Agenten",
    seoTitle: "Kun Rezension: Ein Modell-Gateway für Coding-Agenten",
    intro: "Kun ist ein KI-Arbeitsplatz für macOS, Windows und Linux, der laut Hersteller Programmieren, Dokumentenarbeit und Agenten-Chats in einer lokalen Laufzeit bündelt. Diese Rezension gibt README, Lizenz, Release-Notizen und Datenschutzerklärung wieder, gelesen am 25. Dezember 2026; PromptQuorum hat Kun weder installiert noch ausgeführt.",
    metaDescription: "Laut Doku gibt Kun Codex, Claude Code, OpenCode und Pi über ein lokales Gateway einen Modell-Alias. Einrichtung, Ollama, Lizenz und Datenschutz.",
    twitterDescription: "Laut Doku gibt Kun Codex, Claude Code, OpenCode und Pi über ein lokales Gateway einen Modell-Alias. Einrichtung, Ollama, Lizenz und Datenschutz.",
    audience: "Menschen, die wissen möchten, ob Kun lokale Modelle nutzen kann, was die nichtkommerzielle Lizenz erlaubt, was den Rechner verlässt und welche Angaben die Quellen unbestätigt lassen.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Kun Rezension",
    targetKeywords: [
      "kun rezension",
      "kun agent",
      "kun ki arbeitsplatz",
      "kun-agent.com",
      "kun nichtkommerzielle lizenz",
      "kun ollama lm studio",
      "kun desktop ki agent"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**Die Stärke von Kun ist laut Dokumentation das eingebaute lokale Modell-Gateway: Sie richten Codex, Claude Code, OpenCode oder Pi auf einen Modell-Alias aus und wechseln Konto oder Modell in Kun.** Kun ist ein KI-Arbeitsplatz für macOS, Windows und Linux, der auch Ollama oder LM Studio nutzen kann; Version 0.4.12 erschien am 28. Dezember 2026.",
    quickAnswerTop: {
      de: {
        question: "Lohnt sich Kun?",
        answer: "Ja, wenn Sie zwischen Coding-Agenten wechseln: Laut Dokumentation gibt das lokale Gateway von Kun Codex, Claude Code, OpenCode und Pi einen Modell-Alias, den Sie an einer Stelle verwalten. Die Lizenz ist nichtkommerziell, berufliche Nutzung braucht eine schriftliche Genehmigung.",
        bullets: [
          "Installer für macOS, Windows und Linux liegen auf GitHub Releases.",
          "Kun verbindet sich mit lokalen Servern wie Ollama und LM Studio oder mit Cloud-Anbietern über eigene Schlüssel.",
          "Laut README bleiben Threads und Notizen als lokale Dateien erhalten.",
          "Laut Release-Notizen zu 0.4.12 ist die macOS-Version mit Developer ID signiert und notarisiert."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Kun installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Kun?",
        anchor: "what-is-kun"
      },
      {
        label: "Kun herunterladen",
        anchor: "get-it"
      },
      {
        label: "Kun einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Wichtigste Funktionen",
        anchor: "key-features"
      },
      {
        label: "Datenfluss und Datenschutz",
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
            text: "Kun ist eine Desktop-App, die Programmier-, Dokumenten- und Agentenarbeit in einer lokalen Laufzeit ausführt und lokale oder Cloud-Modelle nutzen kann."
          },
          {
            type: "plain-terms",
            text: "Sie installieren eine App, verbinden ein Modell wie Ollama oder einen Cloud-API-Schlüssel und arbeiten in Projekten mit Agenten, die laut Projekt vor Aktionen um Erlaubnis fragen."
          }
        ],
        items: [
          "Letztes Update: Version 0.4.12 wurde am 28. Dezember 2026 veröffentlicht.",
          "Besonderheit: ein lokales Modell-Gateway mit stabilen Modell-Aliasen für andere Coding-Clients.",
          "Modelle: lokale Server (Ollama, LM Studio) oder Cloud-Anbieter und Abos, die Sie selbst verbinden.",
          "Lizenz: PolyForm Noncommercial 1.0.0; zur beruflichen Nutzung siehe „Bevor Sie Kun installieren“.",
          "Anbieter: Die Datenschutzerklärung nennt als Betreiber nur „Kun project maintainers“."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Kun nicht selbst ausprobiert. Diese Rezension stützt sich auf die Seiten und das Repository des Anbieters."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Kun installieren",
        content: "**Prüfen Sie vor dem beruflichen Einsatz zwei Dinge: Die Lizenz ist nichtkommerziell, und ein Cloud-Modell erhält den Kontext Ihrer Anfragen.**",
        items: [
          "Lizenz: [PolyForm Noncommercial 1.0.0](https://github.com/KunAgent/Kun/blob/master/LICENSE). Kommerzielle Nutzung, gehostete Dienste und die Einbindung in kommerzielle Produkte brauchen eine gesonderte schriftliche Genehmigung; Unternehmen können per E-Mail eine kostenlose Genehmigung für den internen Gebrauch erbitten.",
          "Cloud-Modelle: Laut README geht nur der Kontext der aktiven Anfrage an den gewählten Anbieter. Die [Datenschutzerklärung](https://www.kun-agent.com/privacy/en) nennt die offizielle DeepSeek-API als Beispiel für einen Anbieter, der Daten in China verarbeitet.",
          "Übersetzung und Sprache: Laut [Release-Notizen zu 0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12) sendet die Chat-Übersetzung Text an den öffentlichen Dienst MyMemory oder Ihr gewähltes Modell, und die KunDive-Diktierfunktion sendet das Transkript und den gewählten Fensterkontext an Ihr Modell. Vermeiden Sie sensible Texte.",
          "Plattformgrenzen: KunDive gibt es nur für macOS und Windows, Standard-Builds bearbeiten das Fenster nicht; Linux ARM64 hat laut Release-Notizen keine lokale Maus- und Tastaturautomatisierung."
        ]
      },
      overview: {
        id: "what-is-kun",
        title: "Was ist Kun?",
        content: [
          "**Kun ist eine plattformübergreifende Desktop-App mit einer lokalen Laufzeit, die Threads, Freigaben, Gedächtnis und Modelleinrichtung zwischen den Desktop-Ansichten und einer Terminal-TUI teilt.** Laut README enthält Code Projekte mit Terminal, Git-Worktrees und Diffs, Work Markdown, Office-Dateien, Fachartikel und LaTeX, und Notebook öffnet Jupyter-Dateien auf Google Colab oder lokalen Servern.",
          "Das Projekt liegt bei GitHub als [KunAgent/Kun](https://github.com/KunAgent/Kun) und auf [kun-agent.com](https://www.kun-agent.com), dessen Startseite zuerst chinesischen Text mit einer englischen Zusammenfassung zeigt. README und Release-Notizen gibt es auch auf Englisch. Der Lizenzvermerk nennt „xingyu“ als Rechteinhaber, die Datenschutzerklärung „Kun project maintainers“ als Betreiber."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kun herunterladen",
        content: [
          "**Laden Sie Kun über GitHub Releases; es gibt je Betriebssystem und Prozessortyp einen Installer.**"
        ],
        note: "Version 0.4.12, veröffentlicht am 28. Dezember 2026. Die Installer sind laut Release-Dateien etwa 257 bis 332 MB groß; Modelle werden separat geladen. Ein kostenpflichtiger Tarif ist nicht aufgeführt.",
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Mac, Apple Silicon",
            "So erhalten Sie es": "[Kun-0.4.12-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-arm64.dmg)"
          },
          {
            Option: "Mac, Intel",
            "So erhalten Sie es": "[Kun-0.4.12-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-x64.dmg)"
          },
          {
            Option: "Windows (x64)",
            "So erhalten Sie es": "[Kun-0.4.12-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-win-x64.exe)"
          },
          {
            Option: "Linux (x86-64)",
            "So erhalten Sie es": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-x86_64.AppImage) oder [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-amd64.deb)"
          },
          {
            Option: "Linux (ARM64)",
            "So erhalten Sie es": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.AppImage) oder [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.deb)"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[kun-agent.com](https://www.kun-agent.com)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Kun einrichten",
        content: "**Die README nennt drei Schritte: installieren, Modell oder Agent verbinden, Aufgabe starten.**",
        numberedItems: [
          "**Installieren.** Laden Sie das Paket für Ihre Plattform von [GitHub Releases](https://github.com/KunAgent/Kun/releases). Unter Debian oder Ubuntu löst `sudo apt install ./Kun-*.deb` die Abhängigkeiten auf.",
          "**Modell oder Agent verbinden.** Geben Sie einen API-Schlüssel ein, melden Sie sich bei einem vorhandenen Abo an, verweisen Sie auf einen lokalen Server wie Ollama oder wählen Sie einen bereits installierten Coding-Agenten.",
          "**Konkrete Aufgabe starten.** Öffnen Sie Projektordner in Code, legen Sie Dokumente oder Fachartikel in Work ab oder öffnen Sie Notebook für Colab und Jupyter."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Mindestwerte für RAM, Speicher oder GPU sind nicht veröffentlicht; der Bedarf hängt vor allem vom verbundenen Modell ab.**"
        ],
        columns: [
          "Punkt",
          "Anforderung"
        ],
        rows: [
          {
            Punkt: "Betriebssystem",
            Anforderung: "macOS (Apple Silicon und Intel), Windows x64, Linux x64 und ARM64"
          },
          {
            Punkt: "Lokale Modelle",
            Anforderung: "Ein lokaler Server wie Ollama oder LM Studio"
          },
          {
            Punkt: "Cloud-Modelle",
            Anforderung: "Eigene API-Schlüssel oder Abos"
          },
          {
            Punkt: "Aus dem Quellcode",
            Anforderung: "Node.js 22.19 oder neuer; installierte Apps brauchen kein Rust"
          },
          {
            Punkt: "Sprachassistent",
            Anforderung: "KunDive: macOS und Windows"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Kun behandelt lokale Server als eine von mehreren Modellquellen neben API-Schlüsseln und Abos.**",
        items: [
          "Die README nennt Ollama und LM Studio unter den Anbieter-Vorlagen.",
          "Das [lokale Modell-Gateway](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) behält die API-Zugangsdaten in Kun und gibt anderen Clients stabile Modell-Aliase.",
          "Ausweichrouten können dieselbe Unterhaltung an einen anderen Anbieter senden; richten Sie laut Gateway-Doku nur gewünschte Ziele ein.",
          "Diktieren kann lokales Whisper nutzen, Vorlesen lokale Stimmen, die bei der ersten Nutzung geladen werden."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Drei Beispiele von den Projektseiten:**",
        items: [
          "**Parallele Prüfung.** Aktivieren Sie die Graph-Orchestrierung unter Settings → Labs und senden Sie `/swarm Check frontend and backend test coverage separately, then summarize the gaps.`",
          "**Ein Alias überall.** Legen Sie ein geroutetes Modell an, etwa `coding`, und richten Sie Codex, Claude Code, OpenCode oder Pi einmal darauf aus.",
          "**Fachartikel.** Suchen Sie in der Bibliothek nach Titel, DOI oder arXiv-Link und vergleichen Sie Artikel in Work."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Diese Stolpersteine stammen aus README und Release-Notizen.**",
        items: [
          "Die Installation des .deb mit `dpkg -i` lädt fehlende Abhängigkeiten nicht nach; nutzen Sie `sudo apt install ./Kun-*.deb`.",
          "Ubuntu 24.04 kann das AppImage mit der Standard-Sicherheitsrichtlinie blockieren; mit dem .deb bleibt die Chromium-Sandbox aktiv.",
          "Schreiben Sie nicht mit einer älteren Kun-Version in dasselbe Datenverzeichnis: Sie kann konvertierte Gedächtniseinträge nicht korrekt nutzen.",
          "Das automatische Gedächtnis ist bei neuen Desktop-Profilen aktiv; schalten Sie es unter Settings → Memory ab, wenn Sie es nicht wollen."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        content: [
          "**Laut README bedient eine lokale Laufzeit sowohl die Desktop-App als auch die Terminal-Oberfläche.**"
        ],
        items: [
          "**Code und Design.** Terminal, Git-Worktrees, Diffs und eine Design-Leinwand für UI-Prototypen.",
          "**Work und Fachartikel.** Markdown- und Office-Dateien, eine PDF-Bibliothek und LaTeX-Projekte.",
          "**Agenten.** Persönliche und externe Agenten wie Claude Code, Codex und OpenCode im selben Chat; Autopilot führt Änderungen erst nach Prüfungen und Review lokal zusammen und pusht nie.",
          "**Erweiterungen.** MCP-Server, Skills, geplante Aufgaben und Laufzeit-Hooks.",
          "**Sprache und Fernzugriff.** Lokales Whisper-Diktat, Vorlesen, gekoppelte Smartphones und Remote-Desktop zwischen Computern."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut README bleiben Threads, Freigaben, Nutzung und Tagesnotizen als lokale Logs und Markdown-Dateien auf Ihrem Rechner; bei Cloud-Modellen geht der Kontext der aktiven Anfrage an den gewählten Anbieter.** Werkzeugaufrufe, Arbeitsverzeichnisse und Remote-Desktop-Freigaben fragen zuerst nach Erlaubnis.",
          "Die [Datenschutzerklärung](https://www.kun-agent.com/privacy/en) (Stand 17. Oktober 2026) deckt Website, Kontodienst und Smartphone-App ab. Die Anmeldung nutzt Supabase und Cloudflare, die Google-Anmeldung fragt nur Basisidentität, E-Mail und Profil an, und die Website verwendet Cloudflare Web Analytics. Das Relay für die Fernsteuerung wird von Cloudflare gehostet und nutzt TLS, aber noch keine Ende-zu-Ende-Verschlüsselung."
        ],
        callouts: [
          {
            type: "note",
            text: "Dies sind Angaben der Maintainer, keine Prüfergebnisse."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Privatpersonen und Studierende,** die einen Desktop-Arbeitsplatz für Code, Dokumente und Agenten-Chats suchen und ihn nichtkommerziell nutzen können.",
          "**Nutzer von Ollama oder LM Studio,** die eine Agenten-App auf einem lokalen Modell wünschen.",
          "**Anwender mehrerer Coding-Agenten,** die sie in einem Chat mit gemeinsamen Freigaben bündeln möchten."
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
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[OpenCode](/de/power-local-llm/opencode-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kern kostenlos / MIT",
            "Wichtigster Unterschied": "Terminal-Coding-Agent mit vielen Anbietern, auch lokalen Modellen"
          },
          {
            App: "[Goose](/de/power-local-llm/goose-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Lokaler Agent für Programmierung und Automatisierung, unter dem Dach der Linux Foundation"
          },
          {
            App: "[Atomic Bot](/de/power-local-llm/atomic-bot-review)",
            Plattformen: "Mac, Windows",
            "Preis / Lizenz": "Lokal kostenlos (PolyForm Noncommercial) / gehostete Tarife kostenpflichtig",
            "Wichtigster Unterschied": "Desktop- und Cloud-Kollege auf Basis von OpenClaw"
          },
          {
            App: "[Hermes Desktop](/de/power-local-llm/hermes-desktop-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Community-Desktop-App für Hermes Agent mit lokalen Servern oder Cloud-Anbietern"
          }
        ],
        note: "Angaben zu anderen Apps ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen auf deren eigenen Seiten."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Darf mein Unternehmen Kun nutzen?",
            a: "Nur mit schriftlicher Genehmigung. Der Lizenztext bietet Unternehmen auf Anfrage per E-Mail eine kostenlose Genehmigung für den internen Gebrauch an; gehostete Dienste und Weiterverkauf sind nicht abgedeckt. Das ist keine Rechtsberatung."
          },
          {
            q: "Funktioniert Kun mit lokalen Modellen?",
            a: "Ja. Laut README können Sie Kun an einen lokalen Server wie Ollama anbinden; LM Studio steht unter den Vorlagen."
          },
          {
            q: "Ist Kun Open Source?",
            a: "Der Code ist öffentlich, aber die Lizenz PolyForm Noncommercial schränkt die kommerzielle Nutzung ein; „quelloffen mit Nutzungsbeschränkung“ trifft es besser."
          },
          {
            q: "Wer steht hinter Kun?",
            a: "Die Datenschutzerklärung nennt „Kun project maintainers“, der Lizenzhinweis „xingyu“; eine Firmenanschrift oder ein Land ist nicht angegeben."
          },
          {
            q: "Welche Version von Kun ist aktuell?",
            a: "[v0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12), veröffentlicht am 28. Dezember 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Kun lohnt einen Blick, wenn Sie mit mehreren Coding-Agenten arbeiten und deren Modelle an einer Stelle verwalten wollen: Das lokale Gateway und die gemeinsame Laufzeit für Desktop und Terminal sind die Stärke. Lesen Sie vor beruflicher Nutzung die nichtkommerzielle Lizenz und beginnen Sie mit einem unkritischen Projekt und einem lokalen Modell."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Kun-Website](https://www.kun-agent.com), geprüft am 1. Januar 2027.",
          "[Kun auf GitHub](https://github.com/KunAgent/Kun): README und Installer-Liste, geprüft am 1. Januar 2027.",
          "[Release-Notizen 0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12).",
          "[Kun-Lizenz](https://github.com/KunAgent/Kun/blob/master/LICENSE): PolyForm Noncommercial 1.0.0.",
          "[Datenschutzerklärung von Kun](https://www.kun-agent.com/privacy/en), Stand 17. Oktober 2026.",
          "[Anleitung zum lokalen Modell-Gateway](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[OpenCode-Rezension](/de/power-local-llm/opencode-review) — ein quelloffener Terminal-Coding-Agent mit vielen Anbietern.",
          "[Goose-Rezension](/de/power-local-llm/goose-review) — ein lokaler Agent für Programmierung und Automatisierung.",
          "[Atomic-Bot-Rezension](/de/power-local-llm/atomic-bot-review) — ein Desktop- und Cloud-KI-Kollege mit derselben PolyForm-Noncommercial-Lizenz für die Desktop-App.",
          "[Hermes-Desktop-Rezension](/de/power-local-llm/hermes-desktop-review) — eine Community-Desktop-App für Hermes Agent."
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
    title: "Kun Reseña: una pasarela de modelos local para tus agentes",
    seoTitle: "Kun Reseña: una pasarela de modelos para tus agentes",
    intro: "Kun es un espacio de trabajo de IA para macOS, Windows y Linux que, según su creador, reúne programación, trabajo con documentos y chats con agentes en un solo entorno local. Esta reseña recoge su README, licencia, notas de versión y política de privacidad, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni ejecutado.",
    metaDescription: "Según su documentación, Kun da a Codex, Claude Code, OpenCode y Pi un alias de modelo con su pasarela local. Instalación, Ollama, licencia y privacidad.",
    twitterDescription: "Según su documentación, Kun da a Codex, Claude Code, OpenCode y Pi un alias de modelo con su pasarela local. Instalación, Ollama, licencia y privacidad.",
    audience: "Personas que quieren saber si Kun puede usar modelos locales, qué permite su licencia no comercial, qué datos salen del equipo y qué afirmaciones las fuentes no confirman.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Kun",
    targetKeywords: [
      "reseña de kun",
      "kun agent",
      "kun espacio de trabajo ia",
      "kun-agent.com",
      "kun licencia no comercial",
      "kun ollama lm studio",
      "kun agente ia de escritorio"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**Lo que distingue a Kun, según su documentación, es su pasarela de modelos local integrada: apuntas Codex, Claude Code, OpenCode o Pi a un alias y cambias de cuenta o modelo dentro de Kun.** Kun es un espacio de trabajo de IA para macOS, Windows y Linux que también puede usar Ollama o LM Studio; la versión 0.4.12 salió el 28 de diciembre de 2026.",
    quickAnswerTop: {
      es: {
        question: "¿Merece la pena probar Kun?",
        answer: "Sí, si alternas entre agentes de código: según su documentación, la pasarela local de Kun da a Codex, Claude Code, OpenCode y Pi un alias de modelo que gestionas en un solo lugar. Su licencia es no comercial, así que el uso laboral requiere permiso por escrito.",
        bullets: [
          "Hay instaladores para macOS, Windows y Linux en GitHub Releases.",
          "Se conecta a servidores locales como Ollama y LM Studio, o a proveedores en la nube con tus propias claves.",
          "Según el README, los hilos y las notas se guardan en archivos locales.",
          "Las notas de la versión 0.4.12 indican que la versión de macOS está firmada con Developer ID y notarizada."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Kun",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Kun?",
        anchor: "what-is-kun"
      },
      {
        label: "Descargar Kun",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Kun",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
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
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Flujo de datos y privacidad",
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
            text: "Kun es una aplicación de escritorio que ejecuta el trabajo de código, documentos y agentes en un solo entorno local y puede usar modelos locales o en la nube."
          },
          {
            type: "plain-terms",
            text: "Instalas una aplicación, conectas un modelo como Ollama o una clave de API en la nube y trabajas en proyectos con agentes que, según el proyecto, piden permiso antes de actuar."
          }
        ],
        items: [
          "Última actualización: la versión 0.4.12 se publicó el 28 de diciembre de 2026.",
          "Destacado: una pasarela de modelos local con alias estables para otros clientes de código.",
          "Modelos: servidores locales (Ollama, LM Studio) o proveedores en la nube y suscripciones que tú conectas.",
          "Licencia: PolyForm Noncommercial 1.0.0; para el uso laboral, ver «Antes de instalar Kun».",
          "Desarrollador: la política de privacidad solo nombra a “Kun project maintainers”."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Kun de forma práctica. Esta reseña se basa en las páginas y el repositorio del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Kun",
        content: "**Antes de usar Kun en el trabajo, revisa dos cosas: la licencia es no comercial y un modelo en la nube recibe el contexto de tus solicitudes.**",
        items: [
          "Licencia: [PolyForm Noncommercial 1.0.0](https://github.com/KunAgent/Kun/blob/master/LICENSE). El uso comercial, los servicios alojados y la integración en productos comerciales requieren un permiso escrito aparte; las empresas pueden pedir por correo una autorización gratuita de uso interno.",
          "Modelos en la nube: según el README, solo el contexto de la solicitud activa sale hacia el proveedor elegido. La [política de privacidad](https://www.kun-agent.com/privacy/en) cita la API oficial de DeepSeek como ejemplo de proveedor que procesa datos en China.",
          "Traducción y voz: según las [notas de la versión 0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12), la traducción del chat envía el texto al servicio público MyMemory o al modelo elegido, y el dictado de KunDive envía la transcripción y el contexto de ventana seleccionado a tu modelo. Evita textos sensibles.",
          "Límites de plataforma: KunDive solo existe en macOS y Windows y las versiones estándar no editan la ventana; Linux ARM64 carece de automatización local de ratón y teclado, según las notas de la versión."
        ]
      },
      overview: {
        id: "what-is-kun",
        title: "¿Qué es Kun?",
        content: [
          "**Kun es una aplicación de escritorio multiplataforma con un único entorno local que comparte hilos, aprobaciones, memoria y configuración de modelos entre sus vistas de escritorio y una TUI de terminal.** Según el README, Code reúne proyectos con terminal, worktrees de Git y diffs; Work, archivos Markdown y Office, artículos científicos y LaTeX; y Notebook abre archivos Jupyter en Google Colab o en servidores locales.",
          "El proyecto está en GitHub como [KunAgent/Kun](https://github.com/KunAgent/Kun) y en [kun-agent.com](https://www.kun-agent.com), cuya página de inicio muestra primero texto en chino con un resumen en inglés. El README y las notas de versión también existen en inglés. El aviso de la licencia nombra a «xingyu» como titular de los derechos, y la política de privacidad, a «Kun project maintainers» como operador."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descargar Kun",
        content: [
          "**Descarga Kun desde GitHub Releases; hay un instalador por sistema y tipo de procesador.**"
        ],
        note: "Versión 0.4.12, publicada el 28 de diciembre de 2026. Los instaladores ocupan entre 257 y 332 MB según los archivos de la versión; los modelos se descargan aparte. No figura ningún plan de pago.",
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Mac, Apple Silicon",
            "Cómo obtenerlo": "[Kun-0.4.12-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-arm64.dmg)"
          },
          {
            "Opción": "Mac, Intel",
            "Cómo obtenerlo": "[Kun-0.4.12-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-x64.dmg)"
          },
          {
            "Opción": "Windows (x64)",
            "Cómo obtenerlo": "[Kun-0.4.12-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-win-x64.exe)"
          },
          {
            "Opción": "Linux (x86-64)",
            "Cómo obtenerlo": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-x86_64.AppImage) o [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-amd64.deb)"
          },
          {
            "Opción": "Linux (ARM64)",
            "Cómo obtenerlo": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.AppImage) o [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.deb)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[kun-agent.com](https://www.kun-agent.com)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Kun",
        content: "**El README indica tres pasos: instalar, conectar un modelo o agente y empezar una tarea.**",
        numberedItems: [
          "**Instalar.** Descarga el paquete de tu plataforma en [GitHub Releases](https://github.com/KunAgent/Kun/releases). En Debian o Ubuntu, `sudo apt install ./Kun-*.deb` resuelve las dependencias.",
          "**Conectar un modelo o agente.** Introduce una clave API, inicia sesión en una suscripción, apunta Kun a un servidor local como Ollama o elige un agente de código ya instalado.",
          "**Empezar una tarea concreta.** Abre carpetas de proyecto en Code, añade documentos o artículos en Work, o abre Notebook para Colab y Jupyter."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware",
        content: [
          "**No se publica un mínimo de RAM, disco o GPU; lo que necesitas depende sobre todo del modelo conectado.**"
        ],
        columns: [
          "Elemento",
          "Requisito"
        ],
        rows: [
          {
            Elemento: "Sistema operativo",
            Requisito: "macOS (Apple Silicon e Intel), Windows x64, Linux x64 y ARM64"
          },
          {
            Elemento: "Modelos locales",
            Requisito: "Un servidor local como Ollama o LM Studio"
          },
          {
            Elemento: "Modelos en la nube",
            Requisito: "Tus claves API o suscripciones"
          },
          {
            Elemento: "Desde el código",
            Requisito: "Node.js 22.19 o posterior; las apps instaladas no necesitan Rust"
          },
          {
            Elemento: "Asistente de voz",
            Requisito: "KunDive: macOS y Windows"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: "**Kun trata los servidores locales como una de sus fuentes de modelos, junto a claves API y suscripciones.**",
        items: [
          "El README incluye Ollama y LM Studio entre los ajustes de proveedores.",
          "La [pasarela de modelos local](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) mantiene las credenciales API dentro de Kun y ofrece alias estables a otros clientes.",
          "Las rutas de respaldo pueden enviar la misma conversación a otro proveedor; configura solo los destinos que quieras, según la documentación.",
          "El dictado puede usar Whisper local y la lectura en voz alta voces locales descargadas en el primer uso."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Tres ejemplos de las páginas del proyecto:**",
        items: [
          "**Comprobación en paralelo.** Activa la orquestación Graph en Settings → Labs y envía `/swarm Check frontend and backend test coverage separately, then summarize the gaps.`",
          "**Un alias en todas partes.** Crea un modelo enrutado, por ejemplo `coding`, y apunta a él Codex, Claude Code, OpenCode o Pi una sola vez.",
          "**Artículos.** Busca en la biblioteca por título, DOI o enlace arXiv y compara artículos en Work."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Estos tropiezos salen del README y de las notas de la versión.**",
        items: [
          "Instalar el .deb con `dpkg -i` no descarga las dependencias que faltan; usa `sudo apt install ./Kun-*.deb`.",
          "Ubuntu 24.04 puede bloquear el AppImage con su política de seguridad por defecto; el .deb mantiene activo el sandbox de Chromium.",
          "No escribas en la misma carpeta de datos con una versión antigua de Kun: no usa bien las memorias convertidas.",
          "La memoria automática está activada en perfiles de escritorio nuevos; desactívala en Settings → Memory si no la quieres."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Según el README, un mismo motor local sirve a la app de escritorio y a la interfaz de terminal.**"
        ],
        items: [
          "**Code y Design.** Terminal, worktrees de Git, diffs y un lienzo Design para prototipos de interfaz.",
          "**Work y artículos.** Archivos Markdown y Office, biblioteca PDF y proyectos LaTeX.",
          "**Agentes.** Agentes personales y externos como Claude Code, Codex y OpenCode en el mismo chat; Autopilot solo fusiona en local tras comprobaciones y revisión, y nunca hace push.",
          "**Extensiones.** Servidores MCP, Skills, tareas programadas y hooks.",
          "**Voz y remoto.** Dictado Whisper local, lectura en voz alta, teléfonos emparejados y escritorio remoto entre equipos."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según el README, los hilos, permisos, uso y notas diarias se quedan en tu equipo como registros y archivos Markdown; con modelos en la nube, el contexto de la solicitud activa sale hacia el proveedor elegido.** Las llamadas a herramientas, las carpetas de trabajo y el escritorio remoto piden permiso primero.",
          "La [política de privacidad](https://www.kun-agent.com/privacy/en) (actualizada el 17 de octubre de 2026) cubre el sitio, el servicio de cuentas y la app móvil. El inicio de sesión usa Supabase y Cloudflare, Google solo pide identidad básica, correo y perfil, y el sitio usa Cloudflare Web Analytics. El relé de control remoto está en Cloudflare y usa TLS, pero aún no cifrado de extremo a extremo."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones de los responsables del proyecto, no resultados de auditoría."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Particulares y estudiantes** que quieren un solo espacio de trabajo de escritorio para código, documentos y chats con agentes y pueden usarlo sin fines comerciales.",
          "**Personas que ya usan Ollama o LM Studio** y quieren una aplicación de agentes sobre un modelo local.",
          "**Usuarios de varios agentes de programación** que quieren reunirlos en un chat con aprobaciones compartidas."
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
            App: "[OpenCode](/es/power-local-llm/opencode-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Núcleo gratuito / MIT",
            "Diferencia clave": "Agente de programación para terminal con muchos proveedores, incluidos modelos locales"
          },
          {
            App: "[Goose](/es/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Agente local para programación y automatización, bajo la Linux Foundation"
          },
          {
            App: "[Atomic Bot](/es/power-local-llm/atomic-bot-review)",
            Plataformas: "Mac, Windows",
            "Precio / licencia": "Gratis en local (PolyForm Noncommercial) / planes alojados de pago",
            "Diferencia clave": "Compañero de trabajo de escritorio y nube sobre OpenClaw"
          },
          {
            App: "[Hermes Desktop](/es/power-local-llm/hermes-desktop-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "App de escritorio comunitaria para Hermes Agent con servidores locales o proveedores en la nube"
          }
        ],
        note: "Los datos de otras apps cambian a menudo; confirma precio, licencia y plataformas en sus propias páginas."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puede mi empresa usar Kun?",
            a: "Solo con permiso por escrito. El texto de la licencia ofrece a las empresas, si lo piden por correo, una autorización gratuita de uso interno; no cubre servicios alojados ni reventa. Esto no es asesoramiento legal."
          },
          {
            q: "¿Funciona Kun con modelos locales?",
            a: "Sí. Según el README puedes apuntar Kun a un servidor local como Ollama, y LM Studio figura entre los ajustes."
          },
          {
            q: "¿Es Kun de código abierto?",
            a: "El código es público, pero la licencia PolyForm Noncommercial limita el uso comercial, así que es mejor llamarlo de código disponible."
          },
          {
            q: "¿Quién desarrolla Kun?",
            a: "La política de privacidad nombra a “Kun project maintainers” y el aviso de licencia a “xingyu”; no se indica dirección ni país."
          },
          {
            q: "¿Cuál es la última versión de Kun?",
            a: "[v0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12), publicada el 28 de diciembre de 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Kun merece una prueba si trabajas con varios agentes de código y quieres gestionar sus modelos en un solo sitio: la pasarela local y el motor compartido entre escritorio y terminal son su baza. Lee la licencia no comercial antes de cualquier uso laboral y empieza con un proyecto no sensible y un modelo local."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Kun](https://www.kun-agent.com), consultado el 1 de enero de 2027.",
          "[Kun en GitHub](https://github.com/KunAgent/Kun): README y lista de instaladores, consultados el 1 de enero de 2027.",
          "[Notas de la versión 0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12).",
          "[Licencia de Kun](https://github.com/KunAgent/Kun/blob/master/LICENSE): PolyForm Noncommercial 1.0.0.",
          "[Política de privacidad de Kun](https://www.kun-agent.com/privacy/en), actualizada el 17 de octubre de 2026.",
          "[Guía de la pasarela de modelos local](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de OpenCode](/es/power-local-llm/opencode-review) — un agente de programación de código abierto para terminal con muchos proveedores.",
          "[Reseña de Goose](/es/power-local-llm/goose-review) — un agente local para programación y automatización.",
          "[Reseña de Atomic Bot](/es/power-local-llm/atomic-bot-review) — un compañero de trabajo de IA de escritorio y nube con la misma licencia PolyForm Noncommercial para su app de escritorio.",
          "[Reseña de Hermes Desktop](/es/power-local-llm/hermes-desktop-review) — una app de escritorio comunitaria para Hermes Agent."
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
    title: "Kun Avis : une passerelle de modèles locale pour vos agents",
    seoTitle: "Kun Avis : une passerelle de modèles pour vos agents",
    intro: "Kun est un espace de travail IA pour macOS, Windows et Linux qui, selon son éditeur, réunit programmation, travail sur documents et discussions avec des agents dans un seul environnement local. Cet avis reprend son README, sa licence, ses notes de version et sa politique de confidentialité, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni exécuté.",
    metaDescription: "Selon sa doc, Kun donne à Codex, Claude Code, OpenCode et Pi un alias de modèle via sa passerelle locale. Installation, Ollama, licence, vie privée.",
    twitterDescription: "Selon sa doc, Kun donne à Codex, Claude Code, OpenCode et Pi un alias de modèle via sa passerelle locale. Installation, Ollama, licence, vie privée.",
    audience: "Les personnes qui veulent savoir si Kun peut utiliser des modèles locaux, ce que permet sa licence non commerciale, ce qui quitte la machine et quelles affirmations les sources ne confirment pas.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Kun",
    targetKeywords: [
      "avis kun",
      "kun agent",
      "kun espace de travail ia",
      "kun-agent.com",
      "kun licence non commerciale",
      "kun ollama lm studio",
      "kun agent ia de bureau"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**Le point fort de Kun, selon sa documentation, est sa passerelle de modèles locale intégrée : vous pointez Codex, Claude Code, OpenCode ou Pi vers un alias et changez de compte ou de modèle dans Kun.** Kun est un espace de travail IA pour macOS, Windows et Linux qui peut aussi utiliser Ollama ou LM Studio ; la version 0.4.12 est sortie le 28 décembre 2026.",
    quickAnswerTop: {
      fr: {
        question: "Kun vaut-il la peine d'être essayé ?",
        answer: "Oui, si vous passez d'un agent de code à l'autre : selon sa documentation, la passerelle locale de Kun donne à Codex, Claude Code, OpenCode et Pi un alias de modèle géré au même endroit. Sa licence est non commerciale : un usage professionnel exige une autorisation écrite.",
        bullets: [
          "Des installateurs pour macOS, Windows et Linux sont sur GitHub Releases.",
          "Kun se connecte à des serveurs locaux comme Ollama et LM Studio, ou à des fournisseurs cloud avec vos clés.",
          "Selon le README, les fils et notes restent dans des fichiers locaux.",
          "Les notes de la version 0.4.12 indiquent une version macOS signée avec un Developer ID et notarisée."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Kun",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Kun ?",
        anchor: "what-is-kun"
      },
      {
        label: "Télécharger Kun",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Kun",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d'utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Fonctionnalités principales",
        anchor: "key-features"
      },
      {
        label: "Flux de données et confidentialité",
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
            text: "Kun est une application de bureau qui exécute le travail de code, de documents et d’agents dans un seul environnement local et peut utiliser des modèles locaux ou cloud."
          },
          {
            type: "plain-terms",
            text: "Vous installez une application, vous connectez un modèle comme Ollama ou une clé d’API cloud, et vous travaillez sur des projets avec des agents qui, selon le projet, demandent la permission avant d’agir."
          }
        ],
        items: [
          "Dernière mise à jour : la version 0.4.12 a été publiée le 28 décembre 2026.",
          "Point fort : une passerelle de modèles locale avec des alias stables pour d'autres clients de code.",
          "Modèles : serveurs locaux (Ollama, LM Studio) ou fournisseurs cloud et abonnements que vous connectez.",
          "Licence : PolyForm Noncommercial 1.0.0 ; pour l'usage professionnel, voir « Avant d’installer Kun ».",
          "Éditeur : la politique de confidentialité nomme seulement « Kun project maintainers »."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas essayé Kun en pratique. Cet article s'appuie sur les pages et le dépôt de l'éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Kun",
        content: "**Avant un usage professionnel, vérifiez deux points : la licence est non commerciale et un modèle cloud reçoit le contexte de vos requêtes.**",
        items: [
          "Licence : [PolyForm Noncommercial 1.0.0](https://github.com/KunAgent/Kun/blob/master/LICENSE). L'usage commercial, les services hébergés et l'intégration dans des produits commerciaux exigent une autorisation écrite distincte ; une entreprise peut demander par e-mail une autorisation gratuite pour un usage interne.",
          "Modèles cloud : selon le README, seul le contexte de la requête active part chez le fournisseur choisi. La [politique de confidentialité](https://www.kun-agent.com/privacy/en) cite l'API officielle DeepSeek comme exemple de fournisseur qui traite les données en Chine.",
          "Traduction et voix : selon les [notes de la version 0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12), la traduction du chat envoie le texte au service public MyMemory ou au modèle choisi, et la dictée KunDive envoie la transcription et le contexte de fenêtre sélectionné à votre modèle. Évitez les textes sensibles.",
          "Limites de plateforme : KunDive n'existe que sur macOS et Windows et les versions standard ne modifient pas la fenêtre ; Linux ARM64 n'a pas l'automatisation locale souris et clavier, selon les notes de version."
        ]
      },
      overview: {
        id: "what-is-kun",
        title: "Qu’est-ce que Kun ?",
        content: [
          "**Kun est une application de bureau multiplateforme reposant sur un seul environnement local qui partage fils de discussion, validations, mémoire et configuration des modèles entre ses vues de bureau et une TUI en terminal.** Selon le README, Code regroupe des projets avec terminal, worktrees Git et diffs ; Work, des fichiers Markdown et Office, des articles scientifiques et du LaTeX ; et Notebook ouvre des fichiers Jupyter sur Google Colab ou des serveurs locaux.",
          "Le projet est publié sur GitHub sous le nom [KunAgent/Kun](https://github.com/KunAgent/Kun) et sur [kun-agent.com](https://www.kun-agent.com), dont la page d’accueil affiche d’abord du texte en chinois avec un résumé en anglais. Le README et les notes de version existent aussi en anglais. La mention de licence désigne « xingyu » comme titulaire des droits, et la politique de confidentialité « Kun project maintainers » comme exploitant."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Télécharger Kun",
        content: [
          "**Kun se télécharge sur GitHub Releases, avec un installateur par système et type de processeur.**"
        ],
        note: "Version 0.4.12, publiée le 28 décembre 2026. Les installateurs pèsent environ 257 à 332 Mo d'après les fichiers de la version ; les modèles se téléchargent à part. Aucune offre payante n'est indiquée.",
        columns: [
          "Option",
          "Comment l'obtenir"
        ],
        rows: [
          {
            Option: "Mac, Apple Silicon",
            "Comment l'obtenir": "[Kun-0.4.12-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-arm64.dmg)"
          },
          {
            Option: "Mac, Intel",
            "Comment l'obtenir": "[Kun-0.4.12-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-x64.dmg)"
          },
          {
            Option: "Windows (x64)",
            "Comment l'obtenir": "[Kun-0.4.12-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-win-x64.exe)"
          },
          {
            Option: "Linux (x86-64)",
            "Comment l'obtenir": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-x86_64.AppImage) ou [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-amd64.deb)"
          },
          {
            Option: "Linux (ARM64)",
            "Comment l'obtenir": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.AppImage) ou [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.deb)"
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[kun-agent.com](https://www.kun-agent.com)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l'obtenir": "[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)"
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Kun",
        content: "**Le README donne trois étapes : installer, connecter un modèle ou un agent, lancer une tâche.**",
        numberedItems: [
          "**Installer.** Téléchargez le paquet de votre plateforme sur [GitHub Releases](https://github.com/KunAgent/Kun/releases). Sous Debian ou Ubuntu, `sudo apt install ./Kun-*.deb` résout les dépendances.",
          "**Connecter un modèle ou un agent.** Saisissez une clé API, connectez un abonnement existant, pointez Kun vers un serveur local comme Ollama ou choisissez un agent de code déjà installé.",
          "**Lancer une tâche concrète.** Ouvrez des dossiers de projet dans Code, déposez des documents ou articles dans Work, ou ouvrez Notebook pour Colab et Jupyter."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration matérielle requise",
        content: [
          "**Aucun minimum de RAM, de disque ou de GPU n'est publié ; le besoin dépend surtout du modèle connecté.**"
        ],
        columns: [
          "Élément",
          "Exigence"
        ],
        rows: [
          {
            "Élément": "Système",
            Exigence: "macOS (Apple Silicon et Intel), Windows x64, Linux x64 et ARM64"
          },
          {
            "Élément": "Modèles locaux",
            Exigence: "Un serveur local comme Ollama ou LM Studio"
          },
          {
            "Élément": "Modèles cloud",
            Exigence: "Vos clés API ou abonnements"
          },
          {
            "Élément": "Depuis les sources",
            Exigence: "Node.js 22.19 ou plus récent ; les applis installées n'ont pas besoin de Rust"
          },
          {
            "Élément": "Assistant vocal",
            Exigence: "KunDive : macOS et Windows"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**Kun traite les serveurs locaux comme l'une de ses sources de modèles, à côté des clés API et des abonnements.**",
        items: [
          "Le README cite Ollama et LM Studio parmi les préréglages de fournisseurs.",
          "La [passerelle de modèles locale](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) garde les identifiants API dans Kun et offre aux autres clients des alias stables.",
          "Les routes de secours peuvent envoyer la même conversation à un autre fournisseur ; ne configurez que les cibles voulues, selon la documentation.",
          "La dictée peut utiliser Whisper en local et la lecture à voix haute des voix locales téléchargées à la première utilisation."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'utilisation",
        content: "**Trois exemples tirés des pages du projet :**",
        items: [
          "**Vérification parallèle.** Activez l'orchestration Graph dans Settings → Labs puis envoyez `/swarm Check frontend and backend test coverage separately, then summarize the gaps.`",
          "**Un alias partout.** Créez un modèle routé, par exemple `coding`, et pointez Codex, Claude Code, OpenCode ou Pi dessus une fois.",
          "**Articles.** Cherchez dans la bibliothèque par titre, DOI ou lien arXiv et comparez des articles dans Work."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Ces pièges viennent du README et des notes de version.**",
        items: [
          "Installer le .deb avec `dpkg -i` ne récupère pas les dépendances manquantes ; utilisez `sudo apt install ./Kun-*.deb`.",
          "Ubuntu 24.04 peut bloquer l'AppImage avec sa politique de sécurité par défaut ; le .deb garde le bac à sable Chromium actif.",
          "N'écrivez pas dans le même dossier de données avec une ancienne version de Kun : elle ne lit pas correctement les mémoires converties.",
          "La mémoire automatique est activée pour les nouveaux profils de bureau ; désactivez-la dans Settings → Memory si vous n'en voulez pas."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctionnalités principales",
        content: [
          "**Selon le README, un même moteur local sert l'application de bureau et l'interface terminal.**"
        ],
        items: [
          "**Code et Design.** Terminal, worktrees Git, diffs et un canevas Design pour des prototypes d'interface.",
          "**Work et articles.** Fichiers Markdown et Office, bibliothèque PDF et projets LaTeX.",
          "**Agents.** Agents personnels et externes comme Claude Code, Codex et OpenCode dans le même chat ; Autopilot ne fusionne en local qu'après contrôles et revue, sans jamais pousser.",
          "**Extensions.** Serveurs MCP, Skills, tâches planifiées et hooks d'exécution.",
          "**Voix et distance.** Dictée Whisper locale, lecture à voix haute, téléphones appairés et bureau à distance entre ordinateurs."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon le README, les fils, autorisations, usages et notes quotidiennes restent sur votre machine sous forme de journaux et fichiers Markdown ; avec un modèle cloud, le contexte de la requête active part chez le fournisseur choisi.** Les appels d'outils, les dossiers de travail et les accès à distance demandent d'abord une autorisation.",
          "La [politique de confidentialité](https://www.kun-agent.com/privacy/en) (mise à jour le 17 octobre 2026) couvre le site, le service de compte et l'appli mobile. La connexion utilise Supabase et Cloudflare, la connexion Google ne demande que l'identité de base, l'e-mail et le profil, et le site utilise Cloudflare Web Analytics. Le relais de contrôle à distance est hébergé par Cloudflare et utilise TLS, mais pas encore de chiffrement de bout en bout."
        ],
        callouts: [
          {
            type: "note",
            text: "Il s'agit de déclarations des mainteneurs, pas de résultats d'audit."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Particuliers et étudiants** qui veulent un seul espace de travail de bureau pour le code, les documents et les discussions avec des agents, et qui peuvent l’utiliser sans but commercial.",
          "**Utilisateurs d’Ollama ou de LM Studio** qui veulent une application d’agents au-dessus d’un modèle local.",
          "**Utilisateurs de plusieurs agents de programmation** qui veulent les réunir dans une discussion avec des validations communes."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        rows: [
          {
            App: "[OpenCode](/fr/power-local-llm/opencode-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Cœur gratuit / MIT",
            "Différence clé": "Agent de programmation en terminal avec de nombreux fournisseurs, y compris des modèles locaux"
          },
          {
            App: "[Goose](/fr/power-local-llm/goose-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Agent local pour la programmation et l’automatisation, sous l’égide de la Linux Foundation"
          },
          {
            App: "[Atomic Bot](/fr/power-local-llm/atomic-bot-review)",
            Plateformes: "Mac, Windows",
            "Prix / licence": "Gratuit en local (PolyForm Noncommercial) / formules hébergées payantes",
            "Différence clé": "Collègue IA de bureau et cloud fondé sur OpenClaw"
          },
          {
            App: "[Hermes Desktop](/fr/power-local-llm/hermes-desktop-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Application de bureau communautaire pour Hermes Agent avec serveurs locaux ou fournisseurs cloud"
          }
        ],
        note: "Les informations sur les autres applications changent souvent ; vérifiez prix, licence et plateformes sur leurs pages."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Mon entreprise peut-elle utiliser Kun ?",
            a: "Uniquement avec une autorisation écrite. Le texte de la licence propose aux entreprises, sur demande par e-mail, une autorisation gratuite d'usage interne ; les services hébergés et la revente ne sont pas couverts. Ceci n'est pas un avis juridique."
          },
          {
            q: "Kun fonctionne-t-il avec des modèles locaux ?",
            a: "Oui. Selon le README, vous pouvez pointer Kun vers un serveur local comme Ollama, et LM Studio figure parmi les préréglages."
          },
          {
            q: "Kun est-il open source ?",
            a: "Le code est public, mais la licence PolyForm Noncommercial restreint l'usage commercial ; on parle plutôt de code source disponible."
          },
          {
            q: "Qui développe Kun ?",
            a: "La politique de confidentialité nomme « Kun project maintainers » et la mention de licence « xingyu » ; aucune adresse ni aucun pays n'est indiqué."
          },
          {
            q: "Quelle est la dernière version de Kun ?",
            a: "[v0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12), publiée le 28 décembre 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Kun mérite un essai si vous travaillez avec plusieurs agents de code et voulez gérer leurs modèles au même endroit : la passerelle locale et le moteur partagé entre bureau et terminal en sont l'atout. Lisez la licence non commerciale avant tout usage professionnel, puis commencez par un projet non sensible avec un modèle local."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Kun](https://www.kun-agent.com), consulté le 1er janvier 2027.",
          "[Kun sur GitHub](https://github.com/KunAgent/Kun) : README et liste des installateurs, consultés le 1er janvier 2027.",
          "[Notes de la version 0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12).",
          "[Licence de Kun](https://github.com/KunAgent/Kun/blob/master/LICENSE) : PolyForm Noncommercial 1.0.0.",
          "[Politique de confidentialité de Kun](https://www.kun-agent.com/privacy/en), mise à jour le 17 octobre 2026.",
          "[Guide de la passerelle de modèles locale](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur OpenCode](/fr/power-local-llm/opencode-review) — un agent de programmation open source en terminal avec de nombreux fournisseurs.",
          "[Avis sur Goose](/fr/power-local-llm/goose-review) — un agent local pour la programmation et l’automatisation.",
          "[Avis sur Atomic Bot](/fr/power-local-llm/atomic-bot-review) — un collègue IA de bureau et cloud avec la même licence PolyForm Noncommercial pour son application de bureau.",
          "[Avis sur Hermes Desktop](/fr/power-local-llm/hermes-desktop-review) — une application de bureau communautaire pour Hermes Agent."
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
    title: "Kunレビュー：コーディングエージェント向けのローカルモデルゲートウェイ",
    seoTitle: "Kunレビュー：複数エージェント向けモデルゲートウェイ",
    intro: "KunはmacOS・Windows・Linux向けのAIワークベンチで、開発元によるとコーディング、文書作業、エージェントとの会話を1つのローカルランタイムにまとめています。本レビューは2026年12月25日に確認したREADME、ライセンス、リリースノート、プライバシーポリシーに基づいており、PromptQuorumはKunをインストールも実行もしていません。",
    metaDescription: "Kunはドキュメントによると、ローカルゲートウェイでCodex、Claude Code、OpenCode、Piに1つのモデル別名を提供します。設定、Ollama対応、ライセンス、プライバシーを解説。",
    twitterDescription: "Kunはドキュメントによると、ローカルゲートウェイでCodex、Claude Code、OpenCode、Piに1つのモデル別名を提供します。設定、Ollama対応、ライセンス、プライバシーを解説。",
    audience: "Kunがローカルモデルを使えるか、非商用ライセンスで何が許されるか、何が端末の外へ出るか、情報源で確認できなかった主張は何かを知りたい人。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Kun レビュー",
    targetKeywords: [
      "kun レビュー",
      "kun agent",
      "kun aiワークベンチ",
      "kun-agent.com",
      "kun 非商用ライセンス",
      "kun ollama lm studio",
      "kun デスクトップ aiエージェント"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**Kunの強みは、ドキュメントによると内蔵のローカルモデルゲートウェイです。Codex、Claude Code、OpenCode、Piを1つのモデル別名に向ければ、アカウントやモデルの切り替えはKun側で行えます。** KunはmacOS、Windows、Linux向けのAIワークベンチで、OllamaやLM Studioも利用できます。バージョン0.4.12は2026年12月28日に公開されました。",
    quickAnswerTop: {
      ja: {
        question: "Kunは試す価値がありますか？",
        answer: "はい、複数のコーディングエージェントを使い分ける方にはおすすめです。ドキュメントによると、KunのローカルゲートウェイはCodex、Claude Code、OpenCode、Piに一括管理できるモデル別名を提供します。ライセンスは非商用のため、業務利用には書面の許可が必要です。",
        bullets: [
          "macOS、Windows、Linux向けのインストーラーはGitHub Releasesにあります。",
          "OllamaやLM Studioなどのローカルサーバー、または自分のキーでクラウド事業者に接続できます。",
          "READMEによると、スレッドとメモはローカルファイルに保存されます。",
          "0.4.12のリリースノートによると、macOS版はDeveloper IDで署名・公証されています。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Kunをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Kunとは",
        anchor: "what-is-kun"
      },
      {
        label: "Kunのダウンロード",
        anchor: "get-it"
      },
      {
        label: "Kunのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作に必要なハードウェア",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "データの流れとプライバシー",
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
            text: "Kunは、コード・文書・エージェントの作業を1つのローカルランタイムで実行し、ローカルまたはクラウドのモデルを使えるデスクトップアプリです。"
          },
          {
            type: "plain-terms",
            text: "アプリを1つインストールし、OllamaなどのモデルやクラウドのAPIキーを接続すれば、プロジェクトで作業できます。プロジェクトによると、エージェントは操作の前に許可を求めます。"
          }
        ],
        items: [
          "最終更新：バージョン0.4.12は2026年12月28日に公開されました。",
          "特長：他のコーディングクライアント向けに安定したモデル別名を持つローカルゲートウェイ。",
          "モデル：ローカルサーバー（Ollama、LM Studio）、または自分で接続するクラウド事業者やサブスクリプション。",
          "ライセンス：PolyForm Noncommercial 1.0.0。業務利用については「Kunをインストールする前に」を参照してください。",
          "開発元：プライバシーポリシーは運営者を「Kun project maintainers」とのみ記載しています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはKunを実機で検証していません。本レビューは開発元の公開ページとリポジトリに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Kunをインストールする前に",
        content: "**業務で使う前に2点を確認してください。ライセンスは非商用で、クラウドモデルにはリクエストの文脈が送られます。**",
        items: [
          "ライセンス：[PolyForm Noncommercial 1.0.0](https://github.com/KunAgent/Kun/blob/master/LICENSE)。商用利用、ホスト型サービス、商用製品への組み込みには別途書面の許可が必要です。企業は社内利用向けの無償許可をメールで依頼できます。",
          "クラウドモデル：READMEによると、送られるのは実行中のリクエストの文脈のみで、送り先は選んだ事業者です。[プライバシーポリシー](https://www.kun-agent.com/privacy/en)は、中国でデータを処理する事業者の例として公式DeepSeek APIを挙げています。",
          "翻訳と音声：[0.4.12のリリースノート](https://github.com/KunAgent/Kun/releases/tag/v0.4.12)によると、チャット翻訳は公開サービスMyMemoryか選んだモデルに本文を送り、KunDiveの音声入力は文字起こしと選択したウィンドウの内容をモデルに送ります。機密情報は避けてください。",
          "対応の制限：KunDiveはmacOSとWindowsのみで、標準ビルドはウィンドウを編集しません。リリースノートによると、Linux ARM64ではローカルのマウス・キーボード操作の自動化が使えません。"
        ]
      },
      overview: {
        id: "what-is-kun",
        title: "Kunとは",
        content: [
          "**Kunは、デスクトップの各画面とターミナルTUIの間でスレッド、承認、メモリ、モデル設定を共有する単一のローカルランタイムを備えた、クロスプラットフォームのデスクトップアプリです。** READMEによると、Codeはターミナル、Gitワークツリー、差分を備えたプロジェクト、WorkはMarkdown、Officeファイル、論文、LaTeX、NotebookはGoogle Colabまたはローカルサーバー上のJupyterファイルを扱います。",
          "プロジェクトはGitHubの[KunAgent/Kun](https://github.com/KunAgent/Kun)と[kun-agent.com](https://www.kun-agent.com)で公開されています。トップページは中国語が先で、英語の要約が添えられています。READMEとリリースノートには英語版もあります。ライセンスの表記は著作権者を「xingyu」、プライバシーポリシーは運営者を「Kun project maintainers」としています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kunのダウンロード",
        content: [
          "**KunはGitHub Releasesから入手します。OSとプロセッサの種類ごとにインストーラーがあります。**"
        ],
        note: "バージョン0.4.12は2026年12月28日公開。インストーラーはリリースのファイルサイズで約257～332 MBです。モデルは別途ダウンロードします。有料プランの記載はありません。",
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "Mac, Apple Silicon",
            "入手方法": "[Kun-0.4.12-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-arm64.dmg)"
          },
          {
            "項目": "Mac, Intel",
            "入手方法": "[Kun-0.4.12-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-x64.dmg)"
          },
          {
            "項目": "Windows (x64)",
            "入手方法": "[Kun-0.4.12-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-win-x64.exe)"
          },
          {
            "項目": "Linux (x86-64)",
            "入手方法": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-x86_64.AppImage) または [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-amd64.deb)"
          },
          {
            "項目": "Linux (ARM64)",
            "入手方法": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.AppImage) または [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.deb)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[kun-agent.com](https://www.kun-agent.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Kunのセットアップ手順",
        content: "**READMEの手順は3つです。インストール、モデルかエージェントの接続、タスクの開始です。**",
        numberedItems: [
          "**インストール。** [GitHub Releases](https://github.com/KunAgent/Kun/releases)から使用OS向けのパッケージを入手します。DebianやUbuntuでは `sudo apt install ./Kun-*.deb` で依存関係も解決されます。",
          "**モデルまたはエージェントを接続。** APIキーの入力、既存サブスクリプションへのサインイン、Ollamaなどのローカルサーバーの指定、インストール済みのコーディングエージェントの選択ができます。",
          "**具体的なタスクを開始。** Codeでプロジェクトフォルダを開くか、Workに文書や論文を入れるか、NotebookでColabやJupyterを使います。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作に必要なハードウェア",
        content: [
          "**RAM、ディスク、GPUの最低要件は公開されていません。必要な性能は主に接続するモデルで決まります。**"
        ],
        columns: [
          "項目",
          "要件"
        ],
        rows: [
          {
            "項目": "OS",
            "要件": "macOS（Apple Silicon・Intel）、Windows x64、Linux x64・ARM64"
          },
          {
            "項目": "ローカルモデル",
            "要件": "OllamaやLM Studioなどのローカルサーバー"
          },
          {
            "項目": "クラウドモデル",
            "要件": "自分のAPIキーまたはサブスクリプション"
          },
          {
            "項目": "ソースから実行",
            "要件": "Node.js 22.19以降。インストール版にRustは不要"
          },
          {
            "項目": "音声アシスタント",
            "要件": "KunDive：macOSとWindows"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**Kunでは、APIキーやサブスクリプションと並んで、ローカルサーバーもモデルの供給元になります。**",
        items: [
          "READMEは事業者プリセットにOllamaとLM Studioを挙げています。",
          "[ローカルモデルゲートウェイ](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)はAPIの認証情報をKun内に保持し、他のクライアントに安定したモデル別名を提供します。",
          "代替ルートは同じ会話を別の事業者に送る場合があるため、ドキュメントのとおり必要な送り先だけを設定してください。",
          "音声入力はローカルWhisper、読み上げは初回利用時にダウンロードするローカル音声を使えます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**プロジェクトの公開資料にある3つの例です。**",
        items: [
          "**並行チェック。** Settings → LabsでGraphオーケストレーションを有効にし、`/swarm Check frontend and backend test coverage separately, then summarize the gaps.` を送ります。",
          "**1つの別名を共通利用。** `coding` などのルーティングモデルを作り、Codex、Claude Code、OpenCode、Piを一度だけそこに向けます。",
          "**論文。** タイトル、DOI、arXivリンクで論文ライブラリを検索し、Workで比較します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**以下の注意点はREADMEとリリースノートに基づきます。**",
        items: [
          "`dpkg -i` で.debを入れると不足する依存パッケージが取得されません。`sudo apt install ./Kun-*.deb` を使ってください。",
          "Ubuntu 24.04は標準のセキュリティ設定でAppImageの起動を止める場合があります。.deb版ならChromiumのサンドボックスを保てます。",
          "古いKunで同じデータディレクトリに書き込まないでください。変換済みのメモリ記録を正しく扱えません。",
          "新しいデスクトッププロファイルでは自動メモリがオンです。不要な場合はSettings → Memoryで無効にします。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**READMEによると、1つのローカルランタイムがデスクトップアプリとターミナル画面の両方を支えます。**"
        ],
        items: [
          "**CodeとDesign。** ターミナル、Gitワークツリー、差分、UI試作用のDesignキャンバス。",
          "**Workと論文。** MarkdownとOfficeファイル、PDF論文ライブラリ、LaTeXプロジェクト。",
          "**エージェント。** 個人用エージェントとClaude Code、Codex、OpenCodeなどを同じチャットで利用。Autopilotはチェックとレビュー後にのみローカルで統合し、プッシュはしません。",
          "**拡張。** MCPサーバー、Skills、スケジュールタスク、ランタイムフック。",
          "**音声と遠隔。** ローカルWhisperの音声入力、読み上げ、ペアリングしたスマホ、PC間のリモートデスクトップ。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**READMEによると、スレッド、承認、使用量、日次メモはログとMarkdownファイルとして手元のPCに残ります。クラウドモデルでは、実行中のリクエストの文脈が選んだ事業者に送られます。** ツール実行、作業フォルダ、リモートデスクトップの許可は事前に確認されます。",
          "[プライバシーポリシー](https://www.kun-agent.com/privacy/en)（2026年10月17日更新）は公式サイト、アカウントサービス、スマホアプリを対象とします。サインインにはSupabaseとCloudflareを使い、Googleログインは基本の本人情報、メール、プロフィールのみを要求し、サイトはCloudflare Web Analyticsを利用しています。リモート操作の中継はCloudflare上にあり、TLSを使いますが、エンドツーエンド暗号化はまだありません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発チームの説明であり、監査結果ではありません。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**個人や学生**で、コード・文書・エージェントとの会話を1つのデスクトップワークベンチにまとめたく、非商用で使える人。",
          "**OllamaやLM Studioを使っている人**で、ローカルモデルの上でエージェントアプリを使いたい人。",
          "**複数のコーディングエージェントを使う人**で、共通の承認のもと1つの会話にまとめたい人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応OS",
          "料金／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "コアは無料／MIT",
            "主な違い": "ローカルモデルを含む多数の事業者に対応するターミナル型コーディングエージェント"
          },
          {
            "アプリ": "[Goose](/ja/power-local-llm/goose-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "無料／Apache-2.0",
            "主な違い": "Linux Foundation傘下の、コーディングと自動化向けローカルファーストのエージェント"
          },
          {
            "アプリ": "[Atomic Bot](/ja/power-local-llm/atomic-bot-review)",
            "対応OS": "Mac、Windows",
            "料金／ライセンス": "ローカル利用は無料（PolyForm Noncommercial）／ホスト型は有料",
            "主な違い": "OpenClawを土台にしたデスクトップとクラウドのAI同僚"
          },
          {
            "アプリ": "[Hermes Desktop](/ja/power-local-llm/hermes-desktop-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金／ライセンス": "無料／MIT",
            "主な違い": "ローカルサーバーまたはクラウドで使える、Hermes Agent用のコミュニティ製デスクトップアプリ"
          }
        ],
        note: "他社アプリの情報は変わりやすいため、価格、ライセンス、対応OSは各公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "会社でKunを使えますか？",
            a: "書面の許可がある場合のみです。ライセンス本文では、企業がメールで依頼すれば社内利用の許可を無償で得られるとしています。ホスト型サービスや再販は対象外です。法的助言ではありません。"
          },
          {
            q: "Kunはローカルモデルに対応していますか？",
            a: "はい。READMEによると、Ollamaなどのローカルサーバーを指定でき、LM Studioもプリセットにあります。"
          },
          {
            q: "Kunはオープンソースですか？",
            a: "コードは公開されていますが、PolyForm Noncommercialは商用利用を制限するため、「ソース公開型」と呼ぶのが適切です。"
          },
          {
            q: "Kunの開発元はどこですか？",
            a: "プライバシーポリシーは「Kun project maintainers」、ライセンス表記は「xingyu」としており、住所や国の記載はありません。"
          },
          {
            q: "Kunの最新版は？",
            a: "2026年12月28日公開の[v0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12)です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "複数のコーディングエージェントを使い、モデルを1か所で管理したい方には試す価値があります。ローカルゲートウェイと、デスクトップとターミナルで共有するランタイムが魅力です。業務利用の前に非商用ライセンスを読み、機密でないプロジェクトとローカルモデルから始めてください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Kun公式サイト](https://www.kun-agent.com)（2027年1月1日確認）。",
          "[KunのGitHub](https://github.com/KunAgent/Kun)：READMEとインストーラー一覧（2027年1月1日確認）。",
          "[0.4.12リリースノート](https://github.com/KunAgent/Kun/releases/tag/v0.4.12)。",
          "[Kunのライセンス](https://github.com/KunAgent/Kun/blob/master/LICENSE)：PolyForm Noncommercial 1.0.0。",
          "[Kunのプライバシーポリシー](https://www.kun-agent.com/privacy/en)（2026年10月17日更新）。",
          "[ローカルモデルゲートウェイの解説](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — 多数の事業者に対応するオープンソースのターミナル型コーディングエージェント。",
          "[Gooseレビュー](/ja/power-local-llm/goose-review) — コーディングと自動化向けのローカルファーストのエージェント。",
          "[Atomic Botレビュー](/ja/power-local-llm/atomic-bot-review) — デスクトップアプリに同じPolyForm Noncommercialライセンスを採用する、デスクトップとクラウドのAI同僚。",
          "[Hermes Desktopレビュー](/ja/power-local-llm/hermes-desktop-review) — Hermes Agent用のコミュニティ製デスクトップアプリ。"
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
    title: "Kun Análise: um gateway de modelos local para seus agentes",
    seoTitle: "Kun Análise: um gateway de modelos para seus agentes",
    intro: "O Kun é um espaço de trabalho de IA para macOS, Windows e Linux que, segundo o criador, reúne programação, trabalho com documentos e conversas com agentes em um único ambiente local. Esta análise reflete o README, a licença, as notas de versão e a política de privacidade, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.",
    metaDescription: "Segundo a documentação, o Kun dá a Codex, Claude Code, OpenCode e Pi um alias de modelo pelo gateway local. Instalação, Ollama, licença e privacidade.",
    twitterDescription: "Segundo a documentação, o Kun dá a Codex, Claude Code, OpenCode e Pi um alias de modelo pelo gateway local. Instalação, Ollama, licença e privacidade.",
    audience: "Pessoas que querem saber se o Kun usa modelos locais, o que a licença não comercial permite, o que sai do computador e quais afirmações as fontes não confirmam.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Kun",
    targetKeywords: [
      "análise do kun",
      "kun agent",
      "kun espaço de trabalho de ia",
      "kun-agent.com",
      "kun licença não comercial",
      "kun ollama lm studio",
      "kun agente de ia para desktop"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**O destaque do Kun, segundo a documentação, é o gateway de modelos local embutido: você aponta Codex, Claude Code, OpenCode ou Pi para um alias e troca de conta ou modelo dentro do Kun.** O Kun é um espaço de trabalho de IA para macOS, Windows e Linux que também usa Ollama ou LM Studio; a versão 0.4.12 saiu em 28 de dezembro de 2026.",
    quickAnswerTop: {
      pt: {
        question: "Vale a pena testar o Kun?",
        answer: "Sim, se você alterna entre agentes de código: segundo a documentação, o gateway local do Kun dá a Codex, Claude Code, OpenCode e Pi um alias de modelo gerenciado em um só lugar. A licença é não comercial, então o uso no trabalho exige permissão por escrito.",
        bullets: [
          "Há instaladores para macOS, Windows e Linux no GitHub Releases.",
          "Conecta-se a servidores locais como Ollama e LM Studio, ou a provedores na nuvem com suas chaves.",
          "Segundo o README, as conversas e notas ficam em arquivos locais.",
          "As notas da versão 0.4.12 informam que a versão macOS é assinada com Developer ID e notarizada."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Kun",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Kun?",
        anchor: "what-is-kun"
      },
      {
        label: "Baixar o Kun",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Kun",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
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
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Fluxo de dados e privacidade",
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
            text: "O Kun é um aplicativo para desktop que executa o trabalho com código, documentos e agentes em um único ambiente local e pode usar modelos locais ou na nuvem."
          },
          {
            type: "plain-terms",
            text: "Você instala um aplicativo, conecta um modelo como o Ollama ou uma chave de API na nuvem e trabalha em projetos com agentes que, segundo o projeto, pedem permissão antes de agir."
          }
        ],
        items: [
          "Última atualização: a versão 0.4.12 foi publicada em 28 de dezembro de 2026.",
          "Destaque: um gateway de modelos local com aliases estáveis para outros clientes de código.",
          "Modelos: servidores locais (Ollama, LM Studio) ou provedores na nuvem e assinaturas que você conecta.",
          "Licença: PolyForm Noncommercial 1.0.0; para uso no trabalho, veja “Antes de instalar o Kun”.",
          "Desenvolvedor: a política de privacidade cita apenas “Kun project maintainers”."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou Kun na prática. Esta análise se baseia nas páginas e no repositório do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Kun",
        content: "**Antes de usar o Kun no trabalho, confira duas coisas: a licença é não comercial e um modelo na nuvem recebe o contexto das suas solicitações.**",
        items: [
          "Licença: [PolyForm Noncommercial 1.0.0](https://github.com/KunAgent/Kun/blob/master/LICENSE). Uso comercial, serviços hospedados e integração em produtos comerciais exigem permissão escrita à parte; empresas podem pedir por e-mail uma autorização gratuita para uso interno.",
          "Modelos na nuvem: segundo o README, apenas o contexto da solicitação ativa vai para o provedor escolhido. A [política de privacidade](https://www.kun-agent.com/privacy/en) cita a API oficial da DeepSeek como exemplo de provedor que processa dados na China.",
          "Tradução e voz: segundo as [notas da versão 0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12), a tradução do chat envia o texto ao serviço público MyMemory ou ao modelo escolhido, e o ditado do KunDive envia a transcrição e o contexto de janela selecionado ao seu modelo. Evite textos sensíveis.",
          "Limites de plataforma: o KunDive existe só em macOS e Windows e as versões padrão não editam a janela; o Linux ARM64 não tem automação local de mouse e teclado, segundo as notas da versão."
        ]
      },
      overview: {
        id: "what-is-kun",
        title: "O que é o Kun?",
        content: [
          "**O Kun é um aplicativo de desktop multiplataforma com um único ambiente local que compartilha conversas, aprovações, memória e configuração de modelos entre suas telas de desktop e uma TUI de terminal.** Segundo o README, o Code reúne projetos com terminal, worktrees do Git e diffs; o Work, arquivos Markdown e Office, artigos científicos e LaTeX; e o Notebook abre arquivos Jupyter no Google Colab ou em servidores locais.",
          "O projeto está no GitHub como [KunAgent/Kun](https://github.com/KunAgent/Kun) e em [kun-agent.com](https://www.kun-agent.com), cuja página inicial mostra primeiro texto em chinês com um resumo em inglês. O README e as notas de versão também existem em inglês. O aviso da licença cita “xingyu” como titular dos direitos, e a política de privacidade cita “Kun project maintainers” como operador."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Baixar o Kun",
        content: [
          "**Baixe o Kun no GitHub Releases; há um instalador por sistema e tipo de processador.**"
        ],
        note: "Versão 0.4.12, publicada em 28 de dezembro de 2026. Os instaladores têm de 257 a 332 MB segundo os arquivos da versão; os modelos são baixados à parte. Nenhum plano pago é listado.",
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Mac, Apple Silicon",
            "Como obter": "[Kun-0.4.12-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-arm64.dmg)"
          },
          {
            "Opção": "Mac, Intel",
            "Como obter": "[Kun-0.4.12-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-x64.dmg)"
          },
          {
            "Opção": "Windows (x64)",
            "Como obter": "[Kun-0.4.12-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-win-x64.exe)"
          },
          {
            "Opção": "Linux (x86-64)",
            "Como obter": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-x86_64.AppImage) ou [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-amd64.deb)"
          },
          {
            "Opção": "Linux (ARM64)",
            "Como obter": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.AppImage) ou [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.deb)"
          },
          {
            "Opção": "Site",
            "Como obter": "[kun-agent.com](https://www.kun-agent.com)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o Kun",
        content: "**O README indica três passos: instalar, conectar um modelo ou agente e começar uma tarefa.**",
        numberedItems: [
          "**Instale.** Baixe o pacote da sua plataforma no [GitHub Releases](https://github.com/KunAgent/Kun/releases). No Debian ou Ubuntu, `sudo apt install ./Kun-*.deb` resolve as dependências.",
          "**Conecte um modelo ou agente.** Informe uma chave de API, entre em uma assinatura existente, aponte o Kun para um servidor local como o Ollama ou escolha um agente de código já instalado.",
          "**Comece uma tarefa concreta.** Abra pastas de projeto em Code, coloque documentos ou artigos em Work, ou abra Notebook para Colab e Jupyter."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware",
        content: [
          "**Não há mínimo publicado de RAM, disco ou GPU; a necessidade depende principalmente do modelo conectado.**"
        ],
        columns: [
          "Item",
          "Requisito"
        ],
        rows: [
          {
            Item: "Sistema operacional",
            Requisito: "macOS (Apple Silicon e Intel), Windows x64, Linux x64 e ARM64"
          },
          {
            Item: "Modelos locais",
            Requisito: "Um servidor local como Ollama ou LM Studio"
          },
          {
            Item: "Modelos na nuvem",
            Requisito: "Suas chaves de API ou assinaturas"
          },
          {
            Item: "A partir do código",
            Requisito: "Node.js 22.19 ou mais recente; apps instalados não precisam de Rust"
          },
          {
            Item: "Assistente de voz",
            Requisito: "KunDive: macOS e Windows"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**O Kun trata servidores locais como uma de suas fontes de modelos, ao lado de chaves de API e assinaturas.**",
        items: [
          "O README cita Ollama e LM Studio entre as predefinições de provedores.",
          "O [gateway de modelos local](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) mantém as credenciais de API dentro do Kun e oferece aliases estáveis a outros clientes.",
          "Rotas de reserva podem enviar a mesma conversa a outro provedor; configure só os destinos desejados, segundo a documentação.",
          "O ditado pode usar Whisper local e a leitura em voz alta, vozes locais baixadas no primeiro uso."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Três exemplos das páginas do projeto:**",
        items: [
          "**Verificação em paralelo.** Ative a orquestração Graph em Settings → Labs e envie `/swarm Check frontend and backend test coverage separately, then summarize the gaps.`",
          "**Um alias em todo lugar.** Crie um modelo roteado, por exemplo `coding`, e aponte Codex, Claude Code, OpenCode ou Pi para ele uma vez.",
          "**Artigos.** Pesquise na biblioteca por título, DOI ou link arXiv e compare artigos em Work."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Estes tropeços vêm do README e das notas da versão.**",
        items: [
          "Instalar o .deb com `dpkg -i` não baixa as dependências ausentes; use `sudo apt install ./Kun-*.deb`.",
          "O Ubuntu 24.04 pode bloquear o AppImage com a política de segurança padrão; o .deb mantém o sandbox do Chromium ativo.",
          "Não grave na mesma pasta de dados com uma versão antiga do Kun: ela não usa corretamente as memórias convertidas.",
          "A memória automática vem ativada em novos perfis de desktop; desative em Settings → Memory se não quiser."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Segundo o README, um mesmo runtime local atende o app de desktop e a interface de terminal.**"
        ],
        items: [
          "**Code e Design.** Terminal, worktrees Git, diffs e uma tela Design para protótipos de interface.",
          "**Work e artigos.** Arquivos Markdown e Office, biblioteca PDF e projetos LaTeX.",
          "**Agentes.** Agentes pessoais e externos como Claude Code, Codex e OpenCode no mesmo chat; o Autopilot só mescla localmente após verificações e revisão e nunca faz push.",
          "**Extensões.** Servidores MCP, Skills, tarefas agendadas e hooks.",
          "**Voz e acesso remoto.** Ditado Whisper local, leitura em voz alta, celulares pareados e área de trabalho remota entre computadores."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo o README, conversas, permissões, uso e notas diárias ficam no seu computador como registros e arquivos Markdown; com modelos na nuvem, o contexto da solicitação ativa vai para o provedor escolhido.** Chamadas de ferramentas, pastas de trabalho e acesso remoto pedem permissão antes.",
          "A [política de privacidade](https://www.kun-agent.com/privacy/en) (atualizada em 17 de outubro de 2026) cobre o site, o serviço de contas e o app de celular. O login usa Supabase e Cloudflare, o Google pede apenas identidade básica, e-mail e perfil, e o site usa o Cloudflare Web Analytics. O relay de controle remoto fica na Cloudflare e usa TLS, mas ainda sem criptografia de ponta a ponta."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações dos mantenedores, não resultados de auditoria."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Pessoas físicas e estudantes** que querem um único espaço de trabalho de desktop para código, documentos e conversas com agentes e podem usá-lo sem fins comerciais.",
          "**Quem já usa Ollama ou LM Studio** e quer um aplicativo de agentes sobre um modelo local.",
          "**Usuários de vários agentes de programação** que querem reuni-los em uma conversa com aprovações compartilhadas."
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
            App: "[OpenCode](/pt/power-local-llm/opencode-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Núcleo gratuito / MIT",
            "Diferença principal": "Agente de programação em terminal com muitos provedores, inclusive modelos locais"
          },
          {
            App: "[Goose](/pt/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Agente local para programação e automação, sob a Linux Foundation"
          },
          {
            App: "[Atomic Bot](/pt/power-local-llm/atomic-bot-review)",
            Plataformas: "Mac, Windows",
            "Preço / licença": "Grátis localmente (PolyForm Noncommercial) / planos hospedados pagos",
            "Diferença principal": "Colega de IA de desktop e nuvem baseado no OpenClaw"
          },
          {
            App: "[Hermes Desktop](/pt/power-local-llm/hermes-desktop-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "App de desktop da comunidade para o Hermes Agent com servidores locais ou provedores na nuvem"
          }
        ],
        note: "Os dados de outros apps mudam com frequência; confirme preço, licença e plataformas nas páginas deles."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Minha empresa pode usar o Kun?",
            a: "Só com permissão por escrito. O texto da licença oferece às empresas, mediante pedido por e-mail, uma autorização gratuita de uso interno; não cobre serviços hospedados nem revenda. Isto não é aconselhamento jurídico."
          },
          {
            q: "O Kun funciona com modelos locais?",
            a: "Sim. Segundo o README, você pode apontar o Kun para um servidor local como o Ollama, e o LM Studio está entre as predefinições."
          },
          {
            q: "O Kun é open source?",
            a: "O código é público, mas a licença PolyForm Noncommercial restringe o uso comercial; o mais correto é chamá-lo de código disponível."
          },
          {
            q: "Quem desenvolve o Kun?",
            a: "A política de privacidade cita “Kun project maintainers” e o aviso da licença cita “xingyu”; não há endereço nem país."
          },
          {
            q: "Qual é a versão mais recente do Kun?",
            a: "[v0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12), publicada em 28 de dezembro de 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O Kun vale um teste se você trabalha com vários agentes de código e quer gerenciar os modelos em um só lugar: o gateway local e o runtime compartilhado entre desktop e terminal são o diferencial. Leia a licença não comercial antes de qualquer uso no trabalho e comece com um projeto não sensível e um modelo local."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Kun](https://www.kun-agent.com), consultado em 1º de janeiro de 2027.",
          "[Kun no GitHub](https://github.com/KunAgent/Kun): README e lista de instaladores, consultados em 1º de janeiro de 2027.",
          "[Notas da versão 0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12).",
          "[Licença do Kun](https://github.com/KunAgent/Kun/blob/master/LICENSE): PolyForm Noncommercial 1.0.0.",
          "[Política de privacidade do Kun](https://www.kun-agent.com/privacy/en), atualizada em 17 de outubro de 2026.",
          "[Guia do gateway de modelos local](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review) — um agente de programação de código aberto para terminal com muitos provedores.",
          "[Análise do Goose](/pt/power-local-llm/goose-review) — um agente local para programação e automação.",
          "[Análise do Atomic Bot](/pt/power-local-llm/atomic-bot-review) — um colega de IA de desktop e nuvem com a mesma licença PolyForm Noncommercial no app de desktop.",
          "[Análise do Hermes Desktop](/pt/power-local-llm/hermes-desktop-review) — um app de desktop da comunidade para o Hermes Agent."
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
    title: "مراجعة Kun: بوابة نماذج محلية لوكلاء البرمجة",
    seoTitle: "مراجعة Kun: بوابة نماذج واحدة لوكلاء البرمجة",
    intro: "Kun مساحة عمل بالذكاء الاصطناعي لأنظمة macOS وWindows وLinux، تجمع بحسب مطوّريها البرمجة والعمل على المستندات ومحادثات الوكلاء في بيئة تشغيل محلية واحدة. تعتمد هذه المراجعة على ملف README والترخيص وملاحظات الإصدار وسياسة الخصوصية التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تشغّله.",
    metaDescription: "وفق توثيقه يمنح Kun عبر بوابته المحلية Codex وClaude Code وOpenCode وPi اسمًا موحدًا للنموذج. الإعداد ودعم Ollama والترخيص والخصوصية.",
    twitterDescription: "وفق توثيقه يمنح Kun عبر بوابته المحلية Codex وClaude Code وOpenCode وPi اسمًا موحدًا للنموذج. الإعداد ودعم Ollama والترخيص والخصوصية.",
    audience: "من يريد معرفة ما إذا كان Kun يستخدم نماذج محلية، وما يسمح به ترخيصه غير التجاري، وما يغادر الجهاز، وما لم تؤكده المصادر.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Kun",
    targetKeywords: [
      "مراجعة kun",
      "kun agent",
      "مساحة عمل kun بالذكاء الاصطناعي",
      "kun-agent.com",
      "ترخيص kun غير تجاري",
      "kun ollama lm studio",
      "وكيل kun لسطح المكتب"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**ما يميز Kun، وفق توثيقه، بوابة نماذج محلية مدمجة: توجّه Codex أو Claude Code أو OpenCode أو Pi إلى اسم نموذج واحد، ثم تبدّل الحساب أو النموذج داخل Kun.** وهو مساحة عمل للذكاء الاصطناعي على macOS وWindows وLinux تستطيع استخدام Ollama أو LM Studio أيضًا، وصدر الإصدار 0.4.12 في 28 ديسمبر 2026.",
    quickAnswerTop: {
      ar: {
        question: "هل يستحق Kun التجربة؟",
        answer: "نعم إذا كنت تتنقل بين وكلاء البرمجة: فوفق توثيقه تمنح بوابة Kun المحلية Codex وClaude Code وOpenCode وPi اسم نموذج تديره من مكان واحد. وترخيصه غير تجاري، لذا يحتاج الاستخدام في العمل إلى إذن كتابي.",
        bullets: [
          "برامج التثبيت لأنظمة macOS وWindows وLinux متاحة في GitHub Releases.",
          "يتصل بخوادم محلية مثل Ollama وLM Studio أو بمزوّدين سحابيين بمفاتيحك.",
          "وفق ملف README تُحفظ المحادثات والملاحظات في ملفات محلية.",
          "تذكر ملاحظات الإصدار 0.4.12 أن نسخة macOS موقّعة بمعرّف Developer ID وموثّقة من Apple."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Kun",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Kun؟",
        anchor: "what-is-kun"
      },
      {
        label: "تنزيل Kun",
        anchor: "get-it"
      },
      {
        label: "خطوات إعداد Kun",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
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
        label: "الميزات الرئيسية",
        anchor: "key-features"
      },
      {
        label: "تدفق البيانات والخصوصية",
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
            text: "Kun تطبيق لسطح المكتب ينفّذ أعمال البرمجة والمستندات والوكلاء في بيئة تشغيل محلية واحدة ويستطيع استخدام نماذج محلية أو سحابية."
          },
          {
            type: "plain-terms",
            text: "تثبّت تطبيقًا واحدًا، وتوصل نموذجًا مثل Ollama أو مفتاح API سحابيًا، وتعمل في مشاريع مع وكلاء يطلبون الإذن قبل التنفيذ بحسب المشروع."
          }
        ],
        items: [
          "آخر تحديث: نُشر الإصدار 0.4.12 في 28 ديسمبر 2026.",
          "الميزة البارزة: بوابة نماذج محلية بأسماء ثابتة تستخدمها عملاء البرمجة الأخرى.",
          "النماذج: خوادم محلية (Ollama وLM Studio) أو مزوّدون سحابيون واشتراكات تربطها بنفسك.",
          "الترخيص: PolyForm Noncommercial 1.0.0، وللاستخدام في العمل انظر «قبل تثبيت Kun».",
          "المطوّر: تذكر سياسة الخصوصية المشغّل باسم “Kun project maintainers” فقط."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يجرّب PromptQuorum Kun عمليًا. تستند هذه المراجعة إلى صفحات المطوّر ومستودعه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Kun",
        content: "**تحقّق من أمرين قبل استخدام Kun في العمل: ترخيصه غير تجاري، والنموذج السحابي يتلقى سياق طلباتك.**",
        items: [
          "الترخيص: [PolyForm Noncommercial 1.0.0](https://github.com/KunAgent/Kun/blob/master/LICENSE). يحتاج الاستخدام التجاري والخدمات المستضافة والدمج في منتجات تجارية إلى إذن كتابي منفصل، ويمكن للشركات طلب تصريح مجاني للاستخدام الداخلي بالبريد الإلكتروني.",
          "النماذج السحابية: وفق README لا يخرج إلى المزوّد المختار إلا سياق الطلب الجاري. وتذكر [سياسة الخصوصية](https://www.kun-agent.com/privacy/en) واجهة DeepSeek الرسمية مثالًا على مزوّد يعالج البيانات في الصين.",
          "الترجمة والصوت: وفق [ملاحظات الإصدار 0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12) ترسل ترجمة المحادثة النص إلى خدمة MyMemory العامة أو إلى النموذج المختار، ويرسل الإملاء في KunDive النص المفرَّغ وسياق النافذة المحددة إلى نموذجك. تجنّب النصوص الحساسة.",
          "حدود المنصات: KunDive متاح على macOS وWindows فقط ولا تعدّل الإصدارات القياسية النافذة، ونسخة Linux ARM64 تفتقر إلى أتمتة الفأرة ولوحة المفاتيح محليًا وفق ملاحظات الإصدار."
        ]
      },
      overview: {
        id: "what-is-kun",
        title: "ما هو Kun؟",
        content: [
          "**Kun تطبيق سطح مكتب متعدد المنصات تدعمه بيئة تشغيل محلية واحدة تتشارك فيها واجهات سطح المكتب وواجهة الطرفية TUI المحادثات والموافقات والذاكرة وإعداد النماذج.** بحسب README، يضم قسم Code مشاريع مع طرفية وworktrees في Git وفروقات الشيفرة، ويضم Work ملفات Markdown وOffice والأوراق العلمية وLaTeX، ويفتح Notebook ملفات Jupyter على Google Colab أو على خوادم محلية.",
          "ينشر المشروع على GitHub باسم [KunAgent/Kun](https://github.com/KunAgent/Kun) وعلى [kun-agent.com](https://www.kun-agent.com)، وتعرض صفحته الرئيسية نصًا صينيًا أولًا مع ملخص بالإنجليزية. ويتوفر README وملاحظات الإصدار بالإنجليزية أيضًا. يذكر إشعار الترخيص «xingyu» صاحبًا للحقوق، وتذكر سياسة الخصوصية «Kun project maintainers» مشغِّلًا."
        ]
      },
      getIt: {
        id: "get-it",
        title: "تنزيل Kun",
        content: [
          "**نزّل Kun من GitHub Releases، ويوجد برنامج تثبيت لكل نظام تشغيل ونوع معالج.**"
        ],
        note: "الإصدار 0.4.12 منشور في 28 ديسمبر 2026. تتراوح أحجام برامج التثبيت بين 257 و332 ميغابايت تقريبًا حسب ملفات الإصدار، وتُنزَّل النماذج منفصلة. لا تُذكر خطة مدفوعة.",
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "Mac, Apple Silicon",
            "طريقة الحصول": "[Kun-0.4.12-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-arm64.dmg)"
          },
          {
            "الخيار": "Mac, Intel",
            "طريقة الحصول": "[Kun-0.4.12-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-x64.dmg)"
          },
          {
            "الخيار": "Windows (x64)",
            "طريقة الحصول": "[Kun-0.4.12-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-win-x64.exe)"
          },
          {
            "الخيار": "Linux (x86-64)",
            "طريقة الحصول": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-x86_64.AppImage) أو [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-amd64.deb)"
          },
          {
            "الخيار": "Linux (ARM64)",
            "طريقة الحصول": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.AppImage) أو [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.deb)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[kun-agent.com](https://www.kun-agent.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "خطوات إعداد Kun",
        content: "**يذكر README ثلاث خطوات: التثبيت، ثم ربط نموذج أو وكيل، ثم بدء مهمة.**",
        numberedItems: [
          "**التثبيت.** نزّل الحزمة المناسبة لنظامك من [GitHub Releases](https://github.com/KunAgent/Kun/releases). في Debian أو Ubuntu يحلّ الأمر `sudo apt install ./Kun-*.deb` الاعتماديات.",
          "**ربط نموذج أو وكيل.** أدخل مفتاح API، أو سجّل الدخول إلى اشتراك قائم، أو وجّه Kun إلى خادم محلي مثل Ollama، أو اختر وكيل برمجة مثبتًا لديك.",
          "**بدء مهمة محددة.** افتح مجلدات المشاريع في Code، أو ضع المستندات والأبحاث في Work، أو افتح Notebook مع Colab وJupyter."
        ]
      },
      requirements: {
        id: "requirements",
        title: "متطلبات العتاد",
        content: [
          "**لا يوجد حد أدنى منشور للذاكرة أو القرص أو بطاقة الرسوميات، فالحاجة تعتمد أساسًا على النموذج المربوط.**"
        ],
        columns: [
          "البند",
          "المتطلب"
        ],
        rows: [
          {
            "البند": "نظام التشغيل",
            "المتطلب": "macOS (Apple Silicon وIntel) وWindows x64 وLinux x64 وARM64"
          },
          {
            "البند": "النماذج المحلية",
            "المتطلب": "خادم محلي مثل Ollama أو LM Studio"
          },
          {
            "البند": "النماذج السحابية",
            "المتطلب": "مفاتيح API أو اشتراكاتك"
          },
          {
            "البند": "من المصدر",
            "المتطلب": "Node.js 22.19 أو أحدث، والنسخ المثبتة لا تحتاج إلى Rust"
          },
          {
            "البند": "المساعد الصوتي",
            "المتطلب": "KunDive: على macOS وWindows"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**يعامل Kun الخوادم المحلية مصدرًا من مصادر النماذج إلى جانب مفاتيح API والاشتراكات.**",
        items: [
          "يذكر README كلًا من Ollama وLM Studio ضمن إعدادات المزوّدين الجاهزة.",
          "تُبقي [بوابة النماذج المحلية](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) بيانات اعتماد API داخل Kun وتمنح العملاء الآخرين أسماء نماذج ثابتة.",
          "قد ترسل المسارات البديلة المحادثة نفسها إلى مزوّد آخر، فاضبط الوجهات التي تريدها فقط وفق التوثيق.",
          "يمكن للإملاء استخدام Whisper محليًا، وللقراءة الصوتية استخدام أصوات محلية تُنزَّل عند أول استخدام."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**ثلاثة أمثلة من صفحات المشروع:**",
        items: [
          "**فحص متوازٍ.** فعّل تنسيق Graph من Settings → Labs ثم أرسل `/swarm Check frontend and backend test coverage separately, then summarize the gaps.`",
          "**اسم واحد في كل مكان.** أنشئ نموذجًا موجّهًا باسم `coding` مثلًا ووجّه إليه Codex أو Claude Code أو OpenCode أو Pi مرة واحدة.",
          "**الأبحاث.** ابحث في مكتبة الأوراق بالعنوان أو DOI أو رابط arXiv وقارنها في Work."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**هذه المزالق مأخوذة من README وملاحظات الإصدار.**",
        items: [
          "تثبيت حزمة .deb بالأمر `dpkg -i` لا يجلب الاعتماديات الناقصة، فاستخدم `sudo apt install ./Kun-*.deb`.",
          "قد يمنع Ubuntu 24.04 تشغيل AppImage وفق سياسة الأمان الافتراضية، وتحافظ حزمة .deb على صندوق حماية Chromium.",
          "لا تكتب في مجلد البيانات نفسه بإصدار أقدم من Kun، فهو لا يتعامل مع سجلات الذاكرة المحوّلة بشكل صحيح.",
          "الذاكرة التلقائية مفعّلة في ملفات سطح المكتب الجديدة، ويمكنك إيقافها من Settings → Memory."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        content: [
          "**وفق README يخدم محرك محلي واحد تطبيق سطح المكتب وواجهة الطرفية معًا.**"
        ],
        items: [
          "**Code وDesign.** طرفية وأشجار عمل Git ومقارنة الفروقات ولوحة Design لنماذج الواجهات.",
          "**Work والأبحاث.** ملفات Markdown وOffice ومكتبة أوراق PDF ومشاريع LaTeX.",
          "**الوكلاء.** وكلاء شخصيون وخارجيون مثل Claude Code وCodex وOpenCode في المحادثة نفسها، ولا يدمج Autopilot التغييرات محليًا إلا بعد الفحص والمراجعة ولا يدفعها أبدًا.",
          "**الإضافات.** خوادم MCP وSkills ومهام مجدولة وخطافات التشغيل.",
          "**الصوت والتحكم عن بعد.** إملاء Whisper محلي وقراءة صوتية وهواتف مقترنة وسطح مكتب بعيد بين الحواسيب."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وفق README تبقى المحادثات والأذونات والاستهلاك والملاحظات اليومية على جهازك كسجلات وملفات Markdown، ومع النماذج السحابية يخرج سياق الطلب الجاري إلى المزوّد المختار.** وتطلب استدعاءات الأدوات ومجلدات العمل ومنح سطح المكتب البعيد الإذن أولًا.",
          "تغطي [سياسة الخصوصية](https://www.kun-agent.com/privacy/en) (المحدَّثة في 17 أكتوبر 2026) الموقع وخدمة الحساب وتطبيق الهاتف. يستخدم تسجيل الدخول Supabase وCloudflare، ويطلب الدخول بـ Google الهوية الأساسية والبريد والملف الشخصي فقط، ويشغّل الموقع Cloudflare Web Analytics. ويستضيف Cloudflare مُرحّل التحكم عن بعد ويستخدم TLS دون تشفير من طرف إلى طرف حتى الآن."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال القائمين على المشروع، وليست نتائج تدقيق."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**الأفراد والطلاب** الذين يريدون مساحة عمل واحدة على سطح المكتب للشيفرة والمستندات ومحادثات الوكلاء ويمكنهم استخدامها استخدامًا غير تجاري.",
          "**مستخدمو Ollama أو LM Studio** الذين يريدون تطبيق وكلاء فوق نموذج محلي.",
          "**مستخدمو عدة وكلاء برمجة** الذين يريدون جمعهم في محادثة واحدة بموافقات مشتركة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "النواة مجانية / MIT",
            "الفرق الرئيسي": "وكيل برمجة يعمل في الطرفية مع مزوّدين كثر منهم النماذج المحلية"
          },
          {
            "التطبيق": "[Goose](/ar/power-local-llm/goose-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "وكيل محلي للبرمجة والأتمتة تحت مظلة Linux Foundation"
          },
          {
            "التطبيق": "[Atomic Bot](/ar/power-local-llm/atomic-bot-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "مجاني محليًا (PolyForm Noncommercial) / خطط مستضافة مدفوعة",
            "الفرق الرئيسي": "زميل ذكاء اصطناعي لسطح المكتب والسحابة مبني على OpenClaw"
          },
          {
            "التطبيق": "[Hermes Desktop](/ar/power-local-llm/hermes-desktop-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق مجتمعي لسطح المكتب لـ Hermes Agent مع خوادم محلية أو مزوّدين سحابيين"
          }
        ],
        note: "تتغير معلومات التطبيقات الأخرى كثيرًا، فتأكد من السعر والترخيص والمنصات من صفحاتها."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يمكن لشركتي استخدام Kun؟",
            a: "بإذن كتابي فقط. يعرض نص الترخيص على الشركات تصريحًا مجانيًا للاستخدام الداخلي عند طلبه بالبريد، ولا يشمل الخدمات المستضافة أو إعادة البيع. هذا ليس استشارة قانونية."
          },
          {
            q: "هل يعمل Kun مع النماذج المحلية؟",
            a: "نعم. وفق README يمكنك توجيهه إلى خادم محلي مثل Ollama، ويرد LM Studio ضمن الإعدادات الجاهزة."
          },
          {
            q: "هل Kun مفتوح المصدر؟",
            a: "الشيفرة علنية، لكن ترخيص PolyForm Noncommercial يقيّد الاستخدام التجاري، فالأدق وصفه بأنه متاح المصدر."
          },
          {
            q: "من يطوّر Kun؟",
            a: "تذكر سياسة الخصوصية “Kun project maintainers” ويذكر إشعار الترخيص “xingyu”، دون عنوان أو بلد."
          },
          {
            q: "ما أحدث إصدار من Kun؟",
            a: "[v0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12)، المنشور في 28 ديسمبر 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يستحق Kun التجربة إن كنت تعمل مع عدة وكلاء برمجة وتريد إدارة نماذجهم من مكان واحد: فالبوابة المحلية والمحرك المشترك بين سطح المكتب والطرفية هما عامل الجذب. اقرأ الترخيص غير التجاري قبل أي استخدام في العمل، وابدأ بمشروع غير حساس ونموذج محلي."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Kun](https://www.kun-agent.com)، اطُّلع عليه في 1 يناير 2027.",
          "[Kun على GitHub](https://github.com/KunAgent/Kun): ملف README وقائمة برامج التثبيت، اطُّلع عليهما في 1 يناير 2027.",
          "[ملاحظات الإصدار 0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12).",
          "[ترخيص Kun](https://github.com/KunAgent/Kun/blob/master/LICENSE): PolyForm Noncommercial 1.0.0.",
          "[سياسة خصوصية Kun](https://www.kun-agent.com/privacy/en)، المحدَّثة في 17 أكتوبر 2026.",
          "[دليل بوابة النماذج المحلية](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة مفتوح المصدر للطرفية مع مزوّدين كثر.",
          "[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل محلي للبرمجة والأتمتة.",
          "[مراجعة Atomic Bot](/ar/power-local-llm/atomic-bot-review) — زميل ذكاء اصطناعي لسطح المكتب والسحابة بترخيص PolyForm Noncommercial نفسه لتطبيق سطح المكتب.",
          "[مراجعة Hermes Desktop](/ar/power-local-llm/hermes-desktop-review) — تطبيق مجتمعي لسطح المكتب لـ Hermes Agent."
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
    title: "Kun 评测：给编程智能体用的本地模型网关",
    seoTitle: "Kun 评测：多个编程智能体共用一个本地模型网关",
    intro: "Kun 是适用于 macOS、Windows 和 Linux 的桌面 AI 工作台，据其开发方介绍，它把编程、文档处理和智能体对话放进同一个本地运行时。本文依据 2026 年 12 月 25 日阅读的 README、许可证、发布说明和隐私政策，PromptQuorum 未安装也未运行 Kun。",
    metaDescription: "据文档，Kun 通过本地网关让 Codex、Claude Code、OpenCode 和 Pi 共用一个模型别名。本文介绍安装步骤、Ollama 支持、非商业许可证与隐私数据流向。",
    twitterDescription: "据文档，Kun 通过本地网关让 Codex、Claude Code、OpenCode 和 Pi 共用一个模型别名。本文介绍安装步骤、Ollama 支持、非商业许可证与隐私数据流向。",
    audience: "想了解 Kun 能否使用本地模型、非商业许可证允许什么、哪些数据会离开本机，以及哪些说法来源未能证实的读者。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Kun 点评",
    targetKeywords: [
      "kun 点评",
      "kun agent",
      "kun ai 工作台",
      "kun-agent.com",
      "kun 非商业许可证",
      "kun ollama lm studio",
      "kun 桌面 ai 智能体"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**据文档，Kun 的亮点是内置的本地模型网关：把 Codex、Claude Code、OpenCode 或 Pi 指向一个模型别名，之后在 Kun 里切换账号或模型即可。** Kun 是面向 macOS、Windows 和 Linux 的桌面 AI 工作台，也可使用 Ollama 或 LM Studio；0.4.12 版于 2026 年 12 月 28 日发布。",
    quickAnswerTop: {
      zh: {
        question: "Kun 值得一试吗？",
        answer: "如果你经常在多个编程智能体之间切换，值得。据文档，Kun 的本地网关让 Codex、Claude Code、OpenCode 和 Pi 使用同一个可集中管理的模型别名。它采用非商业许可证，工作中使用需要书面许可。",
        bullets: [
          "macOS、Windows 和 Linux 安装包发布在 GitHub Releases。",
          "可连接 Ollama、LM Studio 等本地服务器，或用自己的密钥连接云端服务商。",
          "据 README，会话和笔记以本地文件保存。",
          "0.4.12 发布说明称 macOS 版本已用 Developer ID 签名并公证。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Kun 之前",
        anchor: "before-you-install"
      },
      {
        label: "Kun 是什么？",
        anchor: "what-is-kun"
      },
      {
        label: "下载 Kun",
        anchor: "get-it"
      },
      {
        label: "Kun 安装与设置步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见问题与错误",
        anchor: "common-mistakes"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "数据流向与隐私",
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
            text: "Kun 是一款桌面应用，在同一个本地运行时中完成代码、文档和智能体工作，并可使用本地或云端模型。"
          },
          {
            type: "plain-terms",
            text: "安装一个应用，连接 Ollama 之类的模型或云端 API 密钥，就能在项目中与智能体协作；据项目介绍，智能体在行动前会征求许可。"
          }
        ],
        items: [
          "最近更新：0.4.12 版于 2026 年 12 月 28 日发布。",
          "亮点：本地模型网关，为其他编程客户端提供稳定的模型别名。",
          "模型：本地服务器（Ollama、LM Studio），或自行连接的云端服务商与订阅。",
          "许可证：PolyForm Noncommercial 1.0.0；工作用途请见“安装 Kun 之前”。",
          "开发者：隐私政策仅将运营方写作“Kun project maintainers”。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Kun 进行实际上手测试。本文依据开发者的公开页面和代码仓库。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Kun 之前",
        content: "**工作中使用前请确认两点：许可证仅限非商业使用，云端模型会收到你请求的上下文。**",
        items: [
          "许可证：[PolyForm Noncommercial 1.0.0](https://github.com/KunAgent/Kun/blob/master/LICENSE)。商业使用、托管服务以及集成进商业产品需另行取得书面许可；企业可发邮件申请免费的内部使用授权。",
          "云端模型：据 README，只有当前请求的上下文会发送给所选服务商。[隐私政策](https://www.kun-agent.com/privacy/en)以官方 DeepSeek API 为例，说明该服务商在中国处理数据。",
          "翻译与语音：据 [0.4.12 发布说明](https://github.com/KunAgent/Kun/releases/tag/v0.4.12)，聊天翻译会把文本发给公共服务 MyMemory 或所选模型，KunDive 听写会把转写内容和所选窗口上下文发给你的模型。请避免发送敏感内容。",
          "平台限制：KunDive 仅支持 macOS 和 Windows，标准版本不会编辑窗口；据发布说明，Linux ARM64 版不含本地鼠标键盘自动化。"
        ]
      },
      overview: {
        id: "what-is-kun",
        title: "Kun 是什么？",
        content: [
          "**Kun 是跨平台桌面应用，背后是单一的本地运行时，在桌面界面和终端 TUI 之间共享对话线程、审批、记忆和模型配置。** 据 README，Code 包含带终端、Git 工作树和差异对比的项目；Work 处理 Markdown、Office 文件、论文和 LaTeX；Notebook 可在 Google Colab 或本地服务器上打开 Jupyter 文件。",
          "项目在 GitHub 上为 [KunAgent/Kun](https://github.com/KunAgent/Kun)，官网为 [kun-agent.com](https://www.kun-agent.com)，首页先显示中文，附有英文摘要。README 和发布说明也有英文版。许可证声明把“xingyu”列为版权持有人，隐私政策则把“Kun project maintainers”列为运营者。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "下载 Kun",
        content: [
          "**从 GitHub Releases 下载 Kun，按操作系统和处理器类型提供安装包。**"
        ],
        note: "0.4.12 版发布于 2026 年 12 月 28 日。按发布文件大小，安装包约 257 至 332 MB，模型需另行下载。未列出付费套餐。",
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "Mac, Apple Silicon",
            "获取方式": "[Kun-0.4.12-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-arm64.dmg)"
          },
          {
            "项目": "Mac, Intel",
            "获取方式": "[Kun-0.4.12-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-x64.dmg)"
          },
          {
            "项目": "Windows (x64)",
            "获取方式": "[Kun-0.4.12-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-win-x64.exe)"
          },
          {
            "项目": "Linux (x86-64)",
            "获取方式": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-x86_64.AppImage) 或 [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-amd64.deb)"
          },
          {
            "项目": "Linux (ARM64)",
            "获取方式": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.AppImage) 或 [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.deb)"
          },
          {
            "项目": "官网",
            "获取方式": "[kun-agent.com](https://www.kun-agent.com)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Kun 安装与设置步骤",
        content: "**README 给出三步：安装、连接模型或智能体、开始任务。**",
        numberedItems: [
          "**安装。** 从 [GitHub Releases](https://github.com/KunAgent/Kun/releases) 下载对应平台的安装包。在 Debian 或 Ubuntu 上用 `sudo apt install ./Kun-*.deb` 可自动解决依赖。",
          "**连接模型或智能体。** 输入 API 密钥、登录已有订阅、指向 Ollama 等本地服务器，或选择电脑上已安装的编程智能体。",
          "**开始具体任务。** 在 Code 中打开项目文件夹，在 Work 中放入文档或论文，或打开 Notebook 使用 Colab 和 Jupyter。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "硬件要求",
        content: [
          "**官方未公布内存、磁盘或显卡的最低要求，实际需求主要取决于所连接的模型。**"
        ],
        columns: [
          "项目",
          "要求"
        ],
        rows: [
          {
            "项目": "操作系统",
            "要求": "macOS（Apple Silicon 和 Intel）、Windows x64、Linux x64 和 ARM64"
          },
          {
            "项目": "本地模型",
            "要求": "Ollama 或 LM Studio 等本地服务器"
          },
          {
            "项目": "云端模型",
            "要求": "自己的 API 密钥或订阅"
          },
          {
            "项目": "从源码运行",
            "要求": "Node.js 22.19 或更新版本；安装版无需 Rust"
          },
          {
            "项目": "语音助手",
            "要求": "KunDive：macOS 和 Windows"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**在 Kun 中，本地服务器与 API 密钥、订阅一样，都是模型来源。**",
        items: [
          "README 在服务商预设中列出了 Ollama 和 LM Studio。",
          "[本地模型网关](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)把 API 凭据保留在 Kun 内，并为其他客户端提供稳定的模型别名。",
          "备用路由可能把同一段对话发给另一家服务商，请按文档只配置你需要的目标。",
          "听写可使用本地 Whisper，朗读可使用首次使用时下载的本地语音。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**项目公开资料中的三个示例：**",
        items: [
          "**并行检查。** 在 Settings → Labs 中启用 Graph 编排，然后发送 `/swarm Check frontend and backend test coverage separately, then summarize the gaps.`",
          "**一个别名通用。** 创建例如 `coding` 的路由模型，让 Codex、Claude Code、OpenCode 或 Pi 一次性指向它。",
          "**论文。** 按标题、DOI 或 arXiv 链接搜索论文库，并在 Work 中对比。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见问题与错误",
        content: "**以下问题来自 README 和发布说明。**",
        items: [
          "用 `dpkg -i` 安装 .deb 不会补装缺失依赖，请用 `sudo apt install ./Kun-*.deb`。",
          "Ubuntu 24.04 默认安全策略可能阻止 AppImage 启动；用 .deb 可保持 Chromium 沙箱启用。",
          "不要用旧版 Kun 写入同一数据目录，旧版无法正确使用转换后的记忆记录。",
          "新的桌面配置默认开启自动记忆，不需要时可在 Settings → Memory 中关闭。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**据 README，同一个本地运行时同时支撑桌面应用和终端界面。**"
        ],
        items: [
          "**Code 与 Design。** 终端、Git 工作树、差异对比，以及用于界面原型的 Design 画布。",
          "**Work 与论文。** Markdown 和 Office 文件、PDF 论文库、LaTeX 项目。",
          "**智能体。** 个人智能体与 Claude Code、Codex、OpenCode 等可在同一聊天中使用；Autopilot 仅在检查和评审通过后在本地合并，从不推送。",
          "**扩展。** MCP 服务器、Skills、定时任务和运行时钩子。",
          "**语音与远程。** 本地 Whisper 听写、朗读、配对手机以及电脑间远程桌面。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据 README，会话、审批、用量和每日笔记以本地日志和 Markdown 文件保存在你的电脑上；使用云端模型时，当前请求的上下文会发给所选服务商。** 工具调用、工作区目录和远程桌面授权需先征得同意。",
          "[隐私政策](https://www.kun-agent.com/privacy/en)（2026 年 10 月 17 日更新）涵盖官网、账号服务和手机应用。登录使用 Supabase 和 Cloudflare，Google 登录仅请求基本身份、邮箱和资料，官网启用了 Cloudflare Web Analytics。远程控制中继由 Cloudflare 托管，使用 TLS，但尚无端到端加密。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为维护者的说明，并非审计结果。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**个人用户和学生**：想用一个桌面工作台处理代码、文档和智能体对话，并且可以非商业使用。",
          "**已在用 Ollama 或 LM Studio 的人**：想在本地模型之上使用智能体应用。",
          "**同时使用多个编程智能体的人**：希望把它们放进同一个对话并共用审批。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "核心免费 / MIT",
            "主要区别": "终端优先的编程智能体，支持多家服务商，包括本地模型"
          },
          {
            "应用": "[Goose](/zh/power-local-llm/goose-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "隶属 Linux 基金会、面向编程与自动化的本地优先智能体"
          },
          {
            "应用": "[Atomic Bot](/zh/power-local-llm/atomic-bot-review)",
            "平台": "Mac、Windows",
            "价格 / 许可": "本地免费（PolyForm Noncommercial）/ 托管方案付费",
            "主要区别": "基于 OpenClaw 的桌面与云端 AI 同事"
          },
          {
            "应用": "[Hermes Desktop](/zh/power-local-llm/hermes-desktop-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "Hermes Agent 的社区桌面应用，可用本地服务器或云端服务商"
          }
        ],
        note: "其他应用的信息变化较快，请以各自官方页面的价格、许可证和平台说明为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "公司可以使用 Kun 吗？",
            a: "需要书面许可。许可证文本称企业可通过邮件申请免费的内部使用授权，不包括托管服务和转售。本文不构成法律意见。"
          },
          {
            q: "Kun 支持本地模型吗？",
            a: "支持。据 README，可让 Kun 指向 Ollama 等本地服务器，LM Studio 也在预设中。"
          },
          {
            q: "Kun 是开源软件吗？",
            a: "代码公开，但 PolyForm Noncommercial 许可证限制商业使用，称为“源码可见”更准确。"
          },
          {
            q: "Kun 由谁开发？",
            a: "隐私政策写作“Kun project maintainers”，许可证声明写作“xingyu”，未给出地址或国家。"
          },
          {
            q: "Kun 最新版本是什么？",
            a: "2026 年 12 月 28 日发布的 [v0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12)。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你同时使用多个编程智能体，又想在一处管理模型，Kun 值得一试：本地网关以及桌面与终端共享的运行时是它的卖点。工作中使用前请阅读非商业许可证，并先用不敏感的项目和本地模型上手。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Kun 官网](https://www.kun-agent.com)，2027 年 1 月 1 日查阅。",
          "[Kun 的 GitHub 仓库](https://github.com/KunAgent/Kun)：README 和安装包列表，2027 年 1 月 1 日查阅。",
          "[0.4.12 发布说明](https://github.com/KunAgent/Kun/releases/tag/v0.4.12)。",
          "[Kun 许可证](https://github.com/KunAgent/Kun/blob/master/LICENSE)：PolyForm Noncommercial 1.0.0。",
          "[Kun 隐私政策](https://www.kun-agent.com/privacy/en)，2026 年 10 月 17 日更新。",
          "[本地模型网关指南](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenCode 点评](/zh/power-local-llm/opencode-review) — 支持多家服务商的开源终端编程智能体。",
          "[Goose 点评](/zh/power-local-llm/goose-review) — 面向编程与自动化的本地优先智能体。",
          "[Atomic Bot 点评](/zh/power-local-llm/atomic-bot-review) — 桌面端同样采用 PolyForm Noncommercial 许可的桌面与云端 AI 同事。",
          "[Hermes Desktop 点评](/zh/power-local-llm/hermes-desktop-review) — Hermes Agent 的社区桌面应用。"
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
    title: "Kun 리뷰: 코딩 에이전트를 위한 로컬 모델 게이트웨이",
    seoTitle: "Kun 리뷰: 코딩 에이전트용 단일 모델 게이트웨이",
    intro: "Kun은 macOS, Windows, Linux용 AI 워크벤치로, 개발 측 설명에 따르면 코딩, 문서 작업, 에이전트 대화를 하나의 로컬 런타임에 모읍니다. 이 리뷰는 2026년 12월 25일에 읽은 README, 라이선스, 릴리스 노트, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 Kun을 설치하거나 실행하지 않았습니다.",
    metaDescription: "문서에 따르면 Kun은 로컬 게이트웨이로 Codex, Claude Code, OpenCode, Pi에 하나의 모델 별칭을 제공합니다. 설치, Ollama 지원, 라이선스, 개인정보 흐름.",
    twitterDescription: "문서에 따르면 Kun은 로컬 게이트웨이로 Codex, Claude Code, OpenCode, Pi에 하나의 모델 별칭을 제공합니다. 설치, Ollama 지원, 라이선스, 개인정보 흐름.",
    audience: "Kun이 로컬 모델을 쓸 수 있는지, 비상업 라이선스가 무엇을 허용하는지, 무엇이 기기 밖으로 나가는지, 출처로 확인하지 못한 주장이 무엇인지 알고 싶은 사람.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Kun 리뷰",
    targetKeywords: [
      "kun 리뷰",
      "kun agent",
      "kun ai 워크벤치",
      "kun-agent.com",
      "kun 비상업 라이선스",
      "kun ollama lm studio",
      "kun 데스크톱 ai 에이전트"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**문서에 따르면 Kun의 강점은 내장 로컬 모델 게이트웨이입니다. Codex, Claude Code, OpenCode, Pi를 하나의 모델 별칭에 연결해 두면 계정이나 모델 변경은 Kun에서 하면 됩니다.** Kun은 macOS, Windows, Linux용 AI 워크벤치로 Ollama나 LM Studio도 사용할 수 있으며, 0.4.12 버전은 2026년 12월 28일에 공개되었습니다.",
    quickAnswerTop: {
      ko: {
        question: "Kun은 써볼 만합니까?",
        answer: "여러 코딩 에이전트를 오가며 사용한다면 써볼 만합니다. 문서에 따르면 Kun의 로컬 게이트웨이는 Codex, Claude Code, OpenCode, Pi에 한곳에서 관리하는 모델 별칭을 제공합니다. 라이선스가 비상업용이므로 업무 사용에는 서면 허가가 필요합니다.",
        bullets: [
          "macOS, Windows, Linux 설치 파일은 GitHub Releases에 있습니다.",
          "Ollama, LM Studio 같은 로컬 서버나 본인 키로 클라우드 제공업체에 연결합니다.",
          "README에 따르면 대화 스레드와 메모는 로컬 파일로 보관됩니다.",
          "0.4.12 릴리스 노트에 따르면 macOS 빌드는 Developer ID 서명과 공증을 거쳤습니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Kun 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Kun이란?",
        anchor: "what-is-kun"
      },
      {
        label: "Kun 다운로드",
        anchor: "get-it"
      },
      {
        label: "Kun 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 개인정보 보호",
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
            text: "Kun은 코드, 문서, 에이전트 작업을 하나의 로컬 런타임에서 실행하고 로컬 또는 클라우드 모델을 쓸 수 있는 데스크톱 앱입니다."
          },
          {
            type: "plain-terms",
            text: "앱 하나를 설치하고 Ollama 같은 모델이나 클라우드 API 키를 연결하면, 프로젝트 설명에 따라 행동 전에 허락을 구하는 에이전트와 프로젝트를 작업할 수 있습니다."
          }
        ],
        items: [
          "최종 업데이트: 0.4.12 버전이 2026년 12월 28일에 공개되었습니다.",
          "특징: 다른 코딩 클라이언트를 위한 안정적인 모델 별칭을 제공하는 로컬 게이트웨이.",
          "모델: 로컬 서버(Ollama, LM Studio) 또는 직접 연결하는 클라우드 제공업체와 구독.",
          "라이선스: PolyForm Noncommercial 1.0.0이며, 업무 사용은 ‘Kun 설치 전에’를 참고하십시오.",
          "개발사: 개인정보처리방침은 운영자를 “Kun project maintainers”로만 표기합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Kun 앱을 직접 사용해 검증하지 않았습니다. 이 리뷰는 개발사의 공개 페이지와 저장소를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Kun 설치 전에",
        content: "**업무에 쓰기 전에 두 가지를 확인하십시오. 라이선스는 비상업용이며, 클라우드 모델에는 요청의 맥락이 전송됩니다.**",
        items: [
          "라이선스: [PolyForm Noncommercial 1.0.0](https://github.com/KunAgent/Kun/blob/master/LICENSE). 상업적 이용, 호스팅 서비스, 상용 제품 통합에는 별도의 서면 허가가 필요하며, 기업은 이메일로 사내 사용 무료 허가를 요청할 수 있습니다.",
          "클라우드 모델: README에 따르면 진행 중인 요청의 맥락만 선택한 제공업체로 전송됩니다. [개인정보처리방침](https://www.kun-agent.com/privacy/en)은 중국에서 데이터를 처리하는 제공업체의 예로 공식 DeepSeek API를 듭니다.",
          "번역과 음성: [0.4.12 릴리스 노트](https://github.com/KunAgent/Kun/releases/tag/v0.4.12)에 따르면 채팅 번역은 텍스트를 공개 서비스 MyMemory나 선택한 모델로 보내고, KunDive 받아쓰기는 전사 내용과 선택한 창의 맥락을 모델로 보냅니다. 민감한 내용은 피하십시오.",
          "플랫폼 제한: KunDive는 macOS와 Windows에서만 제공되며 표준 빌드는 창을 편집하지 않습니다. 릴리스 노트에 따르면 Linux ARM64에는 로컬 마우스·키보드 자동화가 없습니다."
        ]
      },
      overview: {
        id: "what-is-kun",
        title: "Kun이란?",
        content: [
          "**Kun은 데스크톱 화면과 터미널 TUI가 스레드, 승인, 메모리, 모델 설정을 공유하는 단일 로컬 런타임 기반의 크로스 플랫폼 데스크톱 앱입니다.** README에 따르면 Code는 터미널, Git 워크트리, diff가 있는 프로젝트를, Work는 Markdown, Office 파일, 논문, LaTeX를 다루고, Notebook은 Google Colab이나 로컬 서버에서 Jupyter 파일을 엽니다.",
          "프로젝트는 GitHub의 [KunAgent/Kun](https://github.com/KunAgent/Kun)과 [kun-agent.com](https://www.kun-agent.com)에 공개되어 있으며, 홈페이지는 중국어가 먼저 나오고 영어 요약이 붙어 있습니다. README와 릴리스 노트에는 영어판도 있습니다. 라이선스 고지는 저작권자를 “xingyu”로, 개인정보 처리방침은 운영자를 “Kun project maintainers”로 적고 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kun 다운로드",
        content: [
          "**Kun은 GitHub Releases에서 받으며, 운영체제와 프로세서 종류별 설치 파일이 있습니다.**"
        ],
        note: "0.4.12 버전은 2026년 12월 28일 공개되었습니다. 릴리스 파일 크기 기준 설치 파일은 약 257~332 MB이며 모델은 따로 내려받습니다. 유료 요금제는 표시되어 있지 않습니다.",
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "Mac, Apple Silicon",
            "받는 방법": "[Kun-0.4.12-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-arm64.dmg)"
          },
          {
            "항목": "Mac, Intel",
            "받는 방법": "[Kun-0.4.12-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-mac-x64.dmg)"
          },
          {
            "항목": "Windows (x64)",
            "받는 방법": "[Kun-0.4.12-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-win-x64.exe)"
          },
          {
            "항목": "Linux (x86-64)",
            "받는 방법": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-x86_64.AppImage) 또는 [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-amd64.deb)"
          },
          {
            "항목": "Linux (ARM64)",
            "받는 방법": "[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.AppImage) 또는 [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.12/Kun-0.4.12-linux-arm64.deb)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[kun-agent.com](https://www.kun-agent.com)"
          },
          {
            "항목": "개인정보처리방침",
            "받는 방법": "[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Kun 설정 방법",
        content: "**README의 단계는 세 가지입니다. 설치, 모델 또는 에이전트 연결, 작업 시작입니다.**",
        numberedItems: [
          "**설치.** [GitHub Releases](https://github.com/KunAgent/Kun/releases)에서 사용 중인 플랫폼의 패키지를 받습니다. Debian이나 Ubuntu에서는 `sudo apt install ./Kun-*.deb`로 의존성까지 설치됩니다.",
          "**모델 또는 에이전트 연결.** API 키 입력, 기존 구독 로그인, Ollama 같은 로컬 서버 지정, 이미 설치된 코딩 에이전트 선택 중에서 고릅니다.",
          "**구체적인 작업 시작.** Code에서 프로젝트 폴더를 열거나, Work에 문서와 논문을 넣거나, Notebook으로 Colab과 Jupyter를 사용합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**RAM, 디스크, GPU 최소 사양은 공개되어 있지 않으며, 필요한 사양은 주로 연결하는 모델에 달려 있습니다.**"
        ],
        columns: [
          "항목",
          "요구 사항"
        ],
        rows: [
          {
            "항목": "운영체제",
            "요구 사항": "macOS(Apple Silicon, Intel), Windows x64, Linux x64 및 ARM64"
          },
          {
            "항목": "로컬 모델",
            "요구 사항": "Ollama 또는 LM Studio 같은 로컬 서버"
          },
          {
            "항목": "클라우드 모델",
            "요구 사항": "본인의 API 키 또는 구독"
          },
          {
            "항목": "소스 빌드",
            "요구 사항": "Node.js 22.19 이상, 설치형 앱은 Rust 불필요"
          },
          {
            "항목": "음성 비서",
            "요구 사항": "KunDive: macOS와 Windows"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**Kun에서 로컬 서버는 API 키, 구독과 함께 모델 공급원 중 하나입니다.**",
        items: [
          "README는 제공업체 프리셋에 Ollama와 LM Studio를 포함합니다.",
          "[로컬 모델 게이트웨이](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)는 API 자격 증명을 Kun 안에 두고 다른 클라이언트에 안정적인 모델 별칭을 제공합니다.",
          "대체 경로는 같은 대화를 다른 제공업체로 보낼 수 있으므로, 문서대로 원하는 대상만 설정하십시오.",
          "받아쓰기는 로컬 Whisper를, 읽어 주기는 처음 사용할 때 내려받는 로컬 음성을 사용할 수 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: "**프로젝트 자료에 있는 예시 세 가지입니다.**",
        items: [
          "**병렬 점검.** Settings → Labs에서 Graph 오케스트레이션을 켜고 `/swarm Check frontend and backend test coverage separately, then summarize the gaps.`를 보냅니다.",
          "**별칭 하나로 통일.** `coding` 같은 라우팅 모델을 만들고 Codex, Claude Code, OpenCode, Pi를 한 번만 연결합니다.",
          "**논문.** 제목, DOI, arXiv 링크로 논문 라이브러리를 검색하고 Work에서 비교합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**다음 주의점은 README와 릴리스 노트에 근거합니다.**",
        items: [
          "`dpkg -i`로 .deb를 설치하면 누락된 의존성을 받지 않습니다. `sudo apt install ./Kun-*.deb`를 사용하십시오.",
          "Ubuntu 24.04는 기본 보안 정책으로 AppImage 실행을 막을 수 있습니다. .deb를 쓰면 Chromium 샌드박스가 유지됩니다.",
          "이전 버전의 Kun으로 같은 데이터 디렉터리에 쓰지 마십시오. 변환된 메모리 기록을 올바르게 사용하지 못합니다.",
          "새 데스크톱 프로필은 자동 메모리가 켜져 있습니다. 원하지 않으면 Settings → Memory에서 끄십시오."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**README에 따르면 하나의 로컬 런타임이 데스크톱 앱과 터미널 화면을 함께 지원합니다.**"
        ],
        items: [
          "**Code와 Design.** 터미널, Git 워크트리, 변경 비교, UI 프로토타입용 Design 캔버스.",
          "**Work와 논문.** Markdown과 Office 파일, PDF 논문 라이브러리, LaTeX 프로젝트.",
          "**에이전트.** 개인 에이전트와 Claude Code, Codex, OpenCode 같은 외부 에이전트를 같은 채팅에서 사용합니다. Autopilot은 검사와 리뷰를 통과한 뒤에만 로컬에 병합하며 푸시하지 않습니다.",
          "**확장.** MCP 서버, Skills, 예약 작업, 런타임 훅.",
          "**음성과 원격.** 로컬 Whisper 받아쓰기, 읽어 주기, 페어링한 휴대폰, 컴퓨터 간 원격 데스크톱."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**README에 따르면 스레드, 승인, 사용량, 일일 메모는 로그와 Markdown 파일로 사용자 컴퓨터에 남으며, 클라우드 모델을 쓰면 진행 중인 요청의 맥락이 선택한 제공업체로 전송됩니다.** 도구 호출, 작업 폴더, 원격 데스크톱 권한은 먼저 허가를 요청합니다.",
          "[개인정보처리방침](https://www.kun-agent.com/privacy/en)(2026년 10월 17일 업데이트)은 웹사이트, 계정 서비스, 휴대폰 앱을 다룹니다. 로그인에는 Supabase와 Cloudflare를 사용하고, Google 로그인은 기본 신원 정보, 이메일, 프로필만 요청하며, 사이트는 Cloudflare Web Analytics를 사용합니다. 원격 제어 중계 서버는 Cloudflare에 있으며 TLS를 사용하지만 아직 종단 간 암호화는 없습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 프로젝트 관리자의 설명이며 감사 결과가 아닙니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**개인과 학생** 중 코드, 문서, 에이전트 대화를 하나의 데스크톱 워크벤치로 처리하고 싶으며 비상업적으로 쓸 수 있는 사람.",
          "**Ollama나 LM Studio를 이미 쓰는 사람** 중 로컬 모델 위에서 에이전트 앱을 쓰고 싶은 사람.",
          "**여러 코딩 에이전트를 쓰는 사람** 중 공통 승인으로 한 대화에 모으고 싶은 사람."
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
            "앱": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "핵심 무료 / MIT",
            "핵심 차이": "로컬 모델을 포함해 여러 제공업체를 지원하는 터미널 중심 코딩 에이전트"
          },
          {
            "앱": "[Goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "Linux Foundation 산하의 코딩·자동화용 로컬 우선 에이전트"
          },
          {
            "앱": "[Atomic Bot](/ko/power-local-llm/atomic-bot-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "로컬 무료(PolyForm Noncommercial) / 호스팅 요금제 유료",
            "핵심 차이": "OpenClaw 기반의 데스크톱·클라우드 AI 동료"
          },
          {
            "앱": "[Hermes Desktop](/ko/power-local-llm/hermes-desktop-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "로컬 서버 또는 클라우드 제공업체를 쓰는 Hermes Agent용 커뮤니티 데스크톱 앱"
          }
        ],
        note: "다른 앱의 정보는 자주 바뀌므로 가격, 라이선스, 지원 플랫폼은 각 공식 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "회사에서 Kun을 사용할 수 있습니까?",
            a: "서면 허가가 있어야 합니다. 라이선스 본문은 기업이 이메일로 요청하면 사내 사용 허가를 무료로 제공한다고 밝히며, 호스팅 서비스와 재판매는 포함되지 않습니다. 법률 자문이 아닙니다."
          },
          {
            q: "Kun은 로컬 모델을 지원합니까?",
            a: "지원합니다. README에 따르면 Ollama 같은 로컬 서버를 지정할 수 있고 LM Studio도 프리셋에 있습니다."
          },
          {
            q: "Kun은 오픈소스입니까?",
            a: "코드는 공개되어 있지만 PolyForm Noncommercial 라이선스가 상업적 이용을 제한하므로 ‘소스 공개’ 소프트웨어라고 하는 편이 정확합니다."
          },
          {
            q: "Kun은 누가 개발합니까?",
            a: "개인정보처리방침은 “Kun project maintainers”, 라이선스 고지는 “xingyu”를 표기하며 주소나 국가는 없습니다."
          },
          {
            q: "Kun의 최신 버전은 무엇입니까?",
            a: "2026년 12월 28일 공개된 [v0.4.12](https://github.com/KunAgent/Kun/releases/tag/v0.4.12)입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "여러 코딩 에이전트를 사용하고 모델을 한곳에서 관리하고 싶다면 Kun은 써볼 만합니다. 로컬 게이트웨이와 데스크톱·터미널 공용 런타임이 강점입니다. 업무에 쓰기 전에 비상업용 라이선스를 읽고, 민감하지 않은 프로젝트와 로컬 모델로 시작하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Kun 웹사이트](https://www.kun-agent.com), 2027년 1월 1일 확인.",
          "[Kun GitHub](https://github.com/KunAgent/Kun): README와 설치 파일 목록, 2027년 1월 1일 확인.",
          "[0.4.12 릴리스 노트](https://github.com/KunAgent/Kun/releases/tag/v0.4.12).",
          "[Kun 라이선스](https://github.com/KunAgent/Kun/blob/master/LICENSE): PolyForm Noncommercial 1.0.0.",
          "[Kun 개인정보처리방침](https://www.kun-agent.com/privacy/en), 2026년 10월 17일 업데이트.",
          "[로컬 모델 게이트웨이 안내](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 여러 제공업체를 지원하는 오픈 소스 터미널 코딩 에이전트.",
          "[Goose 리뷰](/ko/power-local-llm/goose-review) — 코딩과 자동화를 위한 로컬 우선 에이전트.",
          "[Atomic Bot 리뷰](/ko/power-local-llm/atomic-bot-review) — 데스크톱 앱에 같은 PolyForm Noncommercial 라이선스를 쓰는 데스크톱·클라우드 AI 동료.",
          "[Hermes Desktop 리뷰](/ko/power-local-llm/hermes-desktop-review) — Hermes Agent용 커뮤니티 데스크톱 앱."
        ]
      }
    }
  }
}
