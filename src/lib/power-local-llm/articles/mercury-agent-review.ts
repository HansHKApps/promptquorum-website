// Mercury Agent Review: open-source personal AI agent by Cosmic Stack (mercuryagent.sh), not the separate Mercury CLI project
// Slug: mercury-agent-review
// Facts read 2026-12-25: mercuryagent.sh (home, download, docs, privacy, cloud), github.com/cosmicstack-labs/mercury-agent (README, LICENSE MIT, CHANGELOG, SECURITY, release v1.5.7, issues 317 and 373-376, fix pull requests, plugins/captcha README). Not hands-on tested. No pictures (owner rule 2026-12-25). Re-read 2027-01-01: README, release v1.5.8 notes, docs (permissions, headless, desktop), issues and fix pull requests.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://mercuryagent.sh/",
    nugget: {
      angle: "One-step undo for agent tasks",
      fact: "Release 1.5.7 added one-step undo for the files a task edited, deleted or created and its local commits (maker claim, release notes).",
      sourceUrl: "https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7",
      readDate: "2027-01-01"
    },
    title: "Mercury Agent Review: One-Step Undo for Agent Tasks",
    seoTitle: "Mercury Agent Review: One-Step Undo for Agent Tasks",
    intro: "[Mercury Agent](https://mercuryagent.sh/) is an MIT-licensed personal AI agent from Cosmic Stack that runs on your own computer and can be reached from a desktop app, the terminal and chat apps. This review covers setup, local models, permission modes, undo, the open approval reports and two alternatives.",
    metaDescription: "Mercury Agent is a free MIT AI agent on your own computer. Since 1.5.7 one step undoes a task’s file changes. Setup, local models, permission modes.",
    twitterDescription: "Mercury Agent review: MIT-licensed agent on your computer with one-step undo, local or cloud models and permission modes. Setup and limits.",
    audience: "People who want an always-on agent on their own computer and need the permission, model and data facts first.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mercury agent review",
    targetKeywords: [
      "mercury agent review",
      "mercury agent ollama",
      "mercury agent security",
      "mercury agent download",
      "mercury desktop"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mercury Agent is a free, MIT-licensed AI agent on your own computer that can undo a task’s file changes and local commits in one step (since 1.5.7).** It works with local or cloud models. Before you share it in a chat, read the four permission reports still open on 1 January 2027, listed below.",
    quickAnswerTop: {
      en: {
        question: "Can Mercury Agent run with a local model?",
        answer: "Yes, according to the README: it lists Ollama, LM Studio, Rapid-MLX on Apple Silicon and OpenAI-compatible servers, next to cloud providers.",
        bullets: [
          "MIT licence; Mercury Desktop for macOS, Windows and Linux plus a command-line runtime.",
          "Latest release: [v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8), published on 30 December 2026.",
          "One-step undo for files and local commits of a task, since 1.5.7."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Mercury Agent",
        anchor: "before-you-install"
      },
      {
        label: "Get Mercury Agent",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What Mercury Agent Does",
        anchor: "what-is"
      },
      {
        label: "How to Set Up Mercury Agent",
        anchor: "setup"
      },
      {
        label: "Models and Local Use",
        anchor: "models-and-local-use"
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
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Mercury Agent is an open-source agent on your own computer that uses local or cloud models and can undo a task’s file changes."
          },
          {
            type: "plain-terms",
            text: "You install the desktop app or the command-line runtime, pick a model and give it tasks. It can read and change files and run commands, so the permission settings matter."
          }
        ],
        items: [
          "Free and MIT-licensed; developer Cosmic Stack.",
          "Local models through Ollama, LM Studio, Rapid-MLX or an OpenAI-compatible server, or cloud providers with your own keys.",
          "Permission modes: Auto, Ask Me and Allow All.",
          "Undo for edited, deleted and created files and local commits since 1.5.7."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested by PromptQuorum. Based on the website, repository, documentation and issue tracker, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Mercury Agent",
        content: "**Read the open reports before you let other people message your Mercury.**",
        items: [
          "Open reports: a GitHub user filed issues [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375), [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376) on 23 December 2026. They say approvals can be bypassed by sub-agents, by Allow All set from Signal, by Signal group members and by channel members approving their own request.",
          "Status on 1 January 2027: the four issues were open and the fix pull requests [377](https://github.com/cosmicstack-labs/mercury-agent/pull/377), [382](https://github.com/cosmicstack-labs/mercury-agent/pull/382), [388](https://github.com/cosmicstack-labs/mercury-agent/pull/388) were not merged. The 1.5.7 and 1.5.8 release notes do not name them.",
          "Until they are closed, do not share Mercury’s chat channels with people you would not give a shell on your machine.",
          "First launch: the [download page](https://mercuryagent.sh/download) says the desktop app is not code-signed, so macOS and Windows show a warning.",
          "Phone apps: the README says the iPhone and Android apps are not in the app stores yet and must be built from source."
        ],
        note: "Issue status can change; check the linked pages."
      },
      getIt: {
        id: "get-it",
        title: "Get Mercury Agent",
        content: [
          "**Download Mercury Desktop, or install the command-line runtime with one line.** The download page offers .dmg, .exe, .msi, AppImage, .deb and .rpm files. On a server you can use the script at mercuryagent.sh/install.sh or npm with Node.js 22 or newer."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[Website](https://mercuryagent.sh)"
          },
          {
            Item: "Download",
            Link: "[Download](https://mercuryagent.sh/download)"
          },
          {
            Item: "Documentation",
            Link: "[Documentation](https://mercuryagent.sh/docs)"
          },
          {
            Item: "Privacy policy",
            Link: "[Privacy policy](https://mercuryagent.sh/privacy)"
          },
          {
            Item: "Source code",
            Link: "[Source code](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            Item: "Releases",
            Link: "[Releases](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            Item: "Licence",
            Link: "[Licence](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        note: "Desktop needs macOS 11 or newer on Apple Silicon or Intel, Windows 10 or 11 on x64, or x64 Linux. The npm route needs Node.js 22 or newer. RAM needs depend on the local model you run."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Mercury Agent"
        ],
        rows: [
          {
            Attribute: "Version",
            "Mercury Agent": "v1.5.8"
          },
          {
            Attribute: "Last updated",
            "Mercury Agent": "30 December 2026 (release v1.5.8)"
          },
          {
            Attribute: "Licence",
            "Mercury Agent": "MIT"
          },
          {
            Attribute: "Platforms",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            Attribute: "Price",
            "Mercury Agent": "Free; model costs depend on your provider"
          },
          {
            Attribute: "Maker",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "What Mercury Agent Does",
        content: [
          "**Mercury Agent carries out tasks on files, apps and accounts, not just chat.** The README lists files, shell, git, web access, Google Workspace, MCP servers, scheduled tasks, persistent bots and a local memory the project calls Second Brain.",
          "Since [1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7), one step takes back what a task did: edited or deleted files, new files and folders, and local commits. A file you changed afterwards is not overwritten ([maker article](https://mercuryagent.sh/blog/undo-every-task)).",
          "It is a different project from [Mercury CLI](/power-local-llm/mercury-cli-review), a terminal coding agent with a similar name."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Mercury Agent",
        content: [
          "**The order follows the README, the download page and the permission docs.**"
        ],
        numberedItems: [
          "[Download Mercury Desktop](https://mercuryagent.sh/download); on a Mac you can also run `curl -fsSL https://mercuryagent.sh/install-desktop.sh | sh` (read the script first). On a server, use `curl -fsSL https://mercuryagent.sh/install.sh | sh` or `npm i -g @cosmicstack/mercury-agent`.",
          "Run `mercury` or open the app; the wizard asks for your name, the agent’s name and the model.",
          "For a local model, pick Ollama Local, LM Studio, Rapid-MLX or an OpenAI-compatible server.",
          "Choose a permission mode; the [docs](https://mercuryagent.sh/docs/reference/permissions) advise Ask Me for high-stakes work. `/permissions` changes it.",
          "Add screens: pair a phone with `/server`, or connect chat apps with `mercury doctor`."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "Models and Local Use",
        content: [
          "**Mercury is hybrid: you choose where the model runs.** With a cloud provider, your prompts and the content the agent sends to the model go to that provider."
        ],
        columns: [
          "Item",
          "What the project says"
        ],
        rows: [
          {
            Item: "Local models",
            "What the project says": "Ollama, LM Studio, Rapid-MLX (Apple Silicon), OpenAI-compatible servers"
          },
          {
            Item: "Cloud models",
            "What the project says": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter and others"
          },
          {
            Item: "Permission modes",
            "What the project says": "Auto (a reviewer model decides), Ask Me, Allow All"
          },
          {
            Item: "Local storage",
            "What the project says": "Configuration, memory, chats and keys in ~/.mercury"
          },
          {
            Item: "Optional hosting",
            "What the project says": "Mercury Cloud, a hosted service for remote access"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Undo a task.** Type `/undo` in a chat or use “Undo changes” in Desktop; `mercury undo list` shows tasks in the terminal.",
          "**Work in a repository.** `mercury code .` opens the coding mode.",
          "**Run one task in a script.** `mercury run \"fix the failing test\" --permissions auto` ([headless docs](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**Research with sources.** `/research` proposes a plan you approve first."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting `mercury run` to ask.** Its default is `allow-all`; set `--permissions auto` or `ask-me` ([docs](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**Forgetting scheduled tasks.** The [permission docs](https://mercuryagent.sh/docs/reference/permissions) say they always run in Allow All mode.",
          "**Treating undo as a backup.** Sent messages and pushed commits stay, bots and sub-agents are not covered, and files changed by a script such as `python3 tidy.py` are not restored ([article](https://mercuryagent.sh/blog/undo-every-task)).",
          "**Opening the .dmg and stopping at the warning.** The macOS guide describes “Open Anyway”; the Terminal install shows no prompt."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**The maker says Mercury keeps your data on your machine and sends no telemetry you did not choose.**"
        ],
        items: [
          "With a cloud provider, your prompts and the content the agent sends to the model go to that provider.",
          "The [privacy policy](https://mercuryagent.sh/privacy) covers the phone and watch apps and says Cosmic Stack collects nothing.",
          "An optional [CAPTCHA plugin](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) can use vision models or paid solving services; its README says to use it within each site’s terms.",
          "An open [issue](https://github.com/cosmicstack-labs/mercury-agent/issues/317) asks for signed and notarised macOS builds.",
          "The [permission docs](https://mercuryagent.sh/docs/reference/permissions) say Auto mode is not a guarantee. The shell blocklist and injection checks are the maker’s description."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Mercury Agent vs. Alternatives",
        content: [
          "These agent tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Mercury Agent",
            "Pick it when": "You want one agent reachable from desktop, terminal and chat apps",
            Price: "Free; MIT"
          },
          {
            Tool: "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a personal agent with persistent memory that improves its own skills",
            Price: "Free; MIT"
          },
          {
            Tool: "[OpenClaw](/power-local-llm/openclaw-review)",
            "Pick it when": "You want an orchestration framework for agent workflows",
            Price: "Free; MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Mercury Agent free?",
            a: "The code is MIT-licensed and free. A cloud model provider bills you for usage; a local model does not."
          },
          {
            q: "Can Mercury Agent undo what it did?",
            a: "Yes, for files and local commits of a task, since 1.5.7: use `/undo` or “Undo changes”. Sent messages and pushed commits cannot be taken back."
          },
          {
            q: "Is Mercury Agent safe?",
            a: "It has permission modes and undo, but it can run commands on your computer and four permission reports were open on 1 January 2027. This is not security advice."
          },
          {
            q: "Is there a phone app?",
            a: "There are native iPhone and Android apps in the repository, which you build from source for now."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Mercury Agent suits users who want a self-run agent with a desktop app, undo and a choice of local or cloud models.",
          "Before using chat channels with others, check the open permission reports; the desktop builds are not code-signed yet."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Mercury Agent website](https://mercuryagent.sh/) — product description and telemetry statement.",
          "[Download page](https://mercuryagent.sh/download) — installers and the code-signing note.",
          "[GitHub README](https://github.com/cosmicstack-labs/mercury-agent) — features, models and permission modes.",
          "[Release v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8) — version and date.",
          "[Issue tracker](https://github.com/cosmicstack-labs/mercury-agent/issues) — reports 317 and 373 to 376.",
          "[Privacy policy](https://mercuryagent.sh/privacy) — data handling of the phone apps.",
          "[Release v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — undo.",
          "[Permission docs](https://mercuryagent.sh/docs/reference/permissions) — modes and checks.",
          "[Headless runs](https://mercuryagent.sh/docs/reference/headless-run) — `mercury run`.",
          "[Undo article](https://mercuryagent.sh/blog/undo-every-task) — how undo works and its limits."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Hermes Agent review](/power-local-llm/hermes-agent-review) — another self-hosted personal agent.",
          "[OpenClaw review](/power-local-llm/openclaw-review) — agent orchestration.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Mercury Agent Review: KI-Agent mit Undo in einem Schritt",
    seoTitle: "Mercury Agent Review: KI-Agent mit Undo in einem Schritt",
    intro: "[Mercury Agent](https://mercuryagent.sh/) ist ein persönlicher KI-Agent von Cosmic Stack unter MIT-Lizenz, der auf Ihrem Rechner läuft und über Desktop-App, Terminal und Chat-Apps erreichbar ist. Dieses Review behandelt Einrichtung, lokale Modelle, Berechtigungsmodi, Undo, die offenen Meldungen und zwei Alternativen.",
    metaDescription: "Mercury Agent ist ein freier MIT-KI-Agent auf Ihrem Rechner. Seit 1.5.7 nimmt ein Schritt die Dateiänderungen einer Aufgabe zurück. Setup und Modi.",
    twitterDescription: "Mercury Agent im Review: MIT-Agent auf dem eigenen Rechner mit Undo in einem Schritt, lokalen oder Cloud-Modellen und Berechtigungsmodi.",
    audience: "Alle, die einen dauerhaft laufenden Agenten auf dem eigenen Rechner wollen und zuerst Berechtigungen, Modelle und Datenfluss kennen müssen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mercury agent review",
    targetKeywords: [
      "mercury agent review",
      "mercury agent ollama",
      "mercury agent sicherheit",
      "mercury agent download",
      "mercury desktop"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mercury Agent ist ein freier KI-Agent unter MIT-Lizenz auf Ihrem Rechner, der Dateiänderungen und lokale Commits einer Aufgabe in einem Schritt zurücknehmen kann (seit 1.5.7).** Er nutzt lokale oder Cloud-Modelle. Bevor Sie ihn in gemeinsamen Chats einsetzen, lesen Sie die vier unten genannten, am 1. Januar 2027 noch offenen Meldungen zu Freigaben.",
    quickAnswerTop: {
      de: {
        question: "Läuft Mercury Agent mit einem lokalen Modell?",
        answer: "Ja, laut README: Ollama, LM Studio, Rapid-MLX auf Apple Silicon und OpenAI-kompatible Server, neben Cloud-Anbietern.",
        bullets: [
          "MIT-Lizenz; Mercury Desktop für macOS, Windows und Linux sowie eine Kommandozeilen-Laufzeit.",
          "Aktuelle Version: [v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8), veröffentlicht am 30. Dezember 2026.",
          "Undo in einem Schritt für Dateien und lokale Commits einer Aufgabe, seit 1.5.7."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Mercury Agent installieren",
        anchor: "before-you-install"
      },
      {
        label: "Mercury Agent bekommen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was Mercury Agent macht",
        anchor: "what-is"
      },
      {
        label: "Mercury Agent einrichten",
        anchor: "setup"
      },
      {
        label: "Modelle und lokale Nutzung",
        anchor: "models-and-local-use"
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
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Mercury Agent ist ein Open-Source-Agent auf Ihrem Rechner, der lokale oder Cloud-Modelle nutzt und Dateiänderungen einer Aufgabe zurücknehmen kann."
          },
          {
            type: "plain-terms",
            text: "Sie installieren die Desktop-App oder die Kommandozeilen-Laufzeit, wählen ein Modell und geben Aufgaben. Er kann Dateien lesen und ändern und Befehle ausführen, daher sind die Berechtigungen wichtig."
          }
        ],
        items: [
          "Kostenlos und unter MIT-Lizenz; Entwickler ist Cosmic Stack.",
          "Lokale Modelle über Ollama, LM Studio, Rapid-MLX oder einen OpenAI-kompatiblen Server, oder Cloud-Anbieter mit eigenem Schlüssel.",
          "Berechtigungsmodi: Auto, Ask Me und Allow All.",
          "Undo für geänderte, gelöschte und neue Dateien und lokale Commits seit 1.5.7."
        ],
        callouts: [
          {
            type: "note",
            text: "Von PromptQuorum nicht praktisch getestet. Grundlage sind Website, Repository, Dokumentation und Issue-Tracker, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Mercury Agent installieren",
        content: "**Lesen Sie die offenen Meldungen, bevor andere Personen Ihrem Mercury schreiben dürfen.**",
        items: [
          "Offene Meldungen: Ein GitHub-Nutzer hat am 23. Dezember 2026 die Issues [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375), [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376) eingereicht. Demnach lassen sich Freigaben umgehen: durch Unteragenten, durch von Signal aus gesetztes Allow All, durch Mitglieder von Signal-Gruppen und durch Kanalmitglieder, die ihre eigene Anfrage genehmigen.",
          "Stand 1. Januar 2027: Die vier Issues waren offen und die Korrektur-Pull-Requests [377](https://github.com/cosmicstack-labs/mercury-agent/pull/377), [382](https://github.com/cosmicstack-labs/mercury-agent/pull/382), [388](https://github.com/cosmicstack-labs/mercury-agent/pull/388) nicht eingepflegt. Die Release Notes 1.5.7 und 1.5.8 nennen sie nicht.",
          "Bis sie geschlossen sind: Teilen Sie Mercurys Chat-Kanäle nicht mit Personen, denen Sie keine Shell auf Ihrem Rechner geben würden.",
          "Erster Start: Laut [Download-Seite](https://mercuryagent.sh/download) ist die Desktop-App nicht codesigniert, daher warnen macOS und Windows.",
          "Handy-Apps: Laut README sind die iPhone- und Android-App noch nicht in den App-Stores und müssen aus dem Quellcode gebaut werden."
        ],
        note: "Der Stand der Issues kann sich ändern; prüfen Sie die verlinkten Seiten."
      },
      getIt: {
        id: "get-it",
        title: "Mercury Agent bekommen",
        content: [
          "**Laden Sie Mercury Desktop herunter oder installieren Sie die Kommandozeilen-Laufzeit mit einer Zeile.** Die Download-Seite bietet .dmg-, .exe-, .msi-, AppImage-, .deb- und .rpm-Dateien. Auf einem Server nutzen Sie das Skript unter mercuryagent.sh/install.sh oder npm mit Node.js 22 oder neuer."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[Website](https://mercuryagent.sh)"
          },
          {
            Angebot: "Download",
            Link: "[Download](https://mercuryagent.sh/download)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Dokumentation](https://mercuryagent.sh/docs)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[Datenschutzerklärung](https://mercuryagent.sh/privacy)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Quellcode](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            Angebot: "Releases",
            Link: "[Releases](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            Angebot: "Lizenz",
            Link: "[Lizenz](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        note: "Desktop braucht macOS 11 oder neuer auf Apple Silicon oder Intel, Windows 10 oder 11 (x64) oder Linux (x64). Der npm-Weg verlangt Node.js 22 oder neuer. Der RAM-Bedarf hängt vom lokalen Modell ab."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Mercury Agent"
        ],
        rows: [
          {
            Merkmal: "Version",
            "Mercury Agent": "v1.5.8"
          },
          {
            Merkmal: "Zuletzt aktualisiert",
            "Mercury Agent": "30. Dezember 2026 (Release v1.5.8)"
          },
          {
            Merkmal: "Lizenz",
            "Mercury Agent": "MIT"
          },
          {
            Merkmal: "Plattformen",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            Merkmal: "Preis",
            "Mercury Agent": "Kostenlos; Modellkosten je nach Anbieter"
          },
          {
            Merkmal: "Entwickler",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Was Mercury Agent macht",
        content: [
          "**Mercury Agent erledigt Aufgaben mit Dateien, Apps und Konten, nicht nur Chat.** Die README nennt Dateien, Shell, Git, Webzugriff, Google Workspace, MCP-Server, geplante Aufgaben, dauerhafte Bots und ein lokales Gedächtnis namens Second Brain.",
          "Seit [1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) nimmt ein Schritt zurück, was eine Aufgabe getan hat: geänderte oder gelöschte Dateien, neue Dateien und Ordner und lokale Commits. Eine Datei, die Sie danach geändert haben, wird nicht überschrieben ([Artikel des Herstellers](https://mercuryagent.sh/blog/undo-every-task)).",
          "Es ist ein anderes Projekt als [Mercury CLI](/de/power-local-llm/mercury-cli-review), ein Terminal-Coding-Agent mit ähnlichem Namen."
        ]
      },
      setup: {
        id: "setup",
        title: "Mercury Agent einrichten",
        content: [
          "**Die Reihenfolge folgt README, Download-Seite und Berechtigungsdoku.**"
        ],
        numberedItems: [
          "[Mercury Desktop herunterladen](https://mercuryagent.sh/download); auf dem Mac geht auch `curl -fsSL https://mercuryagent.sh/install-desktop.sh | sh` (Skript vorher lesen). Auf einem Server: `curl -fsSL https://mercuryagent.sh/install.sh | sh` oder `npm i -g @cosmicstack/mercury-agent`.",
          "Starten Sie `mercury` oder die App; der Assistent fragt nach Ihrem Namen, dem Namen des Agenten und dem Modell.",
          "Für ein lokales Modell wählen Sie Ollama Local, LM Studio, Rapid-MLX oder einen OpenAI-kompatiblen Server.",
          "Wählen Sie einen Berechtigungsmodus; laut [Doku](https://mercuryagent.sh/docs/reference/permissions) für heikle Arbeit Ask Me. `/permissions` wechselt ihn.",
          "Weitere Bildschirme: Handy mit `/server` koppeln oder Chat-Apps mit `mercury doctor` verbinden."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "Modelle und lokale Nutzung",
        content: [
          "**Mercury ist hybrid: Sie bestimmen, wo das Modell läuft.** Bei einem Cloud-Anbieter gehen Ihre Eingaben und die vom Agenten an das Modell gesendeten Inhalte an diesen Anbieter."
        ],
        columns: [
          "Angebot",
          "Laut Projekt"
        ],
        rows: [
          {
            Angebot: "Lokale Modelle",
            "Laut Projekt": "Ollama, LM Studio, Rapid-MLX (Apple Silicon), OpenAI-kompatible Server"
          },
          {
            Angebot: "Cloud-Modelle",
            "Laut Projekt": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter und weitere"
          },
          {
            Angebot: "Berechtigungsmodi",
            "Laut Projekt": "Auto (ein Prüfmodell entscheidet), Ask Me, Allow All"
          },
          {
            Angebot: "Lokale Speicherung",
            "Laut Projekt": "Konfiguration, Gedächtnis, Chats und Schlüssel in ~/.mercury"
          },
          {
            Angebot: "Optionales Hosting",
            "Laut Projekt": "Mercury Cloud, ein gehosteter Dienst für den Fernzugriff"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Aufgabe zurücknehmen.** `/undo` im Chat oder „Undo changes“ in Desktop; `mercury undo list` zeigt Aufgaben im Terminal.",
          "**Im Repository arbeiten.** `mercury code .` öffnet den Coding-Modus.",
          "**Eine Aufgabe im Skript ausführen.** `mercury run \"fix the failing test\" --permissions auto` ([Headless-Doku](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**Recherche mit Quellen.** `/research` schlägt zuerst einen Plan vor, den Sie freigeben."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Erwarten, dass `mercury run` nachfragt.** Standard ist `allow-all`; setzen Sie `--permissions auto` oder `ask-me` ([Doku](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**Geplante Aufgaben vergessen.** Laut [Berechtigungsdoku](https://mercuryagent.sh/docs/reference/permissions) laufen sie immer im Modus Allow All.",
          "**Undo als Backup behandeln.** Gesendete Nachrichten und gepushte Commits bleiben, Bots und Unteragenten sind nicht erfasst, und von einem Skript wie `python3 tidy.py` geänderte Dateien werden nicht wiederhergestellt ([Artikel](https://mercuryagent.sh/blog/undo-every-task)).",
          "**Bei der .dmg an der Warnung hängenbleiben.** Die macOS-Anleitung beschreibt „Dennoch öffnen“; die Installation per Terminal zeigt keine Abfrage."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Hersteller bleiben Ihre Daten auf Ihrem Rechner, und Telemetrie, die Sie nicht gewählt haben, gibt es nicht.**"
        ],
        items: [
          "Bei einem Cloud-Anbieter gehen Ihre Eingaben und die vom Agenten an das Modell gesendeten Inhalte an diesen Anbieter.",
          "Die [Datenschutzerklärung](https://mercuryagent.sh/privacy) betrifft die Handy- und Watch-Apps und sagt, Cosmic Stack erhebe nichts.",
          "Ein optionales [CAPTCHA-Plugin](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) kann Bildmodelle oder bezahlte Lösedienste nutzen; laut README nur im Rahmen der Regeln der jeweiligen Website.",
          "Ein offenes [Issue](https://github.com/cosmicstack-labs/mercury-agent/issues/317) wünscht signierte und notarisierte macOS-Builds.",
          "Laut [Berechtigungsdoku](https://mercuryagent.sh/docs/reference/permissions) ist der Auto-Modus keine Garantie. Shell-Sperrliste und Injection-Prüfungen sind Angaben des Herstellers."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Mercury Agent im Vergleich mit Alternativen",
        content: [
          "Diese Agenten-Werkzeuge stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Mercury Agent",
            "Wählen, wenn": "Sie wollen einen Agenten, der per Desktop, Terminal und Chat-Apps erreichbar ist",
            Preis: "Kostenlos; MIT"
          },
          {
            Werkzeug: "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Wählen, wenn": "Sie wollen einen persönlichen Agenten mit dauerhaftem Gedächtnis, der seine Fähigkeiten selbst verbessert",
            Preis: "Kostenlos; MIT"
          },
          {
            Werkzeug: "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Wählen, wenn": "Sie wollen ein Orchestrierungs-Framework für Agenten-Abläufe",
            Preis: "Kostenlos; MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Mercury Agent kostenlos?",
            a: "Der Code steht unter MIT-Lizenz und ist kostenlos. Ein Cloud-Anbieter berechnet die Nutzung, ein lokales Modell nicht."
          },
          {
            q: "Kann Mercury Agent Änderungen zurücknehmen?",
            a: "Ja, für Dateien und lokale Commits einer Aufgabe seit 1.5.7: mit `/undo` oder „Undo changes“. Gesendete Nachrichten und gepushte Commits bleiben bestehen."
          },
          {
            q: "Ist Mercury Agent sicher?",
            a: "Er hat Berechtigungsmodi und Undo, kann aber Befehle auf Ihrem Rechner ausführen, und am 1. Januar 2027 waren vier Meldungen zu Freigaben offen. Dies ist keine Sicherheitsberatung."
          },
          {
            q: "Gibt es eine Handy-App?",
            a: "Im Repository liegen native Apps für iPhone und Android, die Sie vorerst selbst bauen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Mercury Agent passt zu Nutzern, die einen selbst betriebenen Agenten mit Desktop-App, Undo und Wahl zwischen lokalen und Cloud-Modellen wollen.",
          "Bevor Sie Chat-Kanäle mit anderen nutzen, prüfen Sie die offenen Meldungen; die Desktop-Builds sind noch nicht codesigniert."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website von Mercury Agent](https://mercuryagent.sh/) — Produktbeschreibung und Aussage zur Telemetrie.",
          "[Download-Seite](https://mercuryagent.sh/download) — Installer und Hinweis zur Signatur.",
          "[README auf GitHub](https://github.com/cosmicstack-labs/mercury-agent) — Funktionen, Modelle und Berechtigungsmodi.",
          "[Release v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8) — Version und Datum.",
          "[Issue-Tracker](https://github.com/cosmicstack-labs/mercury-agent/issues) — Meldungen 317 und 373 bis 376.",
          "[Datenschutzerklärung](https://mercuryagent.sh/privacy) — Datenverarbeitung der Smartphone-Apps.",
          "[Release v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — Undo.",
          "[Berechtigungsdoku](https://mercuryagent.sh/docs/reference/permissions) — Modi und Prüfungen.",
          "[Headless-Läufe](https://mercuryagent.sh/docs/reference/headless-run) — `mercury run`.",
          "[Artikel zu Undo](https://mercuryagent.sh/blog/undo-every-task) — Funktionsweise und Grenzen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Hermes Agent im Überblick](/de/power-local-llm/hermes-agent-review) — ein weiterer selbst gehosteter persönlicher Agent.",
          "[OpenClaw im Überblick](/de/power-local-llm/openclaw-review) — Orchestrierung von Agenten.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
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
    title: "Mercury Agent Avis : annuler une tâche en une seule étape",
    seoTitle: "Mercury Agent Avis : annuler une tâche en une seule étape",
    intro: "[Mercury Agent](https://mercuryagent.sh/) est un agent IA personnel de Cosmic Stack sous licence MIT, qui tourne sur votre ordinateur et se pilote depuis une application de bureau, le terminal et des messageries. Cet avis couvre l’installation, les modèles locaux, les modes d’autorisation, l’annulation, les signalements ouverts et deux alternatives.",
    metaDescription: "Mercury Agent est un agent IA MIT gratuit sur votre ordinateur. Depuis la 1.5.7, une étape annule les fichiers modifiés par une tâche. Installation, modes.",
    twitterDescription: "Avis sur Mercury Agent : agent MIT sur votre ordinateur avec annulation en une étape, modèles locaux ou cloud et modes d’autorisation.",
    audience: "Les personnes qui veulent un agent permanent sur leur ordinateur et ont d’abord besoin des faits sur les autorisations, les modèles et les données.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mercury agent review",
    targetKeywords: [
      "mercury agent avis",
      "mercury agent ollama",
      "mercury agent sécurité",
      "télécharger mercury agent",
      "mercury desktop"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mercury Agent est un agent IA gratuit sous licence MIT sur votre ordinateur, capable d’annuler en une étape les fichiers modifiés et les commits locaux d’une tâche (depuis la 1.5.7).** Il fonctionne avec des modèles locaux ou cloud. Avant de l’utiliser dans un chat partagé, lisez les quatre signalements d’autorisation encore ouverts le 1er janvier 2027, ci-dessous.",
    quickAnswerTop: {
      fr: {
        question: "Mercury Agent fonctionne-t-il avec un modèle local ?",
        answer: "Oui, d’après le README : Ollama, LM Studio, Rapid-MLX sur Apple Silicon et les serveurs compatibles OpenAI, en plus des fournisseurs cloud.",
        bullets: [
          "Licence MIT ; Mercury Desktop pour macOS, Windows et Linux, plus un moteur en ligne de commande.",
          "Dernière version : [v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8), publiée le 30 décembre 2026.",
          "Annulation en une étape des fichiers et commits locaux d’une tâche, depuis la 1.5.7."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Mercury Agent",
        anchor: "before-you-install"
      },
      {
        label: "Obtenir Mercury Agent",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait Mercury Agent",
        anchor: "what-is"
      },
      {
        label: "Installer Mercury Agent",
        anchor: "setup"
      },
      {
        label: "Modèles et usage local",
        anchor: "models-and-local-use"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Mercury Agent est un agent open source sur votre ordinateur, qui utilise des modèles locaux ou cloud et peut annuler les changements de fichiers d’une tâche."
          },
          {
            type: "plain-terms",
            text: "Vous installez l’application de bureau ou le moteur en ligne de commande, choisissez un modèle et confiez des tâches. Il peut lire et modifier des fichiers et lancer des commandes, d’où l’importance des autorisations."
          }
        ],
        items: [
          "Gratuit, sous licence MIT ; développé par Cosmic Stack.",
          "Modèles locaux via Ollama, LM Studio, Rapid-MLX ou un serveur compatible OpenAI, ou fournisseurs cloud avec vos clés.",
          "Modes d’autorisation : Auto, Ask Me et Allow All.",
          "Annulation des fichiers modifiés, supprimés ou créés et des commits locaux depuis la 1.5.7."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé en pratique par PromptQuorum. Fondé sur le site, le dépôt, la documentation et le suivi des tickets, lus le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Mercury Agent",
        content: "**Lisez les signalements ouverts avant de laisser d’autres personnes écrire à votre Mercury.**",
        items: [
          "Signalements ouverts : un utilisateur de GitHub a déposé les tickets [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375), [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376) le 23 décembre 2026. Selon eux, les autorisations peuvent être contournées par des sous-agents, par Allow All activé depuis Signal, par des membres de groupes Signal et par des membres d’un canal qui approuvent leur propre demande.",
          "Situation au 1er janvier 2027 : les quatre tickets étaient ouverts et les demandes de correction [377](https://github.com/cosmicstack-labs/mercury-agent/pull/377), [382](https://github.com/cosmicstack-labs/mercury-agent/pull/382), [388](https://github.com/cosmicstack-labs/mercury-agent/pull/388) non intégrées. Les notes des versions 1.5.7 et 1.5.8 ne les citent pas.",
          "Tant qu’ils ne sont pas clos, ne partagez pas les canaux de Mercury avec des personnes à qui vous ne donneriez pas un shell sur votre machine.",
          "Premier lancement : selon la [page de téléchargement](https://mercuryagent.sh/download), l’application de bureau n’est pas signée, macOS et Windows affichent donc un avertissement.",
          "Applications mobiles : selon le README, les applications iPhone et Android ne sont pas encore dans les boutiques et doivent être compilées."
        ],
        note: "L’état des tickets peut changer ; vérifiez les pages liées."
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Mercury Agent",
        content: [
          "**Téléchargez Mercury Desktop, ou installez la version en ligne de commande en une ligne.** La page de téléchargement propose des fichiers .dmg, .exe, .msi, AppImage, .deb et .rpm. Sur un serveur, utilisez le script mercuryagent.sh/install.sh ou npm avec Node.js 22 ou plus récent."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[Site web](https://mercuryagent.sh)"
          },
          {
            "Élément": "Téléchargement",
            Lien: "[Téléchargement](https://mercuryagent.sh/download)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Documentation](https://mercuryagent.sh/docs)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité](https://mercuryagent.sh/privacy)"
          },
          {
            "Élément": "Code source",
            Lien: "[Code source](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "Élément": "Versions",
            Lien: "[Versions](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "Élément": "Licence",
            Lien: "[Licence](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        note: "L’application de bureau requiert macOS 11 ou plus récent (Apple Silicon ou Intel), Windows 10 ou 11 (x64) ou Linux (x64). La voie npm demande Node.js 22 ou plus. La RAM dépend du modèle local utilisé."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Critère",
          "Mercury Agent"
        ],
        rows: [
          {
            "Critère": "Version",
            "Mercury Agent": "v1.5.8"
          },
          {
            "Critère": "Dernière mise à jour",
            "Mercury Agent": "30 décembre 2026 (version v1.5.8)"
          },
          {
            "Critère": "Licence",
            "Mercury Agent": "MIT"
          },
          {
            "Critère": "Plateformes",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            "Critère": "Prix",
            "Mercury Agent": "Gratuit ; coût des modèles selon le fournisseur"
          },
          {
            "Critère": "Éditeur",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Ce que fait Mercury Agent",
        content: [
          "**Mercury Agent exécute des tâches sur des fichiers, des applications et des comptes, pas seulement du chat.** Le README cite fichiers, shell, git, web, Google Workspace, serveurs MCP, tâches planifiées, bots permanents et une mémoire locale appelée Second Brain.",
          "Depuis la [1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7), une étape annule ce qu’une tâche a fait : fichiers modifiés ou supprimés, nouveaux fichiers et dossiers, commits locaux. Un fichier que vous avez modifié ensuite n’est pas écrasé ([article de l’éditeur](https://mercuryagent.sh/blog/undo-every-task)).",
          "C’est un projet différent de [Mercury CLI](/fr/power-local-llm/mercury-cli-review), un agent de code en terminal au nom voisin."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer Mercury Agent",
        content: [
          "**L’ordre suit le README, la page de téléchargement et la documentation des autorisations.**"
        ],
        numberedItems: [
          "[Téléchargez Mercury Desktop](https://mercuryagent.sh/download) ; sur Mac, vous pouvez aussi lancer `curl -fsSL https://mercuryagent.sh/install-desktop.sh | sh` (lisez d’abord le script). Sur un serveur : `curl -fsSL https://mercuryagent.sh/install.sh | sh` ou `npm i -g @cosmicstack/mercury-agent`.",
          "Lancez `mercury` ou l’application ; l’assistant demande votre nom, celui de l’agent et le modèle.",
          "Pour un modèle local, choisissez Ollama Local, LM Studio, Rapid-MLX ou un serveur compatible OpenAI.",
          "Choisissez un mode d’autorisation ; la [documentation](https://mercuryagent.sh/docs/reference/permissions) conseille Ask Me pour un travail sensible. `/permissions` le change.",
          "Ajoutez des écrans : associez un téléphone avec `/server` ou reliez des messageries avec `mercury doctor`."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "Modèles et usage local",
        content: [
          "**Mercury est hybride : vous choisissez où tourne le modèle.** Avec un fournisseur cloud, vos demandes et les contenus envoyés au modèle par l’agent vont chez ce fournisseur."
        ],
        columns: [
          "Élément",
          "Selon le projet"
        ],
        rows: [
          {
            "Élément": "Modèles locaux",
            "Selon le projet": "Ollama, LM Studio, Rapid-MLX (Apple Silicon), serveurs compatibles OpenAI"
          },
          {
            "Élément": "Modèles cloud",
            "Selon le projet": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter et d’autres"
          },
          {
            "Élément": "Modes d’autorisation",
            "Selon le projet": "Auto (un modèle relecteur décide), Ask Me, Allow All"
          },
          {
            "Élément": "Stockage local",
            "Selon le projet": "Configuration, mémoire, discussions et clés dans ~/.mercury"
          },
          {
            "Élément": "Hébergement facultatif",
            "Selon le projet": "Mercury Cloud, service hébergé pour l’accès à distance"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**Annuler une tâche.** Tapez `/undo` dans le chat ou « Undo changes » dans Desktop ; `mercury undo list` liste les tâches au terminal.",
          "**Travailler dans un dépôt.** `mercury code .` ouvre le mode code.",
          "**Lancer une tâche dans un script.** `mercury run \"fix the failing test\" --permissions auto` ([doc headless](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**Rechercher avec des sources.** `/research` propose d’abord un plan que vous validez."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Croire que `mercury run` demandera.** Sa valeur par défaut est `allow-all` ; passez `--permissions auto` ou `ask-me` ([doc](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**Oublier les tâches planifiées.** La [documentation](https://mercuryagent.sh/docs/reference/permissions) indique qu’elles s’exécutent toujours en mode Allow All.",
          "**Prendre l’annulation pour une sauvegarde.** Les messages envoyés et commits poussés restent, bots et sous-agents ne sont pas couverts, et les fichiers modifiés par un script comme `python3 tidy.py` ne sont pas restaurés ([article](https://mercuryagent.sh/blog/undo-every-task)).",
          "**S’arrêter à l’avertissement du .dmg.** Le guide macOS décrit « Ouvrir quand même » ; l’installation par Terminal n’affiche pas d’invite."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon l’éditeur, vos données restent sur votre machine et aucune télémétrie n’est envoyée sans votre choix.**"
        ],
        items: [
          "Avec un fournisseur cloud, vos requêtes et les contenus envoyés au modèle vont à ce fournisseur.",
          "La [politique de confidentialité](https://mercuryagent.sh/privacy) porte sur les applications mobiles et montre et indique que Cosmic Stack ne collecte rien.",
          "Un [plugin CAPTCHA](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) facultatif peut utiliser des modèles de vision ou des services payants ; son README demande de respecter les conditions de chaque site.",
          "Un [ticket](https://github.com/cosmicstack-labs/mercury-agent/issues/317) ouvert demande des versions macOS signées et notariées.",
          "Selon la [documentation](https://mercuryagent.sh/docs/reference/permissions), le mode Auto n’est pas une garantie. La liste de commandes bloquées et les contrôles d’injection sont la description de l’éditeur."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Mercury Agent face aux alternatives",
        content: [
          "Ces outils agents figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Mercury Agent",
            "À choisir si": "Vous voulez un agent accessible depuis le bureau, le terminal et les messageries",
            Prix: "Gratuit ; MIT"
          },
          {
            Outil: "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent personnel à mémoire persistante qui améliore ses compétences",
            Prix: "Gratuit ; MIT"
          },
          {
            Outil: "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "À choisir si": "Vous voulez un cadre d’orchestration de flux d’agents",
            Prix: "Gratuit ; MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Mercury Agent est-il gratuit ?",
            a: "Le code est sous licence MIT et gratuit. Un fournisseur cloud facture l’usage ; un modèle local non."
          },
          {
            q: "Mercury Agent peut-il annuler ce qu’il a fait ?",
            a: "Oui, pour les fichiers et commits locaux d’une tâche depuis la 1.5.7 : `/undo` ou « Undo changes ». Les messages envoyés et commits poussés ne sont pas repris."
          },
          {
            q: "Mercury Agent est-il sûr ?",
            a: "Il offre des modes d’autorisation et l’annulation, mais peut lancer des commandes sur votre ordinateur, et quatre signalements d’autorisation étaient ouverts le 1er janvier 2027. Ceci n’est pas un conseil en sécurité."
          },
          {
            q: "Existe-t-il une application mobile ?",
            a: "Le dépôt contient des applications iPhone et Android natives, à compiler vous-même pour l’instant."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Mercury Agent convient à qui veut un agent auto-hébergé avec application de bureau, annulation et choix entre modèles locaux et cloud.",
          "Avant d’ouvrir des canaux de chat à d’autres, vérifiez les signalements ouverts ; les versions de bureau ne sont pas encore signées."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Mercury Agent](https://mercuryagent.sh/) — description et déclaration sur la télémétrie.",
          "[Page de téléchargement](https://mercuryagent.sh/download) — installateurs et note sur la signature.",
          "[README sur GitHub](https://github.com/cosmicstack-labs/mercury-agent) — fonctions, modèles et modes d’autorisation.",
          "[Version v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8) — numéro et date.",
          "[Suivi des tickets](https://github.com/cosmicstack-labs/mercury-agent/issues) — signalements 317 et 373 à 376.",
          "[Politique de confidentialité](https://mercuryagent.sh/privacy) — données des applications mobiles.",
          "[Version v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — annulation.",
          "[Documentation des autorisations](https://mercuryagent.sh/docs/reference/permissions) — modes et contrôles.",
          "[Exécutions headless](https://mercuryagent.sh/docs/reference/headless-run) — `mercury run`.",
          "[Article sur l’annulation](https://mercuryagent.sh/blog/undo-every-task) — fonctionnement et limites."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Fiche Hermes Agent](/fr/power-local-llm/hermes-agent-review) — un autre agent personnel auto-hébergé.",
          "[Fiche OpenClaw](/fr/power-local-llm/openclaw-review) — orchestration d’agents.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    title: "Mercury Agent Reseña: deshacer una tarea en un paso",
    seoTitle: "Mercury Agent Reseña: deshacer una tarea en un paso",
    intro: "[Mercury Agent](https://mercuryagent.sh/) es un agente de IA personal de Cosmic Stack con licencia MIT que se ejecuta en tu equipo y se usa desde una app de escritorio, el terminal y apps de chat. Esta reseña trata la instalación, los modelos locales, los modos de permisos, el deshacer, los avisos abiertos y dos alternativas.",
    metaDescription: "Mercury Agent es un agente de IA MIT gratuito en tu equipo. Desde la 1.5.7, un paso deshace los cambios de archivos de una tarea. Instalación y modos.",
    twitterDescription: "Reseña de Mercury Agent: agente MIT en tu equipo con deshacer en un paso, modelos locales o en la nube y modos de permisos.",
    audience: "Quien quiera un agente siempre activo en su ordenador y necesite antes los datos sobre permisos, modelos y privacidad.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mercury agent review",
    targetKeywords: [
      "mercury agent análisis",
      "mercury agent ollama",
      "mercury agent seguridad",
      "descargar mercury agent",
      "mercury desktop"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mercury Agent es un agente de IA gratuito con licencia MIT en tu propio equipo que puede deshacer en un paso los archivos cambiados y los commits locales de una tarea (desde la 1.5.7).** Funciona con modelos locales o en la nube. Antes de usarlo en un chat compartido, lee los cuatro avisos sobre permisos que seguían abiertos el 1 de enero de 2027, abajo.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Mercury Agent con un modelo local?",
        answer: "Sí, según el README: Ollama, LM Studio, Rapid-MLX en Apple Silicon y servidores compatibles con OpenAI, además de proveedores en la nube.",
        bullets: [
          "Licencia MIT; Mercury Desktop para macOS, Windows y Linux y un motor de línea de comandos.",
          "Última versión: [v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8), publicada el 30 de diciembre de 2026.",
          "Deshacer en un paso archivos y commits locales de una tarea, desde la 1.5.7."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Mercury Agent",
        anchor: "before-you-install"
      },
      {
        label: "Conseguir Mercury Agent",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace Mercury Agent",
        anchor: "what-is"
      },
      {
        label: "Cómo instalar Mercury Agent",
        anchor: "setup"
      },
      {
        label: "Modelos y uso local",
        anchor: "models-and-local-use"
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
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Mercury Agent es un agente de código abierto en tu equipo que usa modelos locales o en la nube y puede deshacer los cambios de archivos de una tarea."
          },
          {
            type: "plain-terms",
            text: "Instalas la app de escritorio o el motor de línea de comandos, eliges un modelo y le das tareas. Puede leer y cambiar archivos y ejecutar comandos, así que los permisos importan."
          }
        ],
        items: [
          "Gratuito y con licencia MIT; desarrollado por Cosmic Stack.",
          "Modelos locales con Ollama, LM Studio, Rapid-MLX o un servidor compatible con OpenAI, o proveedores en la nube con tus claves.",
          "Modos de permisos: Auto, Ask Me y Allow All.",
          "Deshacer de archivos editados, borrados o creados y de commits locales desde la 1.5.7."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no lo ha probado en la práctica. Basado en la web, el repositorio, la documentación y el registro de incidencias, leídos el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Mercury Agent",
        content: "**Lee los avisos abiertos antes de dejar que otras personas escriban a tu Mercury.**",
        items: [
          "Avisos abiertos: un usuario de GitHub registró las incidencias [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375), [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376) el 23 de diciembre de 2026. Según ellas, los permisos se pueden saltar mediante subagentes, con Allow All activado desde Signal, por miembros de grupos de Signal y por miembros de un canal que aprueban su propia petición.",
          "Estado a 1 de enero de 2027: las cuatro incidencias seguían abiertas y las correcciones [377](https://github.com/cosmicstack-labs/mercury-agent/pull/377), [382](https://github.com/cosmicstack-labs/mercury-agent/pull/382), [388](https://github.com/cosmicstack-labs/mercury-agent/pull/388) no estaban integradas. Las notas de las versiones 1.5.7 y 1.5.8 no las mencionan.",
          "Hasta que se cierren, no compartas los canales de Mercury con personas a las que no darías una shell en tu equipo.",
          "Primer arranque: según la [página de descarga](https://mercuryagent.sh/download), la app de escritorio no está firmada, por lo que macOS y Windows muestran un aviso.",
          "Apps móviles: según el README, las apps de iPhone y Android aún no están en las tiendas y hay que compilarlas."
        ],
        note: "El estado de las incidencias puede cambiar; revisa las páginas enlazadas."
      },
      getIt: {
        id: "get-it",
        title: "Conseguir Mercury Agent",
        content: [
          "**Descarga Mercury Desktop o instala la versión de línea de comandos con una sola línea.** La página de descarga ofrece archivos .dmg, .exe, .msi, AppImage, .deb y .rpm. En un servidor puedes usar el script mercuryagent.sh/install.sh o npm con Node.js 22 o posterior."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[Sitio web](https://mercuryagent.sh)"
          },
          {
            Elemento: "Descarga",
            Enlace: "[Descarga](https://mercuryagent.sh/download)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Documentación](https://mercuryagent.sh/docs)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad](https://mercuryagent.sh/privacy)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Código fuente](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[Versiones](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            Elemento: "Licencia",
            Enlace: "[Licencia](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        note: "El escritorio requiere macOS 11 o posterior (Apple Silicon o Intel), Windows 10 u 11 (x64) o Linux (x64). La vía npm pide Node.js 22 o posterior. La RAM depende del modelo local."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Mercury Agent"
        ],
        rows: [
          {
            Atributo: "Versión",
            "Mercury Agent": "v1.5.8"
          },
          {
            Atributo: "Última actualización",
            "Mercury Agent": "30 de diciembre de 2026 (versión v1.5.8)"
          },
          {
            Atributo: "Licencia",
            "Mercury Agent": "MIT"
          },
          {
            Atributo: "Plataformas",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            Atributo: "Precio",
            "Mercury Agent": "Gratis; el coste del modelo depende del proveedor"
          },
          {
            Atributo: "Desarrollador",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Qué hace Mercury Agent",
        content: [
          "**Mercury Agent realiza tareas sobre archivos, apps y cuentas, no solo chat.** El README cita archivos, shell, git, web, Google Workspace, servidores MCP, tareas programadas, bots permanentes y una memoria local llamada Second Brain.",
          "Desde la [1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7), un paso deshace lo que hizo una tarea: archivos editados o borrados, archivos y carpetas nuevos y commits locales. Un archivo que cambiaste después no se sobrescribe ([artículo del fabricante](https://mercuryagent.sh/blog/undo-every-task)).",
          "Es un proyecto distinto de [Mercury CLI](/es/power-local-llm/mercury-cli-review), un agente de código en terminal con un nombre parecido."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Mercury Agent",
        content: [
          "**El orden sigue el README, la página de descarga y la documentación de permisos.**"
        ],
        numberedItems: [
          "[Descarga Mercury Desktop](https://mercuryagent.sh/download); en Mac también puedes ejecutar `curl -fsSL https://mercuryagent.sh/install-desktop.sh | sh` (lee antes el script). En un servidor: `curl -fsSL https://mercuryagent.sh/install.sh | sh` o `npm i -g @cosmicstack/mercury-agent`.",
          "Inicia `mercury` o la app; el asistente pide tu nombre, el del agente y el modelo.",
          "Para un modelo local elige Ollama Local, LM Studio, Rapid-MLX o un servidor compatible con OpenAI.",
          "Elige un modo de permisos; la [documentación](https://mercuryagent.sh/docs/reference/permissions) aconseja Ask Me para trabajo delicado. `/permissions` lo cambia.",
          "Añade pantallas: empareja el móvil con `/server` o conecta apps de chat con `mercury doctor`."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "Modelos y uso local",
        content: [
          "**Mercury es híbrido: tú decides dónde se ejecuta el modelo.** Con un proveedor en la nube, tus peticiones y el contenido que el agente envía al modelo van a ese proveedor."
        ],
        columns: [
          "Elemento",
          "Según el proyecto"
        ],
        rows: [
          {
            Elemento: "Modelos locales",
            "Según el proyecto": "Ollama, LM Studio, Rapid-MLX (Apple Silicon), servidores compatibles con OpenAI"
          },
          {
            Elemento: "Modelos en la nube",
            "Según el proyecto": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter y otros"
          },
          {
            Elemento: "Modos de permisos",
            "Según el proyecto": "Auto (decide un modelo revisor), Ask Me, Allow All"
          },
          {
            Elemento: "Almacenamiento local",
            "Según el proyecto": "Configuración, memoria, chats y claves en ~/.mercury"
          },
          {
            Elemento: "Alojamiento opcional",
            "Según el proyecto": "Mercury Cloud, servicio alojado para acceso remoto"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Deshacer una tarea.** Escribe `/undo` en el chat o usa «Undo changes» en Desktop; `mercury undo list` muestra las tareas en el terminal.",
          "**Trabajar en un repositorio.** `mercury code .` abre el modo de código.",
          "**Ejecutar una tarea en un script.** `mercury run \"fix the failing test\" --permissions auto` ([doc headless](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**Investigar con fuentes.** `/research` propone primero un plan que tú apruebas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Esperar que `mercury run` pregunte.** Por defecto usa `allow-all`; indica `--permissions auto` o `ask-me` ([doc](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**Olvidar las tareas programadas.** La [documentación](https://mercuryagent.sh/docs/reference/permissions) dice que siempre se ejecutan en modo Allow All.",
          "**Usar el deshacer como copia de seguridad.** Los mensajes enviados y commits publicados permanecen, bots y subagentes no están cubiertos y los archivos cambiados por un script como `python3 tidy.py` no se restauran ([artículo](https://mercuryagent.sh/blog/undo-every-task)).",
          "**Quedarse en el aviso del .dmg.** La guía de macOS describe «Abrir igualmente»; la instalación por Terminal no muestra aviso."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según el fabricante, tus datos se quedan en tu equipo y no se envía telemetría que no hayas elegido.**"
        ],
        items: [
          "Con un proveedor en la nube, tus mensajes y el contenido que el agente envía al modelo van a ese proveedor.",
          "La [política de privacidad](https://mercuryagent.sh/privacy) cubre las apps de móvil y reloj y dice que Cosmic Stack no recopila nada.",
          "Un [plugin CAPTCHA](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) opcional puede usar modelos de visión o servicios de pago; su README pide respetar los términos de cada sitio.",
          "Una [incidencia](https://github.com/cosmicstack-labs/mercury-agent/issues/317) abierta pide compilaciones de macOS firmadas y notarizadas.",
          "Según la [documentación](https://mercuryagent.sh/docs/reference/permissions), el modo Auto no es una garantía. La lista de comandos bloqueados y los controles de inyección son la descripción del fabricante."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Mercury Agent frente a las alternativas",
        content: [
          "Estas herramientas de agentes también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Mercury Agent",
            "Elígela si": "Quieres un agente accesible desde escritorio, terminal y apps de chat",
            Precio: "Gratis; MIT"
          },
          {
            Herramienta: "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela si": "Quieres un agente personal con memoria persistente que mejora sus habilidades",
            Precio: "Gratis; MIT"
          },
          {
            Herramienta: "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Elígela si": "Quieres un marco de orquestación para flujos de agentes",
            Precio: "Gratis; MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Mercury Agent es gratuito?",
            a: "El código tiene licencia MIT y es gratuito. Un proveedor en la nube cobra el uso; un modelo local no."
          },
          {
            q: "¿Puede Mercury Agent deshacer lo que hizo?",
            a: "Sí, archivos y commits locales de una tarea desde la 1.5.7: con `/undo` o «Undo changes». Los mensajes enviados y commits publicados no se recuperan."
          },
          {
            q: "¿Es seguro Mercury Agent?",
            a: "Tiene modos de permisos y deshacer, pero puede ejecutar comandos en tu equipo, y el 1 de enero de 2027 había cuatro avisos de permisos abiertos. Esto no es asesoramiento de seguridad."
          },
          {
            q: "¿Hay app móvil?",
            a: "El repositorio incluye apps nativas para iPhone y Android que, por ahora, se compilan uno mismo."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Mercury Agent encaja con quien quiere un agente propio con app de escritorio, deshacer y elección entre modelos locales y en la nube.",
          "Antes de abrir canales de chat a otros, revisa los avisos abiertos; las compilaciones de escritorio aún no están firmadas."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de Mercury Agent](https://mercuryagent.sh/) — descripción y declaración sobre telemetría.",
          "[Página de descarga](https://mercuryagent.sh/download) — instaladores y nota sobre la firma.",
          "[README en GitHub](https://github.com/cosmicstack-labs/mercury-agent) — funciones, modelos y modos de permisos.",
          "[Versión v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8) — número y fecha.",
          "[Registro de incidencias](https://github.com/cosmicstack-labs/mercury-agent/issues) — avisos 317 y 373 a 376.",
          "[Política de privacidad](https://mercuryagent.sh/privacy) — datos de las apps móviles.",
          "[Versión v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — deshacer.",
          "[Documentación de permisos](https://mercuryagent.sh/docs/reference/permissions) — modos y controles.",
          "[Ejecuciones headless](https://mercuryagent.sh/docs/reference/headless-run) — `mercury run`.",
          "[Artículo sobre deshacer](https://mercuryagent.sh/blog/undo-every-task) — funcionamiento y límites."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Hermes Agent](/es/power-local-llm/hermes-agent-review) — otro agente personal autoalojado.",
          "[Análisis de OpenClaw](/es/power-local-llm/openclaw-review) — orquestación de agentes.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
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
    title: "Mercury Agent Análise: desfazer uma tarefa em um passo",
    seoTitle: "Mercury Agent Análise: desfazer uma tarefa em um passo",
    intro: "[Mercury Agent](https://mercuryagent.sh/) é um agente de IA pessoal da Cosmic Stack com licença MIT que roda no seu computador e é usado por um app de desktop, pelo terminal e por apps de mensagens. Esta análise aborda instalação, modelos locais, modos de permissão, desfazer, os relatos abertos e duas alternativas.",
    metaDescription: "Mercury Agent é um agente de IA MIT grátis no seu computador. Desde a 1.5.7, um passo desfaz as mudanças de arquivos de uma tarefa. Instalação e modos.",
    twitterDescription: "Análise do Mercury Agent: agente MIT no seu computador com desfazer em um passo, modelos locais ou em nuvem e modos de permissão.",
    audience: "Quem quer um agente sempre ativo no próprio computador e precisa antes dos fatos sobre permissões, modelos e dados.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mercury agent review",
    targetKeywords: [
      "mercury agent análise",
      "mercury agent ollama",
      "mercury agent segurança",
      "baixar mercury agent",
      "mercury desktop"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mercury Agent é um agente de IA grátis com licença MIT no seu próprio computador que consegue desfazer em um passo os arquivos alterados e os commits locais de uma tarefa (desde a 1.5.7).** Funciona com modelos locais ou em nuvem. Antes de usá-lo em um chat compartilhado, leia os quatro relatos sobre permissões ainda abertos em 1 de janeiro de 2027, abaixo.",
    quickAnswerTop: {
      pt: {
        question: "O Mercury Agent funciona com um modelo local?",
        answer: "Sim, segundo o README: Ollama, LM Studio, Rapid-MLX no Apple Silicon e servidores compatíveis com OpenAI, além de provedores em nuvem.",
        bullets: [
          "Licença MIT; Mercury Desktop para macOS, Windows e Linux e um runtime de linha de comando.",
          "Versão mais recente: [v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8), publicada em 30 de dezembro de 2026.",
          "Desfazer em um passo arquivos e commits locais de uma tarefa, desde a 1.5.7."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Mercury Agent",
        anchor: "before-you-install"
      },
      {
        label: "Obter o Mercury Agent",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o Mercury Agent faz",
        anchor: "what-is"
      },
      {
        label: "Como instalar o Mercury Agent",
        anchor: "setup"
      },
      {
        label: "Modelos e uso local",
        anchor: "models-and-local-use"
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
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Mercury Agent é um agente de código aberto no seu computador que usa modelos locais ou em nuvem e pode desfazer as mudanças de arquivos de uma tarefa."
          },
          {
            type: "plain-terms",
            text: "Você instala o app de desktop ou o runtime de linha de comando, escolhe um modelo e passa tarefas. Ele pode ler e alterar arquivos e executar comandos, por isso as permissões importam."
          }
        ],
        items: [
          "Grátis e com licença MIT; desenvolvido pela Cosmic Stack.",
          "Modelos locais com Ollama, LM Studio, Rapid-MLX ou servidor compatível com OpenAI, ou provedores em nuvem com suas chaves.",
          "Modos de permissão: Auto, Ask Me e Allow All.",
          "Desfazer arquivos editados, apagados ou criados e commits locais desde a 1.5.7."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática pela PromptQuorum. Baseado no site, no repositório, na documentação e no registro de issues, lidos em 1 de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Mercury Agent",
        content: "**Leia os relatos abertos antes de deixar outras pessoas enviarem mensagens ao seu Mercury.**",
        items: [
          "Relatos abertos: um usuário do GitHub abriu as issues [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375), [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376) em 23 de dezembro de 2026. Segundo elas, as aprovações podem ser contornadas por subagentes, por Allow All ativado pelo Signal, por membros de grupos do Signal e por membros de canal que aprovam o próprio pedido.",
          "Situação em 1 de janeiro de 2027: as quatro issues estavam abertas e as correções [377](https://github.com/cosmicstack-labs/mercury-agent/pull/377), [382](https://github.com/cosmicstack-labs/mercury-agent/pull/382), [388](https://github.com/cosmicstack-labs/mercury-agent/pull/388) não tinham sido incorporadas. As notas das versões 1.5.7 e 1.5.8 não as citam.",
          "Até que sejam fechadas, não compartilhe os canais do Mercury com pessoas a quem você não daria um shell no seu computador.",
          "Primeira abertura: segundo a [página de download](https://mercuryagent.sh/download), o app de desktop não é assinado, então macOS e Windows mostram um aviso.",
          "Apps de celular: segundo o README, os apps de iPhone e Android ainda não estão nas lojas e precisam ser compilados."
        ],
        note: "O status das issues pode mudar; confira as páginas vinculadas."
      },
      getIt: {
        id: "get-it",
        title: "Obter o Mercury Agent",
        content: [
          "**Baixe o Mercury Desktop ou instale a versão de linha de comando com uma linha.** A página de download oferece arquivos .dmg, .exe, .msi, AppImage, .deb e .rpm. Em um servidor, use o script mercuryagent.sh/install.sh ou npm com Node.js 22 ou mais recente."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[Site](https://mercuryagent.sh)"
          },
          {
            Item: "Download",
            Link: "[Download](https://mercuryagent.sh/download)"
          },
          {
            Item: "Documentação",
            Link: "[Documentação](https://mercuryagent.sh/docs)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade](https://mercuryagent.sh/privacy)"
          },
          {
            Item: "Código-fonte",
            Link: "[Código-fonte](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            Item: "Versões",
            Link: "[Versões](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            Item: "Licença",
            Link: "[Licença](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        note: "O desktop exige macOS 11 ou posterior (Apple Silicon ou Intel), Windows 10 ou 11 (x64) ou Linux (x64). A via npm pede Node.js 22 ou mais novo. A RAM depende do modelo local."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Mercury Agent"
        ],
        rows: [
          {
            Atributo: "Versão",
            "Mercury Agent": "v1.5.8"
          },
          {
            Atributo: "Última atualização",
            "Mercury Agent": "30 de dezembro de 2026 (versão v1.5.8)"
          },
          {
            Atributo: "Licença",
            "Mercury Agent": "MIT"
          },
          {
            Atributo: "Plataformas",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            Atributo: "Preço",
            "Mercury Agent": "Grátis; o custo do modelo depende do provedor"
          },
          {
            Atributo: "Desenvolvedor",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "O que o Mercury Agent faz",
        content: [
          "**Mercury Agent executa tarefas em arquivos, apps e contas, não apenas conversa.** O README cita arquivos, shell, git, web, Google Workspace, servidores MCP, tarefas agendadas, bots permanentes e uma memória local chamada Second Brain.",
          "Desde a [1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7), um passo desfaz o que uma tarefa fez: arquivos editados ou apagados, novos arquivos e pastas e commits locais. Um arquivo que você mudou depois não é sobrescrito ([artigo do fabricante](https://mercuryagent.sh/blog/undo-every-task)).",
          "É um projeto diferente do [Mercury CLI](/pt/power-local-llm/mercury-cli-review), um agente de código em terminal com nome parecido."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar o Mercury Agent",
        content: [
          "**A ordem segue o README, a página de download e a documentação de permissões.**"
        ],
        numberedItems: [
          "[Baixe o Mercury Desktop](https://mercuryagent.sh/download); no Mac você também pode rodar `curl -fsSL https://mercuryagent.sh/install-desktop.sh | sh` (leia o script antes). Em servidor: `curl -fsSL https://mercuryagent.sh/install.sh | sh` ou `npm i -g @cosmicstack/mercury-agent`.",
          "Rode `mercury` ou abra o app; o assistente pede seu nome, o nome do agente e o modelo.",
          "Para modelo local, escolha Ollama Local, LM Studio, Rapid-MLX ou um servidor compatível com OpenAI.",
          "Escolha um modo de permissão; a [documentação](https://mercuryagent.sh/docs/reference/permissions) recomenda Ask Me para trabalhos delicados. `/permissions` o altera.",
          "Adicione telas: pareie o celular com `/server` ou conecte apps de mensagens com `mercury doctor`."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "Modelos e uso local",
        content: [
          "**O Mercury é híbrido: você escolhe onde o modelo roda.** Com um provedor em nuvem, seus pedidos e o conteúdo que o agente envia ao modelo vão para esse provedor."
        ],
        columns: [
          "Item",
          "Segundo o projeto"
        ],
        rows: [
          {
            Item: "Modelos locais",
            "Segundo o projeto": "Ollama, LM Studio, Rapid-MLX (Apple Silicon), servidores compatíveis com OpenAI"
          },
          {
            Item: "Modelos em nuvem",
            "Segundo o projeto": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter e outros"
          },
          {
            Item: "Modos de permissão",
            "Segundo o projeto": "Auto (um modelo revisor decide), Ask Me, Allow All"
          },
          {
            Item: "Armazenamento local",
            "Segundo o projeto": "Configuração, memória, conversas e chaves em ~/.mercury"
          },
          {
            Item: "Hospedagem opcional",
            "Segundo o projeto": "Mercury Cloud, serviço hospedado para acesso remoto"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Desfazer uma tarefa.** Digite `/undo` no chat ou use \"Undo changes\" no Desktop; `mercury undo list` lista as tarefas no terminal.",
          "**Trabalhar em um repositório.** `mercury code .` abre o modo de código.",
          "**Rodar uma tarefa em script.** `mercury run \"fix the failing test\" --permissions auto` ([doc headless](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**Pesquisar com fontes.** `/research` propõe primeiro um plano que você aprova."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar que o `mercury run` pergunte.** O padrão é `allow-all`; use `--permissions auto` ou `ask-me` ([doc](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**Esquecer as tarefas agendadas.** A [documentação](https://mercuryagent.sh/docs/reference/permissions) diz que elas sempre rodam no modo Allow All.",
          "**Tratar o desfazer como backup.** Mensagens enviadas e commits enviados ao remoto permanecem, bots e subagentes não são cobertos e arquivos alterados por um script como `python3 tidy.py` não são restaurados ([artigo](https://mercuryagent.sh/blog/undo-every-task)).",
          "**Parar no aviso do .dmg.** O guia de macOS descreve \"Abrir Mesmo Assim\"; a instalação pelo Terminal não mostra aviso."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo o fabricante, seus dados ficam no seu computador e não há telemetria que você não tenha escolhido.**"
        ],
        items: [
          "Com um provedor em nuvem, suas mensagens e o conteúdo que o agente envia ao modelo vão para esse provedor.",
          "A [política de privacidade](https://mercuryagent.sh/privacy) trata dos apps de celular e relógio e diz que a Cosmic Stack não coleta nada.",
          "Um [plugin de CAPTCHA](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) opcional pode usar modelos de visão ou serviços pagos; o README pede que se respeitem os termos de cada site.",
          "Uma [issue](https://github.com/cosmicstack-labs/mercury-agent/issues/317) aberta pede builds de macOS assinados e notarizados.",
          "Segundo a [documentação](https://mercuryagent.sh/docs/reference/permissions), o modo Auto não é garantia. A lista de comandos bloqueados e as verificações de injeção são a descrição do fabricante."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Mercury Agent x alternativas",
        content: [
          "Estas ferramentas de agentes também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Mercury Agent",
            "Escolha quando": "Você quer um agente acessível por desktop, terminal e apps de mensagem",
            "Preço": "Grátis; MIT"
          },
          {
            Ferramenta: "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha quando": "Você quer um agente pessoal com memória persistente que melhora as próprias habilidades",
            "Preço": "Grátis; MIT"
          },
          {
            Ferramenta: "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Escolha quando": "Você quer um framework de orquestração de fluxos de agentes",
            "Preço": "Grátis; MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Mercury Agent é grátis?",
            a: "O código tem licença MIT e é grátis. Um provedor em nuvem cobra pelo uso; um modelo local não."
          },
          {
            q: "O Mercury Agent consegue desfazer o que fez?",
            a: "Sim, arquivos e commits locais de uma tarefa desde a 1.5.7: com `/undo` ou \"Undo changes\". Mensagens e commits já enviados não voltam."
          },
          {
            q: "O Mercury Agent é seguro?",
            a: "Tem modos de permissão e desfazer, mas pode executar comandos no seu computador, e em 1 de janeiro de 2027 havia quatro relatos de permissão abertos. Isto não é consultoria de segurança."
          },
          {
            q: "Existe app de celular?",
            a: "O repositório tem apps nativos para iPhone e Android que, por enquanto, você mesmo compila."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "Mercury Agent serve a quem quer um agente próprio com app de desktop, desfazer e escolha entre modelos locais e em nuvem.",
          "Antes de abrir canais de chat a outras pessoas, confira os relatos abertos; os builds de desktop ainda não são assinados."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Mercury Agent](https://mercuryagent.sh/) — descrição e declaração sobre telemetria.",
          "[Página de download](https://mercuryagent.sh/download) — instaladores e nota sobre assinatura.",
          "[README no GitHub](https://github.com/cosmicstack-labs/mercury-agent) — recursos, modelos e modos de permissão.",
          "[Versão v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8) — número e data.",
          "[Registro de problemas](https://github.com/cosmicstack-labs/mercury-agent/issues) — relatos 317 e 373 a 376.",
          "[Política de privacidade](https://mercuryagent.sh/privacy) — dados dos apps de celular.",
          "[Versão v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — desfazer.",
          "[Documentação de permissões](https://mercuryagent.sh/docs/reference/permissions) — modos e verificações.",
          "[Execuções headless](https://mercuryagent.sh/docs/reference/headless-run) — `mercury run`.",
          "[Artigo sobre desfazer](https://mercuryagent.sh/blog/undo-every-task) — funcionamento e limites."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review) — outro agente pessoal auto-hospedado.",
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — orquestração de agentes.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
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
    title: "Mercury Agentレビュー：作業を一括で元に戻せる",
    seoTitle: "Mercury Agentレビュー：作業を一括で元に戻せる",
    intro: "[Mercury Agent](https://mercuryagent.sh/)はCosmic StackのMITライセンス個人向けAIエージェントで、自分のPCで動き、デスクトップアプリ、ターミナル、チャットアプリから使えます。このレビューでは導入、ローカルモデル、権限モード、取り消し機能、未解決の報告、2つの代替を扱います。",
    metaDescription: "Mercury Agentは自分のPCで動く無料のMIT製AIエージェント。1.5.7から、タスクが変えたファイルを一度の操作で元に戻せます。導入手順と権限モードも解説します。",
    twitterDescription: "Mercury Agentレビュー：自分のPCで動くMITのAIエージェント。一括で元に戻せる機能、ローカル／クラウドのモデル、権限モードを解説します。",
    audience: "自分のPCで常時動くエージェントを使いたく、まず権限・モデル・データの扱いを知りたい人。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mercury agent review",
    targetKeywords: [
      "mercury agent レビュー",
      "mercury agent ollama",
      "mercury agent 安全性",
      "mercury agent ダウンロード",
      "mercury desktop"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mercury Agentは自分のPCで動くMITライセンスの無料AIエージェントで、タスクが変更したファイルとローカルコミットを一度の操作で元に戻せます（1.5.7以降）。** ローカルでもクラウドのモデルでも使えます。共有チャットで使う前に、2027年1月1日時点で未解決だった権限に関する4件の報告（下記）を読んでください。",
    quickAnswerTop: {
      ja: {
        question: "Mercury Agentはローカルモデルで動きますか？",
        answer: "はい。READMEによると、Ollama、LM Studio、Apple SiliconのRapid-MLX、OpenAI互換サーバーに対応し、クラウドのプロバイダーも使えます。",
        bullets: [
          "MITライセンス。macOS、Windows、Linux向けのMercury Desktopとコマンドライン版があります。",
          "最新版：[v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8)（2026年12月30日公開）。",
          "タスクのファイル変更とローカルコミットを一括で元に戻せます（1.5.7以降）。"
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Mercury Agentをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Mercury Agentの入手方法",
        anchor: "get-it"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "Mercury Agentでできること",
        anchor: "what-is"
      },
      {
        label: "Mercury Agentの導入手順",
        anchor: "setup"
      },
      {
        label: "モデルとローカル利用",
        anchor: "models-and-local-use"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制限",
        anchor: "privacy"
      },
      {
        label: "代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "評価",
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
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Mercury Agentは自分のPCで動くオープンソースのエージェントで、ローカルかクラウドのモデルを使い、タスクのファイル変更を元に戻せます。"
          },
          {
            type: "plain-terms",
            text: "デスクトップアプリかコマンドライン版を入れ、モデルを選んで作業を頼みます。ファイルの読み書きやコマンド実行ができるため、権限設定が重要です。"
          }
        ],
        items: [
          "無料でMITライセンス。開発はCosmic Stack。",
          "Ollama、LM Studio、Rapid-MLX、OpenAI互換サーバーのローカルモデル、または自分のキーで使うクラウド。",
          "権限モードはAuto、Ask Me、Allow All。",
          "1.5.7以降、編集・削除・作成されたファイルとローカルコミットを取り消せます。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumによる実機テストは行っていません。2027年1月1日に読んだ公式サイト、リポジトリ、ドキュメント、Issueに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Mercury Agentをインストールする前に",
        content: "**他の人がMercuryにメッセージを送れるようにする前に、未解決の報告を読んでください。**",
        items: [
          "未解決の報告：GitHubの利用者が2026年12月23日にIssue [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375), [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376) を登録しました。サブエージェント、SignalからのAllow All設定、Signalグループのメンバー、自分の要求を自分で承認するチャンネルメンバーによって承認を回避できるという内容です。",
          "2027年1月1日時点：4件とも未解決で、修正のプルリクエスト [377](https://github.com/cosmicstack-labs/mercury-agent/pull/377), [382](https://github.com/cosmicstack-labs/mercury-agent/pull/382), [388](https://github.com/cosmicstack-labs/mercury-agent/pull/388) は取り込まれていません。1.5.7と1.5.8のリリースノートはこれらに触れていません。",
          "解決するまで、自分のPCのシェルを渡さない相手とはMercuryのチャットを共有しないでください。",
          "初回起動：[ダウンロードページ](https://mercuryagent.sh/download)によるとデスクトップアプリは未署名のため、macOSとWindowsで警告が出ます。",
          "スマホアプリ：READMEによるとiPhoneとAndroidのアプリはストア未公開で、ソースからビルドします。"
        ],
        note: "Issueの状況は変わることがあります。リンク先を確認してください。"
      },
      getIt: {
        id: "get-it",
        title: "Mercury Agentの入手方法",
        content: [
          "**Mercury Desktopをダウンロードするか、1行のコマンドでコマンドライン版を導入します。**ダウンロードページには.dmg、.exe、.msi、AppImage、.deb、.rpmがあります。サーバーではmercuryagent.sh/install.shのスクリプトか、Node.js 22以降のnpmを使えます。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://mercuryagent.sh)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロード](https://mercuryagent.sh/download)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://mercuryagent.sh/docs)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://mercuryagent.sh/privacy)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        note: "デスクトップ版はmacOS 11以降（Apple SiliconまたはIntel）、Windows 10/11（x64）、Linux（x64）が必要です。npm版はNode.js 22以降。必要なRAMは使うローカルモデルによります。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "Mercury Agent"
        ],
        rows: [
          {
            "項目": "バージョン",
            "Mercury Agent": "v1.5.8"
          },
          {
            "項目": "最終更新",
            "Mercury Agent": "2026年12月30日（リリースv1.5.8）"
          },
          {
            "項目": "ライセンス",
            "Mercury Agent": "MIT"
          },
          {
            "項目": "対応環境",
            "Mercury Agent": "macOS、Windows、Linux"
          },
          {
            "項目": "価格",
            "Mercury Agent": "無料（モデル費用は提供元による）"
          },
          {
            "項目": "開発元",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Mercury Agentでできること",
        content: [
          "**Mercury Agentは会話だけでなく、ファイル、アプリ、アカウントの作業をこなします。** READMEはファイル、シェル、git、ウェブ、Google Workspace、MCPサーバー、定期タスク、常駐ボット、Second Brainというローカルの記憶を挙げています。",
          "[1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7)以降、タスクが行ったこと（編集・削除されたファイル、新しいファイルやフォルダー、ローカルコミット）を一度で取り消せます。その後に自分で変えたファイルは上書きされません（[開発元の記事](https://mercuryagent.sh/blog/undo-every-task)）。",
          "似た名前のターミナル用コーディングエージェント[Mercury CLI](/ja/power-local-llm/mercury-cli-review)とは別のプロジェクトです。"
        ]
      },
      setup: {
        id: "setup",
        title: "Mercury Agentの導入手順",
        content: [
          "**順番はREADME、ダウンロードページ、権限ドキュメントに従っています。**"
        ],
        numberedItems: [
          "[Mercury Desktopをダウンロード](https://mercuryagent.sh/download)します。Macでは`curl -fsSL https://mercuryagent.sh/install-desktop.sh | sh`（先にスクリプトの内容を確認）でも入ります。サーバーでは `curl -fsSL https://mercuryagent.sh/install.sh | sh` か `npm i -g @cosmicstack/mercury-agent`。",
          "`mercury` を実行するかアプリを開くと、名前、エージェント名、モデルを尋ねられます。",
          "ローカルモデルを使うならOllama Local、LM Studio、Rapid-MLX、OpenAI互換サーバーを選びます。",
          "権限モードを選びます。重要な作業には[ドキュメント](https://mercuryagent.sh/docs/reference/permissions)がAsk Meを勧めています。`/permissions` で変更できます。",
          "画面を追加：`/server` でスマホをペアリングし、`mercury doctor` でチャットアプリを接続します。"
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "モデルとローカル利用",
        content: [
          "**Mercuryはハイブリッド型で、モデルの実行場所は利用者が選びます。**クラウド提供元を使う場合、依頼内容とエージェントがモデルに送る内容はその提供元に渡ります。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明"
        ],
        rows: [
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "Ollama、LM Studio、Rapid-MLX（Apple Silicon）、OpenAI互換サーバー"
          },
          {
            "項目": "クラウドモデル",
            "プロジェクトの説明": "Anthropic、OpenAI、Gemini、DeepSeek、Bedrock、OpenRouterなど"
          },
          {
            "項目": "権限モード",
            "プロジェクトの説明": "Auto（審査用モデルが判断）、Ask Me、Allow All"
          },
          {
            "項目": "ローカル保存",
            "プロジェクトの説明": "設定、記憶、会話、キーは~/.mercury"
          },
          {
            "項目": "任意のホスティング",
            "プロジェクトの説明": "遠隔アクセス用の提供型サービスMercury Cloud"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**タスクを取り消す。** チャットで `/undo`、Desktopでは「Undo changes」。ターミナルでは `mercury undo list` で一覧表示。",
          "**リポジトリで作業する。** `mercury code .` でコーディングモードが開きます。",
          "**スクリプトで1件実行する。** `mercury run \"fix the failing test\" --permissions auto`（[ヘッドレスの説明](https://mercuryagent.sh/docs/reference/headless-run)）。",
          "**出典付きで調べる。** `/research` はまず計画を提示し、承認してから実行します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**`mercury run` が確認してくれると思う。** 既定は `allow-all` です。`--permissions auto` か `ask-me` を指定してください（[説明](https://mercuryagent.sh/docs/reference/headless-run)）。",
          "**定期タスクを忘れる。** [権限ドキュメント](https://mercuryagent.sh/docs/reference/permissions)によると常にAllow Allで実行されます。",
          "**取り消しをバックアップと考える。** 送信したメッセージやプッシュしたコミットは残り、ボットとサブエージェントは対象外で、`python3 tidy.py` のようなスクリプトが変えたファイルは復元されません（[記事](https://mercuryagent.sh/blog/undo-every-task)）。",
          "**.dmgの警告で止まる。** macOSガイドに「このまま開く」の手順があります。ターミナルからの導入では警告は出ません。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**開発元は、データは自分のPCに残り、自分で選んでいないテレメトリは送らないと述べています。**"
        ],
        items: [
          "クラウドのプロバイダーを使うと、入力とモデルに送る内容はその事業者に届きます。",
          "[プライバシーポリシー](https://mercuryagent.sh/privacy)はスマホと時計のアプリが対象で、Cosmic Stackは何も収集しないとしています。",
          "任意の[CAPTCHAプラグイン](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md)は画像モデルや有料の解読サービスを使えます。READMEは各サイトの規約内での利用を求めています。",
          "署名・公証済みのmacOS版を求める[Issue](https://github.com/cosmicstack-labs/mercury-agent/issues/317)が未解決です。",
          "[権限ドキュメント](https://mercuryagent.sh/docs/reference/permissions)はAutoモードが保証ではないとしています。シェルの禁止リストや注入対策は開発元の説明です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Mercury Agentと代替ツール",
        content: [
          "次のエージェントツールもディレクトリに掲載しています。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "価格"
        ],
        rows: [
          {
            "ツール": "Mercury Agent",
            "向いている場合": "デスクトップ、ターミナル、チャットから使える1つのエージェントが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "向いている場合": "記憶が続き、スキルを自ら改善する個人用エージェントが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "向いている場合": "エージェントの処理を組み立てる基盤が欲しい",
            "価格": "無料、MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Mercury Agentは無料ですか？",
            a: "コードはMITライセンスで無料です。クラウドのモデルは利用料がかかり、ローカルモデルはかかりません。"
          },
          {
            q: "Mercury Agentは行った変更を取り消せますか？",
            a: "はい。1.5.7以降、タスクのファイルとローカルコミットを `/undo` や「Undo changes」で取り消せます。送信済みのメッセージやプッシュ済みコミットは戻せません。"
          },
          {
            q: "Mercury Agentは安全ですか？",
            a: "権限モードと取り消し機能がありますが、PC上でコマンドを実行でき、2027年1月1日時点で権限に関する4件の報告が未解決でした。これはセキュリティ上の助言ではありません。"
          },
          {
            q: "スマホアプリはありますか？",
            a: "リポジトリにiPhoneとAndroidのネイティブアプリがあり、今のところ自分でビルドします。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: [
          "Mercury Agentは、デスクトップアプリ、取り消し機能、ローカルとクラウドの選択ができる自己運用エージェントが欲しい人向けです。",
          "チャットを他の人と使う前に未解決の報告を確認してください。デスクトップ版はまだ未署名です。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Mercury Agent公式サイト](https://mercuryagent.sh/) — 製品説明とテレメトリーの記載。",
          "[ダウンロードページ](https://mercuryagent.sh/download) — インストーラーと署名の注記。",
          "[GitHubのREADME](https://github.com/cosmicstack-labs/mercury-agent) — 機能、モデル、権限モード。",
          "[リリースv1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8) — バージョンと日付。",
          "[課題一覧](https://github.com/cosmicstack-labs/mercury-agent/issues) — 317番と373〜376番の報告。",
          "[プライバシーポリシー](https://mercuryagent.sh/privacy) — スマホアプリのデータの扱い。",
          "[リリースv1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — 取り消し機能。",
          "[権限ドキュメント](https://mercuryagent.sh/docs/reference/permissions) — モードと確認。",
          "[ヘッドレス実行](https://mercuryagent.sh/docs/reference/headless-run) — `mercury run`。",
          "[取り消し機能の記事](https://mercuryagent.sh/blog/undo-every-task) — 仕組みと制限。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Hermes Agentの紹介](/ja/power-local-llm/hermes-agent-review) — 別の自前運用型エージェント。",
          "[OpenClawの紹介](/ja/power-local-llm/openclaw-review) — エージェントのオーケストレーション。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    title: "Mercury Agent 评测：一步撤销整个任务",
    seoTitle: "Mercury Agent 评测：一步撤销整个任务",
    intro: "[Mercury Agent](https://mercuryagent.sh/) 是 Cosmic Stack 出品的 MIT 许可个人 AI 智能体，运行在你自己的电脑上，可通过桌面应用、终端和聊天应用使用。本评测涵盖安装、本地模型、权限模式、撤销功能、未关闭的报告和两个替代方案。",
    metaDescription: "Mercury Agent 是运行在自己电脑上的免费 MIT AI 智能体。自 1.5.7 起，可一步撤销任务对文件所做的改动。本文介绍安装步骤、本地模型、权限模式与常见错误。",
    twitterDescription: "Mercury Agent 评测：本机运行的 MIT 智能体，支持一步撤销、本地或云端模型和权限模式，附安装步骤与限制。",
    audience: "想在自己电脑上运行常驻智能体、需要先了解权限、模型和数据处理方式的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mercury agent review",
    targetKeywords: [
      "mercury agent 评测",
      "mercury agent ollama",
      "mercury agent 安全",
      "mercury agent 下载",
      "mercury desktop"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mercury Agent 是运行在自己电脑上的免费 MIT 许可 AI 智能体，自 1.5.7 起可一步撤销任务修改的文件和本地提交。** 它支持本地或云端模型。在共享聊天中使用前，请先阅读下方截至 2027 年 1 月 1 日仍未关闭的四份权限报告。",
    quickAnswerTop: {
      zh: {
        question: "Mercury Agent 能用本地模型吗？",
        answer: "可以。README 列出 Ollama、LM Studio、Apple Silicon 上的 Rapid-MLX 和 OpenAI 兼容服务器，也支持云端提供商。",
        bullets: [
          "MIT 许可；提供 macOS、Windows、Linux 版 Mercury Desktop 和命令行运行时。",
          "最新版本：[v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8)，2026 年 12 月 30 日发布。",
          "自 1.5.7 起可一步撤销任务的文件改动和本地提交。"
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Mercury Agent 之前",
        anchor: "before-you-install"
      },
      {
        label: "获取 Mercury Agent",
        anchor: "get-it"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "Mercury Agent 能做什么",
        anchor: "what-is"
      },
      {
        label: "安装 Mercury Agent",
        anchor: "setup"
      },
      {
        label: "模型与本地使用",
        anchor: "models-and-local-use"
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
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "替代工具",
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
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Mercury Agent 是运行在自己电脑上的开源智能体，使用本地或云端模型，并可撤销任务的文件改动。"
          },
          {
            type: "plain-terms",
            text: "安装桌面应用或命令行运行时，选好模型后交给它任务。它能读写文件、执行命令，所以权限设置很重要。"
          }
        ],
        items: [
          "免费，MIT 许可；开发方为 Cosmic Stack。",
          "通过 Ollama、LM Studio、Rapid-MLX 或 OpenAI 兼容服务器运行本地模型，或用自己的密钥调用云端。",
          "权限模式：Auto、Ask Me、Allow All。",
          "自 1.5.7 起可撤销编辑、删除、新建的文件和本地提交。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未进行实机测试。内容依据 2027 年 1 月 1 日阅读的官网、代码仓库、文档和 Issue。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Mercury Agent 之前",
        content: "**在允许他人给你的 Mercury 发消息之前，请先阅读这些未关闭的报告。**",
        items: [
          "未关闭的报告：一位 GitHub 用户于 2026 年 12 月 23 日提交了 Issue [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375), [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376)。报告称，子代理、从 Signal 开启的 Allow All、Signal 群成员以及自行批准自己请求的频道成员可以绕过审批。",
          "截至 2027 年 1 月 1 日：四个 Issue 仍开启，修复拉取请求 [377](https://github.com/cosmicstack-labs/mercury-agent/pull/377), [382](https://github.com/cosmicstack-labs/mercury-agent/pull/382), [388](https://github.com/cosmicstack-labs/mercury-agent/pull/388) 未合并。1.5.7 和 1.5.8 的发布说明未提及它们。",
          "在它们关闭之前，不要把 Mercury 的聊天频道分享给你不愿给予本机 shell 权限的人。",
          "首次启动：[下载页](https://mercuryagent.sh/download)称桌面应用尚未代码签名，macOS 和 Windows 会弹出警告。",
          "手机应用：README 称 iPhone 和 Android 应用尚未上架，需要从源码构建。"
        ],
        note: "Issue 状态可能变化，请查看链接页面。"
      },
      getIt: {
        id: "get-it",
        title: "获取 Mercury Agent",
        content: [
          "**下载 Mercury Desktop，或用一行命令安装命令行版本。**下载页提供 .dmg、.exe、.msi、AppImage、.deb 和 .rpm 文件。服务器上可使用 mercuryagent.sh/install.sh 脚本，或在 Node.js 22 及以上用 npm 安装。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[官网](https://mercuryagent.sh)"
          },
          {
            "项目": "下载",
            "链接": "[下载](https://mercuryagent.sh/download)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://mercuryagent.sh/docs)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://mercuryagent.sh/privacy)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "项目": "版本发布",
            "链接": "[版本发布](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        note: "桌面版需要 macOS 11 或更新版本（Apple Silicon 或 Intel）、Windows 10/11（x64）或 Linux（x64）。npm 方式需要 Node.js 22 或更高版本。内存需求取决于所用本地模型。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "属性",
          "Mercury Agent"
        ],
        rows: [
          {
            "属性": "版本",
            "Mercury Agent": "v1.5.8"
          },
          {
            "属性": "最后更新",
            "Mercury Agent": "2026 年 12 月 30 日（版本 v1.5.8）"
          },
          {
            "属性": "许可证",
            "Mercury Agent": "MIT"
          },
          {
            "属性": "平台",
            "Mercury Agent": "macOS、Windows、Linux"
          },
          {
            "属性": "价格",
            "Mercury Agent": "免费；模型费用取决于服务商"
          },
          {
            "属性": "开发者",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Mercury Agent 能做什么",
        content: [
          "**Mercury Agent 不只聊天，还会在文件、应用和账户上执行任务。** README 列出文件、shell、git、网页访问、Google Workspace、MCP 服务器、定时任务、常驻机器人以及名为 Second Brain 的本地记忆。",
          "自 [1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) 起，可一步撤销任务做过的事：编辑或删除的文件、新建的文件和文件夹、本地提交。你之后改过的文件不会被覆盖（[开发方文章](https://mercuryagent.sh/blog/undo-every-task)）。",
          "它与名称相近的终端编程智能体 [Mercury CLI](/zh/power-local-llm/mercury-cli-review) 是不同的项目。"
        ]
      },
      setup: {
        id: "setup",
        title: "安装 Mercury Agent",
        content: [
          "**步骤顺序依据 README、下载页和权限文档。**"
        ],
        numberedItems: [
          "[下载 Mercury Desktop](https://mercuryagent.sh/download)；Mac 上也可运行 `curl -fsSL https://mercuryagent.sh/install-desktop.sh | sh`（请先阅读脚本）。服务器上使用 `curl -fsSL https://mercuryagent.sh/install.sh | sh` 或 `npm i -g @cosmicstack/mercury-agent`。",
          "运行 `mercury` 或打开应用，向导会询问你的名字、智能体名称和模型。",
          "使用本地模型时选择 Ollama Local、LM Studio、Rapid-MLX 或 OpenAI 兼容服务器。",
          "选择权限模式；[文档](https://mercuryagent.sh/docs/reference/permissions)建议重要工作使用 Ask Me。可用 `/permissions` 切换。",
          "添加终端：用 `/server` 配对手机，或用 `mercury doctor` 接入聊天应用。"
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "模型与本地使用",
        content: [
          "**Mercury 是混合型：模型在哪里运行由你决定。**使用云端服务商时，你的请求以及智能体发给模型的内容会传给该服务商。"
        ],
        columns: [
          "项目",
          "项目说明"
        ],
        rows: [
          {
            "项目": "本地模型",
            "项目说明": "Ollama、LM Studio、Rapid-MLX（Apple Silicon）、兼容 OpenAI 的服务器"
          },
          {
            "项目": "云端模型",
            "项目说明": "Anthropic、OpenAI、Gemini、DeepSeek、Bedrock、OpenRouter 等"
          },
          {
            "项目": "权限模式",
            "项目说明": "Auto（由审查模型决定）、Ask Me、Allow All"
          },
          {
            "项目": "本地存储",
            "项目说明": "配置、记忆、聊天记录和密钥位于 ~/.mercury"
          },
          {
            "项目": "可选托管",
            "项目说明": "用于远程访问的托管服务 Mercury Cloud"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**撤销任务。** 在聊天中输入 `/undo`，或在 Desktop 中点“Undo changes”；终端用 `mercury undo list` 查看。",
          "**在仓库中工作。** `mercury code .` 打开编程模式。",
          "**在脚本中执行单个任务。** `mercury run \"fix the failing test\" --permissions auto`（[无界面运行文档](https://mercuryagent.sh/docs/reference/headless-run)）。",
          "**带来源的调研。** `/research` 先给出计划，经你批准后执行。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为 `mercury run` 会询问。** 其默认是 `allow-all`，请设置 `--permissions auto` 或 `ask-me`（[文档](https://mercuryagent.sh/docs/reference/headless-run)）。",
          "**忘了定时任务。** [权限文档](https://mercuryagent.sh/docs/reference/permissions)称它们总是以 Allow All 模式运行。",
          "**把撤销当备份。** 已发送的消息和已推送的提交不会撤回，机器人和子代理不在范围内，由 `python3 tidy.py` 之类脚本改动的文件不会恢复（[文章](https://mercuryagent.sh/blog/undo-every-task)）。",
          "**卡在 .dmg 警告。** macOS 指南说明了“仍要打开”的步骤；用终端安装则不弹提示。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**开发方称数据留在你的电脑上，不会发送未经你选择的遥测。**"
        ],
        items: [
          "使用云端提供商时，你的输入和智能体发给模型的内容会到达该提供商。",
          "[隐私政策](https://mercuryagent.sh/privacy)针对手机和手表应用，称 Cosmic Stack 不收集任何数据。",
          "可选的 [CAPTCHA 插件](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md)可使用视觉模型或付费解码服务；其 README 要求遵守各网站条款。",
          "一个未关闭的 [Issue](https://github.com/cosmicstack-labs/mercury-agent/issues/317) 请求提供签名并公证的 macOS 版本。",
          "[权限文档](https://mercuryagent.sh/docs/reference/permissions)称 Auto 模式并非保证。shell 黑名单和注入检查是开发方的说明。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Mercury Agent 与替代工具",
        content: [
          "以下智能体工具也收录在目录中。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "Mercury Agent",
            "适合场景": "希望一个智能体同时支持桌面、终端和聊天应用",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合场景": "希望有长期记忆、能自我改进技能的个人智能体",
            "价格": "免费；MIT"
          },
          {
            "工具": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "适合场景": "需要编排智能体流程的框架",
            "价格": "免费；MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Mercury Agent 免费吗？",
            a: "代码为 MIT 许可，免费。云端模型按用量收费，本地模型不收费。"
          },
          {
            q: "Mercury Agent 能撤销它做过的事吗？",
            a: "可以。自 1.5.7 起可用 `/undo` 或“Undo changes”撤销任务的文件改动和本地提交；已发送的消息和已推送的提交无法撤回。"
          },
          {
            q: "Mercury Agent 安全吗？",
            a: "它有权限模式和撤销功能，但能在你的电脑上执行命令，且 2027 年 1 月 1 日仍有四份权限报告未关闭。本文不构成安全建议。"
          },
          {
            q: "有手机应用吗？",
            a: "仓库中有原生 iPhone 和 Android 应用，目前需要自行构建。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Mercury Agent 适合想要自托管智能体、桌面应用、撤销功能以及本地或云端模型可选的用户。",
          "与他人共用聊天频道前请查看未关闭的报告；桌面版尚未代码签名。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Mercury Agent 官网](https://mercuryagent.sh/) — 产品介绍与遥测说明。",
          "[下载页](https://mercuryagent.sh/download) — 安装包与签名说明。",
          "[GitHub README](https://github.com/cosmicstack-labs/mercury-agent) — 功能、模型与权限模式。",
          "[版本 v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8) — 版本与日期。",
          "[问题跟踪页](https://github.com/cosmicstack-labs/mercury-agent/issues) — 317 号及 373 至 376 号报告。",
          "[隐私政策](https://mercuryagent.sh/privacy) — 手机应用的数据处理。",
          "[版本 v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — 撤销功能。",
          "[权限文档](https://mercuryagent.sh/docs/reference/permissions) — 模式与检查。",
          "[无界面运行](https://mercuryagent.sh/docs/reference/headless-run) — `mercury run`。",
          "[撤销功能文章](https://mercuryagent.sh/blog/undo-every-task) — 原理与限制。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Hermes Agent 介绍](/zh/power-local-llm/hermes-agent-review) — 另一款自托管个人智能体。",
          "[OpenClaw 介绍](/zh/power-local-llm/openclaw-review) — 智能体编排。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    title: "مراجعة Mercury Agent: تراجع عن المهمة بخطوة واحدة",
    seoTitle: "مراجعة Mercury Agent: تراجع عن المهمة بخطوة واحدة",
    intro: "[Mercury Agent](https://mercuryagent.sh/) وكيل ذكاء اصطناعي شخصي من Cosmic Stack برخصة MIT يعمل على حاسوبك ويُستخدم عبر تطبيق سطح مكتب والطرفية وتطبيقات الدردشة. تتناول هذه المراجعة الإعداد والنماذج المحلية وأوضاع الأذونات والتراجع والبلاغات المفتوحة وبديلين.",
    metaDescription: "Mercury Agent وكيل ذكاء اصطناعي مجاني برخصة MIT على حاسوبك. منذ 1.5.7 تتراجع خطوة واحدة عن تغييرات الملفات في مهمة. الإعداد والأوضاع والأخطاء الشائعة.",
    twitterDescription: "مراجعة Mercury Agent: وكيل برخصة MIT على حاسوبك مع تراجع بخطوة واحدة ونماذج محلية أو سحابية وأوضاع أذونات.",
    audience: "من يريد وكيلًا يعمل باستمرار على حاسوبه ويحتاج أولًا إلى معرفة الأذونات والنماذج وتعامله مع البيانات.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mercury agent review",
    targetKeywords: [
      "مراجعة mercury agent",
      "mercury agent ollama",
      "أمان mercury agent",
      "تنزيل mercury agent",
      "mercury desktop"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mercury Agent وكيل ذكاء اصطناعي مجاني برخصة MIT على حاسوبك، ويمكنه منذ 1.5.7 التراجع بخطوة واحدة عن الملفات التي غيّرتها مهمة وعن إيداعاتها المحلية.** يعمل مع نماذج محلية أو سحابية. قبل استخدامه في دردشة مشتركة، اقرأ أدناه بلاغات الأذونات الأربعة التي كانت مفتوحة في 1 يناير 2027.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Mercury Agent مع نموذج محلي؟",
        answer: "نعم، وفق ملف README: ‏Ollama وLM Studio وRapid-MLX على Apple Silicon والخوادم المتوافقة مع OpenAI، إلى جانب مزوّدي السحابة.",
        bullets: [
          "رخصة MIT؛ ‏Mercury Desktop لأنظمة macOS وWindows وLinux مع بيئة تشغيل لسطر الأوامر.",
          "أحدث إصدار: [v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8)، صدر في 30 ديسمبر 2026.",
          "تراجع بخطوة واحدة عن ملفات المهمة وإيداعاتها المحلية منذ 1.5.7."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Mercury Agent",
        anchor: "before-you-install"
      },
      {
        label: "الحصول على Mercury Agent",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل Mercury Agent",
        anchor: "what-is"
      },
      {
        label: "إعداد Mercury Agent",
        anchor: "setup"
      },
      {
        label: "النماذج والاستخدام المحلي",
        anchor: "models-and-local-use"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والقيود",
        anchor: "privacy"
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الحكم",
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
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Mercury Agent وكيل مفتوح المصدر على حاسوبك يستخدم نماذج محلية أو سحابية ويمكنه التراجع عن تغييرات الملفات في مهمة."
          },
          {
            type: "plain-terms",
            text: "تثبّت تطبيق سطح المكتب أو بيئة سطر الأوامر وتختار نموذجًا وتعطيه المهام. يمكنه قراءة الملفات وتعديلها وتنفيذ الأوامر، لذا فإعدادات الأذونات مهمة."
          }
        ],
        items: [
          "مجاني وبرخصة MIT؛ من تطوير Cosmic Stack.",
          "نماذج محلية عبر Ollama أو LM Studio أو Rapid-MLX أو خادم متوافق مع OpenAI، أو مزوّدو سحابة بمفاتيحك.",
          "أوضاع الأذونات: Auto وAsk Me وAllow All.",
          "التراجع عن الملفات المعدّلة أو المحذوفة أو المنشأة وعن الإيداعات المحلية منذ 1.5.7."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبره PromptQuorum عمليًا. يستند إلى الموقع والمستودع والتوثيق وسجل البلاغات كما قُرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Mercury Agent",
        content: "**اقرأ البلاغات المفتوحة قبل أن تسمح لآخرين بمراسلة Mercury الخاص بك.**",
        items: [
          "بلاغات مفتوحة: سجّل مستخدم على GitHub البلاغات [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375), [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376) في 23 ديسمبر 2026. وتفيد بأن الموافقات يمكن تجاوزها عبر الوكلاء الفرعيين، أو Allow All المفعّل من Signal، أو أعضاء مجموعات Signal، أو أعضاء القناة الذين يوافقون على طلباتهم بأنفسهم.",
          "الحالة في 1 يناير 2027: كانت البلاغات الأربعة مفتوحة وطلبات الإصلاح [377](https://github.com/cosmicstack-labs/mercury-agent/pull/377), [382](https://github.com/cosmicstack-labs/mercury-agent/pull/382), [388](https://github.com/cosmicstack-labs/mercury-agent/pull/388) غير مدمجة. ولا تذكرها ملاحظات الإصدارين 1.5.7 و1.5.8.",
          "حتى تُغلق، لا تشارك قنوات دردشة Mercury مع من لا تمنحه صلاحية تنفيذ أوامر على جهازك.",
          "التشغيل الأول: تفيد [صفحة التنزيل](https://mercuryagent.sh/download) بأن تطبيق سطح المكتب غير موقّع، لذا يعرض macOS وWindows تحذيرًا.",
          "تطبيقات الهاتف: وفق README ليست تطبيقات iPhone وAndroid في المتاجر بعد ويجب بناؤها من المصدر."
        ],
        note: "قد تتغير حالة البلاغات؛ راجع الصفحات المرتبطة."
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Mercury Agent",
        content: [
          "**نزّل Mercury Desktop أو ثبّت نسخة سطر الأوامر بسطر واحد.** تقدّم صفحة التنزيل ملفات ‎.dmg و‎.exe و‎.msi وAppImage و‎.deb و‎.rpm. وعلى الخادم يمكنك استخدام السكربت mercuryagent.sh/install.sh أو npm مع Node.js 22 أو أحدث."
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[الموقع الرسمي](https://mercuryagent.sh)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[التنزيل](https://mercuryagent.sh/download)"
          },
          {
            "العنصر": "التوثيق",
            "الرابط": "[التوثيق](https://mercuryagent.sh/docs)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://mercuryagent.sh/privacy)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "العنصر": "الرخصة",
            "الرابط": "[الرخصة](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        note: "يحتاج تطبيق سطح المكتب إلى macOS 11 أو أحدث (Apple Silicon أو Intel) أو Windows 10 أو 11 (x64) أو Linux (x64). وطريق npm يتطلب Node.js 22 أو أحدث. وتعتمد الذاكرة على النموذج المحلي المستخدم."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "الخاصية",
          "Mercury Agent"
        ],
        rows: [
          {
            "الخاصية": "الإصدار",
            "Mercury Agent": "v1.5.8"
          },
          {
            "الخاصية": "آخر تحديث",
            "Mercury Agent": "30 ديسمبر 2026 (الإصدار v1.5.8)"
          },
          {
            "الخاصية": "الرخصة",
            "Mercury Agent": "MIT"
          },
          {
            "الخاصية": "المنصات",
            "Mercury Agent": "macOS وWindows وLinux"
          },
          {
            "الخاصية": "السعر",
            "Mercury Agent": "مجاني؛ تكلفة النموذج بحسب المزوّد"
          },
          {
            "الخاصية": "المطوّر",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "ماذا يفعل Mercury Agent",
        content: [
          "**ينفّذ Mercury Agent مهامًا على الملفات والتطبيقات والحسابات، لا الدردشة فقط.** يذكر README الملفات والصدفة وgit والويب وGoogle Workspace وخوادم MCP والمهام المجدولة والبوتات الدائمة وذاكرة محلية تسمى Second Brain.",
          "منذ [1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) تتراجع خطوة واحدة عما فعلته المهمة: الملفات المعدّلة أو المحذوفة والملفات والمجلدات الجديدة والإيداعات المحلية. ولا يُستبدل ملف غيّرته أنت لاحقًا ([مقال المطوّر](https://mercuryagent.sh/blog/undo-every-task)).",
          "وهو مشروع مختلف عن [Mercury CLI](/ar/power-local-llm/mercury-cli-review)، وكيل برمجة للطرفية باسم مشابه."
        ]
      },
      setup: {
        id: "setup",
        title: "إعداد Mercury Agent",
        content: [
          "**الترتيب يتبع README وصفحة التنزيل وتوثيق الأذونات.**"
        ],
        numberedItems: [
          "[نزّل Mercury Desktop](https://mercuryagent.sh/download)؛ وعلى Mac يمكنك أيضًا تشغيل `curl -fsSL https://mercuryagent.sh/install-desktop.sh | sh` (اقرأ السكربت أولًا). على خادم: `curl -fsSL https://mercuryagent.sh/install.sh | sh` أو `npm i -g @cosmicstack/mercury-agent`.",
          "شغّل `mercury` أو افتح التطبيق؛ يسأل المعالج عن اسمك واسم الوكيل والنموذج.",
          "لنموذج محلي اختر Ollama Local أو LM Studio أو Rapid-MLX أو خادمًا متوافقًا مع OpenAI.",
          "اختر وضع أذونات؛ ينصح [التوثيق](https://mercuryagent.sh/docs/reference/permissions) بـ Ask Me للأعمال الحساسة. ويغيّره `/permissions`.",
          "أضف شاشات: اقرن الهاتف بـ `/server` أو اربط تطبيقات الدردشة بـ `mercury doctor`."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "النماذج والاستخدام المحلي",
        content: [
          "**Mercury أداة هجينة: أنت تختار أين يعمل النموذج.** عند استخدام مزوّد سحابي، تذهب طلباتك والمحتوى الذي يرسله الوكيل إلى النموذج إلى ذلك المزوّد."
        ],
        columns: [
          "العنصر",
          "ما يقوله المشروع"
        ],
        rows: [
          {
            "العنصر": "النماذج المحلية",
            "ما يقوله المشروع": "Ollama وLM Studio وRapid-MLX (على Apple Silicon) وخوادم متوافقة مع OpenAI"
          },
          {
            "العنصر": "النماذج السحابية",
            "ما يقوله المشروع": "Anthropic وOpenAI وGemini وDeepSeek وBedrock وOpenRouter وغيرها"
          },
          {
            "العنصر": "أوضاع الأذونات",
            "ما يقوله المشروع": "Auto (يقرر نموذج مراجعة) وAsk Me وAllow All"
          },
          {
            "العنصر": "التخزين المحلي",
            "ما يقوله المشروع": "الإعدادات والذاكرة والمحادثات والمفاتيح في ‎~/.mercury"
          },
          {
            "العنصر": "استضافة اختيارية",
            "ما يقوله المشروع": "Mercury Cloud، خدمة مستضافة للوصول عن بُعد"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**التراجع عن مهمة.** اكتب `/undo` في الدردشة أو استخدم «Undo changes» في Desktop؛ ويعرض `mercury undo list` المهام في الطرفية.",
          "**العمل داخل مستودع.** يفتح `mercury code .` وضع البرمجة.",
          "**تنفيذ مهمة في سكربت.** `mercury run \"fix the failing test\" --permissions auto` ([توثيق التشغيل بلا واجهة](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**بحث مع مصادر.** يقترح `/research` أولًا خطة توافق عليها."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقّع أن يسأل `mercury run`.** الافتراضي `allow-all`؛ حدّد `--permissions auto` أو `ask-me` ([التوثيق](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**نسيان المهام المجدولة.** يذكر [توثيق الأذونات](https://mercuryagent.sh/docs/reference/permissions) أنها تعمل دائمًا بوضع Allow All.",
          "**اعتبار التراجع نسخة احتياطية.** تبقى الرسائل المرسلة والإيداعات المدفوعة، ولا يشمل البوتات ولا الوكلاء الفرعيين، ولا تُستعاد ملفات غيّرها سكربت مثل `python3 tidy.py` ([المقال](https://mercuryagent.sh/blog/undo-every-task)).",
          "**التوقف عند تحذير ملف .dmg.** يصف دليل macOS خيار «Open Anyway»؛ أما التثبيت من الطرفية فلا يعرض تنبيهًا."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**يقول المطوّر إن بياناتك تبقى على جهازك ولا تُرسل قياسات لم تخترها.**"
        ],
        items: [
          "مع مزوّد سحابي تذهب مدخلاتك والمحتوى الذي يرسله الوكيل إلى النموذج إلى ذلك المزوّد.",
          "تخص [سياسة الخصوصية](https://mercuryagent.sh/privacy) تطبيقات الهاتف والساعة وتفيد بأن Cosmic Stack لا تجمع شيئًا.",
          "يمكن لـ[إضافة CAPTCHA](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md) الاختيارية استخدام نماذج رؤية أو خدمات حل مدفوعة؛ ويطلب README احترام شروط كل موقع.",
          "يوجد [بلاغ](https://github.com/cosmicstack-labs/mercury-agent/issues/317) مفتوح يطلب إصدارات macOS موقّعة وموثّقة.",
          "يذكر [توثيق الأذونات](https://mercuryagent.sh/docs/reference/permissions) أن وضع Auto ليس ضمانًا. وقائمة الأوامر المحظورة وفحوص الحقن هي وصف المطوّر."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Mercury Agent مقارنةً بالبدائل",
        content: [
          "أدوات الوكلاء التالية مدرجة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Mercury Agent",
            "اختره عندما": "تريد وكيلًا واحدًا تصل إليه من سطح المكتب والطرفية وتطبيقات المراسلة",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اختره عندما": "تريد وكيلًا شخصيًا بذاكرة دائمة يطوّر مهاراته",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "اختره عندما": "تريد إطارًا لتنسيق سير عمل الوكلاء",
            "السعر": "مجاني؛ MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Mercury Agent مجاني؟",
            a: "الشيفرة برخصة MIT ومجانية. يحاسبك مزوّد السحابة على الاستخدام، أما النموذج المحلي فلا."
          },
          {
            q: "هل يستطيع Mercury Agent التراجع عما فعله؟",
            a: "نعم، عن ملفات المهمة وإيداعاتها المحلية منذ 1.5.7 عبر `/undo` أو «Undo changes». ولا يمكن استرجاع الرسائل المرسلة أو الإيداعات المدفوعة."
          },
          {
            q: "هل Mercury Agent آمن؟",
            a: "لديه أوضاع أذونات وتراجع، لكنه يستطيع تنفيذ أوامر على حاسوبك، وكانت أربعة بلاغات أذونات مفتوحة في 1 يناير 2027. وهذا ليس نصيحة أمنية."
          },
          {
            q: "هل يوجد تطبيق للهاتف؟",
            a: "في المستودع تطبيقات أصلية لـ iPhone وAndroid تبنيها بنفسك حاليًا."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: [
          "يناسب Mercury Agent من يريد وكيلًا ذاتي التشغيل مع تطبيق سطح مكتب وتراجع وخيار بين النماذج المحلية والسحابية.",
          "قبل مشاركة قنوات الدردشة راجع البلاغات المفتوحة؛ وإصدارات سطح المكتب غير موقّعة بعد."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Mercury Agent](https://mercuryagent.sh/) — وصف المنتج وبيان القياس عن بُعد.",
          "[صفحة التنزيل](https://mercuryagent.sh/download) — المثبّتات وملاحظة التوقيع.",
          "[ملف README على GitHub](https://github.com/cosmicstack-labs/mercury-agent) — الميزات والنماذج وأوضاع الأذونات.",
          "[الإصدار v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8) — الإصدار والتاريخ.",
          "[سجل المشكلات](https://github.com/cosmicstack-labs/mercury-agent/issues) — البلاغ 317 والبلاغات 373 إلى 376.",
          "[سياسة الخصوصية](https://mercuryagent.sh/privacy) — بيانات تطبيقات الهاتف.",
          "[الإصدار v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — التراجع.",
          "[توثيق الأذونات](https://mercuryagent.sh/docs/reference/permissions) — الأوضاع والفحوص.",
          "[التشغيل بلا واجهة](https://mercuryagent.sh/docs/reference/headless-run) — `mercury run`.",
          "[مقال التراجع](https://mercuryagent.sh/blog/undo-every-task) — طريقة العمل وحدوده."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review) — وكيل شخصي آخر ذاتي الاستضافة.",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — تنسيق الوكلاء.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    title: "Mercury Agent 리뷰: 작업을 한 번에 되돌리기",
    seoTitle: "Mercury Agent 리뷰: 작업을 한 번에 되돌리기",
    intro: "[Mercury Agent](https://mercuryagent.sh/)는 Cosmic Stack의 MIT 라이선스 개인용 AI 에이전트로, 내 컴퓨터에서 실행되며 데스크톱 앱, 터미널, 채팅 앱에서 사용합니다. 이 리뷰는 설치, 로컬 모델, 권한 모드, 되돌리기, 열린 신고, 대안 두 가지를 다룹니다.",
    metaDescription: "Mercury Agent는 내 컴퓨터에서 돌아가는 무료 MIT AI 에이전트입니다. 1.5.7부터 작업이 바꾼 파일을 한 번에 되돌립니다. 설치 방법, 로컬 모델, 권한 모드를 정리했습니다.",
    twitterDescription: "Mercury Agent 리뷰: 내 컴퓨터의 MIT 에이전트. 한 번에 되돌리기, 로컬·클라우드 모델, 권한 모드를 설명합니다.",
    audience: "내 컴퓨터에서 상시 동작하는 에이전트를 원하며 권한, 모델, 데이터 처리를 먼저 확인하려는 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mercury agent review",
    targetKeywords: [
      "mercury agent 리뷰",
      "mercury agent ollama",
      "mercury agent 보안",
      "mercury agent 다운로드",
      "mercury desktop"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mercury Agent는 내 컴퓨터에서 실행되는 MIT 라이선스 무료 AI 에이전트로, 1.5.7부터 작업이 바꾼 파일과 로컬 커밋을 한 번에 되돌릴 수 있습니다.** 로컬 또는 클라우드 모델을 사용합니다. 공유 채팅에서 쓰기 전에 2027년 1월 1일 기준으로 열려 있던 권한 관련 신고 4건(아래)을 읽어 보십시오.",
    quickAnswerTop: {
      ko: {
        question: "Mercury Agent는 로컬 모델로 실행할 수 있나요?",
        answer: "네. README에 따르면 Ollama, LM Studio, Apple Silicon의 Rapid-MLX, OpenAI 호환 서버를 지원하며 클라우드 제공업체도 사용할 수 있습니다.",
        bullets: [
          "MIT 라이선스. macOS·Windows·Linux용 Mercury Desktop과 명령줄 런타임이 있습니다.",
          "최신 버전: [v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8), 2026년 12월 30일 공개.",
          "1.5.7부터 작업의 파일 변경과 로컬 커밋을 한 번에 되돌립니다."
        ],
        updatedDate: "2026-12-25"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Mercury Agent 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Mercury Agent 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Mercury Agent의 기능",
        anchor: "what-is"
      },
      {
        label: "Mercury Agent 설치 방법",
        anchor: "setup"
      },
      {
        label: "모델과 로컬 사용",
        anchor: "models-and-local-use"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "총평",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Mercury Agent는 내 컴퓨터에서 실행되는 오픈 소스 에이전트로, 로컬 또는 클라우드 모델을 쓰고 작업의 파일 변경을 되돌릴 수 있습니다."
          },
          {
            type: "plain-terms",
            text: "데스크톱 앱이나 명령줄 런타임을 설치하고 모델을 골라 작업을 맡깁니다. 파일을 읽고 고치며 명령을 실행할 수 있어 권한 설정이 중요합니다."
          }
        ],
        items: [
          "무료이며 MIT 라이선스, 개발사는 Cosmic Stack입니다.",
          "Ollama, LM Studio, Rapid-MLX, OpenAI 호환 서버의 로컬 모델 또는 본인 키로 쓰는 클라우드.",
          "권한 모드: Auto, Ask Me, Allow All.",
          "1.5.7부터 수정·삭제·생성한 파일과 로컬 커밋을 되돌립니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 직접 테스트하지 않았습니다. 2027년 1월 1일에 읽은 웹사이트, 저장소, 문서, 이슈를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Mercury Agent 설치 전에",
        content: "**다른 사람이 내 Mercury에 메시지를 보낼 수 있게 하기 전에 열린 신고를 읽어 보십시오.**",
        items: [
          "열린 신고: GitHub 사용자가 2026년 12월 23일 이슈 [373](https://github.com/cosmicstack-labs/mercury-agent/issues/373), [374](https://github.com/cosmicstack-labs/mercury-agent/issues/374), [375](https://github.com/cosmicstack-labs/mercury-agent/issues/375), [376](https://github.com/cosmicstack-labs/mercury-agent/issues/376)를 등록했습니다. 하위 에이전트, Signal에서 켠 Allow All, Signal 그룹 구성원, 자기 요청을 스스로 승인하는 채널 구성원이 승인을 우회할 수 있다는 내용입니다.",
          "2027년 1월 1일 기준: 네 이슈 모두 열려 있고 수정 풀 리퀘스트 [377](https://github.com/cosmicstack-labs/mercury-agent/pull/377), [382](https://github.com/cosmicstack-labs/mercury-agent/pull/382), [388](https://github.com/cosmicstack-labs/mercury-agent/pull/388)는 병합되지 않았습니다. 1.5.7과 1.5.8 릴리스 노트는 이를 언급하지 않습니다.",
          "해결될 때까지 내 컴퓨터의 셸 권한을 주지 않을 사람과는 Mercury 채팅 채널을 공유하지 마십시오.",
          "첫 실행: [다운로드 페이지](https://mercuryagent.sh/download)에 따르면 데스크톱 앱은 코드 서명이 없어 macOS와 Windows에서 경고가 표시됩니다.",
          "휴대폰 앱: README에 따르면 iPhone·Android 앱은 아직 스토어에 없으며 소스에서 빌드해야 합니다."
        ],
        note: "이슈 상태는 바뀔 수 있으니 링크를 확인하십시오."
      },
      getIt: {
        id: "get-it",
        title: "Mercury Agent 받기",
        content: [
          "**Mercury Desktop을 내려받거나 한 줄 명령으로 명령줄 버전을 설치합니다.** 다운로드 페이지에서 .dmg, .exe, .msi, AppImage, .deb, .rpm 파일을 제공합니다. 서버에서는 mercuryagent.sh/install.sh 스크립트나 Node.js 22 이상의 npm을 쓸 수 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://mercuryagent.sh)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드](https://mercuryagent.sh/download)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://mercuryagent.sh/docs)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://mercuryagent.sh/privacy)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/cosmicstack-labs/mercury-agent)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/cosmicstack-labs/mercury-agent/releases)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/cosmicstack-labs/mercury-agent/blob/main/LICENSE)"
          }
        ],
        note: "데스크톱 앱은 macOS 11 이상(Apple Silicon 또는 Intel), Windows 10/11(x64) 또는 Linux(x64)가 필요합니다. npm 설치에는 Node.js 22 이상이 필요하며 RAM은 사용하는 로컬 모델에 따라 다릅니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "속성",
          "Mercury Agent"
        ],
        rows: [
          {
            "속성": "버전",
            "Mercury Agent": "v1.5.8"
          },
          {
            "속성": "마지막 업데이트",
            "Mercury Agent": "2026년 12월 30일(릴리스 v1.5.8)"
          },
          {
            "속성": "라이선스",
            "Mercury Agent": "MIT"
          },
          {
            "속성": "플랫폼",
            "Mercury Agent": "macOS, Windows, Linux"
          },
          {
            "속성": "가격",
            "Mercury Agent": "무료. 모델 비용은 제공업체에 따름"
          },
          {
            "속성": "개발사",
            "Mercury Agent": "Cosmic Stack"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Mercury Agent의 기능",
        content: [
          "**Mercury Agent는 채팅만이 아니라 파일, 앱, 계정에서 작업을 수행합니다.** README는 파일, 셸, git, 웹, Google Workspace, MCP 서버, 예약 작업, 상시 봇, Second Brain이라는 로컬 메모리를 나열합니다.",
          "[1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7)부터 작업이 한 일(수정·삭제한 파일, 새 파일과 폴더, 로컬 커밋)을 한 번에 되돌립니다. 이후에 직접 바꾼 파일은 덮어쓰지 않습니다([개발사 글](https://mercuryagent.sh/blog/undo-every-task)).",
          "이름이 비슷한 터미널 코딩 에이전트 [Mercury CLI](/ko/power-local-llm/mercury-cli-review)와는 다른 프로젝트입니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Mercury Agent 설치 방법",
        content: [
          "**순서는 README, 다운로드 페이지, 권한 문서를 따릅니다.**"
        ],
        numberedItems: [
          "[Mercury Desktop을 내려받습니다](https://mercuryagent.sh/download). Mac에서는 `curl -fsSL https://mercuryagent.sh/install-desktop.sh | sh` (스크립트를 먼저 읽으십시오)도 가능합니다. 서버에서는 `curl -fsSL https://mercuryagent.sh/install.sh | sh` 또는 `npm i -g @cosmicstack/mercury-agent`.",
          "`mercury`를 실행하거나 앱을 열면 이름, 에이전트 이름, 모델을 묻습니다.",
          "로컬 모델은 Ollama Local, LM Studio, Rapid-MLX 또는 OpenAI 호환 서버를 고릅니다.",
          "권한 모드를 선택합니다. 중요한 작업에는 [문서](https://mercuryagent.sh/docs/reference/permissions)가 Ask Me를 권합니다. `/permissions`로 바꿉니다.",
          "화면 추가: `/server`로 휴대폰을 페어링하거나 `mercury doctor`로 채팅 앱을 연결합니다."
        ]
      },
      details: {
        id: "models-and-local-use",
        title: "모델과 로컬 사용",
        content: [
          "**Mercury는 하이브리드 도구로, 모델을 어디에서 실행할지 사용자가 정합니다.** 클라우드 제공업체를 쓰면 요청과 에이전트가 모델에 보내는 내용이 해당 업체로 전달됩니다."
        ],
        columns: [
          "항목",
          "프로젝트 설명"
        ],
        rows: [
          {
            "항목": "로컬 모델",
            "프로젝트 설명": "Ollama, LM Studio, Rapid-MLX(Apple Silicon), OpenAI 호환 서버"
          },
          {
            "항목": "클라우드 모델",
            "프로젝트 설명": "Anthropic, OpenAI, Gemini, DeepSeek, Bedrock, OpenRouter 등"
          },
          {
            "항목": "권한 모드",
            "프로젝트 설명": "Auto(검토 모델이 판단), Ask Me, Allow All"
          },
          {
            "항목": "로컬 저장",
            "프로젝트 설명": "설정, 메모리, 대화, 키는 ~/.mercury"
          },
          {
            "항목": "선택형 호스팅",
            "프로젝트 설명": "원격 접속용 호스팅 서비스 Mercury Cloud"
          }
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**작업 되돌리기.** 채팅에서 `/undo`, Desktop에서는 \"Undo changes\". 터미널에서는 `mercury undo list`로 목록을 봅니다.",
          "**저장소에서 작업.** `mercury code .`로 코딩 모드를 엽니다.",
          "**스크립트에서 한 작업 실행.** `mercury run \"fix the failing test\" --permissions auto` ([헤드리스 문서](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**출처가 있는 조사.** `/research`는 먼저 계획을 제안하고 승인을 받습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**`mercury run`이 물어볼 것이라 기대하기.** 기본값은 `allow-all`입니다. `--permissions auto` 또는 `ask-me`를 지정하십시오([문서](https://mercuryagent.sh/docs/reference/headless-run)).",
          "**예약 작업 잊기.** [권한 문서](https://mercuryagent.sh/docs/reference/permissions)에 따르면 항상 Allow All 모드로 실행됩니다.",
          "**되돌리기를 백업으로 여기기.** 보낸 메시지와 푸시한 커밋은 남고, 봇과 하위 에이전트는 대상이 아니며, `python3 tidy.py` 같은 스크립트가 바꾼 파일은 복구되지 않습니다([글](https://mercuryagent.sh/blog/undo-every-task)).",
          "**.dmg 경고에서 멈추기.** macOS 가이드에 \"그래도 열기\" 절차가 있고, 터미널 설치는 경고가 없습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**개발사는 데이터가 내 컴퓨터에 남고, 내가 선택하지 않은 텔레메트리는 보내지 않는다고 밝힙니다.**"
        ],
        items: [
          "클라우드 제공업체를 쓰면 입력과 에이전트가 모델에 보내는 내용이 해당 업체로 전달됩니다.",
          "[개인정보처리방침](https://mercuryagent.sh/privacy)은 휴대폰·워치 앱 대상이며 Cosmic Stack은 아무것도 수집하지 않는다고 합니다.",
          "선택 사항인 [CAPTCHA 플러그인](https://github.com/cosmicstack-labs/mercury-agent/blob/main/plugins/captcha/README.md)은 비전 모델이나 유료 해결 서비스를 쓸 수 있으며, README는 각 사이트 약관 안에서 사용하라고 합니다.",
          "서명·공증된 macOS 빌드를 요청하는 [이슈](https://github.com/cosmicstack-labs/mercury-agent/issues/317)가 열려 있습니다.",
          "[권한 문서](https://mercuryagent.sh/docs/reference/permissions)는 Auto 모드가 보장은 아니라고 합니다. 셸 차단 목록과 인젝션 검사는 개발사의 설명입니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Mercury Agent와 대안 비교",
        content: [
          "다음 에이전트 도구도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Mercury Agent",
            "이럴 때 선택": "데스크톱, 터미널, 메신저에서 하나의 에이전트를 쓰고 싶을 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "지속 메모리를 갖고 스스로 기술을 개선하는 개인 에이전트를 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "이럴 때 선택": "에이전트 워크플로를 조율하는 프레임워크를 원할 때",
            "가격": "무료, MIT"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Mercury Agent는 무료입니까?",
            a: "코드는 MIT 라이선스로 무료입니다. 클라우드 모델은 사용료가 있고 로컬 모델은 없습니다."
          },
          {
            q: "Mercury Agent는 한 일을 되돌릴 수 있습니까?",
            a: "네. 1.5.7부터 `/undo` 또는 \"Undo changes\"로 작업의 파일과 로컬 커밋을 되돌립니다. 보낸 메시지와 푸시한 커밋은 되돌릴 수 없습니다."
          },
          {
            q: "Mercury Agent는 안전합니까?",
            a: "권한 모드와 되돌리기가 있지만 컴퓨터에서 명령을 실행할 수 있고, 2027년 1월 1일 기준으로 권한 관련 신고 4건이 열려 있었습니다. 보안 자문이 아닙니다."
          },
          {
            q: "휴대폰 앱이 있습니까?",
            a: "저장소에 iPhone·Android 네이티브 앱이 있으며 현재는 직접 빌드해야 합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "Mercury Agent는 데스크톱 앱, 되돌리기, 로컬·클라우드 모델 선택이 가능한 자체 운영 에이전트를 원하는 분께 맞습니다.",
          "채팅 채널을 다른 사람과 쓰기 전에 열린 신고를 확인하십시오. 데스크톱 빌드는 아직 코드 서명이 없습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Mercury Agent 웹사이트](https://mercuryagent.sh/) — 제품 설명과 원격 측정 안내.",
          "[다운로드 페이지](https://mercuryagent.sh/download) — 설치 파일과 서명 안내.",
          "[GitHub README](https://github.com/cosmicstack-labs/mercury-agent) — 기능, 모델, 권한 모드.",
          "[릴리스 v1.5.8](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.8) — 버전과 날짜.",
          "[이슈 목록](https://github.com/cosmicstack-labs/mercury-agent/issues) — 317번과 373~376번 보고.",
          "[개인정보 처리방침](https://mercuryagent.sh/privacy) — 휴대폰 앱의 데이터 처리.",
          "[릴리스 v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) — 되돌리기.",
          "[권한 문서](https://mercuryagent.sh/docs/reference/permissions) — 모드와 점검.",
          "[헤드리스 실행](https://mercuryagent.sh/docs/reference/headless-run) — `mercury run`.",
          "[되돌리기 글](https://mercuryagent.sh/blog/undo-every-task) — 작동 방식과 한계."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review) — 다른 자체 호스팅 개인 에이전트.",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 에이전트 오케스트레이션.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
