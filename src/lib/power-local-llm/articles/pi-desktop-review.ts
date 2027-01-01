// PI-Desktop (Pi Desktop) Review: open-source desktop workspace for AI agents (vastsa and contributors)
// Slug: pi-desktop-review
// Companion to: opencode-review, terax-review, codepilot-review
// Sources (all read 2026-12-25, no hands-on testing): docs.aiuo.net (home, guide, privacy policy effective 2026-10-16, plugin guide),
// aiuo.net, github.com/vastsa/PI-Desktop (README, releases, .github/workflows/release.yml, issue 2743). pi-docs.aiuo.net redirects
// to docs.aiuo.net. Free software, no prices. HQ country not stated in the privacy policy and no impressum page was found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://docs.aiuo.net/",
    nugget: {
      angle: "gives coding agents their own window for projects, sessions and reviews",
      fact: "PI-Desktop is a free LGPL-3.0 app for macOS, Windows and Linux that gives coding agents their own window for projects, sessions and reviews, with models you connect yourself.",
      sourceUrl: "https://github.com/vastsa/PI-Desktop",
      readDate: "2026-12-25"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/pi-desktop-review-hero-en.webp",
    title: "PI-Desktop Review: A Window for Your Coding Agents",
    seoTitle: "PI-Desktop Review: A Window for Your Coding Agents",
    intro: "[PI-Desktop](https://docs.aiuo.net/), also written Pi Desktop, is a free, open-source desktop workspace for AI coding agents that works with cloud or local models. This review draws on the project’s documentation, privacy policy and GitHub repository, read on 1 January 2027.",
    metaDescription: "PI-Desktop is a free LGPL-3.0 app that gives coding agents their own window for projects, sessions and reviews, with local or cloud models you connect.",
    twitterDescription: "PI-Desktop is a free LGPL-3.0 app that gives coding agents their own window for projects, sessions and reviews, with local or cloud models you connect.",
    audience: "Developers who want a desktop agent workspace with their own models and need to know what plugins, remote access and installers can touch.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PI-Desktop review",
    targetKeywords: [
      "pi desktop",
      "pi-desktop review",
      "pi desktop ai agent",
      "pi desktop ollama",
      "pi desktop plugins",
      "aiuo pi desktop",
      "pi coding agent gui"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**PI-Desktop is a free LGPL-3.0 app that gives coding agents their own window for projects, sessions and reviews, with models you connect yourself.** **The point to weigh is its plugin system: the project states that plugin code runs with your operating-system privileges and is not fully sandboxed.**",
    quickAnswerTop: {
      en: {
        question: "Can PI-Desktop run with a local model?",
        answer: "Yes, according to the [README](https://github.com/vastsa/PI-Desktop), which lists Ollama, LM Studio and local models next to OpenAI, Anthropic and compatible gateways. It ships no model of its own, so you connect one before the first task.",
        bullets: [
          "Builds for macOS, Windows and Linux.",
          "No PI-Desktop account is required.",
          "The privacy policy says there is no telemetry pipeline."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is PI-Desktop?",
        anchor: "what-is-pi-desktop"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up PI-Desktop",
        anchor: "setup"
      },
      {
        label: "System Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "What It Does",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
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
            text: "PI-Desktop is a free desktop client that runs AI agents on your projects with a model provider you choose."
          },
          {
            type: "plain-terms",
            text: "Picture a coding assistant with its own window: you pick the brain, it reads and changes your files when allowed."
          }
        ],
        items: [
          "Version 0.25.2, released on 27 December 2026; the last upstream commit is dated 1 January 2027.",
          "License: LGPL-3.0, with a public repository under the account vastsa.",
          "Price: free, while remote model providers bill you separately.",
          "Built on the [pi](https://github.com/badlogic/pi-mono) agent toolkit, which is a separate project."
        ],
        callouts: [
          {
            type: "note",
            text: "Checked on 1 January 2027 against the project's own pages. PromptQuorum has not run PI-Desktop."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install PI-Desktop",
        content: "**Treat every plugin as a program you are installing, not as a harmless add-on.**",
        items: [
          "What the start page does not lead with: the [privacy policy](https://docs.aiuo.net/privacy-policy) and [plugin guide](https://docs.aiuo.net/plugin-development) say the permission model covers the host interface, not raw system access by a plugin process.",
          "Known problem: an [open user report](https://github.com/vastsa/PI-Desktop/issues/2743) about version 0.24.0 says Windows Smart App Control blocked an unsigned helper file, so the app could not start.",
          "Be careful: a plugin with clipboard permission can read a history of copied text that the app keeps in memory for up to 30 days, per the privacy policy.",
          "Alternatives: a terminal agent or a smaller desktop client can be enough if you do not need plugins; see the comparison below.",
          "Maker: no company, country or imprint is named on the project pages."
        ],
        note: "The issue is a user report that was open when read on 1 January 2027."
      },
      overview: {
        id: "what-is-pi-desktop",
        title: "What Is PI-Desktop?",
        content: [
          "**PI-Desktop is a desktop app that keeps projects, agent sessions, diffs and previews in one window.** The [documentation](https://docs.aiuo.net/) describes an Electron interface, a Rust core that runs tools and asks for permission, and the pi agent runtime underneath. It is a different thing from the pi terminal agent itself.",
          "The developers list four modes: Agent for direct work, PTC to batch tool calls in a script, Plan to review an approach first and Goal for longer tasks. Subagents and worker sessions can split a job."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Installers are on the GitHub releases page and the project download page.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon, Intel)",
            "How to get it": "[.dmg or .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            Option: "Windows x64",
            "How to get it": "[Installer, portable or .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            Option: "Linux x64 / ARM64",
            "How to get it": "[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            Option: "Download page",
            "How to get it": "[aiuo.net](https://www.aiuo.net/)"
          },
          {
            Option: "Documentation",
            "How to get it": "[docs.aiuo.net](https://docs.aiuo.net/)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)"
          }
        ],
        note: "Linux packages need glibc 2.35 or newer, per the README, which says macOS releases are signed and notarized. The [release workflow](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) sets up signing for macOS only, while the download page speaks of signed builds for all three systems."
      },
      setup: {
        id: "setup",
        title: "How to Set Up PI-Desktop",
        content: [
          "**The README gives four steps: download, connect a model, open a project, start working.**"
        ],
        numberedItems: [
          "Download the installer for your system from the [latest release](https://github.com/vastsa/PI-Desktop/releases/latest) and install it.",
          "Add a provider: a cloud account or API key, or a local server such as Ollama or LM Studio.",
          "Open a local repository as a project.",
          "Start a session in Agent mode, or choose Plan first to review the approach before anything runs.",
          "Optional: pair a phone or browser under Settings, System, LAN WebUI, and set the access level of each device."
        ]
      },
      hardware: {
        id: "hardware",
        title: "System Requirements",
        items: [
          "macOS on Apple Silicon or Intel, Windows x64, or Linux x64 and ARM64.",
          "Linux packages need glibc 2.35 or newer, for example Ubuntu 22.04, Debian 12 or Fedora 36 and later.",
          "Memory and graphics needs for local inference come from your model server and model, not from PI-Desktop."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**Ollama and LM Studio** are named in the README, next to other local models and compatible endpoints.",
          "Context window, output limit, reasoning level and endpoint can be set for each model.",
          "A session can switch models at any time, so a private task can go to a local one."
        ]
      },
      features: {
        id: "key-features",
        title: "What PI-Desktop Does",
        content: [
          "**The README and documentation list these functions.**"
        ],
        items: [
          "**Model choice.** Providers can be set per model, with context window, output limit, reasoning level and endpoint.",
          "**Permission layer.** Privileged actions are allowed, asked about or denied; you decide how much autonomy each session gets.",
          "**Delegation.** Background subagents and full worker sessions can work in parallel.",
          "**Plugins and MCP.** Extensions can add panels, tools, themes, services and MCP servers.",
          "**Session import.** Local sessions from Claude Code, Codex, OpenCode and pi can be imported."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Plan a refactor.** Choose Plan, read the proposed steps, then let the agent carry them out.",
          "**Split a review.** Hand code exploration or test analysis to background Subagents.",
          "**Keep earlier work.** Import local sessions from Claude Code, Codex, OpenCode or pi.",
          "**Check in from the sofa.** Answer the agent’s questions from a paired phone on the same network."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per the [privacy policy](https://docs.aiuo.net/privacy-policy), projects, sessions, settings and logs stay on your computer, and prompts and files go to the model provider, plugin or MCP server you choose.** With a remote provider, project excerpts and tool results leave the machine.",
          "The policy says credentials are kept in encrypted local files with a machine-local key, while the README and website mention the OS keychain. A download from the official plugin channel sends a hashed device identifier to plugins.aiuo.net.",
          "LAN access from a phone is off by default, uses plain HTTP and is meant for trusted networks. Public access goes through your own HTTPS proxy, and the README says to treat that password as access to your computer."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Exposing the LAN WebUI to the internet.** The README says it uses plain HTTP; use a private VPN or the separate public HTTPS route.",
          "**Leaving a paired browser on Full control.** That is the default; it can run commands and change settings, so lower it under LAN WebUI, Devices.",
          "**Installing on an old Linux system.** Check `ldd --version` for glibc 2.35 or newer.",
          "**Opening the WebUI through another address.** The README says a mismatched host gives `FORBIDDEN_ORIGIN`; use the URL the app shows."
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
            "Price / license": "Freemium / MIT",
            "Key difference": "Terminal-first agent with many providers"
          },
          {
            App: "[Terax](/power-local-llm/terax-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Terminal workspace with editor and Git"
          },
          {
            App: "[CodePilot](/power-local-llm/codepilot-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free non-commercial / BSL",
            "Key difference": "Client for many providers with memory"
          }
        ],
        note: "PI-Desktop stands out for its plugin platform."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Pi Desktop the same as pi?",
            a: "No. It is a desktop app that uses pi as its agent engine and adds sessions, permissions and plugins around it."
          },
          {
            q: "Can I use it at work with confidential code?",
            a: "Ask your employer first. A remote provider receives the content of requests, and plugins run with your rights."
          },
          {
            q: "Is there a phone app?",
            a: "Yes. The [README](https://github.com/vastsa/PI-Desktop) links the [AIUO](https://github.com/AIUO-Net/aiuo-app) companion app: a signed APK for Android, and TestFlight or a source build for iOS. A phone browser can also use the LAN WebUI, which is off by default."
          },
          {
            q: "Are betas published?",
            a: "Yes, the [releases page](https://github.com/vastsa/PI-Desktop/releases) lists beta builds beside stable versions."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "PI-Desktop is worth a look for developers who want a free agent workspace, choose their own models and like to extend their tools. Install only plugins whose source you trust, leave web access off unless you need it, and check the Windows signing question before rolling it out. Teams that need a named vendor or a fully isolated plugin system should look elsewhere for now."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Documentation](https://docs.aiuo.net/), [privacy policy](https://docs.aiuo.net/privacy-policy) and [plugin guide](https://docs.aiuo.net/plugin-development), read 25 December 2026.",
          "[GitHub repository](https://github.com/vastsa/PI-Desktop) and [releases](https://github.com/vastsa/PI-Desktop/releases): README, license, version and dates.",
          "[Release workflow](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) and [issue 2743](https://github.com/vastsa/PI-Desktop/issues/2743).",
          "[Download page](https://www.aiuo.net/), read 25 December 2026.",
          "[AIUO mobile app](https://github.com/AIUO-Net/aiuo-app), plus README and releases, re-read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenCode](/power-local-llm/opencode-review) — a terminal-first coding agent.",
          "[Terax](/power-local-llm/terax-review) — a terminal workspace that works with local models.",
          "[CodePilot](/power-local-llm/codepilot-review) — a desktop client for many providers.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "PI-Desktop Review: A Window for Your Coding Agents",
      description: "PI-Desktop is a free LGPL-3.0 app that gives coding agents their own window for projects, sessions and reviews, with local or cloud models you connect.",
      url: "https://www.promptquorum.com/power-local-llm/pi-desktop-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Expert",
      about: [
        {
          "@type": "Thing",
          name: "PI-Desktop"
        },
        {
          "@type": "Thing",
          name: "AI coding agents"
        },
        {
          "@type": "Thing",
          name: "Desktop application"
        },
        {
          "@type": "Thing",
          name: "Local LLM"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/pi-desktop-review"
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
          name: "PI-Desktop Review",
          item: "https://www.promptquorum.com/power-local-llm/pi-desktop-review"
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
    heroImage: "/images/pi-desktop-review-hero-de.webp",
    title: "PI-Desktop im Check: Ein Fenster für Ihre Coding-Agenten",
    seoTitle: "PI-Desktop im Check: Ein Fenster für Ihre Coding-Agenten",
    intro: "[PI-Desktop](https://docs.aiuo.net/), auch Pi Desktop geschrieben, ist ein kostenloser, quelloffener Desktop-Arbeitsplatz für KI-Coding-Agenten mit Cloud- oder lokalen Modellen. Diese Rezension stützt sich auf Dokumentation, Datenschutzerklärung und GitHub-Repository des Projekts, gelesen am 1. Januar 2027.",
    metaDescription: "PI-Desktop ist eine kostenlose LGPL-3.0-App, die Coding-Agenten ein eigenes Fenster für Projekte, Sitzungen und Reviews gibt, mit Ihren Modellen.",
    twitterDescription: "PI-Desktop ist eine kostenlose LGPL-3.0-App, die Coding-Agenten ein eigenes Fenster für Projekte, Sitzungen und Reviews gibt, mit Ihren Modellen.",
    audience: "Entwickler, die einen Desktop-Arbeitsplatz für Agenten mit eigenen Modellen suchen und wissen müssen, worauf Plugins, Fernzugriff und Installer zugreifen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PI-Desktop Review",
    targetKeywords: [
      "pi desktop",
      "pi-desktop erfahrungen",
      "pi desktop ki agent",
      "pi desktop ollama",
      "pi desktop plugins",
      "aiuo pi desktop",
      "pi coding agent oberfläche"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**PI-Desktop ist eine kostenlose App unter LGPL-3.0, die Coding-Agenten ein eigenes Fenster für Projekte, Sitzungen und Reviews gibt; die Modelle verbinden Sie selbst.** **Abzuwägen ist das Plugin-System: Laut Projekt läuft Plugin-Code mit Ihren Betriebssystemrechten und ist nicht vollständig abgeschottet.**",
    quickAnswerTop: {
      de: {
        question: "Läuft PI-Desktop mit einem lokalen Modell?",
        answer: "Ja, laut [README](https://github.com/vastsa/PI-Desktop), das Ollama, LM Studio und lokale Modelle neben OpenAI, Anthropic und kompatiblen Gateways nennt. Ein eigenes Modell liefert die App nicht mit, Sie verbinden also vor der ersten Aufgabe eines.",
        bullets: [
          "Builds für macOS, Windows und Linux.",
          "Ein PI-Desktop-Konto ist nicht nötig.",
          "Laut Datenschutzerklärung gibt es keine Telemetrie-Pipeline."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist PI-Desktop?",
        anchor: "what-is-pi-desktop"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "PI-Desktop einrichten",
        anchor: "setup"
      },
      {
        label: "Systemanforderungen",
        anchor: "hardware"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativen",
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
            text: "PI-Desktop ist ein kostenloser Desktop-Client, der KI-Agenten mit einem von Ihnen gewählten Modellanbieter auf Ihre Projekte ansetzt."
          },
          {
            type: "plain-terms",
            text: "Ein Programmierassistent mit eigenem Fenster: Sie wählen das Gehirn, und er liest und ändert Dateien, wenn Sie es erlauben."
          }
        ],
        items: [
          "Version 0.25.2, veröffentlicht am 27. Dezember 2026; der letzte Commit des Projekts stammt vom 1. Januar 2027.",
          "Lizenz: LGPL-3.0, öffentliches Repository unter dem Konto vastsa.",
          "Preis: kostenlos, entfernte Modellanbieter rechnen separat ab.",
          "Baut auf dem Agenten-Baukasten [pi](https://github.com/badlogic/pi-mono) auf, einem eigenständigen Projekt."
        ],
        callouts: [
          {
            type: "note",
            text: "Geprüft am 1. Januar 2027 anhand der Projektseiten. PromptQuorum hat PI-Desktop nicht ausgeführt."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie PI-Desktop installieren",
        content: "**Behandeln Sie jedes Plugin wie ein Programm, das Sie installieren, nicht wie ein harmloses Extra.**",
        items: [
          "Was die Startseite nicht voranstellt: Laut [Datenschutzerklärung](https://docs.aiuo.net/privacy-policy) und [Plugin-Anleitung](https://docs.aiuo.net/plugin-development) deckt das Berechtigungsmodell die Host-Schnittstelle ab, nicht den direkten Systemzugriff eines Plugin-Prozesses.",
          "Bekanntes Problem: Eine [offene Nutzermeldung](https://github.com/vastsa/PI-Desktop/issues/2743) zu Version 0.24.0 besagt, Windows Smart App Control habe eine unsignierte Hilfsdatei blockiert, sodass die App nicht startete.",
          "Vorsicht: Laut Datenschutzerklärung kann ein Plugin mit Zwischenablage-Recht einen Verlauf kopierter Texte lesen, den die App bis zu 30 Tage im Speicher hält.",
          "Alternativen: Ohne Plugin-Bedarf kann ein Terminal-Agent oder ein kleinerer Desktop-Client genügen; der Vergleich steht unten.",
          "Anbieter: Auf den Projektseiten ist weder eine Firma noch ein Land oder Impressum genannt."
        ],
        note: "Bei der Meldung handelt es sich um eine Nutzeraussage, die beim Lesen am 1. Januar 2027 offen war."
      },
      overview: {
        id: "what-is-pi-desktop",
        title: "Was ist PI-Desktop?",
        content: [
          "**PI-Desktop ist eine Desktop-App, die Projekte, Agentensitzungen, Diffs und Vorschauen in einem Fenster hält.** Die [Dokumentation](https://docs.aiuo.net/) beschreibt eine Electron-Oberfläche, einen Rust-Kern, der Werkzeuge ausführt und um Erlaubnis fragt, und darunter die pi-Agentenlaufzeit. Mit dem Terminal-Agenten pi selbst ist die App nicht identisch.",
          "Die Entwickler nennen vier Modi: Agent für direkte Arbeit, PTC zum Bündeln von Werkzeugaufrufen in einem Skript, Plan zum vorherigen Prüfen und Goal für längere Aufgaben. Subagenten und Worker-Sitzungen können eine Aufgabe aufteilen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Installer gibt es auf der GitHub-Releases-Seite und der Download-Seite des Projekts.**"
        ],
        columns: [
          "Variante",
          "So geht es"
        ],
        rows: [
          {
            Variante: "Mac (Apple Silicon, Intel)",
            "So geht es": "[.dmg oder .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            Variante: "Windows x64",
            "So geht es": "[Installer, portabel oder .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            Variante: "Linux x64 / ARM64",
            "So geht es": "[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            Variante: "Download-Seite",
            "So geht es": "[aiuo.net](https://www.aiuo.net/)"
          },
          {
            Variante: "Dokumentation",
            "So geht es": "[docs.aiuo.net](https://docs.aiuo.net/)"
          },
          {
            Variante: "Datenschutz",
            "So geht es": "[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)"
          },
          {
            Variante: "Quellcode",
            "So geht es": "[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)"
          }
        ],
        note: "Linux-Pakete brauchen laut README mindestens glibc 2.35; dort heißt es auch, macOS-Releases seien signiert und notarisiert. Der [Release-Workflow](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) richtet eine Signatur nur für macOS ein, während die Download-Seite von signierten Builds für alle drei Systeme spricht."
      },
      setup: {
        id: "setup",
        title: "PI-Desktop einrichten",
        content: [
          "**Das README nennt vier Schritte: herunterladen, Modell verbinden, Projekt öffnen, loslegen.**"
        ],
        numberedItems: [
          "Laden Sie den Installer für Ihr System aus dem [neuesten Release](https://github.com/vastsa/PI-Desktop/releases/latest) und installieren Sie ihn.",
          "Fügen Sie einen Anbieter hinzu: Cloud-Konto oder API-Schlüssel, oder einen lokalen Server wie Ollama oder LM Studio.",
          "Öffnen Sie ein lokales Repository als Projekt.",
          "Starten Sie eine Sitzung im Agent-Modus oder wählen Sie zuerst Plan, um das Vorgehen zu prüfen.",
          "Optional: Koppeln Sie Handy oder Browser unter Settings, System, LAN WebUI und legen Sie die Rechte je Gerät fest."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Systemanforderungen",
        items: [
          "macOS auf Apple Silicon oder Intel, Windows x64 oder Linux x64 und ARM64.",
          "Linux-Pakete brauchen glibc 2.35 oder neuer, etwa Ubuntu 22.04, Debian 12 oder Fedora 36 und später.",
          "Speicher- und Grafikbedarf für lokale Modelle bestimmen Modellserver und Modell, nicht PI-Desktop."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        items: [
          "**Ollama und LM Studio** nennt das README, dazu weitere lokale Modelle und kompatible Endpunkte.",
          "Kontextfenster, Ausgabelimit, Denkstufe und Endpunkt lassen sich je Modell einstellen.",
          "Eine Sitzung kann das Modell jederzeit wechseln, etwa für eine vertrauliche Aufgabe auf ein lokales."
        ]
      },
      features: {
        id: "key-features",
        title: "Was PI-Desktop kann",
        content: [
          "**README und Dokumentation nennen diese Funktionen.**"
        ],
        items: [
          "**Modellwahl.** Anbieter lassen sich je Modell mit Kontextfenster, Ausgabelimit, Reasoning-Stufe und Endpunkt einstellen.",
          "**Berechtigungsschicht.** Heikle Aktionen werden erlaubt, erfragt oder abgelehnt; Sie legen fest, wie selbstständig jede Sitzung arbeitet.",
          "**Delegation.** Hintergrund-Subagenten und vollständige Worker-Sitzungen können parallel arbeiten.",
          "**Plugins und MCP.** Erweiterungen können Panels, Werkzeuge, Themes, Dienste und MCP-Server hinzufügen.",
          "**Sitzungsimport.** Lokale Sitzungen aus Claude Code, Codex, OpenCode und pi lassen sich übernehmen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Refactoring planen.** Plan wählen, Schritte lesen, dann den Agenten ausführen lassen.",
          "**Prüfung aufteilen.** Codeerkundung oder Testanalyse an Subagents im Hintergrund geben.",
          "**Frühere Arbeit behalten.** Lokale Sitzungen aus Claude Code, Codex, OpenCode oder pi importieren.",
          "**Vom Sofa aus nachsehen.** Rückfragen des Agenten vom gekoppelten Handy im selben Netz beantworten."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Datenschutzerklärung](https://docs.aiuo.net/privacy-policy) bleiben Projekte, Sitzungen, Einstellungen und Protokolle auf Ihrem Rechner; Prompts und Dateien gehen an den Modellanbieter, das Plugin oder den MCP-Server Ihrer Wahl.** Bei einem entfernten Anbieter verlassen Projektausschnitte und Werkzeugergebnisse den Rechner.",
          "Zugangsdaten liegen laut Erklärung in verschlüsselten lokalen Dateien mit einem gerätegebundenen Schlüssel, während README und Website den Schlüsselbund des Betriebssystems nennen. Ein Download über den offiziellen Plugin-Kanal sendet eine gehashte Gerätekennung an plugins.aiuo.net.",
          "Der LAN-Zugriff vom Handy ist standardmäßig aus, nutzt unverschlüsseltes HTTP und ist für vertrauenswürdige Netze gedacht. Öffentlicher Zugriff läuft über Ihren eigenen HTTPS-Proxy; laut README ist das Passwort wie ein Zugang zu Ihrem Rechner zu behandeln."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Die LAN WebUI ins Internet stellen.** Laut README nutzt sie unverschlüsseltes HTTP; verwenden Sie ein privates VPN oder den getrennten öffentlichen HTTPS-Weg.",
          "**Einen gekoppelten Browser auf Full control lassen.** Das ist die Vorgabe; er darf Befehle ausführen und Einstellungen ändern. Senken Sie die Stufe unter LAN WebUI, Devices.",
          "**Auf einem alten Linux installieren.** Prüfen Sie mit `ldd --version`, ob glibc 2.35 oder neuer vorhanden ist.",
          "**Die WebUI über eine andere Adresse öffnen.** Laut README führt ein abweichender Host zu `FORBIDDEN_ORIGIN`; nutzen Sie die angezeigte URL."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        rows: [
          {
            App: "[OpenCode](/de/power-local-llm/opencode-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            Unterschied: "Terminal-Agent mit vielen Anbietern"
          },
          {
            App: "[Terax](/de/power-local-llm/terax-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Gratis / Apache-2.0",
            Unterschied: "Terminal-Umgebung mit Editor und Git"
          },
          {
            App: "[CodePilot](/de/power-local-llm/codepilot-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Privat gratis / BSL",
            Unterschied: "Client für viele Anbieter mit Memory"
          }
        ],
        note: "PI-Desktop hebt sich durch die Plugin-Plattform ab."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Pi Desktop dasselbe wie pi?",
            a: "Nein. Es ist eine Desktop-App, die pi als Agenten-Engine nutzt und Sitzungen, Berechtigungen und Plugins ergänzt."
          },
          {
            q: "Kann ich die App beruflich mit vertraulichem Code nutzen?",
            a: "Fragen Sie zuerst Ihren Arbeitgeber. Ein entfernter Anbieter erhält die Inhalte der Anfragen, und Plugins laufen mit Ihren Rechten."
          },
          {
            q: "Gibt es eine Handy-App?",
            a: "Ja. Das [README](https://github.com/vastsa/PI-Desktop) verlinkt die Begleit-App [AIUO](https://github.com/AIUO-Net/aiuo-app): eine signierte APK für Android, für iOS TestFlight oder den Bau aus dem Quellcode. Auch ein Handy-Browser kann die LAN WebUI nutzen, die standardmäßig aus ist."
          },
          {
            q: "Werden Betas veröffentlicht?",
            a: "Ja, die [Releases-Seite](https://github.com/vastsa/PI-Desktop/releases) führt Beta-Builds neben stabilen Versionen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "PI-Desktop lohnt einen Blick für Entwickler, die einen kostenlosen Agenten-Arbeitsplatz möchten, ihre Modelle selbst wählen und Werkzeuge gern erweitern. Installieren Sie nur Plugins, deren Quelle Sie vertrauen, lassen Sie den Webzugriff ohne Bedarf aus und klären Sie die Windows-Signatur vor einem breiten Einsatz. Teams, die einen benannten Anbieter oder vollständig isolierte Plugins brauchen, sollten vorerst anderswo suchen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Dokumentation](https://docs.aiuo.net/), [Datenschutzerklärung](https://docs.aiuo.net/privacy-policy) und [Plugin-Anleitung](https://docs.aiuo.net/plugin-development), gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/vastsa/PI-Desktop) und [Releases](https://github.com/vastsa/PI-Desktop/releases): README, Lizenz, Version und Daten.",
          "[Release-Workflow](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) und [Issue 2743](https://github.com/vastsa/PI-Desktop/issues/2743).",
          "[Download-Seite](https://www.aiuo.net/), gelesen am 25. Dezember 2026.",
          "[AIUO-App](https://github.com/AIUO-Net/aiuo-app) sowie README und Releases, erneut gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[OpenCode](/de/power-local-llm/opencode-review) — ein Coding-Agent mit Terminal-Fokus.",
          "[Terax](/de/power-local-llm/terax-review) — eine Terminal-Umgebung, die mit lokalen Modellen arbeitet.",
          "[CodePilot](/de/power-local-llm/codepilot-review) — ein Desktop-Client für viele Anbieter.",
          "[Local LLM Software Directory](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    heroImage: "/images/pi-desktop-review-hero-es.webp",
    title: "Reseña de PI-Desktop: una ventana para tus agentes",
    seoTitle: "Reseña de PI-Desktop: una ventana para tus agentes",
    intro: "[PI-Desktop](https://docs.aiuo.net/), también escrito Pi Desktop, es un espacio de trabajo de escritorio gratuito y de código abierto para agentes de programación con IA, con modelos en la nube o locales. Esta reseña se basa en la documentación, la política de privacidad y el repositorio de GitHub del proyecto, leídos el 1 de enero de 2027.",
    metaDescription: "PI-Desktop es una app gratuita LGPL-3.0 que da a los agentes de programación su propia ventana para proyectos, sesiones y revisiones. Con tus modelos.",
    twitterDescription: "PI-Desktop es una app gratuita LGPL-3.0 que da a los agentes de programación su propia ventana para proyectos, sesiones y revisiones. Con tus modelos.",
    audience: "Desarrolladores que quieren un escritorio para agentes con sus propios modelos y saber a qué acceden los plugins, el acceso remoto y los instaladores.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis de PI-Desktop",
    targetKeywords: [
      "pi desktop",
      "pi-desktop análisis",
      "pi desktop agente ia",
      "pi desktop ollama",
      "pi desktop plugins",
      "aiuo pi desktop",
      "pi coding agent interfaz"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**PI-Desktop es una app gratuita con licencia LGPL-3.0 que da a los agentes de código una ventana propia para proyectos, sesiones y revisiones, con los modelos que tú conectes.** **Lo que hay que sopesar es su sistema de plugins: el proyecto indica que su código se ejecuta con tus permisos del sistema operativo y no está aislado del todo.**",
    quickAnswerTop: {
      es: {
        question: "¿PI-Desktop funciona con un modelo local?",
        answer: "Sí, según el [README](https://github.com/vastsa/PI-Desktop), que cita Ollama, LM Studio y modelos locales junto a OpenAI, Anthropic y pasarelas compatibles. No trae modelo propio, así que conectas uno antes de la primera tarea.",
        bullets: [
          "Versiones para macOS, Windows y Linux.",
          "No hace falta cuenta de PI-Desktop.",
          "La política de privacidad dice que no hay sistema de telemetría."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es PI-Desktop?",
        anchor: "what-is-pi-desktop"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar PI-Desktop",
        anchor: "setup"
      },
      {
        label: "Requisitos del sistema",
        anchor: "hardware"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Qué hace",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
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
            text: "PI-Desktop es un cliente de escritorio gratuito que pone agentes de IA a trabajar en tus proyectos con el proveedor de modelos que elijas."
          },
          {
            type: "plain-terms",
            text: "Un asistente de programación con ventana propia: tú eliges el cerebro y él lee y cambia archivos cuando se lo permites."
          }
        ],
        items: [
          "Versión 0.25.2, publicada el 27 de diciembre de 2026; el último commit del proyecto es del 1 de enero de 2027.",
          "Licencia LGPL-3.0, con repositorio público en la cuenta vastsa.",
          "Precio: gratis; los proveedores remotos cobran aparte.",
          "Se basa en el kit de agentes [pi](https://github.com/badlogic/pi-mono), que es un proyecto aparte."
        ],
        callouts: [
          {
            type: "note",
            text: "Comprobado el 1 de enero de 2027 en las páginas del proyecto. PromptQuorum no ha ejecutado PI-Desktop."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar PI-Desktop",
        content: "**Trata cada plugin como un programa que instalas, no como un añadido inofensivo.**",
        items: [
          "Lo que la portada no destaca: la [política de privacidad](https://docs.aiuo.net/privacy-policy) y la [guía de plugins](https://docs.aiuo.net/plugin-development) dicen que el modelo de permisos cubre la interfaz del anfitrión, no el acceso directo al sistema de un proceso de plugin.",
          "Problema conocido: un [informe de usuario abierto](https://github.com/vastsa/PI-Desktop/issues/2743) sobre la versión 0.24.0 dice que Smart App Control de Windows bloqueó un archivo auxiliar sin firma y la app no arrancaba.",
          "Precaución: según la política, un plugin con permiso de portapapeles puede leer un historial de textos copiados que la app conserva en memoria hasta 30 días.",
          "Alternativas: si no necesitas plugins, puede bastar un agente de terminal o un cliente más pequeño; la comparación está abajo.",
          "Responsable: las páginas del proyecto no nombran empresa, país ni aviso legal."
        ],
        note: "El informe es una afirmación de un usuario y seguía abierto al leerlo el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-pi-desktop",
        title: "¿Qué es PI-Desktop?",
        content: [
          "**PI-Desktop es una app de escritorio que reúne proyectos, sesiones de agentes, diffs y vistas previas en una ventana.** La [documentación](https://docs.aiuo.net/) describe una interfaz Electron, un núcleo en Rust que ejecuta herramientas y pide permiso, y por debajo el motor de agentes pi. No es lo mismo que el agente de terminal pi.",
          "Sus desarrolladores citan cuatro modos: Agent para trabajar directamente, PTC para agrupar llamadas en un script, Plan para revisar antes el enfoque y Goal para tareas largas. Subagentes y sesiones de trabajo pueden repartir una tarea."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Los instaladores están en la página de releases de GitHub y en la web de descarga.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Mac (Apple Silicon, Intel)",
            "Cómo obtenerlo": "[.dmg o .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "Opción": "Windows x64",
            "Cómo obtenerlo": "[Instalador, portable o .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "Opción": "Linux x64 / ARM64",
            "Cómo obtenerlo": "[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "Opción": "Web de descarga",
            "Cómo obtenerlo": "[aiuo.net](https://www.aiuo.net/)"
          },
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[docs.aiuo.net](https://docs.aiuo.net/)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)"
          }
        ],
        note: "Según el README, los paquetes Linux requieren glibc 2.35 o superior y las versiones de macOS están firmadas y notarizadas. El [flujo de publicación](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) configura la firma solo para macOS, mientras la web de descarga habla de versiones firmadas para los tres sistemas."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar PI-Desktop",
        content: [
          "**El README indica cuatro pasos: descargar, conectar un modelo, abrir un proyecto y empezar.**"
        ],
        numberedItems: [
          "Descarga el instalador de tu sistema desde la [última versión](https://github.com/vastsa/PI-Desktop/releases/latest) e instálalo.",
          "Añade un proveedor: una cuenta en la nube o clave API, o un servidor local como Ollama o LM Studio.",
          "Abre un repositorio local como proyecto.",
          "Inicia una sesión en modo Agent, o elige primero Plan para revisar el enfoque antes de que se ejecute nada.",
          "Opcional: empareja un móvil o navegador en Settings, System, LAN WebUI y fija el nivel de acceso de cada dispositivo."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos del sistema",
        items: [
          "macOS en Apple Silicon o Intel, Windows x64, o Linux x64 y ARM64.",
          "Los paquetes de Linux necesitan glibc 2.35 o posterior, por ejemplo Ubuntu 22.04, Debian 12 o Fedora 36 en adelante.",
          "La memoria y la gráfica para modelos locales dependen del servidor de modelos y del modelo, no de PI-Desktop."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        items: [
          "**Ollama y LM Studio** aparecen en el README, junto con otros modelos locales y endpoints compatibles.",
          "Ventana de contexto, límite de salida, nivel de razonamiento y endpoint se ajustan por modelo.",
          "Una sesión puede cambiar de modelo en cualquier momento, por ejemplo a uno local para una tarea privada."
        ]
      },
      features: {
        id: "key-features",
        title: "Qué hace PI-Desktop",
        content: [
          "**El README y la documentación enumeran estas funciones.**"
        ],
        items: [
          "**Elección de modelo.** Cada modelo se configura con proveedor, ventana de contexto, límite de salida, nivel de razonamiento y endpoint.",
          "**Capa de permisos.** Las acciones sensibles se permiten, se consultan o se deniegan; tú decides cuánta autonomía tiene cada sesión.",
          "**Delegación.** Subagentes en segundo plano y sesiones de trabajo completas pueden actuar en paralelo.",
          "**Plugins y MCP.** Las extensiones añaden paneles, herramientas, temas, servicios y servidores MCP.",
          "**Importar sesiones.** Se pueden importar sesiones locales de Claude Code, Codex, OpenCode y pi."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Planificar una refactorización.** Elige Plan, lee los pasos propuestos y deja que el agente los ejecute.",
          "**Repartir una revisión.** Encarga la exploración del código o el análisis de pruebas a Subagents en segundo plano.",
          "**Conservar el trabajo previo.** Importa sesiones locales de Claude Code, Codex, OpenCode o pi.",
          "**Seguirlo desde el sofá.** Responde las preguntas del agente desde un móvil emparejado en la misma red."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la [política de privacidad](https://docs.aiuo.net/privacy-policy), proyectos, sesiones, ajustes y registros quedan en tu equipo, y las instrucciones y archivos van al proveedor, plugin o servidor MCP que elijas.** Con un proveedor remoto, fragmentos del proyecto y resultados de herramientas salen de tu equipo.",
          "La política dice que las credenciales se guardan en archivos locales cifrados con una clave ligada al equipo, mientras el README y la web mencionan el llavero del sistema. Una descarga del canal oficial de plugins envía un identificador de dispositivo con hash a plugins.aiuo.net.",
          "El acceso desde el móvil por la red local está apagado por defecto, usa HTTP sin cifrar y está pensado para redes de confianza. El acceso público pasa por tu propio proxy HTTPS y el README pide tratar esa contraseña como acceso a tu ordenador."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Exponer la LAN WebUI a Internet.** Según el README usa HTTP sin cifrar; utiliza una VPN privada o la vía pública HTTPS aparte.",
          "**Dejar un navegador emparejado en Full control.** Es el valor por defecto: puede ejecutar comandos y cambiar ajustes. Redúcelo en LAN WebUI, Devices.",
          "**Instalar en un Linux antiguo.** Comprueba con `ldd --version` que tienes glibc 2.35 o posterior.",
          "**Abrir la WebUI con otra dirección.** Según el README, un host distinto da `FORBIDDEN_ORIGIN`; usa la URL que muestra la app."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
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
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Agente de terminal con muchos proveedores"
          },
          {
            App: "[Terax](/es/power-local-llm/terax-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Entorno de terminal con editor y Git"
          },
          {
            App: "[CodePilot](/es/power-local-llm/codepilot-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis no comercial / BSL",
            "Diferencia clave": "Cliente multiproveedor con memoria"
          }
        ],
        note: "PI-Desktop destaca por su plataforma de plugins."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Pi Desktop es lo mismo que pi?",
            a: "No. Es una app de escritorio que usa pi como motor y le añade sesiones, permisos y plugins."
          },
          {
            q: "¿Puedo usarla en el trabajo con código confidencial?",
            a: "Consulta antes a tu empresa. Un proveedor remoto recibe el contenido de las peticiones y los plugins corren con tus permisos."
          },
          {
            q: "¿Hay aplicación para el móvil?",
            a: "Sí. El [README](https://github.com/vastsa/PI-Desktop) enlaza la app complementaria [AIUO](https://github.com/AIUO-Net/aiuo-app): un APK firmado para Android, y TestFlight o compilación desde el código para iOS. Un navegador móvil también puede usar la LAN WebUI, desactivada por defecto."
          },
          {
            q: "¿Se publican betas?",
            a: "Sí, la [página de releases](https://github.com/vastsa/PI-Desktop/releases) lista betas junto a las versiones estables."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "PI-Desktop merece una prueba para desarrolladores que quieren un espacio de agentes gratuito, eligen sus modelos y disfrutan ampliando herramientas. Instala solo plugins cuya fuente te inspire confianza, deja apagado el acceso web si no lo necesitas y aclara la firma en Windows antes de desplegarlo. Los equipos que exijan un proveedor identificado o plugins totalmente aislados deberían buscar otra opción por ahora."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Documentación](https://docs.aiuo.net/), [política de privacidad](https://docs.aiuo.net/privacy-policy) y [guía de plugins](https://docs.aiuo.net/plugin-development), leídas el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/vastsa/PI-Desktop) y [releases](https://github.com/vastsa/PI-Desktop/releases): README, licencia, versión y fechas.",
          "[Flujo de publicación](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) e [incidencia 2743](https://github.com/vastsa/PI-Desktop/issues/2743).",
          "[Web de descarga](https://www.aiuo.net/), leída el 25 de diciembre de 2026.",
          "[App AIUO](https://github.com/AIUO-Net/aiuo-app), README y versiones, releídos el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[OpenCode](/es/power-local-llm/opencode-review) — un agente de código centrado en la terminal.",
          "[Terax](/es/power-local-llm/terax-review) — un entorno de terminal que funciona con modelos locales.",
          "[CodePilot](/es/power-local-llm/codepilot-review) — un cliente de escritorio para muchos proveedores.",
          "[Local LLM Software Directory](/es/directory) — el catálogo completo de herramientas de IA local."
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
    heroImage: "/images/pi-desktop-review-hero-fr.webp",
    title: "Avis PI-Desktop : une fenêtre pour vos agents de code",
    seoTitle: "Avis PI-Desktop : une fenêtre pour vos agents de code",
    intro: "[PI-Desktop](https://docs.aiuo.net/), aussi écrit Pi Desktop, est un espace de travail de bureau gratuit et open source pour agents de code IA, avec des modèles cloud ou locaux. Cet avis s’appuie sur la documentation, la politique de confidentialité et le dépôt GitHub du projet, lus le 1er janvier 2027.",
    metaDescription: "PI-Desktop est une appli gratuite LGPL-3.0 qui donne aux agents de code leur propre fenêtre pour projets, sessions et revues, avec vos modèles.",
    twitterDescription: "PI-Desktop est une appli gratuite LGPL-3.0 qui donne aux agents de code leur propre fenêtre pour projets, sessions et revues, avec vos modèles.",
    audience: "Développeurs qui veulent un bureau pour agents avec leurs propres modèles et savoir à quoi accèdent plugins, accès distant et installateurs.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis PI-Desktop",
    targetKeywords: [
      "pi desktop",
      "pi-desktop avis",
      "pi desktop agent ia",
      "pi desktop ollama",
      "pi desktop plugins",
      "aiuo pi desktop",
      "pi coding agent interface"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**PI-Desktop est une application gratuite sous LGPL-3.0 qui offre aux agents de code leur propre fenêtre pour projets, sessions et revues, avec les modèles que vous branchez.** **Le point à peser est son système de plugins : le projet indique que leur code s’exécute avec vos droits système et n’est pas totalement isolé.**",
    quickAnswerTop: {
      fr: {
        question: "PI-Desktop fonctionne-t-il avec un modèle local ?",
        answer: "Oui, selon le [README](https://github.com/vastsa/PI-Desktop), qui cite Ollama, LM Studio et des modèles locaux à côté d’OpenAI, d’Anthropic et de passerelles compatibles. Aucun modèle n’est fourni : vous en connectez un avant la première tâche.",
        bullets: [
          "Versions pour macOS, Windows et Linux.",
          "Aucun compte PI-Desktop n’est requis.",
          "La politique de confidentialité indique qu’il n’y a pas de télémétrie."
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
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que PI-Desktop ?",
        anchor: "what-is-pi-desktop"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer PI-Desktop",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Ce qu’il fait",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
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
            text: "PI-Desktop est un client de bureau gratuit qui fait travailler des agents IA sur vos projets avec le fournisseur de modèles de votre choix."
          },
          {
            type: "plain-terms",
            text: "Un assistant de code avec sa propre fenêtre : vous choisissez le cerveau, il lit et modifie vos fichiers quand vous l’autorisez."
          }
        ],
        items: [
          "Version 0.25.2, publiée le 27 décembre 2026 ; le dernier commit du projet date du 1er janvier 2027.",
          "Licence LGPL-3.0, dépôt public sous le compte vastsa.",
          "Prix : gratuit ; les fournisseurs distants facturent à part.",
          "Repose sur la boîte à outils d’agents [pi](https://github.com/badlogic/pi-mono), un projet distinct."
        ],
        callouts: [
          {
            type: "note",
            text: "Vérifié le 1er janvier 2027 sur les pages du projet. PromptQuorum n’a pas exécuté PI-Desktop."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer PI-Desktop",
        content: "**Considérez chaque plugin comme un programme que vous installez, pas comme un ajout anodin.**",
        items: [
          "Ce que l’accueil ne met pas en avant : la [politique de confidentialité](https://docs.aiuo.net/privacy-policy) et le [guide des plugins](https://docs.aiuo.net/plugin-development) précisent que les autorisations couvrent l’interface hôte, pas l’accès système direct d’un processus de plugin.",
          "Problème connu : un [signalement d’utilisateur ouvert](https://github.com/vastsa/PI-Desktop/issues/2743) sur la version 0.24.0 indique que Smart App Control de Windows a bloqué un fichier auxiliaire non signé et empêché le démarrage.",
          "Prudence : selon la politique, un plugin ayant accès au presse-papiers peut lire un historique de textes copiés conservé en mémoire jusqu’à 30 jours.",
          "Alternatives : sans besoin de plugins, un agent en terminal ou un client plus léger peut suffire ; la comparaison suit plus bas.",
          "Éditeur : aucune entreprise, aucun pays ni aucune mention légale ne figurent sur les pages du projet."
        ],
        note: "Le signalement est une affirmation d’utilisateur, ouverte lors de la lecture du 1er janvier 2027."
      },
      overview: {
        id: "what-is-pi-desktop",
        title: "Qu’est-ce que PI-Desktop ?",
        content: [
          "**PI-Desktop est une application de bureau qui réunit projets, sessions d’agents, diffs et aperçus dans une fenêtre.** La [documentation](https://docs.aiuo.net/) décrit une interface Electron, un cœur en Rust qui exécute les outils et demande l’autorisation, et le moteur d’agents pi en dessous. Ce n’est pas l’agent en terminal pi lui-même.",
          "Les développeurs citent quatre modes : Agent pour agir directement, PTC pour regrouper des appels d’outils dans un script, Plan pour valider l’approche et Goal pour les tâches longues. Sous-agents et sessions de travail peuvent se partager un travail."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Les installateurs sont sur la page des releases GitHub et la page de téléchargement.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon, Intel)",
            "Comment l’obtenir": "[.dmg ou .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            Option: "Windows x64",
            "Comment l’obtenir": "[Installateur, portable ou .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            Option: "Linux x64 / ARM64",
            "Comment l’obtenir": "[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            Option: "Téléchargement",
            "Comment l’obtenir": "[aiuo.net](https://www.aiuo.net/)"
          },
          {
            Option: "Documentation",
            "Comment l’obtenir": "[docs.aiuo.net](https://docs.aiuo.net/)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)"
          }
        ],
        note: "D’après le README, les paquets Linux exigent glibc 2.35 ou plus et les versions macOS sont signées et notarisées. Le [flux de publication](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) ne configure la signature que pour macOS, alors que la page de téléchargement parle de versions signées pour les trois systèmes."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer PI-Desktop",
        content: [
          "**Le README indique quatre étapes : télécharger, connecter un modèle, ouvrir un projet, se mettre au travail.**"
        ],
        numberedItems: [
          "Téléchargez l’installateur de votre système depuis la [dernière version](https://github.com/vastsa/PI-Desktop/releases/latest) et installez-le.",
          "Ajoutez un fournisseur : compte cloud ou clé API, ou serveur local comme Ollama ou LM Studio.",
          "Ouvrez un dépôt local comme projet.",
          "Lancez une session en mode Agent, ou choisissez d’abord Plan pour relire l’approche avant toute exécution.",
          "Facultatif : appairez un téléphone ou un navigateur dans Settings, System, LAN WebUI et réglez le niveau d’accès de chaque appareil."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration requise",
        items: [
          "macOS sur Apple Silicon ou Intel, Windows x64, ou Linux x64 et ARM64.",
          "Les paquets Linux exigent glibc 2.35 ou plus récent, par exemple Ubuntu 22.04, Debian 12 ou Fedora 36 et suivantes.",
          "La mémoire et la carte graphique nécessaires en local dépendent du serveur de modèles et du modèle, pas de PI-Desktop."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        items: [
          "**Ollama et LM Studio** sont cités dans le README, avec d’autres modèles locaux et points d’accès compatibles.",
          "Fenêtre de contexte, limite de sortie, niveau de raisonnement et adresse se règlent modèle par modèle.",
          "Une session peut changer de modèle à tout moment, par exemple passer en local pour une tâche privée."
        ]
      },
      features: {
        id: "key-features",
        title: "Ce que fait PI-Desktop",
        content: [
          "**Le README et la documentation citent ces fonctions.**"
        ],
        items: [
          "**Choix du modèle.** Chaque modèle se règle avec fournisseur, fenêtre de contexte, limite de sortie, niveau de raisonnement et point d’accès.",
          "**Couche d’autorisation.** Les actions sensibles sont permises, soumises à question ou refusées ; vous fixez l’autonomie de chaque session.",
          "**Délégation.** Des sous-agents en arrière-plan et des sessions de travail complètes peuvent œuvrer en parallèle.",
          "**Plugins et MCP.** Les extensions ajoutent panneaux, outils, thèmes, services et serveurs MCP.",
          "**Import de sessions.** Les sessions locales de Claude Code, Codex, OpenCode et pi peuvent être importées."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Planifier un refactoring.** Choisissez Plan, lisez les étapes proposées, puis laissez l’agent les exécuter.",
          "**Répartir une revue.** Confiez l’exploration du code ou l’analyse des tests à des Subagents en arrière-plan.",
          "**Reprendre un travail.** Importez des sessions locales de Claude Code, Codex, OpenCode ou pi.",
          "**Suivre à distance chez vous.** Répondez aux questions de l’agent depuis un téléphone appairé sur le même réseau."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon la [politique de confidentialité](https://docs.aiuo.net/privacy-policy), projets, sessions, réglages et journaux restent sur votre machine, tandis que consignes et fichiers vont au fournisseur, au plugin ou au serveur MCP choisi.** Avec un fournisseur distant, des extraits du projet et des résultats d’outils quittent la machine.",
          "La politique indique que les identifiants sont conservés dans des fichiers locaux chiffrés avec une clé propre à la machine, alors que le README et le site évoquent le trousseau du système. Un téléchargement via le canal officiel de plugins envoie un identifiant d’appareil haché à plugins.aiuo.net.",
          "L’accès depuis un téléphone par le réseau local est désactivé par défaut, utilise HTTP non chiffré et vise les réseaux de confiance. L’accès public passe par votre propre proxy HTTPS et le README demande de traiter ce mot de passe comme un accès à votre ordinateur."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Exposer la LAN WebUI sur Internet.** Selon le README, elle utilise HTTP en clair ; passez par un VPN privé ou par la voie publique HTTPS prévue à part.",
          "**Laisser un navigateur appairé en Full control.** C’est le réglage par défaut : il peut lancer des commandes et modifier les réglages. Baissez le niveau dans LAN WebUI, Devices.",
          "**Installer sur un Linux ancien.** Vérifiez avec `ldd --version` que glibc est en 2.35 ou plus.",
          "**Ouvrir la WebUI par une autre adresse.** Selon le README, un hôte différent produit `FORBIDDEN_ORIGIN` ; utilisez l’URL affichée."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives",
        columns: [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence"
        ],
        rows: [
          {
            App: "[OpenCode](/fr/power-local-llm/opencode-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence": "Agent en terminal, nombreux fournisseurs"
          },
          {
            App: "[Terax](/fr/power-local-llm/terax-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence": "Espace terminal avec éditeur et Git"
          },
          {
            App: "[CodePilot](/fr/power-local-llm/codepilot-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit non commercial / BSL",
            "Différence": "Client multi-fournisseurs avec mémoire"
          }
        ],
        note: "PI-Desktop se distingue par sa plateforme de plugins."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Pi Desktop et pi, est-ce la même chose ?",
            a: "Non. C’est une application de bureau qui utilise pi comme moteur et y ajoute sessions, autorisations et plugins."
          },
          {
            q: "Puis-je l’utiliser au travail avec du code confidentiel ?",
            a: "Demandez d’abord à votre employeur. Un fournisseur distant reçoit le contenu des requêtes et les plugins ont vos droits."
          },
          {
            q: "Existe-t-il une application mobile ?",
            a: "Oui. Le [README](https://github.com/vastsa/PI-Desktop) renvoie vers l’application compagnon [AIUO](https://github.com/AIUO-Net/aiuo-app) : un APK signé pour Android, et TestFlight ou une compilation depuis les sources pour iOS. Un navigateur mobile peut aussi utiliser la LAN WebUI, désactivée par défaut."
          },
          {
            q: "Des bêtas sont-elles publiées ?",
            a: "Oui, la [page des releases](https://github.com/vastsa/PI-Desktop/releases) liste des bêtas à côté des versions stables."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "PI-Desktop mérite un essai pour les développeurs qui veulent un espace d’agents gratuit, choisissent leurs modèles et aiment étendre leurs outils. N’installez que des plugins dont la source vous inspire confiance, laissez l’accès web coupé sans besoin et éclaircissez la signature Windows avant un déploiement. Les équipes qui exigent un éditeur identifié ou des plugins totalement isolés devraient chercher ailleurs pour l’instant."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Documentation](https://docs.aiuo.net/), [politique de confidentialité](https://docs.aiuo.net/privacy-policy) et [guide des plugins](https://docs.aiuo.net/plugin-development), lus le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/vastsa/PI-Desktop) et [releases](https://github.com/vastsa/PI-Desktop/releases) : README, licence, version et dates.",
          "[Flux de publication](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) et [ticket 2743](https://github.com/vastsa/PI-Desktop/issues/2743).",
          "[Page de téléchargement](https://www.aiuo.net/), lue le 25 décembre 2026.",
          "[Application AIUO](https://github.com/AIUO-Net/aiuo-app), README et versions, relus le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[OpenCode](/fr/power-local-llm/opencode-review) — un agent de code pensé pour le terminal.",
          "[Terax](/fr/power-local-llm/terax-review) — un espace terminal compatible avec les modèles locaux.",
          "[CodePilot](/fr/power-local-llm/codepilot-review) — un client de bureau pour de nombreux fournisseurs.",
          "[Local LLM Software Directory](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    heroImage: "/images/pi-desktop-review-hero-ja.webp",
    title: "PI-Desktopレビュー：コーディングエージェント専用の画面",
    seoTitle: "PI-Desktopレビュー：コーディングエージェント専用の画面",
    intro: "[PI-Desktop](https://docs.aiuo.net/)（Pi Desktopとも表記）は、クラウドやローカルのモデルで使える、AIコーディングエージェント向けの無料オープンソースのデスクトップ作業環境です。本レビューは2027年1月1日に確認した公式ドキュメント、プライバシーポリシー、GitHubリポジトリに基づきます。",
    metaDescription: "PI-Desktopは無料のLGPL-3.0アプリで、コーディングエージェントにプロジェクト、セッション、レビュー用の専用ウィンドウを提供し、ローカル・クラウドのモデルに接続できます。",
    twitterDescription: "PI-Desktopは無料のLGPL-3.0アプリで、コーディングエージェントにプロジェクト、セッション、レビュー用の専用ウィンドウを提供し、ローカル・クラウドのモデルに接続できます。",
    audience: "自分のモデルでエージェント用デスクトップ環境を使いたく、プラグイン、遠隔アクセス、インストーラーが何に触れるかを知りたい開発者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PI-Desktop レビュー",
    targetKeywords: [
      "pi desktop",
      "pi-desktop レビュー",
      "pi desktop エージェント",
      "pi desktop ollama",
      "pi desktop プラグイン",
      "aiuo pi desktop",
      "pi coding agent gui"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**PI-DesktopはLGPL-3.0の無料アプリで、プロジェクト、セッション、レビュー用の専用画面をコーディングエージェントに提供し、モデルは自分で接続します。** **検討すべきはプラグインです。公式は、プラグインのコードがOSの利用者権限で動き、完全には隔離されないと明記しています。**",
    quickAnswerTop: {
      ja: {
        question: "ローカルモデルで使えますか？",
        answer: "使えます。[README](https://github.com/vastsa/PI-Desktop)はOpenAI、Anthropic、互換ゲートウェイと並んでOllama、LM Studio、ローカルモデルを挙げています。モデルは同梱されないため、最初の作業の前に接続してください。",
        bullets: [
          "macOS、Windows、Linux版があります。",
          "PI-Desktopのアカウントは不要です。",
          "プライバシーポリシーは利用データ収集の仕組みがないとしています。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "PI-Desktopとは",
        anchor: "what-is-pi-desktop"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "PI-Desktopの始め方",
        anchor: "setup"
      },
      {
        label: "動作環境",
        anchor: "hardware"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "できること",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替",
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
            text: "PI-Desktopは、選んだモデル提供元を使ってAIエージェントにプロジェクトを作業させる無料のデスクトップクライアントです。"
          },
          {
            type: "plain-terms",
            text: "専用の画面を持つプログラミング助手です。頭脳は自分で選び、許可した範囲でファイルを読み書きします。"
          }
        ],
        items: [
          "バージョン0.25.2は2026年12月27日公開です。最新のコミットは2027年1月1日です。",
          "ライセンスはLGPL-3.0で、vastsaアカウントに公開リポジトリがあります。",
          "価格は無料で、外部モデルの利用料は別途かかります。",
          "別プロジェクトのエージェント基盤[pi](https://github.com/badlogic/pi-mono)の上に作られています。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日にプロジェクトのページで確認。PromptQuorumはPI-Desktopを実行していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "PI-Desktopをインストールする前に",
        content: "**プラグインは無害な追加機能ではなく、インストールするプログラムとして扱ってください。**",
        items: [
          "トップページで前面に出ていない点：[プライバシーポリシー](https://docs.aiuo.net/privacy-policy)と[プラグインガイド](https://docs.aiuo.net/plugin-development)によると、権限の仕組みはホスト側の窓口が対象で、プラグインのプロセスが直接行うシステム操作は対象外です。",
          "既知の問題：バージョン0.24.0について、Windowsのスマートアプリコントロールが未署名の補助ファイルをブロックし起動できないという[未解決の利用者報告](https://github.com/vastsa/PI-Desktop/issues/2743)があります。",
          "注意点：ポリシーによると、クリップボード権限を持つプラグインは、アプリがメモリに最長30日保持するコピー履歴を読めます。",
          "代替：プラグインが不要なら、ターミナル型エージェントや小型のクライアントで足りる場合があります。下で比較します。",
          "提供元：プロジェクトのページには、会社名、国、運営者情報の記載がありません。"
        ],
        note: "この報告は利用者の主張で、2027年1月1日の確認時点で未解決でした。"
      },
      overview: {
        id: "what-is-pi-desktop",
        title: "PI-Desktopとは",
        content: [
          "**PI-Desktopはプロジェクト、エージェントのセッション、差分、プレビューを1つの画面にまとめるデスクトップアプリです。**[ドキュメント](https://docs.aiuo.net/)は、Electronの画面、ツール実行と許可確認を担うRustのコア、その下のpiエージェント実行環境を説明しています。ターミナル型のpiそのものとは別物です。",
          "開発元は4つのモードを挙げています。直接作業するAgent、ツール呼び出しをスクリプトにまとめるPTC、先に方針を確認するPlan、長い作業向けのGoalです。サブエージェントやワーカーセッションで作業を分担できます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**インストーラーはGitHubのreleasesページと公式ダウンロードページにあります。**"
        ],
        columns: [
          "対象",
          "入手先"
        ],
        rows: [
          {
            "対象": "Mac（Apple Silicon、Intel）",
            "入手先": "[.dmgまたは.zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "対象": "Windows x64",
            "入手先": "[インストーラー、ポータブル版、.zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "対象": "Linux x64 / ARM64",
            "入手先": "[AppImage、.deb、.rpm](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "対象": "ダウンロードページ",
            "入手先": "[aiuo.net](https://www.aiuo.net/)"
          },
          {
            "対象": "ドキュメント",
            "入手先": "[docs.aiuo.net](https://docs.aiuo.net/)"
          },
          {
            "対象": "プライバシー",
            "入手先": "[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)"
          },
          {
            "対象": "ソースコード",
            "入手先": "[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)"
          }
        ],
        note: "READMEによると、Linux版はglibc 2.35以上が必要で、macOS版は署名と公証がされています。[リリースワークフロー](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)で署名を設定しているのはmacOSだけですが、ダウンロードページは3つのOSすべてで署名済みと述べています。"
      },
      setup: {
        id: "setup",
        title: "PI-Desktopの始め方",
        content: [
          "**READMEの手順は、ダウンロード、モデル接続、プロジェクトを開く、作業開始の4段階です。**"
        ],
        numberedItems: [
          "[最新リリース](https://github.com/vastsa/PI-Desktop/releases/latest)からお使いのOS用インストーラーを入手してインストールします。",
          "プロバイダーを追加します。クラウドのアカウントやAPIキー、またはOllamaやLM Studioなどのローカルサーバーです。",
          "ローカルのリポジトリをプロジェクトとして開きます。",
          "Agentモードでセッションを始めます。実行前に方針を確認したい場合はPlanを選びます。",
          "任意：Settings、System、LAN WebUIでスマートフォンやブラウザをペアリングし、端末ごとに権限を設定します。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "動作環境",
        items: [
          "macOS（Apple SiliconまたはIntel）、Windows x64、Linux x64とARM64に対応します。",
          "Linux版はglibc 2.35以上が必要です（Ubuntu 22.04、Debian 12、Fedora 36以降など）。",
          "ローカル推論に必要なメモリやGPUは、PI-Desktopではなくモデルサーバーとモデル次第です。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        items: [
          "READMEには**OllamaとLM Studio**のほか、ローカルモデルや互換エンドポイントが挙げられています。",
          "コンテキスト長、出力上限、推論レベル、接続先はモデルごとに設定できます。",
          "セッション中にいつでもモデルを切り替えられるので、機密性の高い作業はローカルに回せます。"
        ]
      },
      features: {
        id: "key-features",
        title: "PI-Desktopにできること",
        content: [
          "**READMEとドキュメントには次の機能が挙げられています。**"
        ],
        items: [
          "**モデル選択。** モデルごとに提供元、コンテキスト長、出力上限、推論レベル、接続先を設定できます。",
          "**権限レイヤー。** 重要な操作は許可、確認、拒否で扱い、セッションごとの自律度は自分で決めます。",
          "**委任。** バックグラウンドのサブエージェントと独立したワーカーセッションが並行して動けます。",
          "**プラグインとMCP。** 拡張でパネル、ツール、テーマ、サービス、MCPサーバーを追加できます。",
          "**セッション取り込み。** Claude Code、Codex、OpenCode、piのローカルセッションを読み込めます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**リファクタリングの計画。** Planを選び、提示された手順を読んでから実行させます。",
          "**レビューの分担。** コード調査やテスト分析をバックグラウンドのSubagentに任せます。",
          "**過去の作業の引き継ぎ。** Claude Code、Codex、OpenCode、piのローカルセッションを取り込みます。",
          "**離れた席から確認。** 同じネットワーク内のペアリング済みスマートフォンで、エージェントの質問に答えます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[プライバシーポリシー](https://docs.aiuo.net/privacy-policy)によると、プロジェクト、セッション、設定、ログはPC内に残り、指示やファイルは自分が選んだ提供元、プラグイン、MCPサーバーに送られます。** 外部の提供元を使う場合、プロジェクトの一部やツール結果はPCの外に出ます。",
          "認証情報についてポリシーは端末固有の鍵で暗号化したローカルファイルに保存するとし、READMEと公式サイトはOSのキーチェーンに触れています。公式プラグイン経路でのダウンロードでは、ハッシュ化した端末識別子がplugins.aiuo.netに送られます。",
          "スマホからのLAN接続は初期状態でオフで、暗号化なしのHTTPを使うため、信頼できるネットワーク向けです。公開アクセスは自分のHTTPSプロキシ経由で、READMEはそのパスワードをPCへのアクセス権と同じに扱うよう求めています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**LAN WebUIをインターネットに公開する。** READMEによると平文のHTTPです。プライベートVPNか、別に用意された公開用HTTPSの方法を使ってください。",
          "**ペアリングしたブラウザをFull controlのままにする。** 初期設定はこの権限で、コマンド実行や設定変更ができます。LAN WebUIのDevicesで下げられます。",
          "**古いLinuxに入れる。** `ldd --version`でglibc 2.35以上か確認します。",
          "**別のアドレスからWebUIを開く。** READMEによると、ホストが一致しないと`FORBIDDEN_ORIGIN`になります。表示されたURLを使ってください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "一部無料／MIT",
            "主な違い": "多くの提供元に対応する端末型"
          },
          {
            "アプリ": "[Terax](/ja/power-local-llm/terax-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "エディタとGitを備えた端末環境"
          },
          {
            "アプリ": "[CodePilot](/ja/power-local-llm/codepilot-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "非商用無料／BSL",
            "主な違い": "メモリ付き多提供元クライアント"
          }
        ],
        note: "PI-Desktopの特徴はプラグイン基盤です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Pi Desktopとpiは同じですか？",
            a: "いいえ。piをエージェントエンジンに使い、セッション、権限、プラグインを加えたデスクトップアプリです。"
          },
          {
            q: "仕事の機密コードで使えますか？",
            a: "まず勤務先に確認してください。外部の提供元はリクエスト内容を受け取り、プラグインは自分の権限で動きます。"
          },
          {
            q: "スマートフォン用アプリはありますか？",
            a: "あります。[README](https://github.com/vastsa/PI-Desktop)は連携アプリ[AIUO](https://github.com/AIUO-Net/aiuo-app)を案内しています。Androidは署名付きAPK、iOSはTestFlightかソースからのビルドです。スマートフォンのブラウザからは、初期状態でオフのLAN WebUIも使えます。"
          },
          {
            q: "ベータ版は公開されていますか？",
            a: "はい。[releasesページ](https://github.com/vastsa/PI-Desktop/releases)に安定版と並んでベータ版があります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "PI-Desktopは、無料のエージェント環境を求め、モデルを自分で選び、道具を拡張したい開発者に試す価値があります。信頼できる提供元のプラグインだけを入れ、不要ならWebアクセスはオフにし、広く導入する前にWindowsの署名を確認してください。事業者が明示された製品や、完全に隔離されたプラグインが必要なチームは、当面は他を検討してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[ドキュメント](https://docs.aiuo.net/)、[プライバシーポリシー](https://docs.aiuo.net/privacy-policy)、[プラグインガイド](https://docs.aiuo.net/plugin-development)（2026年12月25日確認）。",
          "[GitHubリポジトリ](https://github.com/vastsa/PI-Desktop)と[releases](https://github.com/vastsa/PI-Desktop/releases)：README、ライセンス、版と日付。",
          "[リリースワークフロー](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)と[issue 2743](https://github.com/vastsa/PI-Desktop/issues/2743)。",
          "[ダウンロードページ](https://www.aiuo.net/)（2026年12月25日確認）。",
          "[AIUOアプリ](https://github.com/AIUO-Net/aiuo-app)、README、リリース一覧（2027年1月1日に再確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenCode](/ja/power-local-llm/opencode-review) — ターミナル中心のコーディングエージェント。",
          "[Terax](/ja/power-local-llm/terax-review) — ローカルモデルに対応する端末型の作業環境。",
          "[CodePilot](/ja/power-local-llm/codepilot-review) — 多くの提供元に対応するデスクトップクライアント。",
          "[Local LLM Software Directory](/ja/directory) — ローカルAIツールの全一覧。"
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
    heroImage: "/images/pi-desktop-review-hero-pt.webp",
    title: "Análise do PI-Desktop: uma janela para seus agentes",
    seoTitle: "Análise do PI-Desktop: uma janela para seus agentes",
    intro: "[PI-Desktop](https://docs.aiuo.net/), também escrito Pi Desktop, é um espaço de trabalho de desktop gratuito e de código aberto para agentes de programação com IA, com modelos na nuvem ou locais. Esta análise se baseia na documentação, na política de privacidade e no repositório GitHub do projeto, lidos em 1º de janeiro de 2027.",
    metaDescription: "PI-Desktop é um app gratuito LGPL-3.0 que dá aos agentes de programação uma janela própria para projetos, sessões e revisões, com seus modelos.",
    twitterDescription: "PI-Desktop é um app gratuito LGPL-3.0 que dá aos agentes de programação uma janela própria para projetos, sessões e revisões, com seus modelos.",
    audience: "Desenvolvedores que querem um desktop de agentes com os próprios modelos e saber o que plugins, acesso remoto e instaladores conseguem acessar.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do PI-Desktop",
    targetKeywords: [
      "pi desktop",
      "pi-desktop análise",
      "pi desktop agente ia",
      "pi desktop ollama",
      "pi desktop plugins",
      "aiuo pi desktop",
      "pi coding agent interface"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**O PI-Desktop é um app gratuito sob LGPL-3.0 que dá aos agentes de código uma janela própria para projetos, sessões e revisões, com os modelos que você conectar.** **O ponto a avaliar é o sistema de plugins: o projeto informa que o código deles roda com as suas permissões do sistema e não é totalmente isolado.**",
    quickAnswerTop: {
      pt: {
        question: "O PI-Desktop funciona com modelo local?",
        answer: "Sim, segundo o [README](https://github.com/vastsa/PI-Desktop), que cita Ollama, LM Studio e modelos locais ao lado de OpenAI, Anthropic e gateways compatíveis. Ele não traz modelo próprio, então você conecta um antes da primeira tarefa.",
        bullets: [
          "Versões para macOS, Windows e Linux.",
          "Não exige conta do PI-Desktop.",
          "A política de privacidade diz que não há sistema de telemetria."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o PI-Desktop?",
        anchor: "what-is-pi-desktop"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o PI-Desktop",
        anchor: "setup"
      },
      {
        label: "Requisitos do sistema",
        anchor: "hardware"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "O que ele faz",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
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
            text: "O PI-Desktop é um cliente de desktop gratuito que coloca agentes de IA para trabalhar nos seus projetos com o provedor de modelos que você escolher."
          },
          {
            type: "plain-terms",
            text: "Um assistente de programação com janela própria: você escolhe o cérebro, e ele lê e altera arquivos quando você permite."
          }
        ],
        items: [
          "Versão 0.25.2, lançada em 27 de dezembro de 2026; o último commit do projeto é de 1º de janeiro de 2027.",
          "Licença LGPL-3.0, com repositório público na conta vastsa.",
          "Preço: grátis; provedores remotos cobram à parte.",
          "É construído sobre o kit de agentes [pi](https://github.com/badlogic/pi-mono), um projeto separado."
        ],
        callouts: [
          {
            type: "note",
            text: "Conferido em 1º de janeiro de 2027 nas páginas do projeto. O PromptQuorum não executou o PI-Desktop."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o PI-Desktop",
        content: "**Trate cada plugin como um programa que você está instalando, não como um extra inofensivo.**",
        items: [
          "O que a página inicial não destaca: a [política de privacidade](https://docs.aiuo.net/privacy-policy) e o [guia de plugins](https://docs.aiuo.net/plugin-development) dizem que o modelo de permissões cobre a interface do host, não o acesso direto ao sistema por um processo de plugin.",
          "Problema conhecido: um [relato de usuário em aberto](https://github.com/vastsa/PI-Desktop/issues/2743) sobre a versão 0.24.0 diz que o Smart App Control do Windows bloqueou um arquivo auxiliar sem assinatura e o app não iniciava.",
          "Cuidado: segundo a política, um plugin com permissão de área de transferência pode ler um histórico de textos copiados que o app mantém na memória por até 30 dias.",
          "Alternativas: sem necessidade de plugins, um agente de terminal ou um cliente menor pode bastar; a comparação está abaixo.",
          "Responsável: as páginas do projeto não citam empresa, país nem aviso legal."
        ],
        note: "O relato é uma afirmação de usuário e estava em aberto na leitura de 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-pi-desktop",
        title: "O que é o PI-Desktop?",
        content: [
          "**O PI-Desktop é um app de desktop que reúne projetos, sessões de agentes, diffs e prévias em uma janela.** A [documentação](https://docs.aiuo.net/) descreve uma interface Electron, um núcleo em Rust que executa ferramentas e pede permissão, e por baixo o motor de agentes pi. Ele não é o mesmo que o agente de terminal pi.",
          "Os desenvolvedores citam quatro modos: Agent para trabalho direto, PTC para agrupar chamadas em um script, Plan para revisar a abordagem antes e Goal para tarefas longas. Subagentes e sessões de trabalho podem dividir um serviço."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Os instaladores ficam na página de releases do GitHub e na página de download.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Mac (Apple Silicon, Intel)",
            "Como obter": "[.dmg ou .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "Opção": "Windows x64",
            "Como obter": "[Instalador, portátil ou .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "Opção": "Linux x64 / ARM64",
            "Como obter": "[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "Opção": "Página de download",
            "Como obter": "[aiuo.net](https://www.aiuo.net/)"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[docs.aiuo.net](https://docs.aiuo.net/)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)"
          }
        ],
        note: "Segundo o README, os pacotes Linux exigem glibc 2.35 ou superior e as versões de macOS são assinadas e notarizadas. O [fluxo de publicação](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) configura assinatura só para macOS, enquanto a página de download fala em versões assinadas para os três sistemas."
      },
      setup: {
        id: "setup",
        title: "Como configurar o PI-Desktop",
        content: [
          "**O README traz quatro passos: baixar, conectar um modelo, abrir um projeto e começar.**"
        ],
        numberedItems: [
          "Baixe o instalador do seu sistema na [versão mais recente](https://github.com/vastsa/PI-Desktop/releases/latest) e instale.",
          "Adicione um provedor: conta na nuvem ou chave de API, ou um servidor local como Ollama ou LM Studio.",
          "Abra um repositório local como projeto.",
          "Inicie uma sessão no modo Agent, ou escolha antes o Plan para revisar a abordagem antes de qualquer execução.",
          "Opcional: pareie um celular ou navegador em Settings, System, LAN WebUI e defina o nível de acesso de cada dispositivo."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos do sistema",
        items: [
          "macOS em Apple Silicon ou Intel, Windows x64, ou Linux x64 e ARM64.",
          "Os pacotes Linux exigem glibc 2.35 ou mais recente, por exemplo Ubuntu 22.04, Debian 12 ou Fedora 36 em diante.",
          "Memória e placa de vídeo para modelos locais dependem do servidor de modelos e do modelo, não do PI-Desktop."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        items: [
          "**Ollama e LM Studio** são citados no README, além de outros modelos locais e endpoints compatíveis.",
          "Janela de contexto, limite de saída, nível de raciocínio e endpoint podem ser definidos por modelo.",
          "Uma sessão pode trocar de modelo a qualquer momento, por exemplo para um local em tarefas privadas."
        ]
      },
      features: {
        id: "key-features",
        title: "O que o PI-Desktop faz",
        content: [
          "**O README e a documentação listam estas funções.**"
        ],
        items: [
          "**Escolha de modelo.** Cada modelo pode ter provedor, janela de contexto, limite de saída, nível de raciocínio e endpoint próprios.",
          "**Camada de permissão.** Ações sensíveis são permitidas, perguntadas ou negadas; você define a autonomia de cada sessão.",
          "**Delegação.** Subagentes em segundo plano e sessões de trabalho completas podem atuar em paralelo.",
          "**Plugins e MCP.** Extensões adicionam painéis, ferramentas, temas, serviços e servidores MCP.",
          "**Importação de sessões.** Dá para importar sessões locais do Claude Code, Codex, OpenCode e pi."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Planejar uma refatoração.** Escolha Plan, leia os passos propostos e deixe o agente executar.",
          "**Dividir uma revisão.** Passe a exploração do código ou a análise de testes a Subagents em segundo plano.",
          "**Aproveitar trabalho anterior.** Importe sessões locais do Claude Code, Codex, OpenCode ou pi.",
          "**Acompanhar do sofá.** Responda às perguntas do agente pelo celular pareado na mesma rede."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a [política de privacidade](https://docs.aiuo.net/privacy-policy), projetos, sessões, configurações e logs ficam no seu computador, e prompts e arquivos vão para o provedor, plugin ou servidor MCP que você escolher.** Com um provedor remoto, trechos do projeto e resultados de ferramentas saem da máquina.",
          "A política diz que as credenciais ficam em arquivos locais criptografados com uma chave ligada à máquina, enquanto o README e o site citam o chaveiro do sistema. Um download pelo canal oficial de plugins envia um identificador do aparelho em hash para plugins.aiuo.net.",
          "O acesso pelo celular na rede local vem desligado, usa HTTP sem criptografia e se destina a redes confiáveis. O acesso público passa pelo seu próprio proxy HTTPS, e o README pede para tratar essa senha como acesso ao computador."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Expor a LAN WebUI na internet.** Segundo o README, ela usa HTTP sem criptografia; use uma VPN privada ou o caminho público HTTPS separado.",
          "**Deixar um navegador pareado em Full control.** É o padrão: ele pode executar comandos e mudar configurações. Reduza em LAN WebUI, Devices.",
          "**Instalar em um Linux antigo.** Verifique com `ldd --version` se há glibc 2.35 ou superior.",
          "**Abrir a WebUI por outro endereço.** Segundo o README, um host diferente gera `FORBIDDEN_ORIGIN`; use a URL que o app mostra."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença"
        ],
        rows: [
          {
            App: "[OpenCode](/pt/power-local-llm/opencode-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Diferença": "Agente de terminal com vários provedores"
          },
          {
            App: "[Terax](/pt/power-local-llm/terax-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença": "Ambiente de terminal com editor e Git"
          },
          {
            App: "[CodePilot](/pt/power-local-llm/codepilot-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis não comercial / BSL",
            "Diferença": "Cliente multiprovedor com memória"
          }
        ],
        note: "O PI-Desktop se destaca pela plataforma de plugins."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Pi Desktop é o mesmo que pi?",
            a: "Não. É um app de desktop que usa o pi como motor e acrescenta sessões, permissões e plugins."
          },
          {
            q: "Posso usar no trabalho com código confidencial?",
            a: "Consulte antes a empresa. Um provedor remoto recebe o conteúdo dos pedidos, e os plugins rodam com as suas permissões."
          },
          {
            q: "Existe aplicativo para celular?",
            a: "Sim. O [README](https://github.com/vastsa/PI-Desktop) indica o app complementar [AIUO](https://github.com/AIUO-Net/aiuo-app): um APK assinado para Android, e TestFlight ou compilação a partir do código para iOS. O navegador do celular também pode usar a LAN WebUI, desativada por padrão."
          },
          {
            q: "Há versões beta?",
            a: "Sim, a [página de releases](https://github.com/vastsa/PI-Desktop/releases) lista betas ao lado das versões estáveis."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O PI-Desktop vale um teste para desenvolvedores que querem um ambiente de agentes gratuito, escolhem os próprios modelos e gostam de estender ferramentas. Instale só plugins de fonte confiável, deixe o acesso web desligado sem necessidade e esclareça a assinatura no Windows antes de adotá-lo em escala. Equipes que exigem um fornecedor identificado ou plugins totalmente isolados devem procurar outra opção por enquanto."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Documentação](https://docs.aiuo.net/), [política de privacidade](https://docs.aiuo.net/privacy-policy) e [guia de plugins](https://docs.aiuo.net/plugin-development), lidos em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/vastsa/PI-Desktop) e [releases](https://github.com/vastsa/PI-Desktop/releases): README, licença, versão e datas.",
          "[Fluxo de publicação](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) e [issue 2743](https://github.com/vastsa/PI-Desktop/issues/2743).",
          "[Página de download](https://www.aiuo.net/), lida em 25 de dezembro de 2026.",
          "[App AIUO](https://github.com/AIUO-Net/aiuo-app), README e versões, relidos em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[OpenCode](/pt/power-local-llm/opencode-review) — um agente de código focado no terminal.",
          "[Terax](/pt/power-local-llm/terax-review) — um ambiente de terminal que funciona com modelos locais.",
          "[CodePilot](/pt/power-local-llm/codepilot-review) — um cliente de desktop para vários provedores.",
          "[Local LLM Software Directory](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    heroImage: "/images/pi-desktop-review-hero-ar.webp",
    title: "مراجعة PI-Desktop: نافذة مخصصة لوكلاء البرمجة",
    seoTitle: "مراجعة PI-Desktop: نافذة مخصصة لوكلاء البرمجة",
    intro: "[PI-Desktop](https://docs.aiuo.net/)، ويُكتب أيضاً Pi Desktop، هو مساحة عمل مكتبية مجانية ومفتوحة المصدر لوكلاء البرمجة بالذكاء الاصطناعي مع نماذج سحابية أو محلية. تستند هذه المراجعة إلى وثائق المشروع وسياسة الخصوصية ومستودع GitHub، وقد قُرئت في 1 يناير 2027.",
    metaDescription: "PI-Desktop تطبيق مجاني بترخيص LGPL-3.0 يمنح وكلاء البرمجة نافذة خاصة للمشاريع والجلسات والمراجعات، مع نماذج محلية أو سحابية تربطها بنفسك.",
    twitterDescription: "PI-Desktop تطبيق مجاني بترخيص LGPL-3.0 يمنح وكلاء البرمجة نافذة خاصة للمشاريع والجلسات والمراجعات، مع نماذج محلية أو سحابية تربطها بنفسك.",
    audience: "المطورون الذين يريدون بيئة وكلاء مكتبية بنماذجهم الخاصة ومعرفة ما تصل إليه الإضافات والوصول البعيد والمثبّتات.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة PI-Desktop",
    targetKeywords: [
      "pi desktop",
      "مراجعة pi-desktop",
      "pi desktop وكيل ذكاء اصطناعي",
      "pi desktop ollama",
      "إضافات pi desktop",
      "aiuo pi desktop",
      "واجهة pi coding agent"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**PI-Desktop تطبيق مجاني برخصة LGPL-3.0 يمنح وكلاء البرمجة نافذة خاصة للمشاريع والجلسات والمراجعات، وأنت من يوصل النماذج.** **ما ينبغي وزنه هو نظام الإضافات: يذكر المشروع أن شيفرتها تعمل بصلاحيات نظام التشغيل الخاصة بك وليست معزولة بالكامل.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل PI-Desktop مع نموذج محلي؟",
        answer: "نعم وفق [README](https://github.com/vastsa/PI-Desktop) الذي يذكر Ollama وLM Studio والنماذج المحلية إلى جانب OpenAI وAnthropic والبوابات المتوافقة. لا يأتي بنموذج خاص، فتوصل نموذجاً قبل أول مهمة.",
        bullets: [
          "إصدارات لأنظمة macOS وWindows وLinux.",
          "لا يلزم حساب في PI-Desktop.",
          "تقول سياسة الخصوصية إنه لا يوجد نظام قياس عن بعد."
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
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو PI-Desktop؟",
        anchor: "what-is-pi-desktop"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد PI-Desktop",
        anchor: "setup"
      },
      {
        label: "متطلبات النظام",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "ماذا يفعل",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "البدائل",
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
            text: "PI-Desktop عميل مكتبي مجاني يشغّل وكلاء الذكاء الاصطناعي على مشاريعك بمزوّد النماذج الذي تختاره."
          },
          {
            type: "plain-terms",
            text: "مساعد برمجة له نافذته الخاصة: أنت تختار العقل، وهو يقرأ الملفات ويعدّلها حين تسمح له."
          }
        ],
        items: [
          "الإصدار 0.25.2 صدر في 27 ديسمبر 2026، وآخر تعديل في المشروع بتاريخ 1 يناير 2027.",
          "الرخصة LGPL-3.0 مع مستودع عام تحت الحساب vastsa.",
          "السعر: مجاني، ويحاسبك المزوّدون البعيدون على حدة.",
          "مبني على أدوات الوكلاء [pi](https://github.com/badlogic/pi-mono)، وهو مشروع مستقل."
        ],
        callouts: [
          {
            type: "note",
            text: "جرى التحقق في 1 يناير 2027 من صفحات المشروع. لم يشغّل PromptQuorum تطبيق PI-Desktop."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت PI-Desktop",
        content: "**تعامل مع كل إضافة كبرنامج تثبّته، لا كملحق غير ضار.**",
        items: [
          "ما لا تُبرزه الصفحة الرئيسية: تقول [سياسة الخصوصية](https://docs.aiuo.net/privacy-policy) و[دليل الإضافات](https://docs.aiuo.net/plugin-development) إن نموذج الأذونات يغطي واجهة المضيف، لا الوصول المباشر إلى النظام من عملية الإضافة.",
          "مشكلة معروفة: يفيد [بلاغ مستخدم مفتوح](https://github.com/vastsa/PI-Desktop/issues/2743) عن الإصدار 0.24.0 بأن Smart App Control في Windows حجب ملفاً مساعداً غير موقّع فلم يبدأ التطبيق.",
          "توخَّ الحذر: وفق السياسة، تستطيع إضافة تملك إذن الحافظة قراءة سجل للنصوص المنسوخة يبقيه التطبيق في الذاكرة حتى 30 يوماً.",
          "البدائل: إن لم تحتج إلى إضافات فقد يكفي وكيل طرفية أو عميل أصغر، والمقارنة في الأسفل.",
          "الجهة المطوّرة: لا تذكر صفحات المشروع شركة أو دولة أو بيانات قانونية."
        ],
        note: "البلاغ قول مستخدم وكان مفتوحاً عند قراءته في 1 يناير 2027."
      },
      overview: {
        id: "what-is-pi-desktop",
        title: "ما هو PI-Desktop؟",
        content: [
          "**PI-Desktop تطبيق مكتبي يجمع المشاريع وجلسات الوكلاء والفروقات والمعاينات في نافذة واحدة.** تصف [الوثائق](https://docs.aiuo.net/) واجهة Electron ونواة Rust تنفذ الأدوات وتطلب الإذن، وتحتها محرك الوكلاء pi. وهو ليس وكيل الطرفية pi نفسه.",
          "يذكر المطورون أربعة أوضاع: Agent للعمل المباشر، وPTC لتجميع استدعاءات الأدوات في سكربت، وPlan لمراجعة النهج أولاً، وGoal للمهام الأطول. ويمكن للوكلاء الفرعيين وجلسات العمل تقاسم المهمة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**المثبّتات متاحة في صفحة الإصدارات على GitHub وصفحة التنزيل.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "Mac (Apple Silicon، Intel)",
            "طريقة الحصول": "[ملف dmg أو zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "الخيار": "Windows x64",
            "طريقة الحصول": "[مثبّت أو نسخة محمولة أو zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "الخيار": "Linux x64 / ARM64",
            "طريقة الحصول": "[AppImage وdeb وrpm](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "الخيار": "صفحة التنزيل",
            "طريقة الحصول": "[aiuo.net](https://www.aiuo.net/)"
          },
          {
            "الخيار": "الوثائق",
            "طريقة الحصول": "[docs.aiuo.net](https://docs.aiuo.net/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)"
          }
        ],
        note: "وفق README تتطلب حزم Linux الإصدار glibc 2.35 أو أحدث، وإصدارات macOS موقّعة وموثّقة. أما [مسار النشر](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) فيعدّ التوقيع لنظام macOS فقط، بينما تتحدث صفحة التنزيل عن إصدارات موقّعة للأنظمة الثلاثة."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد PI-Desktop",
        content: [
          "**يذكر README أربع خطوات: التنزيل، ربط نموذج، فتح مشروع، بدء العمل.**"
        ],
        numberedItems: [
          "نزّل المثبّت المناسب لنظامك من [أحدث إصدار](https://github.com/vastsa/PI-Desktop/releases/latest) وثبّته.",
          "أضف مزوّداً: حساباً سحابياً أو مفتاح API، أو خادماً محلياً مثل Ollama أو LM Studio.",
          "افتح مستودعاً محلياً بوصفه مشروعاً.",
          "ابدأ جلسة في وضع Agent، أو اختر Plan أولاً لمراجعة الخطة قبل التنفيذ.",
          "اختياري: أقرن هاتفاً أو متصفحاً من Settings ثم System ثم LAN WebUI وحدّد مستوى وصول كل جهاز."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات النظام",
        items: [
          "macOS على Apple Silicon أو Intel، أو Windows x64، أو Linux x64 وARM64.",
          "تتطلب حزم Linux إصدار glibc 2.35 أو أحدث، مثل Ubuntu 22.04 أو Debian 12 أو Fedora 36 وما بعدها.",
          "تعتمد الذاكرة والبطاقة الرسومية اللازمة للتشغيل المحلي على خادم النماذج والنموذج، لا على PI-Desktop."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        items: [
          "يذكر README **Ollama وLM Studio** إلى جانب نماذج محلية أخرى ونقاط اتصال متوافقة.",
          "يمكن ضبط نافذة السياق وحد المخرجات ومستوى الاستدلال ونقطة الاتصال لكل نموذج.",
          "يمكن تبديل النموذج أثناء الجلسة في أي وقت، مثل الانتقال إلى نموذج محلي لمهمة خاصة."
        ]
      },
      features: {
        id: "key-features",
        title: "ماذا يفعل PI-Desktop",
        content: [
          "**يذكر ملف README والوثائق هذه الوظائف.**"
        ],
        items: [
          "**اختيار النموذج.** يُضبط لكل نموذج مزوّده ونافذة السياق وحد المخرجات ومستوى الاستدلال ونقطة الاتصال.",
          "**طبقة الأذونات.** تُسمح العمليات الحساسة أو يُسأل عنها أو تُرفض، وأنت تحدد مقدار استقلالية كل جلسة.",
          "**التفويض.** يمكن لوكلاء فرعيين في الخلفية وجلسات عمل كاملة العمل بالتوازي.",
          "**الإضافات وMCP.** تضيف الامتدادات لوحات وأدوات وسمات وخدمات وخوادم MCP.",
          "**استيراد الجلسات.** يمكن استيراد الجلسات المحلية من Claude Code وCodex وOpenCode وpi."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**تخطيط إعادة الهيكلة.** اختر Plan واقرأ الخطوات المقترحة ثم دع الوكيل ينفّذها.",
          "**تقسيم المراجعة.** أوكل استكشاف الشيفرة أو تحليل الاختبارات إلى Subagents في الخلفية.",
          "**الاحتفاظ بعمل سابق.** استورد جلسات محلية من Claude Code أو Codex أو OpenCode أو pi.",
          "**المتابعة من مكان آخر في البيت.** أجب عن أسئلة الوكيل من هاتف مقترن على الشبكة نفسها."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وفق [سياسة الخصوصية](https://docs.aiuo.net/privacy-policy) تبقى المشاريع والجلسات والإعدادات والسجلات على جهازك، وتذهب التعليمات والملفات إلى المزوّد أو الإضافة أو خادم MCP الذي تختاره.** ومع مزوّد بعيد تغادر أجزاء من المشروع ونتائج الأدوات جهازك.",
          "تقول السياسة إن بيانات الاعتماد تُحفظ في ملفات محلية مشفرة بمفتاح خاص بالجهاز، بينما يذكر README والموقع سلسلة مفاتيح النظام. ويرسل التنزيل من قناة الإضافات الرسمية معرّف جهاز مجزّأ (hash) إلى plugins.aiuo.net.",
          "الوصول من الهاتف عبر الشبكة المحلية معطّل افتراضياً ويستخدم HTTP دون تشفير وهو للشبكات الموثوقة. أما الوصول العام فيمر عبر وكيل HTTPS خاص بك، ويطلب README التعامل مع كلمة المرور كأنها وصول إلى حاسوبك."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**إتاحة LAN WebUI على الإنترنت.** يقول README إنها تستخدم HTTP غير مشفّر؛ استخدم VPN خاصاً أو المسار العام المنفصل عبر HTTPS.",
          "**ترك المتصفح المقترن بصلاحية Full control.** هذا هو الافتراضي، وبه يمكن تنفيذ الأوامر وتغيير الإعدادات؛ خفّضه من LAN WebUI ثم Devices.",
          "**التثبيت على Linux قديم.** تحقق بالأمر `ldd --version` من وجود glibc 2.35 أو أحدث.",
          "**فتح WebUI بعنوان آخر.** يقول README إن اختلاف المضيف يعطي `FORBIDDEN_ORIGIN`؛ استخدم الرابط الذي يعرضه التطبيق."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "البدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفارق الأهم"
        ],
        rows: [
          {
            "التطبيق": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني جزئياً / MIT",
            "الفارق الأهم": "وكيل طرفية بمزوّدين كثيرين"
          },
          {
            "التطبيق": "[Terax](/ar/power-local-llm/terax-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفارق الأهم": "بيئة طرفية مع محرر وGit"
          },
          {
            "التطبيق": "[CodePilot](/ar/power-local-llm/codepilot-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني غير تجاري / BSL",
            "الفارق الأهم": "عميل متعدد المزوّدين مع ذاكرة"
          }
        ],
        note: "يتميز PI-Desktop بمنصة الإضافات."
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل Pi Desktop هو نفسه pi؟",
            a: "لا. إنه تطبيق مكتبي يستخدم pi محركاً للوكيل ويضيف الجلسات والأذونات والإضافات."
          },
          {
            q: "هل أستخدمه في العمل مع شيفرة سرية؟",
            a: "اسأل جهة عملك أولاً. يتلقى المزوّد البعيد محتوى الطلبات، وتعمل الإضافات بصلاحياتك."
          },
          {
            q: "هل يوجد تطبيق للهاتف؟",
            a: "نعم. يحيل [README](https://github.com/vastsa/PI-Desktop) إلى التطبيق المرافق [AIUO](https://github.com/AIUO-Net/aiuo-app): ملف APK موقّع لنظام Android، وTestFlight أو البناء من المصدر لنظام iOS. ويمكن لمتصفح الهاتف أيضاً استخدام LAN WebUI المعطّلة افتراضياً."
          },
          {
            q: "هل تُنشر إصدارات تجريبية؟",
            a: "نعم، تعرض [صفحة الإصدارات](https://github.com/vastsa/PI-Desktop/releases) نسخاً تجريبية إلى جانب المستقرة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يستحق PI-Desktop التجربة من المطورين الذين يريدون بيئة وكلاء مجانية ويختارون نماذجهم ويحبون توسيع أدواتهم. ثبّت فقط الإضافات التي تثق بمصدرها، وأبقِ الوصول عبر الويب معطلاً ما لم تحتجه، واستوضح توقيع Windows قبل تعميمه. أما الفرق التي تحتاج إلى جهة مسمّاة أو إضافات معزولة تماماً فعليها البحث عن غيره حالياً."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الوثائق](https://docs.aiuo.net/) و[سياسة الخصوصية](https://docs.aiuo.net/privacy-policy) و[دليل الإضافات](https://docs.aiuo.net/plugin-development)، قُرئت في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/vastsa/PI-Desktop) و[الإصدارات](https://github.com/vastsa/PI-Desktop/releases): ملف README والرخصة والإصدار والتواريخ.",
          "[مسار النشر](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) و[البلاغ 2743](https://github.com/vastsa/PI-Desktop/issues/2743).",
          "[صفحة التنزيل](https://www.aiuo.net/)، قُرئت في 25 ديسمبر 2026.",
          "[تطبيق AIUO](https://github.com/AIUO-Net/aiuo-app) وملف README وصفحة الإصدارات، أُعيدت قراءتها في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة يركز على الطرفية.",
          "[Terax](/ar/power-local-llm/terax-review) — بيئة طرفية تعمل مع النماذج المحلية.",
          "[CodePilot](/ar/power-local-llm/codepilot-review) — عميل مكتبي لمزوّدين كثيرين.",
          "[Local LLM Software Directory](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    heroImage: "/images/pi-desktop-review-hero-zh.webp",
    title: "PI-Desktop 评测：编程代理的专属窗口",
    seoTitle: "PI-Desktop 评测：编程代理的专属窗口",
    intro: "[PI-Desktop](https://docs.aiuo.net/)（也写作 Pi Desktop）是一款免费开源的 AI 编程代理桌面工作区，可搭配云端或本地模型。本评测依据 2027 年 1 月 1 日查阅的项目文档、隐私政策和 GitHub 仓库。",
    metaDescription: "PI-Desktop 是免费的 LGPL-3.0 应用，为编程代理提供项目、会话和评审的专属窗口，可连接本地或云端模型。",
    twitterDescription: "PI-Desktop 是免费的 LGPL-3.0 应用，为编程代理提供项目、会话和评审的专属窗口，可连接本地或云端模型。",
    audience: "想用自己的模型搭建桌面智能体环境，并需要了解插件、远程访问和安装包能接触什么的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PI-Desktop 评测",
    targetKeywords: [
      "pi desktop",
      "pi-desktop 评测",
      "pi desktop 智能体",
      "pi desktop ollama",
      "pi desktop 插件",
      "aiuo pi desktop",
      "pi coding agent 图形界面"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**PI-Desktop 是采用 LGPL-3.0 许可证的免费应用，为编程智能体提供独立窗口管理项目、会话和审查，模型由你自行接入。** **需要权衡的是插件系统：项目方明确指出，插件代码以你的操作系统权限运行，且没有完全沙箱隔离。**",
    quickAnswerTop: {
      zh: {
        question: "PI-Desktop 能用本地模型吗？",
        answer: "可以。[README](https://github.com/vastsa/PI-Desktop) 在 OpenAI、Anthropic 和兼容网关之外列出了 Ollama、LM Studio 和本地模型。应用不自带模型，首次任务前需要先接入一个。",
        bullets: [
          "提供 macOS、Windows 和 Linux 版本。",
          "无需 PI-Desktop 账户。",
          "隐私政策称没有遥测上报系统。"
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
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "PI-Desktop 是什么",
        anchor: "what-is-pi-desktop"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何配置 PI-Desktop",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "hardware"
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
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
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
            text: "PI-Desktop 是免费的桌面客户端，用你选择的模型服务商驱动 AI 智能体处理项目。"
          },
          {
            type: "plain-terms",
            text: "可以把它看作拥有独立窗口的编程助手：大脑由你选，它在获准时读取和修改文件。"
          }
        ],
        items: [
          "版本 0.25.2 发布于 2026 年 12 月 27 日；最近一次代码提交为 2027 年 1 月 1 日。",
          "许可证为 LGPL-3.0，公开仓库位于 vastsa 账号下。",
          "价格免费，远程模型服务商另行收费。",
          "基于独立项目 [pi](https://github.com/badlogic/pi-mono) 智能体工具包构建。"
        ],
        callouts: [
          {
            type: "note",
            text: "于 2027 年 1 月 1 日依据项目页面核对。PromptQuorum 未运行过 PI-Desktop。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 PI-Desktop 之前",
        content: "**请把每个插件当作你要安装的程序，而不是无害的小附件。**",
        items: [
          "首页没有突出的内容：[隐私政策](https://docs.aiuo.net/privacy-policy)和[插件指南](https://docs.aiuo.net/plugin-development)称，权限模型覆盖的是宿主接口，而非插件进程直接访问系统的行为。",
          "已知问题：一条针对 0.24.0 版的[未关闭用户反馈](https://github.com/vastsa/PI-Desktop/issues/2743)称，Windows 智能应用控制拦截了一个未签名的辅助文件，导致应用无法启动。",
          "需谨慎：按政策说明，拥有剪贴板权限的插件可读取应用在内存中保留最长 30 天的复制文本历史。",
          "替代选择：如果不需要插件，终端智能体或更小的客户端可能就够用，下文有比较。",
          "开发方：项目页面未注明公司、国家或法律声明信息。"
        ],
        note: "该反馈是用户陈述，2027 年 1 月 1 日查阅时仍未关闭。"
      },
      overview: {
        id: "what-is-pi-desktop",
        title: "PI-Desktop 是什么",
        content: [
          "**PI-Desktop 是把项目、智能体会话、差异对比和预览放在一个窗口里的桌面应用。**[文档](https://docs.aiuo.net/)描述了 Electron 界面、负责执行工具并请求许可的 Rust 核心，以及底层的 pi 智能体运行时。它并不等同于终端智能体 pi。",
          "开发者列出四种模式：直接干活的 Agent、用脚本批量调用工具的 PTC、先审方案的 Plan，以及用于长任务的 Goal。子智能体和工作会话可以分担任务。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**安装包在 GitHub releases 页面和项目下载页提供。**"
        ],
        columns: [
          "选项",
          "获取方法"
        ],
        rows: [
          {
            "选项": "Mac（Apple Silicon、Intel）",
            "获取方法": "[.dmg 或 .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "选项": "Windows x64",
            "获取方法": "[安装版、便携版或 .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "选项": "Linux x64 / ARM64",
            "获取方法": "[AppImage、.deb、.rpm](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "选项": "下载页",
            "获取方法": "[aiuo.net](https://www.aiuo.net/)"
          },
          {
            "选项": "文档",
            "获取方法": "[docs.aiuo.net](https://docs.aiuo.net/)"
          },
          {
            "选项": "隐私政策",
            "获取方法": "[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)"
          },
          {
            "选项": "源代码",
            "获取方法": "[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)"
          }
        ],
        note: "README 称 Linux 包需要 glibc 2.35 或更高版本，macOS 版已签名并公证。[发布工作流](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)只为 macOS 配置了签名，而下载页称三个系统均提供签名版本。"
      },
      setup: {
        id: "setup",
        title: "如何配置 PI-Desktop",
        content: [
          "**README 给出四步：下载、连接模型、打开项目、开始工作。**"
        ],
        numberedItems: [
          "从[最新版本页面](https://github.com/vastsa/PI-Desktop/releases/latest)下载适合您系统的安装包并安装。",
          "添加模型提供方：云端账户或 API 密钥，或 Ollama、LM Studio 等本地服务。",
          "将本地代码仓库作为项目打开。",
          "以 Agent 模式开始会话，或先选 Plan，在执行前审阅方案。",
          "可选：在 Settings、System、LAN WebUI 中配对手机或浏览器，并为每台设备设置权限级别。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "系统要求",
        items: [
          "支持 macOS（Apple Silicon 或 Intel）、Windows x64、Linux x64 与 ARM64。",
          "Linux 安装包需要 glibc 2.35 或更高版本，例如 Ubuntu 22.04、Debian 12、Fedora 36 及以上。",
          "本地推理所需的内存和显卡取决于模型服务和模型，而非 PI-Desktop。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "README 提到 **Ollama 和 LM Studio**，以及其他本地模型和兼容接口。",
          "上下文长度、输出上限、推理级别和接口地址可按模型分别设置。",
          "会话中可随时切换模型，例如把私密任务交给本地模型。"
        ]
      },
      features: {
        id: "key-features",
        title: "PI-Desktop 的功能",
        content: [
          "**README 和文档列出了以下功能。**"
        ],
        items: [
          "**模型选择。** 每个模型可设置服务商、上下文长度、输出上限、推理级别和接口地址。",
          "**权限层。** 敏感操作会被允许、询问或拒绝；每个会话的自主程度由你决定。",
          "**任务委派。** 后台子智能体和完整的工作会话可以并行处理。",
          "**插件与 MCP。** 扩展可添加面板、工具、主题、服务和 MCP 服务器。",
          "**会话导入。** 可导入 Claude Code、Codex、OpenCode 和 pi 的本地会话。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**规划重构。** 选择 Plan，阅读建议步骤，再让代理执行。",
          "**分担审查。** 将代码探索或测试分析交给后台 Subagent。",
          "**延续以往工作。** 导入 Claude Code、Codex、OpenCode 或 pi 的本地会话。",
          "**离开座位查看。** 用同一网络内已配对的手机回答代理的问题。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**按[隐私政策](https://docs.aiuo.net/privacy-policy)，项目、会话、设置和日志保存在本机，提示和文件会发给你选择的模型服务商、插件或 MCP 服务器。** 使用远程服务商时，项目片段和工具结果会离开本机。",
          "政策称凭据保存在用本机密钥加密的本地文件中，而 README 和官网提到的是系统钥匙串。通过官方插件渠道下载时，会向 plugins.aiuo.net 发送经过哈希的设备标识。",
          "手机经局域网访问默认关闭，使用未加密的 HTTP，仅适用于可信网络。公网访问需经你自己的 HTTPS 代理，README 要求把该密码视同电脑的访问权限。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**把 LAN WebUI 暴露到互联网。** README 说明它使用明文 HTTP；请改用私有 VPN 或单独的公网 HTTPS 方式。",
          "**让配对的浏览器保持 Full control。** 这是默认级别，可执行命令并修改设置；请在 LAN WebUI 的 Devices 中调低。",
          "**装在旧版 Linux 上。** 用 `ldd --version` 确认 glibc 为 2.35 或更高。",
          "**用其他地址打开 WebUI。** README 称主机不匹配会出现 `FORBIDDEN_ORIGIN`；请使用应用显示的网址。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费增值／MIT",
            "主要区别": "支持多服务商的终端智能体"
          },
          {
            "应用": "[Terax](/zh/power-local-llm/terax-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "带编辑器和 Git 的终端环境"
          },
          {
            "应用": "[CodePilot](/zh/power-local-llm/codepilot-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "非商业免费／BSL",
            "主要区别": "带记忆功能的多服务商客户端"
          }
        ],
        note: "PI-Desktop 的特点在于插件平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Pi Desktop 和 pi 是一回事吗？",
            a: "不是。它是以 pi 作为智能体引擎，并增加会话、权限和插件的桌面应用。"
          },
          {
            q: "能在工作中处理保密代码吗？",
            a: "请先询问雇主。远程服务商会收到请求内容，插件则以你的权限运行。"
          },
          {
            q: "有手机应用吗？",
            a: "有。[README](https://github.com/vastsa/PI-Desktop) 链接了配套应用 [AIUO](https://github.com/AIUO-Net/aiuo-app)：Android 提供已签名的 APK，iOS 通过 TestFlight 或从源码编译。手机浏览器也可使用默认关闭的 LAN WebUI。"
          },
          {
            q: "会发布测试版吗？",
            a: "会，[releases 页面](https://github.com/vastsa/PI-Desktop/releases)在稳定版旁列出测试版。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "PI-Desktop 值得想要免费智能体工作区、自己选模型、喜欢扩展工具的开发者一试。只安装来源可信的插件，不需要时保持网页访问关闭，大范围推广前先弄清 Windows 签名问题。需要明确的供应商或完全隔离插件的团队，目前应另寻方案。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[文档](https://docs.aiuo.net/)、[隐私政策](https://docs.aiuo.net/privacy-policy)和[插件指南](https://docs.aiuo.net/plugin-development)，2026年12月25日查阅。",
          "[GitHub 仓库](https://github.com/vastsa/PI-Desktop)与 [releases](https://github.com/vastsa/PI-Desktop/releases)：README、许可证、版本和日期。",
          "[发布工作流](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)与 [issue 2743](https://github.com/vastsa/PI-Desktop/issues/2743)。",
          "[下载页](https://www.aiuo.net/)，2026年12月25日查阅。",
          "[AIUO 应用](https://github.com/AIUO-Net/aiuo-app)、README 与发布页，2027 年 1 月 1 日复查。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenCode](/zh/power-local-llm/opencode-review) — 以终端为中心的编程智能体。",
          "[Terax](/zh/power-local-llm/terax-review) — 支持本地模型的终端工作环境。",
          "[CodePilot](/zh/power-local-llm/codepilot-review) — 支持多服务商的桌面客户端。",
          "[Local LLM Software Directory](/zh/directory) — 本地 AI 工具完整目录。"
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
    heroImage: "/images/pi-desktop-review-hero-ko.webp",
    title: "PI-Desktop 리뷰: 코딩 에이전트를 위한 전용 창",
    seoTitle: "PI-Desktop 리뷰: 코딩 에이전트를 위한 전용 창",
    intro: "[PI-Desktop](https://docs.aiuo.net/)(Pi Desktop으로도 표기)은 클라우드 또는 로컬 모델과 함께 쓰는 AI 코딩 에이전트용 무료 오픈소스 데스크톱 작업 공간입니다. 이 리뷰는 2027년 1월 1일에 확인한 프로젝트 문서, 개인정보 처리방침, GitHub 저장소를 바탕으로 합니다.",
    metaDescription: "PI-Desktop은 코딩 에이전트에게 프로젝트, 세션, 리뷰용 전용 창을 주는 무료 LGPL-3.0 앱으로, 로컬 또는 클라우드 모델을 연결해 씁니다.",
    twitterDescription: "PI-Desktop은 코딩 에이전트에게 프로젝트, 세션, 리뷰용 전용 창을 주는 무료 LGPL-3.0 앱으로, 로컬 또는 클라우드 모델을 연결해 씁니다.",
    audience: "자신의 모델로 에이전트용 데스크톱 환경을 쓰려 하며 플러그인, 원격 접속, 설치 파일이 무엇에 접근하는지 알아야 하는 개발자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "PI-Desktop 리뷰",
    targetKeywords: [
      "pi desktop",
      "pi-desktop 리뷰",
      "pi desktop 에이전트",
      "pi desktop ollama",
      "pi desktop 플러그인",
      "aiuo pi desktop",
      "pi coding agent gui"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**PI-Desktop은 LGPL-3.0 라이선스의 무료 앱으로, 코딩 에이전트에 프로젝트, 세션, 검토용 전용 창을 제공하며 모델은 직접 연결합니다.** **따져 볼 점은 플러그인입니다. 프로젝트는 플러그인 코드가 운영체제의 사용자 권한으로 실행되며 완전히 격리되지 않는다고 밝힙니다.**",
    quickAnswerTop: {
      ko: {
        question: "PI-Desktop은 로컬 모델로 쓸 수 있습니까?",
        answer: "가능합니다. [README](https://github.com/vastsa/PI-Desktop)는 OpenAI, Anthropic, 호환 게이트웨이와 함께 Ollama, LM Studio, 로컬 모델을 안내합니다. 자체 모델은 포함되지 않으므로 첫 작업 전에 하나를 연결해야 합니다.",
        bullets: [
          "macOS, Windows, Linux 버전이 있습니다.",
          "PI-Desktop 계정은 필요하지 않습니다.",
          "개인정보 처리방침은 텔레메트리 체계가 없다고 밝힙니다."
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
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "PI-Desktop이란?",
        anchor: "what-is-pi-desktop"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "PI-Desktop 설정 방법",
        anchor: "setup"
      },
      {
        label: "시스템 요구 사항",
        anchor: "hardware"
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
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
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
            text: "PI-Desktop은 선택한 모델 제공업체로 AI 에이전트가 프로젝트를 작업하게 하는 무료 데스크톱 클라이언트입니다."
          },
          {
            type: "plain-terms",
            text: "전용 창을 가진 코딩 도우미입니다. 두뇌는 직접 고르고, 허용하면 파일을 읽고 고칩니다."
          }
        ],
        items: [
          "버전 0.25.2는 2026년 12월 27일에 출시되었고, 마지막 커밋은 2027년 1월 1일입니다.",
          "라이선스는 LGPL-3.0이며 vastsa 계정에 공개 저장소가 있습니다.",
          "가격은 무료이고 원격 모델 제공업체 요금은 별도입니다.",
          "별도 프로젝트인 에이전트 도구 모음 [pi](https://github.com/badlogic/pi-mono) 위에 만들어졌습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 프로젝트 페이지로 확인했습니다. PromptQuorum은 PI-Desktop을 실행하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "PI-Desktop 설치 전에",
        content: "**모든 플러그인은 무해한 부가 기능이 아니라 설치하는 프로그램으로 여기십시오.**",
        items: [
          "첫 화면에서 앞세우지 않는 점: [개인정보 처리방침](https://docs.aiuo.net/privacy-policy)과 [플러그인 안내](https://docs.aiuo.net/plugin-development)에 따르면 권한 모델은 호스트 인터페이스를 다루며, 플러그인 프로세스의 직접적인 시스템 접근은 다루지 않습니다.",
          "알려진 문제: 버전 0.24.0에서 Windows 스마트 앱 컨트롤이 서명 없는 보조 파일을 차단해 앱이 시작되지 않았다는 [미해결 사용자 보고](https://github.com/vastsa/PI-Desktop/issues/2743)가 있습니다.",
          "주의: 방침에 따르면 클립보드 권한이 있는 플러그인은 앱이 메모리에 최대 30일간 보관하는 복사 기록을 읽을 수 있습니다.",
          "대안: 플러그인이 필요 없다면 터미널 에이전트나 더 작은 클라이언트로 충분할 수 있습니다. 아래에서 비교합니다.",
          "개발 주체: 프로젝트 페이지에는 회사, 국가, 법적 고지 정보가 없습니다."
        ],
        note: "이 보고는 사용자의 주장이며 2027년 1월 1일 확인 당시 미해결이었습니다."
      },
      overview: {
        id: "what-is-pi-desktop",
        title: "PI-Desktop이란?",
        content: [
          "**PI-Desktop은 프로젝트, 에이전트 세션, 변경 비교, 미리보기를 한 창에 모은 데스크톱 앱입니다.** [문서](https://docs.aiuo.net/)는 Electron 화면, 도구를 실행하고 허가를 묻는 Rust 코어, 그 아래의 pi 에이전트 런타임을 설명합니다. 터미널 에이전트 pi 자체와는 다릅니다.",
          "개발자는 네 가지 모드를 안내합니다. 바로 작업하는 Agent, 도구 호출을 스크립트로 묶는 PTC, 접근 방식을 먼저 검토하는 Plan, 긴 작업용 Goal입니다. 하위 에이전트와 작업 세션이 일을 나눌 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**설치 파일은 GitHub releases 페이지와 다운로드 페이지에 있습니다.**"
        ],
        columns: [
          "대상",
          "받는 곳"
        ],
        rows: [
          {
            "대상": "Mac(Apple Silicon, Intel)",
            "받는 곳": "[.dmg 또는 .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "대상": "Windows x64",
            "받는 곳": "[설치본, 포터블, .zip](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "대상": "Linux x64 / ARM64",
            "받는 곳": "[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)"
          },
          {
            "대상": "다운로드 페이지",
            "받는 곳": "[aiuo.net](https://www.aiuo.net/)"
          },
          {
            "대상": "문서",
            "받는 곳": "[docs.aiuo.net](https://docs.aiuo.net/)"
          },
          {
            "대상": "개인정보 처리방침",
            "받는 곳": "[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)"
          },
          {
            "대상": "소스 코드",
            "받는 곳": "[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)"
          }
        ],
        note: "README에 따르면 Linux 패키지는 glibc 2.35 이상이 필요하고 macOS 버전은 서명 및 공증되었습니다. [릴리스 워크플로](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)는 macOS 서명만 설정하는 반면, 다운로드 페이지는 세 시스템 모두 서명된 빌드라고 말합니다."
      },
      setup: {
        id: "setup",
        title: "PI-Desktop 설정 방법",
        content: [
          "**README는 다운로드, 모델 연결, 프로젝트 열기, 작업 시작의 네 단계를 안내합니다.**"
        ],
        numberedItems: [
          "[최신 릴리스](https://github.com/vastsa/PI-Desktop/releases/latest)에서 운영체제에 맞는 설치 파일을 받아 설치합니다.",
          "제공자를 추가합니다. 클라우드 계정이나 API 키, 또는 Ollama나 LM Studio 같은 로컬 서버입니다.",
          "로컬 저장소를 프로젝트로 엽니다.",
          "Agent 모드로 세션을 시작하거나, 실행 전에 방법을 검토하려면 Plan을 먼저 선택합니다.",
          "선택: Settings, System, LAN WebUI에서 휴대전화나 브라우저를 페어링하고 기기별 권한을 정합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "시스템 요구 사항",
        items: [
          "macOS(Apple Silicon 또는 Intel), Windows x64, Linux x64 및 ARM64를 지원합니다.",
          "Linux 패키지는 glibc 2.35 이상이 필요합니다(예: Ubuntu 22.04, Debian 12, Fedora 36 이상).",
          "로컬 추론에 필요한 메모리와 GPU는 PI-Desktop이 아니라 모델 서버와 모델에 달려 있습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        items: [
          "README에는 **Ollama와 LM Studio**, 그 밖의 로컬 모델과 호환 엔드포인트가 나와 있습니다.",
          "컨텍스트 길이, 출력 한도, 추론 수준, 엔드포인트를 모델별로 설정할 수 있습니다.",
          "세션 중 언제든 모델을 바꿀 수 있어 민감한 작업은 로컬 모델로 돌릴 수 있습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "PI-Desktop의 기능",
        content: [
          "**README와 문서에 나온 기능은 다음과 같습니다.**"
        ],
        items: [
          "**모델 선택.** 모델별로 제공업체, 컨텍스트 길이, 출력 한도, 추론 수준, 엔드포인트를 설정합니다.",
          "**권한 계층.** 민감한 작업은 허용, 확인, 거부되며, 세션별 자율 수준은 직접 정합니다.",
          "**위임.** 백그라운드 하위 에이전트와 독립 작업 세션이 병렬로 일할 수 있습니다.",
          "**플러그인과 MCP.** 확장 기능으로 패널, 도구, 테마, 서비스, MCP 서버를 더합니다.",
          "**세션 가져오기.** Claude Code, Codex, OpenCode, pi의 로컬 세션을 가져올 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**리팩터링 계획.** Plan을 선택해 제안된 단계를 읽은 뒤 에이전트에게 실행하게 합니다.",
          "**검토 분담.** 코드 탐색이나 테스트 분석을 백그라운드 Subagent에 맡깁니다.",
          "**이전 작업 이어 가기.** Claude Code, Codex, OpenCode, pi의 로컬 세션을 가져옵니다.",
          "**자리를 옮겨 확인.** 같은 네트워크의 페어링된 휴대전화에서 에이전트의 질문에 답합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[개인정보 처리방침](https://docs.aiuo.net/privacy-policy)에 따르면 프로젝트, 세션, 설정, 로그는 내 컴퓨터에 남고, 지시와 파일은 선택한 제공업체, 플러그인, MCP 서버로 전송됩니다.** 원격 제공업체를 쓰면 프로젝트 일부와 도구 결과가 컴퓨터 밖으로 나갑니다.",
          "방침은 자격 증명을 기기 고유 키로 암호화한 로컬 파일에 보관한다고 하는 반면, README와 웹사이트는 운영체제 키체인을 언급합니다. 공식 플러그인 채널에서 내려받으면 해시 처리한 기기 식별자가 plugins.aiuo.net으로 전송됩니다.",
          "휴대폰의 LAN 접속은 기본적으로 꺼져 있고 암호화되지 않은 HTTP를 사용하므로 신뢰하는 네트워크용입니다. 공개 접속은 자체 HTTPS 프록시를 거치며, README는 그 비밀번호를 컴퓨터 접근 권한처럼 다루라고 합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**LAN WebUI를 인터넷에 노출.** README에 따르면 암호화되지 않은 HTTP입니다. 사설 VPN이나 별도의 공개 HTTPS 방식을 사용하십시오.",
          "**페어링한 브라우저를 Full control로 방치.** 이것이 기본값이며 명령 실행과 설정 변경이 가능합니다. LAN WebUI의 Devices에서 낮추십시오.",
          "**오래된 Linux에 설치.** `ldd --version`으로 glibc 2.35 이상인지 확인하십시오.",
          "**다른 주소로 WebUI 열기.** README에 따르면 호스트가 다르면 `FORBIDDEN_ORIGIN`이 납니다. 앱이 표시한 URL을 사용하십시오."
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
            "가격 / 라이선스": "부분 유료 / MIT",
            "핵심 차이": "여러 제공업체를 쓰는 터미널 에이전트"
          },
          {
            "앱": "[Terax](/ko/power-local-llm/terax-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "편집기와 Git을 갖춘 터미널 환경"
          },
          {
            "앱": "[CodePilot](/ko/power-local-llm/codepilot-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "비상업 무료 / BSL",
            "핵심 차이": "메모리를 갖춘 다중 제공업체 클라이언트"
          }
        ],
        note: "PI-Desktop의 차별점은 플러그인 플랫폼입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Pi Desktop과 pi는 같은 것입니까?",
            a: "아닙니다. pi를 에이전트 엔진으로 쓰고 세션, 권한, 플러그인을 더한 데스크톱 앱입니다."
          },
          {
            q: "업무에서 기밀 코드에 써도 됩니까?",
            a: "먼저 회사에 확인하십시오. 원격 제공업체는 요청 내용을 받고, 플러그인은 내 권한으로 실행됩니다."
          },
          {
            q: "스마트폰 앱이 있습니까?",
            a: "있습니다. [README](https://github.com/vastsa/PI-Desktop)는 동반 앱 [AIUO](https://github.com/AIUO-Net/aiuo-app)를 안내합니다. Android는 서명된 APK, iOS는 TestFlight 또는 소스 빌드입니다. 휴대전화 브라우저에서는 기본적으로 꺼져 있는 LAN WebUI도 사용할 수 있습니다."
          },
          {
            q: "베타 버전도 공개됩니까?",
            a: "예, [releases 페이지](https://github.com/vastsa/PI-Desktop/releases)에 정식판과 함께 베타가 올라옵니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "PI-Desktop은 무료 에이전트 작업 환경을 원하고 모델을 직접 고르며 도구 확장을 즐기는 개발자에게 써 볼 만합니다. 출처를 신뢰하는 플러그인만 설치하고, 필요 없으면 웹 접속을 꺼 두며, 널리 도입하기 전에 Windows 서명 문제를 확인하십시오. 명확한 공급업체나 완전히 격리된 플러그인이 필요한 팀은 당분간 다른 대안을 찾는 편이 낫습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[문서](https://docs.aiuo.net/), [개인정보 처리방침](https://docs.aiuo.net/privacy-policy), [플러그인 안내](https://docs.aiuo.net/plugin-development), 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/vastsa/PI-Desktop)와 [releases](https://github.com/vastsa/PI-Desktop/releases): README, 라이선스, 버전과 날짜.",
          "[릴리스 워크플로](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)와 [이슈 2743](https://github.com/vastsa/PI-Desktop/issues/2743).",
          "[다운로드 페이지](https://www.aiuo.net/), 2026년 12월 25일 확인.",
          "[AIUO 앱](https://github.com/AIUO-Net/aiuo-app), README, 릴리스 페이지(2027년 1월 1일 재확인)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[OpenCode](/ko/power-local-llm/opencode-review) — 터미널 중심의 코딩 에이전트.",
          "[Terax](/ko/power-local-llm/terax-review) — 로컬 모델을 지원하는 터미널 작업 환경.",
          "[CodePilot](/ko/power-local-llm/codepilot-review) — 여러 제공업체를 지원하는 데스크톱 클라이언트.",
          "[Local LLM Software Directory](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
