// CodePilot Review: multi-model AI agent desktop client (BSL 1.1 source-available)
// Slug: codepilot-review
// Facts read 2026-12-22 from the op7418/CodePilot repository (README, LICENSE, GitHub API, releases v0.70.1, commits) and codepilot.sh (home, docs, sitemap). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit and release v0.70.1 on 2026-12-03, 19 days before this review).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/codepilot-review-hero-en.webp",
    title: "CodePilot Review: Switch Between 17+ AI Providers Mid-Chat",
    seoTitle: "CodePilot Review: Switch Between 17+ AI Providers Mid-Chat",
    intro: "CodePilot is a desktop client, free for non-commercial use, that connects 17+ AI providers, including Ollama, to one interface with MCP servers, skills, memory and chat-app bridges. Its source is available under the Business Source License, not an open-source licence. This review covers downloads, models, licence and privacy.",
    metaDescription: "CodePilot is a desktop AI agent client for macOS, Windows and Linux: switch between 17+ providers, including Ollama, and keep context. BSL 1.1 licence.",
    twitterDescription: "CodePilot review: one desktop client for 17+ AI providers, including Ollama, with MCP and skills. Source-available under BSL 1.1.",
    audience: "Developers and power users who want one desktop app for many AI providers, MCP servers and coding tasks, and who can live with a source-available licence that limits commercial use.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "codepilot review",
    targetKeywords: [
      "codepilot review",
      "codepilot ollama",
      "codepilot claude code desktop",
      "multi-model ai agent desktop client",
      "codepilot bsl license"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CodePilot lets you switch providers and models in the middle of a conversation without losing context, across 17+ providers, according to its README.** It is free for non-commercial use under the Business Source License 1.1, which limits commercial use. Ollama is supported, but most listed providers are cloud services.",
    quickAnswerTop: {
      en: {
        question: "Does CodePilot run AI models locally?",
        answer: "Not itself. CodePilot is a client: it connects to providers you configure, and the README lists Ollama and LiteLLM under local and self-hosted options. Most other listed providers are cloud services. Its draw is that you can switch providers in the middle of a conversation, per the README.",
        bullets: [
          "According to the LICENSE file, BSL 1.1 allows personal, academic and non-profit use and bars commercial purposes.",
          "Installers exist for macOS, Windows and Linux.",
          "The README says all data stays on your machine in a local SQLite database."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get CodePilot",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-codepilot"
      },
      {
        label: "Set Up CodePilot",
        anchor: "setup"
      },
      {
        label: "Providers and Models",
        anchor: "providers-and-models"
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
        label: "Licence and Limits",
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
            text: "CodePilot is a desktop client that lets you switch between many AI providers in one conversation window."
          },
          {
            type: "plain-terms",
            text: "You add your own provider keys or an Ollama connection, then chat, run coding tasks, add MCP servers and schedule tasks."
          }
        ],
        items: [
          "The README lists 17+ providers, among them Anthropic, OpenRouter, AWS Bedrock, Google Vertex AI, Ollama and LiteLLM, plus custom compatible endpoints.",
          "It adds MCP servers, skills, an assistant workspace with memory files and bridges to Telegram, Feishu, Discord, QQ and WeChat.",
          "The Claude Code CLI is optional and unlocks direct file edits, terminal commands and git operations.",
          "The interface is available in English and Chinese."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository, licence and documentation. PromptQuorum has not installed or tested CodePilot."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get CodePilot",
        content: [
          "**Download the installer for macOS, Windows or Linux from GitHub Releases.** Building from source needs Node.js 24 or newer."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[codepilot.sh](https://www.codepilot.sh)"
          },
          {
            Item: "Desktop download",
            Link: "[CodePilot releases](https://github.com/op7418/CodePilot/releases/latest)"
          },
          {
            Item: "Installation guide",
            Link: "[Installation guide](https://www.codepilot.sh/docs/installation)"
          },
          {
            Item: "Provider setup",
            Link: "[Provider setup](https://www.codepilot.sh/docs/providers)"
          },
          {
            Item: "Source code",
            Link: "[CodePilot on GitHub](https://github.com/op7418/CodePilot)"
          },
          {
            Item: "Licence",
            Link: "[Licence (BSL 1.1)](https://github.com/op7418/CodePilot/blob/main/LICENSE)"
          },
          {
            Item: "Documentation",
            Link: "[Documentation](https://www.codepilot.sh/docs)"
          }
        ],
        note: "macOS 13 or newer (Apple silicon and Intel .dmg), Windows x64 (.exe, unsigned), Linux x64 and arm64 (AppImage, deb, rpm). Linux updates are manual."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "CodePilot"
        ],
        rows: [
          {
            Attribute: "Version",
            CodePilot: "0.70.1 (released 3 December 2026)"
          },
          {
            Attribute: "Last updated",
            CodePilot: "3 December 2026"
          },
          {
            Attribute: "Licence",
            CodePilot: "Business Source License 1.1 (source-available; changes to Apache-2.0 on 16 March 2029)"
          },
          {
            Attribute: "Platform",
            CodePilot: "macOS, Windows, Linux"
          },
          {
            Attribute: "AI",
            CodePilot: "17+ providers incl. Ollama and LiteLLM; custom OpenAI- or Anthropic-compatible endpoints"
          },
          {
            Attribute: "Price",
            CodePilot: "Free for non-commercial use"
          },
          {
            Attribute: "Maker",
            CodePilot: "Individual developer (op7418 on GitHub)"
          }
        ]
      },
      whatIs: {
        id: "what-is-codepilot",
        title: "What CodePilot Does",
        content: [
          "**CodePilot is a multi-model AI agent desktop client built with Electron and Next.js.** The README says it started as a coding tool and has grown into a general-purpose agent desktop.",
          "It lists Code, Plan and Ask modes, per-action permission control, rewinding a session to a checkpoint, split-screen sessions, a git panel, a file browser and token and cost tracking.",
          "It also lists MCP servers over stdio, SSE or HTTP, skills including a skills.sh marketplace, an assistant workspace with persona and memory files, generative UI widgets, image generation with Gemini and a cron-based task scheduler.",
          "A Remote Bridge connects Telegram, Feishu, Discord, QQ and WeChat so you can send messages from a phone and get answers on the desktop."
        ]
      },
      setup: {
        id: "setup",
        title: "Set Up CodePilot",
        numberedItems: [
          "Download the installer for your system from [GitHub Releases](https://github.com/op7418/CodePilot/releases/latest) and start CodePilot.",
          "Open Settings, then Providers, and add the key or endpoint of a provider; for a local model choose Ollama or LiteLLM.",
          "Create a conversation: pick a working folder, a mode (Code, Plan or Ask) and a model.",
          "Optional: set up the Assistant Workspace, add MCP servers, and install the Claude Code CLI for file edits and terminal commands."
        ]
      },
      details: {
        id: "providers-and-models",
        title: "Providers and Models: Mostly Cloud, Ollama Supported",
        content: [
          "**CodePilot needs a provider before it does anything.** You add an API key or endpoint in Settings, then switch providers and models mid-conversation.",
          "The README names Ollama and LiteLLM as local and self-hosted options."
        ],
        columns: [
          "Setting",
          "What the docs say"
        ],
        rows: [
          {
            Setting: "Direct APIs",
            "What the docs say": "Anthropic, OpenRouter"
          },
          {
            Setting: "Cloud platforms",
            "What the docs say": "AWS Bedrock, Google Vertex AI"
          },
          {
            Setting: "Local and self-hosted",
            "What the docs say": "Ollama, LiteLLM"
          },
          {
            Setting: "Chinese providers",
            "What the docs say": "Zhipu GLM, Kimi, Moonshot, MiniMax, Volcengine Ark, Xiaomi MiMo, Aliyun Bailian"
          },
          {
            Setting: "Custom",
            "What the docs say": "Any Anthropic-compatible or OpenAI-compatible endpoint"
          },
          {
            Setting: "Claude Code CLI",
            "What the docs say": "Optional; needed for direct file edits, terminal commands and git operations"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Plan before changing code:** use Plan mode, then switch to Code mode and approve actions one by one.",
          "**Compare two answers:** open two sessions side by side in split screen.",
          "**Work from your phone:** connect a Telegram, Feishu, Discord, QQ or WeChat bot on the Bridge page; each channel needs its own credentials.",
          "**Watch spending:** the usage page shows token counts and cost estimates by day."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Provider added but no models appear:** check the API key and endpoint, then use Settings, Providers, Run Diagnostics. Bedrock and Vertex need extra environment variables or access settings.",
          "**Skipping the checksum on Windows:** the installer is unsigned, so compare it with SHA256SUMS.txt from the same release before you choose Run anyway.",
          "**Bypassing a macOS Gatekeeper warning:** the README says to stop, download again and report it if it persists."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Licence and Limits",
        content: [
          "**The licence is the main thing to check: CodePilot is source-available under BSL 1.1, not open source.** The LICENSE file allows personal, academic, non-profit and evaluation use."
        ],
        items: [
          "The LICENSE file says you may not use it for a Commercial Purpose, which includes use inside an organisation with more than 100 employees. The licensor offers other terms on request.",
          "The licence says the code changes to Apache-2.0 on 16 March 2029.",
          "The README says local storage is SQLite and all data stays on your machine. Prompts still go to whichever provider you configure.",
          "No privacy policy was found on the website, so PromptQuorum cannot state its telemetry practices.",
          "The README says Windows builds are unsigned and may show SmartScreen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CodePilot vs. Alternatives",
        content: [
          "These coding tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "CodePilot",
            "Pick it when": "You want one desktop app for many providers, MCP and skills",
            Price: "Free, BSL 1.1"
          },
          {
            Tool: "[Cline](/power-local-llm/cline-review)",
            "Pick it when": "You want a coding agent inside your editor",
            Price: "Free"
          },
          {
            Tool: "[OpenCode](/power-local-llm/opencode-review)",
            "Pick it when": "You want a terminal-based coding agent",
            Price: "Free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is CodePilot open source?",
            a: "No. The licence is Business Source License 1.1, which is source-available. Commercial use is restricted until the code converts to Apache-2.0 on 16 March 2029."
          },
          {
            q: "Do I need the Claude Code CLI?",
            a: "No. The README says CodePilot works with any supported provider without it. The CLI is needed only for direct file edits, terminal commands and git operations."
          },
          {
            q: "Can I use it with Ollama?",
            a: "The README lists Ollama among the local and self-hosted providers."
          },
          {
            q: "Does it update itself?",
            a: "The README says macOS stable builds can update in the app, later Windows releases can too after a manual first install, and Linux updates are manual."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "CodePilot suits developers and individuals who want one desktop client for many providers, MCP servers and skills, and who can accept a non-commercial licence.",
          "The reservations: the licence blocks commercial use, most providers are cloud services and no privacy policy was found."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/op7418/CodePilot) — README and releases.",
          "[LICENSE](https://github.com/op7418/CodePilot/blob/main/LICENSE) — Business Source License 1.1.",
          "[Releases](https://github.com/op7418/CodePilot/releases) — version 0.70.1 and installers.",
          "[codepilot.sh](https://www.codepilot.sh) — product site.",
          "[Documentation](https://www.codepilot.sh/docs) — providers and setup."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Cline Review](/power-local-llm/cline-review) — a coding agent for editors.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://www.codepilot.sh",
    nugget: {
      angle: "switch providers mid-conversation",
      fact: "CodePilot connects to 17+ AI providers and switches providers and models mid-conversation without losing context, per the README.",
      sourceUrl: "https://github.com/op7418/CodePilot",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/codepilot-review-hero-de.webp",
    title: "CodePilot Rezension: 17+ KI-Anbieter im Chat wechseln",
    seoTitle: "CodePilot Rezension: 17+ KI-Anbieter im Chat wechseln",
    intro: "CodePilot ist ein für nichtkommerzielle Nutzung kostenloser Desktop-Client, der mehr als 17 KI-Anbieter, darunter Ollama, in einer Oberfläche mit MCP-Servern, Skills, Gedächtnis und Chat-Brücken verbindet. Der Quellcode steht unter der Business Source License, nicht unter einer Open-Source-Lizenz. Die Rezension behandelt Downloads, Modelle, Lizenz und Datenschutz.",
    metaDescription: "CodePilot ist ein KI-Agenten-Client für macOS, Windows und Linux: Wechsel zwischen über 17 Anbietern, auch Ollama, ohne Kontextverlust. Lizenz BSL 1.1.",
    twitterDescription: "CodePilot Rezension: ein Desktop-Client für über 17 KI-Anbieter inklusive Ollama, mit MCP und Skills. Quellcode einsehbar unter BSL 1.1.",
    audience: "Entwickler und Power-User, die eine Desktop-App für viele KI-Anbieter, MCP-Server und Programmieraufgaben möchten und mit einer quellverfügbaren Lizenz leben können, die die kommerzielle Nutzung einschränkt.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "codepilot review",
    targetKeywords: [
      "codepilot rezension",
      "codepilot ollama",
      "codepilot claude code desktop",
      "ki-agent desktop-client mehrere modelle",
      "codepilot bsl lizenz"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mit CodePilot wechseln Sie laut README mitten im Gespräch zwischen über 17 Anbietern und Modellen, ohne den Kontext zu verlieren.** Für nichtkommerzielle Nutzung ist die App kostenlos unter der Business Source License 1.1, die kommerzielle Nutzung einschränkt. Ollama wird unterstützt, die meisten genannten Anbieter sind aber Cloud-Dienste.",
    quickAnswerTop: {
      de: {
        question: "Führt CodePilot KI-Modelle lokal aus?",
        answer: "Nicht selbst. CodePilot ist ein Client: Er verbindet sich mit Anbietern, die Sie einrichten, und das README nennt Ollama und LiteLLM als lokale und selbst betriebene Optionen. Die meisten anderen genannten Anbieter sind Cloud-Dienste. Sein Vorteil laut README: Sie können den Anbieter mitten im Gespräch wechseln.",
        bullets: [
          "Laut LICENSE-Datei erlaubt BSL 1.1 private, akademische und gemeinnützige Nutzung und schließt kommerzielle Zwecke aus.",
          "Es gibt Installer für macOS, Windows und Linux.",
          "Laut README bleiben alle Daten auf Ihrem Rechner in einer lokalen SQLite-Datenbank."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "CodePilot holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is-codepilot"
      },
      {
        label: "CodePilot einrichten",
        anchor: "setup"
      },
      {
        label: "Anbieter und Modelle",
        anchor: "providers-and-models"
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
        label: "Lizenz und Grenzen",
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
            text: "CodePilot ist ein Desktop-Client, mit dem Sie in einem Gesprächsfenster zwischen vielen KI-Anbietern wechseln."
          },
          {
            type: "plain-terms",
            text: "Sie tragen eigene Anbieter-Schlüssel oder eine Ollama-Verbindung ein und können dann chatten, Programmieraufgaben ausführen, MCP-Server hinzufügen und Aufgaben planen."
          }
        ],
        items: [
          "Das README nennt mehr als 17 Anbieter, darunter Anthropic, OpenRouter, AWS Bedrock, Google Vertex AI, Ollama und LiteLLM, sowie eigene kompatible Endpunkte.",
          "Dazu kommen MCP-Server, Skills, ein Assistenten-Arbeitsbereich mit Gedächtnisdateien und Brücken zu Telegram, Feishu, Discord, QQ und WeChat.",
          "Die Claude-Code-CLI ist optional und ermöglicht direkte Dateiänderungen, Terminalbefehle und Git-Operationen.",
          "Die Oberfläche gibt es auf Englisch und Chinesisch."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Repository, Lizenz und Dokumentation. PromptQuorum hat CodePilot weder installiert noch getestet."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "CodePilot herunterladen",
        content: [
          "**Laden Sie den Installer für macOS, Windows oder Linux von GitHub Releases herunter.** Zum Bauen aus dem Quellcode wird Node.js 24 oder neuer benötigt."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[codepilot.sh](https://www.codepilot.sh)"
          },
          {
            Angebot: "Desktop-Download",
            Link: "[CodePilot-Releases](https://github.com/op7418/CodePilot/releases/latest)"
          },
          {
            Angebot: "Installationsanleitung",
            Link: "[Installationsanleitung](https://www.codepilot.sh/docs/installation)"
          },
          {
            Angebot: "Anbieter einrichten",
            Link: "[Anbieter einrichten](https://www.codepilot.sh/docs/providers)"
          },
          {
            Angebot: "Quellcode",
            Link: "[CodePilot auf GitHub](https://github.com/op7418/CodePilot)"
          },
          {
            Angebot: "Lizenz",
            Link: "[Lizenz (BSL 1.1)](https://github.com/op7418/CodePilot/blob/main/LICENSE)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Dokumentation](https://www.codepilot.sh/docs)"
          }
        ],
        note: "macOS 13 oder neuer (.dmg für Apple Silicon und Intel), Windows x64 (.exe, nicht signiert), Linux x64 und arm64 (AppImage, deb, rpm). Linux-Updates erfolgen manuell."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "CodePilot"
        ],
        rows: [
          {
            Merkmal: "Version",
            CodePilot: "0.70.1 (veröffentlicht am 3. Dezember 2026)"
          },
          {
            Merkmal: "Zuletzt aktualisiert",
            CodePilot: "3. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            CodePilot: "Business Source License 1.1 (quellverfügbar; wird am 16. März 2029 zu Apache-2.0)"
          },
          {
            Merkmal: "Plattform",
            CodePilot: "macOS, Windows, Linux"
          },
          {
            Merkmal: "KI",
            CodePilot: "Mehr als 17 Anbieter inkl. Ollama und LiteLLM; eigene OpenAI- oder Anthropic-kompatible Endpunkte"
          },
          {
            Merkmal: "Preis",
            CodePilot: "Kostenlos für nicht kommerzielle Nutzung"
          },
          {
            Merkmal: "Entwickler",
            CodePilot: "Einzelperson (op7418 auf GitHub)"
          }
        ]
      },
      whatIs: {
        id: "what-is-codepilot",
        title: "Was CodePilot leistet",
        content: [
          "**CodePilot ist ein KI-Agent-Desktop-Client für viele Modelle, gebaut mit Electron und Next.js.** Laut README begann es als Programmierwerkzeug und ist zu einem allgemeinen Agenten-Desktop gewachsen.",
          "Aufgeführt sind die Modi Code, Plan und Ask, Berechtigungen pro Aktion, das Zurücksetzen einer Sitzung auf einen Checkpoint, geteilte Sitzungen, ein Git-Panel, ein Dateibrowser sowie Token- und Kostenverfolgung.",
          "Außerdem genannt werden MCP-Server über stdio, SSE oder HTTP, Skills samt skills.sh-Marktplatz, ein Assistenten-Arbeitsbereich mit Persona- und Gedächtnisdateien, generative UI-Widgets, Bilderzeugung mit Gemini und ein Cron-basierter Aufgabenplaner.",
          "Eine Remote-Brücke verbindet Telegram, Feishu, Discord, QQ und WeChat, sodass Sie Nachrichten vom Handy senden und Antworten am Desktop erhalten."
        ]
      },
      setup: {
        id: "setup",
        title: "CodePilot einrichten",
        numberedItems: [
          "Installationsdatei für Ihr System von [GitHub Releases](https://github.com/op7418/CodePilot/releases/latest) laden und CodePilot starten.",
          "Settings, dann Providers öffnen und Schlüssel oder Endpunkt eines Anbieters eintragen; für ein lokales Modell Ollama oder LiteLLM wählen.",
          "Ein Gespräch anlegen: Arbeitsordner, Modus (Code, Plan oder Ask) und Modell wählen.",
          "Optional: Assistant Workspace einrichten, MCP-Server hinzufügen und die Claude Code CLI für Dateiänderungen und Terminalbefehle installieren."
        ]
      },
      details: {
        id: "providers-and-models",
        title: "Anbieter und Modelle: überwiegend Cloud, Ollama unterstützt",
        content: [
          "**CodePilot braucht einen Anbieter, bevor es etwas tut.** Sie tragen in den Einstellungen einen API-Schlüssel oder Endpunkt ein und wechseln danach mitten im Gespräch Anbieter und Modelle.",
          "Das README nennt Ollama und LiteLLM als lokale und selbst betriebene Optionen."
        ],
        columns: [
          "Einstellung",
          "Was die Doku sagt"
        ],
        rows: [
          {
            Einstellung: "Direkte APIs",
            "Was die Doku sagt": "Anthropic, OpenRouter"
          },
          {
            Einstellung: "Cloud-Plattformen",
            "Was die Doku sagt": "AWS Bedrock, Google Vertex AI"
          },
          {
            Einstellung: "Lokal und selbst betrieben",
            "Was die Doku sagt": "Ollama, LiteLLM"
          },
          {
            Einstellung: "Chinesische Anbieter",
            "Was die Doku sagt": "Zhipu GLM, Kimi, Moonshot, MiniMax, Volcengine Ark, Xiaomi MiMo, Aliyun Bailian"
          },
          {
            Einstellung: "Eigene Endpunkte",
            "Was die Doku sagt": "Jeder Anthropic- oder OpenAI-kompatible Endpunkt"
          },
          {
            Einstellung: "Claude-Code-CLI",
            "Was die Doku sagt": "Optional; nötig für direkte Dateiänderungen, Terminalbefehle und Git-Operationen"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Erst planen, dann ändern:** im Plan-Modus arbeiten, dann in den Code-Modus wechseln und Aktionen einzeln freigeben.",
          "**Zwei Antworten vergleichen:** zwei Sitzungen im geteilten Bildschirm öffnen.",
          "**Vom Smartphone arbeiten:** auf der Bridge-Seite einen Bot für Telegram, Feishu, Discord, QQ oder WeChat verbinden; jeder Kanal braucht eigene Zugangsdaten.",
          "**Kosten im Blick:** die Nutzungsseite zeigt Token-Zahlen und Kostenschätzungen pro Tag."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Anbieter eingetragen, aber keine Modelle:** API-Schlüssel und Endpunkt prüfen, dann unter Settings, Providers die Diagnose starten. Bedrock und Vertex brauchen zusätzliche Umgebungsvariablen oder Berechtigungen.",
          "**Unter Windows die Prüfsumme überspringen:** Der Installer ist unsigniert; vergleichen Sie ihn mit SHA256SUMS.txt desselben Releases, bevor Sie „Trotzdem ausführen“ wählen.",
          "**Eine Gatekeeper-Warnung unter macOS umgehen:** Laut README abbrechen, neu herunterladen und bei Wiederholung melden."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Lizenz und Grenzen",
        content: [
          "**Die Lizenz ist der wichtigste Punkt: CodePilot ist quellverfügbar unter BSL 1.1, nicht Open Source.** Die LICENSE-Datei erlaubt private, akademische, gemeinnützige und Testnutzung."
        ],
        items: [
          "Laut LICENSE-Datei darf es nicht für einen kommerziellen Zweck genutzt werden, wozu auch die Nutzung in einer Organisation mit mehr als 100 Beschäftigten zählt. Der Lizenzgeber bietet auf Anfrage andere Bedingungen an.",
          "Laut Lizenz wird der Code am 16. März 2029 zu Apache-2.0.",
          "Laut README ist der lokale Speicher SQLite und alle Daten bleiben auf Ihrem Rechner. Prompts gehen weiterhin an den von Ihnen eingerichteten Anbieter.",
          "Auf der Website wurde keine Datenschutzerklärung gefunden, daher kann PromptQuorum keine Aussage zur Telemetrie machen.",
          "Laut README sind Windows-Builds nicht signiert und können SmartScreen auslösen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CodePilot im Vergleich",
        content: [
          "Diese Programmierwerkzeuge stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Geeignet, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "CodePilot",
            "Geeignet, wenn": "Sie eine Desktop-App für viele Anbieter, MCP und Skills wollen",
            Preis: "Kostenlos, BSL 1.1"
          },
          {
            Tool: "[Cline](/de/power-local-llm/cline-review)",
            "Geeignet, wenn": "Sie einen Coding-Agenten im Editor möchten",
            Preis: "Kostenlos"
          },
          {
            Tool: "[OpenCode](/de/power-local-llm/opencode-review)",
            "Geeignet, wenn": "Sie einen Coding-Agenten im Terminal möchten",
            Preis: "Kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist CodePilot Open Source?",
            a: "Nein. Die Lizenz ist die Business Source License 1.1, also quellverfügbar. Die kommerzielle Nutzung ist eingeschränkt, bis der Code am 16. März 2029 zu Apache-2.0 wird."
          },
          {
            q: "Brauche ich die Claude-Code-CLI?",
            a: "Nein. Laut README funktioniert CodePilot mit jedem unterstützten Anbieter auch ohne sie. Die CLI ist nur für direkte Dateiänderungen, Terminalbefehle und Git-Operationen nötig."
          },
          {
            q: "Kann ich es mit Ollama nutzen?",
            a: "Das README nennt Ollama unter den lokalen und selbst betriebenen Anbietern."
          },
          {
            q: "Aktualisiert es sich selbst?",
            a: "Laut README können stabile macOS-Builds in der App aktualisieren, spätere Windows-Versionen nach einer manuellen Erstinstallation ebenfalls; Linux-Updates erfolgen manuell."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "CodePilot eignet sich für Entwickler und Privatpersonen, die einen Desktop-Client für viele Anbieter, MCP-Server und Skills möchten und eine nicht kommerzielle Lizenz akzeptieren.",
          "Die Vorbehalte: Die Lizenz verbietet die kommerzielle Nutzung, die meisten Anbieter sind Cloud-Dienste, und es wurde keine Datenschutzerklärung gefunden."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/op7418/CodePilot) — README und Releases.",
          "[LICENSE](https://github.com/op7418/CodePilot/blob/main/LICENSE) — Business Source License 1.1.",
          "[Releases](https://github.com/op7418/CodePilot/releases) — Version 0.70.1 und Installer.",
          "[codepilot.sh](https://www.codepilot.sh) — Produktwebsite.",
          "[Dokumentation](https://www.codepilot.sh/docs) — Anbieter und Einrichtung."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Cline Rezension](/de/power-local-llm/cline-review) — ein Coding-Agent für Editoren.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — mehr lokale KI-Tools."
        ]
      }
    },
    originalSource: "https://www.codepilot.sh"
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/codepilot-review-hero-es.webp",
    title: "Reseña de CodePilot: cambia entre 17+ proveedores de IA",
    seoTitle: "Reseña de CodePilot: cambia entre 17+ proveedores de IA",
    intro: "CodePilot es un cliente de escritorio, gratuito para uso no comercial, que conecta más de 17 proveedores de IA, incluido Ollama, en una sola interfaz con servidores MCP, skills, memoria y puentes con apps de mensajería. Su código se publica con la Business Source License, no con una licencia de código abierto. Esta reseña cubre descargas, modelos, licencia y privacidad.",
    metaDescription: "CodePilot es un cliente de agentes de IA para macOS, Windows y Linux: cambia entre más de 17 proveedores, Ollama incluido, sin perder contexto. BSL 1.1.",
    twitterDescription: "Reseña de CodePilot: un cliente de escritorio para más de 17 proveedores de IA, con Ollama, MCP y skills. Código disponible bajo BSL 1.1.",
    audience: "Desarrolladores y usuarios avanzados que quieren una app de escritorio para muchos proveedores de IA, servidores MCP y tareas de programación, y que aceptan una licencia de código disponible que limita el uso comercial.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "codepilot review",
    targetKeywords: [
      "reseña codepilot",
      "codepilot ollama",
      "codepilot claude code escritorio",
      "cliente de escritorio agente ia multimodelo",
      "codepilot licencia bsl"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Según su README, CodePilot permite cambiar de proveedor y de modelo a mitad de conversación sin perder el contexto, entre más de 17 proveedores.** Es gratis para uso no comercial con la Business Source License 1.1, que limita el uso comercial. Admite Ollama, pero la mayoría de los proveedores son servicios en la nube.",
    quickAnswerTop: {
      es: {
        question: "¿CodePilot ejecuta modelos de IA en local?",
        answer: "Por sí mismo no. CodePilot es un cliente: se conecta a los proveedores que configures, y el README cita Ollama y LiteLLM como opciones locales y autoalojadas. Casi todos los demás proveedores listados son servicios en la nube. Su ventaja, según el README, es cambiar de proveedor en mitad de la conversación.",
        bullets: [
          "Según el archivo LICENSE, BSL 1.1 permite el uso personal, académico y sin ánimo de lucro y excluye los fines comerciales.",
          "Hay instaladores para macOS, Windows y Linux.",
          "Según el README, todos los datos permanecen en tu equipo en una base SQLite local."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener CodePilot",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-codepilot"
      },
      {
        label: "Configurar CodePilot",
        anchor: "setup"
      },
      {
        label: "Proveedores y modelos",
        anchor: "providers-and-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores habituales",
        anchor: "common-mistakes"
      },
      {
        label: "Licencia y límites",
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
            text: "CodePilot es un cliente de escritorio que permite cambiar entre muchos proveedores de IA en una misma ventana de conversación."
          },
          {
            type: "plain-terms",
            text: "Añades tus propias claves de proveedor o una conexión con Ollama, y luego chateas, ejecutas tareas de programación, añades servidores MCP y programas tareas."
          }
        ],
        items: [
          "El README enumera más de 17 proveedores, entre ellos Anthropic, OpenRouter, AWS Bedrock, Google Vertex AI, Ollama y LiteLLM, además de endpoints compatibles propios.",
          "Añade servidores MCP, skills, un espacio de asistente con archivos de memoria y puentes con Telegram, Feishu, Discord, QQ y WeChat.",
          "La CLI de Claude Code es opcional y habilita ediciones directas de archivos, comandos de terminal y operaciones de git.",
          "La interfaz está disponible en inglés y chino."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio, la licencia y la documentación. PromptQuorum no ha instalado ni probado CodePilot."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener CodePilot",
        content: [
          "**Descarga el instalador para macOS, Windows o Linux desde GitHub Releases.** Compilar desde el código fuente requiere Node.js 24 o posterior."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[codepilot.sh](https://www.codepilot.sh)"
          },
          {
            Elemento: "Descarga de escritorio",
            Enlace: "[Versiones de CodePilot](https://github.com/op7418/CodePilot/releases/latest)"
          },
          {
            Elemento: "Guía de instalación",
            Enlace: "[Guía de instalación](https://www.codepilot.sh/docs/installation)"
          },
          {
            Elemento: "Configurar proveedores",
            Enlace: "[Configuración de proveedores](https://www.codepilot.sh/docs/providers)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[CodePilot en GitHub](https://github.com/op7418/CodePilot)"
          },
          {
            Elemento: "Licencia",
            Enlace: "[Licencia (BSL 1.1)](https://github.com/op7418/CodePilot/blob/main/LICENSE)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Documentación](https://www.codepilot.sh/docs)"
          }
        ],
        note: "macOS 13 o posterior (.dmg para Apple silicon e Intel), Windows x64 (.exe, sin firmar), Linux x64 y arm64 (AppImage, deb, rpm). Las actualizaciones de Linux son manuales."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "CodePilot"
        ],
        rows: [
          {
            Atributo: "Versión",
            CodePilot: "0.70.1 (publicada el 3 de diciembre de 2026)"
          },
          {
            Atributo: "Última actualización",
            CodePilot: "3 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            CodePilot: "Business Source License 1.1 (código disponible; pasa a Apache-2.0 el 16 de marzo de 2029)"
          },
          {
            Atributo: "Plataforma",
            CodePilot: "macOS, Windows, Linux"
          },
          {
            Atributo: "IA",
            CodePilot: "Más de 17 proveedores, incl. Ollama y LiteLLM; endpoints propios compatibles con OpenAI o Anthropic"
          },
          {
            Atributo: "Precio",
            CodePilot: "Gratis para uso no comercial"
          },
          {
            Atributo: "Autor",
            CodePilot: "Desarrollador individual (op7418 en GitHub)"
          }
        ]
      },
      whatIs: {
        id: "what-is-codepilot",
        title: "Qué hace CodePilot",
        content: [
          "**CodePilot es un cliente de escritorio de agentes de IA multimodelo creado con Electron y Next.js.** Según el README, empezó como herramienta de programación y se ha convertido en un escritorio de agentes de propósito general.",
          "Enumera los modos Code, Plan y Ask, control de permisos por acción, volver a un punto de control de la sesión, sesiones en pantalla dividida, un panel de git, un explorador de archivos y seguimiento de tokens y costes.",
          "También enumera servidores MCP por stdio, SSE o HTTP, skills con un mercado skills.sh, un espacio de asistente con archivos de persona y memoria, widgets de interfaz generativa, generación de imágenes con Gemini y un programador de tareas basado en cron.",
          "Un puente remoto conecta Telegram, Feishu, Discord, QQ y WeChat para enviar mensajes desde el móvil y recibir respuestas en el escritorio."
        ]
      },
      setup: {
        id: "setup",
        title: "Configurar CodePilot",
        numberedItems: [
          "Descarga el instalador para tu sistema desde [GitHub Releases](https://github.com/op7418/CodePilot/releases/latest) y abre CodePilot.",
          "Entra en Settings y Providers y añade la clave o el endpoint de un proveedor; para un modelo local elige Ollama o LiteLLM.",
          "Crea una conversación: carpeta de trabajo, modo (Code, Plan o Ask) y modelo.",
          "Opcional: configura el Assistant Workspace, añade servidores MCP e instala la CLI de Claude Code para editar archivos y ejecutar comandos."
        ]
      },
      details: {
        id: "providers-and-models",
        title: "Proveedores y modelos: sobre todo nube, con soporte de Ollama",
        content: [
          "**CodePilot necesita un proveedor antes de hacer nada.** Añades una clave de API o un endpoint en Ajustes y luego cambias de proveedor y modelo en plena conversación.",
          "El README cita Ollama y LiteLLM como opciones locales y autoalojadas."
        ],
        columns: [
          "Ajuste",
          "Qué dice la documentación"
        ],
        rows: [
          {
            Ajuste: "APIs directas",
            "Qué dice la documentación": "Anthropic, OpenRouter"
          },
          {
            Ajuste: "Plataformas en la nube",
            "Qué dice la documentación": "AWS Bedrock, Google Vertex AI"
          },
          {
            Ajuste: "Local y autoalojado",
            "Qué dice la documentación": "Ollama, LiteLLM"
          },
          {
            Ajuste: "Proveedores chinos",
            "Qué dice la documentación": "Zhipu GLM, Kimi, Moonshot, MiniMax, Volcengine Ark, Xiaomi MiMo, Aliyun Bailian"
          },
          {
            Ajuste: "Personalizado",
            "Qué dice la documentación": "Cualquier endpoint compatible con Anthropic u OpenAI"
          },
          {
            Ajuste: "CLI de Claude Code",
            "Qué dice la documentación": "Opcional; necesaria para ediciones directas de archivos, comandos de terminal y operaciones de git"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Planificar antes de cambiar código:** trabaja en modo Plan, pasa a Code y aprueba las acciones una a una.",
          "**Comparar dos respuestas:** abre dos sesiones en pantalla dividida.",
          "**Trabajar desde el móvil:** conecta un bot de Telegram, Feishu, Discord, QQ o WeChat en la página Bridge; cada canal necesita sus credenciales.",
          "**Controlar el gasto:** la página de uso muestra tokens y coste estimado por día."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales",
        items: [
          "**Proveedor añadido pero sin modelos:** revisa la clave y el endpoint y usa el diagnóstico en Settings, Providers. Bedrock y Vertex requieren variables de entorno o permisos adicionales.",
          "**Saltarse la suma de comprobación en Windows:** el instalador no está firmado; compáralo con SHA256SUMS.txt de la misma versión antes de elegir «Ejecutar de todos modos».",
          "**Saltarse el aviso de Gatekeeper en macOS:** el README pide detenerse, volver a descargar e informar si persiste."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Licencia y límites",
        content: [
          "**La licencia es lo principal que hay que revisar: CodePilot es de código disponible bajo BSL 1.1, no de código abierto.** El archivo LICENSE permite uso personal, académico, sin ánimo de lucro y de evaluación."
        ],
        items: [
          "El archivo LICENSE dice que no puede usarse con un fin comercial, lo que incluye su uso interno en una organización con más de 100 empleados. El licenciante ofrece otras condiciones bajo petición.",
          "La licencia indica que el código pasa a Apache-2.0 el 16 de marzo de 2029.",
          "El README dice que el almacenamiento local es SQLite y que todos los datos permanecen en tu equipo. Los prompts siguen yendo al proveedor que configures.",
          "No se encontró una política de privacidad en el sitio web, por lo que PromptQuorum no puede indicar sus prácticas de telemetría.",
          "El README dice que las compilaciones de Windows no están firmadas y pueden activar SmartScreen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CodePilot frente a alternativas",
        content: [
          "Estas herramientas de programación también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "CodePilot",
            "Elígela cuando": "Quieres una app de escritorio para muchos proveedores, MCP y skills",
            Precio: "Gratis, BSL 1.1"
          },
          {
            Herramienta: "[Cline](/es/power-local-llm/cline-review)",
            "Elígela cuando": "Quieres un agente de programación dentro del editor",
            Precio: "Gratis"
          },
          {
            Herramienta: "[OpenCode](/es/power-local-llm/opencode-review)",
            "Elígela cuando": "Quieres un agente de programación en la terminal",
            Precio: "Gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿CodePilot es de código abierto?",
            a: "No. La licencia es la Business Source License 1.1, de código disponible. El uso comercial está restringido hasta que el código pase a Apache-2.0 el 16 de marzo de 2029."
          },
          {
            q: "¿Necesito la CLI de Claude Code?",
            a: "No. Según el README, CodePilot funciona con cualquier proveedor compatible sin ella. La CLI solo hace falta para ediciones directas de archivos, comandos de terminal y operaciones de git."
          },
          {
            q: "¿Puedo usarlo con Ollama?",
            a: "El README incluye Ollama entre los proveedores locales y autoalojados."
          },
          {
            q: "¿Se actualiza solo?",
            a: "Según el README, las compilaciones estables de macOS pueden actualizarse en la app, las versiones posteriores de Windows también tras una primera instalación manual, y en Linux las actualizaciones son manuales."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "CodePilot encaja con desarrolladores y particulares que quieren un cliente de escritorio para muchos proveedores, servidores MCP y skills, y aceptan una licencia no comercial.",
          "Las reservas: la licencia impide el uso comercial, la mayoría de los proveedores son servicios en la nube y no se encontró política de privacidad."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/op7418/CodePilot) — README y versiones.",
          "[LICENSE](https://github.com/op7418/CodePilot/blob/main/LICENSE) — Business Source License 1.1.",
          "[Releases](https://github.com/op7418/CodePilot/releases) — versión 0.70.1 e instaladores.",
          "[codepilot.sh](https://www.codepilot.sh) — sitio del producto.",
          "[Documentación](https://www.codepilot.sh/docs) — proveedores y configuración."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Cline](/es/power-local-llm/cline-review) — un agente de programación para editores.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    },
    originalSource: "https://www.codepilot.sh"
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/codepilot-review-hero-fr.webp",
    title: "Avis CodePilot : changer parmi 17+ IA en pleine discussion",
    seoTitle: "Avis CodePilot : changer parmi 17+ IA en pleine discussion",
    intro: "CodePilot est un client de bureau, gratuit pour un usage non commercial, qui relie plus de 17 fournisseurs d’IA, dont Ollama, dans une seule interface avec serveurs MCP, skills, mémoire et passerelles vers des messageries. Son code est publié sous la Business Source License, pas sous une licence open source. Cet article couvre téléchargements, modèles, licence et confidentialité.",
    metaDescription: "CodePilot est un client d’agent IA pour macOS, Windows et Linux : changez de fournisseur parmi plus de 17, Ollama inclus, sans perdre le contexte. BSL 1.1.",
    twitterDescription: "Avis CodePilot : un client de bureau pour plus de 17 fournisseurs d’IA, dont Ollama, avec MCP et compétences. Source disponible sous BSL 1.1.",
    audience: "Développeurs et utilisateurs avancés qui veulent une application de bureau pour de nombreux fournisseurs d’IA, des serveurs MCP et des tâches de programmation, et qui acceptent une licence à code disponible limitant l’usage commercial.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "codepilot review",
    targetKeywords: [
      "test codepilot",
      "codepilot ollama",
      "codepilot claude code bureau",
      "client de bureau agent ia multi-modèles",
      "codepilot licence bsl"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selon son README, CodePilot permet de changer de fournisseur et de modèle en pleine conversation sans perdre le contexte, parmi plus de 17 fournisseurs.** Il est gratuit pour un usage non commercial sous la Business Source License 1.1, qui limite l’usage commercial. Ollama est pris en charge, mais la plupart des fournisseurs cités sont des services cloud.",
    quickAnswerTop: {
      fr: {
        question: "CodePilot exécute-t-il des modèles d’IA en local ?",
        answer: "Pas lui-même. CodePilot est un client : il se connecte aux fournisseurs que vous configurez, et le README cite Ollama et LiteLLM comme options locales et auto-hébergées. La plupart des autres fournisseurs listés sont des services cloud. Son atout, selon le README : changer de fournisseur en pleine conversation.",
        bullets: [
          "Selon le fichier LICENSE, la BSL 1.1 autorise l’usage personnel, académique et associatif et exclut les fins commerciales.",
          "Des installateurs existent pour macOS, Windows et Linux.",
          "Selon le README, toutes les données restent sur votre machine dans une base SQLite locale."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir CodePilot",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Fonctions",
        anchor: "what-is-codepilot"
      },
      {
        label: "Configurer CodePilot",
        anchor: "setup"
      },
      {
        label: "Fournisseurs et modèles",
        anchor: "providers-and-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Licence et limites",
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
        label: "Lectures associées",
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
            text: "CodePilot est un client de bureau qui permet de passer d’un fournisseur d’IA à l’autre dans une même fenêtre de conversation."
          },
          {
            type: "plain-terms",
            text: "Vous ajoutez vos propres clés de fournisseur ou une connexion Ollama, puis vous discutez, lancez des tâches de programmation, ajoutez des serveurs MCP et planifiez des tâches."
          }
        ],
        items: [
          "Le README cite plus de 17 fournisseurs, dont Anthropic, OpenRouter, AWS Bedrock, Google Vertex AI, Ollama et LiteLLM, ainsi que des points d’accès compatibles personnalisés.",
          "Il ajoute des serveurs MCP, des skills, un espace assistant avec fichiers de mémoire et des passerelles vers Telegram, Feishu, Discord, QQ et WeChat.",
          "La CLI Claude Code est facultative et permet l’édition directe de fichiers, les commandes de terminal et les opérations git.",
          "L’interface existe en anglais et en chinois."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le dépôt, la licence et la documentation. PromptQuorum n’a ni installé ni testé CodePilot."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir CodePilot",
        content: [
          "**Téléchargez l’installateur pour macOS, Windows ou Linux depuis GitHub Releases.** La compilation depuis les sources demande Node.js 24 ou plus récent."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[codepilot.sh](https://www.codepilot.sh)"
          },
          {
            "Élément": "Téléchargement bureau",
            Lien: "[Versions de CodePilot](https://github.com/op7418/CodePilot/releases/latest)"
          },
          {
            "Élément": "Guide d’installation",
            Lien: "[Guide d’installation](https://www.codepilot.sh/docs/installation)"
          },
          {
            "Élément": "Configurer les fournisseurs",
            Lien: "[Configuration des fournisseurs](https://www.codepilot.sh/docs/providers)"
          },
          {
            "Élément": "Code source",
            Lien: "[CodePilot sur GitHub](https://github.com/op7418/CodePilot)"
          },
          {
            "Élément": "Licence",
            Lien: "[Licence (BSL 1.1)](https://github.com/op7418/CodePilot/blob/main/LICENSE)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Documentation](https://www.codepilot.sh/docs)"
          }
        ],
        note: "macOS 13 ou plus récent (.dmg Apple silicon et Intel), Windows x64 (.exe, non signé), Linux x64 et arm64 (AppImage, deb, rpm). Les mises à jour Linux sont manuelles."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "CodePilot"
        ],
        rows: [
          {
            "Critère": "Version",
            CodePilot: "0.70.1 (publiée le 3 décembre 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            CodePilot: "3 décembre 2026"
          },
          {
            "Critère": "Licence",
            CodePilot: "Business Source License 1.1 (code disponible ; passe sous Apache-2.0 le 16 mars 2029)"
          },
          {
            "Critère": "Plateforme",
            CodePilot: "macOS, Windows, Linux"
          },
          {
            "Critère": "IA",
            CodePilot: "Plus de 17 fournisseurs dont Ollama et LiteLLM ; points d’accès compatibles OpenAI ou Anthropic"
          },
          {
            "Critère": "Prix",
            CodePilot: "Gratuit pour un usage non commercial"
          },
          {
            "Critère": "Auteur",
            CodePilot: "Développeur indépendant (op7418 sur GitHub)"
          }
        ]
      },
      whatIs: {
        id: "what-is-codepilot",
        title: "Ce que fait CodePilot",
        content: [
          "**CodePilot est un client de bureau d’agents IA multi-modèles construit avec Electron et Next.js.** Selon le README, il est né comme outil de programmation et est devenu un bureau d’agents généraliste.",
          "Il cite les modes Code, Plan et Ask, le contrôle des permissions par action, le retour à un point de contrôle de la session, les sessions en écran partagé, un panneau git, un explorateur de fichiers et le suivi des jetons et des coûts.",
          "Il cite aussi des serveurs MCP en stdio, SSE ou HTTP, des skills avec une place de marché skills.sh, un espace assistant avec fichiers de persona et de mémoire, des widgets d’interface générative, la génération d’images avec Gemini et un planificateur de tâches basé sur cron.",
          "Une passerelle distante relie Telegram, Feishu, Discord, QQ et WeChat : vous envoyez des messages depuis le téléphone et recevez les réponses sur le bureau."
        ]
      },
      setup: {
        id: "setup",
        title: "Configurer CodePilot",
        numberedItems: [
          "Téléchargez l’installateur pour votre système sur [GitHub Releases](https://github.com/op7418/CodePilot/releases/latest) et lancez CodePilot.",
          "Ouvrez Settings puis Providers et ajoutez la clé ou le point d’accès d’un fournisseur ; pour un modèle local, choisissez Ollama ou LiteLLM.",
          "Créez une conversation : dossier de travail, mode (Code, Plan ou Ask) et modèle.",
          "En option : configurez l’Assistant Workspace, ajoutez des serveurs MCP et installez la CLI Claude Code pour modifier des fichiers et lancer des commandes."
        ]
      },
      details: {
        id: "providers-and-models",
        title: "Fournisseurs et modèles : surtout cloud, Ollama pris en charge",
        content: [
          "**CodePilot a besoin d’un fournisseur avant de faire quoi que ce soit.** Vous ajoutez une clé d’API ou un point d’accès dans les réglages, puis changez de fournisseur et de modèle en pleine conversation.",
          "Le README cite Ollama et LiteLLM comme options locales et auto-hébergées."
        ],
        columns: [
          "Réglage",
          "Ce que dit la doc"
        ],
        rows: [
          {
            "Réglage": "API directes",
            "Ce que dit la doc": "Anthropic, OpenRouter"
          },
          {
            "Réglage": "Plateformes cloud",
            "Ce que dit la doc": "AWS Bedrock, Google Vertex AI"
          },
          {
            "Réglage": "Local et auto-hébergé",
            "Ce que dit la doc": "Ollama, LiteLLM"
          },
          {
            "Réglage": "Fournisseurs chinois",
            "Ce que dit la doc": "Zhipu GLM, Kimi, Moonshot, MiniMax, Volcengine Ark, Xiaomi MiMo, Aliyun Bailian"
          },
          {
            "Réglage": "Personnalisé",
            "Ce que dit la doc": "Tout point d’accès compatible Anthropic ou OpenAI"
          },
          {
            "Réglage": "CLI Claude Code",
            "Ce que dit la doc": "Facultative ; nécessaire pour l’édition directe de fichiers, les commandes de terminal et les opérations git"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Planifier avant de modifier :** travaillez en mode Plan, puis passez en mode Code et validez les actions une à une.",
          "**Comparer deux réponses :** ouvrez deux sessions côte à côte en écran partagé.",
          "**Travailler depuis le téléphone :** reliez un bot Telegram, Feishu, Discord, QQ ou WeChat sur la page Bridge ; chaque canal exige ses propres identifiants.",
          "**Suivre les dépenses :** la page d’utilisation affiche les jetons et une estimation des coûts par jour."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Fournisseur ajouté mais aucun modèle :** vérifiez la clé et le point d’accès, puis lancez le diagnostic dans Settings, Providers. Bedrock et Vertex demandent des variables d’environnement ou des droits supplémentaires.",
          "**Ignorer la somme de contrôle sous Windows :** l’installateur n’est pas signé ; comparez-le à SHA256SUMS.txt de la même version avant de choisir « Exécuter quand même ».",
          "**Contourner l’alerte Gatekeeper sur macOS :** le README demande d’arrêter, de retélécharger et de signaler si elle persiste."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Licence et limites",
        content: [
          "**La licence est le point principal à vérifier : CodePilot est à code disponible sous BSL 1.1, pas open source.** Le fichier LICENSE autorise l’usage personnel, académique, associatif et d’évaluation."
        ],
        items: [
          "Le fichier LICENSE interdit un usage à des fins commerciales, ce qui inclut l’usage interne dans une organisation de plus de 100 employés. Le détenteur propose d’autres conditions sur demande.",
          "La licence indique que le code passe sous Apache-2.0 le 16 mars 2029.",
          "Le README indique que le stockage local est SQLite et que toutes les données restent sur votre machine. Les prompts vont toujours au fournisseur que vous configurez.",
          "Aucune politique de confidentialité n’a été trouvée sur le site ; PromptQuorum ne peut donc pas décrire sa télémétrie.",
          "Le README indique que les builds Windows ne sont pas signés et peuvent déclencher SmartScreen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CodePilot face aux alternatives",
        content: [
          "Ces outils de programmation figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "CodePilot",
            "À choisir si": "Vous voulez une application de bureau pour de nombreux fournisseurs, MCP et skills",
            Prix: "Gratuit, BSL 1.1"
          },
          {
            Outil: "[Cline](/fr/power-local-llm/cline-review)",
            "À choisir si": "Vous voulez un agent de programmation dans l’éditeur",
            Prix: "Gratuit"
          },
          {
            Outil: "[OpenCode](/fr/power-local-llm/opencode-review)",
            "À choisir si": "Vous voulez un agent de programmation dans le terminal",
            Prix: "Gratuit"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "CodePilot est-il open source ?",
            a: "Non. La licence est la Business Source License 1.1, à code disponible. L’usage commercial est restreint jusqu’au passage du code sous Apache-2.0 le 16 mars 2029."
          },
          {
            q: "Ai-je besoin de la CLI Claude Code ?",
            a: "Non. Selon le README, CodePilot fonctionne sans elle avec tout fournisseur pris en charge. La CLI n’est nécessaire que pour l’édition directe de fichiers, les commandes de terminal et les opérations git."
          },
          {
            q: "Puis-je l’utiliser avec Ollama ?",
            a: "Le README range Ollama parmi les fournisseurs locaux et auto-hébergés."
          },
          {
            q: "Se met-il à jour seul ?",
            a: "Selon le README, les builds stables macOS peuvent se mettre à jour dans l’application, les versions Windows suivantes aussi après une première installation manuelle, et les mises à jour Linux sont manuelles."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "CodePilot convient aux développeurs et particuliers qui veulent un client de bureau pour de nombreux fournisseurs, serveurs MCP et skills, et acceptent une licence non commerciale.",
          "Les réserves : la licence interdit l’usage commercial, la plupart des fournisseurs sont des services cloud et aucune politique de confidentialité n’a été trouvée."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/op7418/CodePilot) — README et versions.",
          "[LICENSE](https://github.com/op7418/CodePilot/blob/main/LICENSE) — Business Source License 1.1.",
          "[Releases](https://github.com/op7418/CodePilot/releases) — version 0.70.1 et installateurs.",
          "[codepilot.sh](https://www.codepilot.sh) — site du produit.",
          "[Documentation](https://www.codepilot.sh/docs) — fournisseurs et installation."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis Cline](/fr/power-local-llm/cline-review) — un agent de programmation pour éditeurs.",
          "[Annuaire des apps d’IA locale](/fr/directory) — plus d’outils d’IA locale."
        ]
      }
    },
    originalSource: "https://www.codepilot.sh"
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/codepilot-review-hero-ja.webp",
    title: "CodePilotレビュー：会話中に17社以上のAIを切替",
    seoTitle: "CodePilotレビュー：会話中に17社以上のAIを切替",
    intro: "CodePilotは、Ollamaを含む17以上のAIプロバイダーを、MCPサーバー、スキル、メモリ、チャットアプリ連携とともに1つの画面で使える、非商用なら無料のデスクトップクライアントです。ソースコードはBusiness Source Licenseで公開されており、オープンソースライセンスではありません。このレビューではダウンロード、モデル、ライセンス、プライバシーを扱います。",
    metaDescription: "CodePilotはmacOS・Windows・Linux向けのAIエージェントクライアント。Ollamaを含む17以上のプロバイダーを、文脈を保ったまま切り替えられます。BSL 1.1。",
    twitterDescription: "CodePilotレビュー：Ollamaを含む17以上のAIプロバイダーを1つにまとめ、MCPとスキルに対応。ソース公開はBSL 1.1。",
    audience: "多くのAIプロバイダー、MCPサーバー、コーディング作業を1つのデスクトップアプリで扱いたく、商用利用を制限するソース公開ライセンスを受け入れられる開発者や上級ユーザー。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "codepilot review",
    targetKeywords: [
      "codepilot レビュー",
      "codepilot ollama",
      "codepilot claude code デスクトップ",
      "マルチモデル aiエージェント デスクトップクライアント",
      "codepilot bsl ライセンス"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**READMEによれば、CodePilotは17以上のプロバイダーを、文脈を失わずに会話の途中で切り替えられます。** 非商用なら無料で、商用利用を制限するBusiness Source License 1.1が適用されます。Ollamaに対応しますが、挙げられたプロバイダーの多くはクラウドサービスです。",
    quickAnswerTop: {
      ja: {
        question: "CodePilotはAIモデルをローカルで実行しますか？",
        answer: "CodePilot自体は実行しません。設定したプロバイダーに接続するクライアントで、READMEはOllamaとLiteLLMをローカルおよびセルフホストの選択肢として挙げています。ほかの多くのプロバイダーはクラウドサービスです。READMEによると、会話の途中でプロバイダーを切り替えられるのが特長です。",
        bullets: [
          "LICENSEファイルによると、BSL 1.1は個人・学術・非営利の利用を認め、商用目的を除外しています。",
          "macOS、Windows、Linux向けのインストーラーがあります。",
          "READMEによると、すべてのデータはローカルのSQLiteデータベースに保存され、お使いのマシンに残ります。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "CodePilotの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "主な機能",
        anchor: "what-is-codepilot"
      },
      {
        label: "CodePilotの設定手順",
        anchor: "setup"
      },
      {
        label: "プロバイダーとモデル",
        anchor: "providers-and-models"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "ライセンスと制限",
        anchor: "privacy"
      },
      {
        label: "代替候補",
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
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CodePilotは、1つの会話画面で多数のAIプロバイダーを切り替えられるデスクトップクライアントです。"
          },
          {
            type: "plain-terms",
            text: "自分のプロバイダーキーまたはOllama接続を登録すると、チャット、コーディング作業、MCPサーバーの追加、タスクのスケジュール実行ができます。"
          }
        ],
        items: [
          "READMEには、Anthropic、OpenRouter、AWS Bedrock、Google Vertex AI、Ollama、LiteLLMなど17以上のプロバイダーと、互換のカスタムエンドポイントが挙げられています。",
          "MCPサーバー、スキル、メモリファイル付きのアシスタントワークスペース、Telegram・Feishu・Discord・QQ・WeChatへのブリッジが加わります。",
          "Claude Code CLIは任意で、ファイルの直接編集、ターミナルコマンド、git操作が使えるようになります。",
          "画面は英語と中国語に対応しています。"
        ],
        callouts: [
          {
            type: "note",
            text: "リポジトリ、ライセンス、ドキュメントに基づきます。PromptQuorumはCodePilotをインストールも検証もしていません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "CodePilotを入手する",
        content: [
          "**GitHub ReleasesからmacOS、Windows、Linux向けのインストーラーをダウンロードします。** ソースからビルドするにはNode.js 24以降が必要です。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[codepilot.sh](https://www.codepilot.sh)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[CodePilotのリリース](https://github.com/op7418/CodePilot/releases/latest)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[インストールガイド](https://www.codepilot.sh/docs/installation)"
          },
          {
            "項目": "プロバイダー設定",
            "リンク": "[プロバイダーの設定](https://www.codepilot.sh/docs/providers)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのCodePilot](https://github.com/op7418/CodePilot)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス（BSL 1.1）](https://github.com/op7418/CodePilot/blob/main/LICENSE)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://www.codepilot.sh/docs)"
          }
        ],
        note: "macOS 13以降（Apple silicon・Intel向け.dmg）、Windows x64（.exe、未署名）、Linux x64・arm64（AppImage、deb、rpm）。Linuxのアップデートは手動です。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "CodePilot"
        ],
        rows: [
          {
            "項目": "バージョン",
            CodePilot: "0.70.1（2026年12月3日公開）"
          },
          {
            "項目": "最終更新",
            CodePilot: "2026年12月3日"
          },
          {
            "項目": "ライセンス",
            CodePilot: "Business Source License 1.1（ソース公開。2029年3月16日にApache-2.0へ移行）"
          },
          {
            "項目": "プラットフォーム",
            CodePilot: "macOS、Windows、Linux"
          },
          {
            "項目": "AI",
            CodePilot: "OllamaやLiteLLMを含む17以上のプロバイダー、OpenAI・Anthropic互換のカスタムエンドポイント"
          },
          {
            "項目": "価格",
            CodePilot: "非商用利用は無料"
          },
          {
            "項目": "作者",
            CodePilot: "個人開発者（GitHubのop7418）"
          }
        ]
      },
      whatIs: {
        id: "what-is-codepilot",
        title: "CodePilotの機能",
        content: [
          "**CodePilotは、ElectronとNext.jsで作られたマルチモデルAIエージェントのデスクトップクライアントです。** READMEによると、コーディングツールとして始まり、汎用のエージェントデスクトップへ発展しました。",
          "Code・Plan・Askの各モード、操作ごとの権限制御、セッションのチェックポイントへの巻き戻し、画面分割セッション、gitパネル、ファイルブラウザ、トークンとコストの追跡が挙げられています。",
          "stdio・SSE・HTTPのMCPサーバー、skills.shマーケットプレイスを含むスキル、ペルソナとメモリのファイルを持つアシスタントワークスペース、生成UIウィジェット、Geminiによる画像生成、cronベースのタスクスケジューラーも挙げられています。",
          "リモートブリッジはTelegram、Feishu、Discord、QQ、WeChatに接続し、スマートフォンからメッセージを送ってデスクトップで返信を受け取れます。"
        ]
      },
      setup: {
        id: "setup",
        title: "CodePilotの設定手順",
        numberedItems: [
          "[GitHub Releases](https://github.com/op7418/CodePilot/releases/latest)からOSに合うインストーラーを入手し、起動します。",
          "SettingsのProvidersを開き、プロバイダーのキーまたはエンドポイントを登録します。ローカルモデルはOllamaかLiteLLMを選びます。",
          "会話を作成し、作業フォルダ、モード（Code・Plan・Ask）、モデルを選びます。",
          "任意で、Assistant Workspaceの設定、MCPサーバーの追加、ファイル編集とコマンド実行用のClaude Code CLI導入を行います。"
        ]
      },
      details: {
        id: "providers-and-models",
        title: "プロバイダーとモデル：主にクラウド、Ollamaに対応",
        content: [
          "**CodePilotは、プロバイダーを設定するまで何もできません。** 設定でAPIキーまたはエンドポイントを追加し、会話の途中でもプロバイダーとモデルを切り替えられます。",
          "READMEはOllamaとLiteLLMをローカルおよびセルフホストの選択肢として挙げています。"
        ],
        columns: [
          "設定",
          "ドキュメントの記載"
        ],
        rows: [
          {
            "設定": "直接API",
            "ドキュメントの記載": "Anthropic、OpenRouter"
          },
          {
            "設定": "クラウドプラットフォーム",
            "ドキュメントの記載": "AWS Bedrock、Google Vertex AI"
          },
          {
            "設定": "ローカル・セルフホスト",
            "ドキュメントの記載": "Ollama、LiteLLM"
          },
          {
            "設定": "中国系プロバイダー",
            "ドキュメントの記載": "Zhipu GLM、Kimi、Moonshot、MiniMax、Volcengine Ark、Xiaomi MiMo、Aliyun Bailian"
          },
          {
            "設定": "カスタム",
            "ドキュメントの記載": "Anthropic互換またはOpenAI互換のエンドポイント"
          },
          {
            "設定": "Claude Code CLI",
            "ドキュメントの記載": "任意。ファイルの直接編集、ターミナルコマンド、git操作に必要"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**変更前に計画する：** Planモードで方針を固め、Codeモードに切り替えて操作を1つずつ承認します。",
          "**回答を比べる：** 分割画面で2つのセッションを並べます。",
          "**スマートフォンから指示する：** BridgeページでTelegram、Feishu、Discord、QQ、WeChatのボットを接続します。各チャネルに認証情報が必要です。",
          "**費用を確認する：** 使用状況ページで日ごとのトークン数と推定費用が見られます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**プロバイダーを追加したのにモデルが出ない：** キーとエンドポイントを確認し、SettingsのProvidersで診断を実行します。BedrockとVertexは追加の環境変数や権限が必要です。",
          "**Windowsでチェックサムを確認しない：** インストーラーは未署名です。「実行」を選ぶ前に同じリリースのSHA256SUMS.txtと照合します。",
          "**macOSのGatekeeper警告を回避する：** READMEは中止して再ダウンロードし、続く場合は報告するよう求めています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "ライセンスと制限",
        content: [
          "**まず確認すべきはライセンスです。CodePilotはBSL 1.1のソース公開ソフトウェアで、オープンソースではありません。** LICENSEファイルは、個人、学術、非営利、評価目的の利用を認めています。"
        ],
        items: [
          "LICENSEファイルでは、商用目的での利用は認められず、従業員100人超の組織内での利用もこれに含まれます。ライセンス提供者は、問い合わせに応じて別の条件を提示するとしています。",
          "ライセンスによると、コードは2029年3月16日にApache-2.0へ移行します。",
          "READMEによると、ローカルストレージはSQLiteで、すべてのデータはお使いのマシンに残ります。プロンプトは、設定したプロバイダーには送られます。",
          "公式サイトにはプライバシーポリシーが見つからなかったため、PromptQuorumはテレメトリーの扱いを説明できません。",
          "READMEによると、Windows版は未署名でSmartScreenが表示される場合があります。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CodePilotと代替ツール",
        content: [
          "次のコーディングツールもディレクトリに掲載しています。"
        ],
        columns: [
          "ツール",
          "選ぶ場面",
          "価格"
        ],
        rows: [
          {
            "ツール": "CodePilot",
            "選ぶ場面": "多数のプロバイダー、MCP、スキルを1つのデスクトップアプリで使いたい",
            "価格": "無料、BSL 1.1"
          },
          {
            "ツール": "[Cline](/ja/power-local-llm/cline-review)",
            "選ぶ場面": "エディタ内で動くコーディングエージェントが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "選ぶ場面": "ターミナルで使うコーディングエージェントが欲しい",
            "価格": "無料"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "CodePilotはオープンソースですか？",
            a: "いいえ。ライセンスはソース公開のBusiness Source License 1.1です。2029年3月16日にコードがApache-2.0へ移行するまで、商用利用は制限されます。"
          },
          {
            q: "Claude Code CLIは必要ですか？",
            a: "いいえ。READMEによると、対応プロバイダーならCLIなしでも使えます。CLIが必要なのは、ファイルの直接編集、ターミナルコマンド、git操作だけです。"
          },
          {
            q: "Ollamaと使えますか？",
            a: "READMEはOllamaをローカルおよびセルフホストのプロバイダーに挙げています。"
          },
          {
            q: "自動で更新されますか？",
            a: "READMEによると、macOSの安定版はアプリ内で更新でき、Windowsも手動での初回インストール後はアプリ内で更新できます。Linuxの更新は手動です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "CodePilotは、多数のプロバイダー、MCPサーバー、スキルを1つのデスクトップクライアントで使いたく、非商用ライセンスを受け入れられる開発者や個人に向いています。",
          "留意点：ライセンスが商用利用を認めないこと、プロバイダーの多くがクラウドサービスであること、プライバシーポリシーが見つからなかったことです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/op7418/CodePilot) — READMEとリリース。",
          "[LICENSE](https://github.com/op7418/CodePilot/blob/main/LICENSE) — Business Source License 1.1。",
          "[Releases](https://github.com/op7418/CodePilot/releases) — バージョン0.70.1とインストーラー。",
          "[codepilot.sh](https://www.codepilot.sh) — 製品サイト。",
          "[ドキュメント](https://www.codepilot.sh/docs) — プロバイダーとセットアップ。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Clineレビュー](/ja/power-local-llm/cline-review) — エディタ向けのコーディングエージェント。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    },
    originalSource: "https://www.codepilot.sh"
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/codepilot-review-hero-zh.webp",
    title: "CodePilot 评测：对话中途切换 17+ 家 AI 服务商",
    seoTitle: "CodePilot 评测：对话中途切换 17+ 家 AI 服务商",
    intro: "CodePilot 是一款非商业用途免费的桌面客户端，把包括 Ollama 在内的 17 种以上 AI 服务商，连同 MCP 服务器、技能、记忆和聊天应用桥接，集中在同一个界面里。源代码采用 Business Source License，并非开源许可证。本文评测涵盖下载、模型、许可证和隐私。",
    metaDescription: "CodePilot 是支持 macOS、Windows 和 Linux 的 AI 智能体客户端：可在 17 家以上服务商（含 Ollama）间切换且保留上下文。BSL 1.1 许可证。",
    twitterDescription: "CodePilot 评测：一个桌面客户端连接 17 家以上 AI 服务商（含 Ollama），支持 MCP 与技能。源代码以 BSL 1.1 提供。",
    audience: "希望用一个桌面应用同时使用多家 AI 服务商、MCP 服务器和编程任务，并能接受限制商业使用的源码可用许可证的开发者和进阶用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "codepilot review",
    targetKeywords: [
      "codepilot 评测",
      "codepilot ollama",
      "codepilot claude code 桌面",
      "多模型 ai 智能体 桌面客户端",
      "codepilot bsl 许可证"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据其 README，CodePilot 可在对话中途切换服务商和模型而不丢失上下文，支持 17 家以上服务商。** 非商业使用免费，采用限制商业使用的 Business Source License 1.1。支持 Ollama，但所列服务商大多是云服务。",
    quickAnswerTop: {
      zh: {
        question: "CodePilot 会在本地运行 AI 模型吗？",
        answer: "它本身不会。CodePilot 是客户端，连接你配置的服务商，README 将 Ollama 和 LiteLLM 列为本地与自托管选项。其余列出的服务商大多是云服务。据 README，它的亮点是可以在对话中途切换服务商。",
        bullets: [
          "据 LICENSE 文件，BSL 1.1 允许个人、学术和非营利使用，不允许商业目的。",
          "提供 macOS、Windows 和 Linux 安装包。",
          "据 README，所有数据都保存在你电脑上的本地 SQLite 数据库中。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 CodePilot",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-codepilot"
      },
      {
        label: "设置 CodePilot",
        anchor: "setup"
      },
      {
        label: "服务商与模型",
        anchor: "providers-and-models"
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
        label: "许可证与局限",
        anchor: "privacy"
      },
      {
        label: "同类工具",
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
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CodePilot 是一款桌面客户端，可在同一个对话窗口里切换多家 AI 服务商。"
          },
          {
            type: "plain-terms",
            text: "你添加自己的服务商密钥或 Ollama 连接，然后即可聊天、执行编程任务、添加 MCP 服务器并安排定时任务。"
          }
        ],
        items: [
          "README 列出 17 种以上服务商，包括 Anthropic、OpenRouter、AWS Bedrock、Google Vertex AI、Ollama 和 LiteLLM，以及自定义兼容端点。",
          "它还提供 MCP 服务器、技能、带记忆文件的助手工作区，以及连接 Telegram、飞书、Discord、QQ 和微信的桥接。",
          "Claude Code CLI 为可选项，可启用直接编辑文件、终端命令和 git 操作。",
          "界面提供英文和中文。"
        ],
        callouts: [
          {
            type: "note",
            text: "本文依据代码仓库、许可证和文档；PromptQuorum 未安装也未测试过 CodePilot。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 CodePilot",
        content: [
          "**从 GitHub Releases 下载适用于 macOS、Windows 或 Linux 的安装程序。** 从源码构建需要 Node.js 24 或更高版本。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[codepilot.sh](https://www.codepilot.sh)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[CodePilot 发布页](https://github.com/op7418/CodePilot/releases/latest)"
          },
          {
            "项目": "安装指南",
            "链接": "[安装指南](https://www.codepilot.sh/docs/installation)"
          },
          {
            "项目": "服务商设置",
            "链接": "[服务商设置](https://www.codepilot.sh/docs/providers)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 CodePilot](https://github.com/op7418/CodePilot)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证（BSL 1.1）](https://github.com/op7418/CodePilot/blob/main/LICENSE)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://www.codepilot.sh/docs)"
          }
        ],
        note: "macOS 13 或更高版本（Apple silicon 和 Intel 的 .dmg）、Windows x64（.exe，未签名）、Linux x64 和 arm64（AppImage、deb、rpm）。Linux 需手动更新。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "CodePilot"
        ],
        rows: [
          {
            "项目": "版本",
            CodePilot: "0.70.1（2026年12月3日发布）"
          },
          {
            "项目": "最近更新",
            CodePilot: "2026年12月3日"
          },
          {
            "项目": "许可证",
            CodePilot: "Business Source License 1.1（源码可用；2029年3月16日转为 Apache-2.0）"
          },
          {
            "项目": "平台",
            CodePilot: "macOS、Windows、Linux"
          },
          {
            "项目": "AI",
            CodePilot: "17 种以上服务商，含 Ollama 和 LiteLLM；兼容 OpenAI 或 Anthropic 的自定义端点"
          },
          {
            "项目": "价格",
            CodePilot: "非商业使用免费"
          },
          {
            "项目": "作者",
            CodePilot: "个人开发者（GitHub 上的 op7418）"
          }
        ]
      },
      whatIs: {
        id: "what-is-codepilot",
        title: "CodePilot 的功能",
        content: [
          "**CodePilot 是一款用 Electron 和 Next.js 构建的多模型 AI 智能体桌面客户端。** 据 README，它起初是编程工具，后来发展为通用的智能体桌面。",
          "README 列出了 Code、Plan、Ask 三种模式、按操作的权限控制、将会话回退到检查点、分屏会话、git 面板、文件浏览器以及 token 与费用统计。",
          "它还列出了通过 stdio、SSE 或 HTTP 接入的 MCP 服务器、含 skills.sh 市场的技能、带人设和记忆文件的助手工作区、生成式 UI 组件、使用 Gemini 的图像生成，以及基于 cron 的任务调度器。",
          "远程桥接可连接 Telegram、飞书、Discord、QQ 和微信，让你从手机发送消息，在桌面端获得回复。"
        ]
      },
      setup: {
        id: "setup",
        title: "设置 CodePilot",
        numberedItems: [
          "从 [GitHub Releases](https://github.com/op7418/CodePilot/releases/latest) 下载对应系统的安装包并启动。",
          "打开 Settings 中的 Providers，添加服务商的密钥或接口地址；本地模型请选 Ollama 或 LiteLLM。",
          "新建对话：选择工作目录、模式（Code、Plan 或 Ask）和模型。",
          "可选：配置 Assistant Workspace、添加 MCP 服务器，并安装 Claude Code CLI 以编辑文件和执行命令。"
        ]
      },
      details: {
        id: "providers-and-models",
        title: "服务商与模型：以云端为主，支持 Ollama",
        content: [
          "**CodePilot 需要先配置服务商才能工作。** 你在设置中添加 API 密钥或端点，之后可在对话中途切换服务商和模型。",
          "README 将 Ollama 和 LiteLLM 列为本地与自托管选项。"
        ],
        columns: [
          "设置",
          "文档说明"
        ],
        rows: [
          {
            "设置": "直连 API",
            "文档说明": "Anthropic、OpenRouter"
          },
          {
            "设置": "云平台",
            "文档说明": "AWS Bedrock、Google Vertex AI"
          },
          {
            "设置": "本地与自托管",
            "文档说明": "Ollama、LiteLLM"
          },
          {
            "设置": "国内服务商",
            "文档说明": "智谱 GLM、Kimi、Moonshot、MiniMax、火山方舟、小米 MiMo、阿里云百炼"
          },
          {
            "设置": "自定义",
            "文档说明": "任何兼容 Anthropic 或 OpenAI 的端点"
          },
          {
            "设置": "Claude Code CLI",
            "文档说明": "可选；直接编辑文件、终端命令和 git 操作需要它"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**先规划再改代码：** 在 Plan 模式下制定方案，再切换到 Code 模式逐项批准操作。",
          "**对比两个回答：** 用分屏并排打开两个会话。",
          "**用手机指挥：** 在 Bridge 页面连接 Telegram、飞书、Discord、QQ 或微信机器人，每个渠道需要单独的凭据。",
          "**关注费用：** 用量页面按天显示 token 数和费用估算。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**添加了服务商却没有模型：** 检查密钥和接口地址，再在 Settings 的 Providers 中运行诊断。Bedrock 和 Vertex 还需要额外的环境变量或权限配置。",
          "**Windows 上跳过校验：** 安装包未签名，选择“仍要运行”前请与同一版本的 SHA256SUMS.txt 核对。",
          "**绕过 macOS 的 Gatekeeper 警告：** README 要求停止操作、重新下载，若仍出现请反馈。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "许可证与局限",
        content: [
          "**首先要核对的是许可证：CodePilot 是 BSL 1.1 的源码可用软件，并非开源。** LICENSE 文件允许个人、学术、非营利和评估用途。"
        ],
        items: [
          "LICENSE 文件规定不得用于商业目的，其中包括在员工超过 100 人的组织内部使用。许可方表示可应要求提供其他条款。",
          "许可证称代码将在 2029年3月16日转为 Apache-2.0。",
          "据 README，本地存储为 SQLite，所有数据保留在你的电脑上。提示词仍会发送给你配置的服务商。",
          "官网上未找到隐私政策，因此 PromptQuorum 无法说明其遥测做法。",
          "据 README，Windows 版本未签名，可能触发 SmartScreen。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CodePilot 与替代方案",
        content: [
          "以下编程工具也收录在目录中。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "CodePilot",
            "适合场景": "想用一个桌面应用同时使用多家服务商、MCP 和技能",
            "价格": "免费，BSL 1.1"
          },
          {
            "工具": "[Cline](/zh/power-local-llm/cline-review)",
            "适合场景": "想要在编辑器内运行的编程智能体",
            "价格": "免费"
          },
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "适合场景": "想要在终端中使用的编程智能体",
            "价格": "免费"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "CodePilot 是开源的吗？",
            a: "不是。许可证是 Business Source License 1.1，属于源码可用。在代码于 2029年3月16日转为 Apache-2.0 之前，商业使用受限。"
          },
          {
            q: "需要 Claude Code CLI 吗？",
            a: "不需要。据 README，CodePilot 可在没有它的情况下使用任何受支持的服务商。只有直接编辑文件、终端命令和 git 操作才需要 CLI。"
          },
          {
            q: "可以搭配 Ollama 使用吗？",
            a: "README 将 Ollama 列在本地与自托管服务商中。"
          },
          {
            q: "它会自动更新吗？",
            a: "据 README，macOS 稳定版可在应用内更新，Windows 在手动安装首个支持版本后也可在应用内更新，Linux 需手动更新。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "CodePilot 适合想用一个桌面客户端同时使用多家服务商、MCP 服务器和技能，并能接受非商业许可证的开发者和个人。",
          "需要留意：许可证禁止商业使用，大多数服务商是云服务，且未找到隐私政策。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/op7418/CodePilot) — README 与发布。",
          "[LICENSE](https://github.com/op7418/CodePilot/blob/main/LICENSE) — Business Source License 1.1。",
          "[Releases](https://github.com/op7418/CodePilot/releases) — 0.70.1 版本与安装包。",
          "[codepilot.sh](https://www.codepilot.sh) — 产品官网。",
          "[文档](https://www.codepilot.sh/docs) — 服务商与设置。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Cline 评测](/zh/power-local-llm/cline-review) — 面向编辑器的编程智能体。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    },
    originalSource: "https://www.codepilot.sh"
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/codepilot-review-hero-pt.webp",
    title: "Análise do CodePilot: alterne entre 17+ provedores de IA",
    seoTitle: "Análise do CodePilot: alterne entre 17+ provedores de IA",
    intro: "O CodePilot é um cliente desktop, gratuito para uso não comercial, que conecta mais de 17 provedores de IA, incluindo o Ollama, em uma única interface com servidores MCP, skills, memória e pontes para apps de mensagens. Seu código é publicado sob a Business Source License, não sob uma licença de código aberto. Esta análise cobre downloads, modelos, licença e privacidade.",
    metaDescription: "O CodePilot é um cliente de agentes de IA para macOS, Windows e Linux: alterne entre mais de 17 provedores, Ollama incluso, sem perder contexto. BSL 1.1.",
    twitterDescription: "Análise do CodePilot: um cliente desktop para mais de 17 provedores de IA, com Ollama, MCP e skills. Código disponível sob BSL 1.1.",
    audience: "Desenvolvedores e usuários avançados que querem um app desktop para muitos provedores de IA, servidores MCP e tarefas de programação e que aceitam uma licença de código disponível que limita o uso comercial.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "codepilot review",
    targetKeywords: [
      "análise codepilot",
      "codepilot ollama",
      "codepilot claude code desktop",
      "cliente desktop agente de ia multimodelo",
      "codepilot licença bsl"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Segundo o README, o CodePilot permite trocar de provedor e de modelo no meio da conversa sem perder o contexto, entre mais de 17 provedores.** É gratuito para uso não comercial sob a Business Source License 1.1, que limita o uso comercial. O Ollama é compatível, mas a maioria dos provedores é serviço na nuvem.",
    quickAnswerTop: {
      pt: {
        question: "O CodePilot executa modelos de IA localmente?",
        answer: "Não por conta própria. O CodePilot é um cliente: conecta-se aos provedores que você configurar, e o README cita Ollama e LiteLLM como opções locais e auto-hospedadas. A maioria dos demais provedores listados são serviços na nuvem. O destaque, segundo o README, é trocar de provedor no meio da conversa.",
        bullets: [
          "Segundo o arquivo LICENSE, a BSL 1.1 permite uso pessoal, acadêmico e sem fins lucrativos e exclui fins comerciais.",
          "Há instaladores para macOS, Windows e Linux.",
          "Segundo o README, todos os dados ficam na sua máquina em um banco SQLite local."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o CodePilot",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-codepilot"
      },
      {
        label: "Configurar o CodePilot",
        anchor: "setup"
      },
      {
        label: "Provedores e modelos",
        anchor: "providers-and-models"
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
        label: "Licença e limites",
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
        label: "Leituras relacionadas",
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
            text: "O CodePilot é um cliente desktop que permite alternar entre muitos provedores de IA na mesma janela de conversa."
          },
          {
            type: "plain-terms",
            text: "Você adiciona suas próprias chaves de provedor ou uma conexão com o Ollama e então conversa, executa tarefas de programação, adiciona servidores MCP e agenda tarefas."
          }
        ],
        items: [
          "O README lista mais de 17 provedores, entre eles Anthropic, OpenRouter, AWS Bedrock, Google Vertex AI, Ollama e LiteLLM, além de endpoints compatíveis próprios.",
          "Ele adiciona servidores MCP, skills, um espaço de assistente com arquivos de memória e pontes para Telegram, Feishu, Discord, QQ e WeChat.",
          "A CLI do Claude Code é opcional e habilita edição direta de arquivos, comandos de terminal e operações git.",
          "A interface está disponível em inglês e chinês."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no repositório, na licença e na documentação. A PromptQuorum não instalou nem testou o CodePilot."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o CodePilot",
        content: [
          "**Baixe o instalador para macOS, Windows ou Linux no GitHub Releases.** Compilar a partir do código-fonte exige Node.js 24 ou superior."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[codepilot.sh](https://www.codepilot.sh)"
          },
          {
            Item: "Download para desktop",
            Link: "[Versões do CodePilot](https://github.com/op7418/CodePilot/releases/latest)"
          },
          {
            Item: "Guia de instalação",
            Link: "[Guia de instalação](https://www.codepilot.sh/docs/installation)"
          },
          {
            Item: "Configurar provedores",
            Link: "[Configuração de provedores](https://www.codepilot.sh/docs/providers)"
          },
          {
            Item: "Código-fonte",
            Link: "[CodePilot no GitHub](https://github.com/op7418/CodePilot)"
          },
          {
            Item: "Licença",
            Link: "[Licença (BSL 1.1)](https://github.com/op7418/CodePilot/blob/main/LICENSE)"
          },
          {
            Item: "Documentação",
            Link: "[Documentação](https://www.codepilot.sh/docs)"
          }
        ],
        note: "macOS 13 ou superior (.dmg para Apple silicon e Intel), Windows x64 (.exe, não assinado), Linux x64 e arm64 (AppImage, deb, rpm). As atualizações no Linux são manuais."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "CodePilot"
        ],
        rows: [
          {
            Atributo: "Versão",
            CodePilot: "0.70.1 (lançada em 3 de dezembro de 2026)"
          },
          {
            Atributo: "Última atualização",
            CodePilot: "3 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            CodePilot: "Business Source License 1.1 (código disponível; passa a Apache-2.0 em 16 de março de 2029)"
          },
          {
            Atributo: "Plataforma",
            CodePilot: "macOS, Windows, Linux"
          },
          {
            Atributo: "IA",
            CodePilot: "Mais de 17 provedores, incl. Ollama e LiteLLM; endpoints próprios compatíveis com OpenAI ou Anthropic"
          },
          {
            Atributo: "Preço",
            CodePilot: "Gratuito para uso não comercial"
          },
          {
            Atributo: "Autor",
            CodePilot: "Desenvolvedor individual (op7418 no GitHub)"
          }
        ]
      },
      whatIs: {
        id: "what-is-codepilot",
        title: "O que o CodePilot faz",
        content: [
          "**O CodePilot é um cliente desktop de agentes de IA multimodelo criado com Electron e Next.js.** Segundo o README, começou como ferramenta de programação e virou um desktop de agentes de uso geral.",
          "O README lista os modos Code, Plan e Ask, controle de permissões por ação, voltar a um ponto de controle da sessão, sessões em tela dividida, um painel de git, um navegador de arquivos e acompanhamento de tokens e custos.",
          "Também lista servidores MCP via stdio, SSE ou HTTP, skills com um marketplace skills.sh, um espaço de assistente com arquivos de persona e memória, widgets de interface generativa, geração de imagens com Gemini e um agendador de tarefas baseado em cron.",
          "Uma ponte remota conecta Telegram, Feishu, Discord, QQ e WeChat para enviar mensagens do celular e receber respostas no desktop."
        ]
      },
      setup: {
        id: "setup",
        title: "Configurar o CodePilot",
        numberedItems: [
          "Baixe o instalador do seu sistema em [GitHub Releases](https://github.com/op7418/CodePilot/releases/latest) e abra o CodePilot.",
          "Vá em Settings e Providers e adicione a chave ou o endpoint de um provedor; para um modelo local, escolha Ollama ou LiteLLM.",
          "Crie uma conversa: pasta de trabalho, modo (Code, Plan ou Ask) e modelo.",
          "Opcional: configure o Assistant Workspace, adicione servidores MCP e instale a CLI do Claude Code para editar arquivos e rodar comandos."
        ]
      },
      details: {
        id: "providers-and-models",
        title: "Provedores e modelos: principalmente nuvem, com suporte ao Ollama",
        content: [
          "**O CodePilot precisa de um provedor antes de fazer qualquer coisa.** Você adiciona uma chave de API ou um endpoint nas configurações e depois troca de provedor e modelo no meio da conversa.",
          "O README cita Ollama e LiteLLM como opções locais e auto-hospedadas."
        ],
        columns: [
          "Configuração",
          "O que a documentação diz"
        ],
        rows: [
          {
            "Configuração": "APIs diretas",
            "O que a documentação diz": "Anthropic, OpenRouter"
          },
          {
            "Configuração": "Plataformas de nuvem",
            "O que a documentação diz": "AWS Bedrock, Google Vertex AI"
          },
          {
            "Configuração": "Local e auto-hospedado",
            "O que a documentação diz": "Ollama, LiteLLM"
          },
          {
            "Configuração": "Provedores chineses",
            "O que a documentação diz": "Zhipu GLM, Kimi, Moonshot, MiniMax, Volcengine Ark, Xiaomi MiMo, Aliyun Bailian"
          },
          {
            "Configuração": "Personalizado",
            "O que a documentação diz": "Qualquer endpoint compatível com Anthropic ou OpenAI"
          },
          {
            "Configuração": "CLI do Claude Code",
            "O que a documentação diz": "Opcional; necessária para edição direta de arquivos, comandos de terminal e operações git"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Planejar antes de alterar o código:** trabalhe no modo Plan, passe para Code e aprove as ações uma a uma.",
          "**Comparar duas respostas:** abra duas sessões lado a lado em tela dividida.",
          "**Trabalhar pelo celular:** conecte um bot do Telegram, Feishu, Discord, QQ ou WeChat na página Bridge; cada canal exige credenciais próprias.",
          "**Acompanhar gastos:** a página de uso mostra tokens e custo estimado por dia."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Provedor adicionado, mas sem modelos:** confira a chave e o endpoint e rode o diagnóstico em Settings, Providers. Bedrock e Vertex exigem variáveis de ambiente ou permissões extras.",
          "**Pular a soma de verificação no Windows:** o instalador não é assinado; compare com o SHA256SUMS.txt da mesma versão antes de escolher “Executar assim mesmo”.",
          "**Contornar o aviso do Gatekeeper no macOS:** o README manda parar, baixar de novo e relatar se persistir."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Licença e limites",
        content: [
          "**A licença é o ponto principal a verificar: o CodePilot é de código disponível sob BSL 1.1, não de código aberto.** O arquivo LICENSE permite uso pessoal, acadêmico, sem fins lucrativos e de avaliação."
        ],
        items: [
          "O arquivo LICENSE diz que não pode ser usado para fins comerciais, o que inclui uso interno em uma organização com mais de 100 funcionários. O licenciante oferece outras condições sob consulta.",
          "A licença diz que o código passa a Apache-2.0 em 16 de março de 2029.",
          "O README diz que o armazenamento local é SQLite e que todos os dados ficam na sua máquina. Os prompts continuam indo ao provedor que você configurar.",
          "Nenhuma política de privacidade foi encontrada no site, então o PromptQuorum não pode descrever as práticas de telemetria.",
          "O README diz que os builds do Windows não são assinados e podem acionar o SmartScreen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CodePilot e alternativas",
        content: [
          "Estas ferramentas de programação também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "CodePilot",
            "Escolha quando": "Você quer um app desktop para muitos provedores, MCP e skills",
            "Preço": "Gratuito, BSL 1.1"
          },
          {
            Ferramenta: "[Cline](/pt/power-local-llm/cline-review)",
            "Escolha quando": "Você quer um agente de programação dentro do editor",
            "Preço": "Gratuito"
          },
          {
            Ferramenta: "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Escolha quando": "Você quer um agente de programação no terminal",
            "Preço": "Gratuito"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O CodePilot é de código aberto?",
            a: "Não. A licença é a Business Source License 1.1, de código disponível. O uso comercial é restrito até o código passar a Apache-2.0 em 16 de março de 2029."
          },
          {
            q: "Preciso da CLI do Claude Code?",
            a: "Não. Segundo o README, o CodePilot funciona sem ela com qualquer provedor compatível. A CLI só é necessária para edição direta de arquivos, comandos de terminal e operações git."
          },
          {
            q: "Posso usá-lo com o Ollama?",
            a: "O README inclui o Ollama entre os provedores locais e auto-hospedados."
          },
          {
            q: "Ele se atualiza sozinho?",
            a: "Segundo o README, os builds estáveis do macOS podem atualizar no app, as versões seguintes do Windows também após uma primeira instalação manual, e no Linux as atualizações são manuais."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O CodePilot serve para desenvolvedores e pessoas físicas que querem um cliente desktop para muitos provedores, servidores MCP e skills e aceitam uma licença não comercial.",
          "As ressalvas: a licença impede o uso comercial, a maioria dos provedores são serviços na nuvem e não foi encontrada política de privacidade."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/op7418/CodePilot) — README e versões.",
          "[LICENSE](https://github.com/op7418/CodePilot/blob/main/LICENSE) — Business Source License 1.1.",
          "[Releases](https://github.com/op7418/CodePilot/releases) — versão 0.70.1 e instaladores.",
          "[codepilot.sh](https://www.codepilot.sh) — site do produto.",
          "[Documentação](https://www.codepilot.sh/docs) — provedores e configuração."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Cline](/pt/power-local-llm/cline-review) — um agente de programação para editores.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    },
    originalSource: "https://www.codepilot.sh"
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/codepilot-review-hero-ar.webp",
    title: "مراجعة CodePilot: بدّل بين 17+ مزوّدًا أثناء المحادثة",
    seoTitle: "مراجعة CodePilot: بدّل بين 17+ مزوّدًا أثناء المحادثة",
    intro: "CodePilot عميل سطح مكتب مجاني للاستخدام غير التجاري يربط أكثر من 17 مزوّدًا للذكاء الاصطناعي، منها Ollama، في واجهة واحدة مع خوادم MCP والمهارات والذاكرة وجسور تطبيقات المحادثة. شيفرته المصدرية بترخيص Business Source License وليست بترخيص مفتوح المصدر. تغطي المراجعة التنزيل والنماذج والترخيص والخصوصية.",
    metaDescription: "CodePilot عميل وكلاء ذكاء اصطناعي لأنظمة macOS وWindows وLinux، يبدّل بين أكثر من 17 مزوّدًا منها Ollama دون فقدان السياق. ترخيص BSL 1.1.",
    twitterDescription: "مراجعة CodePilot: عميل مكتبي واحد لأكثر من 17 مزوّدًا منها Ollama مع MCP والمهارات. المصدر متاح بترخيص BSL 1.1.",
    audience: "المطوّرون والمستخدمون المتقدمون الذين يريدون تطبيق سطح مكتب واحدًا لمزوّدين كثر وخوادم MCP ومهام البرمجة، ويقبلون ترخيصًا متاح المصدر يقيّد الاستخدام التجاري.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "codepilot review",
    targetKeywords: [
      "مراجعة codepilot",
      "codepilot ollama",
      "codepilot claude code سطح المكتب",
      "عميل مكتبي وكيل ذكاء اصطناعي متعدد النماذج",
      "codepilot ترخيص bsl"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**بحسب ملف README، يتيح CodePilot تبديل المزوّد والنموذج في منتصف المحادثة دون فقدان السياق، بين أكثر من 17 مزوّدًا.** وهو مجاني للاستخدام غير التجاري بترخيص Business Source License 1.1 الذي يقيّد الاستخدام التجاري. يدعم Ollama، لكن معظم المزوّدين المذكورين خدمات سحابية.",
    quickAnswerTop: {
      ar: {
        question: "هل يشغّل CodePilot نماذج الذكاء الاصطناعي محليًا؟",
        answer: "ليس بنفسه. CodePilot عميل يتصل بالمزوّدين الذين تضبطهم، ويذكر README كلًّا من Ollama وLiteLLM كخيارين محلي ومستضاف ذاتيًا. معظم المزوّدين الآخرين المذكورين خدمات سحابية. وميزته بحسب README أنك تستطيع تبديل المزوّد في منتصف المحادثة.",
        bullets: [
          "بحسب ملف LICENSE، يسمح BSL 1.1 بالاستخدام الشخصي والأكاديمي وغير الربحي ويستبعد الأغراض التجارية.",
          "تتوفر مثبّتات لأنظمة macOS وWindows وLinux.",
          "بحسب README، تبقى كل البيانات على جهازك في قاعدة SQLite محلية."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على CodePilot",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل",
        anchor: "what-is-codepilot"
      },
      {
        label: "إعداد CodePilot",
        anchor: "setup"
      },
      {
        label: "المزوّدون والنماذج",
        anchor: "providers-and-models"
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
        label: "الترخيص والقيود",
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
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CodePilot عميل سطح مكتب يتيح التبديل بين مزوّدين كثر للذكاء الاصطناعي في نافذة محادثة واحدة."
          },
          {
            type: "plain-terms",
            text: "تضيف مفاتيح مزوّديك أو اتصالًا بـOllama، ثم تدردش وتنفّذ مهام برمجية وتضيف خوادم MCP وتجدول المهام."
          }
        ],
        items: [
          "يذكر README أكثر من 17 مزوّدًا منهم Anthropic وOpenRouter وAWS Bedrock وGoogle Vertex AI وOllama وLiteLLM، إضافة إلى نقاط نهاية متوافقة مخصصة.",
          "يضيف خوادم MCP ومهارات ومساحة مساعد بملفات ذاكرة وجسورًا إلى Telegram وFeishu وDiscord وQQ وWeChat.",
          "واجهة Claude Code CLI اختيارية وتتيح تعديل الملفات مباشرة وأوامر الطرفية وعمليات git.",
          "الواجهة متاحة بالإنجليزية والصينية."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند المراجعة إلى المستودع والترخيص والوثائق، ولم تثبّت PromptQuorum أداة CodePilot ولم تختبرها."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على CodePilot",
        content: [
          "**نزّل المثبّت المناسب لنظام macOS أو Windows أو Linux من GitHub Releases.** البناء من المصدر يتطلب Node.js 24 أو أحدث."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[codepilot.sh](https://www.codepilot.sh)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[إصدارات CodePilot](https://github.com/op7418/CodePilot/releases/latest)"
          },
          {
            "البند": "دليل التثبيت",
            "الرابط": "[دليل التثبيت](https://www.codepilot.sh/docs/installation)"
          },
          {
            "البند": "إعداد المزوّدين",
            "الرابط": "[إعداد المزوّدين](https://www.codepilot.sh/docs/providers)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[CodePilot على GitHub](https://github.com/op7418/CodePilot)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[الترخيص (BSL 1.1)](https://github.com/op7418/CodePilot/blob/main/LICENSE)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://www.codepilot.sh/docs)"
          }
        ],
        note: "macOS 13 أو أحدث (ملف .dmg لـApple silicon وIntel)، Windows x64 (ملف .exe غير موقّع)، Linux x64 وarm64 (AppImage وdeb وrpm). تحديثات Linux يدوية."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "CodePilot"
        ],
        rows: [
          {
            "البند": "الإصدار",
            CodePilot: "0.70.1 (صدر في 3 ديسمبر 2026)"
          },
          {
            "البند": "آخر تحديث",
            CodePilot: "3 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            CodePilot: "Business Source License 1.1 (متاح المصدر؛ يتحول إلى Apache-2.0 في 16 مارس 2029)"
          },
          {
            "البند": "المنصة",
            CodePilot: "macOS وWindows وLinux"
          },
          {
            "البند": "الذكاء الاصطناعي",
            CodePilot: "أكثر من 17 مزوّدًا منهم Ollama وLiteLLM؛ نقاط نهاية مخصصة متوافقة مع OpenAI أو Anthropic"
          },
          {
            "البند": "السعر",
            CodePilot: "مجاني للاستخدام غير التجاري"
          },
          {
            "البند": "المطوّر",
            CodePilot: "فرد (op7418 على GitHub)"
          }
        ]
      },
      whatIs: {
        id: "what-is-codepilot",
        title: "ماذا يفعل CodePilot",
        content: [
          "**CodePilot عميل سطح مكتب لوكلاء الذكاء الاصطناعي متعدد النماذج، مبني بـElectron وNext.js.** بحسب README، بدأ أداةً للبرمجة وصار سطح مكتب وكلاء عام الاستخدام.",
          "يذكر أوضاع Code وPlan وAsk، والتحكم في الأذونات لكل إجراء، والرجوع بالجلسة إلى نقطة حفظ، وجلسات بشاشة مقسّمة، ولوحة git ومتصفح ملفات وتتبّعًا للرموز والتكلفة.",
          "ويذكر كذلك خوادم MCP عبر stdio أو SSE أو HTTP، ومهارات مع سوق skills.sh، ومساحة مساعد بملفات الشخصية والذاكرة، وعناصر واجهة توليدية، وتوليد صور بـGemini، ومجدول مهام قائمًا على cron.",
          "يربط الجسر البعيد Telegram وFeishu وDiscord وQQ وWeChat لترسل رسائل من الهاتف وتتلقى الردود على سطح المكتب."
        ]
      },
      setup: {
        id: "setup",
        title: "إعداد CodePilot",
        numberedItems: [
          "نزّل ملف التثبيت لنظامك من [GitHub Releases](https://github.com/op7418/CodePilot/releases/latest) وشغّل CodePilot.",
          "افتح Settings ثم Providers وأضف مفتاح المزوّد أو عنوانه، وللنموذج المحلي اختر Ollama أو LiteLLM.",
          "أنشئ محادثة باختيار مجلد العمل والوضع (Code أو Plan أو Ask) والنموذج.",
          "اختياريًا: اضبط Assistant Workspace وأضف خوادم MCP وثبّت Claude Code CLI لتعديل الملفات وتنفيذ الأوامر."
        ]
      },
      details: {
        id: "providers-and-models",
        title: "المزوّدون والنماذج: سحابية في الغالب مع دعم Ollama",
        content: [
          "**يحتاج CodePilot إلى مزوّد قبل أن يعمل.** تضيف مفتاح API أو نقطة نهاية في الإعدادات، ثم تبدّل المزوّد والنموذج أثناء المحادثة.",
          "يذكر README كلًّا من Ollama وLiteLLM كخيارين محلي ومستضاف ذاتيًا."
        ],
        columns: [
          "الإعداد",
          "ما تقوله الوثائق"
        ],
        rows: [
          {
            "الإعداد": "واجهات API المباشرة",
            "ما تقوله الوثائق": "Anthropic وOpenRouter"
          },
          {
            "الإعداد": "المنصات السحابية",
            "ما تقوله الوثائق": "AWS Bedrock وGoogle Vertex AI"
          },
          {
            "الإعداد": "محلي ومستضاف ذاتيًا",
            "ما تقوله الوثائق": "Ollama وLiteLLM"
          },
          {
            "الإعداد": "مزوّدون صينيون",
            "ما تقوله الوثائق": "Zhipu GLM وKimi وMoonshot وMiniMax وVolcengine Ark وXiaomi MiMo وAliyun Bailian"
          },
          {
            "الإعداد": "مخصص",
            "ما تقوله الوثائق": "أي نقطة نهاية متوافقة مع Anthropic أو OpenAI"
          },
          {
            "الإعداد": "Claude Code CLI",
            "ما تقوله الوثائق": "اختياري؛ لازم لتعديل الملفات مباشرة وأوامر الطرفية وعمليات git"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**خطّط قبل التعديل:** اعمل في وضع Plan ثم انتقل إلى Code ووافق على الإجراءات واحدًا تلو الآخر.",
          "**قارن بين إجابتين:** افتح جلستين جنبًا إلى جنب بشاشة مقسومة.",
          "**اعمل من هاتفك:** اربط بوتًا على Telegram أو Feishu أو Discord أو QQ أو WeChat من صفحة Bridge، ولكل قناة بيانات اعتماد خاصة.",
          "**راقب التكلفة:** تعرض صفحة الاستخدام عدد الرموز وتقدير التكلفة يوميًا."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**أضفت مزوّدًا ولا تظهر نماذج:** تحقق من المفتاح والعنوان ثم شغّل التشخيص من Settings ثم Providers. يحتاج Bedrock وVertex إلى متغيرات بيئة أو صلاحيات إضافية.",
          "**تجاهل التحقق على Windows:** المثبّت غير موقّع، فقارنه بملف SHA256SUMS.txt من الإصدار نفسه قبل اختيار التشغيل رغم التحذير.",
          "**تجاوز تحذير Gatekeeper على macOS:** يطلب README التوقف وإعادة التنزيل والإبلاغ إن تكرر."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الترخيص والقيود",
        content: [
          "**الترخيص هو أهم ما يجب فحصه: CodePilot متاح المصدر بترخيص BSL 1.1 وليس مفتوح المصدر.** يسمح ملف LICENSE بالاستخدام الشخصي والأكاديمي وغير الربحي وللتقييم."
        ],
        items: [
          "ينص ملف LICENSE على عدم جواز الاستخدام لغرض تجاري، ويشمل ذلك الاستخدام داخل مؤسسة يزيد عدد موظفيها على 100. ويعرض المرخِّص شروطًا أخرى عند الطلب.",
          "يذكر الترخيص أن الشيفرة تتحول إلى Apache-2.0 في 16 مارس 2029.",
          "يقول README إن التخزين المحلي SQLite وإن كل البيانات تبقى على جهازك. وما زالت المطالبات تذهب إلى المزوّد الذي تضبطه.",
          "لم يُعثر على سياسة خصوصية في الموقع، لذلك لا تستطيع PromptQuorum بيان ممارسات القياس عن بُعد.",
          "يقول README إن إصدارات Windows غير موقّعة وقد تُظهر SmartScreen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CodePilot مقابل البدائل",
        content: [
          "أدوات البرمجة هذه موجودة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "CodePilot",
            "اختره عندما": "تريد تطبيق سطح مكتب واحدًا لمزوّدين كثر وMCP ومهارات",
            "السعر": "مجاني، BSL 1.1"
          },
          {
            "الأداة": "[Cline](/ar/power-local-llm/cline-review)",
            "اختره عندما": "تريد وكيل برمجة داخل المحرّر",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "اختره عندما": "تريد وكيل برمجة في الطرفية",
            "السعر": "مجاني"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل CodePilot مفتوح المصدر؟",
            a: "لا. الترخيص هو Business Source License 1.1 وهو متاح المصدر. الاستخدام التجاري مقيّد إلى أن تتحول الشيفرة إلى Apache-2.0 في 16 مارس 2029."
          },
          {
            q: "هل أحتاج إلى Claude Code CLI؟",
            a: "لا. بحسب README، يعمل CodePilot دونها مع أي مزوّد مدعوم. لا تلزم الواجهة إلا لتعديل الملفات مباشرة وأوامر الطرفية وعمليات git."
          },
          {
            q: "هل يمكنني استخدامه مع Ollama؟",
            a: "يضع README الأداة Ollama بين المزوّدين المحليين والمستضافين ذاتيًا."
          },
          {
            q: "هل يحدّث نفسه؟",
            a: "بحسب README، يمكن لإصدارات macOS المستقرة التحديث داخل التطبيق، وكذلك إصدارات Windows اللاحقة بعد تثبيت يدوي أول، أما تحديثات Linux فيدوية."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب CodePilot المطوّرين والأفراد الذين يريدون عميل سطح مكتب لمزوّدين كثر وخوادم MCP ومهارات ويقبلون ترخيصًا غير تجاري.",
          "التحفظات: الترخيص يمنع الاستخدام التجاري، ومعظم المزوّدين خدمات سحابية، ولم تُوجد سياسة خصوصية."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/op7418/CodePilot) — README والإصدارات.",
          "[LICENSE](https://github.com/op7418/CodePilot/blob/main/LICENSE) — Business Source License 1.1.",
          "[Releases](https://github.com/op7418/CodePilot/releases) — الإصدار 0.70.1 والمثبّتات.",
          "[codepilot.sh](https://www.codepilot.sh) — موقع المنتج.",
          "[التوثيق](https://www.codepilot.sh/docs) — المزوّدون والإعداد."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Cline](/ar/power-local-llm/cline-review) — وكيل برمجة للمحررات.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    originalSource: "https://www.codepilot.sh"
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/codepilot-review-hero-ko.webp",
    title: "CodePilot 리뷰: 대화 중에 17개 이상 AI 제공업체 전환",
    seoTitle: "CodePilot 리뷰: 대화 중에 17개 이상 AI 제공업체 전환",
    intro: "CodePilot은 Ollama를 포함한 17개 이상의 AI 제공업체를 MCP 서버, 스킬, 메모리, 메신저 연동과 함께 하나의 화면에서 쓰는, 비상업적 용도로는 무료인 데스크톱 클라이언트입니다. 소스 코드는 오픈소스 라이선스가 아닌 Business Source License로 공개됩니다. 이 리뷰는 다운로드, 모델, 라이선스, 개인정보를 다룹니다.",
    metaDescription: "CodePilot은 macOS·Windows·Linux용 AI 에이전트 클라이언트로, Ollama를 포함한 17개 이상의 제공업체를 맥락을 유지한 채 전환합니다. BSL 1.1.",
    twitterDescription: "CodePilot 리뷰: Ollama를 포함한 17개 이상의 AI 제공업체를 한 데스크톱 앱에서, MCP와 스킬 지원. BSL 1.1 소스 공개.",
    audience: "여러 AI 제공업체, MCP 서버, 코딩 작업을 하나의 데스크톱 앱에서 쓰고 싶고, 상업적 이용을 제한하는 소스 공개 라이선스를 받아들일 수 있는 개발자와 고급 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "codepilot review",
    targetKeywords: [
      "codepilot 리뷰",
      "codepilot ollama",
      "codepilot claude code 데스크톱",
      "멀티모델 ai 에이전트 데스크톱 클라이언트",
      "codepilot bsl 라이선스"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**README에 따르면 CodePilot은 17개 이상의 제공업체와 모델을 대화 도중에 맥락을 잃지 않고 바꿀 수 있습니다.** 비상업적 용도는 무료이며, 상업적 이용을 제한하는 Business Source License 1.1이 적용됩니다. Ollama를 지원하지만 나열된 제공업체 대부분은 클라우드 서비스입니다.",
    quickAnswerTop: {
      ko: {
        question: "CodePilot은 AI 모델을 로컬에서 실행하나요?",
        answer: "자체적으로는 실행하지 않습니다. CodePilot은 설정한 제공업체에 연결하는 클라이언트이며, README는 Ollama와 LiteLLM을 로컬 및 자체 호스팅 옵션으로 꼽습니다. 나열된 나머지 제공업체 대부분은 클라우드 서비스입니다. README에 따르면 대화 도중에 제공업체를 바꿀 수 있는 점이 강점입니다.",
        bullets: [
          "LICENSE 파일에 따르면 BSL 1.1은 개인·학술·비영리 용도를 허용하고 상업적 목적을 제외합니다.",
          "macOS, Windows, Linux용 설치 파일이 있습니다.",
          "README에 따르면 모든 데이터는 로컬 SQLite 데이터베이스에 담겨 내 기기에 남습니다."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "CodePilot 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is-codepilot"
      },
      {
        label: "CodePilot 설정 방법",
        anchor: "setup"
      },
      {
        label: "제공업체와 모델",
        anchor: "providers-and-models"
      },
      {
        label: "활용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "라이선스와 한계",
        anchor: "privacy"
      },
      {
        label: "대안",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CodePilot은 하나의 대화 창에서 여러 AI 제공업체를 바꿔 쓸 수 있는 데스크톱 클라이언트입니다."
          },
          {
            type: "plain-terms",
            text: "내 제공업체 키나 Ollama 연결을 등록하면 채팅, 코딩 작업, MCP 서버 추가, 작업 예약을 할 수 있습니다."
          }
        ],
        items: [
          "README에는 Anthropic, OpenRouter, AWS Bedrock, Google Vertex AI, Ollama, LiteLLM 등 17개 이상의 제공업체와 호환되는 커스텀 엔드포인트가 나옵니다.",
          "MCP 서버, 스킬, 메모리 파일이 있는 어시스턴트 워크스페이스, Telegram·Feishu·Discord·QQ·WeChat 브리지가 추가됩니다.",
          "Claude Code CLI는 선택 사항이며 파일 직접 편집, 터미널 명령, git 작업을 가능하게 합니다.",
          "인터페이스는 영어와 중국어로 제공됩니다."
        ],
        callouts: [
          {
            type: "note",
            text: "저장소, 라이선스, 문서를 바탕으로 합니다. PromptQuorum은 CodePilot을 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "CodePilot 받기",
        content: [
          "**GitHub Releases에서 macOS, Windows, Linux용 설치 파일을 내려받습니다.** 소스에서 빌드하려면 Node.js 24 이상이 필요합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[codepilot.sh](https://www.codepilot.sh)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[CodePilot 릴리스](https://github.com/op7418/CodePilot/releases/latest)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[설치 가이드](https://www.codepilot.sh/docs/installation)"
          },
          {
            "항목": "제공업체 설정",
            "링크": "[제공업체 설정](https://www.codepilot.sh/docs/providers)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 CodePilot](https://github.com/op7418/CodePilot)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스(BSL 1.1)](https://github.com/op7418/CodePilot/blob/main/LICENSE)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://www.codepilot.sh/docs)"
          }
        ],
        note: "macOS 13 이상(Apple silicon·Intel용 .dmg), Windows x64(.exe, 서명 없음), Linux x64·arm64(AppImage, deb, rpm). Linux 업데이트는 수동입니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "CodePilot"
        ],
        rows: [
          {
            "항목": "버전",
            CodePilot: "0.70.1(2026년 12월 3일 출시)"
          },
          {
            "항목": "최근 업데이트",
            CodePilot: "2026년 12월 3일"
          },
          {
            "항목": "라이선스",
            CodePilot: "Business Source License 1.1(소스 공개, 2029년 3월 16일 Apache-2.0으로 전환)"
          },
          {
            "항목": "플랫폼",
            CodePilot: "macOS, Windows, Linux"
          },
          {
            "항목": "AI",
            CodePilot: "Ollama, LiteLLM 등 17개 이상 제공업체, OpenAI·Anthropic 호환 커스텀 엔드포인트"
          },
          {
            "항목": "가격",
            CodePilot: "비상업적 이용은 무료"
          },
          {
            "항목": "개발자",
            CodePilot: "개인 개발자(GitHub의 op7418)"
          }
        ]
      },
      whatIs: {
        id: "what-is-codepilot",
        title: "CodePilot이 하는 일",
        content: [
          "**CodePilot은 Electron과 Next.js로 만든 멀티모델 AI 에이전트 데스크톱 클라이언트입니다.** README에 따르면 코딩 도구로 시작해 범용 에이전트 데스크톱으로 발전했습니다.",
          "Code·Plan·Ask 모드, 작업별 권한 제어, 세션을 체크포인트로 되돌리기, 분할 화면 세션, git 패널, 파일 브라우저, 토큰과 비용 추적이 나열되어 있습니다.",
          "stdio·SSE·HTTP MCP 서버, skills.sh 마켓플레이스를 포함한 스킬, 페르소나와 메모리 파일이 있는 어시스턴트 워크스페이스, 생성형 UI 위젯, Gemini 이미지 생성, cron 기반 작업 스케줄러도 나열되어 있습니다.",
          "원격 브리지는 Telegram, Feishu, Discord, QQ, WeChat에 연결되어, 휴대폰에서 메시지를 보내고 데스크톱에서 답을 받을 수 있습니다."
        ]
      },
      setup: {
        id: "setup",
        title: "CodePilot 설정 방법",
        numberedItems: [
          "[GitHub Releases](https://github.com/op7418/CodePilot/releases/latest)에서 운영체제에 맞는 설치 파일을 받아 실행합니다.",
          "Settings의 Providers에서 제공업체의 키나 엔드포인트를 추가합니다. 로컬 모델은 Ollama 또는 LiteLLM을 고릅니다.",
          "대화를 만들고 작업 폴더, 모드(Code, Plan, Ask), 모델을 선택합니다.",
          "선택 사항: Assistant Workspace 설정, MCP 서버 추가, 파일 편집과 명령 실행을 위한 Claude Code CLI 설치."
        ]
      },
      details: {
        id: "providers-and-models",
        title: "제공업체와 모델: 대부분 클라우드, Ollama 지원",
        content: [
          "**CodePilot은 제공업체를 설정해야 동작합니다.** 설정에서 API 키나 엔드포인트를 추가하고, 대화 도중에도 제공업체와 모델을 바꿀 수 있습니다.",
          "README는 Ollama와 LiteLLM을 로컬 및 자체 호스팅 옵션으로 꼽습니다."
        ],
        columns: [
          "설정",
          "문서의 설명"
        ],
        rows: [
          {
            "설정": "직접 API",
            "문서의 설명": "Anthropic, OpenRouter"
          },
          {
            "설정": "클라우드 플랫폼",
            "문서의 설명": "AWS Bedrock, Google Vertex AI"
          },
          {
            "설정": "로컬·자체 호스팅",
            "문서의 설명": "Ollama, LiteLLM"
          },
          {
            "설정": "중국 제공업체",
            "문서의 설명": "Zhipu GLM, Kimi, Moonshot, MiniMax, Volcengine Ark, Xiaomi MiMo, Aliyun Bailian"
          },
          {
            "설정": "커스텀",
            "문서의 설명": "Anthropic 호환 또는 OpenAI 호환 엔드포인트"
          },
          {
            "설정": "Claude Code CLI",
            "문서의 설명": "선택 사항. 파일 직접 편집, 터미널 명령, git 작업에 필요"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예",
        items: [
          "**수정 전에 계획하기:** Plan 모드로 방향을 잡고 Code 모드에서 작업을 하나씩 승인합니다.",
          "**답변 비교하기:** 분할 화면으로 두 세션을 나란히 엽니다.",
          "**휴대전화에서 지시하기:** Bridge 페이지에서 Telegram, Feishu, Discord, QQ, WeChat 봇을 연결합니다. 채널마다 자격 증명이 필요합니다.",
          "**비용 확인하기:** 사용량 페이지에서 일별 토큰 수와 예상 비용을 봅니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**제공업체를 추가했는데 모델이 없음:** 키와 엔드포인트를 확인하고 Settings의 Providers에서 진단을 실행합니다. Bedrock과 Vertex는 추가 환경 변수나 권한이 필요합니다.",
          "**Windows에서 체크섬 생략:** 설치 파일이 서명되지 않았으므로 실행을 선택하기 전에 같은 릴리스의 SHA256SUMS.txt와 대조합니다.",
          "**macOS Gatekeeper 경고 우회:** README는 중단하고 다시 내려받은 뒤 계속되면 알리라고 합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "라이선스와 한계",
        content: [
          "**먼저 확인할 것은 라이선스입니다. CodePilot은 BSL 1.1의 소스 공개 소프트웨어이며 오픈소스가 아닙니다.** LICENSE 파일은 개인, 학술, 비영리, 평가 목적의 이용을 허용합니다."
        ],
        items: [
          "LICENSE 파일은 상업적 목적의 이용을 금지하며, 직원 100명을 넘는 조직의 내부 이용도 여기에 포함됩니다. 라이선스 제공자는 요청 시 다른 조건을 제시한다고 밝힙니다.",
          "라이선스에 따르면 코드는 2029년 3월 16일 Apache-2.0으로 전환됩니다.",
          "README에 따르면 로컬 저장소는 SQLite이며 모든 데이터가 내 기기에 남습니다. 프롬프트는 설정한 제공업체로 전송됩니다.",
          "웹사이트에서 개인정보 처리방침을 찾지 못해 PromptQuorum은 텔레메트리 처리를 설명할 수 없습니다.",
          "README에 따르면 Windows 빌드는 서명되지 않아 SmartScreen이 표시될 수 있습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CodePilot과 대안",
        content: [
          "다음 코딩 도구도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "CodePilot",
            "이럴 때 선택": "여러 제공업체, MCP, 스킬을 하나의 데스크톱 앱에서 쓰고 싶을 때",
            "가격": "무료, BSL 1.1"
          },
          {
            "도구": "[Cline](/ko/power-local-llm/cline-review)",
            "이럴 때 선택": "편집기 안에서 동작하는 코딩 에이전트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "이럴 때 선택": "터미널에서 쓰는 코딩 에이전트를 원할 때",
            "가격": "무료"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "CodePilot은 오픈소스인가요?",
            a: "아닙니다. 라이선스는 소스 공개 방식의 Business Source License 1.1입니다. 코드가 2029년 3월 16일 Apache-2.0으로 전환되기 전까지 상업적 이용이 제한됩니다."
          },
          {
            q: "Claude Code CLI가 필요한가요?",
            a: "아니요. README에 따르면 지원되는 제공업체라면 CLI 없이도 쓸 수 있습니다. CLI는 파일 직접 편집, 터미널 명령, git 작업에만 필요합니다."
          },
          {
            q: "Ollama와 함께 쓸 수 있나요?",
            a: "README는 Ollama를 로컬 및 자체 호스팅 제공업체에 포함합니다."
          },
          {
            q: "스스로 업데이트되나요?",
            a: "README에 따르면 macOS 안정 빌드는 앱 안에서 업데이트할 수 있고, Windows도 수동 최초 설치 이후에는 앱 안에서 업데이트할 수 있으며, Linux는 수동입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "CodePilot은 여러 제공업체, MCP 서버, 스킬을 하나의 데스크톱 클라이언트로 쓰고 비상업 라이선스를 받아들일 수 있는 개발자와 개인에게 맞습니다.",
          "유의할 점: 라이선스가 상업적 이용을 막고, 제공업체 대부분이 클라우드 서비스이며, 개인정보 처리방침을 찾지 못했습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/op7418/CodePilot) — README와 릴리스.",
          "[LICENSE](https://github.com/op7418/CodePilot/blob/main/LICENSE) — Business Source License 1.1.",
          "[Releases](https://github.com/op7418/CodePilot/releases) — 0.70.1 버전과 설치 파일.",
          "[codepilot.sh](https://www.codepilot.sh) — 제품 사이트.",
          "[문서](https://www.codepilot.sh/docs) — 제공업체와 설정."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Cline 리뷰](/ko/power-local-llm/cline-review) — 편집기용 코딩 에이전트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    },
    originalSource: "https://www.codepilot.sh"
  }
}
