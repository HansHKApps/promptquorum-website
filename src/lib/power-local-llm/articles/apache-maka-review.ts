// Apache Maka Review: sandboxed AI agents on local models
// Slug: apache-maka-review
// Companion to: openwork-review, goose-review, agent-zero-review, ollama-review
// Sources (all read 2026-12-25): maka.apache.org/en and /en/downloads/, github.com/apache/maka (README, SECURITY.md, DISCLAIMER,
// platform/sandbox, source at tag v0.3.0-incubating, issues #5277 #7111 #8316), release v0.3.0-incubating. Updated 2027-01-01
// to v0.4.0-incubating (release, README, SECURITY.md, sandbox source, provider catalog, signature check). Installer files were
// inspected (SHA-256, codesign, spctl, stapler, PE certificate table) and never launched: no hands-on testing.
// Free software, no prices quoted, so no currency localisation. No founder badge.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://maka.apache.org/en/",
    nugget: {
      angle: "sandboxed AI agents on local models",
      fact: "Apache Maka isolates agent commands with OS sandboxes (Seatbelt, bubblewrap, Microsoft MXC) and has provider presets for Ollama and LM Studio.",
      sourceUrl: "https://github.com/apache/maka#readme",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/apache-maka-review-hero-en.webp",
    title: "Apache Maka Review: Sandboxed AI Agents on Local Models",
    seoTitle: "Apache Maka Review: Sandboxed AI Agents on Local Models",
    intro: "Apache Maka is an open-source agent workspace in the Apache Incubator that runs on your own computer and can use local or cloud models. Desktop builds of version 0.4.0 were published on GitHub on 31 December 2026, while the [downloads page](https://maka.apache.org/en/downloads/) still listed 0.3.0 as the official Apache release on 1 January 2027. This review is based on the project website, repository and release files.",
    metaDescription: "Apache Maka review: AI agents with an OS sandbox that can run on Ollama or LM Studio. Setup, requirements, common mistakes and signing status of 0.4.0.",
    twitterDescription: "Apache Maka review: AI agents with an OS sandbox that can run on Ollama or LM Studio. Setup, requirements, common mistakes and signing status of 0.4.0.",
    audience: "Developers and technical users who want to know what Apache Maka 0.4.0 installs, how it works with local models and what to check before letting an agent work on their files.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Apache Maka review",
    targetKeywords: [
      "apache maka review",
      "apache maka download",
      "apache maka ollama",
      "maka agent workspace",
      "apache maka incubating",
      "maka baka agent"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka gives AI agents an operating-system sandbox on your own computer, and they can run on local models through Ollama or LM Studio.** It is free under Apache-2.0 for Mac, Windows and Linux; the 0.4.0 Mac and Windows downloads carry no developer signature.",
    quickAnswerTop: {
      en: {
        question: "Can Apache Maka run with a local model?",
        answer: "Yes. Apache Maka 0.4.0 has provider presets for Ollama, LM Studio and LocalAI on your own machine, next to cloud providers such as Anthropic, OpenAI and Google.",
        bullets: [
          "Desktop builds: macOS on Apple Silicon, Windows x64, Linux x64 and arm64.",
          "Free under the Apache License 2.0.",
          "An Apache Incubator project, so not yet fully endorsed by the Apache Software Foundation.",
          "Latest desktop build 0.4.0, published on GitHub on 31 December 2026."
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
        label: "Before You Install Apache Maka",
        anchor: "before-you-install"
      },
      {
        label: "What Is Apache Maka?",
        anchor: "what-is-maka"
      },
      {
        label: "Get Apache Maka",
        anchor: "get-it"
      },
      {
        label: "Set Up Apache Maka",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Use Apache Maka With a Local Model",
        anchor: "local-models"
      },
      {
        label: "Features",
        anchor: "features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Permissions and Data",
        anchor: "permissions"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Who Should Choose Something Else",
        anchor: "who-should-not-use"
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
            text: "Apache Maka is a desktop and terminal workspace in which AI agents work on your files under permission rules, with a model you choose."
          },
          {
            type: "plain-terms",
            text: "You install it, connect a local model server or a cloud account, point an agent at a folder and approve what it may do."
          }
        ],
        items: [
          "Its strength: a background program keeps model runs, permissions and sandboxing together, so closing the window does not end a task.",
          "Maintenance: desktop builds 0.4.0 are dated 31 December 2026 and the newest commits on the main branch 1 January 2027.",
          "The 0.4.0 source includes the Baka assistant and channel plugins for Telegram, Slack, Discord, WeChat, Feishu and DingTalk.",
          "The official Apache release is a signed source archive; the desktop installers are convenience builds."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum checked the signatures of the 0.4.0 installers without launching them. Based on the [0.4.0 source](https://github.com/apache/maka/tree/v0.4.0-incubating) and release files, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Apache Maka",
        content: "**Check the signature status and the sandbox level before you give an agent real files.**",
        items: [
          "Signature: we checked the [0.4.0 files](https://github.com/apache/maka/releases/tag/v0.4.0-incubating) on 1 January 2027 (macOS codesign, spctl and stapler; the PE header of the Windows file). The Mac app carries only an ad-hoc signature with no notarization ticket and macOS Gatekeeper rejects it; the Windows setup.exe has no Authenticode signature. The download checksums matched the published list.",
          "Official release: on 1 January 2027 the [downloads page](https://maka.apache.org/en/downloads/) listed the 0.3.0 source archive as the official Apache release.",
          "Known limit: an open [user report](https://github.com/apache/maka/issues/7111) describes a conversation that fails on every turn after a context overflow if the summary request also fails.",
          "Alternatives: [OpenWork](/power-local-llm/openwork-review), [Goose](/power-local-llm/goose-review) or [Agent Zero](/power-local-llm/agent-zero-review)."
        ],
        note: "An open [project proposal](https://github.com/apache/maka/issues/8316) would sign and notarize the macOS nightly builds; it does not change the 0.4.0 files."
      },
      overview: {
        id: "what-is-maka",
        title: "What Is Apache Maka?",
        content: [
          "**Maka is an agent workspace with a background program, written in Rust, that runs models, enforces permissions and keeps a record of each run in a local SQLite database.** The desktop window and the terminal interface connect to that background program, so closing the window does not end a running task.",
          "The project is developed at [apache/maka](https://github.com/apache/maka) and is incubating at the Apache Software Foundation, which means the foundation has not yet fully endorsed it. The desktop apps use native interfaces (AppKit on macOS, Direct2D on Windows, GTK4 on Linux) instead of Electron."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Apache Maka",
        content: [
          "**The desktop installers are on the [downloads page](https://maka.apache.org/en/downloads/) and on GitHub Releases; no store version was found.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            "How to get it": "[Maka-0.4.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-macos-arm64.dmg), about 168 MB"
          },
          {
            Option: "Windows (x64)",
            "How to get it": "[Maka-0.4.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-windows-x64-setup.exe), installs per user without admin rights"
          },
          {
            Option: "Linux (x64, arm64)",
            "How to get it": "[.tar.gz archives](https://github.com/apache/maka/releases/tag/v0.4.0-incubating), glibc 2.28 or newer, run ./maka/install.sh"
          },
          {
            Option: "Command line",
            "How to get it": "npm install --global @maka-agent/cli"
          },
          {
            Option: "Website",
            "How to get it": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[Apache Software Foundation privacy policy](https://privacy.apache.org/policies/privacy-policy-public.html), written for the foundation's websites"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "These are convenience builds, not official Apache releases. The signature status is described under Before You Install."
      },
      setup: {
        id: "setup",
        title: "Set Up Apache Maka",
        content: [
          "**Install a build, check the file, connect a model and start in a test folder.**"
        ],
        numberedItems: [
          "Download the build for your system from the [0.4.0 release](https://github.com/apache/maka/releases/tag/v0.4.0-incubating), or install the command line version with `npm install --global @maka-agent/cli`.",
          "Compare the file's SHA-256 value with `SHA256SUMS.txt` from the same release.",
          "On Linux, unpack the archive and run `./maka/install.sh`.",
          "Start Ollama or LM Studio, then add it as a provider in Maka.",
          "Open a test folder, keep the sandbox on and read each approval request before you accept it."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**The build needs an Apple Silicon Mac, a Windows x64 PC or a Linux x64 or arm64 system; the model decides how much memory you need.**"
        ],
        items: [
          "**macOS:** Apple Silicon (arm64) only; the .dmg is about 168 MB.",
          "**Windows:** x64; the setup file is about 130 MB.",
          "**Linux:** x64 or arm64 with glibc 2.28 or newer.",
          "**Memory:** the README gives no minimum RAM figure; a local model needs its own memory on top of the app."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Use Apache Maka With a Local Model",
        content: [
          "**Maka does not ship a model: you connect a local server or a cloud provider.**"
        ],
        numberedItems: [
          "Install a local model server such as [Ollama](/power-local-llm/ollama-review) or [LM Studio](/power-local-llm/lm-studio-review) and load a model that supports tool calls.",
          "In Maka, add the Ollama or LM Studio provider; the presets point to 127.0.0.1 and need no API key.",
          "Choose the model and start a chat in a test folder before using real project files.",
          "Check the sandbox mode of the session before you let the agent write files or run commands."
        ],
        note: "Memory needs depend on the model you load; the project publishes no minimum hardware figure."
      },
      features: {
        id: "features",
        title: "Features",
        content: [
          "**Sandboxing, browser and code tools, MCP and many model providers are built in.**"
        ],
        items: [
          "**Sandboxing.** Commands are isolated with Seatbelt on macOS, bubblewrap on Linux and Microsoft MXC on Windows, with network allowlists.",
          "**Code and browser work.** Agents can run JavaScript or Python in Code Mode, control a browser and, on macOS, operate desktop apps.",
          "**MCP and external agents.** Maka connects to MCP servers and can drive installed Claude Code, Codex and Antigravity. These external agents run outside the Maka sandbox, and a chat you start with one of them has full access by default.",
          "**Providers.** The project lists more than 70 built-in model providers.",
          "**Interface languages.** Twelve languages, including English, Chinese, Japanese, Korean, German, French, Spanish and Brazilian Portuguese; Arabic is not one of them."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Edit a project:** point an agent at a test copy of a folder, ask for one change and review what it wrote.",
          "**Terminal work:** run `maka` for the terminal workbench and `maka desktop` to open the app.",
          "**Research in the browser:** let the agent read pages through its browser tool and summarize them into a note.",
          "**Chat channels:** connect a Telegram or Slack channel plugin to reach Baka from a messenger."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using full access for convenience:** the full-access level turns the sandbox off.",
          "**Assuming MCP servers are sandboxed:** the [security policy](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md) says stdio MCP servers run under your user account outside the session filesystem sandbox.",
          "**Skipping the Windows sandbox setup:** if MXC is not available, the [fallback account](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) has to be configured with `maka sandbox setup`.",
          "**Taking the installer for the official release:** the official Apache release is the signed source archive.",
          "**Running very long chats:** see the open [report about context overflow](https://github.com/apache/maka/issues/7111)."
        ]
      },
      permissions: {
        id: "permissions",
        title: "Permissions and Data",
        content: [
          "**The sandbox protects only while it is on.** The source defines read-only, workspace-write and full-access levels; full access removes the isolation. New chats start with workspace write by default. In full access, Computer Use can also act in apps and the browser and record computer audio without asking you for a further grant.",
          "The [security policy](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md) treats plugins and MCP servers as trusted extensions. With a cloud provider, your prompts and the file content the agent sends go to that provider. The README and the security policy make no statement about telemetry."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers** who want an open-source agent with a permission model and can judge an unsigned build.",
          "**Ollama or LM Studio users** who want an agent that works on local files.",
          "**People who can build from source** and want to verify the signed Apache source archive."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Who Should Choose Something Else",
        items: [
          "**You need a signed, notarized installer:** the 0.4.0 Mac and Windows downloads have no developer signature.",
          "**You have an Intel Mac:** the Mac build is for Apple Silicon only.",
          "**You need an Arabic interface:** it is not among the twelve languages.",
          "**You want a graduated Apache project:** Maka is still incubating."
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
            App: "[OpenWork](/power-local-llm/openwork-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free desktop app, paid cloud plans / MIT plus EE licence folder",
            "Key difference": "Desktop agent built on OpenCode, local models through Ollama"
          },
          {
            App: "[Goose](/power-local-llm/goose-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Agent for coding and automation under the Linux Foundation"
          },
          {
            App: "[Agent Zero](/power-local-llm/agent-zero-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Docker-based autonomous agent with a web interface"
          }
        ],
        note: "Check current terms on each project page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Apache Maka an official Apache release?",
            a: "The signed source archive is the official release. The .dmg, .exe, Linux archives and npm package are labelled convenience builds by the project."
          },
          {
            q: "Why does macOS refuse to open Maka?",
            a: "The 0.4.0 app has no Apple Developer ID signature and no notarization, so Gatekeeper blocks it by default. Verify the checksum before you decide to override that; a match shows the file is the published one, not that it is safe."
          },
          {
            q: "Does Maka run on an Intel Mac?",
            a: "The 0.4.0 release lists a macOS build for Apple Silicon only."
          },
          {
            q: "Who is behind Apache Maka?",
            a: "It is developed by its community as an Apache Incubator podling sponsored by the Incubator PMC; the Apache Software Foundation is based in the United States."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Apache Maka is a good pick if you want a free, open-source agent workspace with OS sandboxing and local model presets, and development is active. Weigh the unsigned Mac and Windows builds and the incubator status: try it on a test folder, and if you need a signed, notarized installer, wait for a later release."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Apache Maka website](https://maka.apache.org/en/) and [downloads page](https://maka.apache.org/en/downloads/), read 1 January 2027.",
          "[apache/maka repository](https://github.com/apache/maka): README, [security policy](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md), [sandbox notes](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) and [0.4.0 source](https://github.com/apache/maka/tree/v0.4.0-incubating).",
          "[Release v0.4.0-incubating](https://github.com/apache/maka/releases/tag/v0.4.0-incubating): files and checksums.",
          "[Issue #7111](https://github.com/apache/maka/issues/7111) and [issue #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenWork Review](/power-local-llm/openwork-review) — a desktop agent for your files.",
          "[Goose Review](/power-local-llm/goose-review) — an open-source agent under the Linux Foundation.",
          "[Agent Zero Review](/power-local-llm/agent-zero-review) — a Docker-based autonomous agent.",
          "[Ollama Review](/power-local-llm/ollama-review) — a local model server Maka can use.",
          "[Local LLM Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Apache Maka Review: Sandboxed AI Agents on Local Models",
      description: "Apache Maka review: AI agents with an OS sandbox that can run on Ollama or LM Studio. Setup, requirements, common mistakes and signing status of 0.4.0.",
      url: "https://www.promptquorum.com/power-local-llm/apache-maka-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Apache Maka",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "macOS, Windows, Linux",
          softwareVersion: "0.4.0",
          license: "https://www.apache.org/licenses/LICENSE-2.0",
          url: "https://maka.apache.org/en/"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/apache-maka-review"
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
          name: "Apache Maka Review",
          item: "https://www.promptquorum.com/power-local-llm/apache-maka-review"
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
    heroImage: "/images/apache-maka-review-hero-de.webp",
    title: "Apache Maka Rezension: KI-Agenten in der Sandbox, lokal",
    seoTitle: "Apache Maka Rezension: KI-Agenten in der Sandbox, lokal",
    intro: "Apache Maka ist ein quelloffener Agenten-Arbeitsplatz im Apache Incubator, der auf Ihrem Rechner läuft und lokale oder Cloud-Modelle nutzen kann. Die Desktop-Builds der Version 0.4.0 erschienen am 31. Dezember 2026 auf GitHub; die [Download-Seite](https://maka.apache.org/en/downloads/) führte am 1. Januar 2027 noch 0.3.0 als offizielles Apache-Release. Diese Rezension stützt sich auf Projektwebsite, Repository und Release-Dateien.",
    metaDescription: "Apache Maka Rezension: KI-Agenten mit Betriebssystem-Sandbox, auch mit Ollama oder LM Studio. Einrichtung, Anforderungen und Signaturstatus von 0.4.0.",
    twitterDescription: "Apache Maka Rezension: KI-Agenten mit Betriebssystem-Sandbox, auch mit Ollama oder LM Studio. Einrichtung, Anforderungen und Signaturstatus von 0.4.0.",
    audience: "Entwickler und technisch Versierte, die wissen möchten, was Apache Maka 0.4.0 installiert, wie es mit lokaler KI arbeitet und was vor dem Zugriff eines Agenten auf Dateien zu prüfen ist.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Apache Maka Rezension",
    targetKeywords: [
      "apache maka test",
      "apache maka download",
      "apache maka ollama",
      "maka agenten arbeitsplatz",
      "apache maka incubator",
      "maka baka agent"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka gibt KI-Agenten eine Betriebssystem-Sandbox auf Ihrem eigenen Rechner, und sie können über Ollama oder LM Studio mit lokalen Modellen arbeiten.** Die Software ist unter Apache-2.0 kostenlos für Mac, Windows und Linux; die Downloads 0.4.0 für Mac und Windows tragen keine Entwicklersignatur.",
    quickAnswerTop: {
      de: {
        question: "Läuft Apache Maka mit einem lokalen Modell?",
        answer: "Ja. Apache Maka 0.4.0 enthält Anbieter-Voreinstellungen für Ollama, LM Studio und LocalAI auf dem eigenen Rechner, neben Cloud-Anbietern wie Anthropic, OpenAI und Google.",
        bullets: [
          "Desktop-Builds: macOS auf Apple Silicon, Windows x64, Linux x64 und arm64.",
          "Kostenlos unter der Apache License 2.0.",
          "Ein Projekt im Apache Incubator, also noch nicht vollständig von der Apache Software Foundation anerkannt.",
          "Neuester Desktop-Build 0.4.0, am 31. Dezember 2026 auf GitHub veröffentlicht."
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
        label: "Bevor Sie Apache Maka installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Apache Maka?",
        anchor: "what-is-maka"
      },
      {
        label: "Apache Maka herunterladen",
        anchor: "get-it"
      },
      {
        label: "Apache Maka einrichten",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Apache Maka mit einem lokalen Modell nutzen",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Berechtigungen und Daten",
        anchor: "permissions"
      },
      {
        label: "Für wen es geeignet ist",
        anchor: "who-should-use"
      },
      {
        label: "Wann Sie besser etwas anderes wählen",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativen im Vergleich",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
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
        label: "Weiterlesen",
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
            text: "Apache Maka ist ein Arbeitsplatz für Desktop und Terminal, in dem KI-Agenten nach Berechtigungsregeln mit Ihren Dateien arbeiten, mit einem Modell Ihrer Wahl."
          },
          {
            type: "plain-terms",
            text: "Sie installieren die Software, verbinden einen lokalen Modellserver oder ein Cloud-Konto, weisen dem Agenten einen Ordner zu und geben frei, was er tun darf."
          }
        ],
        items: [
          "Seine Stärke: Ein Hintergrundprogramm hält Modellläufe, Berechtigungen und Sandbox zusammen, sodass ein geschlossenes Fenster keine Aufgabe beendet.",
          "Pflege: Die Desktop-Builds 0.4.0 stammen vom 31. Dezember 2026, die neuesten Commits im Hauptzweig vom 1. Januar 2027.",
          "Der Quellcode 0.4.0 enthält den Assistenten Baka und Kanal-Plugins für Telegram, Slack, Discord, WeChat, Feishu und DingTalk.",
          "Das offizielle Apache-Release ist ein signiertes Quellcode-Archiv; die Desktop-Installer sind Komfort-Builds."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst ausprobiert: PromptQuorum hat die Signaturen der Installer 0.4.0 geprüft, ohne sie zu starten, und Maka nicht ausgeführt. Grundlage sind der [Quellcode 0.4.0](https://github.com/apache/maka/tree/v0.4.0-incubating) und die Release-Dateien, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Apache Maka installieren",
        content: "**Prüfen Sie Signaturstatus und Sandbox-Stufe, bevor ein Agent an echte Dateien darf.**",
        items: [
          "Signatur: Wir haben die [Dateien von 0.4.0](https://github.com/apache/maka/releases/tag/v0.4.0-incubating) am 1. Januar 2027 geprüft (macOS codesign, spctl und stapler; PE-Header der Windows-Datei). Die Mac-App trägt nur eine Ad-hoc-Signatur ohne Notarisierungsticket, und macOS Gatekeeper weist sie ab; die Windows-setup.exe hat keine Authenticode-Signatur. Die Prüfsummen der Downloads stimmten mit der veröffentlichten Liste überein.",
          "Offizielles Release: Am 1. Januar 2027 führte die [Download-Seite](https://maka.apache.org/en/downloads/) das Quellcode-Archiv 0.3.0 als offizielles Apache-Release.",
          "Bekannte Grenze: Eine offene [Nutzermeldung](https://github.com/apache/maka/issues/7111) beschreibt ein Gespräch, das nach einem Kontextüberlauf bei jeder Nachricht scheitert, wenn auch die Zusammenfassung fehlschlägt.",
          "Alternativen: [OpenWork](/de/power-local-llm/openwork-review), [Goose](/de/power-local-llm/goose-review) oder [Agent Zero](/de/power-local-llm/agent-zero-review)."
        ],
        note: "Ein offener [Vorschlag im Projekt](https://github.com/apache/maka/issues/8316) sieht vor, die macOS-Nightlys zu signieren und zu notarisieren; an den Dateien von 0.4.0 ändert das nichts."
      },
      overview: {
        id: "what-is-maka",
        title: "Was ist Apache Maka?",
        content: [
          "**Maka ist ein Agenten-Arbeitsplatz mit einem in Rust geschriebenen Hintergrundprogramm, das Modelle ausführt, Berechtigungen durchsetzt und jeden Lauf in einer lokalen SQLite-Datenbank festhält.** Desktop-Fenster und Terminal-Oberfläche verbinden sich mit diesem Programm, sodass ein geschlossenes Fenster keine laufende Aufgabe beendet.",
          "Das Projekt wird unter [apache/maka](https://github.com/apache/maka) entwickelt und befindet sich im Incubator der Apache Software Foundation; die Stiftung hat es also noch nicht vollständig anerkannt. Die Desktop-Apps nutzen native Oberflächen (AppKit auf macOS, Direct2D auf Windows, GTK4 auf Linux) statt Electron."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Apache Maka herunterladen",
        content: [
          "**Die Desktop-Installer liegen auf der [Download-Seite](https://maka.apache.org/en/downloads/) und bei GitHub Releases; eine Store-Version haben wir nicht gefunden.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            "So erhalten Sie es": "[Maka-0.4.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-macos-arm64.dmg), etwa 168 MB"
          },
          {
            Option: "Windows (x64)",
            "So erhalten Sie es": "[Maka-0.4.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-windows-x64-setup.exe), Installation pro Benutzer ohne Adminrechte"
          },
          {
            Option: "Linux (x64, arm64)",
            "So erhalten Sie es": "[.tar.gz-Archive](https://github.com/apache/maka/releases/tag/v0.4.0-incubating), glibc 2.28 oder neuer, ./maka/install.sh ausführen"
          },
          {
            Option: "Kommandozeile",
            "So erhalten Sie es": "npm install --global @maka-agent/cli"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[Datenschutzerklärung der Apache Software Foundation](https://privacy.apache.org/policies/privacy-policy-public.html), für die Websites der Stiftung"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "Es handelt sich um Komfort-Builds, nicht um offizielle Apache-Releases. Der Signaturstatus steht unter Bevor Sie installieren."
      },
      setup: {
        id: "setup",
        title: "Apache Maka einrichten",
        content: [
          "**Build installieren, Datei prüfen, Modell verbinden und in einem Testordner beginnen.**"
        ],
        numberedItems: [
          "Laden Sie den Build für Ihr System aus dem [Release 0.4.0](https://github.com/apache/maka/releases/tag/v0.4.0-incubating) oder installieren Sie die Kommandozeilenversion mit `npm install --global @maka-agent/cli`.",
          "Vergleichen Sie den SHA-256-Wert der Datei mit `SHA256SUMS.txt` aus demselben Release.",
          "Unter Linux entpacken Sie das Archiv und führen `./maka/install.sh` aus.",
          "Starten Sie Ollama oder LM Studio und fügen Sie es in Maka als Anbieter hinzu.",
          "Öffnen Sie einen Testordner, lassen Sie die Sandbox aktiv und lesen Sie jede Freigabeanfrage, bevor Sie zustimmen."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardwareanforderungen",
        content: [
          "**Nötig ist ein Mac mit Apple Silicon, ein Windows-PC (x64) oder ein Linux-System (x64 oder arm64); den Speicherbedarf bestimmt das Modell.**"
        ],
        items: [
          "**macOS:** nur Apple Silicon (arm64); die .dmg ist etwa 168 MB groß.",
          "**Windows:** x64; die Setup-Datei ist etwa 130 MB groß.",
          "**Linux:** x64 oder arm64 mit glibc 2.28 oder neuer.",
          "**Arbeitsspeicher:** Die README nennt keinen Mindestwert; ein lokales Modell braucht zusätzlich eigenen Speicher."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Apache Maka mit einem lokalen Modell nutzen",
        content: [
          "**Maka liefert kein Modell mit: Sie verbinden einen lokalen Server oder einen Cloud-Anbieter.**"
        ],
        numberedItems: [
          "Installieren Sie einen lokalen Modellserver wie [Ollama](/de/power-local-llm/ollama-review) oder [LM Studio](/de/power-local-llm/lm-studio-review) und laden Sie ein Modell mit Tool-Calls.",
          "Fügen Sie in Maka den Anbieter Ollama oder LM Studio hinzu; die Voreinstellungen zeigen auf 127.0.0.1 und brauchen keinen API-Schlüssel.",
          "Wählen Sie das Modell und starten Sie einen Chat in einem Testordner, bevor Sie echte Projektdateien verwenden.",
          "Prüfen Sie den Sandbox-Modus der Sitzung, bevor der Agent Dateien schreiben oder Befehle ausführen darf."
        ],
        note: "Der Speicherbedarf hängt vom geladenen Modell ab; das Projekt nennt keine Mindesthardware."
      },
      features: {
        id: "features",
        title: "Funktionen",
        content: [
          "**Sandbox, Browser- und Code-Werkzeuge, MCP und viele Modellanbieter sind eingebaut.**"
        ],
        items: [
          "**Sandbox.** Befehle werden mit Seatbelt (macOS), bubblewrap (Linux) und Microsoft MXC (Windows) isoliert, mit Freigabelisten für das Netzwerk.",
          "**Code und Browser.** Agenten führen JavaScript oder Python im Code Mode aus, steuern einen Browser und bedienen auf macOS auch Desktop-Programme.",
          "**MCP und externe Agenten.** Maka verbindet sich mit MCP-Servern und kann installiertes Claude Code, Codex und Antigravity steuern. Diese externen Agenten laufen außerhalb der Maka-Sandbox, und ein von Ihnen gestarteter Chat mit ihnen hat standardmäßig Vollzugriff.",
          "**Anbieter.** Das Projekt nennt mehr als 70 eingebaute Modellanbieter.",
          "**Oberflächensprachen.** Zwölf Sprachen, darunter Englisch, Chinesisch, Japanisch, Koreanisch, Deutsch, Französisch, Spanisch und brasilianisches Portugiesisch; Arabisch gehört nicht dazu."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Projekt bearbeiten:** Richten Sie einen Agenten auf eine Testkopie eines Ordners, verlangen Sie eine Änderung und prüfen Sie das Ergebnis.",
          "**Arbeit im Terminal:** `maka` startet die Terminal-Oberfläche, `maka desktop` öffnet die App.",
          "**Recherche im Browser:** Lassen Sie den Agenten Seiten über sein Browser-Werkzeug lesen und in einer Notiz zusammenfassen.",
          "**Chat-Kanäle:** Über ein Telegram- oder Slack-Plugin erreichen Sie Baka aus dem Messenger."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Vollzugriff aus Bequemlichkeit:** Die Vollzugriffsstufe schaltet die Sandbox ab.",
          "**MCP-Server für isoliert halten:** Laut [Sicherheitsrichtlinie](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md) laufen stdio-MCP-Server unter Ihrem Benutzerkonto außerhalb der Dateisystem-Sandbox der Sitzung.",
          "**Windows-Sandbox nicht einrichten:** Steht MXC nicht zur Verfügung, muss das [Ersatzkonto](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) mit `maka sandbox setup` konfiguriert werden.",
          "**Installer mit dem offiziellen Release verwechseln:** Offizielles Apache-Release ist das signierte Quellcode-Archiv.",
          "**Sehr lange Chats führen:** Beachten Sie die offene [Meldung zum Kontextüberlauf](https://github.com/apache/maka/issues/7111)."
        ]
      },
      permissions: {
        id: "permissions",
        title: "Berechtigungen und Daten",
        content: [
          "**Die Sandbox schützt nur, solange sie aktiv ist.** Der Quellcode kennt die Stufen Nur-Lesen, Schreiben im Arbeitsordner und Vollzugriff; der Vollzugriff hebt die Isolation auf. Neue Chats starten standardmäßig mit Schreiben im Arbeitsordner. Im Vollzugriff kann Computer Use außerdem ohne weitere Freigabe in Apps und im Browser handeln und den Computerton aufnehmen.",
          "Die [Sicherheitsrichtlinie](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md) behandelt Plugins und MCP-Server als vertrauenswürdige Erweiterungen. Bei einem Cloud-Anbieter gehen Ihre Eingaben und die vom Agenten gesendeten Dateiinhalte an diesen Anbieter. README und Sicherheitsrichtlinie machen keine Aussage zur Telemetrie."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es geeignet ist",
        items: [
          "**Entwickler**, die einen quelloffenen Agenten mit Berechtigungsmodell möchten und einen unsignierten Build einschätzen können.",
          "**Ollama- oder LM-Studio-Nutzer**, die einen Agenten für lokale Dateien suchen.",
          "**Wer selbst kompilieren kann** und das signierte Apache-Quellarchiv prüfen möchte."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Wann Sie besser etwas anderes wählen",
        items: [
          "**Sie brauchen einen signierten, notarisierten Installer:** Die Downloads 0.4.0 für Mac und Windows haben keine Entwicklersignatur.",
          "**Sie haben einen Intel-Mac:** Der Mac-Build ist nur für Apple Silicon.",
          "**Sie brauchen eine arabische Oberfläche:** Arabisch gehört nicht zu den zwölf Sprachen.",
          "**Sie wollen ein vollwertiges Apache-Projekt:** Maka ist noch im Incubator."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            App: "[OpenWork](/de/power-local-llm/openwork-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Desktop-App kostenlos, Cloud-Tarife kostenpflichtig / MIT plus EE-Lizenzordner",
            "Wesentlicher Unterschied": "Desktop-Agent auf Basis von OpenCode, lokale Modelle über Ollama"
          },
          {
            App: "[Goose](/de/power-local-llm/goose-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wesentlicher Unterschied": "Agent für Coding und Automatisierung unter der Linux Foundation"
          },
          {
            App: "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Autonomer Agent auf Docker-Basis mit Weboberfläche"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen auf der jeweiligen Projektseite."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Apache Maka ein offizielles Apache-Release?",
            a: "Offiziell ist das signierte Quellcode-Archiv. Die .dmg-, .exe- und Linux-Dateien sowie das npm-Paket bezeichnet das Projekt als Komfort-Builds."
          },
          {
            q: "Warum öffnet macOS Maka nicht?",
            a: "Die App 0.4.0 hat keine Apple-Developer-ID-Signatur und keine Notarisierung, deshalb blockiert Gatekeeper sie standardmäßig. Prüfen Sie die Prüfsumme, bevor Sie das übergehen; eine Übereinstimmung zeigt nur, dass es die veröffentlichte Datei ist, nicht dass sie sicher ist."
          },
          {
            q: "Läuft Maka auf einem Intel-Mac?",
            a: "Das Release 0.4.0 führt nur einen macOS-Build für Apple Silicon auf."
          },
          {
            q: "Wer steht hinter Apache Maka?",
            a: "Es wird von seiner Community als Podling im Apache Incubator entwickelt, gefördert vom Incubator PMC; die Apache Software Foundation hat ihren Sitz in den USA."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Apache Maka passt, wenn Sie einen kostenlosen, quelloffenen Agenten-Arbeitsplatz mit Betriebssystem-Sandbox und Voreinstellungen für lokale Modelle suchen; er wird aktiv entwickelt. Wägen Sie die unsignierten Builds für Mac und Windows und den Incubator-Status ab: Testen Sie in einem Testordner, und wenn Sie einen signierten, notarisierten Installer brauchen, warten Sie auf eine spätere Version."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Apache-Maka-Website](https://maka.apache.org/en/) und [Download-Seite](https://maka.apache.org/en/downloads/), gelesen am 1. Januar 2027.",
          "[Repository apache/maka](https://github.com/apache/maka): README, [Sicherheitsrichtlinie](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md), [Sandbox-Hinweise](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) und [Quellcode 0.4.0](https://github.com/apache/maka/tree/v0.4.0-incubating).",
          "[Release v0.4.0-incubating](https://github.com/apache/maka/releases/tag/v0.4.0-incubating): Dateien und Prüfsummen.",
          "[Issue #7111](https://github.com/apache/maka/issues/7111) und [Issue #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[OpenWork Rezension](/de/power-local-llm/openwork-review) — ein Desktop-Agent für Ihre Dateien.",
          "[Goose Rezension](/de/power-local-llm/goose-review) — ein quelloffener Agent unter der Linux Foundation.",
          "[Agent Zero Rezension](/de/power-local-llm/agent-zero-review) — ein autonomer Agent auf Docker-Basis.",
          "[Ollama Rezension](/de/power-local-llm/ollama-review) — ein lokaler Modellserver, den Maka nutzen kann.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der Katalog für lokale KI-Werkzeuge."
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
    heroImage: "/images/apache-maka-review-hero-fr.webp",
    title: "Apache Maka : avis sur ses agents IA isolés en local",
    seoTitle: "Apache Maka : avis sur ses agents IA isolés en local",
    intro: "Apache Maka est un espace de travail d’agents open source de l’Apache Incubator qui fonctionne sur votre ordinateur avec des modèles locaux ou cloud. Les versions de bureau 0.4.0 ont été publiées sur GitHub le 31 décembre 2026, alors que la [page de téléchargement](https://maka.apache.org/en/downloads/) indiquait encore 0.3.0 comme version officielle Apache le 1er janvier 2027. Cet avis s’appuie sur le site du projet, le dépôt et les fichiers publiés.",
    metaDescription: "Avis sur Apache Maka : des agents IA avec sandbox système, aussi avec Ollama ou LM Studio. Installation, configuration requise et signature de la 0.4.0.",
    twitterDescription: "Avis sur Apache Maka : des agents IA avec sandbox système, aussi avec Ollama ou LM Studio. Installation, configuration requise et signature de la 0.4.0.",
    audience: "Les développeurs et utilisateurs techniques qui veulent savoir ce qu'Apache Maka 0.4.0 installe, comment il fonctionne avec une IA locale et quoi vérifier avant de laisser un agent agir sur leurs fichiers.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Apache Maka",
    targetKeywords: [
      "apache maka avis",
      "apache maka télécharger",
      "apache maka ollama",
      "espace de travail agent maka",
      "apache maka incubator",
      "maka agent baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka donne aux agents IA un sandbox du système d’exploitation sur votre propre ordinateur, et ils peuvent fonctionner avec des modèles locaux via Ollama ou LM Studio.** Il est gratuit sous Apache-2.0 pour Mac, Windows et Linux ; les téléchargements 0.4.0 pour Mac et Windows ne portent aucune signature de développeur.",
    quickAnswerTop: {
      fr: {
        question: "Apache Maka fonctionne-t-il avec un modèle local ?",
        answer: "Oui. Apache Maka 0.4.0 contient des préréglages pour Ollama, LM Studio et LocalAI sur votre machine, à côté de fournisseurs cloud comme Anthropic, OpenAI et Google.",
        bullets: [
          "Versions de bureau : macOS sur Apple Silicon, Windows x64, Linux x64 et arm64.",
          "Gratuit sous licence Apache 2.0.",
          "Un projet de l’Apache Incubator, donc pas encore pleinement reconnu par l’Apache Software Foundation.",
          "Dernière version de bureau 0.4.0, publiée sur GitHub le 31 décembre 2026."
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
        label: "Avant d’installer Apache Maka",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce qu'Apache Maka ?",
        anchor: "what-is-maka"
      },
      {
        label: "Télécharger Apache Maka",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Apache Maka",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware-requirements"
      },
      {
        label: "Utiliser Apache Maka avec un modèle local",
        anchor: "local-models"
      },
      {
        label: "Fonctionnalités",
        anchor: "features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Autorisations et données",
        anchor: "permissions"
      },
      {
        label: "Pour qui est-ce",
        anchor: "who-should-use"
      },
      {
        label: "Quand choisir autre chose",
        anchor: "who-should-not-use"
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
        label: "À lire aussi",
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
            text: "Apache Maka est un espace de travail pour bureau et terminal où des agents d'IA agissent sur vos fichiers selon des règles d'autorisation, avec le modèle de votre choix."
          },
          {
            type: "plain-terms",
            text: "Vous l'installez, vous reliez un serveur de modèles local ou un compte cloud, vous désignez un dossier à l'agent et vous approuvez ce qu'il peut faire."
          }
        ],
        items: [
          "Son point fort : un programme d’arrière-plan réunit l’exécution des modèles, les autorisations et le sandbox, de sorte que fermer la fenêtre n’arrête pas une tâche.",
          "Maintenance : les versions de bureau 0.4.0 datent du 31 décembre 2026 et les derniers commits de la branche principale du 1er janvier 2027.",
          "Le code source 0.4.0 contient l’assistant Baka et des plugins de canaux pour Telegram, Slack, Discord, WeChat, Feishu et DingTalk.",
          "La version officielle Apache est une archive de code source signée ; les installateurs de bureau sont des versions de commodité."
        ],
        callouts: [
          {
            type: "note",
            text: "Pas essayé par nous : PromptQuorum a vérifié les signatures des installateurs 0.4.0 sans les lancer et n’a pas exécuté Maka. Base : le [code source 0.4.0](https://github.com/apache/maka/tree/v0.4.0-incubating) et les fichiers publiés, consultés le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Apache Maka",
        content: "**Vérifiez la signature et le niveau de sandbox avant de confier de vrais fichiers à un agent.**",
        items: [
          "Signature : nous avons vérifié les [fichiers 0.4.0](https://github.com/apache/maka/releases/tag/v0.4.0-incubating) le 1er janvier 2027 (codesign, spctl et stapler sous macOS ; en-tête PE du fichier Windows). L’application Mac n’a qu’une signature ad hoc sans ticket de notarisation et Gatekeeper la refuse ; le fichier setup.exe Windows n’a pas de signature Authenticode. Les sommes de contrôle correspondaient à la liste publiée.",
          "Version officielle : le 1er janvier 2027, la [page de téléchargement](https://maka.apache.org/en/downloads/) présentait l’archive source 0.3.0 comme version officielle Apache.",
          "Limite connue : un [signalement d’utilisateur](https://github.com/apache/maka/issues/7111) encore ouvert décrit une conversation qui échoue à chaque message après un dépassement du contexte si le résumé échoue aussi.",
          "Alternatives : [OpenWork](/fr/power-local-llm/openwork-review), [Goose](/fr/power-local-llm/goose-review) ou [Agent Zero](/fr/power-local-llm/agent-zero-review)."
        ],
        note: "Une [proposition du projet](https://github.com/apache/maka/issues/8316) encore ouverte prévoit de signer et de notariser les versions nocturnes macOS ; elle ne change rien aux fichiers 0.4.0."
      },
      overview: {
        id: "what-is-maka",
        title: "Qu'est-ce qu'Apache Maka ?",
        content: [
          "**Maka est un espace de travail d’agents avec un programme d’arrière-plan écrit en Rust, qui exécute les modèles, applique les autorisations et enregistre chaque exécution dans une base SQLite locale.** La fenêtre de bureau et l’interface terminal s’y connectent, donc fermer la fenêtre n’arrête pas une tâche en cours.",
          "Le projet est développé sur [apache/maka](https://github.com/apache/maka) et se trouve en incubation à l’Apache Software Foundation, qui ne l’a donc pas encore pleinement reconnu. Les applications de bureau utilisent des interfaces natives (AppKit sous macOS, Direct2D sous Windows, GTK4 sous Linux) au lieu d’Electron."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Télécharger Apache Maka",
        content: [
          "**Les installeurs de bureau sont sur la [page de téléchargement](https://maka.apache.org/en/downloads/) et sur GitHub Releases ; nous n'avons trouvé aucune version en boutique d'applications.**"
        ],
        columns: [
          "Option",
          "Comment l'obtenir"
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            "Comment l'obtenir": "[Maka-0.4.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-macos-arm64.dmg), environ 168 Mo"
          },
          {
            Option: "Windows (x64)",
            "Comment l'obtenir": "[Maka-0.4.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-windows-x64-setup.exe), installation par utilisateur sans droits administrateur"
          },
          {
            Option: "Linux (x64, arm64)",
            "Comment l'obtenir": "[archives .tar.gz](https://github.com/apache/maka/releases/tag/v0.4.0-incubating), glibc 2.28 ou plus récent, lancer ./maka/install.sh"
          },
          {
            Option: "Ligne de commande",
            "Comment l'obtenir": "npm install --global @maka-agent/cli"
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l'obtenir": "[politique de l'Apache Software Foundation](https://privacy.apache.org/policies/privacy-policy-public.html), rédigée pour les sites de la fondation"
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "Il s’agit de versions de commodité, et non de versions officielles Apache. L’état des signatures est décrit dans la section avant l’installation."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Apache Maka",
        content: [
          "**Installez une version, vérifiez le fichier, connectez un modèle et commencez dans un dossier de test.**"
        ],
        numberedItems: [
          "Téléchargez la version pour votre système depuis la [publication 0.4.0](https://github.com/apache/maka/releases/tag/v0.4.0-incubating), ou installez la ligne de commande avec `npm install --global @maka-agent/cli`.",
          "Comparez la valeur SHA-256 du fichier avec `SHA256SUMS.txt` de la même publication.",
          "Sous Linux, décompressez l’archive et lancez `./maka/install.sh`.",
          "Démarrez Ollama ou LM Studio, puis ajoutez-le comme fournisseur dans Maka.",
          "Ouvrez un dossier de test, gardez le sandbox actif et lisez chaque demande d’autorisation avant de l’accepter."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle requise",
        content: [
          "**Il faut un Mac Apple Silicon, un PC Windows x64 ou un système Linux x64 ou arm64 ; la mémoire nécessaire dépend du modèle.**"
        ],
        items: [
          "**macOS :** Apple Silicon (arm64) uniquement ; le fichier .dmg fait environ 168 Mo.",
          "**Windows :** x64 ; le fichier d’installation fait environ 130 Mo.",
          "**Linux :** x64 ou arm64 avec glibc 2.28 ou plus récent.",
          "**Mémoire :** le README n’indique pas de minimum ; un modèle local demande sa propre mémoire en plus."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Utiliser Apache Maka avec un modèle local",
        content: [
          "**Maka ne fournit aucun modèle : vous reliez un serveur local ou un fournisseur cloud.**"
        ],
        numberedItems: [
          "Installez un serveur de modèles local comme [Ollama](/fr/power-local-llm/ollama-review) ou [LM Studio](/fr/power-local-llm/lm-studio-review) et chargez un modèle capable d’appeler des outils.",
          "Dans Maka, ajoutez le fournisseur Ollama ou LM Studio ; les préréglages pointent vers 127.0.0.1 et ne demandent pas de clé d'API.",
          "Choisissez le modèle et lancez une conversation dans un dossier de test avant d’utiliser de vrais fichiers.",
          "Vérifiez le mode bac à sable de la session avant d'autoriser l'agent à écrire des fichiers ou exécuter des commandes."
        ],
        note: "Les besoins en mémoire dépendent du modèle chargé ; le projet ne publie aucun matériel minimal."
      },
      features: {
        id: "features",
        title: "Fonctionnalités",
        content: [
          "**Sandbox, outils de code et de navigation, MCP et de nombreux fournisseurs de modèles sont intégrés.**"
        ],
        items: [
          "**Sandbox.** Les commandes sont isolées avec Seatbelt (macOS), bubblewrap (Linux) et Microsoft MXC (Windows), avec des listes d’accès réseau autorisés.",
          "**Code et navigateur.** Les agents exécutent du JavaScript ou du Python en Code Mode, pilotent un navigateur et, sous macOS, des applications de bureau.",
          "**MCP et agents externes.** Maka se connecte à des serveurs MCP et peut piloter Claude Code, Codex et Antigravity installés. Ces agents externes s’exécutent hors du sandbox de Maka, et une discussion que vous lancez avec l’un d’eux dispose par défaut d’un accès complet.",
          "**Fournisseurs.** Le projet annonce plus de 70 fournisseurs de modèles intégrés.",
          "**Langues de l’interface.** Douze langues, dont l’anglais, le chinois, le japonais, le coréen, l’allemand, le français, l’espagnol et le portugais du Brésil ; l’arabe n’en fait pas partie."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Modifier un projet :** pointez un agent vers une copie de test d’un dossier, demandez une modification et relisez ce qu’il a écrit.",
          "**Travail en terminal :** `maka` ouvre l’atelier dans le terminal, `maka desktop` ouvre l’application.",
          "**Recherche sur le web :** laissez l’agent lire des pages avec son outil de navigation et les résumer dans une note.",
          "**Messageries :** reliez un plugin Telegram ou Slack pour joindre Baka depuis la messagerie."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Choisir l’accès complet par confort :** ce niveau désactive le sandbox.",
          "**Croire les serveurs MCP isolés :** selon la [politique de sécurité](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md), les serveurs MCP stdio s’exécutent sous votre compte utilisateur, hors du sandbox de fichiers de la session.",
          "**Ne pas configurer le sandbox Windows :** si MXC n’est pas disponible, le [compte de repli](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) doit être configuré avec `maka sandbox setup`.",
          "**Prendre l’installateur pour la version officielle :** la version officielle Apache est l’archive source signée.",
          "**Mener des conversations très longues :** voyez le [signalement sur le dépassement du contexte](https://github.com/apache/maka/issues/7111)."
        ]
      },
      permissions: {
        id: "permissions",
        title: "Autorisations et données",
        content: [
          "**Le sandbox ne protège que tant qu’il est actif.** Le code source définit les niveaux lecture seule, écriture dans le dossier de travail et accès complet ; l’accès complet supprime l’isolation. Par défaut, une nouvelle discussion démarre en écriture dans le dossier de travail. En accès complet, Computer Use peut aussi agir dans les applications et le navigateur et enregistrer le son de l’ordinateur sans nouvelle autorisation.",
          "La [politique de sécurité](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md) considère les plugins et serveurs MCP comme des extensions de confiance. Avec un fournisseur cloud, vos demandes et le contenu de fichiers envoyé par l’agent vont à ce fournisseur. Le README et la politique de sécurité ne disent rien sur la télémétrie."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui est-ce",
        items: [
          "**Les développeurs** qui veulent un agent open source avec un modèle d'autorisations et savent évaluer une version non signée.",
          "**Les utilisateurs d’Ollama ou de LM Studio** qui cherchent un agent pour leurs fichiers locaux.",
          "**Ceux qui peuvent compiler** et veulent vérifier l'archive source Apache signée."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Quand choisir autre chose",
        items: [
          "**Il vous faut un installateur signé et notarisé :** les téléchargements 0.4.0 pour Mac et Windows n’ont pas de signature de développeur.",
          "**Vous avez un Mac Intel :** la version Mac est réservée à Apple Silicon.",
          "**Il vous faut une interface en arabe :** elle ne fait pas partie des douze langues.",
          "**Vous voulez un projet Apache diplômé :** Maka est encore en incubation."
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
          "Différence principale"
        ],
        rows: [
          {
            Application: "[OpenWork](/fr/power-local-llm/openwork-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Application gratuite, offres cloud payantes / MIT et dossier sous licence EE",
            "Différence principale": "Agent de bureau bâti sur OpenCode, modèles locaux via Ollama"
          },
          {
            Application: "[Goose](/fr/power-local-llm/goose-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Agent pour le code et l'automatisation sous la Linux Foundation"
          },
          {
            Application: "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Agent autonome basé sur Docker avec interface web"
          }
        ],
        note: "Vérifiez les conditions actuelles sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Apache Maka est-il une version officielle Apache ?",
            a: "La version officielle est l’archive de code source signée. Les fichiers .dmg, .exe, les archives Linux et le paquet npm sont présentés par le projet comme des versions de commodité."
          },
          {
            q: "Pourquoi macOS refuse-t-il d’ouvrir Maka ?",
            a: "L’application 0.4.0 n’a ni signature Apple Developer ID ni notarisation, Gatekeeper la bloque donc par défaut. Vérifiez la somme de contrôle avant de passer outre ; une correspondance montre seulement que le fichier est celui publié, pas qu’il est sûr."
          },
          {
            q: "Maka fonctionne-t-il sur un Mac Intel ?",
            a: "La version 0.4.0 ne propose qu’une version macOS pour Apple Silicon."
          },
          {
            q: "Qui est derrière Apache Maka ?",
            a: "Il est développé par sa communauté en tant que podling de l’Apache Incubator, parrainé par l’Incubator PMC ; l’Apache Software Foundation est basée aux États-Unis."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Apache Maka convient si vous cherchez un espace de travail d’agents gratuit et open source, avec sandbox système et préréglages pour les modèles locaux ; son développement est actif. Tenez compte des versions Mac et Windows non signées et du statut d’incubation : essayez-le dans un dossier de test, et s’il vous faut un installateur signé et notarisé, attendez une version ultérieure."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site d’Apache Maka](https://maka.apache.org/en/) et [page de téléchargement](https://maka.apache.org/en/downloads/), consultés le 1er janvier 2027.",
          "[Dépôt apache/maka](https://github.com/apache/maka) : README, [politique de sécurité](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md), [notes sur le sandbox](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) et [code source 0.4.0](https://github.com/apache/maka/tree/v0.4.0-incubating).",
          "[Publication v0.4.0-incubating](https://github.com/apache/maka/releases/tag/v0.4.0-incubating) : fichiers et sommes de contrôle.",
          "[Issue #7111](https://github.com/apache/maka/issues/7111) et [issue #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis OpenWork](/fr/power-local-llm/openwork-review) — un agent de bureau pour vos fichiers.",
          "[Avis Goose](/fr/power-local-llm/goose-review) — un agent open source sous la Linux Foundation.",
          "[Avis Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome basé sur Docker.",
          "[Avis Ollama](/fr/power-local-llm/ollama-review) — un serveur de modèles local utilisable par Maka.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale."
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
    heroImage: "/images/apache-maka-review-hero-es.webp",
    title: "Reseña de Apache Maka: agentes IA aislados y locales",
    seoTitle: "Reseña de Apache Maka: agentes IA aislados y locales",
    intro: "Apache Maka es un espacio de trabajo de agentes de código abierto de Apache Incubator que se ejecuta en tu ordenador y puede usar modelos locales o en la nube. Las versiones de escritorio 0.4.0 se publicaron en GitHub el 31 de diciembre de 2026, mientras la [página de descargas](https://maka.apache.org/en/downloads/) aún indicaba 0.3.0 como publicación oficial de Apache el 1 de enero de 2027. Esta reseña se basa en la web del proyecto, el repositorio y los archivos publicados.",
    metaDescription: "Reseña de Apache Maka: agentes de IA con sandbox del sistema, también con Ollama o LM Studio. Instalación, requisitos, errores comunes y firma de la 0.4.0.",
    twitterDescription: "Reseña de Apache Maka: agentes de IA con sandbox del sistema, también con Ollama o LM Studio. Instalación, requisitos, errores comunes y firma de la 0.4.0.",
    audience: "Desarrolladores y usuarios técnicos que quieren saber qué instala Apache Maka 0.4.0, cómo funciona con IA local y qué revisar antes de dejar que un agente trabaje en sus archivos.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis de Apache Maka",
    targetKeywords: [
      "apache maka opinión",
      "apache maka descargar",
      "apache maka ollama",
      "espacio de trabajo de agentes maka",
      "apache maka incubator",
      "maka agente baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka da a los agentes de IA un sandbox del sistema operativo en tu propio ordenador, y pueden trabajar con modelos locales mediante Ollama o LM Studio.** Es gratuito bajo Apache-2.0 para Mac, Windows y Linux; las descargas 0.4.0 para Mac y Windows no llevan firma de desarrollador.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Apache Maka con un modelo local?",
        answer: "Sí. Apache Maka 0.4.0 incluye preajustes para Ollama, LM Studio y LocalAI en tu equipo, junto a proveedores en la nube como Anthropic, OpenAI y Google.",
        bullets: [
          "Versiones de escritorio: macOS en Apple Silicon, Windows x64, Linux x64 y arm64.",
          "Gratuito bajo la licencia Apache 2.0.",
          "Un proyecto de Apache Incubator, así que la Apache Software Foundation aún no lo respalda por completo.",
          "Última versión de escritorio 0.4.0, publicada en GitHub el 31 de diciembre de 2026."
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
        label: "Antes de instalar Apache Maka",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Apache Maka?",
        anchor: "what-is-maka"
      },
      {
        label: "Descargar Apache Maka",
        anchor: "get-it"
      },
      {
        label: "Instalar y configurar Apache Maka",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Usar Apache Maka con un modelo local",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Permisos y datos",
        anchor: "permissions"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Cuándo elegir otra opción",
        anchor: "who-should-not-use"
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
            text: "Apache Maka es un espacio de escritorio y terminal en el que agentes de IA trabajan con tus archivos según reglas de permisos, con el modelo que elijas."
          },
          {
            type: "plain-terms",
            text: "Lo instalas, conectas un servidor de modelos local o una cuenta en la nube, indicas una carpeta al agente y apruebas lo que puede hacer."
          }
        ],
        items: [
          "Su punto fuerte: un programa en segundo plano reúne la ejecución de modelos, los permisos y el sandbox, así que cerrar la ventana no termina una tarea.",
          "Mantenimiento: las versiones de escritorio 0.4.0 son del 31 de diciembre de 2026 y los commits más recientes de la rama principal, del 1 de enero de 2027.",
          "El código fuente 0.4.0 incluye el asistente Baka y plugins de canal para Telegram, Slack, Discord, WeChat, Feishu y DingTalk.",
          "La publicación oficial de Apache es un archivo de código fuente firmado; los instaladores de escritorio son compilaciones de conveniencia."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba propia: PromptQuorum comprobó las firmas de los instaladores 0.4.0 sin abrirlos y no ha ejecutado Maka. Base: el [código fuente 0.4.0](https://github.com/apache/maka/tree/v0.4.0-incubating) y los archivos publicados, consultados el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Apache Maka",
        content: "**Revisa la firma y el nivel de sandbox antes de dar archivos reales a un agente.**",
        items: [
          "Firma: revisamos los [archivos 0.4.0](https://github.com/apache/maka/releases/tag/v0.4.0-incubating) el 1 de enero de 2027 (codesign, spctl y stapler en macOS; cabecera PE del archivo de Windows). La app de Mac solo tiene una firma ad hoc sin ticket de notarización y Gatekeeper la rechaza; el setup.exe de Windows no tiene firma Authenticode. Las sumas de comprobación coincidían con la lista publicada.",
          "Publicación oficial: el 1 de enero de 2027 la [página de descargas](https://maka.apache.org/en/downloads/) presentaba el archivo fuente 0.3.0 como publicación oficial de Apache.",
          "Límite conocido: un [informe de usuario](https://github.com/apache/maka/issues/7111) abierto describe una conversación que falla en cada turno tras desbordarse el contexto si también falla el resumen.",
          "Alternativas: [OpenWork](/es/power-local-llm/openwork-review), [Goose](/es/power-local-llm/goose-review) o [Agent Zero](/es/power-local-llm/agent-zero-review)."
        ],
        note: "Una [propuesta del proyecto](https://github.com/apache/maka/issues/8316) aún abierta plantea firmar y notarizar las compilaciones nocturnas de macOS; no cambia los archivos 0.4.0."
      },
      overview: {
        id: "what-is-maka",
        title: "¿Qué es Apache Maka?",
        content: [
          "**Maka es un espacio de trabajo de agentes con un programa en segundo plano, escrito en Rust, que ejecuta modelos, aplica permisos y guarda cada ejecución en una base de datos SQLite local.** La ventana de escritorio y la interfaz de terminal se conectan a ese programa, así que cerrar la ventana no detiene una tarea en curso.",
          "El proyecto se desarrolla en [apache/maka](https://github.com/apache/maka) y está en incubación en la Apache Software Foundation, que todavía no lo respalda por completo. Las apps de escritorio usan interfaces nativas (AppKit en macOS, Direct2D en Windows, GTK4 en Linux) en lugar de Electron."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descargar Apache Maka",
        content: [
          "**Los instaladores de escritorio están en la [página de descargas](https://maka.apache.org/en/downloads/) y en GitHub Releases; no encontramos versión en ninguna tienda.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Mac (Apple Silicon)",
            "Cómo conseguirlo": "[Maka-0.4.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-macos-arm64.dmg), unos 168 MB"
          },
          {
            "Opción": "Windows (x64)",
            "Cómo conseguirlo": "[Maka-0.4.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-windows-x64-setup.exe), se instala por usuario sin permisos de administrador"
          },
          {
            "Opción": "Linux (x64, arm64)",
            "Cómo conseguirlo": "[archivos .tar.gz](https://github.com/apache/maka/releases/tag/v0.4.0-incubating), glibc 2.28 o superior, ejecutar ./maka/install.sh"
          },
          {
            "Opción": "Línea de comandos",
            "Cómo conseguirlo": "npm install --global @maka-agent/cli"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[política de la Apache Software Foundation](https://privacy.apache.org/policies/privacy-policy-public.html), redactada para los sitios de la fundación"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "Son compilaciones de conveniencia, no publicaciones oficiales de Apache. El estado de la firma se explica en la sección previa a la instalación."
      },
      setup: {
        id: "setup",
        title: "Instalar y configurar Apache Maka",
        content: [
          "**Instala una compilación, comprueba el archivo, conecta un modelo y empieza en una carpeta de prueba.**"
        ],
        numberedItems: [
          "Descarga la compilación para tu sistema desde la [publicación 0.4.0](https://github.com/apache/maka/releases/tag/v0.4.0-incubating) o instala la versión de línea de comandos con `npm install --global @maka-agent/cli`.",
          "Compara el valor SHA-256 del archivo con `SHA256SUMS.txt` de la misma publicación.",
          "En Linux, descomprime el archivo y ejecuta `./maka/install.sh`.",
          "Inicia Ollama o LM Studio y añádelo como proveedor en Maka.",
          "Abre una carpeta de prueba, deja el sandbox activo y lee cada solicitud de permiso antes de aceptarla."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Necesitas un Mac con Apple Silicon, un PC Windows x64 o un sistema Linux x64 o arm64; la memoria depende del modelo.**"
        ],
        items: [
          "**macOS:** solo Apple Silicon (arm64); el .dmg ocupa unos 168 MB.",
          "**Windows:** x64; el archivo de instalación ocupa unos 130 MB.",
          "**Linux:** x64 o arm64 con glibc 2.28 o posterior.",
          "**Memoria:** el README no indica un mínimo; un modelo local necesita su propia memoria además de la app."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Usar Apache Maka con un modelo local",
        content: [
          "**Maka no trae ningún modelo: conectas un servidor local o un proveedor en la nube.**"
        ],
        numberedItems: [
          "Instala un servidor de modelos local como [Ollama](/es/power-local-llm/ollama-review) o [LM Studio](/es/power-local-llm/lm-studio-review) y carga un modelo que admita llamadas a herramientas.",
          "En Maka, añade el proveedor Ollama o LM Studio; los ajustes apuntan a 127.0.0.1 y no requieren clave de API.",
          "Elige el modelo y abre un chat en una carpeta de prueba antes de usar archivos reales.",
          "Comprueba el modo sandbox de la sesión antes de dejar que el agente escriba archivos o ejecute comandos."
        ],
        note: "La memoria necesaria depende del modelo cargado; el proyecto no publica un hardware mínimo."
      },
      features: {
        id: "features",
        title: "Funciones",
        content: [
          "**Incluye sandbox, herramientas de código y navegador, MCP y muchos proveedores de modelos.**"
        ],
        items: [
          "**Sandbox.** Los comandos se aíslan con Seatbelt (macOS), bubblewrap (Linux) y Microsoft MXC (Windows), con listas de destinos de red permitidos.",
          "**Código y navegador.** Los agentes ejecutan JavaScript o Python en Code Mode, controlan un navegador y, en macOS, aplicaciones de escritorio.",
          "**MCP y agentes externos.** Maka se conecta a servidores MCP y puede manejar Claude Code, Codex y Antigravity instalados. Estos agentes externos se ejecutan fuera del sandbox de Maka, y un chat que inicies con uno de ellos tiene acceso total de forma predeterminada.",
          "**Proveedores.** El proyecto indica más de 70 proveedores de modelos integrados.",
          "**Idiomas de la interfaz.** Doce idiomas, entre ellos inglés, chino, japonés, coreano, alemán, francés, español y portugués de Brasil; el árabe no está."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Editar un proyecto:** apunta un agente a una copia de prueba de una carpeta, pide un cambio y revisa lo que escribió.",
          "**Trabajo en terminal:** `maka` abre el entorno de terminal y `maka desktop` abre la app.",
          "**Investigación en el navegador:** deja que el agente lea páginas con su herramienta de navegador y las resuma en una nota.",
          "**Canales de chat:** conecta un plugin de Telegram o Slack para hablar con Baka desde la mensajería."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Usar el acceso total por comodidad:** ese nivel desactiva el sandbox.",
          "**Suponer que los servidores MCP están aislados:** según la [política de seguridad](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md), los servidores MCP stdio se ejecutan con tu cuenta de usuario, fuera del sandbox de archivos de la sesión.",
          "**No configurar el sandbox de Windows:** si MXC no está disponible, la [cuenta alternativa](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) hay que configurarla con `maka sandbox setup`.",
          "**Confundir el instalador con la publicación oficial:** la publicación oficial de Apache es el archivo fuente firmado.",
          "**Mantener conversaciones muy largas:** revisa el [informe sobre desbordamiento del contexto](https://github.com/apache/maka/issues/7111)."
        ]
      },
      permissions: {
        id: "permissions",
        title: "Permisos y datos",
        content: [
          "**El sandbox solo protege mientras está activo.** El código fuente define los niveles de solo lectura, escritura en la carpeta de trabajo y acceso total; el acceso total quita el aislamiento. De forma predeterminada, un chat nuevo empieza con escritura en la carpeta de trabajo. Con acceso total, Computer Use también puede actuar en apps y en el navegador y grabar el audio del equipo sin pedir otro permiso.",
          "La [política de seguridad](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md) trata los plugins y servidores MCP como extensiones de confianza. Con un proveedor en la nube, tus peticiones y el contenido de archivos que envía el agente van a ese proveedor. Ni el README ni la política de seguridad dicen nada sobre telemetría."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores** que quieran un agente de código abierto con modelo de permisos y sepan valorar una compilación sin firma.",
          "**Usuarios de Ollama o LM Studio** que busquen un agente para sus archivos locales.",
          "**Quien pueda compilar** y quiera verificar el archivo fuente firmado de Apache."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Cuándo elegir otra opción",
        items: [
          "**Necesitas un instalador firmado y notarizado:** las descargas 0.4.0 para Mac y Windows no tienen firma de desarrollador.",
          "**Tienes un Mac Intel:** la compilación de Mac es solo para Apple Silicon.",
          "**Necesitas una interfaz en árabe:** no está entre los doce idiomas.",
          "**Quieres un proyecto Apache graduado:** Maka sigue en incubación."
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
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[OpenWork](/es/power-local-llm/openwork-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "App gratis, planes en la nube de pago / MIT más carpeta con licencia EE",
            "Diferencia principal": "Agente de escritorio basado en OpenCode, modelos locales vía Ollama"
          },
          {
            App: "[Goose](/es/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Agente de código y automatización bajo la Linux Foundation"
          },
          {
            App: "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Agente autónomo basado en Docker con interfaz web"
          }
        ],
        note: "Consulta las condiciones actuales en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Apache Maka es una publicación oficial de Apache?",
            a: "La publicación oficial es el archivo de código fuente firmado. El proyecto presenta los .dmg, .exe, los archivos de Linux y el paquete npm como compilaciones de conveniencia."
          },
          {
            q: "¿Por qué macOS no abre Maka?",
            a: "La app 0.4.0 no tiene firma Apple Developer ID ni notarización, así que Gatekeeper la bloquea por defecto. Comprueba la suma de verificación antes de saltarte el aviso; que coincida solo demuestra que es el archivo publicado, no que sea seguro."
          },
          {
            q: "¿Maka funciona en un Mac Intel?",
            a: "La versión 0.4.0 solo ofrece compilación de macOS para Apple Silicon."
          },
          {
            q: "¿Quién está detrás de Apache Maka?",
            a: "Lo desarrolla su comunidad como podling de Apache Incubator, patrocinado por el Incubator PMC; la Apache Software Foundation tiene su sede en Estados Unidos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Apache Maka encaja si buscas un espacio de trabajo de agentes gratuito y de código abierto, con sandbox del sistema y preajustes para modelos locales; su desarrollo es activo. Ten en cuenta las compilaciones sin firma para Mac y Windows y la incubación: pruébalo en una carpeta de prueba y, si necesitas un instalador firmado y notarizado, espera a una versión posterior."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de Apache Maka](https://maka.apache.org/en/) y [página de descargas](https://maka.apache.org/en/downloads/), consultadas el 1 de enero de 2027.",
          "[Repositorio apache/maka](https://github.com/apache/maka): README, [política de seguridad](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md), [notas del sandbox](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) y [código fuente 0.4.0](https://github.com/apache/maka/tree/v0.4.0-incubating).",
          "[Publicación v0.4.0-incubating](https://github.com/apache/maka/releases/tag/v0.4.0-incubating): archivos y sumas de comprobación.",
          "[Issue #7111](https://github.com/apache/maka/issues/7111) e [issue #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de OpenWork](/es/power-local-llm/openwork-review) — un agente de escritorio para tus archivos.",
          "[Análisis de Goose](/es/power-local-llm/goose-review) — un agente de código abierto bajo la Linux Foundation.",
          "[Análisis de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo basado en Docker.",
          "[Análisis de Ollama](/es/power-local-llm/ollama-review) — un servidor de modelos local que Maka puede usar.",
          "[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local."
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
    heroImage: "/images/apache-maka-review-hero-pt.webp",
    title: "Análise do Apache Maka: agentes de IA isolados e locais",
    seoTitle: "Análise do Apache Maka: agentes de IA isolados e locais",
    intro: "O Apache Maka é um espaço de trabalho de agentes de código aberto do Apache Incubator que roda no seu computador e pode usar modelos locais ou na nuvem. As versões de desktop 0.4.0 foram publicadas no GitHub em 31 de dezembro de 2026, enquanto a [página de downloads](https://maka.apache.org/en/downloads/) ainda indicava a 0.3.0 como lançamento oficial da Apache em 1º de janeiro de 2027. Esta análise se baseia no site do projeto, no repositório e nos arquivos publicados.",
    metaDescription: "Análise do Apache Maka: agentes de IA com sandbox do sistema, também com Ollama ou LM Studio. Instalação, requisitos, erros comuns e assinatura da 0.4.0.",
    twitterDescription: "Análise do Apache Maka: agentes de IA com sandbox do sistema, também com Ollama ou LM Studio. Instalação, requisitos, erros comuns e assinatura da 0.4.0.",
    audience: "Desenvolvedores e usuários técnicos que querem saber o que o Apache Maka 0.4.0 instala, como ele funciona com IA local e o que conferir antes de deixar um agente mexer nos arquivos.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Apache Maka",
    targetKeywords: [
      "apache maka análise",
      "apache maka baixar",
      "apache maka ollama",
      "espaço de agentes maka",
      "apache maka incubator",
      "maka agente baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**O Apache Maka dá aos agentes de IA um sandbox do sistema operacional no seu próprio computador, e eles podem usar modelos locais pelo Ollama ou LM Studio.** É gratuito sob Apache-2.0 para Mac, Windows e Linux; os downloads 0.4.0 para Mac e Windows não têm assinatura de desenvolvedor.",
    quickAnswerTop: {
      pt: {
        question: "O Apache Maka funciona com um modelo local?",
        answer: "Sim. O Apache Maka 0.4.0 traz predefinições para Ollama, LM Studio e LocalAI na sua máquina, ao lado de provedores em nuvem como Anthropic, OpenAI e Google.",
        bullets: [
          "Versões de desktop: macOS em Apple Silicon, Windows x64, Linux x64 e arm64.",
          "Gratuito sob a licença Apache 2.0.",
          "Um projeto do Apache Incubator, portanto ainda não totalmente endossado pela Apache Software Foundation.",
          "Versão de desktop mais recente 0.4.0, publicada no GitHub em 31 de dezembro de 2026."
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
        label: "Antes de instalar o Apache Maka",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Apache Maka?",
        anchor: "what-is-maka"
      },
      {
        label: "Baixar o Apache Maka",
        anchor: "get-it"
      },
      {
        label: "Instalar e configurar o Apache Maka",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Usar o Apache Maka com um modelo local",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Permissões e dados",
        anchor: "permissions"
      },
      {
        label: "Para quem é",
        anchor: "who-should-use"
      },
      {
        label: "Quando escolher outra opção",
        anchor: "who-should-not-use"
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
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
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
            text: "O Apache Maka é um ambiente de desktop e terminal em que agentes de IA trabalham nos seus arquivos seguindo regras de permissão, com o modelo que você escolher."
          },
          {
            type: "plain-terms",
            text: "Você instala, conecta um servidor de modelos local ou uma conta na nuvem, indica uma pasta ao agente e aprova o que ele pode fazer."
          }
        ],
        items: [
          "Seu ponto forte: um programa em segundo plano reúne a execução dos modelos, as permissões e o sandbox, então fechar a janela não encerra uma tarefa.",
          "Manutenção: as versões de desktop 0.4.0 são de 31 de dezembro de 2026 e os commits mais recentes do ramo principal, de 1º de janeiro de 2027.",
          "O código-fonte 0.4.0 inclui o assistente Baka e plugins de canal para Telegram, Slack, Discord, WeChat, Feishu e DingTalk.",
          "O lançamento oficial da Apache é um arquivo de código-fonte assinado; os instaladores de desktop são builds de conveniência."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste próprio: a PromptQuorum verificou as assinaturas dos instaladores 0.4.0 sem abri-los e não executou o Maka. Base: o [código-fonte 0.4.0](https://github.com/apache/maka/tree/v0.4.0-incubating) e os arquivos publicados, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Apache Maka",
        content: "**Confira a assinatura e o nível de sandbox antes de entregar arquivos reais a um agente.**",
        items: [
          "Assinatura: verificamos os [arquivos 0.4.0](https://github.com/apache/maka/releases/tag/v0.4.0-incubating) em 1º de janeiro de 2027 (codesign, spctl e stapler no macOS; cabeçalho PE do arquivo do Windows). O app para Mac tem apenas assinatura ad hoc, sem ticket de notarização, e o Gatekeeper o rejeita; o setup.exe do Windows não tem assinatura Authenticode. As somas de verificação conferiram com a lista publicada.",
          "Lançamento oficial: em 1º de janeiro de 2027 a [página de downloads](https://maka.apache.org/en/downloads/) apresentava o arquivo-fonte 0.3.0 como lançamento oficial da Apache.",
          "Limite conhecido: um [relato de usuário](https://github.com/apache/maka/issues/7111) em aberto descreve uma conversa que falha a cada mensagem após estourar o contexto se o resumo também falhar.",
          "Alternativas: [OpenWork](/pt/power-local-llm/openwork-review), [Goose](/pt/power-local-llm/goose-review) ou [Agent Zero](/pt/power-local-llm/agent-zero-review)."
        ],
        note: "Uma [proposta do projeto](https://github.com/apache/maka/issues/8316) ainda aberta prevê assinar e notarizar as builds noturnas do macOS; ela não muda os arquivos 0.4.0."
      },
      overview: {
        id: "what-is-maka",
        title: "O que é o Apache Maka?",
        content: [
          "**O Maka é um espaço de trabalho de agentes com um programa em segundo plano, escrito em Rust, que executa modelos, aplica permissões e registra cada execução em um banco SQLite local.** A janela de desktop e a interface de terminal se conectam a esse programa, então fechar a janela não encerra uma tarefa em andamento.",
          "O projeto é desenvolvido em [apache/maka](https://github.com/apache/maka) e está em incubação na Apache Software Foundation, que ainda não o endossou totalmente. Os apps de desktop usam interfaces nativas (AppKit no macOS, Direct2D no Windows, GTK4 no Linux) em vez de Electron."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Baixar o Apache Maka",
        content: [
          "**Os instaladores de desktop estão na [página de downloads](https://maka.apache.org/en/downloads/) e no GitHub Releases; não encontramos versão em loja de aplicativos.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Mac (Apple Silicon)",
            "Como obter": "[Maka-0.4.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-macos-arm64.dmg), cerca de 168 MB"
          },
          {
            "Opção": "Windows (x64)",
            "Como obter": "[Maka-0.4.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-windows-x64-setup.exe), instalação por usuário sem direitos de administrador"
          },
          {
            "Opção": "Linux (x64, arm64)",
            "Como obter": "[arquivos .tar.gz](https://github.com/apache/maka/releases/tag/v0.4.0-incubating), glibc 2.28 ou mais recente, executar ./maka/install.sh"
          },
          {
            "Opção": "Linha de comando",
            "Como obter": "npm install --global @maka-agent/cli"
          },
          {
            "Opção": "Site",
            "Como obter": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[política da Apache Software Foundation](https://privacy.apache.org/policies/privacy-policy-public.html), escrita para os sites da fundação"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "São builds de conveniência, não lançamentos oficiais da Apache. A situação da assinatura está descrita na seção antes da instalação."
      },
      setup: {
        id: "setup",
        title: "Instalar e configurar o Apache Maka",
        content: [
          "**Instale uma build, confira o arquivo, conecte um modelo e comece em uma pasta de teste.**"
        ],
        numberedItems: [
          "Baixe a build para o seu sistema no [lançamento 0.4.0](https://github.com/apache/maka/releases/tag/v0.4.0-incubating) ou instale a versão de linha de comando com `npm install --global @maka-agent/cli`.",
          "Compare o valor SHA-256 do arquivo com o `SHA256SUMS.txt` do mesmo lançamento.",
          "No Linux, descompacte o arquivo e execute `./maka/install.sh`.",
          "Inicie o Ollama ou o LM Studio e adicione-o como provedor no Maka.",
          "Abra uma pasta de teste, mantenha o sandbox ativo e leia cada pedido de permissão antes de aceitar."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**É preciso um Mac com Apple Silicon, um PC Windows x64 ou um sistema Linux x64 ou arm64; a memória depende do modelo.**"
        ],
        items: [
          "**macOS:** somente Apple Silicon (arm64); o .dmg tem cerca de 168 MB.",
          "**Windows:** x64; o arquivo de instalação tem cerca de 130 MB.",
          "**Linux:** x64 ou arm64 com glibc 2.28 ou mais recente.",
          "**Memória:** o README não informa um mínimo; um modelo local precisa de memória própria além do app."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Usar o Apache Maka com um modelo local",
        content: [
          "**O Maka não traz modelo: você conecta um servidor local ou um provedor na nuvem.**"
        ],
        numberedItems: [
          "Instale um servidor de modelos local como [Ollama](/pt/power-local-llm/ollama-review) ou [LM Studio](/pt/power-local-llm/lm-studio-review) e carregue um modelo com suporte a chamadas de ferramentas.",
          "No Maka, adicione o provedor Ollama ou LM Studio; as predefinições apontam para 127.0.0.1 e não pedem chave de API.",
          "Escolha o modelo e abra uma conversa em uma pasta de teste antes de usar arquivos reais.",
          "Confira o modo de sandbox da sessão antes de deixar o agente gravar arquivos ou executar comandos."
        ],
        note: "A memória necessária depende do modelo carregado; o projeto não publica um hardware mínimo."
      },
      features: {
        id: "features",
        title: "Recursos",
        content: [
          "**Sandbox, ferramentas de código e navegador, MCP e muitos provedores de modelos vêm embutidos.**"
        ],
        items: [
          "**Sandbox.** Os comandos são isolados com Seatbelt (macOS), bubblewrap (Linux) e Microsoft MXC (Windows), com listas de destinos de rede permitidos.",
          "**Código e navegador.** Os agentes executam JavaScript ou Python no Code Mode, controlam um navegador e, no macOS, aplicativos de desktop.",
          "**MCP e agentes externos.** O Maka se conecta a servidores MCP e pode controlar Claude Code, Codex e Antigravity instalados. Esses agentes externos rodam fora do sandbox do Maka, e uma conversa que você inicia com um deles tem acesso total por padrão.",
          "**Provedores.** O projeto informa mais de 70 provedores de modelos embutidos.",
          "**Idiomas da interface.** Doze idiomas, entre eles inglês, chinês, japonês, coreano, alemão, francês, espanhol e português do Brasil; o árabe não está incluído."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Editar um projeto:** aponte um agente para uma cópia de teste de uma pasta, peça uma alteração e revise o que ele escreveu.",
          "**Trabalho no terminal:** `maka` abre o ambiente no terminal e `maka desktop` abre o app.",
          "**Pesquisa no navegador:** deixe o agente ler páginas com a ferramenta de navegador e resumi-las em uma nota.",
          "**Canais de chat:** conecte um plugin de Telegram ou Slack para falar com o Baka pelo mensageiro."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar acesso total por comodidade:** esse nível desliga o sandbox.",
          "**Supor que servidores MCP estão isolados:** segundo a [política de segurança](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md), servidores MCP stdio rodam com a sua conta de usuário, fora do sandbox de arquivos da sessão.",
          "**Não configurar o sandbox no Windows:** se o MXC não estiver disponível, a [conta alternativa](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) precisa ser configurada com `maka sandbox setup`.",
          "**Confundir o instalador com o lançamento oficial:** o lançamento oficial da Apache é o arquivo-fonte assinado.",
          "**Manter conversas muito longas:** veja o [relato sobre estouro de contexto](https://github.com/apache/maka/issues/7111)."
        ]
      },
      permissions: {
        id: "permissions",
        title: "Permissões e dados",
        content: [
          "**O sandbox só protege enquanto está ativo.** O código-fonte define os níveis somente leitura, escrita na pasta de trabalho e acesso total; o acesso total remove o isolamento. Por padrão, uma nova conversa começa com escrita na pasta de trabalho. No acesso total, o Computer Use também pode agir em apps e no navegador e gravar o áudio do computador sem pedir nova permissão.",
          "A [política de segurança](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md) trata plugins e servidores MCP como extensões confiáveis. Com um provedor em nuvem, seus pedidos e o conteúdo de arquivos enviado pelo agente vão para esse provedor. O README e a política de segurança não dizem nada sobre telemetria."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Desenvolvedores** que querem um agente de código aberto com modelo de permissões e sabem avaliar um build sem assinatura.",
          "**Usuários de Ollama ou LM Studio** que buscam um agente para arquivos locais.",
          "**Quem consegue compilar** e quer verificar o arquivo-fonte assinado da Apache."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Quando escolher outra opção",
        items: [
          "**Você precisa de um instalador assinado e notarizado:** os downloads 0.4.0 para Mac e Windows não têm assinatura de desenvolvedor.",
          "**Você tem um Mac Intel:** a build para Mac é só para Apple Silicon.",
          "**Você precisa de interface em árabe:** ela não está entre os doze idiomas.",
          "**Você quer um projeto Apache graduado:** o Maka ainda está em incubação."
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
          "Principal diferença"
        ],
        rows: [
          {
            App: "[OpenWork](/pt/power-local-llm/openwork-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "App grátis, planos em nuvem pagos / MIT mais pasta com licença EE",
            "Principal diferença": "Agente de desktop baseado no OpenCode, modelos locais via Ollama"
          },
          {
            App: "[Goose](/pt/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Agente para código e automação sob a Linux Foundation"
          },
          {
            App: "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente autônomo baseado em Docker com interface web"
          }
        ],
        note: "Confira as condições atuais na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Apache Maka é um lançamento oficial da Apache?",
            a: "O lançamento oficial é o arquivo de código-fonte assinado. O projeto apresenta os arquivos .dmg, .exe, os pacotes Linux e o pacote npm como builds de conveniência."
          },
          {
            q: "Por que o macOS não abre o Maka?",
            a: "O app 0.4.0 não tem assinatura Apple Developer ID nem notarização, então o Gatekeeper o bloqueia por padrão. Confira a soma de verificação antes de ignorar o aviso; a coincidência só mostra que é o arquivo publicado, não que ele seja seguro."
          },
          {
            q: "O Maka roda em Mac Intel?",
            a: "A versão 0.4.0 lista apenas build de macOS para Apple Silicon."
          },
          {
            q: "Quem está por trás do Apache Maka?",
            a: "Ele é desenvolvido pela comunidade como podling do Apache Incubator, patrocinado pelo Incubator PMC; a Apache Software Foundation tem sede nos Estados Unidos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Apache Maka serve bem para quem quer um espaço de trabalho de agentes gratuito e de código aberto, com sandbox do sistema e predefinições para modelos locais; o desenvolvimento é ativo. Leve em conta as builds sem assinatura para Mac e Windows e o status de incubação: experimente em uma pasta de teste e, se precisar de um instalador assinado e notarizado, espere uma versão posterior."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Apache Maka](https://maka.apache.org/en/) e [página de downloads](https://maka.apache.org/en/downloads/), lidos em 1º de janeiro de 2027.",
          "[Repositório apache/maka](https://github.com/apache/maka): README, [política de segurança](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md), [notas do sandbox](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) e [código-fonte 0.4.0](https://github.com/apache/maka/tree/v0.4.0-incubating).",
          "[Lançamento v0.4.0-incubating](https://github.com/apache/maka/releases/tag/v0.4.0-incubating): arquivos e somas de verificação.",
          "[Issue #7111](https://github.com/apache/maka/issues/7111) e [issue #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do OpenWork](/pt/power-local-llm/openwork-review) — um agente de desktop para seus arquivos.",
          "[Análise do Goose](/pt/power-local-llm/goose-review) — um agente de código aberto sob a Linux Foundation.",
          "[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo baseado em Docker.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um servidor de modelos local que o Maka usa.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    heroImage: "/images/apache-maka-review-hero-ja.webp",
    title: "Apache Makaレビュー：サンドボックスAIエージェント",
    seoTitle: "Apache Makaレビュー：サンドボックスAIエージェント",
    intro: "Apache Makaは、Apache Incubatorのオープンソースのエージェント作業環境で、手元のPCで動き、ローカルモデルもクラウドモデルも使えます。0.4.0のデスクトップ版は2026年12月31日にGitHubで公開されました。一方、2027年1月1日時点の[ダウンロードページ](https://maka.apache.org/en/downloads/)では、公式のApacheリリースは0.3.0のままでした。本レビューはプロジェクトのサイト、リポジトリ、公開ファイルに基づきます。",
    metaDescription: "Apache Makaレビュー。OSのサンドボックスを備えたAIエージェント環境で、OllamaやLM Studioのローカルモデルにも対応。導入手順、動作環境、0.4.0の署名状況を解説。",
    twitterDescription: "Apache Makaレビュー。OSのサンドボックスを備えたAIエージェント環境で、OllamaやLM Studioのローカルモデルにも対応。導入手順、動作環境、0.4.0の署名状況を解説。",
    audience: "Apache Maka 0.4.0が何をインストールするか、ローカルAIとどう連携するか、エージェントにファイル操作を任せる前に何を確認すべきかを知りたい開発者と技術に詳しい方。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Apache Maka レビュー",
    targetKeywords: [
      "apache maka レビュー",
      "apache maka ダウンロード",
      "apache maka ollama",
      "maka エージェント",
      "apache maka incubator",
      "maka baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Makaは、手元のPCでAIエージェントをOSのサンドボックスに入れて動かせ、OllamaやLM Studio経由のローカルモデルも使えます。** Apache-2.0のもとで無料で、Mac・Windows・Linuxに対応します。0.4.0のMac版とWindows版には開発者署名がありません。",
    quickAnswerTop: {
      ja: {
        question: "Apache Makaはローカルモデルで使えますか？",
        answer: "使えます。Apache Maka 0.4.0には、Anthropic・OpenAI・Googleなどのクラウド各社に加え、手元で動くOllama、LM Studio、LocalAIの設定があらかじめ用意されています。",
        bullets: [
          "デスクトップ版：Apple SiliconのmacOS、Windows x64、Linux x64とarm64。",
          "Apache License 2.0のもとで無料。",
          "Apache Incubatorのプロジェクトで、Apache Software Foundationによる全面的な承認はまだです。",
          "最新のデスクトップ版は0.4.0（2026年12月31日にGitHubで公開）。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer"
      },
      {
        label: "Apache Makaをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Apache Makaとは",
        anchor: "what-is-maka"
      },
      {
        label: "Apache Makaの入手方法",
        anchor: "get-it"
      },
      {
        label: "Apache Makaの導入手順",
        anchor: "setup"
      },
      {
        label: "動作環境",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデルで使う手順",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "権限とデータ",
        anchor: "permissions"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "ほかを選んだほうがよい人",
        anchor: "who-should-not-use"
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
        label: "出典",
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
            text: "Apache Makaは、選んだモデルを使うAIエージェントが権限ルールのもとでファイルを操作する、デスクトップとターミナル向けの作業環境です。"
          },
          {
            type: "plain-terms",
            text: "インストールして、ローカルのモデルサーバーかクラウドのアカウントをつなぎ、フォルダーを指定して、エージェントの操作を承認して使います。"
          }
        ],
        items: [
          "強みは、バックグラウンドのプログラムがモデル実行・権限・サンドボックスをまとめて管理するため、ウィンドウを閉じても作業が終了しないことです。",
          "開発状況：0.4.0のデスクトップ版は2026年12月31日付、メインブランチの最新コミットは2027年1月1日付です。",
          "0.4.0のソースコードには、アシスタントのBakaと、Telegram、Slack、Discord、WeChat、Feishu、DingTalk向けのチャンネルプラグインが含まれます。",
          "公式のApacheリリースは署名付きのソースアーカイブで、デスクトップ版インストーラーは利便性のためのビルドです。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では試していません。PromptQuorumは0.4.0のインストーラーの署名を起動せずに確認しただけで、Makaは実行していません。根拠は2027年1月1日に読んだ[0.4.0のソースコード](https://github.com/apache/maka/tree/v0.4.0-incubating)と公開ファイルです。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Apache Makaをインストールする前に",
        content: "**エージェントに実際のファイルを渡す前に、署名状況とサンドボックスのレベルを確認してください。**",
        items: [
          "署名：2027年1月1日に[0.4.0の配布ファイル](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)を確認しました（macOSのcodesign・spctl・stapler、WindowsファイルのPEヘッダー）。Mac版はアドホック署名のみで公証チケットがなく、Gatekeeperに拒否されます。Windowsのsetup.exeにはAuthenticode署名がありません。ダウンロードのチェックサムは公開されている一覧と一致しました。",
          "公式リリース：2027年1月1日時点の[ダウンロードページ](https://maka.apache.org/en/downloads/)では、0.3.0のソースアーカイブが公式のApacheリリースとして掲載されていました。",
          "既知の制限：未解決の[ユーザー報告](https://github.com/apache/maka/issues/7111)には、コンテキストがあふれたあと要約のリクエストも失敗すると、会話が毎回エラーになるとあります。",
          "代替候補：[OpenWork](/ja/power-local-llm/openwork-review)、[Goose](/ja/power-local-llm/goose-review)、[Agent Zero](/ja/power-local-llm/agent-zero-review)。"
        ],
        note: "macOSのナイトリービルドに署名と公証を行う[プロジェクトの提案](https://github.com/apache/maka/issues/8316)が未解決のまま出ています。0.4.0のファイルには影響しません。"
      },
      overview: {
        id: "what-is-maka",
        title: "Apache Makaとは",
        content: [
          "**Makaは、Rustで書かれたバックグラウンドプログラムを持つエージェント作業環境です。このプログラムがモデルを実行し、権限を適用し、各実行をローカルのSQLiteデータベースに記録します。** デスクトップ画面とターミナル画面はこのプログラムに接続するため、ウィンドウを閉じても実行中の作業は終了しません。",
          "開発は[apache/maka](https://github.com/apache/maka)で行われており、Apache Software Foundationでインキュベーション中です。つまり財団の全面的な承認はまだありません。デスクトップ版はElectronではなく、各OSのネイティブUI（macOSはAppKit、WindowsはDirect2D、LinuxはGTK4）を使います。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "Apache Makaの入手方法",
        content: [
          "**デスクトップ版は[ダウンロードページ](https://maka.apache.org/en/downloads/)とGitHub Releasesで配布されています。アプリストア版は見つかりませんでした。**"
        ],
        columns: [
          "種類",
          "入手方法"
        ],
        rows: [
          {
            "種類": "Mac（Apple Silicon）",
            "入手方法": "[Maka-0.4.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-macos-arm64.dmg)、約168 MB"
          },
          {
            "種類": "Windows（x64）",
            "入手方法": "[Maka-0.4.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-windows-x64-setup.exe)、管理者権限なしでユーザー単位にインストール"
          },
          {
            "種類": "Linux（x64、arm64）",
            "入手方法": "[.tar.gzアーカイブ](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)、glibc 2.28以降、./maka/install.shを実行"
          },
          {
            "種類": "コマンドライン",
            "入手方法": "npm install --global @maka-agent/cli"
          },
          {
            "種類": "公式サイト",
            "入手方法": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            "種類": "プライバシーポリシー",
            "入手方法": "[Apache Software Foundationのポリシー](https://privacy.apache.org/policies/privacy-policy-public.html)（財団のサイト向け）"
          },
          {
            "種類": "ソースコード",
            "入手方法": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "これらは利便性のためのビルドで、公式のApacheリリースではありません。署名状況はインストール前の項目で説明しています。"
      },
      setup: {
        id: "setup",
        title: "Apache Makaの導入手順",
        content: [
          "**ビルドを入れ、ファイルを確認し、モデルを接続して、テスト用フォルダーから始めます。**"
        ],
        numberedItems: [
          "[0.4.0のリリース](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)から自分のOS向けのビルドをダウンロードするか、`npm install --global @maka-agent/cli`でコマンドライン版を入れます。",
          "ファイルのSHA-256値を、同じリリースの`SHA256SUMS.txt`と照合します。",
          "Linuxではアーカイブを展開し、`./maka/install.sh`を実行します。",
          "OllamaかLM Studioを起動し、Makaのプロバイダーに追加します。",
          "テスト用フォルダーを開き、サンドボックスを有効にしたまま、承認の依頼を一つずつ読んでから許可します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "動作環境",
        content: [
          "**Apple SiliconのMac、Windows x64のPC、またはx64・arm64のLinuxが必要です。必要なメモリはモデルで決まります。**"
        ],
        items: [
          "**macOS：** Apple Silicon（arm64）のみ。.dmgは約168 MBです。",
          "**Windows：** x64。セットアップファイルは約130 MBです。",
          "**Linux：** x64またはarm64、glibc 2.28以降。",
          "**メモリ：** READMEに最低容量の記載はありません。ローカルモデルにはアプリとは別にメモリが必要です。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルで使う手順",
        content: [
          "**Makaにモデルは同梱されていません。ローカルサーバーかクラウド事業者を接続します。**"
        ],
        numberedItems: [
          "[Ollama](/ja/power-local-llm/ollama-review)や[LM Studio](/ja/power-local-llm/lm-studio-review)などのローカルモデルサーバーを入れ、ツール呼び出しに対応するモデルを読み込みます。",
          "MakaでOllamaまたはLM Studioの接続先を追加します。初期設定は127.0.0.1を指し、APIキーは不要です。",
          "モデルを選び、実際のファイルを使う前にテスト用フォルダーでチャットを始めます。",
          "エージェントにファイル書き込みやコマンド実行を許可する前に、セッションのサンドボックス設定を確認します。"
        ],
        note: "必要なメモリは読み込むモデルによって変わり、プロジェクトは最低ハードウェア要件を公表していません。"
      },
      features: {
        id: "features",
        title: "主な機能",
        content: [
          "**サンドボックス、コードとブラウザーのツール、MCP、多数のモデルプロバイダーを内蔵しています。**"
        ],
        items: [
          "**サンドボックス。** コマンドはSeatbelt（macOS）、bubblewrap（Linux）、Microsoft MXC（Windows）で隔離され、外向き通信の許可リストもあります。",
          "**コードとブラウザー。** エージェントはCode ModeでJavaScriptやPythonを実行し、ブラウザーを操作し、macOSではデスクトップアプリも操作できます。",
          "**MCPと外部エージェント。** MCPサーバーに接続でき、インストール済みのClaude Code、Codex、Antigravityを操作できます。これらの外部エージェントはMakaのサンドボックスの外で動き、ユーザーが始めるチャットは既定でフルアクセスになります。",
          "**プロバイダー。** プロジェクトは70を超えるモデルプロバイダーを内蔵していると説明しています。",
          "**表示言語。** 英語、中国語、日本語、韓国語、ドイツ語、フランス語、スペイン語、ブラジルポルトガル語など12言語で、アラビア語はありません。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**プロジェクトの編集：** フォルダーのテスト用コピーをエージェントに指定し、変更を一つ依頼して、書かれた内容を確認します。",
          "**ターミナルでの作業：** `maka`でターミナル版を開き、`maka desktop`でアプリを起動します。",
          "**ブラウザーでの調査：** ブラウザーツールでページを読ませ、メモにまとめさせます。",
          "**チャット連携：** TelegramやSlackのプラグインをつなぐと、メッセンジャーからBakaを呼び出せます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**手軽さを理由にフルアクセスを使う：** このレベルではサンドボックスが無効になります。",
          "**MCPサーバーも隔離されていると思い込む：** [セキュリティポリシー](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md)によると、stdioのMCPサーバーはセッションのファイルシステム用サンドボックスの外で、あなたのユーザー権限で動きます。",
          "**Windowsのサンドボックス設定を省く：** MXCが使えない場合、[代替アカウント](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox)を`maka sandbox setup`で設定する必要があります。",
          "**インストーラーを公式リリースと取り違える：** 公式のApacheリリースは署名付きソースアーカイブです。",
          "**非常に長い会話を続ける：** [コンテキストあふれの報告](https://github.com/apache/maka/issues/7111)を確認してください。"
        ]
      },
      permissions: {
        id: "permissions",
        title: "権限とデータ",
        content: [
          "**サンドボックスは有効な間だけ保護します。** ソースコードには読み取り専用、作業フォルダーへの書き込み、フルアクセスの各レベルがあり、フルアクセスでは隔離がなくなります。新しいチャットは既定で作業フォルダーへの書き込みで始まります。フルアクセスではさらに、Computer Useが追加の許可なしにアプリやブラウザーを操作し、コンピューターの音声を録音できます。",
          "[セキュリティポリシー](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md)は、プラグインとMCPサーバーを信頼する拡張機能として扱います。クラウドのプロバイダーを使うと、入力内容とエージェントが送るファイルの中身はそのプロバイダーに渡ります。READMEとセキュリティポリシーには、テレメトリーに関する記述がありません。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "権限の仕組みを持つオープンソースのエージェントを求め、署名のないビルドを自分で判断できる**開発者**。",
          "ローカルのファイル向けエージェントを探している**OllamaやLM Studioの利用者**。",
          "**ソースからビルドでき**、Apacheの署名付きソースを検証したい人。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ほかを選んだほうがよい人",
        items: [
          "**署名・公証済みのインストーラーが必要な人：** 0.4.0のMac版とWindows版には開発者署名がありません。",
          "**Intel Macを使っている人：** Mac版はApple Silicon専用です。",
          "**アラビア語の画面が必要な人：** 12言語に含まれていません。",
          "**インキュベーションを卒業したApacheプロジェクトを求める人：** Makaはまだインキュベーション中です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenWork](/ja/power-local-llm/openwork-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "デスクトップ版は無料、クラウドは有料／MITとEEライセンスのフォルダー",
            "主な違い": "OpenCodeベースのデスクトップエージェント。Ollamaでローカルモデル"
          },
          {
            "アプリ": "[Goose](/ja/power-local-llm/goose-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "Linux Foundation傘下のコーディング・自動化エージェント"
          },
          {
            "アプリ": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Web画面を持つDockerベースの自律エージェント"
          }
        ],
        note: "最新の条件は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Apache Makaは公式のApacheリリースですか？",
            a: "公式なのは署名付きのソースアーカイブです。.dmg、.exe、Linux版のアーカイブ、npmパッケージは、利便性のためのビルドとプロジェクトが明記しています。"
          },
          {
            q: "macOSでMakaが開けないのはなぜですか？",
            a: "0.4.0のアプリにはApple Developer IDの署名も公証もないため、Gatekeeperが標準でブロックします。解除する前にチェックサムを確認してください。一致は公開されたファイルと同じことを示すだけで、安全の保証ではありません。"
          },
          {
            q: "Intel Macで動きますか？",
            a: "0.4.0のリリースにあるmacOS版はApple Silicon向けだけです。"
          },
          {
            q: "Apache Makaは誰が開発していますか？",
            a: "Apache Incubatorのポッドリングとしてコミュニティが開発し、Incubator PMCが支援しています。Apache Software Foundationの所在地は米国です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Apache Makaは、OSのサンドボックスとローカルモデル用の設定を備えた無料のオープンソースのエージェント環境を探している人に向いており、開発も活発です。Mac版とWindows版が未署名であることとインキュベーション中であることを考慮し、まずテスト用フォルダーで試してください。署名と公証のあるインストーラーが必要なら、今後のバージョンを待ちましょう。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Apache Makaの公式サイト](https://maka.apache.org/en/)と[ダウンロードページ](https://maka.apache.org/en/downloads/)、2027年1月1日閲覧。",
          "[apache/makaリポジトリ](https://github.com/apache/maka)：README、[セキュリティポリシー](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md)、[サンドボックスの説明](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox)、[0.4.0のソースコード](https://github.com/apache/maka/tree/v0.4.0-incubating)。",
          "[リリースv0.4.0-incubating](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)：配布ファイルとチェックサム。",
          "[Issue #7111](https://github.com/apache/maka/issues/7111)と[Issue #8316](https://github.com/apache/maka/issues/8316)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenWorkレビュー](/ja/power-local-llm/openwork-review) — ファイル向けのデスクトップエージェント。",
          "[Gooseレビュー](/ja/power-local-llm/goose-review) — Linux Foundation傘下のオープンソースエージェント。",
          "[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — Dockerベースの自律エージェント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Makaで使えるローカルモデルサーバー。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログ。"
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
    heroImage: "/images/apache-maka-review-hero-zh.webp",
    title: "Apache Maka 评测：带沙箱的本地 AI 智能体工作区",
    seoTitle: "Apache Maka 评测：带沙箱的本地 AI 智能体工作区",
    intro: "Apache Maka 是 Apache 孵化器中的开源智能体工作区，在你自己的电脑上运行，可使用本地或云端模型。0.4.0 桌面版于 2026 年 12 月 31 日发布在 GitHub，而 2027 年 1 月 1 日时，[下载页面](https://maka.apache.org/en/downloads/)仍把 0.3.0 列为官方 Apache 发布版。本评测依据项目网站、代码仓库和发布文件。",
    metaDescription: "Apache Maka 评测：AI 智能体在操作系统沙箱中运行，也支持 Ollama 或 LM Studio 本地模型。本文介绍安装步骤、硬件要求、常见错误以及 0.4.0 版的签名状态。",
    twitterDescription: "Apache Maka 评测：AI 智能体在操作系统沙箱中运行，也支持 Ollama 或 LM Studio 本地模型。本文介绍安装步骤、硬件要求、常见错误以及 0.4.0 版的签名状态。",
    audience: "想了解 Apache Maka 0.4.0 安装了什么、如何接入本地 AI，以及让智能体操作文件前应检查什么的开发者和技术用户。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Apache Maka 评测",
    targetKeywords: [
      "apache maka 评测",
      "apache maka 下载",
      "apache maka ollama",
      "maka 智能体工作区",
      "apache maka 孵化",
      "maka baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka 让 AI 智能体在你自己电脑上的操作系统沙箱中工作，并可通过 Ollama 或 LM Studio 使用本地模型。** 它以 Apache-2.0 许可证免费提供，支持 Mac、Windows 和 Linux；0.4.0 的 Mac 与 Windows 安装文件没有开发者签名。",
    quickAnswerTop: {
      zh: {
        question: "Apache Maka 能用本地模型吗？",
        answer: "可以。Apache Maka 0.4.0 内置了本机上的 Ollama、LM Studio 和 LocalAI 预设，同时也支持 Anthropic、OpenAI、Google 等云端服务商。",
        bullets: [
          "桌面版：Apple Silicon 的 macOS、Windows x64、Linux x64 与 arm64。",
          "依据 Apache License 2.0 免费使用。",
          "属于 Apache 孵化器项目，尚未获得 Apache 软件基金会的完全认可。",
          "最新桌面版 0.4.0，于 2026 年 12 月 31 日发布在 GitHub。"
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
        label: "安装 Apache Maka 之前",
        anchor: "before-you-install"
      },
      {
        label: "Apache Maka 是什么？",
        anchor: "what-is-maka"
      },
      {
        label: "获取 Apache Maka",
        anchor: "get-it"
      },
      {
        label: "Apache Maka 安装与设置",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "用本地模型运行 Apache Maka",
        anchor: "local-models"
      },
      {
        label: "功能",
        anchor: "features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "权限与数据",
        anchor: "permissions"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "哪些人应另选工具",
        anchor: "who-should-not-use"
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
        label: "资料来源",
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
            text: "Apache Maka 是一个桌面与终端工作区，AI 智能体使用您选择的模型，按权限规则处理您的文件。"
          },
          {
            type: "plain-terms",
            text: "安装后连接本地模型服务器或云端账户，指定一个文件夹，再批准智能体可以执行的操作。"
          }
        ],
        items: [
          "它的长处：一个后台程序统一负责模型运行、权限和沙箱，因此关闭窗口不会中断任务。",
          "维护情况：0.4.0 桌面版日期为 2026 年 12 月 31 日，主分支最新提交为 2027 年 1 月 1 日。",
          "0.4.0 源代码包含 Baka 助手，以及 Telegram、Slack、Discord、WeChat、飞书和钉钉的频道插件。",
          "官方 Apache 发布版是带签名的源代码压缩包；桌面安装包属于便利构建。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机试用：PromptQuorum 仅在不启动的情况下检查了 0.4.0 安装包的签名，没有运行过 Maka。依据为 2027 年 1 月 1 日阅读的 [0.4.0 源代码](https://github.com/apache/maka/tree/v0.4.0-incubating)和发布文件。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Apache Maka 之前",
        content: "**在把真实文件交给智能体之前，请先确认签名状态和沙箱级别。**",
        items: [
          "签名：我们于 2027 年 1 月 1 日检查了 [0.4.0 的文件](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)（macOS 的 codesign、spctl 和 stapler；Windows 文件的 PE 头）。Mac 应用仅有临时（ad-hoc）签名，没有公证票据，Gatekeeper 会拒绝运行；Windows 的 setup.exe 没有 Authenticode 签名。下载文件的校验和与公布的列表一致。",
          "官方发布：2027 年 1 月 1 日时，[下载页面](https://maka.apache.org/en/downloads/)仍将 0.3.0 源代码包列为官方 Apache 发布版。",
          "已知限制：一条尚未关闭的[用户报告](https://github.com/apache/maka/issues/7111)描述，上下文溢出后如果摘要请求也失败，之后每一轮对话都会出错。",
          "替代方案：[OpenWork](/zh/power-local-llm/openwork-review)、[Goose](/zh/power-local-llm/goose-review) 或 [Agent Zero](/zh/power-local-llm/agent-zero-review)。"
        ],
        note: "项目中有一项尚未关闭的[提案](https://github.com/apache/maka/issues/8316)，计划为 macOS 每夜构建签名并公证；它不会改变 0.4.0 的文件。"
      },
      overview: {
        id: "what-is-maka",
        title: "Apache Maka 是什么？",
        content: [
          "**Maka 是一个带后台程序的智能体工作区，后台程序用 Rust 编写，负责运行模型、执行权限控制，并把每次运行记录在本地 SQLite 数据库中。** 桌面窗口和终端界面都连接到该后台程序，因此关闭窗口不会结束正在进行的任务。",
          "项目在 [apache/maka](https://github.com/apache/maka) 开发，目前处于 Apache 软件基金会孵化阶段，也就是说基金会尚未完全认可它。桌面应用使用各系统原生界面（macOS 用 AppKit，Windows 用 Direct2D，Linux 用 GTK4），而非 Electron。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Apache Maka",
        content: [
          "**桌面安装包见[下载页面](https://maka.apache.org/en/downloads/)和 GitHub Releases；我们没有找到应用商店版本。**"
        ],
        columns: [
          "方式",
          "获取途径"
        ],
        rows: [
          {
            "方式": "Mac（Apple Silicon）",
            "获取途径": "[Maka-0.4.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-macos-arm64.dmg)，约 168 MB"
          },
          {
            "方式": "Windows（x64）",
            "获取途径": "[Maka-0.4.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-windows-x64-setup.exe)，按用户安装，无需管理员权限"
          },
          {
            "方式": "Linux（x64、arm64）",
            "获取途径": "[.tar.gz 压缩包](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)，需 glibc 2.28 及以上，运行 ./maka/install.sh"
          },
          {
            "方式": "命令行",
            "获取途径": "npm install --global @maka-agent/cli"
          },
          {
            "方式": "官网",
            "获取途径": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[Apache 软件基金会隐私政策](https://privacy.apache.org/policies/privacy-policy-public.html)（针对基金会网站）"
          },
          {
            "方式": "源代码",
            "获取途径": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "这些是便利构建，并非官方 Apache 发布版。签名状态见“安装之前”部分。"
      },
      setup: {
        id: "setup",
        title: "Apache Maka 安装与设置",
        content: [
          "**安装构建版本，核对文件，连接模型，然后从测试文件夹开始。**"
        ],
        numberedItems: [
          "从 [0.4.0 发布页](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)下载适合你系统的构建，或用 `npm install --global @maka-agent/cli` 安装命令行版。",
          "将文件的 SHA-256 值与同一发布中的 `SHA256SUMS.txt` 比对。",
          "在 Linux 上解压后运行 `./maka/install.sh`。",
          "启动 Ollama 或 LM Studio，然后在 Maka 中把它添加为服务商。",
          "打开测试文件夹，保持沙箱开启，每个授权请求读过再同意。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**需要 Apple Silicon Mac、Windows x64 电脑，或 x64、arm64 的 Linux 系统；所需内存取决于模型。**"
        ],
        items: [
          "**macOS：**仅支持 Apple Silicon（arm64）；.dmg 约 168 MB。",
          "**Windows：**x64；安装文件约 130 MB。",
          "**Linux：**x64 或 arm64，glibc 2.28 或更高版本。",
          "**内存：**README 未给出最低内存要求；本地模型还需要应用之外的内存。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "用本地模型运行 Apache Maka",
        content: [
          "**Maka 不附带模型：需要连接本地服务器或云端提供商。**"
        ],
        numberedItems: [
          "安装 [Ollama](/zh/power-local-llm/ollama-review) 或 [LM Studio](/zh/power-local-llm/lm-studio-review) 等本地模型服务器，并加载支持工具调用的模型。",
          "在 Maka 中添加 Ollama 或 LM Studio 提供商；预设地址为 127.0.0.1，无需 API 密钥。",
          "选择模型，先在测试文件夹中开始对话，再处理真实项目文件。",
          "在允许智能体写文件或执行命令之前，检查会话的沙箱模式。"
        ],
        note: "所需内存取决于所加载的模型；项目没有公布最低硬件要求。"
      },
      features: {
        id: "features",
        title: "功能",
        content: [
          "**内置沙箱、代码与浏览器工具、MCP 和众多模型服务商。**"
        ],
        items: [
          "**沙箱。**命令通过 Seatbelt（macOS）、bubblewrap（Linux）和 Microsoft MXC（Windows）隔离，并有出站网络允许列表。",
          "**代码与浏览器。**智能体可在 Code Mode 中运行 JavaScript 或 Python、控制浏览器，在 macOS 上还能操作桌面应用。",
          "**MCP 与外部智能体。**Maka 可连接 MCP 服务器，并可驱动已安装的 Claude Code、Codex 和 Antigravity。这些外部智能体在 Maka 沙箱之外运行，由你发起的对话默认拥有完全访问权限。",
          "**服务商。**项目称内置 70 多个模型服务商。",
          "**界面语言。**共十二种语言，包括英语、中文、日语、韩语、德语、法语、西班牙语和巴西葡萄牙语；不含阿拉伯语。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**修改项目：**让智能体处理一个文件夹的测试副本，提出一项修改要求，再检查它写入的内容。",
          "**终端工作：**运行 `maka` 打开终端工作台，`maka desktop` 打开应用。",
          "**浏览器调研：**让智能体用浏览器工具阅读网页并整理成笔记。",
          "**聊天渠道：**接入 Telegram 或 Slack 插件，即可在聊天软件里呼叫 Baka。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**图方便开启完全访问：**该级别会关闭沙箱。",
          "**以为 MCP 服务器也被隔离：**[安全政策](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md)指出，stdio MCP 服务器以你的用户账户运行，不受会话文件系统沙箱限制。",
          "**跳过 Windows 沙箱配置：**如果 MXC 不可用，需要用 `maka sandbox setup` 配置[备用账户](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox)。",
          "**把安装包当作官方发布版：**官方 Apache 发布版是带签名的源代码包。",
          "**进行超长对话：**请查看这条[上下文溢出报告](https://github.com/apache/maka/issues/7111)。"
        ]
      },
      permissions: {
        id: "permissions",
        title: "权限与数据",
        content: [
          "**沙箱只在开启时提供保护。**源代码定义了只读、工作区写入和完全访问三个级别；完全访问会取消隔离。新对话默认以工作区写入级别开始。在完全访问级别下，Computer Use 还可以无需再次授权就操作应用和浏览器，并录制电脑声音。",
          "[安全政策](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md)把插件和 MCP 服务器视为受信任的扩展。使用云端服务商时，你的提示词和智能体发送的文件内容会传给该服务商。README 和安全政策没有关于遥测的说明。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "希望使用带权限模型的开源智能体、且能自行判断未签名构建的**开发者**。",
          "想要处理本地文件智能体的 **Ollama 或 LM Studio 用户**。",
          "**能够自行编译**并愿意验证 Apache 签名源码包的人。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "哪些人应另选工具",
        items: [
          "**需要带签名和公证的安装包：**0.4.0 的 Mac 与 Windows 下载没有开发者签名。",
          "**使用 Intel Mac：**Mac 版仅支持 Apple Silicon。",
          "**需要阿拉伯语界面：**十二种语言中不包含它。",
          "**需要已毕业的 Apache 项目：**Maka 仍在孵化中。"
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
            "应用": "[OpenWork](/zh/power-local-llm/openwork-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "桌面版免费，云端方案收费 / MIT 加 EE 许可目录",
            "主要区别": "基于 OpenCode 的桌面智能体，可经 Ollama 使用本地模型"
          },
          {
            "应用": "[Goose](/zh/power-local-llm/goose-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "Linux 基金会旗下的编程与自动化智能体"
          },
          {
            "应用": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "基于 Docker、带网页界面的自主智能体"
          }
        ],
        note: "请在各项目页面查看当前条款。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Apache Maka 是官方 Apache 发布版吗？",
            a: "官方发布版是带签名的源代码包。项目把 .dmg、.exe、Linux 压缩包和 npm 包标注为便利构建。"
          },
          {
            q: "为什么 macOS 打不开 Maka？",
            a: "0.4.0 应用没有 Apple Developer ID 签名和公证，因此 Gatekeeper 默认拦截。绕过之前请先核对校验和；一致只说明文件就是公布的那个，并不代表安全。"
          },
          {
            q: "Intel Mac 能运行吗？",
            a: "0.4.0 只提供面向 Apple Silicon 的 macOS 构建。"
          },
          {
            q: "谁在开发 Apache Maka？",
            a: "它由社区以 Apache 孵化器项目的形式开发，由孵化器 PMC 支持；Apache 软件基金会位于美国。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想要一个免费开源、带操作系统沙箱和本地模型预设的智能体工作区，Apache Maka 值得考虑，其开发也很活跃。请权衡 Mac 和 Windows 构建未签名以及仍在孵化这两点：先用测试文件夹试用；如果必须要带签名和公证的安装包，请等后续版本。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[Apache Maka 官网](https://maka.apache.org/en/)与[下载页面](https://maka.apache.org/en/downloads/)，2027 年 1 月 1 日阅读。",
          "[apache/maka 仓库](https://github.com/apache/maka)：README、[安全政策](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md)、[沙箱说明](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox)和 [0.4.0 源代码](https://github.com/apache/maka/tree/v0.4.0-incubating)。",
          "[发布版 v0.4.0-incubating](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)：文件与校验和。",
          "[Issue #7111](https://github.com/apache/maka/issues/7111) 与 [Issue #8316](https://github.com/apache/maka/issues/8316)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenWork 评测](/zh/power-local-llm/openwork-review) — 处理本地文件的桌面智能体。",
          "[Goose 评测](/zh/power-local-llm/goose-review) — Linux 基金会旗下的开源智能体。",
          "[Agent Zero 评测](/zh/power-local-llm/agent-zero-review) — 基于 Docker 的自主智能体。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Maka 可接入的本地模型服务器。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具清单。"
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
    heroImage: "/images/apache-maka-review-hero-ar.webp",
    title: "مراجعة Apache Maka: وكلاء ذكاء اصطناعي بعزل محلي",
    seoTitle: "مراجعة Apache Maka: وكلاء ذكاء اصطناعي بعزل محلي",
    intro: "Apache Maka مساحة عمل مفتوحة المصدر للوكلاء ضمن Apache Incubator تعمل على جهازك ويمكنها استخدام نماذج محلية أو سحابية. نُشرت إصدارات سطح المكتب 0.4.0 على GitHub في 31 ديسمبر 2026، بينما ظلت [صفحة التنزيل](https://maka.apache.org/en/downloads/) تعرض 0.3.0 إصدارًا رسميًا من Apache في 1 يناير 2027. تستند هذه المراجعة إلى موقع المشروع ومستودعه وملفات الإصدار.",
    metaDescription: "مراجعة Apache Maka: وكلاء ذكاء اصطناعي داخل عزل على مستوى نظام التشغيل، مع دعم Ollama أو LM Studio. خطوات الإعداد والمتطلبات وتوقيع الإصدار 0.4.0.",
    twitterDescription: "مراجعة Apache Maka: وكلاء ذكاء اصطناعي داخل عزل على مستوى نظام التشغيل، مع دعم Ollama أو LM Studio. خطوات الإعداد والمتطلبات وتوقيع الإصدار 0.4.0.",
    audience: "للمطوّرين والمستخدمين التقنيين الذين يريدون معرفة ما يثبّته Apache Maka 0.4.0، وكيف يعمل مع الذكاء الاصطناعي المحلي، وما يجب التحقق منه قبل السماح لوكيل بالعمل على ملفاتهم.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Apache Maka",
    targetKeywords: [
      "مراجعة apache maka",
      "تحميل apache maka",
      "apache maka ollama",
      "مساحة وكلاء maka",
      "apache maka incubator",
      "maka baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**يوفّر Apache Maka لوكلاء الذكاء الاصطناعي عزلًا (sandbox) من نظام التشغيل على جهازك، ويمكنهم العمل بنماذج محلية عبر Ollama أو LM Studio.** وهو مجاني بترخيص Apache-2.0 على Mac وWindows وLinux؛ ولا تحمل تنزيلات 0.4.0 لنظامي Mac وWindows توقيع مطوّر.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Apache Maka مع نموذج محلي؟",
        answer: "نعم. يتضمن Apache Maka 0.4.0 إعدادات جاهزة لـ Ollama وLM Studio وLocalAI على جهازك، إلى جانب مزوّدين سحابيين مثل Anthropic وOpenAI وGoogle.",
        bullets: [
          "إصدارات سطح المكتب: macOS على Apple Silicon وWindows x64 وLinux x64 وarm64.",
          "مجاني بموجب رخصة Apache 2.0.",
          "مشروع ضمن Apache Incubator، أي أنه لم يحصل بعد على اعتماد كامل من Apache Software Foundation.",
          "أحدث إصدار لسطح المكتب 0.4.0، نُشر على GitHub في 31 ديسمبر 2026."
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
        label: "قبل تثبيت Apache Maka",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Apache Maka؟",
        anchor: "what-is-maka"
      },
      {
        label: "تنزيل Apache Maka",
        anchor: "get-it"
      },
      {
        label: "إعداد Apache Maka",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "استخدام Apache Maka مع نموذج محلي",
        anchor: "local-models"
      },
      {
        label: "المزايا",
        anchor: "features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الأذونات والبيانات",
        anchor: "permissions"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "متى تختار أداة أخرى",
        anchor: "who-should-not-use"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "أسئلة شائعة",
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
            text: "Apache Maka مساحة عمل لسطح المكتب والطرفية يعمل فيها وكلاء الذكاء الاصطناعي على ملفاتك وفق قواعد أذونات، بالنموذج الذي تختاره."
          },
          {
            type: "plain-terms",
            text: "تثبّته، وتربط به خادم نماذج محلياً أو حساباً سحابياً، وتحدد للوكيل مجلداً، ثم توافق على ما يُسمح له بفعله."
          }
        ],
        items: [
          "نقطة قوته: برنامج يعمل في الخلفية يجمع تشغيل النماذج والأذونات والعزل، فلا تنتهي المهمة عند إغلاق النافذة.",
          "الصيانة: إصدارات سطح المكتب 0.4.0 مؤرخة في 31 ديسمبر 2026، وأحدث التعديلات في الفرع الرئيسي في 1 يناير 2027.",
          "تتضمن شيفرة 0.4.0 المساعد Baka وإضافات القنوات لـ Telegram وSlack وDiscord وWeChat وFeishu وDingTalk.",
          "الإصدار الرسمي من Apache هو أرشيف شيفرة مصدرية موقّع؛ ومثبّتات سطح المكتب نسخ للتسهيل."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عمليًا: فحصت PromptQuorum توقيعات مثبّتات 0.4.0 دون تشغيلها ولم تشغّل Maka. الأساس هو [الشيفرة المصدرية 0.4.0](https://github.com/apache/maka/tree/v0.4.0-incubating) وملفات الإصدار، اطّلعنا عليها في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Apache Maka",
        content: "**تحقق من حالة التوقيع ومستوى العزل قبل أن تمنح الوكيل ملفات حقيقية.**",
        items: [
          "التوقيع: فحصنا [ملفات 0.4.0](https://github.com/apache/maka/releases/tag/v0.4.0-incubating) في 1 يناير 2027 (codesign وspctl وstapler على macOS، وترويسة PE لملف Windows). يحمل تطبيق Mac توقيعًا مؤقتًا (ad-hoc) فقط دون تذكرة توثيق ويرفضه Gatekeeper، ولا يحمل ملف setup.exe في Windows توقيع Authenticode. طابقت قيم التحقق القائمة المنشورة.",
          "الإصدار الرسمي: في 1 يناير 2027 كانت [صفحة التنزيل](https://maka.apache.org/en/downloads/) تعرض أرشيف المصدر 0.3.0 بوصفه الإصدار الرسمي من Apache.",
          "حد معروف: يصف [بلاغ مستخدم](https://github.com/apache/maka/issues/7111) ما زال مفتوحًا محادثة تفشل في كل دور بعد تجاوز حدود السياق إذا فشل طلب التلخيص أيضًا.",
          "بدائل: [OpenWork](/ar/power-local-llm/openwork-review) أو [Goose](/ar/power-local-llm/goose-review) أو [Agent Zero](/ar/power-local-llm/agent-zero-review)."
        ],
        note: "يوجد [اقتراح في المشروع](https://github.com/apache/maka/issues/8316) ما زال مفتوحًا لتوقيع وتوثيق النسخ الليلية لنظام macOS؛ وهو لا يغيّر ملفات 0.4.0."
      },
      overview: {
        id: "what-is-maka",
        title: "ما هو Apache Maka؟",
        content: [
          "**Maka مساحة عمل للوكلاء تتضمن برنامجًا في الخلفية مكتوبًا بلغة Rust، يشغّل النماذج ويطبّق الأذونات ويسجّل كل تشغيل في قاعدة SQLite محلية.** تتصل نافذة سطح المكتب وواجهة الطرفية بهذا البرنامج، فلا تتوقف المهمة الجارية عند إغلاق النافذة.",
          "يُطوَّر المشروع في [apache/maka](https://github.com/apache/maka) وهو في مرحلة الحضانة لدى Apache Software Foundation، أي أن المؤسسة لم تعتمده اعتمادًا كاملًا بعد. تستخدم تطبيقات سطح المكتب واجهات أصلية (AppKit على macOS وDirect2D على Windows وGTK4 على Linux) بدلًا من Electron."
        ]
      },
      getIt: {
        id: "get-it",
        title: "تنزيل Apache Maka",
        content: [
          "**مثبّتات سطح المكتب متاحة في [صفحة التنزيل](https://maka.apache.org/en/downloads/) وفي GitHub Releases؛ ولم نجد نسخة في متاجر التطبيقات.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "Mac (Apple Silicon)",
            "طريقة الحصول عليه": "[Maka-0.4.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-macos-arm64.dmg)، نحو 168 MB"
          },
          {
            "الخيار": "Windows (x64)",
            "طريقة الحصول عليه": "[Maka-0.4.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-windows-x64-setup.exe)، تثبيت لكل مستخدم دون صلاحيات المدير"
          },
          {
            "الخيار": "Linux (x64 وarm64)",
            "طريقة الحصول عليه": "[أرشيفات .tar.gz](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)، تتطلب glibc 2.28 أو أحدث، ثم شغّل ./maka/install.sh"
          },
          {
            "الخيار": "سطر الأوامر",
            "طريقة الحصول عليه": "npm install --global @maka-agent/cli"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[سياسة Apache Software Foundation](https://privacy.apache.org/policies/privacy-policy-public.html)، وهي مكتوبة لمواقع المؤسسة"
          },
          {
            "الخيار": "الكود المصدري",
            "طريقة الحصول عليه": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "هذه نسخ للتسهيل وليست إصدارات رسمية من Apache. حالة التوقيع موضحة في قسم ما قبل التثبيت."
      },
      setup: {
        id: "setup",
        title: "إعداد Apache Maka",
        content: [
          "**ثبّت نسخة، وتحقق من الملف، وصِل نموذجًا، وابدأ في مجلد تجريبي.**"
        ],
        numberedItems: [
          "نزّل النسخة المناسبة لنظامك من [إصدار 0.4.0](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)، أو ثبّت نسخة سطر الأوامر عبر `npm install --global @maka-agent/cli`.",
          "قارن قيمة SHA-256 للملف مع `SHA256SUMS.txt` من الإصدار نفسه.",
          "على Linux فك ضغط الأرشيف ثم شغّل `./maka/install.sh`.",
          "شغّل Ollama أو LM Studio ثم أضفه مزوّدًا في Maka.",
          "افتح مجلدًا تجريبيًا وأبقِ العزل مفعّلًا واقرأ كل طلب إذن قبل قبوله."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**تحتاج إلى Mac بمعالج Apple Silicon أو حاسوب Windows x64 أو Linux بمعمارية x64 أو arm64؛ والذاكرة المطلوبة يحددها النموذج.**"
        ],
        items: [
          "**macOS:** يدعم Apple Silicon (arm64) فقط؛ وملف .dmg بحجم نحو 168 MB.",
          "**Windows:** بمعمارية x64؛ وملف الإعداد بحجم نحو 130 MB.",
          "**Linux:** x64 أو arm64 مع glibc 2.28 أو أحدث.",
          "**الذاكرة:** لا يذكر ملف README حدًا أدنى؛ ويحتاج النموذج المحلي إلى ذاكرة إضافية فوق التطبيق."
        ]
      },
      localModels: {
        id: "local-models",
        title: "استخدام Apache Maka مع نموذج محلي",
        content: [
          "**لا يأتي Maka بأي نموذج: عليك ربط خادم محلي أو مزوّد سحابي.**"
        ],
        numberedItems: [
          "ثبّت خادم نماذج محلياً مثل [Ollama](/ar/power-local-llm/ollama-review) أو [LM Studio](/ar/power-local-llm/lm-studio-review) وحمّل نموذجاً يدعم استدعاء الأدوات.",
          "أضف في Maka مزوّد Ollama أو LM Studio؛ تشير الإعدادات الجاهزة إلى 127.0.0.1 ولا تحتاج مفتاح API.",
          "اختر النموذج وابدأ محادثة في مجلد تجريبي قبل استخدام ملفات حقيقية.",
          "تحقّق من وضع العزل في الجلسة قبل السماح للوكيل بكتابة الملفات أو تنفيذ الأوامر."
        ],
        note: "تعتمد الذاكرة المطلوبة على النموذج المحمَّل، ولم ينشر المشروع حدّاً أدنى للعتاد."
      },
      features: {
        id: "features",
        title: "المزايا",
        content: [
          "**يأتي مع عزل وأدوات للشيفرة والمتصفح ودعم MCP وكثير من مزوّدي النماذج.**"
        ],
        items: [
          "**العزل.** تُعزل الأوامر عبر Seatbelt (macOS) وbubblewrap (Linux) وMicrosoft MXC (Windows) مع قوائم سماح للاتصالات الصادرة.",
          "**الشيفرة والمتصفح.** يشغّل الوكلاء JavaScript أو Python في Code Mode، ويتحكمون في المتصفح، وعلى macOS في تطبيقات سطح المكتب.",
          "**MCP والوكلاء الخارجيون.** يتصل Maka بخوادم MCP ويمكنه قيادة Claude Code وCodex وAntigravity المثبّتة. تعمل هذه الوكلاء الخارجية خارج عزل Maka، والمحادثة التي تبدؤها مع أحدها لها وصول كامل افتراضيًا.",
          "**المزوّدون.** يذكر المشروع أكثر من 70 مزوّد نماذج مدمجًا.",
          "**لغات الواجهة.** اثنتا عشرة لغة منها الإنجليزية والصينية واليابانية والكورية والألمانية والفرنسية والإسبانية والبرتغالية البرازيلية؛ والعربية ليست بينها."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**تعديل مشروع:** وجّه وكيلًا إلى نسخة تجريبية من مجلد، واطلب تعديلًا واحدًا وراجع ما كتبه.",
          "**العمل في الطرفية:** يفتح `maka` بيئة الطرفية ويفتح `maka desktop` التطبيق.",
          "**البحث عبر المتصفح:** دع الوكيل يقرأ الصفحات بأداة المتصفح ويلخصها في ملاحظة.",
          "**قنوات الدردشة:** صِل إضافة Telegram أو Slack لتخاطب Baka من تطبيق المراسلة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام الوصول الكامل للراحة:** هذا المستوى يعطّل العزل.",
          "**افتراض أن خوادم MCP معزولة:** تذكر [سياسة الأمان](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md) أن خوادم MCP من نوع stdio تعمل بحساب المستخدم خارج عزل نظام الملفات الخاص بالجلسة.",
          "**تخطي إعداد العزل في Windows:** إذا لم يتوفر MXC فيجب إعداد [الحساب البديل](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) عبر `maka sandbox setup`.",
          "**اعتبار المثبّت هو الإصدار الرسمي:** الإصدار الرسمي من Apache هو أرشيف المصدر الموقّع.",
          "**إطالة المحادثات كثيرًا:** راجع [بلاغ تجاوز السياق](https://github.com/apache/maka/issues/7111)."
        ]
      },
      permissions: {
        id: "permissions",
        title: "الأذونات والبيانات",
        content: [
          "**لا يحمي العزل إلا وهو مفعّل.** تحدد الشيفرة المصدرية مستويات القراءة فقط والكتابة في مجلد العمل والوصول الكامل؛ والوصول الكامل يزيل العزل. تبدأ المحادثة الجديدة افتراضيًا بمستوى الكتابة في مجلد العمل. وفي الوصول الكامل يستطيع Computer Use أيضًا التحكم في التطبيقات والمتصفح وتسجيل صوت الحاسوب دون طلب إذن إضافي.",
          "تعامل [سياسة الأمان](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md) الإضافات وخوادم MCP على أنها امتدادات موثوقة. مع مزوّد سحابي تُرسل طلباتك ومحتوى الملفات التي يبعثها الوكيل إلى ذلك المزوّد. ولا يتضمن ملف README ولا سياسة الأمان أي بيان عن القياس عن بُعد."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**المطوّرون** الراغبون في وكيل مفتوح المصدر بنموذج أذونات والقادرون على تقييم نسخة غير موقّعة.",
          "**مستخدمو Ollama أو LM Studio** الباحثون عن وكيل لملفاتهم المحلية.",
          "**من يستطيع البناء من المصدر** ويريد التحقق من أرشيف Apache الموقّع."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "متى تختار أداة أخرى",
        items: [
          "**تحتاج إلى مثبّت موقّع وموثّق:** تنزيلات 0.4.0 لنظامي Mac وWindows بلا توقيع مطوّر.",
          "**لديك Mac بمعالج Intel:** نسخة Mac مخصصة لـ Apple Silicon فقط.",
          "**تحتاج إلى واجهة عربية:** العربية ليست ضمن اللغات الاثنتي عشرة.",
          "**تريد مشروع Apache متخرجًا:** لا يزال Maka في مرحلة الحضانة."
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
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[OpenWork](/ar/power-local-llm/openwork-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "تطبيق مجاني وخطط سحابية مدفوعة / MIT ومجلد برخصة EE",
            "الفرق الرئيسي": "وكيل سطح مكتب مبني على OpenCode بنماذج محلية عبر Ollama"
          },
          {
            "التطبيق": "[Goose](/ar/power-local-llm/goose-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "وكيل للبرمجة والأتمتة تحت مظلة Linux Foundation"
          },
          {
            "التطبيق": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الرئيسي": "وكيل مستقل قائم على Docker بواجهة ويب"
          }
        ],
        note: "راجع الشروط الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل Apache Maka إصدار رسمي من Apache؟",
            a: "الإصدار الرسمي هو أرشيف الشيفرة المصدرية الموقّع. ويصف المشروع ملفات .dmg و.exe وأرشيفات Linux وحزمة npm بأنها نسخ للتسهيل."
          },
          {
            q: "لماذا يرفض macOS فتح Maka؟",
            a: "لا يحمل تطبيق 0.4.0 توقيع Apple Developer ID ولا توثيقًا، لذلك يحجبه Gatekeeper افتراضيًا. تحقق من قيمة التحقق قبل تجاوز ذلك؛ فالتطابق يدل فقط على أنه الملف المنشور لا على أنه آمن."
          },
          {
            q: "هل يعمل Maka على Mac بمعالج Intel؟",
            a: "يقدّم إصدار 0.4.0 نسخة macOS لمعالجات Apple Silicon فقط."
          },
          {
            q: "من يقف وراء Apache Maka؟",
            a: "يطوّره مجتمعه بوصفه مشروعًا حاضنًا ضمن Apache Incubator برعاية Incubator PMC؛ ومقر Apache Software Foundation في الولايات المتحدة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسبك Apache Maka إذا أردت مساحة عمل للوكلاء مجانية ومفتوحة المصدر مع عزل من نظام التشغيل وإعدادات للنماذج المحلية، وتطويره نشط. ضع في الحسبان أن نسختي Mac وWindows غير موقّعتين وأن المشروع في الحضانة: جرّبه في مجلد تجريبي، وإذا احتجت إلى مثبّت موقّع وموثّق فانتظر إصدارًا لاحقًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Apache Maka](https://maka.apache.org/en/) و[صفحة التنزيل](https://maka.apache.org/en/downloads/)، اطّلعنا عليهما في 1 يناير 2027.",
          "[مستودع apache/maka](https://github.com/apache/maka): ملف README و[سياسة الأمان](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md) و[ملاحظات العزل](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox) و[الشيفرة المصدرية 0.4.0](https://github.com/apache/maka/tree/v0.4.0-incubating).",
          "[الإصدار v0.4.0-incubating](https://github.com/apache/maka/releases/tag/v0.4.0-incubating): الملفات وقيم التحقق.",
          "[Issue #7111](https://github.com/apache/maka/issues/7111) و[Issue #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة OpenWork](/ar/power-local-llm/openwork-review) — وكيل سطح مكتب لملفاتك.",
          "[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل مفتوح المصدر تحت مظلة Linux Foundation.",
          "[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل قائم على Docker.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — خادم نماذج محلي يمكن لـ Maka استخدامه.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    heroImage: "/images/apache-maka-review-hero-ko.webp",
    title: "Apache Maka 리뷰: 샌드박스로 격리하는 로컬 AI 에이전트",
    seoTitle: "Apache Maka 리뷰: 샌드박스로 격리하는 로컬 AI 에이전트",
    intro: "Apache Maka는 Apache Incubator의 오픈 소스 에이전트 작업 공간으로, 내 컴퓨터에서 실행되며 로컬 모델이나 클라우드 모델을 쓸 수 있습니다. 0.4.0 데스크톱 빌드는 2026년 12월 31일 GitHub에 공개됐지만, 2027년 1월 1일 기준 [다운로드 페이지](https://maka.apache.org/en/downloads/)에는 공식 Apache 릴리스가 0.3.0으로 표시돼 있었습니다. 이 리뷰는 프로젝트 웹사이트, 저장소, 릴리스 파일을 바탕으로 합니다.",
    metaDescription: "Apache Maka 리뷰. 운영체제 샌드박스에서 도는 AI 에이전트 작업 공간으로 Ollama·LM Studio 로컬 모델도 지원합니다. 설치 방법, 요구 사항, 0.4.0 서명 상태를 정리.",
    twitterDescription: "Apache Maka 리뷰. 운영체제 샌드박스에서 도는 AI 에이전트 작업 공간으로 Ollama·LM Studio 로컬 모델도 지원합니다. 설치 방법, 요구 사항, 0.4.0 서명 상태를 정리.",
    audience: "Apache Maka 0.4.0이 무엇을 설치하는지, 로컬 AI와 어떻게 연동되는지, 에이전트에게 파일 작업을 맡기기 전에 무엇을 확인해야 하는지 알고 싶은 개발자와 기술 사용자를 위한 글입니다.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Apache Maka 리뷰",
    targetKeywords: [
      "apache maka 리뷰",
      "apache maka 다운로드",
      "apache maka ollama",
      "maka 에이전트 작업 공간",
      "apache maka 인큐베이터",
      "maka baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka는 내 컴퓨터에서 AI 에이전트를 운영체제 샌드박스 안에서 실행할 수 있고, Ollama나 LM Studio를 통해 로컬 모델도 사용할 수 있습니다.** Apache-2.0 라이선스로 무료이며 Mac, Windows, Linux를 지원합니다. 0.4.0의 Mac·Windows 다운로드 파일에는 개발자 서명이 없습니다.",
    quickAnswerTop: {
      ko: {
        question: "Apache Maka는 로컬 모델로 사용할 수 있습니까?",
        answer: "가능합니다. Apache Maka 0.4.0에는 Anthropic, OpenAI, Google 같은 클라우드 제공업체와 함께 내 컴퓨터의 Ollama, LM Studio, LocalAI 사전 설정이 들어 있습니다.",
        bullets: [
          "데스크톱 빌드: Apple Silicon macOS, Windows x64, Linux x64 및 arm64.",
          "Apache License 2.0에 따라 무료.",
          "Apache Incubator 프로젝트로, Apache Software Foundation의 완전한 승인은 아직 받지 않았습니다.",
          "최신 데스크톱 버전 0.4.0, 2026년 12월 31일 GitHub 공개."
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
        label: "Apache Maka 설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "Apache Maka란",
        anchor: "what-is-maka"
      },
      {
        label: "Apache Maka 다운로드",
        anchor: "get-it"
      },
      {
        label: "Apache Maka 설치와 설정",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델로 Apache Maka 사용하기",
        anchor: "local-models"
      },
      {
        label: "기능",
        anchor: "features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "권한과 데이터",
        anchor: "permissions"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "다른 도구를 고르는 편이 나은 경우",
        anchor: "who-should-not-use"
      },
      {
        label: "경쟁 도구와 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "평가",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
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
            text: "Apache Maka는 사용자가 고른 모델을 쓰는 AI 에이전트가 권한 규칙에 따라 파일을 다루는 데스크톱·터미널 작업 공간입니다."
          },
          {
            type: "plain-terms",
            text: "설치한 뒤 로컬 모델 서버나 클라우드 계정을 연결하고, 에이전트에게 폴더를 지정한 다음 허용할 작업을 승인합니다."
          }
        ],
        items: [
          "강점은 백그라운드 프로그램이 모델 실행, 권한, 샌드박스를 함께 관리해 창을 닫아도 작업이 끝나지 않는다는 점입니다.",
          "유지 관리: 0.4.0 데스크톱 빌드는 2026년 12월 31일자이며 main 브랜치의 최신 커밋은 2027년 1월 1일입니다.",
          "0.4.0 소스 코드에는 Baka 어시스턴트와 Telegram, Slack, Discord, WeChat, Feishu, DingTalk 채널 플러그인이 포함돼 있습니다.",
          "공식 Apache 릴리스는 서명된 소스 아카이브이며, 데스크톱 설치 파일은 편의 빌드입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. PromptQuorum은 0.4.0 설치 파일의 서명을 실행 없이 확인했을 뿐이며 Maka를 실행하지 않았습니다. 2027년 1월 1일에 읽은 [0.4.0 소스 코드](https://github.com/apache/maka/tree/v0.4.0-incubating)와 릴리스 파일을 근거로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Apache Maka 설치 전에 확인할 것",
        content: "**에이전트에 실제 파일을 맡기기 전에 서명 상태와 샌드박스 수준을 확인하세요.**",
        items: [
          "서명: 2027년 1월 1일에 [0.4.0 파일](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)을 확인했습니다(macOS의 codesign, spctl, stapler와 Windows 파일의 PE 헤더). Mac 앱은 ad-hoc 서명만 있고 공증 티켓이 없어 Gatekeeper가 거부하며, Windows setup.exe에는 Authenticode 서명이 없습니다. 다운로드 체크섬은 공개된 목록과 일치했습니다.",
          "공식 릴리스: 2027년 1월 1일 기준 [다운로드 페이지](https://maka.apache.org/en/downloads/)는 0.3.0 소스 아카이브를 공식 Apache 릴리스로 안내했습니다.",
          "알려진 한계: 아직 열려 있는 [사용자 보고](https://github.com/apache/maka/issues/7111)에 따르면, 컨텍스트가 넘친 뒤 요약 요청까지 실패하면 이후 모든 대화가 실패합니다.",
          "대안: [OpenWork](/ko/power-local-llm/openwork-review), [Goose](/ko/power-local-llm/goose-review), [Agent Zero](/ko/power-local-llm/agent-zero-review)."
        ],
        note: "macOS 나이틀리 빌드에 서명과 공증을 적용하자는 [프로젝트 제안](https://github.com/apache/maka/issues/8316)이 열려 있으며, 0.4.0 파일은 바뀌지 않습니다."
      },
      overview: {
        id: "what-is-maka",
        title: "Apache Maka란",
        content: [
          "**Maka는 Rust로 작성된 백그라운드 프로그램을 갖춘 에이전트 작업 공간입니다. 이 프로그램이 모델을 실행하고 권한을 적용하며 각 실행을 로컬 SQLite 데이터베이스에 기록합니다.** 데스크톱 창과 터미널 화면은 이 프로그램에 연결되므로 창을 닫아도 실행 중인 작업이 끝나지 않습니다.",
          "프로젝트는 [apache/maka](https://github.com/apache/maka)에서 개발되며 Apache Software Foundation의 인큐베이션 단계에 있어 재단의 완전한 승인은 아직 아닙니다. 데스크톱 앱은 Electron 대신 각 운영체제의 네이티브 인터페이스(macOS는 AppKit, Windows는 Direct2D, Linux는 GTK4)를 사용합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Apache Maka 다운로드",
        content: [
          "**데스크톱 설치 파일은 [다운로드 페이지](https://maka.apache.org/en/downloads/)와 GitHub Releases에 있으며, 앱 스토어 버전은 찾지 못했습니다.**"
        ],
        columns: [
          "구분",
          "받는 방법"
        ],
        rows: [
          {
            "구분": "Mac(Apple Silicon)",
            "받는 방법": "[Maka-0.4.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-macos-arm64.dmg), 약 168 MB"
          },
          {
            "구분": "Windows(x64)",
            "받는 방법": "[Maka-0.4.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.4.0-incubating/Maka-0.4.0-windows-x64-setup.exe), 관리자 권한 없이 사용자별 설치"
          },
          {
            "구분": "Linux(x64, arm64)",
            "받는 방법": "[.tar.gz 아카이브](https://github.com/apache/maka/releases/tag/v0.4.0-incubating), glibc 2.28 이상, ./maka/install.sh 실행"
          },
          {
            "구분": "명령줄",
            "받는 방법": "npm install --global @maka-agent/cli"
          },
          {
            "구분": "웹사이트",
            "받는 방법": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            "구분": "개인정보처리방침",
            "받는 방법": "[Apache Software Foundation 방침](https://privacy.apache.org/policies/privacy-policy-public.html), 재단 웹사이트 대상"
          },
          {
            "구분": "소스 코드",
            "받는 방법": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "이 파일들은 편의 빌드이며 공식 Apache 릴리스가 아닙니다. 서명 상태는 설치 전 항목에서 설명합니다."
      },
      setup: {
        id: "setup",
        title: "Apache Maka 설치와 설정",
        content: [
          "**빌드를 설치하고, 파일을 확인한 뒤, 모델을 연결하고 테스트 폴더에서 시작하세요.**"
        ],
        numberedItems: [
          "[0.4.0 릴리스](https://github.com/apache/maka/releases/tag/v0.4.0-incubating)에서 운영체제에 맞는 빌드를 내려받거나 `npm install --global @maka-agent/cli`로 명령줄 버전을 설치합니다.",
          "파일의 SHA-256 값을 같은 릴리스의 `SHA256SUMS.txt`와 비교합니다.",
          "Linux에서는 압축을 풀고 `./maka/install.sh`를 실행합니다.",
          "Ollama나 LM Studio를 실행한 뒤 Maka에 제공업체로 추가합니다.",
          "테스트 폴더를 열고 샌드박스를 켠 상태로, 권한 요청을 하나씩 읽고 승인합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**Apple Silicon Mac, Windows x64 PC 또는 x64·arm64 Linux가 필요하며, 필요한 메모리는 모델에 따라 다릅니다.**"
        ],
        items: [
          "**macOS:** Apple Silicon(arm64)만 지원하며 .dmg는 약 168 MB입니다.",
          "**Windows:** x64이며 설치 파일은 약 130 MB입니다.",
          "**Linux:** x64 또는 arm64, glibc 2.28 이상.",
          "**메모리:** README에는 최소 용량이 나와 있지 않으며, 로컬 모델은 앱과 별도의 메모리가 필요합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델로 Apache Maka 사용하기",
        content: [
          "**Maka에는 모델이 포함되어 있지 않습니다. 로컬 서버나 클라우드 제공업체를 연결해야 합니다.**"
        ],
        numberedItems: [
          "[Ollama](/ko/power-local-llm/ollama-review)나 [LM Studio](/ko/power-local-llm/lm-studio-review) 같은 로컬 모델 서버를 설치하고 도구 호출을 지원하는 모델을 불러옵니다.",
          "Maka에서 Ollama 또는 LM Studio 제공업체를 추가합니다. 기본 설정은 127.0.0.1을 가리키며 API 키가 필요 없습니다.",
          "모델을 고르고 실제 파일을 쓰기 전에 테스트 폴더에서 대화를 시작합니다.",
          "에이전트에게 파일 쓰기나 명령 실행을 허용하기 전에 세션의 샌드박스 모드를 확인합니다."
        ],
        note: "필요한 메모리는 불러오는 모델에 따라 다르며, 프로젝트는 최소 하드웨어 사양을 공개하지 않았습니다."
      },
      features: {
        id: "features",
        title: "기능",
        content: [
          "**샌드박스, 코드·브라우저 도구, MCP, 다양한 모델 제공업체가 내장돼 있습니다.**"
        ],
        items: [
          "**샌드박스.** 명령은 Seatbelt(macOS), bubblewrap(Linux), Microsoft MXC(Windows)로 격리되며 외부 네트워크 허용 목록이 있습니다.",
          "**코드와 브라우저.** 에이전트는 Code Mode에서 JavaScript나 Python을 실행하고 브라우저를 제어하며, macOS에서는 데스크톱 앱도 조작합니다.",
          "**MCP와 외부 에이전트.** MCP 서버에 연결하고, 설치된 Claude Code, Codex, Antigravity를 구동할 수 있습니다. 이런 외부 에이전트는 Maka 샌드박스 밖에서 실행되며, 사용자가 시작한 대화는 기본적으로 전체 액세스 권한을 가집니다.",
          "**제공업체.** 프로젝트는 70개가 넘는 모델 제공업체를 내장했다고 밝힙니다.",
          "**인터페이스 언어.** 영어, 중국어, 일본어, 한국어, 독일어, 프랑스어, 스페인어, 브라질 포르투갈어를 포함해 12개 언어이며 아랍어는 없습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**프로젝트 수정:** 폴더의 테스트 복사본을 에이전트에게 맡기고 변경 하나를 요청한 뒤 작성 내용을 검토합니다.",
          "**터미널 작업:** `maka`로 터미널 화면을 열고 `maka desktop`으로 앱을 실행합니다.",
          "**브라우저 조사:** 에이전트가 브라우저 도구로 페이지를 읽고 메모로 요약하게 합니다.",
          "**채팅 채널:** Telegram이나 Slack 플러그인을 연결하면 메신저에서 Baka를 호출할 수 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**편하다고 전체 액세스 사용:** 이 수준에서는 샌드박스가 꺼집니다.",
          "**MCP 서버도 격리된다고 생각하기:** [보안 정책](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md)에 따르면 stdio MCP 서버는 세션 파일 시스템 샌드박스 밖에서 사용자 계정으로 실행됩니다.",
          "**Windows 샌드박스 설정 생략:** MXC를 쓸 수 없으면 [대체 계정](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox)을 `maka sandbox setup`으로 설정해야 합니다.",
          "**설치 파일을 공식 릴리스로 착각:** 공식 Apache 릴리스는 서명된 소스 아카이브입니다.",
          "**지나치게 긴 대화 이어가기:** [컨텍스트 초과 보고](https://github.com/apache/maka/issues/7111)를 확인하세요."
        ]
      },
      permissions: {
        id: "permissions",
        title: "권한과 데이터",
        content: [
          "**샌드박스는 켜져 있을 때만 보호합니다.** 소스 코드에는 읽기 전용, 작업 폴더 쓰기, 전체 액세스 수준이 정의돼 있고, 전체 액세스는 격리를 없앱니다. 새 대화는 기본적으로 작업 폴더 쓰기 수준으로 시작합니다. 전체 액세스에서는 Computer Use가 추가 허가 없이 앱과 브라우저를 조작하고 컴퓨터 소리를 녹음할 수도 있습니다.",
          "[보안 정책](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md)은 플러그인과 MCP 서버를 신뢰하는 확장 기능으로 취급합니다. 클라우드 제공업체를 쓰면 입력 내용과 에이전트가 보내는 파일 내용이 해당 업체로 전달됩니다. README와 보안 정책에는 텔레메트리에 관한 언급이 없습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "권한 모델을 갖춘 오픈소스 에이전트를 원하고 서명 없는 빌드를 스스로 판단할 수 있는 **개발자**.",
          "로컬 파일용 에이전트를 찾는 **Ollama·LM Studio 사용자**.",
          "**직접 빌드할 수 있고** Apache 서명 소스 아카이브를 검증하려는 사용자."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "다른 도구를 고르는 편이 나은 경우",
        items: [
          "**서명·공증된 설치 파일이 필요한 경우:** 0.4.0의 Mac·Windows 다운로드에는 개발자 서명이 없습니다.",
          "**Intel Mac을 쓰는 경우:** Mac 빌드는 Apple Silicon 전용입니다.",
          "**아랍어 화면이 필요한 경우:** 12개 언어에 포함되지 않습니다.",
          "**졸업한 Apache 프로젝트를 원하는 경우:** Maka는 아직 인큐베이션 중입니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[OpenWork](/ko/power-local-llm/openwork-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "데스크톱 앱 무료, 클라우드 요금제 유료 / MIT와 EE 라이선스 폴더",
            "주요 차이": "OpenCode 기반 데스크톱 에이전트, Ollama로 로컬 모델 사용"
          },
          {
            "앱": "[Goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "Linux Foundation 산하의 코딩·자동화 에이전트"
          },
          {
            "앱": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "웹 화면을 갖춘 Docker 기반 자율 에이전트"
          }
        ],
        note: "최신 조건은 각 프로젝트 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Apache Maka는 공식 Apache 릴리스인가요?",
            a: "공식 릴리스는 서명된 소스 아카이브입니다. .dmg, .exe, Linux 아카이브, npm 패키지는 프로젝트가 편의 빌드로 표시합니다."
          },
          {
            q: "macOS에서 Maka가 열리지 않는 이유는 무엇인가요?",
            a: "0.4.0 앱에는 Apple Developer ID 서명과 공증이 없어 Gatekeeper가 기본적으로 차단합니다. 우회하기 전에 체크섬을 확인하세요. 일치한다는 것은 공개된 파일이라는 뜻일 뿐 안전하다는 보장은 아닙니다."
          },
          {
            q: "Intel Mac에서 실행되나요?",
            a: "0.4.0 릴리스는 Apple Silicon용 macOS 빌드만 제공합니다."
          },
          {
            q: "Apache Maka는 누가 만드나요?",
            a: "Apache Incubator 포들링으로서 커뮤니티가 개발하며 Incubator PMC가 후원합니다. Apache Software Foundation은 미국에 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "평가",
        content: "운영체제 샌드박스와 로컬 모델 설정을 갖춘 무료 오픈 소스 에이전트 작업 공간을 찾는다면 Apache Maka가 잘 맞으며, 개발도 활발합니다. Mac·Windows 빌드가 서명되지 않았고 인큐베이션 단계라는 점을 감안해 테스트 폴더에서 먼저 사용해 보세요. 서명·공증된 설치 파일이 필요하면 이후 버전을 기다리세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Apache Maka 웹사이트](https://maka.apache.org/en/)와 [다운로드 페이지](https://maka.apache.org/en/downloads/), 2027년 1월 1일 확인.",
          "[apache/maka 저장소](https://github.com/apache/maka): README, [보안 정책](https://github.com/apache/maka/blob/v0.4.0-incubating/SECURITY.md), [샌드박스 설명](https://github.com/apache/maka/tree/v0.4.0-incubating/platform/sandbox), [0.4.0 소스 코드](https://github.com/apache/maka/tree/v0.4.0-incubating).",
          "[릴리스 v0.4.0-incubating](https://github.com/apache/maka/releases/tag/v0.4.0-incubating): 파일과 체크섬.",
          "[Issue #7111](https://github.com/apache/maka/issues/7111)와 [Issue #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[OpenWork 리뷰](/ko/power-local-llm/openwork-review) — 파일 작업용 데스크톱 에이전트.",
          "[Goose 리뷰](/ko/power-local-llm/goose-review) — Linux Foundation 산하 오픈소스 에이전트.",
          "[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — Docker 기반 자율 에이전트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Maka가 사용할 수 있는 로컬 모델 서버.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록."
        ]
      }
    }
  }
}
