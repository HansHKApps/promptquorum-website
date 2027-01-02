// Linger Review: Its Agents Run With Your Access, Not Sandboxed
// Slug: linger-review
// Companion to: openclaw-review, hermes-agent-review, atomic-bot-review, odysseus-review
// Sources (all read 2026-12-25, no hands-on testing): heylinger.com (home, download, privacy, terms, docs: security, hardware,
// install), the simplexai-labs/linger README, LICENSE and desktop-v0.2.8 release. Speed figures are the maker's. No prices are listed
// for the desktop app, so non-EN blocks carry no currency figures.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://heylinger.com",
    nugget: {
      angle: "one shared memory of your work",
      fact: "The README says Linger files your mail, chats and meetings each night into wiki pages that every agent can search, kept on your device.",
      sourceUrl: "https://github.com/simplexai-labs/linger",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Linger Review: A Local Agent That Remembers Your Work",
    seoTitle: "Linger Review: A Local Agent That Remembers Your Work",
    intro: "Linger is a personal AI agent from SimplexAI that you run on your own computer, with memory, routines and agent teams. The current desktop release is 0.2.10 (Beta), published on 30 December 2026. This review is based on the [Linger website](https://heylinger.com), its documentation and the [GitHub repository](https://github.com/simplexai-labs/linger), read on 1 January 2027.",
    metaDescription: "Linger review: a local agent that files your mail, chats and meetings into a shared wiki. Mac, Windows and Linux setup, hardware, privacy, license.",
    twitterDescription: "Linger review: a local agent that files your mail, chats and meetings into a shared wiki. Mac, Windows and Linux setup, hardware, privacy, license.",
    audience: "People with an Apple Silicon Mac or an NVIDIA PC who consider handing a local agent their files, mail and browser.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Linger review",
    targetKeywords: [
      "linger review",
      "linger ai agent",
      "heylinger",
      "local ai personal agent",
      "linger simplexai",
      "self-hosted ai assistant"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**Linger is a source-available personal agent that keeps a shared memory of your work: its maker says it files mail, chats and meetings each night into wiki pages every agent can search, on your device.** **It runs on Mac, Windows or Linux and can use local models; its [security documentation](https://heylinger.com/docs/security/data-and-privacy) says agents act with your authority and are limited by checks and approvals, not by a sandbox.**",
    quickAnswerTop: {
      en: {
        question: "What does Linger do, and what can it reach?",
        answer: "It builds a searchable memory of your mail, chats, meetings and files and hands tasks to agents. What it can reach depends on the account it runs on: the maker says agents have the access of their runtime, which includes files, signed-in apps and the shell.",
        bullets: [
          "External apps write only after your confirmation, per the docs.",
          "For data that must stay on your network, the docs say to use a local model and leave other services off.",
          "The Windows installer is not code-signed; the macOS package is signed and notarized.",
          "The desktop app is labelled Beta."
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
        label: "Before You Install Linger",
        anchor: "before-you-install"
      },
      {
        label: "What Is Linger?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Linger",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Key Features",
        anchor: "key-features"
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
        label: "Data, Privacy and License",
        anchor: "privacy"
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
            text: "Linger is a personal agent that runs on your computer and keeps a shared memory of your mail, chats, meetings and files."
          },
          {
            type: "plain-terms",
            text: "You give it a goal, it uses agents to work through your apps, and it asks before sending things out, according to its maker."
          }
        ],
        items: [
          "Release: 0.2.10 (Beta) on 30 December 2026.",
          "Local models need an Apple Silicon Mac with 16 GiB or more, or an NVIDIA GPU with 8 GiB or more; Intel Macs are not supported.",
          "You also need an agent runtime: Claude Code, Codex or Pi.",
          "License: Apache 2.0 with added conditions, which matter if you host it for others.",
          "Maker: SIMPLEX AI TECHNOLOGIES PTE. LTD., Singapore."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: this review relies on the maker's documentation, repository and release files."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Linger",
        content: "**Decide which computer and accounts the agent may reach before the first run.**",
        items: [
          "What a quick install does not show: per the [security docs](https://heylinger.com/docs/security/data-and-privacy), approvals reduce mistakes but the shell and browser tools keep the network access of your user account.",
          "Known limit: the [download page](https://heylinger.com/download), dated 2 December 2026, still calls desktop installers \"coming soon\", while the [0.2.10 release](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) already ships them.",
          "Be careful: the [license](https://github.com/simplexai-labs/linger/blob/main/LICENSE) forbids offering Linger to third parties as a hosted service without written permission and requires keeping its logo in the web interface.",
          "Alternatives: [OpenClaw](/power-local-llm/openclaw-review), [Hermes Agent](/power-local-llm/hermes-agent-review) or [Odysseus](/power-local-llm/odysseus-review)."
        ],
        note: "Read on 1 January 2027."
      },
      overview: {
        id: "what-is",
        title: "What Is Linger?",
        content: [
          "**Linger is a workspace in which a main assistant, called Another Me, brings in other agents for longer jobs.** It keeps a wiki of your work that is updated every night, can send proactive reminders, can operate desktop apps and Chrome, and records meetings.",
          "Local models run through PolyStrata on NVIDIA PCs or llama.cpp on Apple Silicon, using the Pi runtime. Cloud models through Claude Code, Codex or Pi are optional, and they receive your prompts and context when used. The repository was created on 10 November 2026, so the project is young."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Download the desktop app from GitHub Releases; Docker Compose is the server route.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[heylinger.com](https://heylinger.com)"
          },
          {
            Option: "macOS 14 or later, Apple Silicon",
            "How to get it": "[DMG, signed and notarized](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            Option: "Windows 11 x64",
            "How to get it": "[Setup file or portable ZIP, unsigned](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            Option: "Linux x64, glibc 2.35 or newer",
            "How to get it": "[tar.gz archive](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            Option: "Server for several computers",
            "How to get it": "[Docker Compose guide](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            Option: "Phone",
            "How to get it": "Companion app: TestFlight beta (iOS) or APK (Android), linked from the [repository](https://github.com/simplexai-labs/linger)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        note: "The maker states that setup checks available memory before proposing a model; see [hardware compatibility](https://heylinger.com/docs/hardware/compatibility)."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Linger",
        content: [
          "**The order follows the [install guide](https://heylinger.com/docs/install/desktop-app).**"
        ],
        numberedItems: [
          "Download the package for your system from the latest release.",
          "macOS: drag Linger into Applications. Windows: SmartScreen asks first because the installer is unsigned; choose More info, then Run anyway. Linux: unpack the tar.gz and start `linger`.",
          "Open Linger and choose Quick Install.",
          "Pick a runtime (Claude Code, Codex or Pi) and, if wanted, a local model, then approve the download.",
          "On macOS, grant the permissions you want agents to use.",
          "Send a first message to Another Me, the main assistant."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**From the [install guide](https://heylinger.com/docs/install/desktop-app) and [hardware compatibility page](https://heylinger.com/docs/hardware/compatibility); GiB figures are the maker's.**"
        ],
        items: [
          "**Mac:** Apple silicon, macOS 14 or later; 16 GiB unified memory or more for a local model. Intel Macs are not supported.",
          "**Windows and Linux:** Windows 11 x64, or Linux x64 with glibc 2.35 or later; NVIDIA GPU with 8 GiB of VRAM or more for a local model.",
          "**System RAM:** the reference setups for 8 to 16 GiB cards use 32 GiB, with 28 GiB free.",
          "**Driver:** PolyStrata models need NVIDIA driver branch 580 or newer.",
          "**Maturity:** the maker says full acceptance on physical 8 and 12 GiB cards is still pending."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**These are the maker's default plans for idle machines with enough free memory ([tables](https://heylinger.com/docs/hardware/compatibility)). You can also connect a local model server you already run (BYOK), and cloud runtimes are optional.**"
        ],
        columns: [
          "Your hardware",
          "Default local model (engine)"
        ],
        rows: [
          {
            "Your hardware": "Mac, 16 or 24 GiB",
            "Default local model (engine)": "Qwen4 35B-A3B (PolyStrata Metal)"
          },
          {
            "Your hardware": "Mac, 32 GiB",
            "Default local model (engine)": "Inkling 2 Mini (llama.cpp Metal)"
          },
          {
            "Your hardware": "NVIDIA, 8 to 32 GiB VRAM",
            "Default local model (engine)": "Inkling 2 Mini (PolyStrata)"
          },
          {
            "Your hardware": "NVIDIA, 48 or 96 GiB VRAM",
            "Default local model (engine)": "Qwen4 35B-A3B (llama.cpp CUDA)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**Each item comes from the maker’s documentation.**"
        ],
        items: [
          "**Memory and wiki.** Mail, chats, meetings and files are filed into pages that every agent can search.",
          "**Agent teams and background work.** The assistant can create agents and hand long tasks to background copies.",
          "**Computer use.** Agents can click and type in desktop apps and, on Mac and Windows, work in your signed-in Chrome.",
          "**Voice.** Meetings, dictation and live voice exist; the website says voice stays off until you add provider keys for recording and live conversation.",
          "**Local speed claim.** SimplexAI reports 45.5 tokens per second for a 125B model on an RTX 3060 12 GB with 64 GB of RAM; its [hardware docs](https://heylinger.com/docs/hardware/compatibility) also say full acceptance on physical 8 and 12 GiB cards is still pending."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Ask your own history.** Search the wiki built from mail, chats, meetings and files.",
          "**Record a meeting** and have it filed with the rest.",
          "**Hand off long work** to background agents or an agent team.",
          "**Approve from your phone** with the companion app, which connects to Linger on your computer."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**From the troubleshooting table in the [install guide](https://heylinger.com/docs/install/desktop-app) and the [README](https://github.com/simplexai-labs/linger).**"
        ],
        items: [
          "**Clicking Don't Allow on a macOS prompt.** The prompt does not return; switch Linger on under Privacy & Security and restart it.",
          "**Expecting screen access at once.** Screen Recording applies only after Linger restarts.",
          "**Linux sandbox helper error.** In the unpacked folder run `sudo chown root:root chrome-sandbox && sudo chmod 4755 chrome-sandbox`.",
          "**A setup step fails.** Use Save Diagnostics; the maker says passwords and keys are removed from the file.",
          "**Keeping the Docker test password.** The README example uses `test1234`; change it before anyone else can reach the server."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data, Privacy and License",
        content: [
          "**The [privacy policy](https://heylinger.com/privacy) says SimplexAI collects no telemetry of workspace content, files, prompts or local model responses.** The website itself loads Google Tag Manager, and data leaves your machine through services you turn on, such as remote models, Composio connectors, or the Soniox and xAI voice services.",
          "The [license](https://github.com/simplexai-labs/linger/blob/main/LICENSE) is the Linger Open Source License, based on Apache 2.0. Local and internal commercial use is allowed; a commercial license is needed to host it for others or to remove the logo from the web interface."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License / price",
          "Key difference"
        ],
        rows: [
          {
            App: "[OpenClaw](/power-local-llm/openclaw-review)",
            Platforms: "Mac, Windows, Linux",
            "License / price": "MIT / free",
            "Key difference": "Agent orchestration framework"
          },
          {
            App: "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            Platforms: "Mac, Windows, Linux",
            "License / price": "MIT / free",
            "Key difference": "Self-improving agent with persistent memory"
          },
          {
            App: "[Atomic Bot](/power-local-llm/atomic-bot-review)",
            Platforms: "Mac, Windows",
            "License / price": "PolyForm Noncommercial (desktop)",
            "Key difference": "Desktop and cloud coworker built on OpenClaw"
          },
          {
            App: "[Odysseus](/power-local-llm/odysseus-review)",
            Platforms: "Mac, Windows, Linux",
            "License / price": "AGPL-3.0 / free",
            "Key difference": "Self-hosted workspace for chat, agents and documents"
          }
        ],
        note: "Descriptions come from the directory records."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Linger run fully offline?",
            a: "The project calls it local-first, not local-only. A local model keeps model calls on your machine, but setup downloads models and connected services send data out."
          },
          {
            q: "Can I use it without a graphics card?",
            a: "Not with the automatic local-model plan, which needs Apple Silicon or an NVIDIA GPU. A cloud runtime is the other route."
          },
          {
            q: "Is the phone app standalone?",
            a: "No. It connects to Linger on your computer and needs desktop 0.2.4 or later."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Linger suits owners of a capable Mac or NVIDIA PC who want a local agent with long-term memory and will set boundaries around it. Its limits are a Beta desktop app, an unsigned Windows build, agents that are not sandboxed and a license with conditions. Speed and quality claims are the maker’s own."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Linger website](https://heylinger.com) — product description and download page.",
          "[Security docs](https://heylinger.com/docs/security/data-and-privacy) — data paths and trust assumptions.",
          "[Privacy policy](https://heylinger.com/privacy) and [terms](https://heylinger.com/terms) — company and governing law.",
          "[GitHub repository](https://github.com/simplexai-labs/linger) — README and license.",
          "[Release 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) — files and date.",
          "[Install guide](https://heylinger.com/docs/install/desktop-app) and [hardware compatibility](https://heylinger.com/docs/hardware/compatibility) — setup and requirements."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenClaw Review](/power-local-llm/openclaw-review) — agent orchestration on your own machine.",
          "[Hermes Agent Review](/power-local-llm/hermes-agent-review) — an agent with persistent memory.",
          "[Odysseus Review](/power-local-llm/odysseus-review) — a self-hosted AI workspace.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Linger Review: A Local Agent That Remembers Your Work",
      description: "Linger review: a local agent that files your mail, chats and meetings into a shared wiki. Mac, Windows and Linux setup, hardware, privacy, license.",
      url: "https://www.promptquorum.com/power-local-llm/linger-review",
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
      about: [
        {
          "@type": "Thing",
          name: "Linger"
        },
        {
          "@type": "Thing",
          name: "Local AI agent"
        },
        {
          "@type": "Thing",
          name: "Personal assistant"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/linger-review"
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
          name: "Linger Review",
          item: "https://www.promptquorum.com/power-local-llm/linger-review"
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
    title: "Linger Rezension: Lokaler Agent mit Arbeitsgedächtnis",
    seoTitle: "Linger Rezension: Lokaler Agent mit Arbeitsgedächtnis",
    intro: "Linger ist ein persönlicher KI-Agent von SimplexAI, den Sie auf Ihrem eigenen Rechner betreiben, mit Gedächtnis, Routinen und Agententeams. Die aktuelle Desktop-Version ist 0.2.10 (Beta), veröffentlicht am 30. Dezember 2026. Diese Rezension stützt sich auf die [Linger-Website](https://heylinger.com), die Dokumentation und das [GitHub-Repository](https://github.com/simplexai-labs/linger), gelesen am 1. Januar 2027.",
    metaDescription: "Linger Rezension: ein lokaler Agent, der Mails, Chats und Meetings in ein gemeinsames Wiki einträgt. Einrichtung, Hardware, Datenschutz, Lizenz.",
    twitterDescription: "Linger Rezension: ein lokaler Agent, der Mails, Chats und Meetings in ein gemeinsames Wiki einträgt. Einrichtung, Hardware, Datenschutz, Lizenz.",
    audience: "Besitzer eines Apple-Silicon-Macs oder NVIDIA-PCs, die überlegen, einem lokalen Agenten Dateien, E-Mails und Browser anzuvertrauen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Linger Erfahrungen",
    targetKeywords: [
      "linger ki agent",
      "linger erfahrungen",
      "heylinger",
      "lokale ki persönlicher assistent",
      "linger simplexai",
      "selbst gehosteter ki assistent"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**Linger ist ein persönlicher Agent mit einsehbarem Quellcode, der ein gemeinsames Gedächtnis Ihrer Arbeit führt: Laut Hersteller trägt er Mails, Chats und Meetings jede Nacht in Wiki-Seiten ein, die alle Agenten durchsuchen können, auf Ihrem Gerät.** **Er läuft auf Mac, Windows oder Linux und kann lokale Modelle nutzen; laut [Sicherheitsdokumentation](https://heylinger.com/docs/security/data-and-privacy) handeln Agenten mit Ihren Rechten und werden durch Prüfungen und Freigaben begrenzt, nicht durch eine Sandbox.**",
    quickAnswerTop: {
      de: {
        question: "Was macht Linger, und worauf kann es zugreifen?",
        answer: "Es baut ein durchsuchbares Gedächtnis aus Mails, Chats, Meetings und Dateien auf und gibt Aufgaben an Agenten weiter. Worauf es zugreifen kann, hängt vom Benutzerkonto ab: Laut Hersteller haben Agenten die Rechte ihrer Laufzeit, also auch auf Dateien, angemeldete Apps und die Shell.",
        bullets: [
          "Externe Apps schreiben laut Doku erst nach Ihrer Bestätigung.",
          "Für Daten, die im eigenen Netz bleiben müssen, rät die Doku zu einem lokalen Modell ohne weitere Dienste.",
          "Der Windows-Installer ist nicht signiert; das macOS-Paket ist signiert und notarisiert.",
          "Die Desktop-App ist als Beta gekennzeichnet."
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
        label: "Bevor Sie Linger installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Linger?",
        anchor: "what-is"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "So richten Sie Linger ein",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "key-features"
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
        label: "Daten, Datenschutz und Lizenz",
        anchor: "privacy"
      },
      {
        label: "Konkurrenten und Alternativen",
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
            text: "Linger ist ein persönlicher Agent, der auf Ihrem Rechner läuft und ein gemeinsames Gedächtnis aus E-Mails, Chats, Meetings und Dateien führt."
          },
          {
            type: "plain-terms",
            text: "Sie nennen ein Ziel, Agenten arbeiten sich durch Ihre Apps und fragen laut Hersteller nach, bevor etwas nach außen geht."
          }
        ],
        items: [
          "Version: 0.2.10 (Beta) vom 30. Dezember 2026.",
          "Lokale Modelle brauchen einen Apple-Silicon-Mac ab 16 GiB oder eine NVIDIA-Karte ab 8 GiB; Intel-Macs werden nicht unterstützt.",
          "Zusätzlich nötig ist eine Agenten-Laufzeit: Claude Code, Codex oder Pi.",
          "Lizenz: Apache 2.0 mit Zusatzbedingungen, wichtig, wenn Sie Linger für andere hosten.",
          "Anbieter: SIMPLEX AI TECHNOLOGIES PTE. LTD., Singapur."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: Diese Rezension stützt sich auf Dokumentation, Repository und Release-Dateien des Herstellers."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Linger installieren",
        content: "**Legen Sie vor dem ersten Start fest, welchen Rechner und welche Konten der Agent erreichen darf.**",
        items: [
          "Was die schnelle Installation nicht zeigt: Laut [Sicherheitsdokumentation](https://heylinger.com/docs/security/data-and-privacy) verringern Freigaben Fehler, doch Shell und Browser behalten den Netzzugriff Ihres Benutzerkontos.",
          "Bekannte Grenze: Die [Download-Seite](https://heylinger.com/download) mit Stand 2. Dezember 2026 kündigt Installer noch als „coming soon“ an, obwohl das [Release 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) sie bereits enthält.",
          "Vorsicht: Die [Lizenz](https://github.com/simplexai-labs/linger/blob/main/LICENSE) untersagt es, Linger ohne schriftliche Erlaubnis Dritten als gehosteten Dienst anzubieten, und verlangt, das Logo in der Weboberfläche zu belassen.",
          "Alternativen: [OpenClaw](/de/power-local-llm/openclaw-review), [Hermes Agent](/de/power-local-llm/hermes-agent-review) oder [Odysseus](/de/power-local-llm/odysseus-review)."
        ],
        note: "Gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is",
        title: "Was ist Linger?",
        content: [
          "**Linger ist eine Arbeitsumgebung, in der ein Hauptassistent namens Another Me für längere Aufgaben weitere Agenten hinzuzieht.** Er führt ein nächtlich aktualisiertes Wiki Ihrer Arbeit, kann von sich aus erinnern, Desktop-Apps und Chrome bedienen und Meetings aufzeichnen.",
          "Lokale Modelle laufen mit PolyStrata auf NVIDIA-PCs oder llama.cpp auf Apple Silicon über die Laufzeit Pi. Cloud-Modelle über Claude Code, Codex oder Pi sind optional und erhalten bei Nutzung Ihre Eingaben und den Kontext. Das Repository wurde am 10. November 2026 angelegt, das Projekt ist also jung."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Die Desktop-App laden Sie über GitHub Releases; für Server gibt es Docker Compose.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Website",
            "So erhalten Sie es": "[heylinger.com](https://heylinger.com)"
          },
          {
            Option: "macOS ab 14, Apple Silicon",
            "So erhalten Sie es": "[DMG, signiert und notarisiert](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            Option: "Windows 11 x64",
            "So erhalten Sie es": "[Setup-Datei oder portable ZIP, unsigniert](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            Option: "Linux x64, glibc ab 2.35",
            "So erhalten Sie es": "[tar.gz-Archiv](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            Option: "Server für mehrere Rechner",
            "So erhalten Sie es": "[Anleitung für Docker Compose](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            Option: "Smartphone",
            "So erhalten Sie es": "Begleit-App: TestFlight-Beta (iOS) oder APK (Android), verlinkt im [Repository](https://github.com/simplexai-labs/linger)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        note: "Laut Hersteller prüft die Einrichtung den freien Speicher, bevor sie ein Modell vorschlägt; siehe [Hardware-Kompatibilität](https://heylinger.com/docs/hardware/compatibility)."
      },
      setup: {
        id: "setup",
        title: "So richten Sie Linger ein",
        content: [
          "**Die Reihenfolge folgt der [Installationsanleitung](https://heylinger.com/docs/install/desktop-app).**"
        ],
        numberedItems: [
          "Laden Sie das Paket für Ihr System aus dem neuesten Release.",
          "macOS: Linger nach Programme ziehen. Windows: SmartScreen fragt nach, weil der Installer unsigniert ist; „Weitere Informationen“, dann „Trotzdem ausführen“. Linux: tar.gz entpacken und `linger` starten.",
          "Öffnen Sie Linger und wählen Sie Quick Install.",
          "Wählen Sie eine Laufzeit (Claude Code, Codex oder Pi) und bei Bedarf ein lokales Modell und bestätigen Sie den Download.",
          "Erteilen Sie unter macOS die Berechtigungen, die Agenten nutzen sollen.",
          "Schicken Sie die erste Nachricht an Another Me, den Hauptassistenten."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Aus [Installationsanleitung](https://heylinger.com/docs/install/desktop-app) und [Hardware-Seite](https://heylinger.com/docs/hardware/compatibility); die GiB-Werte stammen vom Hersteller.**"
        ],
        items: [
          "**Mac:** Apple Silicon ab macOS 14; für ein lokales Modell mindestens 16 GiB Unified Memory. Intel-Macs werden nicht unterstützt.",
          "**Windows und Linux:** Windows 11 x64 oder Linux x64 ab glibc 2.35; für ein lokales Modell eine NVIDIA-GPU ab 8 GiB VRAM.",
          "**Arbeitsspeicher:** Die Referenzaufbauten für Karten mit 8 bis 16 GiB nutzen 32 GiB, davon 28 GiB frei.",
          "**Treiber:** PolyStrata-Modelle brauchen den NVIDIA-Treiberzweig 580 oder neuer.",
          "**Reifegrad:** Laut Hersteller steht die vollständige Abnahme auf echten 8- und 12-GiB-Karten noch aus."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Das sind die Standardpläne des Herstellers für unbelastete Rechner mit genug freiem Speicher ([Tabellen](https://heylinger.com/docs/hardware/compatibility)). Sie können auch einen vorhandenen lokalen Modellserver anbinden (BYOK); Cloud-Laufzeiten sind optional.**"
        ],
        columns: [
          "Ihre Hardware",
          "Standard-Modell lokal (Engine)"
        ],
        rows: [
          {
            "Ihre Hardware": "Mac, 16 oder 24 GiB",
            "Standard-Modell lokal (Engine)": "Qwen4 35B-A3B (PolyStrata Metal)"
          },
          {
            "Ihre Hardware": "Mac, 32 GiB",
            "Standard-Modell lokal (Engine)": "Inkling 2 Mini (llama.cpp Metal)"
          },
          {
            "Ihre Hardware": "NVIDIA, 8 bis 32 GiB VRAM",
            "Standard-Modell lokal (Engine)": "Inkling 2 Mini (PolyStrata)"
          },
          {
            "Ihre Hardware": "NVIDIA, 48 oder 96 GiB VRAM",
            "Standard-Modell lokal (Engine)": "Qwen4 35B-A3B (llama.cpp CUDA)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: [
          "**Alle Punkte stammen aus der Herstellerdokumentation.**"
        ],
        items: [
          "**Gedächtnis und Wiki.** E-Mails, Chats, Meetings und Dateien werden in Seiten abgelegt, die jeder Agent durchsuchen kann.",
          "**Agententeams und Hintergrundarbeit.** Der Assistent kann Agenten anlegen und lange Aufgaben an Hintergrundkopien übergeben.",
          "**Computersteuerung.** Agenten klicken und tippen in Desktop-Apps und arbeiten auf Mac und Windows in Ihrem angemeldeten Chrome.",
          "**Sprache.** Meetings, Diktat und Live-Gespräche sind vorhanden; laut Website bleibt Sprache aus, bis Sie Anbieterschlüssel für Aufnahme und Live-Gespräch hinterlegen.",
          "**Tempoangabe.** SimplexAI nennt 45,5 Token pro Sekunde für ein 125B-Modell auf einer RTX 3060 mit 12 GB und 64 GB RAM; laut [Hardware-Doku](https://heylinger.com/docs/hardware/compatibility) steht die vollständige Abnahme auf physischen 8- und 12-GiB-Karten noch aus."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Die eigene Vorgeschichte abfragen.** Durchsuchen Sie das Wiki aus Mails, Chats, Meetings und Dateien.",
          "**Ein Meeting aufnehmen** und mit allem anderen ablegen lassen.",
          "**Lange Aufgaben abgeben** an Hintergrundagenten oder ein Agententeam.",
          "**Vom Telefon aus freigeben** mit der Begleit-App, die sich mit Linger auf Ihrem Rechner verbindet."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Aus der Fehlertabelle der [Installationsanleitung](https://heylinger.com/docs/install/desktop-app) und der [README](https://github.com/simplexai-labs/linger).**"
        ],
        items: [
          "**Bei einer macOS-Abfrage „Nicht erlauben“ klicken.** Die Abfrage kommt nicht wieder; aktivieren Sie Linger unter Datenschutz & Sicherheit und starten Sie neu.",
          "**Sofortigen Bildschirmzugriff erwarten.** Die Bildschirmaufnahme gilt erst nach einem Neustart von Linger.",
          "**Fehler des Sandbox-Helfers unter Linux.** Führen Sie im entpackten Ordner `sudo chown root:root chrome-sandbox && sudo chmod 4755 chrome-sandbox` aus.",
          "**Ein Einrichtungsschritt schlägt fehl.** Nutzen Sie Save Diagnostics; laut Hersteller werden Passwörter und Schlüssel aus der Datei entfernt.",
          "**Das Docker-Testpasswort behalten.** Das README-Beispiel nutzt `test1234`; ändern Sie es, bevor andere den Server erreichen können."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Daten, Datenschutz und Lizenz",
        content: [
          "**Laut [Datenschutzerklärung](https://heylinger.com/privacy) erhebt SimplexAI keine Telemetrie zu Inhalten, Dateien, Eingaben oder lokalen Modellantworten.** Die Website selbst lädt den Google Tag Manager, und Daten verlassen Ihren Rechner über Dienste, die Sie einschalten, etwa entfernte Modelle, Composio-Anbindungen oder die Sprachdienste Soniox und xAI.",
          "Die [Lizenz](https://github.com/simplexai-labs/linger/blob/main/LICENSE) ist die Linger Open Source License auf Basis von Apache 2.0. Lokale und interne gewerbliche Nutzung ist erlaubt; für das Hosten für andere oder das Entfernen des Logos ist eine kommerzielle Lizenz nötig."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Lizenz / Preis",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[OpenClaw](/de/power-local-llm/openclaw-review)",
            Plattformen: "Mac, Windows, Linux",
            "Lizenz / Preis": "MIT / kostenlos",
            "Wichtigster Unterschied": "Framework für Agenten-Orchestrierung"
          },
          {
            App: "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            Plattformen: "Mac, Windows, Linux",
            "Lizenz / Preis": "MIT / kostenlos",
            "Wichtigster Unterschied": "Selbstverbessernder Agent mit dauerhaftem Gedächtnis"
          },
          {
            App: "[Atomic Bot](/de/power-local-llm/atomic-bot-review)",
            Plattformen: "Mac, Windows",
            "Lizenz / Preis": "PolyForm Noncommercial (desktop)",
            "Wichtigster Unterschied": "Desktop- und Cloud-Assistent auf OpenClaw-Basis"
          },
          {
            App: "[Odysseus](/de/power-local-llm/odysseus-review)",
            Plattformen: "Mac, Windows, Linux",
            "Lizenz / Preis": "AGPL-3.0 / kostenlos",
            "Wichtigster Unterschied": "Selbst gehosteter Arbeitsbereich für Chat, Agenten und Dokumente"
          }
        ],
        note: "Die Beschreibungen stammen aus den Verzeichniseinträgen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Läuft Linger komplett offline?",
            a: "Das Projekt nennt es local-first, nicht ausschließlich lokal. Ein lokales Modell hält die Modellaufrufe auf Ihrem Rechner, doch die Einrichtung lädt Modelle herunter und angebundene Dienste senden Daten nach außen."
          },
          {
            q: "Geht es ohne Grafikkarte?",
            a: "Nicht mit dem automatischen Plan für lokale Modelle, der Apple Silicon oder eine NVIDIA-Karte braucht. Die Alternative ist eine Cloud-Laufzeit."
          },
          {
            q: "Funktioniert die Handy-App allein?",
            a: "Nein. Sie verbindet sich mit Linger auf Ihrem Rechner und braucht Desktop 0.2.4 oder neuer."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Linger passt zu Besitzern eines leistungsfähigen Macs oder NVIDIA-PCs, die einen lokalen Agenten mit Langzeitgedächtnis wollen und ihm Grenzen setzen. Einschränkungen sind die Beta-Desktop-App, der unsignierte Windows-Build, Agenten ohne Sandbox und eine Lizenz mit Bedingungen. Tempo- und Qualitätsangaben stammen vom Hersteller."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Linger-Website](https://heylinger.com) — Produktbeschreibung und Download-Seite.",
          "[Sicherheitsdokumentation](https://heylinger.com/docs/security/data-and-privacy) — Datenwege und Vertrauensannahmen.",
          "[Datenschutzerklärung](https://heylinger.com/privacy) und [Nutzungsbedingungen](https://heylinger.com/terms) — Unternehmen und anwendbares Recht.",
          "[GitHub-Repository](https://github.com/simplexai-labs/linger) — README und Lizenz.",
          "[Release 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) — Dateien und Datum.",
          "[Installationsanleitung](https://heylinger.com/docs/install/desktop-app) und [Hardware-Kompatibilität](https://heylinger.com/docs/hardware/compatibility) — Einrichtung und Anforderungen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[OpenClaw im Überblick](/de/power-local-llm/openclaw-review) — Agenten-Orchestrierung auf dem eigenen Rechner.",
          "[Hermes Agent im Überblick](/de/power-local-llm/hermes-agent-review) — ein Agent mit dauerhaftem Gedächtnis.",
          "[Odysseus im Überblick](/de/power-local-llm/odysseus-review) — ein selbst gehosteter KI-Arbeitsbereich.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Avis Linger : un agent local qui se souvient du travail",
    seoTitle: "Avis Linger : un agent local qui se souvient du travail",
    intro: "Linger est un agent IA personnel de SimplexAI que vous faites tourner sur votre ordinateur, avec mémoire, routines et équipes d’agents. La version de bureau actuelle est la 0.2.10 (bêta), publiée le 30 décembre 2026. Cet article s’appuie sur le [site de Linger](https://heylinger.com), sa documentation et le [dépôt GitHub](https://github.com/simplexai-labs/linger), consultés le 1er janvier 2027.",
    metaDescription: "Avis Linger : un agent local qui classe e-mails, discussions et réunions dans un wiki commun. Installation, matériel, confidentialité et licence.",
    twitterDescription: "Avis Linger : un agent local qui classe e-mails, discussions et réunions dans un wiki commun. Installation, matériel, confidentialité et licence.",
    audience: "Les propriétaires d’un Mac Apple Silicon ou d’un PC NVIDIA qui envisagent de confier leurs fichiers, courriels et navigateur à un agent local.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Linger avis",
    targetKeywords: [
      "linger agent ia",
      "linger avis",
      "heylinger",
      "agent personnel ia locale",
      "linger simplexai",
      "assistant ia auto-hébergé"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**Linger est un agent personnel au code consultable qui garde une mémoire commune de votre travail : selon son éditeur, il classe chaque nuit e-mails, discussions et réunions dans des pages wiki que chaque agent peut interroger, sur votre appareil.** **Il fonctionne sur Mac, Windows ou Linux avec des modèles locaux possibles ; sa [documentation de sécurité](https://heylinger.com/docs/security/data-and-privacy) précise que les agents agissent avec vos droits, limités par des contrôles et des validations, et non par un bac à sable.**",
    quickAnswerTop: {
      fr: {
        question: "Que fait Linger, et à quoi a-t-il accès ?",
        answer: "Il construit une mémoire consultable de vos e-mails, discussions, réunions et fichiers, et confie des tâches à des agents. Son accès dépend du compte utilisé : selon l’éditeur, les agents ont les droits de leur environnement d’exécution, dont les fichiers, les applications connectées et le shell.",
        bullets: [
          "Selon la documentation, les applications externes n’écrivent qu’après votre confirmation.",
          "Pour des données qui doivent rester sur votre réseau, elle conseille un modèle local sans autres services.",
          "L’installateur Windows n’est pas signé ; le paquet macOS est signé et notarié.",
          "L’application de bureau est annoncée en bêta."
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
        label: "Avant d’installer Linger",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Linger ?",
        anchor: "what-is"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Comment installer Linger",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Données, confidentialité et licence",
        anchor: "privacy"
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
            text: "Linger est un agent personnel installé sur votre ordinateur qui tient une mémoire commune de vos courriels, discussions, réunions et fichiers."
          },
          {
            type: "plain-terms",
            text: "Vous donnez un objectif, des agents travaillent dans vos applications et, selon l’éditeur, demandent avant d’envoyer quoi que ce soit."
          }
        ],
        items: [
          "Version : 0.2.10 (bêta) du 30 décembre 2026.",
          "Les modèles locaux exigent un Mac Apple Silicon d’au moins 16 Gio ou un GPU NVIDIA d’au moins 8 Gio ; les Mac Intel ne sont pas pris en charge.",
          "Il faut aussi un moteur d’agent : Claude Code, Codex ou Pi.",
          "Licence : Apache 2.0 avec conditions supplémentaires, à lire si vous l’hébergez pour d’autres.",
          "Éditeur : SIMPLEX AI TECHNOLOGIES PTE. LTD., Singapour."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nos soins : cet article s’appuie sur la documentation, le dépôt et les fichiers publiés par l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Linger",
        content: "**Décidez avant le premier lancement quel ordinateur et quels comptes l’agent peut atteindre.**",
        items: [
          "Ce que l’installation rapide ne montre pas : selon la [documentation de sécurité](https://heylinger.com/docs/security/data-and-privacy), les validations réduisent les erreurs, mais le shell et le navigateur gardent l’accès réseau de votre compte.",
          "Limite connue : la [page de téléchargement](https://heylinger.com/download), datée du 2 décembre 2026, annonce encore les installateurs « coming soon », alors que la [version 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) les fournit déjà.",
          "Prudence : la [licence](https://github.com/simplexai-labs/linger/blob/main/LICENSE) interdit de proposer Linger à des tiers comme service hébergé sans autorisation écrite et impose de conserver le logo dans l’interface web.",
          "Alternatives : [OpenClaw](/fr/power-local-llm/openclaw-review), [Hermes Agent](/fr/power-local-llm/hermes-agent-review) ou [Odysseus](/fr/power-local-llm/odysseus-review)."
        ],
        note: "Consulté le 1er janvier 2027."
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que Linger ?",
        content: [
          "**Linger est un espace de travail où un assistant principal, Another Me, fait appel à d’autres agents pour les tâches longues.** Il tient un wiki de votre activité mis à jour chaque nuit, peut vous relancer, piloter des applications de bureau et Chrome, et enregistrer des réunions.",
          "Les modèles locaux tournent avec PolyStrata sur PC NVIDIA ou llama.cpp sur Apple Silicon, via le moteur Pi. Les modèles cloud via Claude Code, Codex ou Pi sont facultatifs et reçoivent alors vos requêtes et le contexte. Le dépôt a été créé le 10 novembre 2026 : le projet est jeune."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**L’application de bureau se télécharge sur GitHub Releases ; Docker Compose sert pour un serveur.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site web",
            "Comment l’obtenir": "[heylinger.com](https://heylinger.com)"
          },
          {
            Option: "macOS 14 ou plus, Apple Silicon",
            "Comment l’obtenir": "[DMG signé et notarié](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            Option: "Windows 11 x64",
            "Comment l’obtenir": "[Installateur ou ZIP portable, non signé](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            Option: "Linux x64, glibc 2.35 ou plus",
            "Comment l’obtenir": "[Archive tar.gz](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            Option: "Serveur pour plusieurs machines",
            "Comment l’obtenir": "[Guide Docker Compose](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            Option: "Téléphone",
            "Comment l’obtenir": "Application compagnon : bêta TestFlight (iOS) ou APK (Android), liée dans le [dépôt](https://github.com/simplexai-labs/linger)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        note: "Selon l’éditeur, la configuration vérifie la mémoire disponible avant de proposer un modèle ; voir la [compatibilité matérielle](https://heylinger.com/docs/hardware/compatibility)."
      },
      setup: {
        id: "setup",
        title: "Comment installer Linger",
        content: [
          "**L’ordre suit le [guide d’installation](https://heylinger.com/docs/install/desktop-app).**"
        ],
        numberedItems: [
          "Téléchargez le paquet de votre système depuis la dernière version.",
          "macOS : glissez Linger dans Applications. Windows : SmartScreen demande confirmation car l’installateur n’est pas signé ; « Informations complémentaires », puis « Exécuter quand même ». Linux : décompressez le tar.gz et lancez `linger`.",
          "Ouvrez Linger et choisissez Quick Install.",
          "Choisissez un environnement d’exécution (Claude Code, Codex ou Pi) et, au besoin, un modèle local, puis validez le téléchargement.",
          "Sous macOS, accordez les autorisations que les agents doivent utiliser.",
          "Envoyez un premier message à Another Me, l’assistant principal."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**D’après le [guide d’installation](https://heylinger.com/docs/install/desktop-app) et la [page matériel](https://heylinger.com/docs/hardware/compatibility) ; les valeurs en GiB sont celles de l’éditeur.**"
        ],
        items: [
          "**Mac :** Apple Silicon, macOS 14 ou plus récent ; 16 GiB de mémoire unifiée au moins pour un modèle local. Les Mac Intel ne sont pas pris en charge.",
          "**Windows et Linux :** Windows 11 x64, ou Linux x64 avec glibc 2.35 ou plus récent ; GPU NVIDIA avec au moins 8 GiB de VRAM pour un modèle local.",
          "**RAM système :** les configurations de référence pour les cartes de 8 à 16 GiB utilisent 32 GiB, dont 28 GiB libres.",
          "**Pilote :** les modèles PolyStrata exigent la branche 580 ou plus récente du pilote NVIDIA.",
          "**Maturité :** l’éditeur indique que la validation complète sur de vraies cartes 8 et 12 GiB est encore en cours."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Ce sont les choix par défaut de l’éditeur pour une machine au repos avec assez de mémoire libre ([tableaux](https://heylinger.com/docs/hardware/compatibility)). Vous pouvez aussi brancher un serveur de modèles local existant (BYOK) ; le cloud reste facultatif.**"
        ],
        columns: [
          "Votre matériel",
          "Modèle local par défaut (moteur)"
        ],
        rows: [
          {
            "Votre matériel": "Mac, 16 ou 24 GiB",
            "Modèle local par défaut (moteur)": "Qwen4 35B-A3B (PolyStrata Metal)"
          },
          {
            "Votre matériel": "Mac, 32 GiB",
            "Modèle local par défaut (moteur)": "Inkling 2 Mini (llama.cpp Metal)"
          },
          {
            "Votre matériel": "NVIDIA, 8 à 32 GiB de VRAM",
            "Modèle local par défaut (moteur)": "Inkling 2 Mini (PolyStrata)"
          },
          {
            "Votre matériel": "NVIDIA, 48 ou 96 GiB de VRAM",
            "Modèle local par défaut (moteur)": "Qwen4 35B-A3B (llama.cpp CUDA)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Chaque point vient de la documentation de l’éditeur.**"
        ],
        items: [
          "**Mémoire et wiki.** Courriels, discussions, réunions et fichiers sont classés dans des pages consultables par tous les agents.",
          "**Équipes d’agents et travail en arrière-plan.** L’assistant peut créer des agents et confier les tâches longues à des copies en arrière-plan.",
          "**Contrôle de l’ordinateur.** Les agents cliquent et saisissent dans les applications et, sur Mac et Windows, utilisent votre Chrome connecté.",
          "**Voix.** Réunions, dictée et conversation en direct existent ; selon le site, la voix reste désactivée tant que vous n’ajoutez pas les clés des fournisseurs d’enregistrement et de conversation.",
          "**Vitesse annoncée.** SimplexAI indique 45,5 tokens par seconde pour un modèle 125B sur RTX 3060 12 Go avec 64 Go de RAM ; sa [documentation matérielle](https://heylinger.com/docs/hardware/compatibility) précise que la validation complète sur de vraies cartes de 8 et 12 Gio reste à faire."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Interroger votre historique.** Cherchez dans le wiki construit à partir de vos e-mails, discussions, réunions et fichiers.",
          "**Enregistrer une réunion** et la faire classer avec le reste.",
          "**Déléguer les longues tâches** à des agents en arrière-plan ou à une équipe d’agents.",
          "**Valider depuis le téléphone** avec l’application compagnon, qui se connecte à Linger sur votre ordinateur."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**D’après le tableau de dépannage du [guide d’installation](https://heylinger.com/docs/install/desktop-app) et le [README](https://github.com/simplexai-labs/linger).**"
        ],
        items: [
          "**Cliquer sur « Ne pas autoriser » dans macOS.** La demande ne revient pas ; activez Linger dans Confidentialité et sécurité puis relancez-le.",
          "**Attendre un accès immédiat à l’écran.** L’enregistrement d’écran ne s’applique qu’après redémarrage de Linger.",
          "**Erreur du bac à sable Chrome sous Linux.** Dans le dossier décompressé, lancez `sudo chown root:root chrome-sandbox && sudo chmod 4755 chrome-sandbox`.",
          "**Une étape d’installation échoue.** Utilisez Save Diagnostics ; selon l’éditeur, mots de passe et clés sont retirés du fichier.",
          "**Garder le mot de passe de test Docker.** L’exemple du README utilise `test1234` ; changez-le avant que d’autres puissent atteindre le serveur."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Données, confidentialité et licence",
        content: [
          "**La [politique de confidentialité](https://heylinger.com/privacy) indique que SimplexAI ne collecte aucune télémétrie sur le contenu, les fichiers, les requêtes ou les réponses du modèle local.** Le site web charge Google Tag Manager, et des données quittent votre machine via les services que vous activez : modèles distants, connecteurs Composio ou services vocaux Soniox et xAI.",
          "La [licence](https://github.com/simplexai-labs/linger/blob/main/LICENSE) est la Linger Open Source License, basée sur Apache 2.0. L’usage local et commercial interne est permis ; une licence commerciale est requise pour l’héberger pour autrui ou retirer le logo."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Licence / prix",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            Plateformes: "Mac, Windows, Linux",
            "Licence / prix": "MIT / gratuit",
            "Différence principale": "Framework d’orchestration d’agents"
          },
          {
            Application: "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            Plateformes: "Mac, Windows, Linux",
            "Licence / prix": "MIT / gratuit",
            "Différence principale": "Agent auto-améliorant à mémoire persistante"
          },
          {
            Application: "[Atomic Bot](/fr/power-local-llm/atomic-bot-review)",
            Plateformes: "Mac, Windows",
            "Licence / prix": "PolyForm Noncommercial (desktop)",
            "Différence principale": "Assistant de bureau et cloud bâti sur OpenClaw"
          },
          {
            Application: "[Odysseus](/fr/power-local-llm/odysseus-review)",
            Plateformes: "Mac, Windows, Linux",
            "Licence / prix": "AGPL-3.0 / gratuit",
            "Différence principale": "Espace auto-hébergé pour chat, agents et documents"
          }
        ],
        note: "Les descriptions viennent des fiches de l’annuaire."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Linger fonctionne-t-il entièrement hors ligne ?",
            a: "Le projet se dit local-first, pas exclusivement local. Un modèle local garde les appels sur votre machine, mais l’installation télécharge des modèles et les services connectés envoient des données."
          },
          {
            q: "Peut-on s’en servir sans carte graphique ?",
            a: "Pas avec le plan automatique de modèle local, qui exige Apple Silicon ou un GPU NVIDIA. L’autre voie est un modèle cloud."
          },
          {
            q: "L’application mobile est-elle autonome ?",
            a: "Non. Elle se connecte au Linger de votre ordinateur et requiert la version de bureau 0.2.4 ou plus."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Linger convient aux possesseurs d’un Mac ou d’un PC NVIDIA puissant qui veulent un agent local à mémoire longue et sont prêts à le cadrer. Ses limites : une application de bureau en bêta, une version Windows non signée, des agents sans bac à sable et une licence assortie de conditions. Les chiffres de vitesse et de qualité viennent de l’éditeur."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Linger](https://heylinger.com) — présentation et page de téléchargement.",
          "[Documentation de sécurité](https://heylinger.com/docs/security/data-and-privacy) — circulation des données et hypothèses de confiance.",
          "[Politique de confidentialité](https://heylinger.com/privacy) et [conditions](https://heylinger.com/terms) — société et droit applicable.",
          "[Dépôt GitHub](https://github.com/simplexai-labs/linger) — README et licence.",
          "[Version 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) — fichiers et date.",
          "[Guide d’installation](https://heylinger.com/docs/install/desktop-app) et [compatibilité matérielle](https://heylinger.com/docs/hardware/compatibility) — mise en place et prérequis."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Présentation d’OpenClaw](/fr/power-local-llm/openclaw-review) — orchestration d’agents sur votre machine.",
          "[Présentation de Hermes Agent](/fr/power-local-llm/hermes-agent-review) — un agent à mémoire persistante.",
          "[Présentation d’Odysseus](/fr/power-local-llm/odysseus-review) — un espace d’IA auto-hébergé.",
          "[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "Reseña de Linger: un agente local que recuerda tu trabajo",
    seoTitle: "Reseña de Linger: un agente local que recuerda tu trabajo",
    intro: "Linger es un agente de IA personal de SimplexAI que se ejecuta en tu propio ordenador, con memoria, rutinas y equipos de agentes. La versión de escritorio actual es la 0.2.10 (beta), publicada el 30 de diciembre de 2026. Esta reseña se basa en la [web de Linger](https://heylinger.com), su documentación y el [repositorio de GitHub](https://github.com/simplexai-labs/linger), consultados el 1 de enero de 2027.",
    metaDescription: "Reseña de Linger: un agente local que archiva correos, chats y reuniones en una wiki compartida. Instalación, hardware, privacidad y licencia.",
    twitterDescription: "Reseña de Linger: un agente local que archiva correos, chats y reuniones en una wiki compartida. Instalación, hardware, privacidad y licencia.",
    audience: "Personas con un Mac Apple Silicon o un PC NVIDIA que piensan confiar sus archivos, correo y navegador a un agente local.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Linger opiniones",
    targetKeywords: [
      "linger agente ia",
      "linger opiniones",
      "heylinger",
      "agente personal ia local",
      "linger simplexai",
      "asistente ia autoalojado"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**Linger es un agente personal de código disponible que mantiene una memoria compartida de tu trabajo: según su creador, cada noche archiva correos, chats y reuniones en páginas wiki que todos los agentes pueden consultar, en tu dispositivo.** **Funciona en Mac, Windows o Linux y puede usar modelos locales; su [documentación de seguridad](https://heylinger.com/docs/security/data-and-privacy) indica que los agentes actúan con tus permisos y se limitan con comprobaciones y aprobaciones, no con un sandbox.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué hace Linger y a qué puede acceder?",
        answer: "Crea una memoria consultable de tus correos, chats, reuniones y archivos y reparte tareas entre agentes. A qué accede depende de la cuenta en la que se ejecuta: según el creador, los agentes tienen el acceso de su entorno de ejecución, incluidos archivos, apps con sesión iniciada y la terminal.",
        bullets: [
          "Según la documentación, las apps externas solo escriben tras tu confirmación.",
          "Para datos que deben quedarse en tu red, recomienda un modelo local y no activar otros servicios.",
          "El instalador de Windows no está firmado; el paquete de macOS está firmado y notarizado.",
          "La app de escritorio está marcada como beta."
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
        label: "Antes de instalar Linger",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Linger?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Linger",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Datos, privacidad y licencia",
        anchor: "privacy"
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
            text: "Linger es un agente personal que se ejecuta en tu equipo y mantiene una memoria común de tu correo, chats, reuniones y archivos."
          },
          {
            type: "plain-terms",
            text: "Le das un objetivo, los agentes trabajan en tus apps y, según el fabricante, preguntan antes de enviar nada."
          }
        ],
        items: [
          "Versión: 0.2.10 (beta) del 30 de diciembre de 2026.",
          "Los modelos locales exigen un Mac Apple Silicon de 16 GiB o más, o una GPU NVIDIA de 8 GiB o más; los Mac Intel no son compatibles.",
          "También necesitas un entorno de agentes: Claude Code, Codex o Pi.",
          "Licencia: Apache 2.0 con condiciones adicionales, relevantes si lo alojas para terceros.",
          "Fabricante: SIMPLEX AI TECHNOLOGIES PTE. LTD., Singapur."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba práctica: esta reseña se basa en la documentación, el repositorio y los archivos publicados por el creador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Linger",
        content: "**Decide antes del primer uso qué equipo y qué cuentas puede alcanzar el agente.**",
        items: [
          "Lo que no muestra la instalación rápida: según la [documentación de seguridad](https://heylinger.com/docs/security/data-and-privacy), las aprobaciones reducen errores, pero la terminal y el navegador conservan el acceso de red de tu cuenta.",
          "Límite conocido: la [página de descarga](https://heylinger.com/download), fechada el 2 de diciembre de 2026, aún anuncia los instaladores como «coming soon», aunque la [versión 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) ya los incluye.",
          "Cuidado: la [licencia](https://github.com/simplexai-labs/linger/blob/main/LICENSE) prohíbe ofrecer Linger a terceros como servicio alojado sin permiso por escrito y exige mantener el logotipo en la interfaz web.",
          "Alternativas: [OpenClaw](/es/power-local-llm/openclaw-review), [Hermes Agent](/es/power-local-llm/hermes-agent-review) u [Odysseus](/es/power-local-llm/odysseus-review)."
        ],
        note: "Leído el 1 de enero de 2027."
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Linger?",
        content: [
          "**Linger es un espacio de trabajo en el que un asistente principal, Another Me, incorpora otros agentes para tareas largas.** Mantiene una wiki de tu trabajo que se actualiza cada noche, puede avisarte por iniciativa propia, manejar apps de escritorio y Chrome y grabar reuniones.",
          "Los modelos locales funcionan con PolyStrata en PC NVIDIA o llama.cpp en Apple Silicon mediante el entorno Pi. Los modelos en la nube a través de Claude Code, Codex o Pi son opcionales y reciben tus peticiones y el contexto cuando los usas. El repositorio se creó el 10 de noviembre de 2026: el proyecto es joven."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**La app de escritorio se descarga en GitHub Releases; para servidores existe Docker Compose.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[heylinger.com](https://heylinger.com)"
          },
          {
            "Opción": "macOS 14 o posterior, Apple Silicon",
            "Cómo conseguirlo": "[DMG firmado y notarizado](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "Opción": "Windows 11 x64",
            "Cómo conseguirlo": "[Instalador o ZIP portátil, sin firma](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "Opción": "Linux x64, glibc 2.35 o superior",
            "Cómo conseguirlo": "[Archivo tar.gz](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "Opción": "Servidor para varios equipos",
            "Cómo conseguirlo": "[Guía de Docker Compose](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "Opción": "Teléfono",
            "Cómo conseguirlo": "App complementaria: beta de TestFlight (iOS) o APK (Android), enlazada en el [repositorio](https://github.com/simplexai-labs/linger)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        note: "El fabricante indica que la configuración comprueba la memoria libre antes de proponer un modelo; consulta la [compatibilidad de hardware](https://heylinger.com/docs/hardware/compatibility)."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Linger",
        content: [
          "**El orden sigue la [guía de instalación](https://heylinger.com/docs/install/desktop-app).**"
        ],
        numberedItems: [
          "Descarga el paquete de tu sistema desde la última versión.",
          "macOS: arrastra Linger a Aplicaciones. Windows: SmartScreen pide confirmación porque el instalador no está firmado; «Más información» y «Ejecutar de todas formas». Linux: descomprime el tar.gz y abre `linger`.",
          "Abre Linger y elige Quick Install.",
          "Elige un entorno de ejecución (Claude Code, Codex o Pi) y, si quieres, un modelo local, y aprueba la descarga.",
          "En macOS, concede los permisos que quieras que usen los agentes.",
          "Envía el primer mensaje a Another Me, el asistente principal."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Según la [guía de instalación](https://heylinger.com/docs/install/desktop-app) y la [página de hardware](https://heylinger.com/docs/hardware/compatibility); las cifras en GiB son del creador.**"
        ],
        items: [
          "**Mac:** Apple Silicon con macOS 14 o posterior; 16 GiB de memoria unificada o más para un modelo local. No admite Macs con Intel.",
          "**Windows y Linux:** Windows 11 x64, o Linux x64 con glibc 2.35 o posterior; GPU NVIDIA con 8 GiB de VRAM o más para un modelo local.",
          "**RAM del sistema:** las configuraciones de referencia para tarjetas de 8 a 16 GiB usan 32 GiB, con 28 GiB libres.",
          "**Controlador:** los modelos PolyStrata necesitan la rama 580 o posterior del controlador NVIDIA.",
          "**Madurez:** según el creador, la validación completa en tarjetas reales de 8 y 12 GiB sigue pendiente."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Son los planes por defecto del creador para equipos en reposo con memoria libre suficiente ([tablas](https://heylinger.com/docs/hardware/compatibility)). También puedes conectar un servidor de modelos local que ya tengas (BYOK); la nube es opcional.**"
        ],
        columns: [
          "Tu hardware",
          "Modelo local por defecto (motor)"
        ],
        rows: [
          {
            "Tu hardware": "Mac, 16 o 24 GiB",
            "Modelo local por defecto (motor)": "Qwen4 35B-A3B (PolyStrata Metal)"
          },
          {
            "Tu hardware": "Mac, 32 GiB",
            "Modelo local por defecto (motor)": "Inkling 2 Mini (llama.cpp Metal)"
          },
          {
            "Tu hardware": "NVIDIA, de 8 a 32 GiB de VRAM",
            "Modelo local por defecto (motor)": "Inkling 2 Mini (PolyStrata)"
          },
          {
            "Tu hardware": "NVIDIA, 48 o 96 GiB de VRAM",
            "Modelo local por defecto (motor)": "Qwen4 35B-A3B (llama.cpp CUDA)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Cada punto procede de la documentación del creador.**"
        ],
        items: [
          "**Memoria y wiki.** Correo, chats, reuniones y archivos se ordenan en páginas que todos los agentes pueden consultar.",
          "**Equipos de agentes y trabajo en segundo plano.** El asistente puede crear agentes y delegar tareas largas en copias en segundo plano.",
          "**Control del ordenador.** Los agentes hacen clic y escriben en apps y, en Mac y Windows, usan tu Chrome con la sesión iniciada.",
          "**Voz.** Hay reuniones, dictado y conversación en vivo; según la web, la voz sigue desactivada hasta que añadas las claves de los proveedores de grabación y conversación.",
          "**Velocidad declarada.** SimplexAI informa de 45,5 tokens por segundo con un modelo 125B en una RTX 3060 de 12 GB y 64 GB de RAM; su [documentación de hardware](https://heylinger.com/docs/hardware/compatibility) añade que falta la validación completa en tarjetas físicas de 8 y 12 GiB."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Consultar tu propio historial.** Busca en la wiki creada con correos, chats, reuniones y archivos.",
          "**Grabar una reunión** y archivarla junto con lo demás.",
          "**Delegar tareas largas** en agentes en segundo plano o en un equipo de agentes.",
          "**Aprobar desde el móvil** con la app complementaria, que se conecta a Linger en tu ordenador."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**De la tabla de problemas de la [guía de instalación](https://heylinger.com/docs/install/desktop-app) y el [README](https://github.com/simplexai-labs/linger).**"
        ],
        items: [
          "**Pulsar «No permitir» en un aviso de macOS.** El aviso no vuelve; activa Linger en Privacidad y seguridad y reinícialo.",
          "**Esperar acceso a la pantalla al instante.** La grabación de pantalla solo se aplica tras reiniciar Linger.",
          "**Error del sandbox de Chrome en Linux.** En la carpeta descomprimida ejecuta `sudo chown root:root chrome-sandbox && sudo chmod 4755 chrome-sandbox`.",
          "**Falla un paso de instalación.** Usa Save Diagnostics; según el creador, el archivo no incluye contraseñas ni claves.",
          "**Dejar la contraseña de prueba de Docker.** El ejemplo del README usa `test1234`; cámbiala antes de que otros puedan acceder al servidor."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datos, privacidad y licencia",
        content: [
          "**La [política de privacidad](https://heylinger.com/privacy) dice que SimplexAI no recoge telemetría del contenido, archivos, peticiones ni respuestas del modelo local.** La web carga Google Tag Manager, y salen datos de tu equipo por los servicios que actives: modelos remotos, conectores de Composio o los servicios de voz Soniox y xAI.",
          "La [licencia](https://github.com/simplexai-labs/linger/blob/main/LICENSE) es la Linger Open Source License, basada en Apache 2.0. Se permite el uso local y comercial interno; hace falta licencia comercial para alojarlo para terceros o quitar el logotipo."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Licencia / precio",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licencia / precio": "MIT / gratis",
            "Diferencia principal": "Framework de orquestación de agentes"
          },
          {
            "Aplicación": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licencia / precio": "MIT / gratis",
            "Diferencia principal": "Agente que se automejora con memoria persistente"
          },
          {
            "Aplicación": "[Atomic Bot](/es/power-local-llm/atomic-bot-review)",
            Plataformas: "Mac, Windows",
            "Licencia / precio": "PolyForm Noncommercial (desktop)",
            "Diferencia principal": "Asistente de escritorio y nube basado en OpenClaw"
          },
          {
            "Aplicación": "[Odysseus](/es/power-local-llm/odysseus-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licencia / precio": "AGPL-3.0 / gratis",
            "Diferencia principal": "Espacio autoalojado para chat, agentes y documentos"
          }
        ],
        note: "Las descripciones proceden de las fichas del directorio."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona Linger totalmente sin conexión?",
            a: "El proyecto se define como local primero, no solo local. Un modelo local mantiene las llamadas en tu equipo, pero la instalación descarga modelos y los servicios conectados envían datos."
          },
          {
            q: "¿Se puede usar sin tarjeta gráfica?",
            a: "No con el plan automático de modelo local, que requiere Apple Silicon o una GPU NVIDIA. La otra vía es un entorno en la nube."
          },
          {
            q: "¿La app del móvil funciona sola?",
            a: "No. Se conecta con Linger en tu ordenador y necesita la versión de escritorio 0.2.4 o posterior."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Linger encaja con quien tiene un Mac o un PC NVIDIA potente, quiere un agente local con memoria a largo plazo y está dispuesto a ponerle límites. Sus limitaciones son una app de escritorio en beta, una versión de Windows sin firmar, agentes sin sandbox y una licencia con condiciones. Las cifras de velocidad y calidad son del creador."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de Linger](https://heylinger.com) — descripción y página de descarga.",
          "[Documentación de seguridad](https://heylinger.com/docs/security/data-and-privacy) — recorrido de los datos y supuestos de confianza.",
          "[Política de privacidad](https://heylinger.com/privacy) y [condiciones](https://heylinger.com/terms) — empresa y ley aplicable.",
          "[Repositorio de GitHub](https://github.com/simplexai-labs/linger) — README y licencia.",
          "[Versión 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) — archivos y fecha.",
          "[Guía de instalación](https://heylinger.com/docs/install/desktop-app) y [compatibilidad de hardware](https://heylinger.com/docs/hardware/compatibility) — instalación y requisitos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de OpenClaw](/es/power-local-llm/openclaw-review) — orquestación de agentes en tu equipo.",
          "[Análisis de Hermes Agent](/es/power-local-llm/hermes-agent-review) — un agente con memoria persistente.",
          "[Análisis de Odysseus](/es/power-local-llm/odysseus-review) — un espacio de IA autoalojado.",
          "[Directorio de aplicaciones de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Análise do Linger: agente local que lembra do seu trabalho",
    seoTitle: "Análise do Linger: agente local que lembra do seu trabalho",
    intro: "O Linger é um agente de IA pessoal da SimplexAI que roda no seu próprio computador, com memória, rotinas e equipes de agentes. A versão atual para desktop é a 0.2.10 (beta), publicada em 30 de dezembro de 2026. Esta análise se baseia no [site do Linger](https://heylinger.com), na documentação e no [repositório no GitHub](https://github.com/simplexai-labs/linger), consultados em 1º de janeiro de 2027.",
    metaDescription: "Análise do Linger: um agente local que organiza e-mails, chats e reuniões em um wiki compartilhado. Instalação, hardware, privacidade e licença.",
    twitterDescription: "Análise do Linger: um agente local que organiza e-mails, chats e reuniões em um wiki compartilhado. Instalação, hardware, privacidade e licença.",
    audience: "Quem tem um Mac Apple Silicon ou um PC com NVIDIA e pensa em confiar arquivos, e-mail e navegador a um agente local.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Linger análise",
    targetKeywords: [
      "linger agente de ia",
      "linger análise",
      "heylinger",
      "agente pessoal ia local",
      "linger simplexai",
      "assistente de ia auto-hospedado"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**O Linger é um agente pessoal de código disponível que mantém uma memória compartilhada do seu trabalho: segundo o fabricante, ele organiza todas as noites e-mails, chats e reuniões em páginas de wiki que todos os agentes podem consultar, no seu dispositivo.** **Roda em Mac, Windows ou Linux e pode usar modelos locais; a [documentação de segurança](https://heylinger.com/docs/security/data-and-privacy) informa que os agentes agem com a sua autoridade e são limitados por verificações e aprovações, não por um sandbox.**",
    quickAnswerTop: {
      pt: {
        question: "O que o Linger faz e o que ele consegue acessar?",
        answer: "Ele cria uma memória pesquisável de e-mails, chats, reuniões e arquivos e distribui tarefas a agentes. O que ele alcança depende da conta em que roda: segundo o fabricante, os agentes têm o acesso do ambiente de execução, incluindo arquivos, apps conectados e o shell.",
        bullets: [
          "Segundo a documentação, apps externos só gravam depois da sua confirmação.",
          "Para dados que precisam ficar na sua rede, ela recomenda um modelo local e nenhum outro serviço ativo.",
          "O instalador para Windows não é assinado; o pacote para macOS é assinado e notarizado.",
          "O app de desktop está marcado como beta."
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
        label: "Antes de instalar o Linger",
        anchor: "before-you-install"
      },
      {
        label: "O que é Linger?",
        anchor: "what-is"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Linger",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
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
        label: "Dados, privacidade e licença",
        anchor: "privacy"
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
        label: "Leia também",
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
            text: "O Linger é um agente pessoal que roda no seu computador e mantém uma memória comum de e-mails, conversas, reuniões e arquivos."
          },
          {
            type: "plain-terms",
            text: "Você define um objetivo, os agentes trabalham nos seus apps e, segundo o fabricante, perguntam antes de enviar algo."
          }
        ],
        items: [
          "Versão: 0.2.10 (beta) de 30 de dezembro de 2026.",
          "Modelos locais exigem Mac Apple Silicon com 16 GiB ou mais, ou GPU NVIDIA com 8 GiB ou mais; Macs Intel não são suportados.",
          "Também é preciso um ambiente de agentes: Claude Code, Codex ou Pi.",
          "Licença: Apache 2.0 com condições adicionais, relevantes se você hospedar para terceiros.",
          "Fabricante: SIMPLEX AI TECHNOLOGIES PTE. LTD., Singapura."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática: esta análise se baseia na documentação, no repositório e nos arquivos publicados pelo fabricante."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Linger",
        content: "**Antes do primeiro uso, decida qual computador e quais contas o agente pode alcançar.**",
        items: [
          "O que a instalação rápida não mostra: segundo a [documentação de segurança](https://heylinger.com/docs/security/data-and-privacy), as aprovações reduzem erros, mas terminal e navegador mantêm o acesso de rede da sua conta.",
          "Limite conhecido: a [página de download](https://heylinger.com/download), datada de 2 de dezembro de 2026, ainda anuncia os instaladores como \"coming soon\", embora a [versão 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) já os traga.",
          "Cuidado: a [licença](https://github.com/simplexai-labs/linger/blob/main/LICENSE) proíbe oferecer o Linger a terceiros como serviço hospedado sem autorização por escrito e exige manter o logotipo na interface web.",
          "Alternativas: [OpenClaw](/pt/power-local-llm/openclaw-review), [Hermes Agent](/pt/power-local-llm/hermes-agent-review) ou [Odysseus](/pt/power-local-llm/odysseus-review)."
        ],
        note: "Lido em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is",
        title: "O que é Linger?",
        content: [
          "**O Linger é um espaço de trabalho em que um assistente principal, o Another Me, chama outros agentes para tarefas longas.** Ele mantém uma wiki do seu trabalho atualizada toda noite, pode avisar por conta própria, operar apps de desktop e o Chrome e gravar reuniões.",
          "Modelos locais rodam com PolyStrata em PCs NVIDIA ou llama.cpp em Apple Silicon, pelo ambiente Pi. Modelos na nuvem via Claude Code, Codex ou Pi são opcionais e recebem seus pedidos e o contexto quando usados. O repositório foi criado em 10 de novembro de 2026, então o projeto é novo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O app de desktop é baixado no GitHub Releases; para servidor há Docker Compose.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[heylinger.com](https://heylinger.com)"
          },
          {
            "Opção": "macOS 14 ou mais novo, Apple Silicon",
            "Como obter": "[DMG assinado e notarizado](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "Opção": "Windows 11 x64",
            "Como obter": "[Instalador ou ZIP portátil, sem assinatura](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "Opção": "Linux x64, glibc 2.35 ou mais novo",
            "Como obter": "[Arquivo tar.gz](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "Opção": "Servidor para vários computadores",
            "Como obter": "[Guia do Docker Compose](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "Opção": "Celular",
            "Como obter": "App complementar: beta no TestFlight (iOS) ou APK (Android), com link no [repositório](https://github.com/simplexai-labs/linger)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        note: "O fabricante informa que a configuração verifica a memória livre antes de sugerir um modelo; veja a [compatibilidade de hardware](https://heylinger.com/docs/hardware/compatibility)."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Linger",
        content: [
          "**A ordem segue o [guia de instalação](https://heylinger.com/docs/install/desktop-app).**"
        ],
        numberedItems: [
          "Baixe o pacote do seu sistema na versão mais recente.",
          "macOS: arraste o Linger para Aplicativos. Windows: o SmartScreen pede confirmação porque o instalador não é assinado; \"Mais informações\" e depois \"Executar assim mesmo\". Linux: descompacte o tar.gz e abra `linger`.",
          "Abra o Linger e escolha Quick Install.",
          "Escolha um ambiente de execução (Claude Code, Codex ou Pi) e, se quiser, um modelo local, e aprove o download.",
          "No macOS, conceda as permissões que os agentes devem usar.",
          "Envie a primeira mensagem ao Another Me, o assistente principal."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Conforme o [guia de instalação](https://heylinger.com/docs/install/desktop-app) e a [página de hardware](https://heylinger.com/docs/hardware/compatibility); os valores em GiB são do fabricante.**"
        ],
        items: [
          "**Mac:** Apple Silicon com macOS 14 ou mais novo; 16 GiB de memória unificada ou mais para um modelo local. Macs Intel não são suportados.",
          "**Windows e Linux:** Windows 11 x64 ou Linux x64 com glibc 2.35 ou mais nova; GPU NVIDIA com 8 GiB de VRAM ou mais para um modelo local.",
          "**RAM do sistema:** as configurações de referência para placas de 8 a 16 GiB usam 32 GiB, com 28 GiB livres.",
          "**Driver:** os modelos PolyStrata exigem o ramo 580 ou mais novo do driver NVIDIA.",
          "**Maturidade:** segundo o fabricante, a validação completa em placas físicas de 8 e 12 GiB ainda está pendente."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**Estes são os planos padrão do fabricante para máquinas ociosas com memória livre suficiente ([tabelas](https://heylinger.com/docs/hardware/compatibility)). Você também pode conectar um servidor de modelos local que já use (BYOK); a nuvem é opcional.**"
        ],
        columns: [
          "Seu hardware",
          "Modelo local padrão (motor)"
        ],
        rows: [
          {
            "Seu hardware": "Mac, 16 ou 24 GiB",
            "Modelo local padrão (motor)": "Qwen4 35B-A3B (PolyStrata Metal)"
          },
          {
            "Seu hardware": "Mac, 32 GiB",
            "Modelo local padrão (motor)": "Inkling 2 Mini (llama.cpp Metal)"
          },
          {
            "Seu hardware": "NVIDIA, de 8 a 32 GiB de VRAM",
            "Modelo local padrão (motor)": "Inkling 2 Mini (PolyStrata)"
          },
          {
            "Seu hardware": "NVIDIA, 48 ou 96 GiB de VRAM",
            "Modelo local padrão (motor)": "Qwen4 35B-A3B (llama.cpp CUDA)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Cada item vem da documentação do fabricante.**"
        ],
        items: [
          "**Memória e wiki.** E-mails, conversas, reuniões e arquivos são organizados em páginas que todos os agentes consultam.",
          "**Equipes de agentes e trabalho em segundo plano.** O assistente pode criar agentes e passar tarefas longas a cópias em segundo plano.",
          "**Uso do computador.** Os agentes clicam e digitam em apps e, no Mac e no Windows, usam o seu Chrome já conectado.",
          "**Voz.** Há reuniões, ditado e conversa ao vivo; segundo o site, a voz fica desligada até você adicionar as chaves dos provedores de gravação e conversa.",
          "**Velocidade informada.** A SimplexAI cita 45,5 tokens por segundo com um modelo 125B em uma RTX 3060 de 12 GB e 64 GB de RAM; a [documentação de hardware](https://heylinger.com/docs/hardware/compatibility) diz que falta a validação completa em placas físicas de 8 e 12 GiB."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Consultar o próprio histórico.** Pesquise o wiki montado com e-mails, chats, reuniões e arquivos.",
          "**Gravar uma reunião** e arquivá-la com o restante.",
          "**Passar tarefas longas** para agentes em segundo plano ou uma equipe de agentes.",
          "**Aprovar pelo celular** com o app complementar, que se conecta ao Linger no computador."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Da tabela de problemas do [guia de instalação](https://heylinger.com/docs/install/desktop-app) e do [README](https://github.com/simplexai-labs/linger).**"
        ],
        items: [
          "**Clicar em \"Não Permitir\" em um aviso do macOS.** O aviso não volta; ative o Linger em Privacidade e Segurança e reinicie.",
          "**Esperar acesso imediato à tela.** A Gravação de Tela só vale depois de reiniciar o Linger.",
          "**Erro do sandbox do Chrome no Linux.** Na pasta descompactada, execute `sudo chown root:root chrome-sandbox && sudo chmod 4755 chrome-sandbox`.",
          "**Uma etapa da instalação falha.** Use Save Diagnostics; segundo o fabricante, senhas e chaves são removidas do arquivo.",
          "**Manter a senha de teste do Docker.** O exemplo do README usa `test1234`; troque-a antes que outras pessoas alcancem o servidor."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Dados, privacidade e licença",
        content: [
          "**A [política de privacidade](https://heylinger.com/privacy) afirma que a SimplexAI não coleta telemetria de conteúdo, arquivos, pedidos nem respostas do modelo local.** O site carrega o Google Tag Manager, e dados saem do seu computador pelos serviços que você ligar: modelos remotos, conectores Composio ou os serviços de voz Soniox e xAI.",
          "A [licença](https://github.com/simplexai-labs/linger/blob/main/LICENSE) é a Linger Open Source License, baseada na Apache 2.0. O uso local e comercial interno é permitido; hospedar para terceiros ou remover o logotipo exige licença comercial."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Licença / preço",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença / preço": "MIT / grátis",
            "Principal diferença": "Framework de orquestração de agentes"
          },
          {
            Aplicativo: "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença / preço": "MIT / grátis",
            "Principal diferença": "Agente que se aprimora, com memória persistente"
          },
          {
            Aplicativo: "[Atomic Bot](/pt/power-local-llm/atomic-bot-review)",
            Plataformas: "Mac, Windows",
            "Licença / preço": "PolyForm Noncommercial (desktop)",
            "Principal diferença": "Assistente de desktop e nuvem sobre o OpenClaw"
          },
          {
            Aplicativo: "[Odysseus](/pt/power-local-llm/odysseus-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença / preço": "AGPL-3.0 / grátis",
            "Principal diferença": "Espaço auto-hospedado para chat, agentes e documentos"
          }
        ],
        note: "As descrições vêm dos registros do diretório."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Linger funciona totalmente offline?",
            a: "O projeto se define como local em primeiro lugar, não apenas local. Um modelo local mantém as chamadas no computador, mas a instalação baixa modelos e serviços conectados enviam dados."
          },
          {
            q: "Dá para usar sem placa de vídeo?",
            a: "Não com o plano automático de modelo local, que exige Apple Silicon ou GPU NVIDIA. A outra opção é um ambiente na nuvem."
          },
          {
            q: "O app de celular funciona sozinho?",
            a: "Não. Ele se conecta ao Linger no seu computador e pede a versão de desktop 0.2.4 ou mais nova."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Linger serve para quem tem um Mac ou um PC NVIDIA capaz, quer um agente local com memória de longo prazo e vai impor limites a ele. As limitações são o app de desktop em beta, a versão para Windows sem assinatura, agentes sem sandbox e uma licença com condições. Os números de velocidade e qualidade são do fabricante."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Linger](https://heylinger.com) — descrição e página de download.",
          "[Documentação de segurança](https://heylinger.com/docs/security/data-and-privacy) — caminho dos dados e premissas de confiança.",
          "[Política de privacidade](https://heylinger.com/privacy) e [termos](https://heylinger.com/terms) — empresa e lei aplicável.",
          "[Repositório no GitHub](https://github.com/simplexai-labs/linger) — README e licença.",
          "[Versão 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) — arquivos e data.",
          "[Guia de instalação](https://heylinger.com/docs/install/desktop-app) e [compatibilidade de hardware](https://heylinger.com/docs/hardware/compatibility) — instalação e requisitos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — orquestração de agentes no seu computador.",
          "[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review) — um agente com memória persistente.",
          "[Análise do Odysseus](/pt/power-local-llm/odysseus-review) — um espaço de IA auto-hospedado.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "Lingerレビュー：仕事を記憶するローカルエージェント",
    seoTitle: "Lingerレビュー：仕事を記憶するローカルエージェント",
    intro: "LingerはSimplexAIの個人向けAIエージェントで、手元のコンピューターで動かします。記憶、ルーチン、エージェントチームを備えます。現行のデスクトップ版は2026年12月30日公開の0.2.10（Beta）です。本稿は[Linger公式サイト](https://heylinger.com)、ドキュメント、[GitHubリポジトリ](https://github.com/simplexai-labs/linger)を2027年1月1日に確認して書いています。",
    metaDescription: "Lingerレビュー：メール、チャット、会議を共有Wikiにまとめるローカルエージェント。Mac・Windows・Linuxの導入手順、必要な環境、プライバシー、ライセンスを解説。",
    twitterDescription: "Lingerレビュー：メール、チャット、会議を共有Wikiにまとめるローカルエージェント。Mac・Windows・Linuxの導入手順、必要な環境、プライバシー、ライセンスを解説。",
    audience: "Apple SiliconのMacやNVIDIA搭載PCを持ち、ファイル・メール・ブラウザをローカルのエージェントに任せることを検討している方。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Linger レビュー",
    targetKeywords: [
      "linger ai エージェント",
      "linger レビュー",
      "heylinger",
      "ローカルai 個人アシスタント",
      "linger simplexai",
      "セルフホスト aiアシスタント"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**Lingerは、仕事の記憶を共有して保持するソース公開型の個人向けエージェントです。開発元によると、メール、チャット、会議を毎晩Wikiページにまとめ、どのエージェントも端末上で検索できます。** **Mac、Windows、Linuxで動き、ローカルモデルも使えます。[セキュリティ資料](https://heylinger.com/docs/security/data-and-privacy)によれば、エージェントはあなたの権限で動作し、制限はサンドボックスではなく確認と承認で行われます。**",
    quickAnswerTop: {
      ja: {
        question: "Lingerは何をして、どこまでアクセスできますか？",
        answer: "メール、チャット、会議、ファイルから検索できる記憶を作り、作業をエージェントに任せます。アクセス範囲は実行するアカウント次第です。開発元によると、エージェントは実行環境と同じ権限を持ち、ファイル、ログイン済みアプリ、シェルが含まれます。",
        bullets: [
          "資料によると、外部アプリへの書き込みは確認後にのみ行われます。",
          "データを社内や自宅のネットワークに留めたい場合は、ローカルモデルを使い他のサービスを切るよう案内されています。",
          "Windows版インストーラーは未署名で、macOS版は署名・公証済みです。",
          "デスクトップ版はベータと表示されています。"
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
        label: "Lingerをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Lingerとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Lingerのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデルの対応",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データ・プライバシー・ライセンス",
        anchor: "privacy"
      },
      {
        label: "競合と代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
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
            text: "Lingerは自分のコンピューターで動き、メール・チャット・会議・ファイルの共通の記憶を持つ個人エージェントです。"
          },
          {
            type: "plain-terms",
            text: "目標を伝えるとエージェントがアプリを操作し、開発元によると外部に送る前には確認を求めます。"
          }
        ],
        items: [
          "リリース：2026年12月30日の0.2.10（Beta）。",
          "ローカルモデルには16GiB以上のApple Silicon Mac、または8GiB以上のNVIDIA GPUが必要で、Intel Macは非対応です。",
          "ほかにClaude Code、Codex、Piのいずれかの実行環境が必要です。",
          "ライセンス：追加条件付きのApache 2.0。他者向けにホストする場合は条件の確認が必要です。",
          "開発元：SIMPLEX AI TECHNOLOGIES PTE. LTD.（シンガポール）。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機テストはしていません。本稿は開発元のドキュメント、リポジトリ、配布ファイルに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Lingerをインストールする前に",
        content: "**最初に起動する前に、エージェントが触れてよいコンピューターとアカウントを決めてください。**",
        items: [
          "かんたん導入では分からないこと：[セキュリティ資料](https://heylinger.com/docs/security/data-and-privacy)によると、承認はミスを減らしますが、シェルとブラウザはあなたのアカウントのネットワーク接続をそのまま使えます。",
          "既知の食い違い：2026年12月2日付の[ダウンロードページ](https://heylinger.com/download)はインストーラーを「coming soon」としていますが、[0.2.10リリース](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)にはすでに含まれています。",
          "注意点：[ライセンス](https://github.com/simplexai-labs/linger/blob/main/LICENSE)は、書面の許可なく第三者にホスティングサービスとして提供することを禁じ、Web画面のロゴを残すことを求めています。",
          "代替候補：[OpenClaw](/ja/power-local-llm/openclaw-review)、[Hermes Agent](/ja/power-local-llm/hermes-agent-review)、[Odysseus](/ja/power-local-llm/odysseus-review)。"
        ],
        note: "2027年1月1日に確認。"
      },
      overview: {
        id: "what-is",
        title: "Lingerとは",
        content: [
          "**Lingerは、主アシスタント「Another Me」が長い作業に他のエージェントを呼び出すワークスペースです。** 作業内容のWikiを毎晩更新し、自分から通知し、デスクトップアプリやChromeを操作し、会議を記録できます。",
          "ローカルモデルは、NVIDIA搭載PCではPolyStrata、Apple Siliconではllama.cppを使い、Pi経由で動きます。Claude Code、Codex、Piを通じたクラウドモデルは任意で、使うと入力と文脈が送られます。リポジトリは2026年11月10日に作成された新しいプロジェクトです。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**デスクトップ版はGitHub Releasesから入手し、サーバー運用はDocker Composeを使います。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "入手方法": "[heylinger.com](https://heylinger.com)"
          },
          {
            "項目": "macOS 14以降（Apple Silicon）",
            "入手方法": "[署名・公証済みDMG](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "項目": "Windows 11 x64",
            "入手方法": "[インストーラーまたはポータブルZIP（未署名）](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "項目": "Linux x64（glibc 2.35以降）",
            "入手方法": "[tar.gzアーカイブ](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "項目": "複数台向けサーバー",
            "入手方法": "[Docker Composeの手順](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "項目": "スマートフォン",
            "入手方法": "連携アプリ：TestFlightベータ（iOS）またはAPK（Android）。[リポジトリ](https://github.com/simplexai-labs/linger)にリンクがあります"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        note: "開発元によると、セットアップは空きメモリを確認してからモデルを提案します。[対応ハードウェア](https://heylinger.com/docs/hardware/compatibility)を参照してください。"
      },
      setup: {
        id: "setup",
        title: "Lingerのセットアップ手順",
        content: [
          "**手順は[インストールガイド](https://heylinger.com/docs/install/desktop-app)の順です。**"
        ],
        numberedItems: [
          "最新リリースから自分のOS向けのパッケージを入手します。",
          "macOS：LingerをApplicationsにドラッグします。Windows：未署名のためSmartScreenの確認が出るので、「詳細情報」から「実行」を選びます。Linux：tar.gzを展開して`linger`を起動します。",
          "Lingerを開き、Quick Installを選びます。",
          "実行環境（Claude Code、Codex、Pi）と、必要ならローカルモデルを選び、ダウンロードを承認します。",
          "macOSでは、エージェントに使わせる権限を許可します。",
          "メインアシスタントのAnother Meに最初のメッセージを送ります。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "必要なハードウェア",
        content: [
          "**[インストールガイド](https://heylinger.com/docs/install/desktop-app)と[ハードウェア対応ページ](https://heylinger.com/docs/hardware/compatibility)によります。GiBの値は開発元の記載です。**"
        ],
        items: [
          "**Mac：** Apple silicon、macOS 14以降。ローカルモデルにはユニファイドメモリ16GiB以上。Intel Macは非対応です。",
          "**Windows・Linux：** Windows 11 x64、またはglibc 2.35以降のLinux x64。ローカルモデルにはVRAM 8GiB以上のNVIDIA GPU。",
          "**システムRAM：** 8〜16GiBカードの参考構成は32GiB（空き28GiB）です。",
          "**ドライバー：** PolyStrataのモデルにはNVIDIAドライバー580系以降が必要です。",
          "**成熟度：** 開発元によると、実機の8GiB・12GiBカードでの完全な受け入れ確認はまだ完了していません。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルの対応",
        content: [
          "**空きメモリが十分なアイドル状態の機器に対する開発元の既定プランです（[一覧](https://heylinger.com/docs/hardware/compatibility)）。稼働中のローカルモデルサーバーをBYOKで接続することもでき、クラウドは任意です。**"
        ],
        columns: [
          "ハードウェア",
          "既定のローカルモデル（エンジン）"
        ],
        rows: [
          {
            "ハードウェア": "Mac（16または24GiB）",
            "既定のローカルモデル（エンジン）": "Qwen4 35B-A3B (PolyStrata Metal)"
          },
          {
            "ハードウェア": "Mac（32GiB）",
            "既定のローカルモデル（エンジン）": "Inkling 2 Mini (llama.cpp Metal)"
          },
          {
            "ハードウェア": "NVIDIA（VRAM 8〜32GiB）",
            "既定のローカルモデル（エンジン）": "Inkling 2 Mini (PolyStrata)"
          },
          {
            "ハードウェア": "NVIDIA（VRAM 48または96GiB）",
            "既定のローカルモデル（エンジン）": "Qwen4 35B-A3B (llama.cpp CUDA)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**各項目は開発元のドキュメントに基づきます。**"
        ],
        items: [
          "**記憶とWiki。** メール、チャット、会議、ファイルを、全エージェントが検索できるページに整理します。",
          "**エージェントチームと裏側の作業。** アシスタントがエージェントを作成し、長い作業をバックグラウンドに任せます。",
          "**コンピューター操作。** アプリのクリックや入力を行い、MacとWindowsではログイン済みのChromeを使います。",
          "**音声。** 会議録音、音声入力、ライブ会話があります。公式サイトによると、録音や会話の事業者キーを設定するまで音声はオフです。",
          "**速度の公称値。** SimplexAIは、RTX 3060 12GBと64GB RAMで125Bモデルが毎秒45.5トークンとしています。[ハードウェア資料](https://heylinger.com/docs/hardware/compatibility)は、8GiBと12GiBの実機での完全な受け入れ確認は未了とも記しています。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**自分の履歴に問い合わせる。** メール、チャット、会議、ファイルから作ったWikiを検索します。",
          "**会議を録音して**ほかの情報と一緒に整理します。",
          "**時間のかかる作業を任せる。** バックグラウンドのエージェントやチームに渡します。",
          "**スマートフォンから承認する。** パソコンのLingerに接続する専用アプリを使います。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**[インストールガイド](https://heylinger.com/docs/install/desktop-app)のトラブル対処表と[README](https://github.com/simplexai-labs/linger)に基づきます。**"
        ],
        items: [
          "**macOSの確認で「許可しない」を押す。** 確認は再表示されません。「プライバシーとセキュリティ」でLingerをオンにして再起動します。",
          "**すぐに画面へアクセスできると考える。** 画面収録の許可はLingerの再起動後に有効になります。",
          "**Linuxのサンドボックス補助エラー。** 展開先で`sudo chown root:root chrome-sandbox && sudo chmod 4755 chrome-sandbox`を実行します。",
          "**セットアップが途中で失敗する。** Save Diagnosticsを使います。開発元によるとパスワードやキーはファイルから除かれます。",
          "**Dockerのテスト用パスワードを残す。** READMEの例は`test1234`です。他の人がサーバーに届く前に変更してください。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データ・プライバシー・ライセンス",
        content: [
          "**[プライバシーポリシー](https://heylinger.com/privacy)によると、SimplexAIは作業内容、ファイル、プロンプト、ローカルモデルの応答に関するテレメトリを収集しません。** 公式サイト自体はGoogle Tag Managerを読み込みます。また、有効にしたサービス（リモートモデル、Composio連携、音声のSonioxやxAI）には端末外にデータが送られます。",
          "[ライセンス](https://github.com/simplexai-labs/linger/blob/main/LICENSE)はApache 2.0を基にしたLinger Open Source Licenseです。ローカル利用と社内の商用利用は可能ですが、他者向けのホスティングやロゴの削除には商用ライセンスが必要です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替候補",
        columns: [
          "アプリ",
          "対応環境",
          "ライセンス／価格",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス／価格": "MIT / 無料",
            "主な違い": "エージェントのオーケストレーション基盤"
          },
          {
            "アプリ": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス／価格": "MIT / 無料",
            "主な違い": "永続記憶を持つ自己改善型エージェント"
          },
          {
            "アプリ": "[Atomic Bot](/ja/power-local-llm/atomic-bot-review)",
            "対応環境": "Mac, Windows",
            "ライセンス／価格": "PolyForm Noncommercial (desktop)",
            "主な違い": "OpenClawを基にしたデスクトップ／クラウドの作業支援"
          },
          {
            "アプリ": "[Odysseus](/ja/power-local-llm/odysseus-review)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス／価格": "AGPL-3.0 / 無料",
            "主な違い": "チャット・エージェント・文書のセルフホスト環境"
          }
        ],
        note: "各説明はディレクトリの登録情報に基づきます。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Lingerは完全にオフラインで動きますか。",
            a: "開発元はローカル優先であり、ローカル専用ではないとしています。ローカルモデルなら推論は端末内ですが、導入時にモデルをダウンロードし、連携サービスはデータを送信します。"
          },
          {
            q: "グラフィックボードなしで使えますか。",
            a: "ローカルモデルの自動構成は使えません。Apple SiliconかNVIDIA GPUが必要です。それ以外はクラウドの実行環境を使います。"
          },
          {
            q: "スマホアプリは単体で使えますか。",
            a: "使えません。パソコン上のLingerに接続するもので、デスクトップ版0.2.4以降が必要です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Lingerは、性能のあるMacかNVIDIA搭載PCを持ち、長期記憶を持つローカルエージェントに範囲を決めて使いたい人に向いています。制約は、デスクトップ版がBetaであること、Windows版が未署名であること、エージェントがサンドボックス化されていないこと、条件付きのライセンスです。速度と品質の数値は開発元の発表です。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Linger公式サイト](https://heylinger.com) — 製品説明とダウンロードページ。",
          "[セキュリティ資料](https://heylinger.com/docs/security/data-and-privacy) — データの流れと信頼の前提。",
          "[プライバシーポリシー](https://heylinger.com/privacy)と[利用規約](https://heylinger.com/terms) — 運営会社と準拠法。",
          "[GitHubリポジトリ](https://github.com/simplexai-labs/linger) — READMEとライセンス。",
          "[リリース0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) — 配布ファイルと日付。",
          "[インストールガイド](https://heylinger.com/docs/install/desktop-app)と[ハードウェア対応](https://heylinger.com/docs/hardware/compatibility) — 導入と要件。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenClawの解説](/ja/power-local-llm/openclaw-review) — 自分の端末でのエージェント連携。",
          "[Hermes Agentの解説](/ja/power-local-llm/hermes-agent-review) — 永続記憶を持つエージェント。",
          "[Odysseusの解説](/ja/power-local-llm/odysseus-review) — セルフホストのAI作業環境。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    title: "Linger 评测：能记住你工作内容的本地智能体",
    seoTitle: "Linger 评测：能记住你工作内容的本地智能体",
    intro: "Linger 是 SimplexAI 推出的个人 AI 智能体，运行在你自己的电脑上，具备记忆、例行任务和智能体团队。当前桌面版为 2026年12月30日发布的 0.2.10（Beta）。本文依据 [Linger 官网](https://heylinger.com)、文档和 [GitHub 仓库](https://github.com/simplexai-labs/linger)，于 2027年1月1日查阅。",
    metaDescription: "Linger 评测：把邮件、聊天和会议整理进共享 Wiki 的本地智能体。涵盖 Mac、Windows、Linux 安装步骤、硬件要求、隐私与许可证。",
    twitterDescription: "Linger 评测：把邮件、聊天和会议整理进共享 Wiki 的本地智能体。涵盖 Mac、Windows、Linux 安装步骤、硬件要求、隐私与许可证。",
    audience: "拥有 Apple Silicon Mac 或 NVIDIA 电脑、考虑把文件、邮件和浏览器交给本地智能体的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Linger 评测",
    targetKeywords: [
      "linger ai 智能体",
      "linger 评测",
      "heylinger",
      "本地 ai 个人助理",
      "linger simplexai",
      "自托管 ai 助手"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**Linger 是一款源码公开的个人智能体，为你的工作保存一份共享记忆：开发者称它每晚把邮件、聊天和会议整理成 Wiki 页面，所有智能体都能在你的设备上检索。** **它运行于 Mac、Windows 或 Linux，可使用本地模型；其[安全文档](https://heylinger.com/docs/security/data-and-privacy)说明，智能体以你的权限行事，靠检查和审批加以限制，而非沙箱。**",
    quickAnswerTop: {
      zh: {
        question: "Linger 能做什么，又能访问哪些内容？",
        answer: "它把邮件、聊天、会议和文件整理成可检索的记忆，并把任务交给智能体。能访问什么取决于运行它的账户：开发者称智能体拥有其运行环境的权限，包括文件、已登录的应用和命令行。",
        bullets: [
          "文档称，对外部应用的写入需经你确认后才执行。",
          "若数据必须留在本地网络，文档建议使用本地模型并关闭其他服务。",
          "Windows 安装包未签名；macOS 安装包已签名并公证。",
          "桌面版标注为测试版。"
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
        label: "安装 Linger 之前",
        anchor: "before-you-install"
      },
      {
        label: "什么是 Linger？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 Linger",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
        anchor: "key-features"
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
        label: "数据、隐私与许可证",
        anchor: "privacy"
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
            text: "Linger 是运行在你电脑上的个人智能体，为邮件、聊天、会议和文件建立共享记忆。"
          },
          {
            type: "plain-terms",
            text: "你给出目标，智能体在你的应用中完成工作；开发方称对外发送前会先询问。"
          }
        ],
        items: [
          "版本：2026年12月30日发布的 0.2.10（Beta）。",
          "本地模型需要 16 GiB 及以上内存的 Apple Silicon Mac，或 8 GiB 及以上显存的 NVIDIA 显卡；不支持 Intel Mac。",
          "还需要一个智能体运行环境：Claude Code、Codex 或 Pi。",
          "许可证：附加条件的 Apache 2.0，如需为他人托管请留意条款。",
          "开发方：SIMPLEX AI TECHNOLOGIES PTE. LTD.（新加坡）。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实际测试：本文依据开发者的文档、代码仓库和发布文件。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Linger 之前",
        content: "**首次运行前，先确定智能体可以接触哪台电脑和哪些账户。**",
        items: [
          "快速安装时看不到的内容：据[安全文档](https://heylinger.com/docs/security/data-and-privacy)，审批能减少失误，但命令行和浏览器工具仍拥有你账户的联网权限。",
          "已知问题：日期为 2026年12月2日的[下载页面](https://heylinger.com/download)仍称桌面安装包“即将推出”，而 [0.2.10 版本](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)已经提供。",
          "注意：[许可证](https://github.com/simplexai-labs/linger/blob/main/LICENSE)禁止未经书面许可将 Linger 作为托管服务提供给第三方，并要求保留网页界面中的徽标。",
          "替代方案：[OpenClaw](/zh/power-local-llm/openclaw-review)、[Hermes Agent](/zh/power-local-llm/hermes-agent-review) 或 [Odysseus](/zh/power-local-llm/odysseus-review)。"
        ],
        note: "2027年1月1日查阅。"
      },
      overview: {
        id: "what-is",
        title: "什么是 Linger？",
        content: [
          "**Linger 是一个工作区，主助理 Another Me 会在处理较长任务时调用其他智能体。** 它每晚更新记录你工作内容的知识库，可主动提醒，可操作桌面应用和 Chrome，并记录会议。",
          "本地模型在 NVIDIA 电脑上通过 PolyStrata、在 Apple Silicon 上通过 llama.cpp 运行，运行环境为 Pi。经 Claude Code、Codex 或 Pi 调用云端模型是可选项，使用时会发送你的提示和上下文。该仓库创建于 2026年11月10日，项目尚新。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**桌面版从 GitHub Releases 下载；服务器部署使用 Docker Compose。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "官网",
            "获取方式": "[heylinger.com](https://heylinger.com)"
          },
          {
            "项目": "macOS 14 及以上，Apple Silicon",
            "获取方式": "[已签名并公证的 DMG](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "项目": "Windows 11 x64",
            "获取方式": "[安装程序或便携 ZIP，未签名](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "项目": "Linux x64，glibc 2.35 及以上",
            "获取方式": "[tar.gz 压缩包](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "项目": "多台电脑共用的服务器",
            "获取方式": "[Docker Compose 指南](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "项目": "手机",
            "获取方式": "配套应用：TestFlight 测试版（iOS）或 APK（Android），链接见[仓库](https://github.com/simplexai-labs/linger)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        note: "开发方称安装过程会先检查可用内存再推荐模型；参见[硬件兼容性](https://heylinger.com/docs/hardware/compatibility)。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Linger",
        content: [
          "**步骤顺序依据[安装指南](https://heylinger.com/docs/install/desktop-app)。**"
        ],
        numberedItems: [
          "从最新版本下载对应系统的安装包。",
          "macOS：把 Linger 拖入“应用程序”。Windows：安装包未签名，SmartScreen 会询问，选择“更多信息”再点“仍要运行”。Linux：解压 tar.gz 并启动 `linger`。",
          "打开 Linger，选择 Quick Install。",
          "选择运行环境（Claude Code、Codex 或 Pi），按需选择本地模型，并确认下载。",
          "在 macOS 上授予你希望智能体使用的权限。",
          "向主助手 Another Me 发送第一条消息。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**依据[安装指南](https://heylinger.com/docs/install/desktop-app)和[硬件页面](https://heylinger.com/docs/hardware/compatibility)；GiB 数值为开发者所列。**"
        ],
        items: [
          "**Mac：**Apple 芯片、macOS 14 或更高；本地模型需至少 16 GiB 统一内存。不支持 Intel Mac。",
          "**Windows 与 Linux：**Windows 11 x64，或 glibc 2.35 及以上的 Linux x64；本地模型需显存至少 8 GiB 的 NVIDIA GPU。",
          "**系统内存：**8–16 GiB 显卡的参考配置为 32 GiB（可用 28 GiB）。",
          "**驱动：**PolyStrata 模型需要 NVIDIA 580 分支或更新驱动。",
          "**成熟度：**开发者称在实体 8 GiB 和 12 GiB 显卡上的完整验收仍未完成。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**这是开发者针对空闲且可用内存充足机器的默认方案（[表格](https://heylinger.com/docs/hardware/compatibility)）。也可以接入你已在运行的本地模型服务（BYOK），云端运行环境为可选项。**"
        ],
        columns: [
          "你的硬件",
          "默认本地模型（引擎）"
        ],
        rows: [
          {
            "你的硬件": "Mac，16 或 24 GiB",
            "默认本地模型（引擎）": "Qwen4 35B-A3B (PolyStrata Metal)"
          },
          {
            "你的硬件": "Mac，32 GiB",
            "默认本地模型（引擎）": "Inkling 2 Mini (llama.cpp Metal)"
          },
          {
            "你的硬件": "NVIDIA，显存 8–32 GiB",
            "默认本地模型（引擎）": "Inkling 2 Mini (PolyStrata)"
          },
          {
            "你的硬件": "NVIDIA，显存 48 或 96 GiB",
            "默认本地模型（引擎）": "Qwen4 35B-A3B (llama.cpp CUDA)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下各项均来自开发者文档。**"
        ],
        items: [
          "**记忆与知识库。** 邮件、聊天、会议和文件被整理成所有智能体都能检索的页面。",
          "**智能体团队与后台任务。** 助理可创建智能体，并把耗时任务交给后台副本。",
          "**电脑操作。** 智能体可在桌面应用中点击和输入，在 Mac 和 Windows 上还可使用你已登录的 Chrome。",
          "**语音。** 支持会议记录、听写和实时语音；官网称在填入录音与对话服务的密钥前，语音保持关闭。",
          "**官方速度数据。** SimplexAI 称在 RTX 3060 12 GB 加 64 GB 内存上运行 125B 模型可达每秒 45.5 个 token；其[硬件文档](https://heylinger.com/docs/hardware/compatibility)同时说明 8 GiB 和 12 GiB 实体显卡的完整验收尚未完成。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**查询自己的历史。**在由邮件、聊天、会议和文件生成的 Wiki 中检索。",
          "**录制会议**，并与其他资料一起归档。",
          "**把耗时任务交出去**，让后台智能体或智能体团队处理。",
          "**用手机审批**：配套应用连接到你电脑上的 Linger。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**来自[安装指南](https://heylinger.com/docs/install/desktop-app)的故障排查表和 [README](https://github.com/simplexai-labs/linger)。**"
        ],
        items: [
          "**在 macOS 弹窗中点了“不允许”。**弹窗不会再出现；请在“隐私与安全性”中打开 Linger 并重启。",
          "**以为屏幕权限立即生效。**屏幕录制要在重启 Linger 后才生效。",
          "**Linux 上的沙箱辅助程序报错。**在解压目录运行 `sudo chown root:root chrome-sandbox && sudo chmod 4755 chrome-sandbox`。",
          "**安装某一步失败。**使用 Save Diagnostics；开发者称该文件已去除密码和密钥。",
          "**保留 Docker 测试密码。**README 示例使用 `test1234`；在他人能访问服务器之前务必修改。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据、隐私与许可证",
        content: [
          "**[隐私政策](https://heylinger.com/privacy)称 SimplexAI 不收集工作区内容、文件、提示或本地模型回复的遥测数据。** 官网本身加载 Google Tag Manager；你启用的服务会让数据离开本机，例如远程模型、Composio 连接器或 Soniox、xAI 语音服务。",
          "[许可证](https://github.com/simplexai-labs/linger/blob/main/LICENSE)为基于 Apache 2.0 的 Linger Open Source License。允许本地及内部商业使用；为他人托管或移除徽标需要商业许可。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "许可证 / 价格",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "平台": "Mac, Windows, Linux",
            "许可证 / 价格": "MIT / 免费",
            "主要区别": "智能体编排框架"
          },
          {
            "应用": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "平台": "Mac, Windows, Linux",
            "许可证 / 价格": "MIT / 免费",
            "主要区别": "带持久记忆、可自我改进的智能体"
          },
          {
            "应用": "[Atomic Bot](/zh/power-local-llm/atomic-bot-review)",
            "平台": "Mac, Windows",
            "许可证 / 价格": "PolyForm Noncommercial (desktop)",
            "主要区别": "基于 OpenClaw 的桌面与云端协作助手"
          },
          {
            "应用": "[Odysseus](/zh/power-local-llm/odysseus-review)",
            "平台": "Mac, Windows, Linux",
            "许可证 / 价格": "AGPL-3.0 / 免费",
            "主要区别": "聊天、智能体与文档的自托管工作区"
          }
        ],
        note: "各项描述来自目录条目。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Linger 能完全离线运行吗？",
            a: "项目自称本地优先，而非仅限本地。使用本地模型时推理在本机完成，但安装时需下载模型，已连接的服务会向外发送数据。"
          },
          {
            q: "没有独立显卡能用吗？",
            a: "无法使用本地模型的自动配置，它要求 Apple Silicon 或 NVIDIA 显卡。其他机器可改用云端运行环境。"
          },
          {
            q: "手机应用能单独使用吗？",
            a: "不能。它连接你电脑上的 Linger，要求桌面版 0.2.4 或更高。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Linger 适合拥有性能较好的 Mac 或 NVIDIA 电脑、想要具备长期记忆的本地智能体并愿意为其设定边界的用户。限制包括：桌面版仍为 Beta、Windows 版本未签名、智能体没有沙箱隔离，以及附带条件的许可证。速度和质量数据均为开发者自述。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Linger 官网](https://heylinger.com) — 产品介绍与下载页面。",
          "[安全文档](https://heylinger.com/docs/security/data-and-privacy) — 数据流向与信任假设。",
          "[隐私政策](https://heylinger.com/privacy)与[服务条款](https://heylinger.com/terms) — 公司主体与适用法律。",
          "[GitHub 仓库](https://github.com/simplexai-labs/linger) — README 与许可证。",
          "[0.2.10 版本](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)——文件与日期。",
          "[安装指南](https://heylinger.com/docs/install/desktop-app)和[硬件兼容性](https://heylinger.com/docs/hardware/compatibility)——安装与要求。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenClaw 介绍](/zh/power-local-llm/openclaw-review) — 在自己电脑上编排智能体。",
          "[Hermes Agent 介绍](/zh/power-local-llm/hermes-agent-review) — 带持久记忆的智能体。",
          "[Odysseus 介绍](/zh/power-local-llm/odysseus-review) — 自托管的 AI 工作区。",
          "[本地 AI 应用目录](/zh/directory) — 完整的本地 AI 工具清单。"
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
    title: "مراجعة Linger: وكيل محلي يتذكّر تفاصيل عملك",
    seoTitle: "مراجعة Linger: وكيل محلي يتذكّر تفاصيل عملك",
    intro: "Linger وكيل ذكاء اصطناعي شخصي من SimplexAI تشغّله على حاسوبك، بذاكرة ومهام روتينية وفرق وكلاء. إصدار سطح المكتب الحالي هو 0.2.10 (تجريبي) بتاريخ 30 ديسمبر 2026. تستند هذه المراجعة إلى [موقع Linger](https://heylinger.com) ووثائقه و[مستودع GitHub](https://github.com/simplexai-labs/linger)، وقد قُرئت في 1 يناير 2027.",
    metaDescription: "مراجعة Linger: وكيل محلي يرتّب بريدك ومحادثاتك واجتماعاتك في ويكي مشترك. خطوات الإعداد على Mac وWindows وLinux، والعتاد والخصوصية والترخيص.",
    twitterDescription: "مراجعة Linger: وكيل محلي يرتّب بريدك ومحادثاتك واجتماعاتك في ويكي مشترك. خطوات الإعداد على Mac وWindows وLinux، والعتاد والخصوصية والترخيص.",
    audience: "أصحاب أجهزة Mac بمعالج Apple Silicon أو حواسيب NVIDIA الذين يفكرون في منح وكيل محلي ملفاتهم وبريدهم ومتصفحهم.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Linger",
    targetKeywords: [
      "linger وكيل ذكاء اصطناعي",
      "مراجعة linger",
      "heylinger",
      "مساعد ذكاء اصطناعي محلي",
      "linger simplexai",
      "مساعد ذاتي الاستضافة"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**Linger وكيل شخصي بشيفرة متاحة للاطلاع يحتفظ بذاكرة مشتركة لعملك: يقول مطوّره إنه يرتّب كل ليلة البريد والمحادثات والاجتماعات في صفحات ويكي يبحث فيها كل وكيل، على جهازك.** **يعمل على Mac أو Windows أو Linux ويمكنه استخدام نماذج محلية؛ وتقول [وثائق الأمان](https://heylinger.com/docs/security/data-and-privacy) إن الوكلاء يتصرفون بصلاحياتك وتقيّدهم عمليات التحقق والموافقات لا بيئة معزولة.**",
    quickAnswerTop: {
      ar: {
        question: "ماذا يفعل Linger وإلى ماذا يمكنه الوصول؟",
        answer: "يبني ذاكرة قابلة للبحث من بريدك ومحادثاتك واجتماعاتك وملفاتك، ويوزّع المهام على الوكلاء. وما يصل إليه يعتمد على الحساب الذي يعمل عليه: يقول المطوّر إن للوكلاء صلاحيات بيئة التشغيل، ومنها الملفات والتطبيقات المسجَّل دخولها وسطر الأوامر.",
        bullets: [
          "وفق الوثائق، لا تتم الكتابة في التطبيقات الخارجية إلا بعد تأكيدك.",
          "للبيانات التي يجب أن تبقى في شبكتك، تنصح الوثائق بنموذج محلي مع إيقاف الخدمات الأخرى.",
          "مثبّت Windows غير موقّع رقميًا، وحزمة macOS موقّعة وموثّقة من Apple.",
          "تطبيق سطح المكتب مصنّف تجريبيًا."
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
        label: "قبل تثبيت Linger",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Linger؟",
        anchor: "what-is"
      },
      {
        label: "طرق الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Linger",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أبرز الميزات",
        anchor: "key-features"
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
        label: "البيانات والخصوصية والترخيص",
        anchor: "privacy"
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
            text: "Linger وكيل شخصي يعمل على حاسوبك ويحتفظ بذاكرة مشتركة لبريدك ومحادثاتك واجتماعاتك وملفاتك."
          },
          {
            type: "plain-terms",
            text: "تحدد له هدفًا فيعمل الوكلاء داخل تطبيقاتك، ويسألك قبل إرسال أي شيء وفق المطوّر."
          }
        ],
        items: [
          "الإصدار: 0.2.10 (تجريبي) بتاريخ 30 ديسمبر 2026.",
          "النماذج المحلية تتطلب Mac بمعالج Apple Silicon وذاكرة 16 GiB على الأقل، أو بطاقة NVIDIA بذاكرة 8 GiB على الأقل؛ أجهزة Mac بمعالج Intel غير مدعومة.",
          "تحتاج أيضًا إلى بيئة تشغيل للوكلاء: Claude Code أو Codex أو Pi.",
          "الترخيص: Apache 2.0 بشروط إضافية، وهي مهمة إذا استضفته للآخرين.",
          "الجهة المطوّرة: SIMPLEX AI TECHNOLOGIES PTE. LTD. في سنغافورة."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عملياً: تستند هذه المراجعة إلى وثائق المطوّر ومستودعه وملفات الإصدار."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Linger",
        content: "**حدّد قبل التشغيل الأول أي حاسوب وأي حسابات يمكن للوكيل الوصول إليها.**",
        items: [
          "ما لا يظهره التثبيت السريع: وفق [وثائق الأمان](https://heylinger.com/docs/security/data-and-privacy) تقلل الموافقات الأخطاء، لكن سطر الأوامر والمتصفح يحتفظان بصلاحية حسابك على الشبكة.",
          "قيد معروف: [صفحة التنزيل](https://heylinger.com/download) المؤرخة 2 ديسمبر 2026 ما زالت تصف المثبّتات بأنها \"قريباً\"، مع أن [الإصدار 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) يتضمنها.",
          "احذر: يمنع [الترخيص](https://github.com/simplexai-labs/linger/blob/main/LICENSE) تقديم Linger للغير خدمةً مستضافة دون إذن كتابي، ويشترط إبقاء الشعار في واجهة الويب.",
          "البدائل: [OpenClaw](/ar/power-local-llm/openclaw-review) أو [Hermes Agent](/ar/power-local-llm/hermes-agent-review) أو [Odysseus](/ar/power-local-llm/odysseus-review)."
        ],
        note: "قُرئ في 1 يناير 2027."
      },
      overview: {
        id: "what-is",
        title: "ما هو Linger؟",
        content: [
          "**Linger مساحة عمل يستعين فيها المساعد الرئيسي Another Me بوكلاء آخرين للمهام الطويلة.** يحدّث كل ليلة ويكي خاصًا بعملك، ويمكنه تذكيرك من تلقاء نفسه، والتحكم في تطبيقات سطح المكتب وChrome، وتسجيل الاجتماعات.",
          "تعمل النماذج المحلية عبر PolyStrata على حواسيب NVIDIA أو llama.cpp على Apple Silicon من خلال Pi. أما النماذج السحابية عبر Claude Code أو Codex أو Pi فاختيارية وتتلقى طلباتك وسياقها عند استخدامها. أُنشئ المستودع في 10 نوفمبر 2026، فالمشروع حديث."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طرق الحصول عليه",
        content: [
          "**يُنزَّل تطبيق سطح المكتب من GitHub Releases، وللخوادم يتوفر Docker Compose.**"
        ],
        columns: [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[heylinger.com](https://heylinger.com)"
          },
          {
            "الخيار": "macOS 14 أو أحدث، Apple Silicon",
            "كيفية الحصول عليه": "[ملف DMG موقّع وموثّق](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "الخيار": "Windows 11 x64",
            "كيفية الحصول عليه": "[مثبّت أو ZIP محمول، غير موقّع](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "الخيار": "Linux x64، glibc 2.35 أو أحدث",
            "كيفية الحصول عليه": "[أرشيف tar.gz](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "الخيار": "خادم لعدة حواسيب",
            "كيفية الحصول عليه": "[دليل Docker Compose](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "الخيار": "الهاتف",
            "كيفية الحصول عليه": "تطبيق مرافق: نسخة TestFlight التجريبية (iOS) أو APK (Android)، والرابط في [المستودع](https://github.com/simplexai-labs/linger)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        note: "يقول المطوّر إن الإعداد يفحص الذاكرة المتاحة قبل اقتراح نموذج؛ راجع [توافق العتاد](https://heylinger.com/docs/hardware/compatibility)."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Linger",
        content: [
          "**يتبع الترتيب [دليل التثبيت](https://heylinger.com/docs/install/desktop-app).**"
        ],
        numberedItems: [
          "نزّل الحزمة المناسبة لنظامك من أحدث إصدار.",
          "macOS: اسحب Linger إلى التطبيقات. Windows: يطلب SmartScreen التأكيد لأن المثبّت غير موقّع؛ اختر «مزيد من المعلومات» ثم «التشغيل على أي حال». Linux: فك ضغط tar.gz وشغّل `linger`.",
          "افتح Linger واختر Quick Install.",
          "اختر بيئة تشغيل (Claude Code أو Codex أو Pi) ونموذجاً محلياً إن أردت، ثم وافق على التنزيل.",
          "على macOS امنح الأذونات التي تريد أن يستخدمها الوكلاء.",
          "أرسل أول رسالة إلى Another Me، المساعد الرئيسي."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**من [دليل التثبيت](https://heylinger.com/docs/install/desktop-app) و[صفحة العتاد](https://heylinger.com/docs/hardware/compatibility)؛ وقيم GiB هي أرقام المطوّر.**"
        ],
        items: [
          "**Mac:** Apple silicon وmacOS 14 أو أحدث؛ وذاكرة موحدة 16 GiB على الأقل لنموذج محلي. أجهزة Mac بمعالجات Intel غير مدعومة.",
          "**Windows وLinux:** ‏Windows 11 x64 أو Linux x64 مع glibc 2.35 أو أحدث؛ ومعالج رسومات NVIDIA بذاكرة 8 GiB على الأقل لنموذج محلي.",
          "**ذاكرة النظام:** تستخدم الإعدادات المرجعية لبطاقات 8 إلى 16 GiB ذاكرة 32 GiB منها 28 GiB متاحة.",
          "**التعريف:** تتطلب نماذج PolyStrata فرع تعريف NVIDIA رقم 580 أو أحدث.",
          "**النضج:** يقول المطوّر إن الاعتماد الكامل على بطاقات 8 و12 GiB الفعلية ما زال قيد الإنجاز."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**هذه خطط المطوّر الافتراضية لأجهزة خاملة بذاكرة متاحة كافية ([الجداول](https://heylinger.com/docs/hardware/compatibility)). ويمكنك أيضاً ربط خادم نماذج محلي تشغّله بالفعل (BYOK)، والسحابة اختيارية.**"
        ],
        columns: [
          "عتادك",
          "النموذج المحلي الافتراضي (المحرك)"
        ],
        rows: [
          {
            "عتادك": "Mac بذاكرة 16 أو 24 GiB",
            "النموذج المحلي الافتراضي (المحرك)": "Qwen4 35B-A3B (PolyStrata Metal)"
          },
          {
            "عتادك": "Mac بذاكرة 32 GiB",
            "النموذج المحلي الافتراضي (المحرك)": "Inkling 2 Mini (llama.cpp Metal)"
          },
          {
            "عتادك": "NVIDIA بذاكرة 8 إلى 32 GiB",
            "النموذج المحلي الافتراضي (المحرك)": "Inkling 2 Mini (PolyStrata)"
          },
          {
            "عتادك": "NVIDIA بذاكرة 48 أو 96 GiB",
            "النموذج المحلي الافتراضي (المحرك)": "Qwen4 35B-A3B (llama.cpp CUDA)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "أبرز الميزات",
        content: [
          "**كل بند مأخوذ من وثائق المطوّر.**"
        ],
        items: [
          "**الذاكرة والويكي.** يُرتَّب البريد والمحادثات والاجتماعات والملفات في صفحات يبحث فيها كل الوكلاء.",
          "**فرق الوكلاء والعمل في الخلفية.** يستطيع المساعد إنشاء وكلاء وتكليف نسخ في الخلفية بالمهام الطويلة.",
          "**استخدام الحاسوب.** ينقر الوكلاء ويكتبون داخل التطبيقات، ويستخدمون على Mac وWindows متصفح Chrome المسجَّل دخولك فيه.",
          "**الصوت.** تتوفر الاجتماعات والإملاء والمحادثة المباشرة، ووفق الموقع يبقى الصوت متوقفًا حتى تضيف مفاتيح مزوّدي التسجيل والمحادثة.",
          "**سرعة معلنة.** تذكر SimplexAI معدل 45.5 token في الثانية لنموذج 125B على RTX 3060 بذاكرة 12 GB مع 64 GB RAM، وتقول [وثائق العتاد](https://heylinger.com/docs/hardware/compatibility) إن التحقق الكامل على بطاقات 8 و12 GiB الفعلية لم يكتمل بعد."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**اسأل عن تاريخك.** ابحث في الويكي المبني من البريد والمحادثات والاجتماعات والملفات.",
          "**سجّل اجتماعاً** ليُرتَّب مع بقية المعلومات.",
          "**فوّض المهام الطويلة** إلى وكلاء في الخلفية أو فريق وكلاء.",
          "**وافق من هاتفك** عبر التطبيق المرافق الذي يتصل بـ Linger على حاسوبك."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**من جدول حل المشكلات في [دليل التثبيت](https://heylinger.com/docs/install/desktop-app) ومن [README](https://github.com/simplexai-labs/linger).**"
        ],
        items: [
          "**الضغط على «عدم السماح» في تنبيه macOS.** لا يعود التنبيه؛ فعّل Linger من الخصوصية والأمان ثم أعد تشغيله.",
          "**توقّع الوصول إلى الشاشة فوراً.** لا يسري تسجيل الشاشة إلا بعد إعادة تشغيل Linger.",
          "**خطأ مساعد العزل في Linux.** شغّل في المجلد المفكوك `sudo chown root:root chrome-sandbox && sudo chmod 4755 chrome-sandbox`.",
          "**فشل إحدى خطوات الإعداد.** استخدم Save Diagnostics؛ ويقول المطوّر إن كلمات المرور والمفاتيح تُحذف من الملف.",
          "**الإبقاء على كلمة مرور Docker التجريبية.** يستخدم مثال README ‏`test1234`؛ غيّرها قبل أن يصل غيرك إلى الخادم."
        ]
      },
      privacy: {
        id: "privacy",
        title: "البيانات والخصوصية والترخيص",
        content: [
          "**تقول [سياسة الخصوصية](https://heylinger.com/privacy) إن SimplexAI لا تجمع بيانات قياس عن المحتوى أو الملفات أو الطلبات أو ردود النموذج المحلي.** يحمّل الموقع نفسه Google Tag Manager، وتغادر البيانات جهازك عبر الخدمات التي تفعّلها مثل النماذج البعيدة وموصلات Composio وخدمتي الصوت Soniox وxAI.",
          "[الترخيص](https://github.com/simplexai-labs/linger/blob/main/LICENSE) هو Linger Open Source License المبني على Apache 2.0. يُسمح بالاستخدام المحلي والتجاري الداخلي، وتلزم رخصة تجارية لاستضافته للغير أو لإزالة الشعار."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الترخيص / السعر",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص / السعر": "MIT / مجاني",
            "الفرق الرئيسي": "إطار لتنسيق الوكلاء"
          },
          {
            "التطبيق": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص / السعر": "MIT / مجاني",
            "الفرق الرئيسي": "وكيل ذاتي التحسين بذاكرة دائمة"
          },
          {
            "التطبيق": "[Atomic Bot](/ar/power-local-llm/atomic-bot-review)",
            "المنصات": "Mac, Windows",
            "الترخيص / السعر": "PolyForm Noncommercial (desktop)",
            "الفرق الرئيسي": "مساعد لسطح المكتب والسحابة مبني على OpenClaw"
          },
          {
            "التطبيق": "[Odysseus](/ar/power-local-llm/odysseus-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص / السعر": "AGPL-3.0 / مجاني",
            "الفرق الرئيسي": "مساحة ذاتية الاستضافة للدردشة والوكلاء والمستندات"
          }
        ],
        note: "الأوصاف مأخوذة من سجلات الدليل."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل Linger دون إنترنت تمامًا؟",
            a: "يصف المشروع نفسه بأنه محلي أولًا لا محلي فقط. النموذج المحلي يبقي الاستدلال على جهازك، لكن الإعداد ينزّل نماذج والخدمات المتصلة ترسل بيانات."
          },
          {
            q: "هل يمكن استخدامه دون بطاقة رسوميات؟",
            a: "ليس مع خطة النموذج المحلي التلقائية التي تشترط Apple Silicon أو بطاقة NVIDIA. البديل هو بيئة تشغيل سحابية."
          },
          {
            q: "هل يعمل تطبيق الهاتف وحده؟",
            a: "لا. فهو يتصل بـ Linger على حاسوبك ويتطلب إصدار سطح المكتب 0.2.4 أو أحدث."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Linger من يملك جهاز Mac أو حاسوب NVIDIA قوياً ويريد وكيلاً محلياً بذاكرة طويلة الأمد ومستعد لوضع حدود له. وقيوده: تطبيق سطح مكتب تجريبي، ونسخة Windows غير موقّعة، ووكلاء بلا بيئة معزولة، وترخيص بشروط. أما أرقام السرعة والجودة فهي من المطوّر."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Linger](https://heylinger.com) — وصف المنتج وصفحة التنزيل.",
          "[وثائق الأمان](https://heylinger.com/docs/security/data-and-privacy) — مسارات البيانات وافتراضات الثقة.",
          "[سياسة الخصوصية](https://heylinger.com/privacy) و[الشروط](https://heylinger.com/terms) — الشركة والقانون الواجب التطبيق.",
          "[مستودع GitHub](https://github.com/simplexai-labs/linger) — ملف README والترخيص.",
          "[الإصدار 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) — الملفات والتاريخ.",
          "[دليل التثبيت](https://heylinger.com/docs/install/desktop-app) و[توافق العتاد](https://heylinger.com/docs/hardware/compatibility) — الإعداد والمتطلبات."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — تنسيق الوكلاء على جهازك.",
          "[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review) — وكيل بذاكرة دائمة.",
          "[مراجعة Odysseus](/ar/power-local-llm/odysseus-review) — مساحة ذكاء اصطناعي ذاتية الاستضافة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Linger 리뷰: 내 업무를 기억하는 로컬 에이전트",
    seoTitle: "Linger 리뷰: 내 업무를 기억하는 로컬 에이전트",
    intro: "Linger는 SimplexAI의 개인용 AI 에이전트로, 내 컴퓨터에서 실행하며 기억, 루틴, 에이전트 팀을 갖췄습니다. 현재 데스크톱 버전은 2026년 12월 30일 공개된 0.2.10(Beta)입니다. 이 리뷰는 [Linger 웹사이트](https://heylinger.com), 문서, [GitHub 저장소](https://github.com/simplexai-labs/linger)를 2027년 1월 1일에 확인해 작성했습니다.",
    metaDescription: "Linger 리뷰: 메일, 채팅, 회의를 공유 위키로 정리하는 로컬 에이전트. Mac·Windows·Linux 설치 방법, 필요 사양, 개인정보, 라이선스.",
    twitterDescription: "Linger 리뷰: 메일, 채팅, 회의를 공유 위키로 정리하는 로컬 에이전트. Mac·Windows·Linux 설치 방법, 필요 사양, 개인정보, 라이선스.",
    audience: "Apple Silicon Mac이나 NVIDIA PC를 가지고 있고 파일, 메일, 브라우저를 로컬 에이전트에 맡길지 고민하는 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Linger 리뷰",
    targetKeywords: [
      "linger ai 에이전트",
      "linger 리뷰",
      "heylinger",
      "로컬 ai 개인 비서",
      "linger simplexai",
      "셀프호스팅 ai 비서"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "NVIDIA GPU",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**Linger는 내 업무에 대한 공유 기억을 유지하는 소스 공개형 개인 에이전트입니다. 개발사에 따르면 메일, 채팅, 회의를 매일 밤 위키 페이지로 정리하며 모든 에이전트가 내 기기에서 검색할 수 있습니다.** **Mac, Windows, Linux에서 실행되고 로컬 모델을 사용할 수 있습니다. [보안 문서](https://heylinger.com/docs/security/data-and-privacy)에 따르면 에이전트는 내 권한으로 움직이며, 제한은 샌드박스가 아니라 확인과 승인으로 이루어집니다.**",
    quickAnswerTop: {
      ko: {
        question: "Linger는 무엇을 하고 어디까지 접근하나요?",
        answer: "메일, 채팅, 회의, 파일로 검색 가능한 기억을 만들고 작업을 에이전트에게 맡깁니다. 접근 범위는 실행 계정에 따라 다릅니다. 개발사에 따르면 에이전트는 실행 환경의 권한을 그대로 가지며 파일, 로그인된 앱, 셸이 포함됩니다.",
        bullets: [
          "문서에 따르면 외부 앱 쓰기는 사용자 확인 후에만 이루어집니다.",
          "데이터가 자체 네트워크에 남아야 한다면 로컬 모델을 쓰고 다른 서비스를 끄라고 안내합니다.",
          "Windows 설치 파일은 서명되지 않았고, macOS 패키지는 서명과 공증을 거쳤습니다.",
          "데스크톱 앱은 베타로 표시되어 있습니다."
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
        label: "Linger 설치 전에 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "Linger란 무엇입니까",
        anchor: "what-is"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Linger 설치 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사양",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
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
        label: "데이터, 개인정보 보호, 라이선스",
        anchor: "privacy"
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
        label: "함께 읽을 글",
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
            text: "Linger는 컴퓨터에서 실행되며 메일, 채팅, 회의, 파일의 공용 기억을 유지하는 개인 에이전트입니다."
          },
          {
            type: "plain-terms",
            text: "목표를 주면 에이전트가 앱에서 작업하며, 개발사에 따르면 외부로 보내기 전에 확인을 요청합니다."
          }
        ],
        items: [
          "릴리스: 2026년 12월 30일 0.2.10(Beta).",
          "로컬 모델에는 16 GiB 이상의 Apple Silicon Mac 또는 8 GiB 이상의 NVIDIA GPU가 필요하며, Intel Mac은 지원하지 않습니다.",
          "Claude Code, Codex, Pi 중 하나의 에이전트 실행 환경도 필요합니다.",
          "라이선스: 추가 조건이 붙은 Apache 2.0으로, 타인에게 호스팅할 때 확인이 필요합니다.",
          "개발사: 싱가포르의 SIMPLEX AI TECHNOLOGIES PTE. LTD."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. 이 리뷰는 개발사의 문서, 저장소, 배포 파일을 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Linger 설치 전에 확인할 점",
        content: "**처음 실행하기 전에 에이전트가 접근할 컴퓨터와 계정을 정해야 합니다.**",
        items: [
          "빠른 설치 안내에서 보이지 않는 점: [보안 문서](https://heylinger.com/docs/security/data-and-privacy)에 따르면 승인은 실수를 줄일 뿐, 셸과 브라우저 도구는 계정의 네트워크 접근 권한을 그대로 가집니다.",
          "알려진 불일치: 2026년 12월 2일자 [다운로드 페이지](https://heylinger.com/download)는 설치 파일을 아직 '출시 예정'으로 표시하지만 [0.2.10 릴리스](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)에는 이미 포함되어 있습니다.",
          "주의: [라이선스](https://github.com/simplexai-labs/linger/blob/main/LICENSE)는 서면 허가 없이 제3자에게 호스팅 서비스로 제공하는 것을 금지하며 웹 화면의 로고 유지를 요구합니다.",
          "대안: [OpenClaw](/ko/power-local-llm/openclaw-review), [Hermes Agent](/ko/power-local-llm/hermes-agent-review), [Odysseus](/ko/power-local-llm/odysseus-review)."
        ],
        note: "2027년 1월 1일 확인."
      },
      overview: {
        id: "what-is",
        title: "Linger란 무엇입니까",
        content: [
          "**Linger는 주 비서인 Another Me가 긴 작업에 다른 에이전트를 불러 쓰는 작업 공간입니다.** 업무 위키를 매일 밤 갱신하고, 먼저 알림을 보내며, 데스크톱 앱과 Chrome을 조작하고, 회의를 기록합니다.",
          "로컬 모델은 NVIDIA PC에서는 PolyStrata, Apple Silicon에서는 llama.cpp로 Pi를 통해 실행됩니다. Claude Code, Codex, Pi를 통한 클라우드 모델은 선택 사항이며 사용하면 입력과 맥락이 전송됩니다. 저장소는 2026년 11월 10일에 만들어진 신생 프로젝트입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**데스크톱 앱은 GitHub Releases에서 받고, 서버 구성은 Docker Compose를 사용합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "받는 방법": "[heylinger.com](https://heylinger.com)"
          },
          {
            "항목": "macOS 14 이상, Apple Silicon",
            "받는 방법": "[서명·공증된 DMG](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "항목": "Windows 11 x64",
            "받는 방법": "[설치 파일 또는 포터블 ZIP(미서명)](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "항목": "Linux x64, glibc 2.35 이상",
            "받는 방법": "[tar.gz 압축 파일](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10)"
          },
          {
            "항목": "여러 컴퓨터용 서버",
            "받는 방법": "[Docker Compose 안내](https://heylinger.com/docs/install/docker-compose)"
          },
          {
            "항목": "휴대전화",
            "받는 방법": "연동 앱: TestFlight 베타(iOS) 또는 APK(Android), [저장소](https://github.com/simplexai-labs/linger)에 링크가 있습니다"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[heylinger.com/privacy](https://heylinger.com/privacy)"
          }
        ],
        note: "개발사는 설정 과정에서 여유 메모리를 확인한 뒤 모델을 제안한다고 설명합니다. [하드웨어 호환성](https://heylinger.com/docs/hardware/compatibility)을 참고하시기 바랍니다."
      },
      setup: {
        id: "setup",
        title: "Linger 설치 방법",
        content: [
          "**순서는 [설치 가이드](https://heylinger.com/docs/install/desktop-app)를 따릅니다.**"
        ],
        numberedItems: [
          "최신 릴리스에서 내 운영체제용 패키지를 내려받습니다.",
          "macOS: Linger를 응용 프로그램으로 끌어 넣습니다. Windows: 설치 파일이 서명되지 않아 SmartScreen이 확인을 요청하므로 '추가 정보' 후 '실행'을 선택합니다. Linux: tar.gz를 풀고 `linger`를 실행합니다.",
          "Linger를 열고 Quick Install을 선택합니다.",
          "실행 환경(Claude Code, Codex, Pi)과 필요하면 로컬 모델을 고르고 다운로드를 승인합니다.",
          "macOS에서는 에이전트가 사용할 권한을 허용합니다.",
          "주 어시스턴트인 Another Me에게 첫 메시지를 보냅니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사양",
        content: [
          "**[설치 가이드](https://heylinger.com/docs/install/desktop-app)와 [하드웨어 페이지](https://heylinger.com/docs/hardware/compatibility) 기준이며 GiB 값은 개발사 수치입니다.**"
        ],
        items: [
          "**Mac:** Apple silicon, macOS 14 이상. 로컬 모델에는 통합 메모리 16GiB 이상이 필요하며 Intel Mac은 지원하지 않습니다.",
          "**Windows·Linux:** Windows 11 x64 또는 glibc 2.35 이상의 Linux x64. 로컬 모델에는 VRAM 8GiB 이상의 NVIDIA GPU가 필요합니다.",
          "**시스템 RAM:** 8~16GiB 카드의 기준 구성은 32GiB(여유 28GiB)입니다.",
          "**드라이버:** PolyStrata 모델에는 NVIDIA 드라이버 580 계열 이상이 필요합니다.",
          "**성숙도:** 개발사에 따르면 실제 8GiB·12GiB 카드에서의 전체 검증은 아직 진행 중입니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**여유 메모리가 충분한 유휴 상태 기기에 대한 개발사의 기본 구성입니다([표](https://heylinger.com/docs/hardware/compatibility)). 이미 운영 중인 로컬 모델 서버를 BYOK로 연결할 수도 있으며 클라우드는 선택 사항입니다.**"
        ],
        columns: [
          "하드웨어",
          "기본 로컬 모델(엔진)"
        ],
        rows: [
          {
            "하드웨어": "Mac 16 또는 24GiB",
            "기본 로컬 모델(엔진)": "Qwen4 35B-A3B (PolyStrata Metal)"
          },
          {
            "하드웨어": "Mac 32GiB",
            "기본 로컬 모델(엔진)": "Inkling 2 Mini (llama.cpp Metal)"
          },
          {
            "하드웨어": "NVIDIA VRAM 8~32GiB",
            "기본 로컬 모델(엔진)": "Inkling 2 Mini (PolyStrata)"
          },
          {
            "하드웨어": "NVIDIA VRAM 48 또는 96GiB",
            "기본 로컬 모델(엔진)": "Qwen4 35B-A3B (llama.cpp CUDA)"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**각 항목은 개발사 문서에 나온 내용입니다.**"
        ],
        items: [
          "**기억과 위키.** 메일, 채팅, 회의, 파일을 모든 에이전트가 검색할 수 있는 페이지로 정리합니다.",
          "**에이전트 팀과 백그라운드 작업.** 비서가 에이전트를 만들고 긴 작업을 백그라운드 사본에 맡깁니다.",
          "**컴퓨터 조작.** 앱에서 클릭과 입력을 하고, Mac과 Windows에서는 로그인된 Chrome을 사용합니다.",
          "**음성.** 회의 기록, 받아쓰기, 실시간 대화가 있으며, 웹사이트에 따르면 녹음·대화 업체 키를 넣기 전에는 음성이 꺼져 있습니다.",
          "**개발사 속도 수치.** SimplexAI는 RTX 3060 12 GB와 RAM 64 GB에서 125B 모델이 초당 45.5 토큰이라고 밝힙니다. [하드웨어 문서](https://heylinger.com/docs/hardware/compatibility)는 8 GiB와 12 GiB 실물 카드의 전체 검증이 아직 남아 있다고도 적고 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**내 기록에 물어보기.** 메일, 채팅, 회의, 파일로 만든 위키를 검색합니다.",
          "**회의를 녹음해** 나머지 자료와 함께 정리합니다.",
          "**오래 걸리는 작업 맡기기.** 백그라운드 에이전트나 에이전트 팀에 넘깁니다.",
          "**휴대폰에서 승인하기.** 컴퓨터의 Linger에 연결되는 컴패니언 앱을 사용합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**[설치 가이드](https://heylinger.com/docs/install/desktop-app)의 문제 해결 표와 [README](https://github.com/simplexai-labs/linger)에서 가져왔습니다.**"
        ],
        items: [
          "**macOS 알림에서 '허용 안 함'을 누르기.** 알림은 다시 뜨지 않습니다. '개인정보 보호 및 보안'에서 Linger를 켜고 다시 시작하세요.",
          "**화면 접근이 바로 된다고 생각하기.** 화면 기록 권한은 Linger를 다시 시작한 뒤 적용됩니다.",
          "**Linux 샌드박스 도우미 오류.** 압축을 푼 폴더에서 `sudo chown root:root chrome-sandbox && sudo chmod 4755 chrome-sandbox`를 실행합니다.",
          "**설치 단계가 실패하는 경우.** Save Diagnostics를 사용하세요. 개발사에 따르면 파일에서 비밀번호와 키는 제거됩니다.",
          "**Docker 테스트 비밀번호를 그대로 두기.** README 예시는 `test1234`를 씁니다. 다른 사람이 서버에 접근하기 전에 바꾸세요."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터, 개인정보 보호, 라이선스",
        content: [
          "**[개인정보 처리방침](https://heylinger.com/privacy)은 SimplexAI가 작업 공간 내용, 파일, 프롬프트, 로컬 모델 응답에 대한 원격 측정을 수집하지 않는다고 밝힙니다.** 웹사이트는 Google Tag Manager를 불러오며, 원격 모델, Composio 연동, Soniox와 xAI 음성 서비스처럼 사용자가 켠 서비스로는 데이터가 외부로 나갑니다.",
          "[라이선스](https://github.com/simplexai-labs/linger/blob/main/LICENSE)는 Apache 2.0 기반의 Linger Open Source License입니다. 로컬 및 사내 상업 이용은 가능하며, 타인을 위한 호스팅이나 로고 제거에는 상업 라이선스가 필요합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스 / 가격",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스 / 가격": "MIT / 무료",
            "주요 차이": "에이전트 오케스트레이션 프레임워크"
          },
          {
            "앱": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스 / 가격": "MIT / 무료",
            "주요 차이": "영구 기억을 갖춘 자기 개선형 에이전트"
          },
          {
            "앱": "[Atomic Bot](/ko/power-local-llm/atomic-bot-review)",
            "플랫폼": "Mac, Windows",
            "라이선스 / 가격": "PolyForm Noncommercial (desktop)",
            "주요 차이": "OpenClaw 기반 데스크톱·클라우드 업무 도우미"
          },
          {
            "앱": "[Odysseus](/ko/power-local-llm/odysseus-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스 / 가격": "AGPL-3.0 / 무료",
            "주요 차이": "채팅·에이전트·문서용 셀프호스팅 작업 공간"
          }
        ],
        note: "설명은 디렉터리 항목에서 가져왔습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Linger는 완전히 오프라인으로 동작합니까?",
            a: "프로젝트는 로컬 우선이며 로컬 전용은 아니라고 설명합니다. 로컬 모델은 추론을 기기 안에서 처리하지만 설치 때 모델을 내려받고, 연결한 서비스는 데이터를 보냅니다."
          },
          {
            q: "그래픽 카드 없이 쓸 수 있습니까?",
            a: "로컬 모델 자동 구성은 쓸 수 없습니다. Apple Silicon 또는 NVIDIA GPU가 필요하며, 그 밖에는 클라우드 실행 환경을 사용합니다."
          },
          {
            q: "휴대전화 앱은 단독으로 동작합니까?",
            a: "아닙니다. 컴퓨터의 Linger에 연결하는 앱이며 데스크톱 0.2.4 이상이 필요합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Linger는 성능이 충분한 Mac이나 NVIDIA PC를 갖고 장기 기억이 있는 로컬 에이전트를 원하며 범위를 직접 정하려는 사용자에게 맞습니다. 제약은 Beta 상태의 데스크톱 앱, 서명되지 않은 Windows 빌드, 샌드박스가 없는 에이전트, 조건이 붙은 라이선스입니다. 속도와 품질 수치는 개발사 발표입니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Linger 웹사이트](https://heylinger.com) — 제품 설명과 다운로드 페이지.",
          "[보안 문서](https://heylinger.com/docs/security/data-and-privacy) — 데이터 경로와 신뢰 전제.",
          "[개인정보 처리방침](https://heylinger.com/privacy)과 [약관](https://heylinger.com/terms) — 회사와 준거법.",
          "[GitHub 저장소](https://github.com/simplexai-labs/linger) — README와 라이선스.",
          "[릴리스 0.2.10](https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.10) — 배포 파일과 날짜.",
          "[설치 가이드](https://heylinger.com/docs/install/desktop-app)와 [하드웨어 호환성](https://heylinger.com/docs/hardware/compatibility) — 설치와 요구 사양."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽을 글",
        items: [
          "[OpenClaw 소개](/ko/power-local-llm/openclaw-review) — 내 컴퓨터에서 에이전트 조율.",
          "[Hermes Agent 소개](/ko/power-local-llm/hermes-agent-review) — 영구 기억을 갖춘 에이전트.",
          "[Odysseus 소개](/ko/power-local-llm/odysseus-review) — 셀프호스팅 AI 작업 공간.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
