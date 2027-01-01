// CoWork OS Review (open-source desktop AI agent, MIT)
// Slug: cowork-os-review
// Companion to: openwork-review, eigent-review, goose-review, openclaw-review
// Sources (all read 2026-12-25, no hands-on testing): coworkosapp.com (home, privacy-policy, terms-of-service, Ollama and privacy guides; robots.txt allows ClaudeBot),
// github.com/CoWork-OS/CoWork-OS (README, docs: providers, macos/windows installation, what-you-own, releases, commits, issues). No founder badge. Free app: no prices to localise.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://coworkosapp.com/",
    nugget: {
      angle: "asks before commands and network use by default",
      fact: "The README says that with Ask for approval, the default, its own agent asks before every terminal command, before network use and before leaving the folder.",
      sourceUrl: "https://github.com/CoWork-OS/CoWork-OS#readme",
      readDate: "2027-01-01"
    },
    title: "CoWork OS Review: A Desktop AI Agent That Asks First",
    seoTitle: "CoWork OS Review: A Desktop AI Agent That Asks First",
    intro: "CoWork OS is a free, MIT-licensed desktop AI agent for macOS, Windows and Linux that works with files, documents, a browser and scheduled jobs, using a local model or a cloud provider. The latest release is 0.5.70 of 31 December 2026, which added a Linux desktop app, and the main branch had commits on 1 January 2027.",
    metaDescription: "CoWork OS is a free MIT desktop agent for macOS, Windows and Linux. By default it asks before terminal commands and network use, and it runs local models.",
    twitterDescription: "CoWork OS is a free desktop AI agent that asks before it runs commands or uses the network, with local or cloud models.",
    audience: "Mac and Windows users who want a desktop AI agent with approvals and need to know how it is distributed and what leaves the computer.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "CoWork OS review",
    targetKeywords: [
      "cowork os review",
      "cowork os",
      "cowork os download",
      "cowork os ollama",
      "open source claude cowork alternative",
      "cowork os safe",
      "local ai agent desktop app"
    ],
    current_models_mentioned: [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC"
    ],
    leadAnswerBlock: "**CoWork OS's strength: by default its own agent asks before every terminal command, before it uses the network and before it leaves your folder, and you see each step.** It is free under the MIT licence and can run on local models through Ollama, MLX, LM Studio or llama.cpp, or on cloud providers.",
    quickAnswerTop: {
      en: {
        question: "Does CoWork OS ask before it runs commands?",
        answer: "Yes, by default: with the “Ask for approval” profile its own agent reads and edits files in your folder and asks before every terminal command, before network use and before it leaves the folder. Agents you plug in, apart from Claude Code, need Full access.",
        bullets: [
          "Free and MIT-licensed; model providers may charge for usage.",
          "macOS 13 or later on Apple Silicon, 64-bit Windows and Linux (.deb, .rpm).",
          "The app is not signed with an Apple or Microsoft certificate.",
          "Release 0.5.70, dated 31 December 2026."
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
        label: "Before You Install CoWork OS",
        anchor: "before-you-install"
      },
      {
        label: "What Is CoWork OS?",
        anchor: "what-is-cowork-os"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Getting Started With CoWork OS",
        anchor: "getting-started"
      },
      {
        label: "Requirements and Limits",
        anchor: "requirements"
      },
      {
        label: "Features",
        anchor: "key-features"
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
        label: "Data Flow and Privacy",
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
            text: "CoWork OS is a desktop app in which an AI model plans a task, uses your files and tools, and asks before actions that leave your workspace."
          },
          {
            type: "plain-terms",
            text: "You describe a result, such as a spreadsheet from a folder of invoices, and watch the agent build it step by step."
          }
        ],
        items: [
          "Maintenance: release 0.5.70 of 31 December 2026 and commits on 1 January 2027.",
          "Models: local servers or your own cloud accounts; first-run setup offers both.",
          "Control: the default “Ask for approval” profile pauses before sending, network access, credentials or files outside the workspace, per the README.",
          "Privacy: usage reporting is off by default; a daily update check runs."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested CoWork OS. This review draws on the repository, install guides and privacy policy, read on 1 January 2027; the website on 25 December 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install CoWork OS",
        content: "**Check how you want to install it before you download anything.**",
        items: [
          "Signing: the [macOS guide](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) says builds are ad hoc signed and not notarized, and the [Windows guide](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) says installers are not code signed, so a browser download shows a system warning.",
          "The terminal installers (`curl -fsSL https://coworkosapp.com/install.sh | bash` on Mac, `irm https://coworkosapp.com/install.ps1 | iex` in PowerShell) check the published checksum and avoid that warning. They run a script fetched from the web, so read it first if that matters to you.",
          "Platforms: Linux desktop packages are available from 0.5.70 on (Ubuntu 22.04, Debian 12 or later, Fedora). Intel Macs use the npm package with Node.js 24.",
          "Local is a choice, not automatic: setup also offers cloud routes. Pick a [local provider](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md) if prompts must stay on your machine.",
          "Alternatives: [OpenWork](/power-local-llm/openwork-review), [Eigent](/power-local-llm/eigent-review) or [Goose](/power-local-llm/goose-review)."
        ]
      },
      overview: {
        id: "what-is-cowork-os",
        title: "What Is CoWork OS?",
        content: [
          "**CoWork OS turns a request into a finished file or action on your computer.** You pick a model and a workspace folder, and the timeline shows each file read, command and edit.",
          "The project lists documents, spreadsheets, a visible browser, an email inbox, scheduled bots and messaging channels such as Telegram and Slack. “Cowork” is an Anthropic product name; the project states it is independent and not affiliated with Anthropic."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**CoWork OS is a free download from the website or GitHub releases.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "macOS",
            Details: "Terminal installer or .dmg, Apple Silicon, macOS 13 or later"
          },
          {
            Item: "Windows",
            Details: "PowerShell installer or .exe, 64-bit Windows"
          },
          {
            Item: "Linux",
            Details: "`.deb` or `.rpm`, 64-bit; npm or headless server too"
          },
          {
            Item: "Website",
            Details: "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            Item: "Source code",
            Details: "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            Item: "Privacy policy",
            Details: "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        note: "Release 0.5.70 of 31 December 2026. The npm route needs Node.js 24."
      },
      setup: {
        id: "getting-started",
        title: "Getting Started With CoWork OS",
        content: "**Install it, connect a model and choose a folder.**",
        numberedItems: [
          "Install with the terminal command for your system, or download from [GitHub Releases](https://github.com/CoWork-OS/CoWork-OS/releases/latest).",
          "Open CoWork OS and connect an AI: a local model, a running Ollama or LM Studio, a sign-in or an API key.",
          "For prompts that stay on your machine, pick a local provider and check the memory settings.",
          "Choose a folder for the task and keep “Ask for approval” selected.",
          "Describe a task and answer the approval cards as they appear."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements and Limits",
        content: [
          "**The hardware you need depends on the local model you choose.**"
        ],
        items: [
          "The project publishes no minimum RAM figure for local models.",
          "CoWork asks Ollama for a 32,768-token context by default, which raises memory use compared with a short chat context.",
          "The project’s Ollama guide says small models find tool-heavy tasks harder.",
          "Downloading the app and models needs a connection; web search and cloud services need one while running."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**These functions come from the project’s own pages.**"
        ],
        items: [
          "**Files and documents:** spreadsheets, decks, web pages and PDFs open beside the chat for editing.",
          "**Approvals:** access profiles decide which actions wait for you.",
          "**Memory:** kept as markdown notes in a local folder you can read, edit or delete.",
          "**Scheduled bots** that report to Telegram, Slack, Discord and other channels.",
          "**Import** from Hermes Agent, OpenClaw, Claude Code and Cursor setups."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Examples from the [README](https://github.com/CoWork-OS/CoWork-OS#readme).**",
        items: [
          "“Make a spreadsheet of the invoices in this folder, with a total per vendor.”",
          "Let it sort Gmail, Outlook or IMAP mail and draft replies that you approve.",
          "Mention `@Browser` to have the agent work in a browser beside the chat, and click the page to take over.",
          "Set an automation that runs on a schedule, or send it a task from Telegram or Slack."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Points from the project’s docs that are easy to miss.**",
        items: [
          "Assuming every command is sandboxed: Windows and Linux have no built-in sandbox, and Full access turns it off on macOS.",
          "Treating plugged-in agents like the built-in one: all run outside CoWork’s sandbox, and all but Claude Code need Full access.",
          "Choosing a cloud provider and expecting data to stay local: the provider gets what the task needs.",
          "Renting a GPU and closing the app: closing CoWork does not stop the charges.",
          "Expecting a browser download to open at once: macOS needs “Open Anyway” and Windows “Run anyway”."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Files, tasks, history and memory are stored on your computer, per the [privacy guide](https://coworkosapp.com/guides/ai-agent-privacy/).** With a cloud model, the prompts and context go to the provider you chose; with a local model they are not sent to a model provider.",
          "The app checks for updates daily and sends its version, platform, architecture and surface. An optional usage-count stream, CoWork Pulse, is off until you opt in. Connected services and tools receive what a task sends to them.",
          "About once a day your default provider also gets your memory notes and parts of recent conversations to tidy the notes, per the README; you can turn off Dreaming in Settings > Memory."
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
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Free / see review",
            "Key difference": "Desktop agent app built around your own keys or a local server"
          },
          {
            App: "[Eigent](/power-local-llm/eigent-review)",
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Free / see review",
            "Key difference": "Desktop app for multiple cooperating agents"
          },
          {
            App: "[Goose](/power-local-llm/goose-review)",
            Platforms: "macOS, Windows, Linux",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Desktop and command-line agent for developers"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can CoWork OS work offline?",
            a: "The project says tasks can run offline with Ollama once the app and models are installed. Web search and connected services still need the internet."
          },
          {
            q: "Does it cost anything?",
            a: "The app is free. Cloud providers bill their own usage or require an eligible plan."
          },
          {
            q: "Can I bring over another agent setup?",
            a: "The project documents an import from Hermes Agent and OpenClaw that shows what it would copy before writing anything."
          },
          {
            q: "Is there a Linux desktop app?",
            a: "Yes, from release 0.5.70: a `.deb` for Ubuntu and Debian and an `.rpm` for Fedora, both 64-bit. Live sessions and dictation are macOS only, and computer use is limited in Wayland sessions."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "CoWork OS offers a lot in one free app: an agent with visible steps, approval profiles and local-model support. It suits users who want to keep models local and are comfortable with an app that has no Apple or Microsoft signature; managed computers may refuse the installer. On Windows and Linux there is no built-in sandbox for shell commands."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[CoWork OS website](https://coworkosapp.com/), read 25 December 2026.",
          "[README](https://github.com/CoWork-OS/CoWork-OS#readme) and [release 0.5.70](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.70), read 1 January 2027.",
          "[macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md), [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) and [Linux](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/linux-installation.md) installation guides, read 1 January 2027.",
          "[Privacy policy](https://coworkosapp.com/privacy-policy/), dated 6 September 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenWork Review](/power-local-llm/openwork-review) — desktop agent app.",
          "[Eigent Review](/power-local-llm/eigent-review) — multi-agent desktop app.",
          "[Goose Review](/power-local-llm/goose-review) — open-source agent.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "CoWork OS Review: A Desktop AI Agent That Asks First",
      description: "CoWork OS is a free MIT desktop agent for macOS, Windows and Linux. By default it asks before terminal commands and network use, and it runs local models.",
      url: "https://www.promptquorum.com/power-local-llm/cowork-os-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "People evaluating a desktop AI agent that can use local models"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "CoWork OS"
        },
        {
          "@type": "Thing",
          name: "AI agent"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cowork-os-review"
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
          name: "CoWork OS Review",
          item: "https://www.promptquorum.com/power-local-llm/cowork-os-review"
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
    title: "CoWork OS Review: KI-Agent, der vorher nachfragt",
    seoTitle: "CoWork OS Review: KI-Agent, der vorher nachfragt",
    intro: "CoWork OS ist ein kostenloser Desktop-KI-Agent unter MIT-Lizenz für macOS, Windows und Linux, der mit Dateien, Dokumenten, einem Browser und geplanten Aufgaben arbeitet, mit lokalem Modell oder Cloud-Anbieter. Das neueste Release ist 0.5.70 vom 31. Dezember 2026 mit neuer Linux-Desktop-App; der Hauptzweig hatte Commits am 1. Januar 2027.",
    metaDescription: "CoWork OS ist ein kostenloser MIT-Desktop-Agent für macOS, Windows und Linux. Er fragt vor Befehlen und Netzzugriff nach und läuft mit lokalen Modellen.",
    twitterDescription: "CoWork OS ist ein kostenloser Desktop-KI-Agent, der vor Befehlen und Netzzugriff nachfragt, mit lokalen oder Cloud-Modellen.",
    audience: "Für Mac- und Windows-Nutzer, die einen Desktop-Agenten mit Freigaben suchen und wissen müssen, wie er verteilt wird und was den Rechner verlässt.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "CoWork OS Review",
    targetKeywords: [
      "cowork os review",
      "cowork os deutsch",
      "cowork os download",
      "cowork os ollama",
      "claude cowork alternative open source",
      "cowork os sicher",
      "lokaler ki agent"
    ],
    current_models_mentioned: [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC"
    ],
    leadAnswerBlock: "**Die Stärke von CoWork OS: Standardmäßig fragt der eigene Agent vor jedem Terminalbefehl, vor Netzwerkzugriffen und vor dem Verlassen Ihres Ordners, und Sie sehen jeden Schritt.** Die App ist unter MIT-Lizenz kostenlos und läuft mit lokalen Modellen über Ollama, MLX, LM Studio oder llama.cpp oder mit Cloud-Anbietern.",
    quickAnswerTop: {
      de: {
        question: "Fragt CoWork OS, bevor es Befehle ausführt?",
        answer: "Ja, standardmäßig: Mit dem Profil „Ask for approval“ liest und bearbeitet der eigene Agent Dateien in Ihrem Ordner und fragt vor jedem Terminalbefehl, vor Netzwerkzugriff und vor dem Verlassen des Ordners. Eingebundene fremde Agenten außer Claude Code brauchen Vollzugriff.",
        bullets: [
          "Kostenlos unter MIT; Modellanbieter können die Nutzung berechnen.",
          "macOS 13 oder neuer auf Apple Silicon, 64-Bit-Windows und Linux (.deb, .rpm).",
          "Die App ist nicht mit einem Apple- oder Microsoft-Zertifikat signiert.",
          "Release 0.5.70 vom 31. Dezember 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von CoWork OS",
        anchor: "before-you-install"
      },
      {
        label: "Was ist CoWork OS?",
        anchor: "what-is-cowork-os"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Erste Schritte mit CoWork OS",
        anchor: "getting-started"
      },
      {
        label: "Voraussetzungen und Grenzen",
        anchor: "requirements"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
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
        label: "Datenfluss und Datenschutz",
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
            text: "CoWork OS ist eine Desktop-App, in der ein KI-Modell eine Aufgabe plant, Ihre Dateien und Werkzeuge nutzt und vor Schritten nach außen nachfragt."
          },
          {
            type: "plain-terms",
            text: "Sie beschreiben ein Ergebnis, etwa eine Tabelle aus einem Ordner voller Rechnungen, und sehen dem Agenten beim Erstellen zu."
          }
        ],
        items: [
          "Wartung: Release 0.5.70 vom 31. Dezember 2026 und Commits am 1. Januar 2027.",
          "Modelle: lokale Server oder eigene Cloud-Konten; die Ersteinrichtung bietet beides.",
          "Kontrolle: Das Standardprofil „Ask for approval“ hält laut README vor Versand, Netzwerkzugriff, Zugangsdaten und Dateien außerhalb des Arbeitsbereichs an.",
          "Datenschutz: Nutzungsberichte sind standardmäßig aus; eine tägliche Update-Prüfung läuft."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat CoWork OS nicht selbst getestet. Grundlage sind Repository, Installationsanleitungen und Datenschutzerklärung, gelesen am 1. Januar 2027; die Website am 25. Dezember 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von CoWork OS",
        content: "**Entscheiden Sie vor dem Download, wie Sie installieren wollen.**",
        items: [
          "Signatur: Laut [macOS-Anleitung](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) sind die Builds ad hoc signiert und nicht notarisiert, laut [Windows-Anleitung](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) sind die Installer nicht signiert; ein Browser-Download zeigt daher eine Systemwarnung.",
          "Die Terminal-Installer (`curl -fsSL https://coworkosapp.com/install.sh | bash` auf dem Mac, `irm https://coworkosapp.com/install.ps1 | iex` in PowerShell) prüfen die veröffentlichte Prüfsumme und vermeiden diese Warnung. Sie führen ein Skript aus dem Netz aus, lesen Sie es bei Bedarf vorher.",
          "Plattformen: Linux-Desktop-Pakete gibt es ab 0.5.70 (Ubuntu 22.04, Debian 12 oder neuer, Fedora). Intel-Macs nutzen das npm-Paket mit Node.js 24.",
          "Lokal ist eine Entscheidung: Die Einrichtung bietet auch Cloud-Wege. Wählen Sie einen [lokalen Anbieter](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md), wenn Prompts auf dem Rechner bleiben müssen.",
          "Alternativen: [OpenWork](/de/power-local-llm/openwork-review), [Eigent](/de/power-local-llm/eigent-review) oder [Goose](/de/power-local-llm/goose-review)."
        ]
      },
      overview: {
        id: "what-is-cowork-os",
        title: "Was ist CoWork OS?",
        content: [
          "**CoWork OS macht aus einer Anfrage eine fertige Datei oder Aktion auf Ihrem Rechner.** Sie wählen Modell und Arbeitsordner, die Zeitleiste zeigt jedes Lesen, jeden Befehl und jede Änderung.",
          "Das Projekt nennt Dokumente, Tabellen, einen sichtbaren Browser, ein E-Mail-Postfach, geplante Bots und Kanäle wie Telegram und Slack. „Cowork“ ist ein Produktname von Anthropic; laut Projekt ist es unabhängig und nicht mit Anthropic verbunden."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**CoWork OS ist ein kostenloser Download von der Website oder den GitHub-Releases.**"
        ],
        columns: [
          "Punkt",
          "Details"
        ],
        rows: [
          {
            Punkt: "macOS",
            Details: "Terminal-Installer oder .dmg, Apple Silicon, ab macOS 13"
          },
          {
            Punkt: "Windows",
            Details: "PowerShell-Installer oder .exe, 64-Bit-Windows"
          },
          {
            Punkt: "Linux",
            Details: "`.deb` oder `.rpm`, 64 Bit; auch npm oder Server"
          },
          {
            Punkt: "Website",
            Details: "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            Punkt: "Quellcode",
            Details: "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            Punkt: "Datenschutz",
            Details: "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        note: "Release 0.5.70 vom 31. Dezember 2026. Der npm-Weg braucht Node.js 24."
      },
      setup: {
        id: "getting-started",
        title: "Erste Schritte mit CoWork OS",
        content: "**Installieren, Modell verbinden, Ordner wählen.**",
        numberedItems: [
          "Mit dem Terminalbefehl für Ihr System installieren oder aus den [GitHub-Releases](https://github.com/CoWork-OS/CoWork-OS/releases/latest) laden.",
          "CoWork OS öffnen und eine KI verbinden: lokales Modell, laufendes Ollama oder LM Studio, Anmeldung oder API-Schlüssel.",
          "Sollen Prompts auf dem Rechner bleiben, einen lokalen Anbieter wählen und die Gedächtniseinstellungen prüfen.",
          "Einen Ordner für die Aufgabe wählen und „Ask for approval“ beibehalten.",
          "Die Aufgabe beschreiben und die Freigabekarten beantworten."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen und Grenzen",
        content: [
          "**Die nötige Hardware hängt vom gewählten lokalen Modell ab.**"
        ],
        items: [
          "Das Projekt nennt keine Mindestangabe zum Arbeitsspeicher für lokale Modelle.",
          "CoWork fordert von Ollama standardmäßig einen Kontext von 32.768 Tokens an, was mehr Speicher braucht als ein kurzer Chat-Kontext.",
          "Laut Ollama-Anleitung des Projekts tun sich kleine Modelle mit werkzeugreichen Aufgaben schwerer.",
          "App und Modelle müssen heruntergeladen werden; Websuche und Cloud-Dienste brauchen im Betrieb eine Verbindung."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Funktionen stammen von den Seiten des Projekts.**"
        ],
        items: [
          "**Dateien und Dokumente:** Tabellen, Präsentationen, Webseiten und PDFs öffnen sich editierbar neben dem Chat.",
          "**Freigaben:** Zugriffsprofile legen fest, welche Aktionen auf Sie warten.",
          "**Gedächtnis:** Markdown-Notizen in einem lokalen Ordner zum Lesen, Ändern und Löschen.",
          "**Geplante Bots** mit Meldungen an Telegram, Slack, Discord und weitere Kanäle.",
          "**Import** aus Hermes Agent, OpenClaw, Claude Code und Cursor."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Beispiele aus der [README](https://github.com/CoWork-OS/CoWork-OS#readme).**",
        items: [
          "„Erstelle eine Tabelle der Rechnungen in diesem Ordner mit Summe je Anbieter.“",
          "Gmail-, Outlook- oder IMAP-Post sortieren und Antworten entwerfen lassen, die Sie freigeben.",
          "`@Browser` erwähnen, damit der Agent in einem Browser neben dem Chat arbeitet; per Klick übernehmen Sie.",
          "Eine Automatisierung nach Zeitplan einrichten oder Aufgaben per Telegram oder Slack senden."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Punkte aus der Projektdoku, die leicht untergehen.**",
        items: [
          "Annehmen, jeder Befehl laufe in einer Sandbox: Windows und Linux haben keine eingebaute, und „Full access“ schaltet sie unter macOS ab.",
          "Eingebundene Agenten wie den eigenen behandeln: Alle laufen außerhalb der Sandbox, und alle außer Claude Code brauchen Vollzugriff.",
          "Einen Cloud-Anbieter wählen und lokale Daten erwarten: Der Anbieter erhält, was die Aufgabe braucht.",
          "Eine GPU mieten und die App schließen: Das Schließen stoppt die Kosten nicht.",
          "Erwarten, dass ein Browser-Download sofort startet: macOS verlangt „Open Anyway“, Windows „Run anyway“."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Dateien, Aufgaben, Verlauf und Gedächtnis liegen laut [Datenschutz-Leitfaden](https://coworkosapp.com/guides/ai-agent-privacy/) auf Ihrem Rechner.** Bei einem Cloud-Modell gehen Prompts und Kontext an den gewählten Anbieter; bei einem lokalen Modell werden sie an keinen Modellanbieter gesendet.",
          "Die App prüft täglich auf Updates und sendet Version, Plattform, Architektur und Oberfläche. Die optionale Nutzungszählung CoWork Pulse ist bis zur Zustimmung aus. Verbundene Dienste und Werkzeuge erhalten, was eine Aufgabe ihnen schickt.",
          "Laut README erhält Ihr Standardanbieter etwa einmal täglich auch Ihre Gedächtnisnotizen und Teile jüngerer Gespräche, um die Notizen zu ordnen; Dreaming lässt sich unter Settings > Memory abschalten."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[OpenWork](/de/power-local-llm/openwork-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / siehe Review",
            "Wichtigster Unterschied": "Desktop-Agent mit eigenen Schlüsseln oder lokalem Server"
          },
          {
            App: "[Eigent](/de/power-local-llm/eigent-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / siehe Review",
            "Wichtigster Unterschied": "Desktop-App für mehrere zusammenarbeitende Agenten"
          },
          {
            App: "[Goose](/de/power-local-llm/goose-review)",
            Plattformen: "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Agent für Desktop und Kommandozeile, für Entwickler"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Funktioniert CoWork OS offline?",
            a: "Laut Projekt laufen Aufgaben mit Ollama offline, sobald App und Modelle installiert sind. Websuche und verbundene Dienste brauchen weiter das Internet."
          },
          {
            q: "Kostet es etwas?",
            a: "Die App ist kostenlos. Cloud-Anbieter rechnen die Nutzung selbst ab oder verlangen einen passenden Tarif."
          },
          {
            q: "Kann ich ein anderes Agenten-Setup übernehmen?",
            a: "Dokumentiert ist ein Import aus Hermes Agent und OpenClaw, der vorab anzeigt, was kopiert würde."
          },
          {
            q: "Gibt es eine Linux-Desktop-App?",
            a: "Ja, ab Release 0.5.70: ein `.deb` für Ubuntu und Debian und ein `.rpm` für Fedora, beide 64-Bit. Live-Sitzungen und Diktat gibt es nur unter macOS, und die Computer-Steuerung ist in Wayland-Sitzungen eingeschränkt."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "CoWork OS bietet viel in einer kostenlosen App: einen Agenten mit sichtbaren Schritten, Freigabeprofilen und lokaler Modellunterstützung. Es passt zu Ihnen, wenn Modelle lokal bleiben sollen und eine App ohne Apple- oder Microsoft-Signatur für Sie in Ordnung ist; verwaltete Rechner können den Installer ablehnen. Unter Windows und Linux gibt es keine eingebaute Sandbox für Shell-Befehle."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[CoWork-OS-Website](https://coworkosapp.com/), gelesen am 25. Dezember 2026.",
          "[README](https://github.com/CoWork-OS/CoWork-OS#readme) und [Release 0.5.70](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.70), gelesen am 1. Januar 2027.",
          "Installationsanleitungen für [macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md), [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) und [Linux](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/linux-installation.md), gelesen am 1. Januar 2027.",
          "[Datenschutzerklärung](https://coworkosapp.com/privacy-policy/), Stand 6. September 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[OpenWork Review](/de/power-local-llm/openwork-review) — Desktop-Agent.",
          "[Eigent Review](/de/power-local-llm/eigent-review) — Desktop-App mit mehreren Agenten.",
          "[Goose Review](/de/power-local-llm/goose-review) — Open-Source-Agent.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick."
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
    title: "Avis CoWork OS : l'agent IA qui demande d'abord",
    seoTitle: "Avis CoWork OS : l'agent IA qui demande d'abord",
    intro: "CoWork OS est un agent IA de bureau gratuit sous licence MIT pour macOS, Windows et Linux, qui travaille avec des fichiers, des documents, un navigateur et des tâches planifiées, avec un modèle local ou un fournisseur cloud. La dernière version est la 0.5.70 du 31 décembre 2026, qui ajoute l'application de bureau Linux ; la branche principale a reçu des commits le 1 janvier 2027.",
    metaDescription: "CoWork OS est un agent de bureau gratuit (MIT) pour macOS, Windows et Linux. Il demande avant les commandes et l'accès réseau et gère des modèles locaux.",
    twitterDescription: "CoWork OS est un agent IA de bureau gratuit qui demande avant d'exécuter une commande ou d'accéder au réseau, avec modèles locaux ou cloud.",
    audience: "Pour les utilisateurs Mac et Windows qui veulent un agent de bureau avec autorisations et savoir comment il est distribué et ce qui quitte l’ordinateur.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "CoWork OS avis",
    targetKeywords: [
      "cowork os avis",
      "cowork os",
      "cowork os télécharger",
      "cowork os ollama",
      "alternative claude cowork open source",
      "cowork os sécurité",
      "agent ia local"
    ],
    current_models_mentioned: [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC"
    ],
    leadAnswerBlock: "**L'atout de CoWork OS : par défaut, son agent demande avant chaque commande de terminal, avant d'accéder au réseau et avant de sortir de votre dossier, et vous voyez chaque étape.** Il est gratuit sous licence MIT et fonctionne avec des modèles locaux via Ollama, MLX, LM Studio ou llama.cpp, ou avec des fournisseurs cloud.",
    quickAnswerTop: {
      fr: {
        question: "CoWork OS demande-t-il avant d'exécuter des commandes ?",
        answer: "Oui, par défaut : avec le profil « Ask for approval », son agent lit et modifie les fichiers de votre dossier et demande avant chaque commande de terminal, avant tout accès réseau et avant de quitter le dossier. Les agents externes, sauf Claude Code, exigent l'accès complet.",
        bullets: [
          "Gratuit sous MIT ; les fournisseurs de modèles peuvent facturer l'usage.",
          "macOS 13 ou plus récent sur Apple Silicon, Windows 64 bits et Linux (.deb, .rpm).",
          "L'application n'est pas signée avec un certificat Apple ou Microsoft.",
          "Version 0.5.70 du 31 décembre 2026."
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
        label: "Avant d’installer CoWork OS",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que CoWork OS ?",
        anchor: "what-is-cowork-os"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Bien démarrer avec CoWork OS",
        anchor: "getting-started"
      },
      {
        label: "Configuration requise et limites",
        anchor: "requirements"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d'usage",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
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
            text: "CoWork OS est une application de bureau où un modèle d’IA planifie une tâche, utilise vos fichiers et outils et demande avant toute action vers l’extérieur."
          },
          {
            type: "plain-terms",
            text: "Vous décrivez un résultat, par exemple un tableur à partir d’un dossier de factures, et vous suivez l’agent étape par étape."
          }
        ],
        items: [
          "Maintenance : version 0.5.70 du 31 décembre 2026 et commits le 1 janvier 2027.",
          "Modèles : serveurs locaux ou vos comptes cloud ; la première configuration propose les deux.",
          "Contrôle : selon le README, le profil par défaut « Ask for approval » s’arrête avant un envoi, un accès réseau, des identifiants ou des fichiers hors de l’espace de travail.",
          "Vie privée : rapports d’usage désactivés par défaut ; une vérification quotidienne des mises à jour a lieu."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas testé CoWork OS. Cet avis s'appuie sur le dépôt, les guides d'installation et la politique de confidentialité, lus le 1 janvier 2027 ; le site, le 25 décembre 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer CoWork OS",
        content: "**Choisissez votre mode d’installation avant de télécharger.**",
        items: [
          "Signature : le [guide macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) indique des builds signés ad hoc et non notarisés, et le [guide Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) des installeurs non signés ; un téléchargement par le navigateur affiche donc un avertissement système.",
          "Les installeurs en terminal (`curl -fsSL https://coworkosapp.com/install.sh | bash` sur Mac, `irm https://coworkosapp.com/install.ps1 | iex` dans PowerShell) vérifient la somme de contrôle publiée et évitent cet avertissement. Ils exécutent un script téléchargé : lisez-le d'abord si cela compte pour vous.",
          "Plateformes : des paquets de bureau Linux existent depuis la 0.5.70 (Ubuntu 22.04, Debian 12 ou plus récent, Fedora). Les Mac Intel utilisent le paquet npm avec Node.js 24.",
          "Le local est un choix : la configuration propose aussi des voies cloud. Prenez un [fournisseur local](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md) si les prompts doivent rester sur la machine.",
          "Alternatives : [OpenWork](/fr/power-local-llm/openwork-review), [Eigent](/fr/power-local-llm/eigent-review) ou [Goose](/fr/power-local-llm/goose-review)."
        ]
      },
      overview: {
        id: "what-is-cowork-os",
        title: "Qu’est-ce que CoWork OS ?",
        content: [
          "**CoWork OS transforme une demande en fichier ou action terminés sur votre ordinateur.** Vous choisissez un modèle et un dossier de travail ; la chronologie montre chaque lecture, commande et modification.",
          "Le projet cite documents, tableurs, navigateur visible, boîte e-mail, bots planifiés et canaux comme Telegram et Slack. « Cowork » est un nom de produit d’Anthropic ; le projet se déclare indépendant et non affilié."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**CoWork OS se télécharge gratuitement depuis le site ou les releases GitHub.**"
        ],
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
          {
            "Élément": "macOS",
            "Détails": "Installeur terminal ou .dmg, Apple Silicon, macOS 13+"
          },
          {
            "Élément": "Windows",
            "Détails": "Installeur PowerShell ou .exe, Windows 64 bits"
          },
          {
            "Élément": "Linux",
            "Détails": "`.deb` ou `.rpm`, 64 bits ; aussi npm ou serveur"
          },
          {
            "Élément": "Site",
            "Détails": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        note: "Version 0.5.70 du 31 décembre 2026. La voie npm demande Node.js 24."
      },
      setup: {
        id: "getting-started",
        title: "Bien démarrer avec CoWork OS",
        content: "**Installez, connectez un modèle et choisissez un dossier.**",
        numberedItems: [
          "Installez avec la commande terminal de votre système ou téléchargez depuis les [GitHub Releases](https://github.com/CoWork-OS/CoWork-OS/releases/latest).",
          "Ouvrez CoWork OS et connectez une IA : modèle local, Ollama ou LM Studio en marche, connexion ou clé API.",
          "Pour que les prompts restent sur la machine, choisissez un fournisseur local et vérifiez les réglages de mémoire.",
          "Choisissez un dossier pour la tâche et gardez « Ask for approval ».",
          "Décrivez la tâche et répondez aux cartes d'approbation."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise et limites",
        content: [
          "**Le matériel nécessaire dépend du modèle local choisi.**"
        ],
        items: [
          "Le projet ne donne aucune RAM minimale pour les modèles locaux.",
          "CoWork demande par défaut à Ollama un contexte de 32 768 tokens, ce qui consomme plus de mémoire qu’un contexte de chat court.",
          "Le guide Ollama du projet indique que les petits modèles peinent sur les tâches riches en outils.",
          "Le téléchargement de l’application et des modèles exige une connexion ; recherche web et services cloud aussi pendant l’usage."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Ces fonctions proviennent des pages du projet.**"
        ],
        items: [
          "**Fichiers et documents :** tableurs, présentations, pages web et PDF s’ouvrent à côté du chat pour être modifiés.",
          "**Autorisations :** des profils d’accès fixent les actions qui attendent votre accord.",
          "**Mémoire :** notes markdown dans un dossier local, lisibles, modifiables et supprimables.",
          "**Bots planifiés** qui écrivent sur Telegram, Slack, Discord et d’autres canaux.",
          "**Import** depuis Hermes Agent, OpenClaw, Claude Code et Cursor."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'usage",
        content: "**Exemples tirés du [README](https://github.com/CoWork-OS/CoWork-OS#readme).**",
        items: [
          "« Fais un tableur des factures de ce dossier avec un total par fournisseur. »",
          "Trier les courriels Gmail, Outlook ou IMAP et rédiger des réponses que vous approuvez.",
          "Mentionner `@Browser` pour qu'il travaille dans un navigateur à côté du chat ; cliquez pour reprendre la main.",
          "Planifier une automatisation ou lui envoyer des tâches depuis Telegram ou Slack."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Des points de la documentation faciles à manquer.**",
        items: [
          "Croire que chaque commande est isolée : Windows et Linux n'ont pas de bac à sable, et l'accès complet le désactive sur macOS.",
          "Traiter les agents branchés comme l'agent intégré : tous tournent hors bac à sable et tous, sauf Claude Code, exigent l'accès complet.",
          "Choisir un fournisseur cloud en pensant garder les données en local : il reçoit ce que la tâche demande.",
          "Louer un GPU puis fermer l'application : la fermeture n'arrête pas la facturation.",
          "Attendre qu'un téléchargement s'ouvre directement : macOS exige « Open Anyway », Windows « Run anyway »."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Fichiers, tâches, historique et mémoire restent sur votre ordinateur selon le [guide de confidentialité](https://coworkosapp.com/guides/ai-agent-privacy/).** Avec un modèle cloud, prompts et contexte vont au fournisseur choisi ; avec un modèle local, ils ne sont pas envoyés à un fournisseur de modèle.",
          "L’application vérifie chaque jour les mises à jour et envoie version, plateforme, architecture et surface. Le comptage d’usage optionnel CoWork Pulse reste désactivé sans votre accord. Les services et outils connectés reçoivent ce qu’une tâche leur envoie.",
          "Selon le README, environ une fois par jour votre fournisseur par défaut reçoit aussi vos notes de mémoire et des extraits de conversations récentes pour ranger les notes ; Dreaming se désactive dans Settings > Memory."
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
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / voir la revue",
            "Différence principale": "Agent de bureau avec vos clés ou un serveur local"
          },
          {
            Application: "[Eigent](/fr/power-local-llm/eigent-review)",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / voir la revue",
            "Différence principale": "Application de bureau pour plusieurs agents coopérants"
          },
          {
            Application: "[Goose](/fr/power-local-llm/goose-review)",
            Plateformes: "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Agent de bureau et de ligne de commande pour développeurs"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "CoWork OS fonctionne-t-il hors ligne ?",
            a: "Selon le projet, les tâches tournent hors ligne avec Ollama une fois l’application et les modèles installés. La recherche web et les services connectés exigent Internet."
          },
          {
            q: "Est-ce payant ?",
            a: "L’application est gratuite. Les fournisseurs cloud facturent leur usage ou exigent un abonnement adapté."
          },
          {
            q: "Puis-je reprendre un autre agent ?",
            a: "Un import depuis Hermes Agent et OpenClaw est documenté ; il montre ce qu’il copierait avant d’écrire."
          },
          {
            q: "Existe-t-il une application Linux de bureau ?",
            a: "Oui, depuis la version 0.5.70 : un `.deb` pour Ubuntu et Debian et un `.rpm` pour Fedora, en 64 bits. Les sessions en direct et la dictée sont réservées à macOS, et le pilotage de l'ordinateur est limité sous Wayland."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "CoWork OS offre beaucoup dans une application gratuite : un agent aux étapes visibles, des profils d'approbation et des modèles locaux. Il convient si vous voulez garder les modèles en local et acceptez une application sans signature Apple ni Microsoft ; un poste géré peut refuser l'installeur. Windows et Linux n'ont pas de bac à sable intégré pour les commandes shell."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de CoWork OS](https://coworkosapp.com/), lu le 25 décembre 2026.",
          "[README](https://github.com/CoWork-OS/CoWork-OS#readme) et [version 0.5.70](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.70), lus le 1 janvier 2027.",
          "Guides d'installation [macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md), [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) et [Linux](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/linux-installation.md), lus le 1 janvier 2027.",
          "[Politique de confidentialité](https://coworkosapp.com/privacy-policy/), datée du 6 septembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis OpenWork](/fr/power-local-llm/openwork-review) — agent de bureau.",
          "[Avis Eigent](/fr/power-local-llm/eigent-review) — application multi-agents.",
          "[Avis Goose](/fr/power-local-llm/goose-review) — agent open source.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — tous les outils d’IA locale."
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
    title: "Reseña de CoWork OS: agente de IA que pregunta antes",
    seoTitle: "Reseña de CoWork OS: agente de IA que pregunta antes",
    intro: "CoWork OS es un agente de IA de escritorio gratuito con licencia MIT para macOS, Windows y Linux que trabaja con archivos, documentos, un navegador y tareas programadas, con un modelo local o un proveedor en la nube. La última versión es la 0.5.70, del 31 de diciembre de 2026, que añadió la app de escritorio para Linux; la rama principal tuvo commits el 1 de enero de 2027.",
    metaDescription: "CoWork OS es un agente de escritorio gratuito (MIT) para macOS, Windows y Linux. Pregunta antes de ejecutar comandos o usar la red; admite modelos locales.",
    twitterDescription: "CoWork OS es un agente de IA de escritorio gratuito que pregunta antes de ejecutar comandos o usar la red, con modelos locales o en la nube.",
    audience: "Para usuarios de Mac y Windows que quieren un agente de escritorio con permisos y saber cómo se distribuye y qué sale del equipo.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "CoWork OS review",
    targetKeywords: [
      "cowork os review",
      "cowork os",
      "cowork os descargar",
      "cowork os ollama",
      "alternativa a claude cowork open source",
      "cowork os seguro",
      "agente de ia local"
    ],
    current_models_mentioned: [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC"
    ],
    leadAnswerBlock: "**El punto fuerte de CoWork OS: por defecto, su agente pregunta antes de cada comando de terminal, antes de usar la red y antes de salir de tu carpeta, y ves cada paso.** Es gratuito con licencia MIT y funciona con modelos locales mediante Ollama, MLX, LM Studio o llama.cpp, o con proveedores en la nube.",
    quickAnswerTop: {
      es: {
        question: "¿CoWork OS pregunta antes de ejecutar comandos?",
        answer: "Sí, por defecto: con el perfil “Ask for approval”, su agente lee y edita archivos de tu carpeta y pregunta antes de cada comando de terminal, antes de usar la red y antes de salir de la carpeta. Los agentes externos, salvo Claude Code, necesitan acceso total.",
        bullets: [
          "Gratuito con MIT; los proveedores de modelos pueden cobrar el uso.",
          "macOS 13 o posterior en Apple Silicon, Windows de 64 bits y Linux (.deb, .rpm).",
          "La app no está firmada con un certificado de Apple ni de Microsoft.",
          "Versión 0.5.70, del 31 de diciembre de 2026."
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
        label: "Antes de instalar CoWork OS",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es CoWork OS?",
        anchor: "what-is-cowork-os"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Primeros pasos con CoWork OS",
        anchor: "getting-started"
      },
      {
        label: "Requisitos y límites",
        anchor: "requirements"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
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
            text: "CoWork OS es una app de escritorio donde un modelo de IA planifica una tarea, usa tus archivos y herramientas y pregunta antes de actuar hacia fuera."
          },
          {
            type: "plain-terms",
            text: "Describes un resultado, como una hoja de cálculo a partir de una carpeta de facturas, y ves cómo el agente la construye paso a paso."
          }
        ],
        items: [
          "Mantenimiento: versión 0.5.70 del 31 de diciembre de 2026 y commits el 1 de enero de 2027.",
          "Modelos: servidores locales o tus cuentas en la nube; la configuración inicial ofrece ambos.",
          "Control: según el README, el perfil por defecto «Ask for approval» se detiene antes de enviar, usar la red o credenciales, o tocar archivos fuera del espacio de trabajo.",
          "Privacidad: los informes de uso están desactivados por defecto; hay una comprobación diaria de actualizaciones."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado CoWork OS. La reseña se basa en el repositorio, las guías de instalación y la política de privacidad, leídos el 1 de enero de 2027; la web, el 25 de diciembre de 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar CoWork OS",
        content: "**Decide cómo instalarlo antes de descargar nada.**",
        items: [
          "Firma: la [guía de macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) dice que las compilaciones tienen firma ad hoc y no están notarizadas, y la [guía de Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) que los instaladores no están firmados; una descarga desde el navegador muestra un aviso del sistema.",
          "Los instaladores de terminal (`curl -fsSL https://coworkosapp.com/install.sh | bash` en Mac, `irm https://coworkosapp.com/install.ps1 | iex` en PowerShell) comprueban la suma publicada y evitan ese aviso. Ejecutan un script descargado de la web, así que léelo antes si te importa.",
          "Plataformas: hay paquetes de escritorio para Linux desde la 0.5.70 (Ubuntu 22.04, Debian 12 o posterior, Fedora). Los Mac Intel usan el paquete npm con Node.js 24.",
          "Lo local es una elección: la configuración también ofrece rutas en la nube. Elige un [proveedor local](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md) si los prompts no deben salir del equipo.",
          "Alternativas: [OpenWork](/es/power-local-llm/openwork-review), [Eigent](/es/power-local-llm/eigent-review) o [Goose](/es/power-local-llm/goose-review)."
        ]
      },
      overview: {
        id: "what-is-cowork-os",
        title: "¿Qué es CoWork OS?",
        content: [
          "**CoWork OS convierte una petición en un archivo o una acción terminados en tu equipo.** Eliges modelo y carpeta de trabajo, y la cronología muestra cada lectura, comando y cambio.",
          "El proyecto menciona documentos, hojas de cálculo, navegador visible, bandeja de correo, bots programados y canales como Telegram y Slack. «Cowork» es un nombre de producto de Anthropic; el proyecto declara que es independiente y no está afiliado."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**CoWork OS se descarga gratis desde la web o las releases de GitHub.**"
        ],
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "macOS",
            Detalles: "Instalador de terminal o .dmg, Apple Silicon, macOS 13 o posterior"
          },
          {
            Elemento: "Windows",
            Detalles: "Instalador PowerShell o .exe, Windows de 64 bits"
          },
          {
            Elemento: "Linux",
            Detalles: "`.deb` o `.rpm`, 64 bits; también npm o servidor"
          },
          {
            Elemento: "Web",
            Detalles: "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            Elemento: "Código fuente",
            Detalles: "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            Elemento: "Privacidad",
            Detalles: "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        note: "Versión 0.5.70 del 31 de diciembre de 2026. La vía npm requiere Node.js 24."
      },
      setup: {
        id: "getting-started",
        title: "Primeros pasos con CoWork OS",
        content: "**Instálalo, conecta un modelo y elige una carpeta.**",
        numberedItems: [
          "Instálalo con el comando de terminal de tu sistema o descárgalo de [GitHub Releases](https://github.com/CoWork-OS/CoWork-OS/releases/latest).",
          "Abre CoWork OS y conecta una IA: un modelo local, Ollama o LM Studio en marcha, un inicio de sesión o una clave API.",
          "Si los prompts deben quedarse en tu equipo, elige un proveedor local y revisa los ajustes de memoria.",
          "Elige una carpeta para la tarea y deja seleccionado “Ask for approval”.",
          "Describe la tarea y responde a las tarjetas de aprobación."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos y límites",
        content: [
          "**El hardware necesario depende del modelo local que elijas.**"
        ],
        items: [
          "El proyecto no indica una RAM mínima para modelos locales.",
          "CoWork pide a Ollama por defecto un contexto de 32.768 tokens, que consume más memoria que un contexto de chat corto.",
          "La guía de Ollama del proyecto dice que a los modelos pequeños les cuestan más las tareas con muchas herramientas.",
          "Descargar la app y los modelos requiere conexión; la búsqueda web y los servicios en la nube también durante el uso."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Estas funciones provienen de las páginas del proyecto.**"
        ],
        items: [
          "**Archivos y documentos:** hojas, presentaciones, páginas web y PDF se abren junto al chat para editarlos.",
          "**Permisos:** los perfiles de acceso deciden qué acciones esperan tu aprobación.",
          "**Memoria:** notas markdown en una carpeta local que puedes leer, editar o borrar.",
          "**Bots programados** que informan por Telegram, Slack, Discord y otros canales.",
          "**Importación** desde Hermes Agent, OpenClaw, Claude Code y Cursor."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Ejemplos del [README](https://github.com/CoWork-OS/CoWork-OS#readme).**",
        items: [
          "“Haz una hoja de cálculo con las facturas de esta carpeta y un total por proveedor.”",
          "Que ordene tu correo de Gmail, Outlook o IMAP y redacte respuestas que apruebas.",
          "Menciona `@Browser` para que trabaje en un navegador junto al chat; haz clic para tomar el control.",
          "Programa una automatización o envíale tareas desde Telegram o Slack."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: "**Detalles de la documentación que se pasan por alto.**",
        items: [
          "Suponer que todo comando va en sandbox: Windows y Linux no traen uno, y el acceso total lo desactiva en macOS.",
          "Tratar a los agentes conectados como al propio: todos corren fuera del sandbox y todos salvo Claude Code necesitan acceso total.",
          "Elegir un proveedor en la nube y esperar que los datos se queden en local: el proveedor recibe lo que pida la tarea.",
          "Alquilar una GPU y cerrar la app: cerrar CoWork no detiene los cargos.",
          "Esperar que una descarga del navegador se abra sin más: macOS pide “Open Anyway” y Windows “Run anyway”."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Archivos, tareas, historial y memoria se guardan en tu equipo, según la [guía de privacidad](https://coworkosapp.com/guides/ai-agent-privacy/).** Con un modelo en la nube, los prompts y el contexto van al proveedor elegido; con un modelo local no se envían a ningún proveedor de modelos.",
          "La app busca actualizaciones a diario y envía versión, plataforma, arquitectura y superficie. El recuento opcional de uso CoWork Pulse está desactivado hasta que aceptes. Los servicios y herramientas conectados reciben lo que una tarea les envía.",
          "Según el README, una vez al día aproximadamente tu proveedor predeterminado recibe además tus notas de memoria y partes de conversaciones recientes para ordenar las notas; puedes desactivar Dreaming en Settings > Memory."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[OpenWork](/es/power-local-llm/openwork-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / ver reseña",
            "Diferencia principal": "Agente de escritorio con tus claves o un servidor local"
          },
          {
            "Aplicación": "[Eigent](/es/power-local-llm/eigent-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / ver reseña",
            "Diferencia principal": "App de escritorio para varios agentes que cooperan"
          },
          {
            "Aplicación": "[Goose](/es/power-local-llm/goose-review)",
            Plataformas: "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Agente de escritorio y línea de comandos para desarrolladores"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona CoWork OS sin conexión?",
            a: "Según el proyecto, las tareas funcionan sin conexión con Ollama una vez instalados la app y los modelos. La búsqueda web y los servicios conectados necesitan Internet."
          },
          {
            q: "¿Cuesta algo?",
            a: "La app es gratuita. Los proveedores en la nube facturan su uso o exigen un plan válido."
          },
          {
            q: "¿Puedo traer la configuración de otro agente?",
            a: "Está documentada una importación desde Hermes Agent y OpenClaw que muestra lo que copiaría antes de escribir."
          },
          {
            q: "¿Hay app de escritorio para Linux?",
            a: "Sí, desde la versión 0.5.70: un `.deb` para Ubuntu y Debian y un `.rpm` para Fedora, ambos de 64 bits. Las sesiones en vivo y el dictado son solo para macOS, y el control del equipo es limitado en sesiones Wayland."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "CoWork OS ofrece mucho en una app gratuita: un agente con pasos visibles, perfiles de aprobación y soporte de modelos locales. Encaja si quieres mantener los modelos en local y aceptas una app sin firma de Apple ni de Microsoft; un equipo administrado puede rechazar el instalador. En Windows y Linux no hay sandbox integrado para comandos de shell."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de CoWork OS](https://coworkosapp.com/), leída el 25 de diciembre de 2026.",
          "[README](https://github.com/CoWork-OS/CoWork-OS#readme) y [versión 0.5.70](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.70), leídos el 1 de enero de 2027.",
          "Guías de instalación para [macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md), [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) y [Linux](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/linux-installation.md), leídas el 1 de enero de 2027.",
          "[Política de privacidad](https://coworkosapp.com/privacy-policy/), fechada el 6 de septiembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de OpenWork](/es/power-local-llm/openwork-review) — agente de escritorio.",
          "[Reseña de Eigent](/es/power-local-llm/eigent-review) — app multiagente.",
          "[Reseña de Goose](/es/power-local-llm/goose-review) — agente de código abierto.",
          "[Directorio de software de LLM locales](/es/directory) — todas las herramientas de IA local."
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
    title: "Análise do CoWork OS: agente de IA que pede aprovação",
    seoTitle: "Análise do CoWork OS: agente de IA que pede aprovação",
    intro: "O CoWork OS é um agente de IA de desktop grátis, sob licença MIT, para macOS, Windows e Linux, que trabalha com arquivos, documentos, um navegador e tarefas agendadas, com modelo local ou provedor na nuvem. A versão mais recente é a 0.5.70, de 31 de dezembro de 2026, que trouxe o app de desktop para Linux; o ramo principal recebeu commits em 1º de janeiro de 2027.",
    metaDescription: "O CoWork OS é um agente de desktop grátis (MIT) para macOS, Windows e Linux. Pergunta antes de rodar comandos ou usar a rede e aceita modelos locais.",
    twitterDescription: "O CoWork OS é um agente de IA de desktop grátis que pergunta antes de rodar comandos ou usar a rede, com modelos locais ou na nuvem.",
    audience: "Para usuários de Mac e Windows que querem um agente de desktop com aprovações e saber como ele é distribuído e o que sai do computador.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "CoWork OS review",
    targetKeywords: [
      "cowork os review",
      "cowork os",
      "cowork os baixar",
      "cowork os ollama",
      "alternativa ao claude cowork open source",
      "cowork os é seguro",
      "agente de ia local"
    ],
    current_models_mentioned: [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC"
    ],
    leadAnswerBlock: "**O ponto forte do CoWork OS: por padrão, o agente pergunta antes de cada comando de terminal, antes de usar a rede e antes de sair da sua pasta, e você vê cada passo.** É grátis sob licença MIT e roda modelos locais via Ollama, MLX, LM Studio ou llama.cpp, ou provedores na nuvem.",
    quickAnswerTop: {
      pt: {
        question: "O CoWork OS pergunta antes de rodar comandos?",
        answer: "Sim, por padrão: no perfil “Ask for approval”, o agente lê e edita arquivos da sua pasta e pergunta antes de cada comando de terminal, antes de usar a rede e antes de sair da pasta. Agentes externos, exceto o Claude Code, precisam de acesso total.",
        bullets: [
          "Grátis sob MIT; provedores de modelos podem cobrar pelo uso.",
          "macOS 13 ou mais novo em Apple Silicon, Windows 64 bits e Linux (.deb, .rpm).",
          "O app não é assinado com certificado da Apple ou da Microsoft.",
          "Versão 0.5.70, de 31 de dezembro de 2026."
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
        label: "Antes de instalar o CoWork OS",
        anchor: "before-you-install"
      },
      {
        label: "O que é o CoWork OS?",
        anchor: "what-is-cowork-os"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Primeiros passos com o CoWork OS",
        anchor: "getting-started"
      },
      {
        label: "Requisitos e limites",
        anchor: "requirements"
      },
      {
        label: "Recursos",
        anchor: "key-features"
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
        label: "Fluxo de dados e privacidade",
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
            text: "O CoWork OS é um app de desktop em que um modelo de IA planeja a tarefa, usa seus arquivos e ferramentas e pergunta antes de agir para fora."
          },
          {
            type: "plain-terms",
            text: "Você descreve um resultado, como uma planilha a partir de uma pasta de faturas, e acompanha o agente montando tudo passo a passo."
          }
        ],
        items: [
          "Manutenção: versão 0.5.70 de 31 de dezembro de 2026 e commits em 1º de janeiro de 2027.",
          "Modelos: servidores locais ou suas contas na nuvem; a configuração inicial oferece os dois.",
          "Controle: segundo o README, o perfil padrão “Ask for approval” para antes de envios, acesso à rede, credenciais ou arquivos fora do espaço de trabalho.",
          "Privacidade: relatórios de uso vêm desligados; há uma verificação diária de atualizações."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o CoWork OS. Esta análise se baseia no repositório, nos guias de instalação e na política de privacidade, lidos em 1º de janeiro de 2027; o site, em 25 de dezembro de 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o CoWork OS",
        content: "**Decida como instalar antes de baixar.**",
        items: [
          "Assinatura: o [guia do macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) diz que os builds têm assinatura ad hoc e não são notarizados, e o [guia do Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) que os instaladores não são assinados; um download pelo navegador mostra um aviso do sistema.",
          "Os instaladores de terminal (`curl -fsSL https://coworkosapp.com/install.sh | bash` no Mac, `irm https://coworkosapp.com/install.ps1 | iex` no PowerShell) conferem o checksum publicado e evitam esse aviso. Eles executam um script baixado da web; leia antes, se isso for importante para você.",
          "Plataformas: há pacotes de desktop para Linux a partir da 0.5.70 (Ubuntu 22.04, Debian 12 ou mais novo, Fedora). Macs Intel usam o pacote npm com Node.js 24.",
          "Local é uma escolha: a configuração também oferece rotas na nuvem. Escolha um [provedor local](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md) se os prompts não puderem sair do computador.",
          "Alternativas: [OpenWork](/pt/power-local-llm/openwork-review), [Eigent](/pt/power-local-llm/eigent-review) ou [Goose](/pt/power-local-llm/goose-review)."
        ]
      },
      overview: {
        id: "what-is-cowork-os",
        title: "O que é o CoWork OS?",
        content: [
          "**O CoWork OS transforma um pedido em um arquivo ou ação concluídos no seu computador.** Você escolhe modelo e pasta de trabalho, e a linha do tempo mostra cada leitura, comando e alteração.",
          "O projeto cita documentos, planilhas, navegador visível, caixa de e-mail, bots agendados e canais como Telegram e Slack. “Cowork” é um nome de produto da Anthropic; o projeto declara ser independente e sem vínculo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O CoWork OS é baixado de graça no site ou nas releases do GitHub.**"
        ],
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "macOS",
            Detalhes: "Instalador de terminal ou .dmg, Apple Silicon, macOS 13+"
          },
          {
            Item: "Windows",
            Detalhes: "Instalador PowerShell ou .exe, Windows 64 bits"
          },
          {
            Item: "Linux",
            Detalhes: "`.deb` ou `.rpm`, 64 bits; também npm ou servidor"
          },
          {
            Item: "Site",
            Detalhes: "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            Item: "Código-fonte",
            Detalhes: "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            Item: "Privacidade",
            Detalhes: "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        note: "Versão 0.5.70 de 31 de dezembro de 2026. O caminho npm exige Node.js 24."
      },
      setup: {
        id: "getting-started",
        title: "Primeiros passos com o CoWork OS",
        content: "**Instale, conecte um modelo e escolha uma pasta.**",
        numberedItems: [
          "Instale com o comando de terminal do seu sistema ou baixe em [GitHub Releases](https://github.com/CoWork-OS/CoWork-OS/releases/latest).",
          "Abra o CoWork OS e conecte uma IA: modelo local, Ollama ou LM Studio em execução, login ou chave de API.",
          "Para os prompts ficarem na máquina, escolha um provedor local e revise os ajustes de memória.",
          "Escolha uma pasta para a tarefa e mantenha “Ask for approval”.",
          "Descreva a tarefa e responda aos cartões de aprovação."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos e limites",
        content: [
          "**O hardware necessário depende do modelo local escolhido.**"
        ],
        items: [
          "O projeto não informa RAM mínima para modelos locais.",
          "O CoWork pede ao Ollama, por padrão, um contexto de 32.768 tokens, o que usa mais memória que um contexto curto de chat.",
          "O guia de Ollama do projeto diz que modelos pequenos sofrem mais em tarefas com muitas ferramentas.",
          "Baixar o app e os modelos exige conexão; busca na web e serviços de nuvem também durante o uso."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Estas funções vêm das páginas do próprio projeto.**"
        ],
        items: [
          "**Arquivos e documentos:** planilhas, apresentações, páginas web e PDFs abrem ao lado do chat para edição.",
          "**Aprovações:** perfis de acesso definem quais ações esperam por você.",
          "**Memória:** notas em markdown numa pasta local que você pode ler, editar ou apagar.",
          "**Bots agendados** que avisam por Telegram, Slack, Discord e outros canais.",
          "**Importação** de Hermes Agent, OpenClaw, Claude Code e Cursor."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Exemplos do [README](https://github.com/CoWork-OS/CoWork-OS#readme).**",
        items: [
          "“Faça uma planilha das notas fiscais desta pasta, com total por fornecedor.”",
          "Organizar e-mails do Gmail, Outlook ou IMAP e redigir respostas que você aprova.",
          "Mencione `@Browser` para ele trabalhar em um navegador ao lado do chat; clique para assumir.",
          "Agendar uma automação ou mandar tarefas pelo Telegram ou Slack."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Pontos da documentação que passam despercebidos.**",
        items: [
          "Achar que todo comando roda em sandbox: Windows e Linux não têm uma embutida, e o acesso total a desliga no macOS.",
          "Tratar agentes conectados como o próprio: todos rodam fora da sandbox e todos, exceto o Claude Code, precisam de acesso total.",
          "Escolher um provedor na nuvem esperando que os dados fiquem locais: ele recebe o que a tarefa exigir.",
          "Alugar uma GPU e fechar o app: fechar o CoWork não para a cobrança.",
          "Esperar que um download do navegador abra direto: o macOS pede “Open Anyway” e o Windows “Run anyway”."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Arquivos, tarefas, histórico e memória ficam no seu computador, segundo o [guia de privacidade](https://coworkosapp.com/guides/ai-agent-privacy/).** Com modelo na nuvem, prompts e contexto vão ao provedor escolhido; com modelo local, não são enviados a provedor de modelos.",
          "O app verifica atualizações diariamente e envia versão, plataforma, arquitetura e superfície. A contagem de uso opcional CoWork Pulse fica desligada até você aceitar. Serviços e ferramentas conectados recebem o que a tarefa envia a eles.",
          "Segundo o README, cerca de uma vez por dia o seu provedor padrão recebe também suas notas de memória e partes de conversas recentes para organizar as notas; dá para desligar o Dreaming em Settings > Memory."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[OpenWork](/pt/power-local-llm/openwork-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis / ver análise",
            "Principal diferença": "Agente de desktop com suas chaves ou servidor local"
          },
          {
            Aplicativo: "[Eigent](/pt/power-local-llm/eigent-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis / ver análise",
            "Principal diferença": "App de desktop para vários agentes cooperando"
          },
          {
            Aplicativo: "[Goose](/pt/power-local-llm/goose-review)",
            Plataformas: "macOS, Windows, Linux",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Agente de desktop e linha de comando para desenvolvedores"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O CoWork OS funciona offline?",
            a: "Segundo o projeto, as tarefas rodam offline com Ollama depois de instalados o app e os modelos. Busca na web e serviços conectados precisam de internet."
          },
          {
            q: "Custa alguma coisa?",
            a: "O app é grátis. Provedores de nuvem cobram pelo uso ou exigem um plano compatível."
          },
          {
            q: "Posso trazer a configuração de outro agente?",
            a: "Há importação documentada do Hermes Agent e do OpenClaw, que mostra o que copiaria antes de gravar."
          },
          {
            q: "Existe app de desktop para Linux?",
            a: "Sim, a partir da versão 0.5.70: um `.deb` para Ubuntu e Debian e um `.rpm` para Fedora, ambos de 64 bits. Sessões ao vivo e ditado são só para macOS, e o controle do computador é limitado em sessões Wayland."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O CoWork OS entrega muito em um app grátis: um agente com passos visíveis, perfis de aprovação e modelos locais. Serve para quem quer manter os modelos locais e aceita um app sem assinatura da Apple ou da Microsoft; computadores gerenciados podem recusar o instalador. No Windows e no Linux não há sandbox embutida para comandos de shell."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do CoWork OS](https://coworkosapp.com/), lido em 25 de dezembro de 2026.",
          "[README](https://github.com/CoWork-OS/CoWork-OS#readme) e [versão 0.5.70](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.70), lidos em 1º de janeiro de 2027.",
          "Guias de instalação para [macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md), [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) e [Linux](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/linux-installation.md), lidos em 1º de janeiro de 2027.",
          "[Política de privacidade](https://coworkosapp.com/privacy-policy/), de 6 de setembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do OpenWork](/pt/power-local-llm/openwork-review) — agente de desktop.",
          "[Análise do Eigent](/pt/power-local-llm/eigent-review) — app multiagente.",
          "[Análise do Goose](/pt/power-local-llm/goose-review) — agente de código aberto.",
          "[Diretório de software de LLM local](/pt/directory) — todas as ferramentas de IA local."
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
    title: "CoWork OSレビュー：実行前に確認するAIエージェント",
    seoTitle: "CoWork OSレビュー：実行前に確認するAIエージェント",
    intro: "CoWork OSはmacOS、Windows、Linux向けの、MITライセンスの無料デスクトップAIエージェントです。ローカルモデルかクラウド事業者を使い、ファイル、文書、ブラウザー、定期タスクを扱います。最新版は2026年12月31日の0.5.70でLinuxデスクトップ版が加わり、メインブランチには2027年1月1日のコミットがあります。",
    metaDescription: "CoWork OSはmacOS、Windows、Linux向けの無料デスクトップエージェント（MIT）です。コマンド実行やネット接続の前に確認し、ローカルモデルにも対応します。",
    twitterDescription: "CoWork OSは、コマンド実行やネット接続の前に確認する無料のデスクトップAIエージェント。ローカルとクラウドのモデルに対応。",
    audience: "承認機能のあるデスクトップAIエージェントを探し、配布方法と端末外に出るデータを知りたいMac・Windowsユーザー向けです。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "CoWork OS レビュー",
    targetKeywords: [
      "cowork os レビュー",
      "cowork os",
      "cowork os ダウンロード",
      "cowork os ollama",
      "claude cowork 代替 オープンソース",
      "cowork os 安全性",
      "ローカルAI エージェント"
    ],
    current_models_mentioned: [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC"
    ],
    leadAnswerBlock: "**CoWork OSの強みは、標準設定で内蔵エージェントがターミナルコマンドの実行前、ネットワーク利用前、指定フォルダの外に出る前に確認し、各手順が見えることです。** MITライセンスで無料で、Ollama、MLX、LM Studio、llama.cppのローカルモデルやクラウド事業者で使えます。",
    quickAnswerTop: {
      ja: {
        question: "CoWork OSはコマンド実行前に確認しますか。",
        answer: "はい、標準設定では確認します。「Ask for approval」プロファイルでは、内蔵エージェントがフォルダ内のファイルを読み書きし、ターミナルコマンド、ネットワーク利用、フォルダ外への操作の前に毎回確認します。Claude Code以外の外部エージェントにはフルアクセスが必要です。",
        bullets: [
          "MITで無料。モデル事業者の利用料はかかる場合があります。",
          "Apple SiliconのmacOS 13以降、64ビット版WindowsとLinux（.deb、.rpm）。",
          "AppleやMicrosoftの証明書による署名はありません。",
          "バージョン0.5.70（2026年12月31日）。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡潔な回答",
        anchor: "quick-answer"
      },
      {
        label: "CoWork OSをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "CoWork OSとは",
        anchor: "what-is-cowork-os"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "CoWork OSの始め方",
        anchor: "getting-started"
      },
      {
        label: "動作要件と制限",
        anchor: "requirements"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "競合と代替アプリ",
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
            text: "CoWork OSは、AIモデルが作業を計画し、ファイルやツールを使い、外部に出る操作の前に確認するデスクトップアプリです。"
          },
          {
            type: "plain-terms",
            text: "請求書フォルダーから表を作るなど成果物を伝えると、エージェントが手順ごとに作る様子を確認できます。"
          }
        ],
        items: [
          "メンテナンス：2026年12月31日に0.5.70を公開、2027年1月1日にコミットがあります。",
          "モデル：ローカルサーバーまたは自分のクラウドアカウント。初期設定で両方を選べます。",
          "制御：READMEによると、既定の「Ask for approval」は送信、ネットワーク接続、認証情報、作業領域外のファイルの前で停止します。",
          "プライバシー：利用状況の送信は初期状態でオフ。更新確認は毎日行われます。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはCoWork OSを実機で試していません。本レビューはリポジトリ、インストール手順、プライバシーポリシー（2027年1月1日確認）に基づきます。公式サイトは2026年12月25日に確認しました。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "CoWork OSをインストールする前に",
        content: "**ダウンロードの前に、どの方法で入れるかを決めてください。**",
        items: [
          "署名：[macOSの手順書](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md)はビルドがアドホック署名で公証されていないとし、[Windowsの手順書](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md)はインストーラーが未署名としています。ブラウザーでダウンロードするとシステムの警告が出ます。",
          "ターミナル版インストーラー（Macは`curl -fsSL https://coworkosapp.com/install.sh | bash`、PowerShellは`irm https://coworkosapp.com/install.ps1 | iex`）は公開チェックサムを確認し、この警告を避けます。Webから取得したスクリプトを実行するため、気になる場合は先に中身を読んでください。",
          "対応環境：Linuxのデスクトップ版は0.5.70以降（Ubuntu 22.04、Debian 12以降、Fedora）。Intel MacはNode.js 24とnpmパッケージを使います。",
          "ローカル利用は選択式です。初期設定にはクラウドの経路もあります。入力を端末内に留めたい場合は[ローカルのプロバイダー](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md)を選びます。",
          "代替：[OpenWork](/ja/power-local-llm/openwork-review)、[Eigent](/ja/power-local-llm/eigent-review)、[Goose](/ja/power-local-llm/goose-review)。"
        ]
      },
      overview: {
        id: "what-is-cowork-os",
        title: "CoWork OSとは",
        content: [
          "**CoWork OSは依頼を、端末上の完成したファイルや操作に変えます。** モデルと作業フォルダーを選ぶと、読み取り、コマンド、編集がタイムラインに表示されます。",
          "プロジェクトは文書、表計算、画面に見えるブラウザー、メール受信箱、定期実行ボット、TelegramやSlackなどの連絡手段を挙げています。「Cowork」はAnthropicの製品名で、本プロジェクトは独立しており無関係だと述べています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**CoWork OSは公式サイトまたはGitHubのリリースから無料で入手できます。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "macOS",
            "内容": "ターミナル版または.dmg、Apple Silicon、macOS 13以降"
          },
          {
            "項目": "Windows",
            "内容": "PowerShell版または.exe、64ビットWindows"
          },
          {
            "項目": "Linux",
            "内容": "`.deb`か`.rpm`（64ビット）。npmやサーバー版も可"
          },
          {
            "項目": "公式サイト",
            "内容": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS)、MIT"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        note: "0.5.70（2026年12月31日）。npm経由にはNode.js 24が必要です。"
      },
      setup: {
        id: "getting-started",
        title: "CoWork OSの始め方",
        content: "**インストールし、モデルを接続してフォルダを選びます。**",
        numberedItems: [
          "お使いのOS向けのターミナルコマンドで導入するか、[GitHub Releases](https://github.com/CoWork-OS/CoWork-OS/releases/latest)から入手します。",
          "CoWork OSを開き、AIを接続します。ローカルモデル、起動中のOllamaやLM Studio、サインイン、APIキーのいずれかです。",
          "プロンプトを手元に留めるなら、ローカルの提供元を選び、メモリー設定を確認します。",
          "タスク用のフォルダを選び、「Ask for approval」のままにします。",
          "タスクを説明し、表示される承認カードに答えます。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作要件と制限",
        content: [
          "**必要なハードウェアは、選ぶローカルモデルで変わります。**"
        ],
        items: [
          "プロジェクトはローカルモデル用の最小RAMを示していません。",
          "CoWorkは既定でOllamaに32,768トークンのコンテキストを要求するため、短いチャットより多くのメモリを使います。",
          "公式のOllamaガイドは、小型モデルはツールを多く使う作業が苦手だとしています。",
          "アプリとモデルの取得には通信が必要で、Web検索やクラウドサービスは利用時にも必要です。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**以下はプロジェクト自身のページにある機能です。**"
        ],
        items: [
          "**ファイルと文書：**表、スライド、Webページ、PDFがチャット横で開き編集できます。",
          "**承認：**アクセスプロファイルで、確認を待つ操作が決まります。",
          "**記憶：**ローカルフォルダー内のMarkdownメモとして閲覧、編集、削除できます。",
          "**定期ボット：**TelegramやSlack、Discordなどに報告します。",
          "**取り込み：**Hermes Agent、OpenClaw、Claude Code、Cursorの設定を移せます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        content: "**[README](https://github.com/CoWork-OS/CoWork-OS#readme)の例です。**",
        items: [
          "「このフォルダの請求書を、取引先ごとの合計付きの表にして」と依頼する。",
          "Gmail、Outlook、IMAPのメールを整理し、承認する返信案を作らせる。",
          "`@Browser`と指定するとチャット横のブラウザーで作業します。クリックすれば操作を引き継げます。",
          "定期実行の自動化を設定するか、TelegramやSlackから依頼する。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        content: "**ドキュメントにある見落としやすい点です。**",
        items: [
          "すべてのコマンドがサンドボックス内で動くと思う。WindowsとLinuxには内蔵がなく、macOSでもフルアクセスで無効になります。",
          "接続した外部エージェントを内蔵と同じと考える。いずれもサンドボックス外で動き、Claude Code以外はフルアクセスが必要です。",
          "クラウド事業者を選んでデータが手元に残ると思う。タスクに必要な内容は事業者に送られます。",
          "GPUを借りてアプリを閉じる。CoWorkを閉じても課金は止まりません。",
          "ブラウザーで落としたファイルがすぐ開くと思う。macOSは「Open Anyway」、Windowsは「Run anyway」が必要です。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[プライバシーガイド](https://coworkosapp.com/guides/ai-agent-privacy/)によると、ファイル、タスク、履歴、記憶は端末に保存されます。** クラウドモデルでは入力と文脈が選んだ事業者に送られ、ローカルモデルではモデル事業者に送られません。",
          "アプリは毎日更新を確認し、バージョン、OS、アーキテクチャ、利用面を送ります。任意の利用集計CoWork Pulseは同意するまでオフです。接続したサービスやツールは、タスクが送る内容を受け取ります。",
          "READMEによると、1日1回ほど、メモを整理するために既定の事業者へメモリーのノートと最近の会話の一部も送られます。Settings > MemoryでDreamingをオフにできます。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替アプリ",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenWork](/ja/power-local-llm/openwork-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料 / レビュー参照",
            "主な違い": "自分のキーやローカルサーバーを使うデスクトップエージェント"
          },
          {
            "アプリ": "[Eigent](/ja/power-local-llm/eigent-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料 / レビュー参照",
            "主な違い": "複数エージェントを協調させるデスクトップアプリ"
          },
          {
            "アプリ": "[Goose](/ja/power-local-llm/goose-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "開発者向けのデスクトップ・CLIエージェント"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "オフラインで使えますか。",
            a: "プロジェクトによると、アプリとモデルを入れればOllamaでオフライン実行できます。Web検索や接続サービスには通信が必要です。"
          },
          {
            q: "費用はかかりますか。",
            a: "アプリは無料です。クラウド事業者は利用分を請求するか、対象プランを求める場合があります。"
          },
          {
            q: "他のエージェントから移行できますか。",
            a: "Hermes AgentとOpenClawからの取り込みが案内されており、書き込み前にコピー内容が表示されます。"
          },
          {
            q: "Linuxのデスクトップ版はありますか。",
            a: "はい。0.5.70から、Ubuntu／Debian向けの`.deb`とFedora向けの`.rpm`（いずれも64ビット）があります。ライブセッションと音声入力はmacOSのみで、コンピューター操作はWaylandセッションでは制限されます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "CoWork OSは無料アプリに多くの機能があります。手順が見えるエージェント、承認プロファイル、ローカルモデル対応です。モデルを手元に置きたく、AppleやMicrosoftの署名がないアプリを許容できる人に向きます。管理された端末はインストーラーを拒否する場合があります。WindowsとLinuxにはシェルコマンド用の内蔵サンドボックスがありません。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[CoWork OS公式サイト](https://coworkosapp.com/)（2026年12月25日確認）。",
          "[README](https://github.com/CoWork-OS/CoWork-OS#readme)と[リリース0.5.70](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.70)（2027年1月1日確認）。",
          "[macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md)、[Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md)、[Linux](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/linux-installation.md)のインストール手順（2027年1月1日確認）。",
          "[プライバシーポリシー](https://coworkosapp.com/privacy-policy/)（2026年9月6日付）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenWorkレビュー](/ja/power-local-llm/openwork-review) — デスクトップエージェント。",
          "[Eigentレビュー](/ja/power-local-llm/eigent-review) — マルチエージェントアプリ。",
          "[Gooseレビュー](/ja/power-local-llm/goose-review) — オープンソースのエージェント。",
          "[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの総覧。"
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
    title: "CoWork OS评测解读：先询问再执行的 AI 智能体",
    seoTitle: "CoWork OS评测解读：先询问再执行的 AI 智能体",
    intro: "CoWork OS 是采用 MIT 许可证的免费桌面 AI 智能体，支持 macOS、Windows 和 Linux，可用本地模型或云端服务商处理文件、文档、浏览器和定时任务。最新版本是 2026年12月31日发布的 0.5.70，新增了 Linux 桌面版；主分支在 2027年1月1日有提交。",
    metaDescription: "CoWork OS 是支持 macOS、Windows 和 Linux 的免费 MIT 桌面智能体。运行命令或联网前会先询问，也支持 Ollama 等本地模型。",
    twitterDescription: "CoWork OS 是免费的桌面 AI 智能体，运行命令或联网前先询问，支持本地和云端模型。",
    audience: "适合想找带审批功能的桌面 AI 智能体、并关心其发布方式和数据去向的 Mac 与 Windows 用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "CoWork OS 评测",
    targetKeywords: [
      "cowork os 评测",
      "cowork os",
      "cowork os 下载",
      "cowork os ollama",
      "claude cowork 开源替代",
      "cowork os 安全吗",
      "本地 AI 智能体"
    ],
    current_models_mentioned: [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC"
    ],
    leadAnswerBlock: "**CoWork OS 的强项：默认设置下，内置智能体在每次运行终端命令、联网和离开指定文件夹之前都会先询问，每一步都可见。** 它采用 MIT 许可证、免费使用，可通过 Ollama、MLX、LM Studio 或 llama.cpp 运行本地模型，也可用云端服务商。",
    quickAnswerTop: {
      zh: {
        question: "CoWork OS 运行命令前会询问吗？",
        answer: "会，默认如此：在“Ask for approval”配置下，内置智能体在你的文件夹内读写文件，在每次终端命令、联网和离开文件夹前都会询问。除 Claude Code 外，接入的外部智能体需要完全访问权限。",
        bullets: [
          "MIT 许可、免费；模型服务商可能按用量收费。",
          "支持 Apple 芯片的 macOS 13 及以上、64 位 Windows 和 Linux（.deb、.rpm）。",
          "应用未使用 Apple 或 Microsoft 证书签名。",
          "版本 0.5.70，2026年12月31日。"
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
        label: "安装 CoWork OS 之前",
        anchor: "before-you-install"
      },
      {
        label: "CoWork OS 是什么？",
        anchor: "what-is-cowork-os"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "CoWork OS 上手步骤",
        anchor: "getting-started"
      },
      {
        label: "运行要求与限制",
        anchor: "requirements"
      },
      {
        label: "功能",
        anchor: "key-features"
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
        label: "数据流向与隐私",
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
        label: "延伸阅读",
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
            text: "CoWork OS 是一款桌面应用，AI 模型在其中规划任务、使用你的文件和工具，并在对外操作前征求同意。"
          },
          {
            type: "plain-terms",
            text: "你描述想要的结果，例如根据一个发票文件夹生成表格，然后看着智能体一步步完成。"
          }
        ],
        items: [
          "维护情况：2026年12月31日发布 0.5.70，2027年1月1日仍有提交。",
          "模型：本地服务器或你自己的云端账户，首次设置两者都提供。",
          "控制：README 称默认的“Ask for approval”配置会在发送、联网、使用凭据或访问工作区外文件前暂停。",
          "隐私：使用数据上报默认关闭；每天会检查一次更新。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 CoWork OS 做过上手体验。本文基于代码仓库、安装指南和隐私政策，查阅于 2027年1月1日；官网查阅于 2026年12月25日。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 CoWork OS 之前",
        content: "**下载之前，先决定用哪种方式安装。**",
        items: [
          "签名：[macOS 指南](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md)称构建为临时签名且未公证，[Windows 指南](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md)称安装程序未做代码签名；用浏览器下载会出现系统警告。",
          "终端安装命令（Mac 用 `curl -fsSL https://coworkosapp.com/install.sh | bash`，PowerShell 用 `irm https://coworkosapp.com/install.ps1 | iex`）会核对公布的校验和，并避开该警告。它们会执行从网上获取的脚本，如在意请先阅读脚本。",
          "平台：Linux 桌面安装包自 0.5.70 起提供（Ubuntu 22.04、Debian 12 及以上、Fedora）。Intel Mac 使用 npm 包和 Node.js 24。",
          "本地运行需要自己选择：设置里也有云端选项。如果提示内容不能离开本机，请选[本地提供方](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md)。",
          "替代品：[OpenWork](/zh/power-local-llm/openwork-review)、[Eigent](/zh/power-local-llm/eigent-review) 或 [Goose](/zh/power-local-llm/goose-review)。"
        ]
      },
      overview: {
        id: "what-is-cowork-os",
        title: "CoWork OS 是什么？",
        content: [
          "**CoWork OS 把一个请求变成你电脑上完成好的文件或操作。** 选择模型和工作文件夹后，时间线会显示每次读取、命令和修改。",
          "项目列出了文档、表格、可见浏览器、邮件收件箱、定时机器人，以及 Telegram、Slack 等渠道。“Cowork”是 Anthropic 的产品名称，项目声明自己独立开发、与其无关联。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**CoWork OS 可从官网或 GitHub 发布页免费下载。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "macOS",
            "说明": "终端安装或 .dmg，Apple 芯片，macOS 13+"
          },
          {
            "项目": "Windows",
            "说明": "PowerShell 安装或 .exe，64 位 Windows"
          },
          {
            "项目": "Linux",
            "说明": "`.deb` 或 `.rpm`（64 位）；也可用 npm 或服务器版"
          },
          {
            "项目": "官网",
            "说明": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "项目": "源代码",
            "说明": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS)，MIT"
          },
          {
            "项目": "隐私政策",
            "说明": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        note: "版本 0.5.70，2026年12月31日。npm 方式需要 Node.js 24。"
      },
      setup: {
        id: "getting-started",
        title: "CoWork OS 上手步骤",
        content: "**安装、接入模型、选择文件夹。**",
        numberedItems: [
          "用适合系统的终端命令安装，或从 [GitHub Releases](https://github.com/CoWork-OS/CoWork-OS/releases/latest) 下载。",
          "打开 CoWork OS 并接入 AI：本地模型、已运行的 Ollama 或 LM Studio、账号登录或 API 密钥。",
          "若提示词必须留在本机，请选择本地服务并检查记忆设置。",
          "为任务选择文件夹，保留“Ask for approval”。",
          "描述任务，并回应弹出的审批卡片。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "运行要求与限制",
        content: [
          "**需要什么硬件取决于你选的本地模型。**"
        ],
        items: [
          "项目没有给出本地模型的最低内存要求。",
          "CoWork 默认向 Ollama 请求 32,768 token 的上下文，比短对话占用更多内存。",
          "项目的 Ollama 指南称小模型处理大量调用工具的任务较吃力。",
          "下载应用和模型需要联网；网页搜索和云端服务在使用时也需要。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下功能来自项目自己的页面。**"
        ],
        items: [
          "**文件与文档：**表格、演示文稿、网页和 PDF 在对话旁打开并可编辑。",
          "**审批：**访问配置决定哪些操作需要等你确认。",
          "**记忆：**以本地文件夹中的 Markdown 笔记保存，可读、可改、可删。",
          "**定时机器人：**可向 Telegram、Slack、Discord 等渠道汇报。",
          "**导入：**支持从 Hermes Agent、OpenClaw、Claude Code 和 Cursor 迁移。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**来自 [README](https://github.com/CoWork-OS/CoWork-OS#readme) 的例子。**",
        items: [
          "“把这个文件夹里的发票做成表格，按供应商汇总。”",
          "让它整理 Gmail、Outlook 或 IMAP 邮件并起草回复，由你批准。",
          "提及 `@Browser`，让智能体在聊天旁的浏览器中工作，点击页面即可接管。",
          "设置定时自动化，或从 Telegram、Slack 发任务。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: "**文档中容易忽略的几点。**",
        items: [
          "以为所有命令都在沙盒里：Windows 和 Linux 没有内置沙盒，macOS 开启完全访问后也会关闭。",
          "把接入的智能体当作内置智能体：它们都在沙盒之外运行，除 Claude Code 外都需要完全访问权限。",
          "选了云端服务商却以为数据留在本地：任务所需内容会发给服务商。",
          "租用 GPU 后直接关闭应用：关闭 CoWork 不会停止计费。",
          "以为浏览器下载后能直接打开：macOS 需点“Open Anyway”，Windows 需点“Run anyway”。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**根据[隐私指南](https://coworkosapp.com/guides/ai-agent-privacy/)，文件、任务、历史和记忆保存在你的电脑上。** 使用云端模型时，提示和上下文会发给所选服务商；使用本地模型时不会发给任何模型服务商。",
          "应用每天检查更新，会发送版本、平台、架构和使用入口。可选的用量统计 CoWork Pulse 未经同意保持关闭。已连接的服务和工具会收到任务发给它们的内容。",
          "据 README，默认服务商大约每天一次还会收到你的记忆笔记和部分近期对话，用于整理笔记；可在 Settings > Memory 中关闭 Dreaming。"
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
            "应用": "[OpenWork](/zh/power-local-llm/openwork-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可": "免费 / 见评测",
            "主要区别": "使用自有密钥或本地服务器的桌面智能体"
          },
          {
            "应用": "[Eigent](/zh/power-local-llm/eigent-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可": "免费 / 见评测",
            "主要区别": "多智能体协作的桌面应用"
          },
          {
            "应用": "[Goose](/zh/power-local-llm/goose-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可": "免费 / Apache 2.0",
            "主要区别": "面向开发者的桌面与命令行智能体"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "CoWork OS 能离线使用吗？",
            a: "项目称装好应用和模型后，用 Ollama 可离线执行任务。网页搜索和已连接服务仍需联网。"
          },
          {
            q: "需要付费吗？",
            a: "应用免费。云端服务商按其用量收费，或要求符合条件的订阅。"
          },
          {
            q: "能迁移其他智能体的配置吗？",
            a: "文档介绍了从 Hermes Agent 和 OpenClaw 导入，写入前会先显示将复制的内容。"
          },
          {
            q: "有 Linux 桌面版吗？",
            a: "有，自 0.5.70 起：Ubuntu 和 Debian 用 `.deb`，Fedora 用 `.rpm`，均为 64 位。实时会话和听写仅限 macOS，Wayland 会话中的电脑操控功能受限。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "CoWork OS 在一个免费应用里提供了很多功能：步骤可见的智能体、审批配置和本地模型支持。适合希望模型留在本地、并能接受没有 Apple 或 Microsoft 签名的用户；受管理的电脑可能拒绝安装。Windows 和 Linux 上没有内置的命令沙盒。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[CoWork OS 官网](https://coworkosapp.com/)，查阅于 2026年12月25日。",
          "[README](https://github.com/CoWork-OS/CoWork-OS#readme) 和[版本 0.5.70](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.70)，查阅于 2027年1月1日。",
          "[macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md)、[Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) 和 [Linux](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/linux-installation.md) 安装指南，查阅于 2027年1月1日。",
          "[隐私政策](https://coworkosapp.com/privacy-policy/)，日期为 2026年9月6日。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[OpenWork 评测](/zh/power-local-llm/openwork-review) — 桌面智能体。",
          "[Eigent 评测](/zh/power-local-llm/eigent-review) — 多智能体桌面应用。",
          "[Goose 评测](/zh/power-local-llm/goose-review) — 开源智能体。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具总览。"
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
    title: "مراجعة CoWork OS: وكيل ذكي يستأذن قبل التنفيذ",
    seoTitle: "مراجعة CoWork OS: وكيل ذكي يستأذن قبل التنفيذ",
    intro: "CoWork OS وكيل ذكاء اصطناعي مكتبي مجاني برخصة MIT لأنظمة macOS وWindows وLinux، يعمل مع الملفات والمستندات ومتصفح ومهام مجدولة بنموذج محلي أو مزود سحابي. أحدث إصدار 0.5.70 بتاريخ 31 ديسمبر 2026 وقد أضاف تطبيق Linux المكتبي، وشهد الفرع الرئيسي تعديلات في 1 يناير 2027.",
    metaDescription: "CoWork OS وكيل مكتبي مجاني برخصة MIT لأنظمة macOS وWindows وLinux. يستأذن قبل تنفيذ الأوامر أو استخدام الشبكة ويشغّل نماذج محلية.",
    twitterDescription: "CoWork OS وكيل ذكاء اصطناعي مكتبي مجاني يستأذن قبل تنفيذ الأوامر أو استخدام الشبكة، بنماذج محلية أو سحابية.",
    audience: "لمستخدمي Mac وWindows الذين يريدون وكيلاً مكتبياً بموافقات ويحتاجون إلى معرفة طريقة توزيعه وما يغادر الحاسوب.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة CoWork OS",
    targetKeywords: [
      "مراجعة cowork os",
      "cowork os",
      "تنزيل cowork os",
      "cowork os ollama",
      "بديل claude cowork مفتوح المصدر",
      "هل cowork os آمن",
      "وكيل ذكاء اصطناعي محلي"
    ],
    current_models_mentioned: [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC"
    ],
    leadAnswerBlock: "**قوة CoWork OS: افتراضيًا يستأذن وكيله قبل كل أمر طرفية وقبل استخدام الشبكة وقبل مغادرة مجلدك، وترى كل خطوة.** وهو مجاني برخصة MIT ويعمل بنماذج محلية عبر Ollama أو MLX أو LM Studio أو llama.cpp، أو بمزودين سحابيين.",
    quickAnswerTop: {
      ar: {
        question: "هل يستأذن CoWork OS قبل تنفيذ الأوامر؟",
        answer: "نعم، افتراضيًا: في ملف «Ask for approval» يقرأ وكيله ملفات مجلدك ويعدّلها، ويستأذن قبل كل أمر طرفية وقبل استخدام الشبكة وقبل مغادرة المجلد. أما الوكلاء الخارجيون، باستثناء Claude Code، فيحتاجون إلى وصول كامل.",
        bullets: [
          "مجاني برخصة MIT؛ وقد يحاسبك مزود النموذج على الاستخدام.",
          "macOS 13 أو أحدث على Apple Silicon، وWindows 64-bit وLinux (.deb و.rpm).",
          "التطبيق غير موقَّع بشهادة من Apple أو Microsoft.",
          "الإصدار 0.5.70 بتاريخ 31 ديسمبر 2026."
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
        label: "قبل تثبيت CoWork OS",
        anchor: "before-you-install"
      },
      {
        label: "ما هو CoWork OS؟",
        anchor: "what-is-cowork-os"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "البدء مع CoWork OS",
        anchor: "getting-started"
      },
      {
        label: "المتطلبات والقيود",
        anchor: "requirements"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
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
            text: "‏CoWork OS تطبيق مكتبي يخطط فيه نموذج ذكاء اصطناعي للمهمة ويستخدم ملفاتك وأدواتك ويستأذن قبل الأفعال الخارجية."
          },
          {
            type: "plain-terms",
            text: "تصف النتيجة المطلوبة، مثل جدول من مجلد فواتير، وتتابع الوكيل وهو ينجزها خطوة خطوة."
          }
        ],
        items: [
          "الصيانة: الإصدار 0.5.70 بتاريخ 31 ديسمبر 2026 وتعديلات في 1 يناير 2027.",
          "النماذج: خوادم محلية أو حساباتك السحابية، ويعرض الإعداد الأول الخيارين.",
          "التحكم: بحسب README يتوقف الوضع الافتراضي «Ask for approval» قبل الإرسال أو استخدام الشبكة أو بيانات الدخول أو الملفات خارج مساحة العمل.",
          "الخصوصية: تقارير الاستخدام معطلة افتراضياً، ويجري فحص يومي للتحديثات."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum برنامج CoWork OS عمليًا. تستند المراجعة إلى المستودع وأدلة التثبيت وسياسة الخصوصية المقروءة في 1 يناير 2027؛ والموقع في 25 ديسمبر 2026."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت CoWork OS",
        content: "**قرّر طريقة التثبيت قبل أن تنزّل أي شيء.**",
        items: [
          "التوقيع: يقول [دليل macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) إن الإصدارات موقَّعة توقيعًا مؤقتًا وغير موثَّقة لدى Apple، ويقول [دليل Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) إن المثبتات غير موقَّعة؛ لذا يظهر تحذير من النظام عند التنزيل عبر المتصفح.",
          "تتحقق مثبتات الطرفية (`curl -fsSL https://coworkosapp.com/install.sh | bash` على Mac، و`irm https://coworkosapp.com/install.ps1 | iex` في PowerShell) من المجموع الاختباري المنشور وتتجنب ذلك التحذير. وهي تشغّل نصًا برمجيًا من الإنترنت، فاقرأه أولًا إن كان ذلك يهمك.",
          "المنصات: حزم Linux المكتبية متاحة منذ 0.5.70 (Ubuntu 22.04 وDebian 12 أو أحدث، وFedora). وتستخدم أجهزة Mac من Intel حزمة npm مع Node.js 24.",
          "العمل المحلي خيار وليس تلقائياً، فالإعداد يعرض مسارات سحابية أيضاً. اختر [مزوّداً محلياً](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md) إن وجب أن تبقى التعليمات على جهازك.",
          "البدائل: [OpenWork](/ar/power-local-llm/openwork-review) أو [Eigent](/ar/power-local-llm/eigent-review) أو [Goose](/ar/power-local-llm/goose-review)."
        ]
      },
      overview: {
        id: "what-is-cowork-os",
        title: "ما هو CoWork OS؟",
        content: [
          "**يحوّل CoWork OS الطلب إلى ملف أو إجراء منجز على حاسوبك.** تختار النموذج ومجلد العمل، ويعرض الخط الزمني كل قراءة وأمر وتعديل.",
          "يذكر المشروع المستندات والجداول ومتصفحاً ظاهراً وصندوق بريد وبوتات مجدولة وقنوات مثل Telegram وSlack. و«Cowork» اسم منتج لشركة Anthropic، ويصرّح المشروع بأنه مستقل ولا صلة له بها."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يمكن تنزيل CoWork OS مجاناً من الموقع أو من إصدارات GitHub.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "macOS",
            "التفاصيل": "مثبت الطرفية أو ‎.dmg، Apple Silicon، ‏macOS 13+"
          },
          {
            "البند": "Windows",
            "التفاصيل": "مثبت PowerShell أو ‎.exe، ‏Windows 64-bit"
          },
          {
            "البند": "Linux",
            "التفاصيل": "‏`.deb` أو `.rpm` بـ64 بت؛ وكذلك npm أو خادم"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "البند": "الشفرة المصدرية",
            "التفاصيل": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS)، ‏MIT"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        note: "الإصدار 0.5.70 بتاريخ 31 ديسمبر 2026. يتطلب مسار npm إصدار Node.js 24."
      },
      setup: {
        id: "getting-started",
        title: "البدء مع CoWork OS",
        content: "**ثبّته واربط نموذجًا واختر مجلدًا.**",
        numberedItems: [
          "ثبّته بأمر الطرفية المناسب لنظامك أو نزّله من [GitHub Releases](https://github.com/CoWork-OS/CoWork-OS/releases/latest).",
          "افتح CoWork OS واربط ذكاءً اصطناعيًا: نموذج محلي أو Ollama أو LM Studio قيد التشغيل أو تسجيل دخول أو مفتاح API.",
          "إذا وجب بقاء المطالبات على جهازك فاختر مزودًا محليًا وراجع إعدادات الذاكرة.",
          "اختر مجلدًا للمهمة وأبقِ «Ask for approval» محددًا.",
          "صف المهمة وأجب عن بطاقات الموافقة."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات والقيود",
        content: [
          "**يعتمد العتاد المطلوب على النموذج المحلي الذي تختاره.**"
        ],
        items: [
          "لا يذكر المشروع حداً أدنى للذاكرة للنماذج المحلية.",
          "يطلب CoWork من Ollama افتراضياً سياقاً من 32768 رمزاً، ما يستهلك ذاكرة أكبر من سياق محادثة قصير.",
          "يذكر دليل Ollama الخاص بالمشروع أن النماذج الصغيرة تتعثر أكثر في المهام كثيرة الأدوات.",
          "يحتاج تنزيل التطبيق والنماذج إلى اتصال، وكذلك البحث في الويب والخدمات السحابية أثناء العمل."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**هذه الوظائف مأخوذة من صفحات المشروع نفسه.**"
        ],
        items: [
          "**الملفات والمستندات:** تُفتح الجداول والعروض وصفحات الويب وملفات PDF بجانب المحادثة للتعديل.",
          "**الموافقات:** تحدد ملفات الصلاحيات الأفعال التي تنتظر إذنك.",
          "**الذاكرة:** ملاحظات markdown في مجلد محلي يمكنك قراءتها وتعديلها وحذفها.",
          "**بوتات مجدولة** ترسل تقاريرها إلى Telegram وSlack وDiscord وغيرها.",
          "**الاستيراد** من إعدادات Hermes Agent وOpenClaw وClaude Code وCursor."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة الاستخدام",
        content: "**أمثلة من ملف [README](https://github.com/CoWork-OS/CoWork-OS#readme).**",
        items: [
          "«أنشئ جدولًا بفواتير هذا المجلد مع إجمالي لكل مورّد».",
          "دعه يرتب بريد Gmail أو Outlook أو IMAP ويصوغ ردودًا توافق عليها.",
          "اذكر `@Browser` ليعمل الوكيل في متصفح بجانب المحادثة، وانقر الصفحة لتتولى التحكم.",
          "اضبط أتمتة بجدول زمني أو أرسل مهمة من Telegram أو Slack."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**نقاط من وثائق المشروع يسهل إغفالها.**",
        items: [
          "الظن أن كل أمر يعمل في بيئة معزولة: لا توجد بيئة مدمجة على Windows وLinux، والوصول الكامل يعطّلها على macOS.",
          "معاملة الوكلاء الموصولين كالوكيل المدمج: كلهم يعملون خارج العزل، وكلهم باستثناء Claude Code يحتاجون إلى وصول كامل.",
          "اختيار مزود سحابي وتوقع بقاء البيانات محليًا: يتلقى المزود ما تحتاجه المهمة.",
          "استئجار GPU ثم إغلاق التطبيق: إغلاق CoWork لا يوقف الرسوم.",
          "توقع فتح الملف المنزَّل بالمتصفح مباشرة: يحتاج macOS إلى «Open Anyway» وWindows إلى «Run anyway»."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب [دليل الخصوصية](https://coworkosapp.com/guides/ai-agent-privacy/) تُحفظ الملفات والمهام والسجل والذاكرة على حاسوبك.** مع النموذج السحابي تُرسل التعليمات والسياق إلى المزوّد المختار، ومع النموذج المحلي لا تُرسل إلى أي مزوّد نماذج.",
          "يفحص التطبيق التحديثات يومياً ويرسل الإصدار والمنصة والمعمارية وواجهة الاستخدام. أما إحصاء الاستخدام الاختياري CoWork Pulse فمعطل ما لم توافق. وتتلقى الخدمات والأدوات المتصلة ما ترسله إليها المهمة.",
          "بحسب README، يتلقى مزودك الافتراضي نحو مرة يوميًا ملاحظات الذاكرة وأجزاء من المحادثات الأخيرة لترتيب الملاحظات؛ ويمكن إيقاف Dreaming من Settings > Memory."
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
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[OpenWork](/ar/power-local-llm/openwork-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / راجع المراجعة",
            "الفرق الأساسي": "وكيل مكتبي بمفاتيحك أو بخادم محلي"
          },
          {
            "التطبيق": "[Eigent](/ar/power-local-llm/eigent-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / راجع المراجعة",
            "الفرق الأساسي": "تطبيق مكتبي لعدة وكلاء متعاونين"
          },
          {
            "التطبيق": "[Goose](/ar/power-local-llm/goose-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "وكيل مكتبي وسطر أوامر للمطورين"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل CoWork OS دون اتصال؟",
            a: "يقول المشروع إن المهام تعمل دون اتصال مع Ollama بعد تثبيت التطبيق والنماذج. البحث في الويب والخدمات المتصلة تحتاج إلى الإنترنت."
          },
          {
            q: "هل له تكلفة؟",
            a: "التطبيق مجاني. يحاسب المزوّدون السحابيون على استخدامهم أو يشترطون خطة مؤهلة."
          },
          {
            q: "هل يمكنني نقل إعداد وكيل آخر؟",
            a: "يوثّق المشروع الاستيراد من Hermes Agent وOpenClaw مع عرض ما سيُنسخ قبل الكتابة."
          },
          {
            q: "هل توجد نسخة مكتبية لنظام Linux؟",
            a: "نعم، منذ الإصدار 0.5.70: حزمة `.deb` لـ Ubuntu وDebian وحزمة `.rpm` لـ Fedora، وكلتاهما 64 بت. الجلسات الحية والإملاء على macOS وحده، والتحكم بالحاسوب محدود في جلسات Wayland."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يقدم CoWork OS الكثير في تطبيق مجاني واحد: وكيلًا بخطوات ظاهرة وملفات موافقة ودعمًا للنماذج المحلية. يناسب من يريد إبقاء النماذج محلية ويقبل تطبيقًا دون توقيع من Apple أو Microsoft؛ وقد ترفض الأجهزة المُدارة المثبّت. ولا توجد على Windows وLinux بيئة معزولة مدمجة لأوامر الصدفة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع CoWork OS](https://coworkosapp.com/)، قُرئ في 25 ديسمبر 2026.",
          "[README](https://github.com/CoWork-OS/CoWork-OS#readme) و[الإصدار 0.5.70](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.70)، قُرئا في 1 يناير 2027.",
          "أدلة التثبيت لـ [macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md) و[Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md) و[Linux](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/linux-installation.md)، قُرئت في 1 يناير 2027.",
          "[سياسة الخصوصية](https://coworkosapp.com/privacy-policy/)، بتاريخ 6 سبتمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة OpenWork](/ar/power-local-llm/openwork-review) — وكيل مكتبي.",
          "[مراجعة Eigent](/ar/power-local-llm/eigent-review) — تطبيق متعدد الوكلاء.",
          "[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل مفتوح المصدر.",
          "[دليل برامج النماذج المحلية](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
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
    title: "CoWork OS 리뷰: 실행 전에 묻는 AI 에이전트",
    seoTitle: "CoWork OS 리뷰: 실행 전에 묻는 AI 에이전트",
    intro: "CoWork OS는 macOS, Windows, Linux용 MIT 라이선스 무료 데스크톱 AI 에이전트로, 로컬 모델이나 클라우드 제공업체로 파일, 문서, 브라우저, 예약 작업을 처리합니다. 최신 버전은 2026년 12월 31일의 0.5.70으로 Linux 데스크톱 앱이 추가됐고, 메인 브랜치에는 2027년 1월 1일 커밋이 있습니다.",
    metaDescription: "CoWork OS는 macOS, Windows, Linux용 무료 MIT 데스크톱 에이전트입니다. 명령 실행이나 네트워크 사용 전에 묻고 로컬 모델도 지원합니다.",
    twitterDescription: "CoWork OS는 명령 실행과 네트워크 사용 전에 묻는 무료 데스크톱 AI 에이전트이며 로컬·클라우드 모델을 지원합니다.",
    audience: "승인 기능이 있는 데스크톱 AI 에이전트를 찾고 배포 방식과 기기 밖으로 나가는 데이터를 알고 싶은 Mac·Windows 사용자를 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "CoWork OS 리뷰",
    targetKeywords: [
      "cowork os 리뷰",
      "cowork os",
      "cowork os 다운로드",
      "cowork os ollama",
      "claude cowork 오픈소스 대안",
      "cowork os 안전성",
      "로컬 AI 에이전트"
    ],
    current_models_mentioned: [
      "Llama",
      "Qwen",
      "DeepSeek"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Windows PC"
    ],
    leadAnswerBlock: "**CoWork OS의 강점은 기본 설정에서 내장 에이전트가 터미널 명령을 실행하기 전, 네트워크를 쓰기 전, 폴더를 벗어나기 전에 묻고 모든 단계가 보인다는 점입니다.** MIT 라이선스로 무료이며 Ollama, MLX, LM Studio, llama.cpp의 로컬 모델이나 클라우드 제공업체를 사용합니다.",
    quickAnswerTop: {
      ko: {
        question: "CoWork OS는 명령을 실행하기 전에 묻습니까?",
        answer: "예, 기본값이 그렇습니다. “Ask for approval” 프로필에서 내장 에이전트는 폴더 안의 파일을 읽고 고치며, 모든 터미널 명령, 네트워크 사용, 폴더 밖 작업 전에 묻습니다. Claude Code를 제외한 외부 에이전트는 전체 접근이 필요합니다.",
        bullets: [
          "MIT로 무료이며, 모델 제공업체는 사용료를 청구할 수 있습니다.",
          "Apple Silicon의 macOS 13 이상, 64비트 Windows와 Linux(.deb, .rpm).",
          "Apple이나 Microsoft 인증서로 서명되지 않았습니다.",
          "버전 0.5.70(2026년 12월 31일)."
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
        label: "CoWork OS 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "CoWork OS란?",
        anchor: "what-is-cowork-os"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "CoWork OS 시작하기",
        anchor: "getting-started"
      },
      {
        label: "요구 사항과 제한",
        anchor: "requirements"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "경쟁 앱과 대안",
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
            text: "CoWork OS는 AI 모델이 작업을 계획하고 파일과 도구를 사용하며 외부로 나가는 동작 전에 확인을 구하는 데스크톱 앱입니다."
          },
          {
            type: "plain-terms",
            text: "청구서 폴더로 표를 만드는 것처럼 원하는 결과를 설명하면, 에이전트가 단계별로 만드는 과정을 볼 수 있습니다."
          }
        ],
        items: [
          "유지보수: 2026년 12월 31일 0.5.70 출시, 2027년 1월 1일 커밋이 있습니다.",
          "모델: 로컬 서버 또는 본인의 클라우드 계정이며 초기 설정에서 둘 다 제공합니다.",
          "통제: README에 따르면 기본 ‘Ask for approval’ 프로필은 전송, 네트워크 접속, 자격 증명, 작업 공간 밖 파일 앞에서 멈춥니다.",
          "개인정보: 사용 보고는 기본적으로 꺼져 있고 업데이트 확인은 매일 실행됩니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 CoWork OS를 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 설치 안내, 개인정보 처리방침(2027년 1월 1일 확인)을 바탕으로 합니다. 웹사이트는 2026년 12월 25일에 확인했습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "CoWork OS 설치 전에",
        content: "**내려받기 전에 설치 방식을 먼저 정하십시오.**",
        items: [
          "서명: [macOS 안내](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md)는 빌드가 애드혹 서명이며 공증되지 않았다고, [Windows 안내](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md)는 설치 파일이 서명되지 않았다고 밝힙니다. 브라우저로 내려받으면 시스템 경고가 뜹니다.",
          "터미널 설치 명령(Mac은 `curl -fsSL https://coworkosapp.com/install.sh | bash`, PowerShell은 `irm https://coworkosapp.com/install.ps1 | iex`)은 공개된 체크섬을 확인하고 이 경고를 피합니다. 웹에서 받은 스크립트를 실행하므로 신경 쓰이면 먼저 읽어 보십시오.",
          "플랫폼: Linux 데스크톱 패키지는 0.5.70부터 제공됩니다(Ubuntu 22.04, Debian 12 이상, Fedora). Intel Mac은 Node.js 24와 npm 패키지를 사용합니다.",
          "로컬은 선택 사항입니다. 설정에는 클라우드 경로도 있습니다. 프롬프트가 기기에 남아야 하면 [로컬 제공자](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/providers.md)를 고르십시오.",
          "대안: [OpenWork](/ko/power-local-llm/openwork-review), [Eigent](/ko/power-local-llm/eigent-review), [Goose](/ko/power-local-llm/goose-review)."
        ]
      },
      overview: {
        id: "what-is-cowork-os",
        title: "CoWork OS란?",
        content: [
          "**CoWork OS는 요청을 컴퓨터 안의 완성된 파일이나 동작으로 바꿉니다.** 모델과 작업 폴더를 고르면 읽기, 명령, 편집이 타임라인에 표시됩니다.",
          "프로젝트는 문서, 스프레드시트, 화면에 보이는 브라우저, 메일함, 예약 봇, Telegram과 Slack 같은 채널을 소개합니다. “Cowork”는 Anthropic의 제품명이며, 프로젝트는 독립적이고 제휴 관계가 없다고 밝힙니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**CoWork OS는 웹사이트나 GitHub 릴리스에서 무료로 받을 수 있습니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "macOS",
            "내용": "터미널 설치 또는 .dmg, Apple Silicon, macOS 13+"
          },
          {
            "항목": "Windows",
            "내용": "PowerShell 설치 또는 .exe, 64비트 Windows"
          },
          {
            "항목": "Linux",
            "내용": "`.deb` 또는 `.rpm`(64비트), npm·서버도 가능"
          },
          {
            "항목": "웹사이트",
            "내용": "[coworkosapp.com](https://coworkosapp.com/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[CoWork-OS/CoWork-OS](https://github.com/CoWork-OS/CoWork-OS), MIT"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[coworkosapp.com/privacy-policy](https://coworkosapp.com/privacy-policy/)"
          }
        ],
        note: "버전 0.5.70(2026년 12월 31일). npm 방식은 Node.js 24가 필요합니다."
      },
      setup: {
        id: "getting-started",
        title: "CoWork OS 시작하기",
        content: "**설치하고, 모델을 연결하고, 폴더를 고릅니다.**",
        numberedItems: [
          "운영체제에 맞는 터미널 명령으로 설치하거나 [GitHub Releases](https://github.com/CoWork-OS/CoWork-OS/releases/latest)에서 받습니다.",
          "CoWork OS를 열고 AI를 연결합니다. 로컬 모델, 실행 중인 Ollama나 LM Studio, 로그인, API 키 중에서 고릅니다.",
          "프롬프트가 내 컴퓨터에 남아야 하면 로컬 제공업체를 고르고 메모리 설정을 확인합니다.",
          "작업할 폴더를 고르고 “Ask for approval”을 유지합니다.",
          "작업을 설명하고 나타나는 승인 카드에 답합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항과 제한",
        content: [
          "**필요한 하드웨어는 선택한 로컬 모델에 따라 달라집니다.**"
        ],
        items: [
          "프로젝트는 로컬 모델용 최소 RAM 수치를 제시하지 않습니다.",
          "CoWork는 기본적으로 Ollama에 32,768토큰 컨텍스트를 요청하므로 짧은 채팅보다 메모리를 더 씁니다.",
          "프로젝트의 Ollama 안내는 작은 모델이 도구를 많이 쓰는 작업에 약하다고 설명합니다.",
          "앱과 모델을 내려받으려면 연결이 필요하며, 웹 검색과 클라우드 서비스는 사용 중에도 필요합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**다음 기능은 프로젝트 페이지에 나온 내용입니다.**"
        ],
        items: [
          "**파일과 문서:** 표, 발표 자료, 웹 페이지, PDF가 채팅 옆에서 열려 편집할 수 있습니다.",
          "**승인:** 접근 프로필이 확인을 기다리는 동작을 정합니다.",
          "**메모리:** 로컬 폴더의 마크다운 메모로 읽고 고치고 지울 수 있습니다.",
          "**예약 봇:** Telegram, Slack, Discord 등으로 보고합니다.",
          "**가져오기:** Hermes Agent, OpenClaw, Claude Code, Cursor 설정을 옮길 수 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        content: "**[README](https://github.com/CoWork-OS/CoWork-OS#readme)의 예입니다.**",
        items: [
          "“이 폴더의 청구서를 업체별 합계가 있는 표로 만들어 줘”라고 요청합니다.",
          "Gmail, Outlook, IMAP 메일을 분류하고 승인할 답장 초안을 작성하게 합니다.",
          "`@Browser`를 언급하면 채팅 옆 브라우저에서 작업하며, 페이지를 클릭하면 직접 이어받습니다.",
          "예약 자동화를 설정하거나 Telegram, Slack에서 작업을 보냅니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        content: "**문서에서 놓치기 쉬운 점입니다.**",
        items: [
          "모든 명령이 샌드박스에서 돈다고 여기는 것. Windows와 Linux에는 내장 샌드박스가 없고 macOS도 전체 접근이면 꺼집니다.",
          "연결한 에이전트를 내장 에이전트처럼 여기는 것. 모두 샌드박스 밖에서 실행되며, Claude Code를 제외하면 전체 접근이 필요합니다.",
          "클라우드 제공업체를 고르고 데이터가 로컬에 남는다고 기대하는 것. 작업에 필요한 내용은 업체로 갑니다.",
          "GPU를 빌리고 앱을 닫는 것. CoWork를 닫아도 요금은 멈추지 않습니다.",
          "브라우저로 받은 파일이 바로 열린다고 기대하는 것. macOS는 “Open Anyway”, Windows는 “Run anyway”가 필요합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[개인정보 안내](https://coworkosapp.com/guides/ai-agent-privacy/)에 따르면 파일, 작업, 기록, 메모리는 컴퓨터에 저장됩니다.** 클라우드 모델을 쓰면 프롬프트와 맥락이 선택한 제공업체로 전송되고, 로컬 모델을 쓰면 모델 제공업체로 전송되지 않습니다.",
          "앱은 매일 업데이트를 확인하며 버전, 플랫폼, 아키텍처, 사용 방식을 보냅니다. 선택형 사용량 집계인 CoWork Pulse는 동의 전까지 꺼져 있습니다. 연결한 서비스와 도구는 작업이 보내는 내용을 받습니다.",
          "README에 따르면 약 하루 한 번, 메모를 정리하려고 기본 제공업체에 메모리 노트와 최근 대화 일부도 전송됩니다. Settings > Memory에서 Dreaming을 끌 수 있습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 앱과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[OpenWork](/ko/power-local-llm/openwork-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / 리뷰 참조",
            "주요 차이": "본인 키나 로컬 서버를 쓰는 데스크톱 에이전트"
          },
          {
            "앱": "[Eigent](/ko/power-local-llm/eigent-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / 리뷰 참조",
            "주요 차이": "여러 에이전트가 협력하는 데스크톱 앱"
          },
          {
            "앱": "[Goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "개발자용 데스크톱·명령줄 에이전트"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "오프라인에서 작동합니까?",
            a: "프로젝트에 따르면 앱과 모델을 설치한 뒤에는 Ollama로 오프라인 작업이 가능합니다. 웹 검색과 연결 서비스는 인터넷이 필요합니다."
          },
          {
            q: "비용이 듭니까?",
            a: "앱은 무료입니다. 클라우드 제공업체는 사용료를 청구하거나 해당 요금제를 요구합니다."
          },
          {
            q: "다른 에이전트 설정을 가져올 수 있습니까?",
            a: "Hermes Agent와 OpenClaw에서 가져오는 기능이 문서화되어 있으며, 쓰기 전에 복사할 내용을 보여 줍니다."
          },
          {
            q: "Linux 데스크톱 앱이 있습니까?",
            a: "예, 0.5.70부터입니다. Ubuntu와 Debian용 `.deb`, Fedora용 `.rpm`이 있으며 모두 64비트입니다. 라이브 세션과 받아쓰기는 macOS에서만 되며, 컴퓨터 제어는 Wayland 세션에서 제한됩니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "CoWork OS는 무료 앱 하나에 단계가 보이는 에이전트, 승인 프로필, 로컬 모델 지원을 담았습니다. 모델을 로컬에 두고 싶고 Apple·Microsoft 서명이 없는 앱을 받아들일 수 있다면 맞습니다. 관리되는 컴퓨터는 설치를 거부할 수 있습니다. Windows와 Linux에는 셸 명령용 내장 샌드박스가 없습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[CoWork OS 웹사이트](https://coworkosapp.com/)(2026년 12월 25일 확인).",
          "[README](https://github.com/CoWork-OS/CoWork-OS#readme)와 [릴리스 0.5.70](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.70)(2027년 1월 1일 확인).",
          "[macOS](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/macos-installation.md), [Windows](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/windows-installation.md), [Linux](https://github.com/CoWork-OS/CoWork-OS/blob/main/docs/linux-installation.md) 설치 안내(2027년 1월 1일 확인).",
          "[개인정보 처리방침](https://coworkosapp.com/privacy-policy/), 2026년 9월 6일자."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[OpenWork 리뷰](/ko/power-local-llm/openwork-review) — 데스크톱 에이전트.",
          "[Eigent 리뷰](/ko/power-local-llm/eigent-review) — 멀티 에이전트 데스크톱 앱.",
          "[Goose 리뷰](/ko/power-local-llm/goose-review) — 오픈소스 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
