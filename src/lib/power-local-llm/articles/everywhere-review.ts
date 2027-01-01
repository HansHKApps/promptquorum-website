// Everywhere Review: open-source desktop AI agent that reads the active window on demand, with cloud providers or local Ollama
// Slug: everywhere-review
// Facts read 2026-12-22 from the GitHub repository (README, LICENSE-COMMERCIAL.md, DATA_AND_PRIVACY.md, CHANGELOG, API, release 0.9.0), everywhere.sylinko.com (home, download, privacy policy, terms). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-12-21, release 0.9.0 on 2026-11-25). HQ flag US from the privacy policy governing law (Delaware).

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
    heroImage: "/images/everywhere-review-hero-en.webp",
    title: "Everywhere Review: An AI Agent That Reads Your Window",
    seoTitle: "Everywhere Review: An AI Agent That Reads Your Window",
    intro: "Everywhere is a desktop AI agent from Sylinko Inc. that sits in the system tray and opens with a shortcut. It reads the active window, selected text or files, and works with cloud providers or local Ollama models.",
    metaDescription: "Everywhere opens with a shortcut and reads the window you are in, so you skip copy and paste. Free Community plan with your own key or local Ollama.",
    twitterDescription: "Everywhere review: a desktop AI agent that reads your active window when you call it, with your own API key or local Ollama.",
    audience: "People who want an AI assistant that can see the window they are working in, who want to choose their own model provider, and who want to know when screen content is read.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "everywhere review",
    targetKeywords: [
      "everywhere ai review",
      "desktop ai agent",
      "screen aware ai assistant",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Everywhere's strength: press a shortcut in any app and the agent reads the window you are in, through its UI structure and targeted screenshots, so you do not copy and paste context.** It is licensed AGPL-3.0, the Community plan is free with your own API key or local Ollama, and the project says screen content is read only when you trigger it.",
    quickAnswerTop: {
      en: {
        question: "Does Everywhere read my screen all the time?",
        answer: "No, according to the project's data notes: screen content, UI trees, screenshots and text selections are accessed only when you trigger them with a shortcut, the selection toolbar or a tool approval. Called that way, it reads the window you are in, so there is nothing to copy and paste.",
        bullets: [
          "Community plan: free, with all local features and your own key.",
          "Windows 10 or later, macOS Sonoma 14 or later, Linux on a community-maintained basis.",
          "Latest stable release: 0.9.0 of 25 November 2026."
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
        label: "Get Everywhere",
        anchor: "get-it"
      },
      {
        label: "Getting Started With Everywhere",
        anchor: "getting-started"
      },
      {
        label: "System Requirements",
        anchor: "requirements"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-everywhere"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "AI and Limits",
        anchor: "ai-and-limits"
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
            text: "Everywhere is an AGPL-3.0 desktop AI agent that reads your active window on demand and runs on cloud providers or local Ollama models."
          },
          {
            type: "plain-terms",
            text: "You press a shortcut in any app, and the agent sees the window you are in. It can search the web, edit local files, run shell commands and build Office files, asking for approval before it writes files or runs commands by default."
          }
        ],
        items: [
          "Licence: AGPL-3.0 for the app, with a commercial licence available; the modding SDK is Apache-2.0.",
          "Platforms: Windows 10 or later, macOS Sonoma 14 or later, Linux (Hyprland recommended).",
          "Models: Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek and others, any OpenAI-compatible endpoint, or local Ollama.",
          "Privacy: chat history is stored locally, according to the project; message content goes to the provider you choose, and calls to your own provider or Ollama do not pass through Everywhere Cloud.",
          "Latest stable release: 0.9.0, published on 25 November 2026; canary builds followed, and the last commit was on 31 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Everywhere. This review draws on the repository, website, docs and data notes, read on 1 January 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Everywhere",
        content: [
          "**Download Everywhere from the website or GitHub Releases.** The releases list a Windows installer and portable zip, macOS packages for Apple Silicon and Intel, and Linux .deb, .rpm and .tar.zst packages."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            Item: "Downloads",
            Link: "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            Item: "Releases",
            Link: "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            Item: "Source code",
            Link: "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            Item: "Privacy policy",
            Link: "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            Item: "Data and telemetry notes",
            Link: "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        note: "Linux support is community maintained; the download page recommends Hyprland and says support is limited on X11 and on Plasma, GNOME or Niri under Wayland; other Wayland desktops are unsupported."
      },
      setup: {
        id: "getting-started",
        title: "Getting Started With Everywhere",
        content: "**Install it, connect a model and set a shortcut.**",
        numberedItems: [
          "Download an installer from the [download page](https://everywhere.sylinko.com/download) or [GitHub Releases](https://github.com/Sylinko/Everywhere/releases).",
          "In first-run setup choose Everywhere Cloud, your own API endpoint or local Ollama.",
          "On macOS, grant the Accessibility and Screen Recording permissions when asked.",
          "Set your global shortcut, call Everywhere inside any app and attach on-screen context or files.",
          "Pick a tool-capable model and switch on the tools or mods you need."
        ]
      },
      requirements: {
        id: "requirements",
        title: "System Requirements",
        content: "**Everywhere runs on Windows, macOS and Linux.**",
        columns: [
          "System",
          "Minimum"
        ],
        rows: [
          {
            System: "Windows",
            Minimum: "Windows 10 (build 19041)"
          },
          {
            System: "macOS",
            Minimum: "Sonoma 14, Apple Silicon or Intel"
          },
          {
            System: "Linux",
            Minimum: "Hyprland recommended"
          }
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Everywhere"
        ],
        rows: [
          {
            Attribute: "Version",
            Everywhere: "0.9.0"
          },
          {
            Attribute: "Released",
            Everywhere: "25 November 2026"
          },
          {
            Attribute: "Last commit on main",
            Everywhere: "31 December 2026"
          },
          {
            Attribute: "Licence",
            Everywhere: "AGPL-3.0 (SDK: Apache-2.0)"
          },
          {
            Attribute: "Platform",
            Everywhere: "Windows, macOS, Linux"
          },
          {
            Attribute: "Price",
            Everywhere: "Community free; cloud plans from $10/month"
          },
          {
            Attribute: "Built with",
            Everywhere: ".NET"
          }
        ]
      },
      whatIs: {
        id: "what-is-everywhere",
        title: "What Everywhere Does",
        content: [
          "**Everywhere runs in the system tray and opens over the app you are using.** It reads the active window through its UI structure and targeted screenshots, plus selected text and attached files, so you do not copy and paste context.",
          "Beyond chat, the README lists web search, local file search and editing, shell commands, Word, Excel and PowerPoint creation through OfficeCLI, todo lists, subagents, background jobs, MCP servers and SKILL.md skills. On macOS it can read and write Reminders and Calendar.",
          "Third-party mods add search engines, chat tools or themes; the project describes a mod catalogue and a signed registry."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**The README and docs give these examples.**",
        items: [
          "With a web page attached: ask for a slide deck and a Word memo, built through OfficeCLI.",
          "Highlight a term and click Explain / Define, then ask follow-up questions.",
          "Hand over a failing terminal window and review the proposed command before allowing it.",
          "Summon it over an email draft and ask for a more professional version."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI and Limits",
        content: [
          "**Everywhere works with several model sources, and which one handles your data depends on your choice.** The README names the providers below."
        ],
        columns: [
          "Item",
          "What the project says",
          "Limit"
        ],
        rows: [
          {
            Item: "Everywhere Cloud",
            "What the project says": "Official gateway; the data notes say pass-through with no training and no permanent prompt storage",
            Limit: "Paid plans, see pricing"
          },
          {
            Item: "Cloud providers",
            "What the project says": "OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Moonshot, MiniMax, Z.ai, OpenRouter, SiliconFlow",
            Limit: "Your own API key"
          },
          {
            Item: "Local models",
            "What the project says": "Ollama or any OpenAI-compatible endpoint",
            Limit: "Needs Ollama running"
          },
          {
            Item: "Approvals",
            "What the project says": "Asks before writing files or running commands by default; full access is optional",
            Limit: "User setting"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Points from the project's docs that are easy to miss.**",
        items: [
          "Skipping the macOS Accessibility and Screen Recording permissions.",
          "Choosing a model without tool support and expecting file or terminal actions.",
          "Expecting full support on X11 or on Plasma, GNOME or Niri under Wayland: the download page says it is limited.",
          "Assuming the Diagnostic data switch stops everything: essential crash reports are still sent.",
          "Switching on Full access without need: by default it asks before writing files or running commands."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**The project documents what the client stores and sends, and it says screen content is read only when you trigger it.** Based on the privacy policy and data notes, read on 1 January 2027."
        ],
        items: [
          "Chats, prompts, settings and logs are stored locally; API keys and OAuth tokens use the operating system credential store, according to the data notes.",
          "Requests to your own provider or to Ollama go directly to that endpoint and not through Everywhere Cloud, according to the project.",
          "Crash reporting uses Sentry. With Diagnostic data switched off, essential crash reports and warning-level error logs are still sent; `DO_NOT_TRACK=1` or `EVERYWHERE_DISABLE_TELEMETRY=1` disables all telemetry.",
          "An anonymous daily activity ping can be switched off in Settings.",
          "The privacy policy names Sylinko Inc. as data controller and Delaware law as governing law."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Everywhere vs. Alternatives",
        content: [
          "These desktop AI assistants are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Everywhere",
            "Pick it when": "You want an assistant that reads the active window and acts on files and apps",
            Price: "Free; AGPL-3.0"
          },
          {
            Tool: "[Witsy](/power-local-llm/witsy-review)",
            "Pick it when": "You want a desktop assistant with MCP and many providers",
            Price: "Free; AGPL-3.0"
          },
          {
            Tool: "[Sidekick](/power-local-llm/sidekick-review)",
            "Pick it when": "You want a local-first assistant for macOS",
            Price: "Free; MIT"
          },
          {
            Tool: "[DeepChat](/power-local-llm/deepchat-review)",
            "Pick it when": "You want a desktop chat client with MCP support",
            Price: "Free; Apache-2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Everywhere free?",
            a: "Yes for local use: the pricing page lists a free Community plan with all local features and your own API key. Everywhere Cloud plans are listed at $10, $20 and $60 a month (Starter, Plus, Pro), with lower per-month figures of $8, $16 and $48 also shown. Model providers bill you separately for your own key."
          },
          {
            q: "Can Everywhere use local models?",
            a: "Yes. The README lists local Ollama and any OpenAI-compatible endpoint as model sources. Requests sent to your own endpoint do not pass through Everywhere Cloud, according to the project."
          },
          {
            q: "Does it record my screen in the background?",
            a: "According to the project's data notes, no: screen content is accessed only when you trigger it and is not recorded in the background."
          },
          {
            q: "Which platforms does Everywhere run on?",
            a: "Windows 10 or later, macOS Sonoma 14 or later and Linux. Linux support is community maintained and centred on Hyprland, according to the download page."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Everywhere suits people who want a desktop agent that sees the current window and can act on files and apps, with a free Community plan and a choice of cloud or local models.",
          "Check what you have open before you summon it, since it reads on-screen content. Linux support is community maintained and limited outside Hyprland."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/Sylinko/Everywhere): README, licence files and releases, read 1 January 2027.",
          "[Website](https://everywhere.sylinko.com/download), [quick start](https://everywhere.sylinko.com/docs/quick-start) and [pricing](https://everywhere.sylinko.com/pricing).",
          "[Privacy policy](https://everywhere.sylinko.com/policies/privacy): data controller and governing law.",
          "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md): local storage, screen context and telemetry."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local LLM Chat & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — chat apps and assistants side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "reads your window on a shortcut",
      fact: "The README says Everywhere reads the active window through structured UI trees and targeted screenshots when you summon it with a shortcut.",
      sourceUrl: "https://github.com/Sylinko/Everywhere",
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
    heroImage: "/images/everywhere-review-hero-de.webp",
    title: "Everywhere Review: KI-Agent, der Ihr Fenster liest",
    seoTitle: "Everywhere Review: KI-Agent, der Ihr Fenster liest",
    intro: "Everywhere ist ein Desktop-KI-Agent von Sylinko Inc., der im Infobereich wartet und sich per Tastenkürzel öffnet. Er liest das aktive Fenster, markierten Text oder Dateien und arbeitet mit Cloud-Anbietern oder lokalen Ollama-Modellen.",
    metaDescription: "Everywhere öffnet sich per Tastenkürzel und liest das aktive Fenster, ohne Kopieren und Einfügen. Kostenloser Community-Tarif mit eigenem Key oder Ollama.",
    twitterDescription: "Everywhere Review: ein Desktop-KI-Agent, der auf Abruf Ihr aktives Fenster liest, mit eigenem API-Schlüssel oder lokalem Ollama.",
    audience: "Menschen, die einen KI-Assistenten wollen, der das aktuelle Fenster sieht, ihren Modellanbieter selbst wählen möchten und wissen wollen, wann Bildschirminhalte gelesen werden.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "everywhere review",
    targetKeywords: [
      "everywhere ki test",
      "desktop ki agent",
      "bildschirmbewusster ki assistent",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Die Stärke von Everywhere: Ein Tastenkürzel in einer beliebigen App genügt, und der Agent liest das aktuelle Fenster über dessen UI-Struktur und gezielte Screenshots, ohne Kopieren und Einfügen.** Die App steht unter AGPL-3.0, der Community-Tarif ist mit eigenem API-Schlüssel oder lokalem Ollama kostenlos, und laut Projekt werden Bildschirminhalte nur auf Ihren Auslöser gelesen.",
    quickAnswerTop: {
      de: {
        question: "Liest Everywhere ständig meinen Bildschirm mit?",
        answer: "Nein, laut den Datenhinweisen des Projekts: Bildschirminhalte, UI-Bäume, Screenshots und Textauswahlen werden nur gelesen, wenn Sie sie per Tastenkürzel, Auswahlleiste oder Werkzeugfreigabe auslösen. So aufgerufen, liest der Agent Ihr aktuelles Fenster, Kopieren und Einfügen entfallen.",
        bullets: [
          "Community-Tarif: kostenlos, mit allen lokalen Funktionen und eigenem Schlüssel.",
          "Windows 10 oder neuer, macOS Sonoma 14 oder neuer, Linux gemeinschaftlich gepflegt.",
          "Neueste stabile Version: 0.9.0 vom 25. November 2026."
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
        label: "Everywhere holen",
        anchor: "get-it"
      },
      {
        label: "Erste Schritte mit Everywhere",
        anchor: "getting-started"
      },
      {
        label: "Systemanforderungen",
        anchor: "requirements"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was die App kann",
        anchor: "what-is-everywhere"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "KI und Grenzen",
        anchor: "ai-and-limits"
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
            text: "Everywhere ist ein Desktop-KI-Agent unter AGPL-3.0, der auf Abruf das aktive Fenster liest und mit Cloud-Anbietern oder lokalen Ollama-Modellen läuft."
          },
          {
            type: "plain-terms",
            text: "Sie drücken in einer beliebigen App ein Tastenkürzel, und der Agent sieht das aktuelle Fenster. Er kann im Web suchen, lokale Dateien bearbeiten, Shell-Befehle ausführen und Office-Dateien erstellen und fragt standardmäßig vor dem Schreiben von Dateien oder dem Ausführen von Befehlen nach."
          }
        ],
        items: [
          "Lizenz: AGPL-3.0 für die App, eine kommerzielle Lizenz ist erhältlich; das Modding-SDK steht unter Apache-2.0.",
          "Plattformen: Windows 10 oder neuer, macOS Sonoma 14 oder neuer, Linux (Hyprland empfohlen).",
          "Modelle: Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek u. a., beliebige OpenAI-kompatible Endpunkte oder lokales Ollama.",
          "Datenschutz: Der Chatverlauf liegt laut Projekt lokal; Nachrichteninhalte gehen an den von Ihnen gewählten Anbieter, und Anfragen an Ihren eigenen Anbieter oder an Ollama laufen nicht über Everywhere Cloud.",
          "Neueste stabile Version: 0.9.0 vom 25. November 2026; danach folgten Canary-Builds, der letzte Commit war am 31. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Everywhere nicht selbst getestet. Grundlage sind Repository, Website, Doku und Datenhinweise, gelesen am 1. Januar 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Everywhere bekommen",
        content: [
          "**Laden Sie Everywhere von der Website oder von GitHub Releases herunter.** Die Releases enthalten einen Windows-Installer und ein portables Zip, macOS-Pakete für Apple Silicon und Intel sowie Linux-Pakete als .deb, .rpm und .tar.zst."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            Angebot: "Downloads",
            Link: "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            Angebot: "Releases",
            Link: "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            Angebot: "Hinweise zu Daten und Telemetrie",
            Link: "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        note: "Die Linux-Unterstützung wird von der Community gepflegt; die Download-Seite empfiehlt Hyprland und nennt die Unterstützung unter X11 sowie unter Plasma, GNOME oder Niri mit Wayland eingeschränkt; andere Wayland-Desktops werden nicht unterstützt."
      },
      setup: {
        id: "getting-started",
        title: "Erste Schritte mit Everywhere",
        content: "**Installieren, Modell verbinden, Tastenkürzel festlegen.**",
        numberedItems: [
          "Installer von der [Download-Seite](https://everywhere.sylinko.com/download) oder aus den [GitHub Releases](https://github.com/Sylinko/Everywhere/releases) laden.",
          "Bei der Ersteinrichtung Everywhere Cloud, einen eigenen API-Endpunkt oder lokales Ollama wählen.",
          "Unter macOS die Berechtigungen für Bedienungshilfen und Bildschirmaufnahme erteilen.",
          "Globales Tastenkürzel setzen, Everywhere in einer App aufrufen und Bildschirmkontext oder Dateien anhängen.",
          "Ein Modell mit Werkzeugunterstützung wählen und benötigte Werkzeuge oder Mods einschalten."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Systemanforderungen",
        content: "**Everywhere läuft unter Windows, macOS und Linux.**",
        columns: [
          "System",
          "Mindestens"
        ],
        rows: [
          {
            System: "Windows",
            Mindestens: "Windows 10 (Build 19041)"
          },
          {
            System: "macOS",
            Mindestens: "Sonoma 14, Apple Silicon oder Intel"
          },
          {
            System: "Linux",
            Mindestens: "Hyprland empfohlen"
          }
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Everywhere"
        ],
        rows: [
          {
            Merkmal: "Version",
            Everywhere: "0.9.0"
          },
          {
            Merkmal: "Veröffentlicht",
            Everywhere: "25. November 2026"
          },
          {
            Merkmal: "Letzter Commit auf main",
            Everywhere: "31. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            Everywhere: "AGPL-3.0 (SDK: Apache-2.0)"
          },
          {
            Merkmal: "Plattform",
            Everywhere: "Windows, macOS, Linux"
          },
          {
            Merkmal: "Preis",
            Everywhere: "Community gratis; Cloud ab 10 $/Monat"
          },
          {
            Merkmal: "Gebaut mit",
            Everywhere: ".NET"
          }
        ]
      },
      whatIs: {
        id: "what-is-everywhere",
        title: "Was Everywhere kann",
        content: [
          "**Everywhere läuft im Infobereich und öffnet sich über der App, die Sie gerade nutzen.** Es liest das aktive Fenster über seine UI-Struktur und gezielte Screenshots sowie markierten Text und angehängte Dateien, sodass Sie Kontext nicht kopieren müssen.",
          "Neben dem Chat nennt die README Websuche, Suche und Bearbeitung lokaler Dateien, Shell-Befehle, das Erstellen von Word-, Excel- und PowerPoint-Dateien über OfficeCLI, To-do-Listen, Subagenten, Hintergrundaufgaben, MCP-Server und SKILL.md-Skills. Unter macOS kann es Erinnerungen und Kalender lesen und schreiben.",
          "Mods von Dritten ergänzen Suchmaschinen, Chat-Werkzeuge oder Themes; das Projekt beschreibt einen Mod-Katalog und eine signierte Registry."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Diese Beispiele nennen README und Doku.**",
        items: [
          "Bei angehängter Webseite: Foliensatz und Word-Memo anfordern, erstellt über OfficeCLI.",
          "Begriff markieren, auf Explain / Define klicken und nachfragen.",
          "Ein Terminalfenster mit Fehler übergeben und den vorgeschlagenen Befehl vor der Freigabe prüfen.",
          "Über einem E-Mail-Entwurf aufrufen und eine professionellere Fassung verlangen."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "KI und Grenzen",
        content: [
          "**Everywhere arbeitet mit mehreren Modellquellen, und von Ihrer Wahl hängt ab, wer Ihre Daten verarbeitet.** Die README nennt die folgenden Anbieter."
        ],
        columns: [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "Everywhere Cloud",
            "Laut Projekt": "Offizielles Gateway; laut Datenhinweisen Durchleitung ohne Training und ohne dauerhafte Speicherung von Prompts",
            Grenze: "Bezahltarife, siehe Preise"
          },
          {
            Punkt: "Cloud-Anbieter",
            "Laut Projekt": "OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Moonshot, MiniMax, Z.ai, OpenRouter, SiliconFlow",
            Grenze: "Eigener API-Schlüssel"
          },
          {
            Punkt: "Lokale Modelle",
            "Laut Projekt": "Ollama oder ein OpenAI-kompatibler Endpunkt",
            Grenze: "Ollama muss laufen"
          },
          {
            Punkt: "Freigaben",
            "Laut Projekt": "Fragt standardmäßig vor Schreibzugriffen und Befehlen nach; Vollzugriff optional",
            Grenze: "Einstellung"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Punkte aus der Projektdoku, die leicht untergehen.**",
        items: [
          "Die macOS-Berechtigungen für Bedienungshilfen und Bildschirmaufnahme auslassen.",
          "Ein Modell ohne Werkzeugunterstützung wählen und Datei- oder Terminalaktionen erwarten.",
          "Volle Unterstützung unter X11 oder Plasma, GNOME oder Niri (Wayland) erwarten: Laut Download-Seite ist sie eingeschränkt.",
          "Annehmen, der Schalter für Diagnosedaten stoppe alles: Wesentliche Absturzberichte werden weiter gesendet.",
          "Vollzugriff ohne Bedarf aktivieren: Voreingestellt fragt der Agent vor Schreibzugriffen und Befehlen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Das Projekt dokumentiert, was der Client speichert und sendet, und gibt an, dass Bildschirminhalte nur auf Ihren Auslöser gelesen werden.** Grundlage sind Datenschutzerklärung und Datenhinweise, gelesen am 1. Januar 2027."
        ],
        items: [
          "Chats, Prompts, Einstellungen und Logs liegen lokal; API-Schlüssel und OAuth-Token nutzen laut Datenhinweisen den Anmeldedaten-Speicher des Betriebssystems.",
          "Anfragen an Ihren eigenen Anbieter oder an Ollama gehen laut Projekt direkt an diesen Endpunkt und nicht über Everywhere Cloud.",
          "Absturzberichte laufen über Sentry. Auch bei abgeschalteten Diagnosedaten werden wesentliche Absturzberichte und Fehlerprotokolle ab Warnstufe gesendet; `DO_NOT_TRACK=1` oder `EVERYWHERE_DISABLE_TELEMETRY=1` schaltet jede Telemetrie ab.",
          "Ein anonymer täglicher Aktivitäts-Ping lässt sich in den Einstellungen abschalten.",
          "Die Datenschutzerklärung nennt Sylinko Inc. als Verantwortlichen und das Recht von Delaware als anwendbares Recht."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Everywhere im Vergleich",
        content: [
          "Diese Desktop-KI-Assistenten stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "Everywhere",
            "Wählen, wenn": "Sie wollen einen Assistenten, der das aktive Fenster liest und mit Dateien und Apps arbeitet",
            Preis: "Gratis; AGPL-3.0"
          },
          {
            Tool: "[Witsy](/de/power-local-llm/witsy-review)",
            "Wählen, wenn": "Sie wollen einen Desktop-Assistenten mit MCP und vielen Anbietern",
            Preis: "Gratis; AGPL-3.0"
          },
          {
            Tool: "[Sidekick](/de/power-local-llm/sidekick-review)",
            "Wählen, wenn": "Sie wollen einen Local-first-Assistenten für macOS",
            Preis: "Gratis; MIT"
          },
          {
            Tool: "[DeepChat](/de/power-local-llm/deepchat-review)",
            "Wählen, wenn": "Sie wollen einen Desktop-Chat-Client mit MCP-Unterstützung",
            Preis: "Gratis; Apache-2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Everywhere kostenlos?",
            a: "Für die lokale Nutzung ja: Die Preisseite führt einen kostenlosen Community-Tarif mit allen lokalen Funktionen und eigenem API-Schlüssel. Everywhere-Cloud-Tarife sind mit 10, 20 und 60 $ pro Monat angegeben (Starter, Plus, Pro), daneben stehen niedrigere Monatswerte von 8, 16 und 48 $. Bei eigenem Schlüssel rechnet der Modellanbieter separat ab. Preise in US-Dollar; die Preise in Deutschland können abweichen."
          },
          {
            q: "Kann Everywhere lokale Modelle nutzen?",
            a: "Ja. Die README nennt lokales Ollama und jeden OpenAI-kompatiblen Endpunkt als Modellquellen. Anfragen an Ihren eigenen Endpunkt laufen laut Projekt nicht über Everywhere Cloud."
          },
          {
            q: "Zeichnet es meinen Bildschirm im Hintergrund auf?",
            a: "Laut den Datenhinweisen des Projekts nein: Bildschirminhalte werden nur auf Ihren Auslöser gelesen und nicht im Hintergrund aufgezeichnet."
          },
          {
            q: "Auf welchen Plattformen läuft Everywhere?",
            a: "Windows 10 oder neuer, macOS Sonoma 14 oder neuer und Linux. Die Linux-Unterstützung wird laut Download-Seite von der Community gepflegt und konzentriert sich auf Hyprland."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Everywhere passt zu Ihnen, wenn Sie einen Desktop-Agenten wollen, der das aktuelle Fenster sieht und mit Dateien und Apps handeln kann, mit kostenlosem Community-Tarif und Wahl zwischen Cloud- und lokalen Modellen.",
          "Prüfen Sie vor dem Aufruf, was geöffnet ist, denn der Agent liest Bildschirminhalte. Die Linux-Unterstützung pflegt die Community, außerhalb von Hyprland ist sie eingeschränkt."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/Sylinko/Everywhere): README, Lizenzdateien und Releases, gelesen am 1. Januar 2027.",
          "[Website](https://everywhere.sylinko.com/download), [Schnellstart](https://everywhere.sylinko.com/docs/quick-start) und [Preise](https://everywhere.sylinko.com/pricing).",
          "[Datenschutzerklärung](https://everywhere.sylinko.com/policies/privacy): Verantwortlicher und anwendbares Recht.",
          "[Daten- und Telemetrie-Referenz](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md): lokale Speicherung, Bildschirmkontext und Telemetrie."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Chat-Apps und Assistenten für lokale KI im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Chat-Apps und Assistenten nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/everywhere-review-hero-es.webp",
    title: "Reseña de Everywhere: agente de IA que lee tu ventana",
    seoTitle: "Reseña de Everywhere: agente de IA que lee tu ventana",
    intro: "Everywhere es un agente de IA de escritorio de Sylinko Inc. que espera en la bandeja del sistema y se abre con un atajo. Lee la ventana activa, el texto seleccionado o archivos, y trabaja con proveedores en la nube o modelos locales de Ollama.",
    metaDescription: "Everywhere se abre con un atajo y lee la ventana activa, sin copiar y pegar. Plan Community gratuito con tu propia clave o con Ollama local.",
    twitterDescription: "Reseña de Everywhere: un agente de IA de escritorio que lee tu ventana activa cuando lo llamas, con tu clave API u Ollama local.",
    audience: "Personas que quieren un asistente de IA que vea la ventana en la que trabajan, que prefieren elegir su proveedor de modelos y que quieren saber cuándo se lee el contenido de la pantalla.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "everywhere review",
    targetKeywords: [
      "reseña everywhere ia",
      "agente de ia de escritorio",
      "asistente de ia que ve la pantalla",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**El punto fuerte de Everywhere: pulsas un atajo en cualquier app y el agente lee la ventana en la que estás, mediante su estructura de interfaz y capturas selectivas, sin copiar y pegar el contexto.** Tiene licencia AGPL-3.0, el plan Community es gratuito con tu clave API u Ollama local y, según el proyecto, el contenido de pantalla solo se lee cuando tú lo activas.",
    quickAnswerTop: {
      es: {
        question: "¿Everywhere lee mi pantalla todo el tiempo?",
        answer: "No, según las notas de datos del proyecto: el contenido de pantalla, los árboles de interfaz, las capturas y las selecciones de texto solo se consultan cuando los activas con un atajo, la barra de selección o la aprobación de una herramienta. Así invocado, lee la ventana en la que estás y te ahorra copiar y pegar.",
        bullets: [
          "Plan Community: gratis, con todas las funciones locales y tu propia clave.",
          "Windows 10 o posterior, macOS Sonoma 14 o posterior y Linux mantenido por la comunidad.",
          "Última versión estable: 0.9.0, del 25 de noviembre de 2026."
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
        label: "Obtener Everywhere",
        anchor: "get-it"
      },
      {
        label: "Primeros pasos con Everywhere",
        anchor: "getting-started"
      },
      {
        label: "Requisitos del sistema",
        anchor: "requirements"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-everywhere"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "IA y límites",
        anchor: "ai-and-limits"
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
            text: "Everywhere es un agente de IA de escritorio AGPL-3.0 que lee tu ventana activa bajo demanda y funciona con proveedores en la nube o modelos locales de Ollama."
          },
          {
            type: "plain-terms",
            text: "Pulsas un atajo en cualquier app y el agente ve la ventana en la que estás. Puede buscar en la web, editar archivos locales, ejecutar comandos de shell y crear archivos de Office, y por defecto pide aprobación antes de escribir archivos o ejecutar comandos."
          }
        ],
        items: [
          "Licencia: AGPL-3.0 para la app, con licencia comercial disponible; el SDK de mods es Apache-2.0.",
          "Plataformas: Windows 10 o posterior, macOS Sonoma 14 o posterior, Linux (se recomienda Hyprland).",
          "Modelos: Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek y otros, cualquier endpoint compatible con OpenAI u Ollama local.",
          "Privacidad: el historial de chat se guarda en local, según el proyecto; el contenido de los mensajes va al proveedor que elijas, y las llamadas a tu propio proveedor o a Ollama no pasan por Everywhere Cloud.",
          "Última versión estable: 0.9.0, del 25 de noviembre de 2026; después llegaron compilaciones canary y el último commit fue el 31 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Everywhere. La reseña se basa en el repositorio, la web, la documentación y las notas de datos, leídos el 1 de enero de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir Everywhere",
        content: [
          "**Descarga Everywhere desde el sitio web o desde GitHub Releases.** Las versiones incluyen un instalador de Windows y un zip portátil, paquetes de macOS para Apple Silicon e Intel, y paquetes de Linux .deb, .rpm y .tar.zst."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Web",
            Enlace: "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            Elemento: "Descargas",
            Enlace: "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            Elemento: "Notas sobre datos y telemetría",
            Enlace: "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        note: "El soporte para Linux lo mantiene la comunidad; la página de descarga recomienda Hyprland y indica que el soporte es limitado en X11 y en Plasma, GNOME o Niri con Wayland; otros escritorios Wayland no son compatibles."
      },
      setup: {
        id: "getting-started",
        title: "Primeros pasos con Everywhere",
        content: "**Instálalo, conecta un modelo y define un atajo.**",
        numberedItems: [
          "Descarga un instalador desde la [página de descarga](https://everywhere.sylinko.com/download) o [GitHub Releases](https://github.com/Sylinko/Everywhere/releases).",
          "En la configuración inicial elige Everywhere Cloud, tu propio punto de acceso API u Ollama local.",
          "En macOS, concede los permisos de Accesibilidad y Grabación de pantalla.",
          "Define el atajo global, invoca Everywhere dentro de cualquier app y adjunta contexto de pantalla o archivos.",
          "Elige un modelo compatible con herramientas y activa las herramientas o mods que necesites."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos del sistema",
        content: "**Everywhere funciona en Windows, macOS y Linux.**",
        columns: [
          "Sistema",
          "Mínimo"
        ],
        rows: [
          {
            Sistema: "Windows",
            "Mínimo": "Windows 10 (compilación 19041)"
          },
          {
            Sistema: "macOS",
            "Mínimo": "Sonoma 14, Apple Silicon o Intel"
          },
          {
            Sistema: "Linux",
            "Mínimo": "Se recomienda Hyprland"
          }
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Everywhere"
        ],
        rows: [
          {
            Atributo: "Versión",
            Everywhere: "0.9.0"
          },
          {
            Atributo: "Publicada",
            Everywhere: "25 de noviembre de 2026"
          },
          {
            Atributo: "Último commit en main",
            Everywhere: "31 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            Everywhere: "AGPL-3.0 (SDK: Apache-2.0)"
          },
          {
            Atributo: "Plataforma",
            Everywhere: "Windows, macOS, Linux"
          },
          {
            Atributo: "Precio",
            Everywhere: "Community gratis; nube desde 10 $/mes"
          },
          {
            Atributo: "Creado con",
            Everywhere: ".NET"
          }
        ]
      },
      whatIs: {
        id: "what-is-everywhere",
        title: "Qué hace Everywhere",
        content: [
          "**Everywhere se ejecuta en la bandeja del sistema y se abre sobre la app que estás usando.** Lee la ventana activa mediante su estructura de interfaz y capturas dirigidas, además del texto seleccionado y los archivos adjuntos, así que no tienes que copiar y pegar el contexto.",
          "Más allá del chat, el README menciona búsqueda web, búsqueda y edición de archivos locales, comandos de shell, creación de archivos de Word, Excel y PowerPoint con OfficeCLI, listas de tareas, subagentes, tareas en segundo plano, servidores MCP y skills SKILL.md. En macOS puede leer y escribir Recordatorios y Calendario.",
          "Los mods de terceros añaden buscadores, herramientas de chat o temas; el proyecto describe un catálogo de mods y un registro firmado."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**El README y la documentación dan estos ejemplos.**",
        items: [
          "Con una página web adjunta: pide una presentación y un memorando en Word, creados con OfficeCLI.",
          "Resalta un término, pulsa Explain / Define y haz preguntas de seguimiento.",
          "Entrega una ventana de terminal con un error y revisa el comando propuesto antes de permitirlo.",
          "Invócalo sobre un borrador de correo y pide una versión más profesional."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA y límites",
        content: [
          "**Everywhere trabaja con varias fuentes de modelos, y de tu elección depende quién trata tus datos.** El README nombra los proveedores siguientes."
        ],
        columns: [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        rows: [
          {
            Elemento: "Everywhere Cloud",
            "Según el proyecto": "Pasarela oficial; según las notas de datos, sin entrenamiento ni almacenamiento permanente de prompts",
            "Límite": "Planes de pago, ver precios"
          },
          {
            Elemento: "Proveedores en la nube",
            "Según el proyecto": "OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Moonshot, MiniMax, Z.ai, OpenRouter, SiliconFlow",
            "Límite": "Tu propia clave de API"
          },
          {
            Elemento: "Modelos locales",
            "Según el proyecto": "Ollama o cualquier endpoint compatible con OpenAI",
            "Límite": "Requiere Ollama en marcha"
          },
          {
            Elemento: "Aprobaciones",
            "Según el proyecto": "Pregunta antes de escribir archivos o ejecutar comandos; el acceso total es opcional",
            "Límite": "Ajuste del usuario"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: "**Detalles de la documentación que se pasan por alto.**",
        items: [
          "Saltarse los permisos de Accesibilidad y Grabación de pantalla en macOS.",
          "Elegir un modelo sin soporte de herramientas y esperar acciones sobre archivos o terminal.",
          "Esperar soporte completo en X11 o en Plasma, GNOME o Niri con Wayland: la página de descarga dice que es limitado.",
          "Creer que el interruptor de diagnóstico lo detiene todo: los informes de fallos esenciales se siguen enviando.",
          "Activar el acceso total sin necesidad: por defecto pregunta antes de escribir archivos o ejecutar comandos."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**El proyecto documenta lo que el cliente almacena y envía, y afirma que el contenido de pantalla solo se lee cuando tú lo activas.** Basado en la política de privacidad y las notas de datos, leídas el 1 de enero de 2027."
        ],
        items: [
          "Los chats, prompts, ajustes y registros se guardan en local; las claves de API y los tokens OAuth usan el almacén de credenciales del sistema operativo, según las notas de datos.",
          "Las peticiones a tu propio proveedor o a Ollama van directamente a ese endpoint y no pasan por Everywhere Cloud, según el proyecto.",
          "Los informes de fallos usan Sentry. Con los datos de diagnóstico desactivados se siguen enviando los informes de fallos esenciales y los registros de advertencia o superiores; `DO_NOT_TRACK=1` o `EVERYWHERE_DISABLE_TELEMETRY=1` desactiva toda la telemetría.",
          "Un aviso de actividad anónimo diario se puede desactivar en los ajustes.",
          "La política de privacidad nombra a Sylinko Inc. como responsable del tratamiento y a la ley de Delaware como ley aplicable."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Everywhere frente a alternativas",
        content: [
          "Estos asistentes de IA de escritorio también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Everywhere",
            "Elígela cuando": "Quieres un asistente que lea la ventana activa y actúe sobre archivos y apps",
            Precio: "Gratis; AGPL-3.0"
          },
          {
            Herramienta: "[Witsy](/es/power-local-llm/witsy-review)",
            "Elígela cuando": "Quieres un asistente de escritorio con MCP y muchos proveedores",
            Precio: "Gratis; AGPL-3.0"
          },
          {
            Herramienta: "[Sidekick](/es/power-local-llm/sidekick-review)",
            "Elígela cuando": "Quieres un asistente local-first para macOS",
            Precio: "Gratis; MIT"
          },
          {
            Herramienta: "[DeepChat](/es/power-local-llm/deepchat-review)",
            "Elígela cuando": "Quieres un cliente de chat de escritorio con soporte MCP",
            Precio: "Gratis; Apache-2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Everywhere es gratis?",
            a: "Para uso local, sí: la página de precios ofrece un plan Community gratuito con todas las funciones locales y tu propia clave API. Los planes de Everywhere Cloud figuran a 10, 20 y 60 $ al mes (Starter, Plus, Pro), junto a cifras mensuales más bajas de 8, 16 y 48 $. Con tu propia clave, el proveedor del modelo cobra aparte. Los precios en tu país pueden variar según impuestos locales."
          },
          {
            q: "¿Everywhere puede usar modelos locales?",
            a: "Sí. El README menciona Ollama local y cualquier endpoint compatible con OpenAI como fuentes de modelos. Las peticiones a tu propio endpoint no pasan por Everywhere Cloud, según el proyecto."
          },
          {
            q: "¿Graba mi pantalla en segundo plano?",
            a: "Según las notas de datos del proyecto, no: el contenido de pantalla solo se consulta cuando tú lo activas y no se graba en segundo plano."
          },
          {
            q: "¿En qué plataformas funciona Everywhere?",
            a: "Windows 10 o posterior, macOS Sonoma 14 o posterior y Linux. Según la página de descarga, el soporte para Linux lo mantiene la comunidad y se centra en Hyprland."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Everywhere encaja si quieres un agente de escritorio que vea la ventana actual y actúe sobre archivos y apps, con un plan Community gratuito y modelos en la nube o locales.",
          "Revisa lo que tienes abierto antes de invocarlo, porque lee lo que hay en pantalla. El soporte de Linux lo mantiene la comunidad y es limitado fuera de Hyprland."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/Sylinko/Everywhere): README, archivos de licencia y versiones, leído el 1 de enero de 2027.",
          "[Web](https://everywhere.sylinko.com/download), [inicio rápido](https://everywhere.sylinko.com/docs/quick-start) y [precios](https://everywhere.sylinko.com/pricing).",
          "[Política de privacidad](https://everywhere.sylinko.com/policies/privacy): responsable del tratamiento y ley aplicable.",
          "[Referencia de datos y telemetría](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md): almacenamiento local, contexto de pantalla y telemetría."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Apps de chat y asistentes de IA local, comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat y asistentes lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/everywhere-review-hero-fr.webp",
    title: "Avis Everywhere : l'agent IA qui lit votre fenêtre",
    seoTitle: "Avis Everywhere : l'agent IA qui lit votre fenêtre",
    intro: "Everywhere est un agent IA de bureau de Sylinko Inc. qui attend dans la zone de notification et s'ouvre par un raccourci. Il lit la fenêtre active, le texte sélectionné ou des fichiers, et fonctionne avec des fournisseurs cloud ou des modèles Ollama locaux.",
    metaDescription: "Everywhere s'ouvre par raccourci et lit la fenêtre active, sans copier-coller. Offre Community gratuite avec votre propre clé API ou Ollama en local.",
    twitterDescription: "Avis Everywhere : un agent IA de bureau qui lit votre fenêtre active à la demande, avec votre clé API ou Ollama en local.",
    audience: "Les personnes qui veulent un assistant IA capable de voir la fenêtre dans laquelle elles travaillent, qui veulent choisir leur fournisseur de modèles et savoir quand le contenu de l’écran est lu.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "everywhere review",
    targetKeywords: [
      "test everywhere ia",
      "agent ia de bureau",
      "assistant ia qui voit l’écran",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**L'atout d'Everywhere : un raccourci dans n'importe quelle application et l'agent lit la fenêtre où vous êtes, via sa structure d'interface et des captures ciblées, sans copier-coller le contexte.** Il est sous licence AGPL-3.0, l'offre Community est gratuite avec votre clé API ou Ollama en local et, selon le projet, le contenu de l'écran n'est lu que sur votre action.",
    quickAnswerTop: {
      fr: {
        question: "Everywhere lit-il mon écran en permanence ?",
        answer: "Non, selon les notes de données du projet : le contenu de l'écran, les arbres d'interface, les captures et les sélections de texte ne sont consultés que lorsque vous les déclenchez par un raccourci, la barre de sélection ou l'approbation d'un outil. Appelé ainsi, il lit la fenêtre où vous êtes, sans copier-coller.",
        bullets: [
          "Offre Community : gratuite, avec toutes les fonctions locales et votre clé.",
          "Windows 10 ou plus récent, macOS Sonoma 14 ou plus récent, Linux maintenu par la communauté.",
          "Dernière version stable : 0.9.0 du 25 novembre 2026."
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
        label: "Obtenir Everywhere",
        anchor: "get-it"
      },
      {
        label: "Bien démarrer avec Everywhere",
        anchor: "getting-started"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait l’appli",
        anchor: "what-is-everywhere"
      },
      {
        label: "Exemples d'usage",
        anchor: "usage"
      },
      {
        label: "IA et limites",
        anchor: "ai-and-limits"
      },
      {
        label: "Erreurs fréquentes",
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
            text: "Everywhere est un agent IA de bureau AGPL-3.0 qui lit votre fenêtre active à la demande et fonctionne avec des fournisseurs cloud ou des modèles Ollama locaux."
          },
          {
            type: "plain-terms",
            text: "Vous appuyez sur un raccourci dans n’importe quelle appli, et l’agent voit la fenêtre où vous êtes. Il peut chercher sur le web, modifier des fichiers locaux, lancer des commandes shell et créer des fichiers Office, et demande par défaut votre accord avant d’écrire des fichiers ou d’exécuter des commandes."
          }
        ],
        items: [
          "Licence : AGPL-3.0 pour l’appli, licence commerciale disponible ; le SDK de mods est sous Apache-2.0.",
          "Plateformes : Windows 10 ou plus récent, macOS Sonoma 14 ou plus récent, Linux (Hyprland recommandé).",
          "Modèles : Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek et d’autres, tout point d’accès compatible OpenAI ou Ollama local.",
          "Confidentialité : l’historique des conversations est stocké en local, selon le projet ; le contenu des messages va au fournisseur que vous choisissez, et les appels vers votre propre fournisseur ou Ollama ne passent pas par Everywhere Cloud.",
          "Dernière version stable : 0.9.0 du 25 novembre 2026 ; des versions canary ont suivi, et le dernier commit date du 31 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas testé Everywhere. Cet avis s'appuie sur le dépôt, le site, la documentation et les notes de données, lus le 1 janvier 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Everywhere",
        content: [
          "**Téléchargez Everywhere depuis le site web ou GitHub Releases.** Les versions comprennent un installeur Windows et un zip portable, des paquets macOS pour Apple Silicon et Intel, et des paquets Linux .deb, .rpm et .tar.zst."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            "Élément": "Téléchargements",
            Lien: "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            "Élément": "Versions",
            Lien: "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            "Élément": "Code source",
            Lien: "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            "Élément": "Notes sur les données et la télémétrie",
            Lien: "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        note: "La prise en charge de Linux est assurée par la communauté ; la page de téléchargement recommande Hyprland et indique un support limité sous X11 et sous Plasma, GNOME ou Niri avec Wayland ; les autres bureaux Wayland ne sont pas pris en charge."
      },
      setup: {
        id: "getting-started",
        title: "Bien démarrer avec Everywhere",
        content: "**Installez, connectez un modèle et définissez un raccourci.**",
        numberedItems: [
          "Téléchargez un installeur sur la [page de téléchargement](https://everywhere.sylinko.com/download) ou dans les [GitHub Releases](https://github.com/Sylinko/Everywhere/releases).",
          "À la première configuration, choisissez Everywhere Cloud, votre propre point d'accès API ou Ollama en local.",
          "Sous macOS, accordez les autorisations Accessibilité et Enregistrement de l'écran.",
          "Définissez le raccourci global, appelez Everywhere dans une application et joignez le contexte à l'écran ou des fichiers.",
          "Choisissez un modèle gérant les outils et activez les outils ou mods utiles."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        content: "**Everywhere fonctionne sous Windows, macOS et Linux.**",
        columns: [
          "Système",
          "Minimum"
        ],
        rows: [
          {
            "Système": "Windows",
            Minimum: "Windows 10 (build 19041)"
          },
          {
            "Système": "macOS",
            Minimum: "Sonoma 14, Apple Silicon ou Intel"
          },
          {
            "Système": "Linux",
            Minimum: "Hyprland recommandé"
          }
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Everywhere"
        ],
        rows: [
          {
            "Critère": "Version",
            Everywhere: "0.9.0"
          },
          {
            "Critère": "Publiée le",
            Everywhere: "25 novembre 2026"
          },
          {
            "Critère": "Dernier commit sur main",
            Everywhere: "31 décembre 2026"
          },
          {
            "Critère": "Licence",
            Everywhere: "AGPL-3.0 (SDK : Apache-2.0)"
          },
          {
            "Critère": "Plateforme",
            Everywhere: "Windows, macOS, Linux"
          },
          {
            "Critère": "Prix",
            Everywhere: "Community gratuit ; cloud dès 10 $/mois"
          },
          {
            "Critère": "Conçu avec",
            Everywhere: ".NET"
          }
        ]
      },
      whatIs: {
        id: "what-is-everywhere",
        title: "Ce que fait Everywhere",
        content: [
          "**Everywhere tourne dans la zone de notification et s’ouvre par-dessus l’appli que vous utilisez.** Il lit la fenêtre active via sa structure d’interface et des captures ciblées, ainsi que le texte sélectionné et les fichiers joints, sans copier-coller de contexte.",
          "Au-delà du chat, le README cite la recherche web, la recherche et la modification de fichiers locaux, les commandes shell, la création de fichiers Word, Excel et PowerPoint avec OfficeCLI, les listes de tâches, les sous-agents, les tâches en arrière-plan, les serveurs MCP et les skills SKILL.md. Sous macOS, il peut lire et écrire dans Rappels et Calendrier.",
          "Des mods tiers ajoutent des moteurs de recherche, des outils de chat ou des thèmes ; le projet décrit un catalogue de mods et un registre signé."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'usage",
        content: "**Le README et la documentation donnent ces exemples.**",
        items: [
          "Page web jointe : demandez des diapositives et une note Word, créées avec OfficeCLI.",
          "Surlignez un terme, cliquez sur Explain / Define, puis posez des questions de suivi.",
          "Confiez une fenêtre de terminal en erreur et vérifiez la commande proposée avant de l'autoriser.",
          "Appelez-le sur un brouillon d'e-mail et demandez une version plus professionnelle."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA et limites",
        content: [
          "**Everywhere fonctionne avec plusieurs sources de modèles, et votre choix détermine qui traite vos données.** Le README cite les fournisseurs ci-dessous."
        ],
        columns: [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Everywhere Cloud",
            "Selon le projet": "Passerelle officielle ; selon les notes de données, simple relais sans entraînement ni stockage permanent des prompts",
            Limite: "Offres payantes, voir tarifs"
          },
          {
            "Élément": "Fournisseurs cloud",
            "Selon le projet": "OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Moonshot, MiniMax, Z.ai, OpenRouter, SiliconFlow",
            Limite: "Votre clé API"
          },
          {
            "Élément": "Modèles locaux",
            "Selon le projet": "Ollama ou tout point d’accès compatible OpenAI",
            Limite: "Ollama doit tourner"
          },
          {
            "Élément": "Approbations",
            "Selon le projet": "Demande avant d’écrire des fichiers ou de lancer des commandes ; accès complet en option",
            Limite: "Réglage utilisateur"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Des points de la documentation faciles à manquer.**",
        items: [
          "Ignorer les autorisations Accessibilité et Enregistrement de l'écran sous macOS.",
          "Choisir un modèle sans gestion des outils et attendre des actions sur fichiers ou terminal.",
          "Attendre une prise en charge complète sous X11 ou Plasma, GNOME ou Niri (Wayland) : la page de téléchargement la dit limitée.",
          "Croire que l'interrupteur de diagnostic arrête tout : les rapports de plantage essentiels partent toujours.",
          "Activer l'accès complet sans besoin : par défaut, il demande avant d'écrire des fichiers ou d'exécuter des commandes."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Le projet documente ce que le client stocke et envoie, et indique que le contenu de l'écran n'est lu que sur votre action.** D'après la politique de confidentialité et les notes de données, lues le 1 janvier 2027."
        ],
        items: [
          "Conversations, prompts, réglages et journaux sont stockés en local ; les clés API et jetons OAuth utilisent le coffre d’identifiants du système, selon les notes de données.",
          "Les requêtes vers votre propre fournisseur ou Ollama vont directement à ce point d’accès et non via Everywhere Cloud, selon le projet.",
          "Les rapports d'erreur passent par Sentry. Même avec les données de diagnostic désactivées, les rapports de plantage essentiels et les journaux d'avertissement ou plus graves sont envoyés ; `DO_NOT_TRACK=1` ou `EVERYWHERE_DISABLE_TELEMETRY=1` désactive toute télémétrie.",
          "Un ping d’activité anonyme quotidien peut être désactivé dans les réglages.",
          "La politique de confidentialité désigne Sylinko Inc. comme responsable du traitement et le droit du Delaware comme droit applicable."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Everywhere face aux alternatives",
        content: [
          "Ces assistants IA de bureau figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Everywhere",
            "À choisir si": "Vous voulez un assistant qui lit la fenêtre active et agit sur fichiers et applis",
            Prix: "Gratuit ; AGPL-3.0"
          },
          {
            Outil: "[Witsy](/fr/power-local-llm/witsy-review)",
            "À choisir si": "Vous voulez un assistant de bureau avec MCP et de nombreux fournisseurs",
            Prix: "Gratuit ; AGPL-3.0"
          },
          {
            Outil: "[Sidekick](/fr/power-local-llm/sidekick-review)",
            "À choisir si": "Vous voulez un assistant local-first pour macOS",
            Prix: "Gratuit ; MIT"
          },
          {
            Outil: "[DeepChat](/fr/power-local-llm/deepchat-review)",
            "À choisir si": "Vous voulez un client de chat de bureau compatible MCP",
            Prix: "Gratuit ; Apache-2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Everywhere est-il gratuit ?",
            a: "Pour un usage local, oui : la page des tarifs propose une offre Community gratuite avec toutes les fonctions locales et votre propre clé API. Les offres Everywhere Cloud sont affichées à 10, 20 et 60 $ par mois (Starter, Plus, Pro), avec aussi des montants mensuels plus bas de 8, 16 et 48 $. Avec votre clé, le fournisseur du modèle facture séparément. Prix en dollars US ; les prix en France peuvent varier."
          },
          {
            q: "Everywhere peut-il utiliser des modèles locaux ?",
            a: "Oui. Le README cite Ollama local et tout point d’accès compatible OpenAI comme sources de modèles. Les requêtes vers votre propre point d’accès ne passent pas par Everywhere Cloud, selon le projet."
          },
          {
            q: "Enregistre-t-il mon écran en arrière-plan ?",
            a: "Non, selon les notes de données du projet : le contenu de l'écran n'est consulté que sur votre action et n'est pas enregistré en arrière-plan."
          },
          {
            q: "Sur quelles plateformes Everywhere fonctionne-t-il ?",
            a: "Windows 10 ou plus récent, macOS Sonoma 14 ou plus récent et Linux. Selon la page de téléchargement, la prise en charge de Linux est communautaire et centrée sur Hyprland."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Everywhere convient si vous voulez un agent de bureau qui voit la fenêtre en cours et agit sur les fichiers et applications, avec une offre Community gratuite et des modèles cloud ou locaux.",
          "Vérifiez ce qui est ouvert avant de l'appeler, car il lit le contenu à l'écran. La prise en charge de Linux est communautaire et limitée hors de Hyprland."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/Sylinko/Everywhere) : README, fichiers de licence et versions, lu le 1 janvier 2027.",
          "[Site](https://everywhere.sylinko.com/download), [démarrage rapide](https://everywhere.sylinko.com/docs/quick-start) et [tarifs](https://everywhere.sylinko.com/pricing).",
          "[Politique de confidentialité](https://everywhere.sylinko.com/policies/privacy) : responsable du traitement et droit applicable.",
          "[Référence données et télémétrie](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md) : stockage local, contexte d'écran et télémétrie."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Applis de chat et assistants d’IA locale : comparatif](/fr/power-local-llm/local-llm-chat-assistants-compared) — applis de chat et assistants côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/everywhere-review-hero-ja.webp",
    title: "Everywhereレビュー：画面を読むAIエージェント",
    seoTitle: "Everywhereレビュー：画面を読むAIエージェント",
    intro: "EverywhereはSylinko Inc.のデスクトップAIエージェントです。システムトレイに常駐し、ショートカットで開きます。作業中のウィンドウ、選択したテキストやファイルを読み、クラウド事業者やローカルのOllamaモデルで動きます。",
    metaDescription: "Everywhereはショートカットで呼び出し、作業中のウィンドウを読むためコピー貼り付けが不要です。自分のAPIキーかOllamaなら無料のCommunityプランで使えます。",
    twitterDescription: "Everywhereレビュー：呼び出すとアクティブなウィンドウを読むデスクトップAIエージェント。自分のAPIキーやローカルのOllamaに対応。",
    audience: "作業中のウィンドウを見てくれるAIアシスタントがほしく、モデルの提供元を自分で選びたい人、画面の内容がいつ読み取られるのかを知りたい人。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "everywhere review",
    targetKeywords: [
      "everywhere ai レビュー",
      "デスクトップ aiエージェント",
      "画面を読むaiアシスタント",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Everywhereの強みは、どのアプリでもショートカットを押せば、UI構造と必要な部分のスクリーンショットから今のウィンドウを読むことです。内容をコピーして貼り付ける必要はありません。** ライセンスはAGPL-3.0で、Communityプランは自分のAPIキーやローカルのOllamaで無料です。プロジェクトによると、画面の内容は操作したときだけ読まれます。",
    quickAnswerTop: {
      ja: {
        question: "Everywhereは画面を常に読み取っていますか？",
        answer: "プロジェクトのデータ説明によると、常時は読みません。画面の内容、UIツリー、スクリーンショット、選択テキストは、ショートカット、選択ツールバー、ツール承認で起動したときだけ参照されます。呼び出せば今のウィンドウを読むので、コピー貼り付けは不要です。",
        bullets: [
          "Communityプランは無料で、ローカル機能すべてと自分のキーが使えます。",
          "Windows 10以降、macOS Sonoma 14以降、Linuxはコミュニティが保守。",
          "最新の安定版は2026年11月25日の0.9.0です。"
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
        label: "Everywhereの入手",
        anchor: "get-it"
      },
      {
        label: "Everywhereの始め方",
        anchor: "getting-started"
      },
      {
        label: "動作環境",
        anchor: "requirements"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-everywhere"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "AIと制約",
        anchor: "ai-and-limits"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制約",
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
            text: "EverywhereはAGPL-3.0のデスクトップAIエージェントで、呼び出したときだけアクティブなウィンドウを読み、クラウドのプロバイダーまたはローカルのOllamaモデルで動きます。"
          },
          {
            type: "plain-terms",
            text: "どのアプリでもショートカットを押すと、エージェントが今のウィンドウを見ます。Web検索、ローカルファイルの編集、シェルコマンドの実行、Officeファイルの作成ができ、初期設定ではファイルの書き込みやコマンド実行の前に確認を求めます。"
          }
        ],
        items: [
          "ライセンス：アプリはAGPL-3.0で、商用ライセンスも提供。モッドSDKはApache-2.0。",
          "対応環境：Windows 10以降、macOS Sonoma 14以降、Linux（Hyprland推奨）。",
          "モデル：Everywhere Cloud、OpenAI、Anthropic、Gemini、Mistral、DeepSeekなど、OpenAI互換エンドポイント、ローカルのOllama。",
          "プライバシー：プロジェクトによればチャット履歴はローカルに保存。メッセージの内容は選んだプロバイダーに送られ、自分のプロバイダーやOllamaへの通信はEverywhere Cloudを経由しません。",
          "最新の安定版は2026年11月25日公開の0.9.0です。その後canary版が続き、最新のコミットは2026年12月31日でした。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはEverywhereを実機で試していません。本レビューはリポジトリ、公式サイト、ドキュメント、データ説明に基づき、2027年1月1日に確認しました。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Everywhereを入手する",
        content: [
          "**Everywhereは公式サイトまたはGitHubのReleasesからダウンロードできます。** リリースにはWindowsのインストーラーとポータブルzip、Apple SiliconとIntel向けのmacOSパッケージ、Linuxの.deb・.rpm・.tar.zstがあります。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            "項目": "リリース",
            "リンク": "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            "項目": "データとテレメトリの解説",
            "リンク": "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        note: "Linuxの対応はコミュニティが保守しており、ダウンロードページはHyprlandを推奨し、X11やWaylandのPlasma・GNOME・Niriでは対応が限定的としています。それ以外のWaylandデスクトップは非対応です。"
      },
      setup: {
        id: "getting-started",
        title: "Everywhereの始め方",
        content: "**インストールし、モデルを接続してショートカットを設定します。**",
        numberedItems: [
          "[ダウンロードページ](https://everywhere.sylinko.com/download)か[GitHub Releases](https://github.com/Sylinko/Everywhere/releases)からインストーラーを入手します。",
          "初回設定でEverywhere Cloud、自分のAPIエンドポイント、ローカルのOllamaのいずれかを選びます。",
          "macOSではアクセシビリティと画面収録の権限を許可します。",
          "グローバルショートカットを設定し、アプリ上で呼び出して画面の文脈やファイルを添付します。",
          "ツール対応モデルを選び、必要なツールやModを有効にします。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作環境",
        content: "**Windows、macOS、Linuxで動きます。**",
        columns: [
          "OS",
          "最低条件"
        ],
        rows: [
          {
            OS: "Windows",
            "最低条件": "Windows 10（ビルド19041）"
          },
          {
            OS: "macOS",
            "最低条件": "Sonoma 14、Apple SiliconまたはIntel"
          },
          {
            OS: "Linux",
            "最低条件": "Hyprland推奨"
          }
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Everywhere"
        ],
        rows: [
          {
            "項目": "バージョン",
            Everywhere: "0.9.0"
          },
          {
            "項目": "公開日",
            Everywhere: "2026年11月25日"
          },
          {
            "項目": "mainの最終コミット",
            Everywhere: "2026年12月31日"
          },
          {
            "項目": "ライセンス",
            Everywhere: "AGPL-3.0（SDKはApache-2.0）"
          },
          {
            "項目": "対応環境",
            Everywhere: "Windows、macOS、Linux"
          },
          {
            "項目": "料金",
            Everywhere: "Communityは無料、クラウドは月10ドルから"
          },
          {
            "項目": "開発基盤",
            Everywhere: ".NET"
          }
        ]
      },
      whatIs: {
        id: "what-is-everywhere",
        title: "Everywhereでできること",
        content: [
          "**Everywhereはシステムトレイに常駐し、使っているアプリの上に開きます。** アクティブなウィンドウをUI構造と対象を絞ったスクリーンショットで読み取り、選択テキストや添付ファイルも扱うので、文脈をコピー＆ペーストする必要がありません。",
          "チャットのほか、READMEにはWeb検索、ローカルファイルの検索・編集、シェルコマンド、OfficeCLIによるWord・Excel・PowerPointの作成、ToDoリスト、サブエージェント、バックグラウンドジョブ、MCPサーバー、SKILL.mdのスキルが挙げられています。macOSではリマインダーとカレンダーの読み書きもできます。",
          "サードパーティのモッドで検索エンジン、チャットツール、テーマを追加でき、プロジェクトはモッドのカタログと署名付きレジストリを説明しています。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        content: "**READMEとドキュメントの例です。**",
        items: [
          "Webページを添付してスライドとWordメモを依頼すると、OfficeCLIで作成します。",
          "用語を選択してExplain / Defineを押し、続けて質問します。",
          "エラーの出たターミナルを渡し、提案されたコマンドを確認してから許可します。",
          "メールの下書き上で呼び出し、より丁寧な文面を依頼します。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AIと制約",
        content: [
          "**Everywhereは複数のモデル提供元に対応し、どこがデータを処理するかは選択で決まります。** READMEは次の提供元を挙げています。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        rows: [
          {
            "項目": "Everywhere Cloud",
            "プロジェクトの説明": "公式ゲートウェイ。データ解説では中継のみで、学習やプロンプトの恒久保存はしない",
            "制約": "有料プランは料金ページ参照"
          },
          {
            "項目": "クラウドのプロバイダー",
            "プロジェクトの説明": "OpenAI、Anthropic、Gemini、Mistral、DeepSeek、Moonshot、MiniMax、Z.ai、OpenRouter、SiliconFlow",
            "制約": "自分のAPIキー"
          },
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "Ollama、またはOpenAI互換エンドポイント",
            "制約": "Ollamaの起動が必要"
          },
          {
            "項目": "承認",
            "プロジェクトの説明": "初期設定ではファイル書き込みやコマンド実行の前に確認。フルアクセスは任意",
            "制約": "ユーザー設定"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        content: "**ドキュメントにある見落としやすい点です。**",
        items: [
          "macOSのアクセシビリティと画面収録の権限を許可しない。",
          "ツール非対応のモデルを選び、ファイルやターミナル操作を期待する。",
          "X11や、WaylandのPlasma、GNOME、Niriで完全対応を期待する。ダウンロードページは限定的としています。",
          "診断データのスイッチで全送信が止まると思う。重要なクラッシュ報告は送られます。",
          "必要もなくフルアクセスを有効にする。初期設定ではファイル書き込みやコマンド実行の前に確認します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**プロジェクトはクライアントが保存・送信する内容を文書化し、画面の内容は操作したときだけ読むとしています。** 2027年1月1日に確認したプライバシーポリシーとデータ説明に基づきます。"
        ],
        items: [
          "データ解説によると、チャット、プロンプト、設定、ログはローカルに保存され、APIキーとOAuthトークンはOSの資格情報ストアを使います。",
          "自分のプロバイダーやOllamaへのリクエストは、プロジェクトの説明ではそのエンドポイントに直接送られ、Everywhere Cloudを経由しません。",
          "クラッシュ報告にはSentryを使います。診断データをオフにしても、重要なクラッシュ報告と警告以上のエラーログは送信されます。`DO_NOT_TRACK=1`または`EVERYWHERE_DISABLE_TELEMETRY=1`ですべてのテレメトリーを止められます。",
          "匿名の日次アクティビティ通知は設定でオフにできます。",
          "プライバシーポリシーはSylinko Inc.をデータ管理者、デラウェア州法を準拠法としています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Everywhereと他のツールの比較",
        content: [
          "次のデスクトップAIアシスタントもディレクトリに掲載しています。"
        ],
        columns: [
          "ツール",
          "こんなときに",
          "価格"
        ],
        rows: [
          {
            "ツール": "Everywhere",
            "こんなときに": "アクティブなウィンドウを読み、ファイルやアプリを操作するアシスタントがほしいとき",
            "価格": "無料、AGPL-3.0"
          },
          {
            "ツール": "[Witsy](/ja/power-local-llm/witsy-review)",
            "こんなときに": "MCPと多くのプロバイダーに対応したデスクトップアシスタントがほしいとき",
            "価格": "無料、AGPL-3.0"
          },
          {
            "ツール": "[Sidekick](/ja/power-local-llm/sidekick-review)",
            "こんなときに": "macOS向けのローカルファーストなアシスタントがほしいとき",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[DeepChat](/ja/power-local-llm/deepchat-review)",
            "こんなときに": "MCP対応のデスクトップチャットクライアントがほしいとき",
            "価格": "無料、Apache-2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Everywhereは無料ですか？",
            a: "ローカル利用は無料です。料金ページには、ローカル機能すべてと自分のAPIキーが使える無料のCommunityプランがあります。Everywhere CloudはStarter、Plus、Proが月10、20、60ドルと表示され、月あたり8、16、48ドルという低い額も併記されています。自分のキーを使う場合、モデル事業者の料金は別です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          },
          {
            q: "ローカルモデルは使えますか？",
            a: "はい。READMEはローカルのOllamaとOpenAI互換エンドポイントをモデルの接続先として挙げています。自分のエンドポイントへのリクエストはEverywhere Cloudを経由しないとプロジェクトは説明しています。"
          },
          {
            q: "バックグラウンドで画面を記録しますか？",
            a: "プロジェクトのデータ説明によると、録画しません。画面の内容は操作したときだけ参照され、バックグラウンドで記録されることはありません。"
          },
          {
            q: "どの環境で動きますか？",
            a: "Windows 10以降、macOS Sonoma 14以降、Linuxです。ダウンロードページによると、Linuxの対応はコミュニティ保守でHyprland中心です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "今のウィンドウを見て、ファイルやアプリを操作できるデスクトップエージェントが欲しい人に向きます。無料のCommunityプランがあり、クラウドとローカルのモデルを選べます。",
          "画面の内容を読むため、呼び出す前に開いているものを確認してください。Linux対応はコミュニティ保守で、Hyprland以外では限定的です。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/Sylinko/Everywhere)：README、ライセンス、リリース（2027年1月1日確認）。",
          "[公式サイト](https://everywhere.sylinko.com/download)、[クイックスタート](https://everywhere.sylinko.com/docs/quick-start)、[料金](https://everywhere.sylinko.com/pricing)。",
          "[プライバシーポリシー](https://everywhere.sylinko.com/policies/privacy)：管理者と準拠法。",
          "[データとテレメトリーの資料](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)：ローカル保存、画面の文脈、テレメトリー。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルAIのチャット・アシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャットアプリとアシスタントを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/everywhere-review-hero-zh.webp",
    title: "Everywhere评测解读：读懂当前窗口的 AI 助手",
    seoTitle: "Everywhere评测解读：读懂当前窗口的 AI 助手",
    intro: "Everywhere 是 Sylinko Inc. 开发的桌面 AI 智能体，常驻系统托盘，按快捷键打开。它读取当前窗口、选中的文字或文件，可使用云端服务商或本地 Ollama 模型。",
    metaDescription: "Everywhere 用快捷键唤出，直接读取当前窗口，省去复制粘贴。使用自己的 API 密钥或本地 Ollama，可用免费的 Community 方案。",
    twitterDescription: "Everywhere 解读：唤出即读取当前窗口的桌面 AI 智能体，支持自带 API 密钥或本地 Ollama。",
    audience: "想要一个能看到当前工作窗口的 AI 助手、希望自己选择模型服务商、并想知道屏幕内容何时被读取的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "everywhere review",
    targetKeywords: [
      "everywhere ai 评测",
      "桌面 ai 智能体",
      "能看屏幕的 ai 助手",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Everywhere 的强项：在任何应用里按下快捷键，智能体就通过界面结构和针对性截图读取你所在的窗口，无需复制粘贴上下文。** 它采用 AGPL-3.0 许可证，使用自己的 API 密钥或本地 Ollama 时 Community 方案免费；项目称屏幕内容仅在你触发时读取。",
    quickAnswerTop: {
      zh: {
        question: "Everywhere 会一直读取我的屏幕吗？",
        answer: "不会。据项目的数据说明，屏幕内容、界面树、截图和文字选区只有在你通过快捷键、划词工具栏或工具授权触发时才会访问。这样唤出后，它读取你当前的窗口，省去复制粘贴。",
        bullets: [
          "Community 方案免费，含全部本地功能，使用自己的密钥。",
          "支持 Windows 10 及以上、macOS Sonoma 14 及以上；Linux 由社区维护。",
          "最新稳定版：2026年11月25日发布的 0.9.0。"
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
        label: "获取 Everywhere",
        anchor: "get-it"
      },
      {
        label: "Everywhere 上手步骤",
        anchor: "getting-started"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能概览",
        anchor: "what-is-everywhere"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "AI 与限制",
        anchor: "ai-and-limits"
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
            text: "Everywhere 是 AGPL-3.0 的桌面 AI 智能体，按需读取当前窗口，可搭配云端服务商或本地 Ollama 模型。"
          },
          {
            type: "plain-terms",
            text: "在任意应用中按下快捷键，智能体就能看到你所在的窗口。它可以搜索网页、编辑本地文件、运行 shell 命令并生成 Office 文件，默认在写入文件或运行命令前请求你的确认。"
          }
        ],
        items: [
          "许可：应用为 AGPL-3.0，另有商业许可；Mod SDK 为 Apache-2.0。",
          "平台：Windows 10 或更高版本、macOS Sonoma 14 或更高版本、Linux（推荐 Hyprland）。",
          "模型：Everywhere Cloud、OpenAI、Anthropic、Gemini、Mistral、DeepSeek 等，任何 OpenAI 兼容端点，或本地 Ollama。",
          "隐私：据项目称，聊天记录保存在本地；消息内容会发送给你选择的服务商，发往你自己服务商或 Ollama 的请求不经过 Everywhere Cloud。",
          "最新稳定版为 2026年11月25日发布的 0.9.0；此后还有 canary 版本，最近一次提交在 2026年12月31日。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Everywhere 做过上手体验。本文基于代码仓库、官网、文档和数据说明，查阅于 2027年1月1日。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Everywhere",
        content: [
          "**可从官网或 GitHub Releases 下载 Everywhere。** 发布版本包含 Windows 安装程序和便携 zip、适用于 Apple Silicon 与 Intel 的 macOS 安装包，以及 Linux 的 .deb、.rpm 和 .tar.zst 包。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            "项目": "下载",
            "链接": "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            "项目": "发布版本",
            "链接": "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            "项目": "数据与遥测说明",
            "链接": "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        note: "Linux 支持由社区维护；下载页推荐 Hyprland，并称在 X11 以及 Wayland 下的 Plasma、GNOME 或 Niri 上支持有限；其他 Wayland 桌面不受支持。"
      },
      setup: {
        id: "getting-started",
        title: "Everywhere 上手步骤",
        content: "**安装、接入模型、设置快捷键。**",
        numberedItems: [
          "从[下载页](https://everywhere.sylinko.com/download)或 [GitHub Releases](https://github.com/Sylinko/Everywhere/releases) 获取安装包。",
          "首次设置时选择 Everywhere Cloud、自己的 API 端点或本地 Ollama。",
          "在 macOS 上授予辅助功能和屏幕录制权限。",
          "设置全局快捷键，在任意应用中唤出并附加屏幕内容或文件。",
          "选择支持工具调用的模型，启用需要的工具或 Mod。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        content: "**Everywhere 支持 Windows、macOS 和 Linux。**",
        columns: [
          "系统",
          "最低要求"
        ],
        rows: [
          {
            "系统": "Windows",
            "最低要求": "Windows 10（19041）"
          },
          {
            "系统": "macOS",
            "最低要求": "Sonoma 14，Apple 芯片或 Intel"
          },
          {
            "系统": "Linux",
            "最低要求": "推荐 Hyprland"
          }
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Everywhere"
        ],
        rows: [
          {
            "项目": "版本",
            Everywhere: "0.9.0"
          },
          {
            "项目": "发布日期",
            Everywhere: "2026 年 11 月 25 日"
          },
          {
            "项目": "main 最近提交",
            Everywhere: "2026年12月31日"
          },
          {
            "项目": "许可",
            Everywhere: "AGPL-3.0（SDK：Apache-2.0）"
          },
          {
            "项目": "平台",
            Everywhere: "Windows、macOS、Linux"
          },
          {
            "项目": "价格",
            Everywhere: "Community 免费；云端每月 $10 起"
          },
          {
            "项目": "技术栈",
            Everywhere: ".NET"
          }
        ]
      },
      whatIs: {
        id: "what-is-everywhere",
        title: "Everywhere 能做什么",
        content: [
          "**Everywhere 常驻系统托盘，在你正在使用的应用上方打开。** 它通过界面结构和定向截图读取当前窗口，并支持所选文字和附加文件，因此无需手动复制粘贴上下文。",
          "除聊天外，README 还列出网页搜索、本地文件的搜索与编辑、shell 命令、通过 OfficeCLI 生成 Word、Excel 和 PowerPoint 文件、待办列表、子智能体、后台任务、MCP 服务器以及 SKILL.md 技能。在 macOS 上可读写提醒事项和日历。",
          "第三方 Mod 可添加搜索引擎、聊天工具或主题；项目介绍了 Mod 目录和带签名的注册表。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**README 和文档给出的例子。**",
        items: [
          "附带网页时，让它用 OfficeCLI 生成幻灯片和 Word 备忘录。",
          "选中术语，点击 Explain / Define，再继续追问。",
          "把报错的终端窗口交给它，先核对建议命令再允许执行。",
          "在邮件草稿上唤出，请它改得更专业。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI 与限制",
        content: [
          "**Everywhere 支持多种模型来源，由谁处理你的数据取决于你的选择。** README 列出了以下服务商。"
        ],
        columns: [
          "项目",
          "项目方说明",
          "限制"
        ],
        rows: [
          {
            "项目": "Everywhere Cloud",
            "项目方说明": "官方网关；据数据说明仅作中转，不用于训练，也不长期保存提示词",
            "限制": "付费方案见价格页"
          },
          {
            "项目": "云端服务商",
            "项目方说明": "OpenAI、Anthropic、Gemini、Mistral、DeepSeek、Moonshot、MiniMax、Z.ai、OpenRouter、SiliconFlow",
            "限制": "自备 API 密钥"
          },
          {
            "项目": "本地模型",
            "项目方说明": "Ollama 或任何 OpenAI 兼容端点",
            "限制": "需运行 Ollama"
          },
          {
            "项目": "授权",
            "项目方说明": "默认在写入文件或运行命令前询问；可选完全访问",
            "限制": "用户设置"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: "**文档中容易忽略的几点。**",
        items: [
          "在 macOS 上漏掉辅助功能和屏幕录制权限。",
          "选了不支持工具调用的模型，却期待文件或终端操作。",
          "期待在 X11 或 Wayland 下的 Plasma、GNOME、Niri 获得完整支持：下载页称支持有限。",
          "以为关闭诊断数据就完全不发送：必要的崩溃报告仍会发送。",
          "没有需要就开启完全访问：默认情况下写文件或执行命令前会询问。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**项目记录了客户端存储和发送的内容，并称屏幕内容仅在你触发时读取。** 依据 2027年1月1日查阅的隐私政策和数据说明。"
        ],
        items: [
          "据数据说明，聊天、提示词、设置和日志存储在本地；API 密钥和 OAuth 令牌使用操作系统的凭据存储。",
          "据项目称，发往你自己服务商或 Ollama 的请求直接到达该端点，不经过 Everywhere Cloud。",
          "崩溃上报使用 Sentry。即使关闭诊断数据，必要的崩溃报告和警告级别以上的错误日志仍会发送；设置 `DO_NOT_TRACK=1` 或 `EVERYWHERE_DISABLE_TELEMETRY=1` 可关闭全部遥测。",
          "匿名的每日活跃上报可在设置中关闭。",
          "隐私政策将 Sylinko Inc. 列为数据控制者，并以特拉华州法律为适用法律。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Everywhere 与其他工具对比",
        content: [
          "下列桌面 AI 助手也收录在目录中。"
        ],
        columns: [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        rows: [
          {
            "工具": "Everywhere",
            "适合选它的情况": "想要读取当前窗口并能操作文件和应用的助手",
            "价格": "免费；AGPL-3.0"
          },
          {
            "工具": "[Witsy](/zh/power-local-llm/witsy-review)",
            "适合选它的情况": "想要支持 MCP 和众多服务商的桌面助手",
            "价格": "免费；AGPL-3.0"
          },
          {
            "工具": "[Sidekick](/zh/power-local-llm/sidekick-review)",
            "适合选它的情况": "想要适用于 macOS 的本地优先助手",
            "价格": "免费；MIT"
          },
          {
            "工具": "[DeepChat](/zh/power-local-llm/deepchat-review)",
            "适合选它的情况": "想要支持 MCP 的桌面聊天客户端",
            "价格": "免费；Apache-2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Everywhere 免费吗？",
            a: "本地使用免费：价格页列有免费的 Community 方案，含全部本地功能并使用你自己的 API 密钥。Everywhere Cloud 的 Starter、Plus、Pro 标价为每月 $10、$20、$60，同时还标出较低的每月 $8、$16、$48。使用自己的密钥时，模型服务商另行收费。"
          },
          {
            q: "Everywhere 能使用本地模型吗？",
            a: "可以。README 将本地 Ollama 和任何 OpenAI 兼容端点列为模型来源。据项目称，发往你自己端点的请求不经过 Everywhere Cloud。"
          },
          {
            q: "它会在后台录制我的屏幕吗？",
            a: "不会。据项目的数据说明，屏幕内容只在你触发时访问，不会在后台记录。"
          },
          {
            q: "Everywhere 支持哪些平台？",
            a: "Windows 10 或更高版本、macOS Sonoma 14 或更高版本以及 Linux。据下载页，Linux 支持由社区维护，主要围绕 Hyprland。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "如果你想要能看到当前窗口、并可操作文件和应用的桌面智能体，Everywhere 适合你：有免费 Community 方案，可选云端或本地模型。",
          "它会读取屏幕内容，唤出前请留意打开的窗口。Linux 支持由社区维护，Hyprland 之外支持有限。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/Sylinko/Everywhere)：README、许可证文件和版本发布，查阅于 2027年1月1日。",
          "[官网](https://everywhere.sylinko.com/download)、[快速开始](https://everywhere.sylinko.com/docs/quick-start)和[价格](https://everywhere.sylinko.com/pricing)。",
          "[隐私政策](https://everywhere.sylinko.com/policies/privacy)：数据控制者与适用法律。",
          "[数据与遥测说明](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)：本地存储、屏幕内容与遥测。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地 AI 聊天与助手工具对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 聊天应用与助手并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/everywhere-review-hero-pt.webp",
    title: "Análise do Everywhere: agente de IA que lê a janela",
    seoTitle: "Análise do Everywhere: agente de IA que lê a janela",
    intro: "O Everywhere é um agente de IA para desktop da Sylinko Inc. que fica na bandeja do sistema e abre por atalho. Ele lê a janela ativa, o texto selecionado ou arquivos e funciona com provedores na nuvem ou modelos locais do Ollama.",
    metaDescription: "O Everywhere abre por atalho e lê a janela ativa, sem copiar e colar. Plano Community grátis com sua própria chave de API ou com Ollama local.",
    twitterDescription: "Análise do Everywhere: um agente de IA de desktop que lê a janela ativa quando você chama, com sua chave de API ou Ollama local.",
    audience: "Pessoas que querem um assistente de IA que veja a janela em que trabalham, que preferem escolher o próprio provedor de modelos e que querem saber quando o conteúdo da tela é lido.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "everywhere review",
    targetKeywords: [
      "análise everywhere ia",
      "agente de ia de desktop",
      "assistente de ia que vê a tela",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O ponto forte do Everywhere: você aperta um atalho em qualquer app e o agente lê a janela em que você está, pela estrutura da interface e por capturas pontuais, sem copiar e colar o contexto.** Ele tem licença AGPL-3.0, o plano Community é grátis com sua chave de API ou Ollama local e, segundo o projeto, o conteúdo da tela só é lido quando você aciona.",
    quickAnswerTop: {
      pt: {
        question: "O Everywhere lê minha tela o tempo todo?",
        answer: "Não, segundo as notas de dados do projeto: o conteúdo da tela, as árvores de interface, as capturas e as seleções de texto só são acessados quando você os aciona por atalho, pela barra de seleção ou pela aprovação de uma ferramenta. Chamado assim, ele lê a janela em que você está, sem copiar e colar.",
        bullets: [
          "Plano Community: grátis, com todos os recursos locais e sua própria chave.",
          "Windows 10 ou mais novo, macOS Sonoma 14 ou mais novo e Linux mantido pela comunidade.",
          "Última versão estável: 0.9.0, de 25 de novembro de 2026."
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
        label: "Obter o Everywhere",
        anchor: "get-it"
      },
      {
        label: "Primeiros passos com o Everywhere",
        anchor: "getting-started"
      },
      {
        label: "Requisitos do sistema",
        anchor: "requirements"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-everywhere"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "IA e limites",
        anchor: "ai-and-limits"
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
            text: "O Everywhere é um agente de IA de desktop AGPL-3.0 que lê a janela ativa sob demanda e funciona com provedores na nuvem ou modelos locais do Ollama."
          },
          {
            type: "plain-terms",
            text: "Você aperta um atalho em qualquer app e o agente vê a janela em que está. Ele pode pesquisar na web, editar arquivos locais, executar comandos de shell e criar arquivos do Office, e por padrão pede aprovação antes de gravar arquivos ou executar comandos."
          }
        ],
        items: [
          "Licença: AGPL-3.0 para o app, com licença comercial disponível; o SDK de mods é Apache-2.0.",
          "Plataformas: Windows 10 ou posterior, macOS Sonoma 14 ou posterior, Linux (Hyprland recomendado).",
          "Modelos: Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek e outros, qualquer endpoint compatível com a OpenAI ou Ollama local.",
          "Privacidade: o histórico de chat fica armazenado localmente, segundo o projeto; o conteúdo das mensagens vai ao provedor que você escolher, e chamadas ao seu próprio provedor ou ao Ollama não passam pelo Everywhere Cloud.",
          "Última versão estável: 0.9.0, de 25 de novembro de 2026; depois vieram builds canary, e o último commit foi em 31 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Everywhere. Esta análise se baseia no repositório, no site, na documentação e nas notas de dados, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Baixar o Everywhere",
        content: [
          "**Baixe o Everywhere pelo site ou pelo GitHub Releases.** As versões incluem um instalador do Windows e um zip portátil, pacotes do macOS para Apple Silicon e Intel e pacotes de Linux .deb, .rpm e .tar.zst."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            Item: "Downloads",
            Link: "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            Item: "Versões",
            Link: "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            Item: "Código-fonte",
            Link: "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            Item: "Notas sobre dados e telemetria",
            Link: "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        note: "O suporte a Linux é mantido pela comunidade; a página de download recomenda o Hyprland e diz que o suporte é limitado no X11 e no Plasma, GNOME ou Niri com Wayland; outros desktops Wayland não são suportados."
      },
      setup: {
        id: "getting-started",
        title: "Primeiros passos com o Everywhere",
        content: "**Instale, conecte um modelo e defina um atalho.**",
        numberedItems: [
          "Baixe um instalador na [página de download](https://everywhere.sylinko.com/download) ou em [GitHub Releases](https://github.com/Sylinko/Everywhere/releases).",
          "Na configuração inicial, escolha Everywhere Cloud, seu próprio endpoint de API ou Ollama local.",
          "No macOS, conceda as permissões de Acessibilidade e Gravação de Tela.",
          "Defina o atalho global, chame o Everywhere dentro de um app e anexe o contexto da tela ou arquivos.",
          "Escolha um modelo com suporte a ferramentas e ative as ferramentas ou mods necessários."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos do sistema",
        content: "**O Everywhere roda no Windows, macOS e Linux.**",
        columns: [
          "Sistema",
          "Mínimo"
        ],
        rows: [
          {
            Sistema: "Windows",
            "Mínimo": "Windows 10 (build 19041)"
          },
          {
            Sistema: "macOS",
            "Mínimo": "Sonoma 14, Apple Silicon ou Intel"
          },
          {
            Sistema: "Linux",
            "Mínimo": "Hyprland recomendado"
          }
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Everywhere"
        ],
        rows: [
          {
            Atributo: "Versão",
            Everywhere: "0.9.0"
          },
          {
            Atributo: "Publicada em",
            Everywhere: "25 de novembro de 2026"
          },
          {
            Atributo: "Último commit na main",
            Everywhere: "31 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            Everywhere: "AGPL-3.0 (SDK: Apache-2.0)"
          },
          {
            Atributo: "Plataforma",
            Everywhere: "Windows, macOS, Linux"
          },
          {
            Atributo: "Preço",
            Everywhere: "Community grátis; nuvem de US$ 10/mês"
          },
          {
            Atributo: "Feito com",
            Everywhere: ".NET"
          }
        ]
      },
      whatIs: {
        id: "what-is-everywhere",
        title: "O que o Everywhere faz",
        content: [
          "**O Everywhere roda na bandeja do sistema e abre por cima do app que você está usando.** Ele lê a janela ativa pela estrutura da interface e por capturas direcionadas, além do texto selecionado e dos arquivos anexados, então você não precisa copiar e colar o contexto.",
          "Além do chat, o README lista pesquisa na web, busca e edição de arquivos locais, comandos de shell, criação de arquivos do Word, Excel e PowerPoint com o OfficeCLI, listas de tarefas, subagentes, tarefas em segundo plano, servidores MCP e skills SKILL.md. No macOS, pode ler e gravar em Lembretes e Calendário.",
          "Mods de terceiros adicionam mecanismos de busca, ferramentas de chat ou temas; o projeto descreve um catálogo de mods e um registro assinado."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**O README e a documentação trazem estes exemplos.**",
        items: [
          "Com uma página da web anexada: peça slides e um memorando no Word, criados pelo OfficeCLI.",
          "Destaque um termo, clique em Explain / Define e faça perguntas de acompanhamento.",
          "Entregue uma janela de terminal com erro e revise o comando proposto antes de permitir.",
          "Chame-o sobre um rascunho de e-mail e peça uma versão mais profissional."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA e limites",
        content: [
          "**O Everywhere trabalha com várias fontes de modelos, e da sua escolha depende quem trata seus dados.** O README cita os provedores abaixo."
        ],
        columns: [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        rows: [
          {
            Item: "Everywhere Cloud",
            "Segundo o projeto": "Gateway oficial; segundo as notas de dados, repasse sem treinamento e sem armazenamento permanente de prompts",
            Limite: "Planos pagos, ver preços"
          },
          {
            Item: "Provedores na nuvem",
            "Segundo o projeto": "OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Moonshot, MiniMax, Z.ai, OpenRouter, SiliconFlow",
            Limite: "Sua própria chave de API"
          },
          {
            Item: "Modelos locais",
            "Segundo o projeto": "Ollama ou qualquer endpoint compatível com a OpenAI",
            Limite: "Requer o Ollama em execução"
          },
          {
            Item: "Aprovações",
            "Segundo o projeto": "Pergunta antes de gravar arquivos ou executar comandos; acesso total é opcional",
            Limite: "Ajuste do usuário"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Pontos da documentação que passam despercebidos.**",
        items: [
          "Pular as permissões de Acessibilidade e Gravação de Tela no macOS.",
          "Escolher um modelo sem suporte a ferramentas e esperar ações em arquivos ou terminal.",
          "Esperar suporte completo no X11 ou em Plasma, GNOME ou Niri com Wayland: a página de download diz que é limitado.",
          "Achar que a chave de diagnóstico interrompe tudo: relatórios essenciais de falha continuam sendo enviados.",
          "Ligar o acesso total sem necessidade: por padrão ele pergunta antes de gravar arquivos ou rodar comandos."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**O projeto documenta o que o cliente armazena e envia, e afirma que o conteúdo da tela só é lido quando você aciona.** Com base na política de privacidade e nas notas de dados, lidas em 1º de janeiro de 2027."
        ],
        items: [
          "Chats, prompts, configurações e logs ficam locais; chaves de API e tokens OAuth usam o repositório de credenciais do sistema, segundo as notas de dados.",
          "Requisições ao seu próprio provedor ou ao Ollama vão direto a esse endpoint e não passam pelo Everywhere Cloud, segundo o projeto.",
          "Os relatórios de falhas usam o Sentry. Com os dados de diagnóstico desligados, relatórios essenciais de falha e registros de aviso ou superiores ainda são enviados; `DO_NOT_TRACK=1` ou `EVERYWHERE_DISABLE_TELEMETRY=1` desativa toda a telemetria.",
          "Um aviso anônimo diário de atividade pode ser desativado nas configurações.",
          "A política de privacidade nomeia a Sylinko Inc. como controladora dos dados e a lei de Delaware como lei aplicável."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Everywhere x alternativas",
        content: [
          "Estes assistentes de IA de desktop também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Everywhere",
            "Escolha quando": "Você quer um assistente que leia a janela ativa e atue em arquivos e apps",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            Ferramenta: "[Witsy](/pt/power-local-llm/witsy-review)",
            "Escolha quando": "Você quer um assistente de desktop com MCP e muitos provedores",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            Ferramenta: "[Sidekick](/pt/power-local-llm/sidekick-review)",
            "Escolha quando": "Você quer um assistente local-first para macOS",
            "Preço": "Grátis; MIT"
          },
          {
            Ferramenta: "[DeepChat](/pt/power-local-llm/deepchat-review)",
            "Escolha quando": "Você quer um cliente de chat de desktop com suporte a MCP",
            "Preço": "Grátis; Apache-2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Everywhere é grátis?",
            a: "Para uso local, sim: a página de preços traz um plano Community grátis com todos os recursos locais e sua própria chave de API. Os planos do Everywhere Cloud aparecem por US$ 10, US$ 20 e US$ 60 por mês (Starter, Plus, Pro), junto de valores mensais menores de US$ 8, 16 e 48. Com sua chave, o provedor do modelo cobra à parte. Os preços no Brasil podem variar bastante devido a impostos de importação."
          },
          {
            q: "O Everywhere pode usar modelos locais?",
            a: "Sim. O README cita o Ollama local e qualquer endpoint compatível com a OpenAI como fontes de modelos. Requisições ao seu próprio endpoint não passam pelo Everywhere Cloud, segundo o projeto."
          },
          {
            q: "Ele grava minha tela em segundo plano?",
            a: "Segundo as notas de dados do projeto, não: o conteúdo da tela só é acessado quando você aciona e não é gravado em segundo plano."
          },
          {
            q: "Em quais plataformas o Everywhere roda?",
            a: "Windows 10 ou posterior, macOS Sonoma 14 ou posterior e Linux. Segundo a página de download, o suporte a Linux é mantido pela comunidade e centrado no Hyprland."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Everywhere serve para quem quer um agente de desktop que enxergue a janela atual e aja sobre arquivos e apps, com plano Community grátis e modelos na nuvem ou locais.",
          "Confira o que está aberto antes de chamá-lo, pois ele lê o conteúdo da tela. O suporte a Linux é da comunidade e limitado fora do Hyprland."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/Sylinko/Everywhere): README, arquivos de licença e versões, lido em 1º de janeiro de 2027.",
          "[Site](https://everywhere.sylinko.com/download), [início rápido](https://everywhere.sylinko.com/docs/quick-start) e [preços](https://everywhere.sylinko.com/pricing).",
          "[Política de privacidade](https://everywhere.sylinko.com/policies/privacy): controlador dos dados e lei aplicável.",
          "[Referência de dados e telemetria](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md): armazenamento local, contexto de tela e telemetria."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Apps de chat e assistentes de IA local, comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat e assistentes lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/everywhere-review-hero-ar.webp",
    title: "مراجعة Everywhere: وكيل ذكي يقرأ نافذتك",
    seoTitle: "مراجعة Everywhere: وكيل ذكي يقرأ نافذتك",
    intro: "Everywhere وكيل ذكاء اصطناعي لسطح المكتب من Sylinko Inc. يبقى في علبة النظام ويُفتح باختصار. يقرأ النافذة النشطة أو النص المحدد أو الملفات، ويعمل مع مزودين سحابيين أو نماذج Ollama المحلية.",
    metaDescription: "يُفتح Everywhere باختصار ويقرأ النافذة النشطة دون نسخ ولصق. خطة Community مجانية بمفتاح API الخاص بك أو مع Ollama المحلي.",
    twitterDescription: "مراجعة Everywhere: وكيل ذكاء اصطناعي لسطح المكتب يقرأ نافذتك النشطة عند استدعائه، بمفتاحك أو مع Ollama المحلي.",
    audience: "من يريدون مساعد ذكاء اصطناعي يرى النافذة التي يعملون فيها، ويفضلون اختيار مزود النماذج بأنفسهم، ويريدون معرفة متى يُقرأ محتوى الشاشة.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "everywhere review",
    targetKeywords: [
      "مراجعة everywhere",
      "وكيل ذكاء اصطناعي لسطح المكتب",
      "مساعد ذكاء اصطناعي يرى الشاشة",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**قوة Everywhere: تضغط اختصارًا في أي تطبيق فيقرأ الوكيل النافذة التي أنت فيها عبر بنية واجهتها ولقطات محددة، دون نسخ السياق ولصقه.** ترخيصه AGPL-3.0، وخطة Community مجانية بمفتاح API الخاص بك أو مع Ollama المحلي، ويقول المشروع إن محتوى الشاشة لا يُقرأ إلا عندما تطلقه أنت.",
    quickAnswerTop: {
      ar: {
        question: "هل يقرأ Everywhere شاشتي طوال الوقت؟",
        answer: "لا، بحسب ملاحظات البيانات الخاصة بالمشروع: لا يُطَّلع على محتوى الشاشة وأشجار الواجهة واللقطات والنصوص المحددة إلا عندما تطلقها باختصار أو شريط التحديد أو الموافقة على أداة. وعند استدعائه هكذا يقرأ نافذتك الحالية دون نسخ ولصق.",
        bullets: [
          "خطة Community مجانية وتشمل كل المزايا المحلية بمفتاحك الخاص.",
          "Windows 10 أو أحدث، وmacOS Sonoma 14 أو أحدث، وLinux بصيانة المجتمع.",
          "أحدث إصدار مستقر: 0.9.0 بتاريخ 25 نوفمبر 2026."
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
        label: "الحصول على Everywhere",
        anchor: "get-it"
      },
      {
        label: "البدء مع Everywhere",
        anchor: "getting-started"
      },
      {
        label: "متطلبات النظام",
        anchor: "requirements"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-everywhere"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage"
      },
      {
        label: "الذكاء الاصطناعي والحدود",
        anchor: "ai-and-limits"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والحدود",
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
            text: "Everywhere وكيل ذكاء اصطناعي لسطح المكتب بترخيص AGPL-3.0 يقرأ النافذة النشطة عند الطلب ويعمل مع مزودين سحابيين أو نماذج Ollama المحلية."
          },
          {
            type: "plain-terms",
            text: "تضغط اختصارًا في أي تطبيق فيرى الوكيل النافذة التي أنت فيها. يمكنه البحث في الويب وتعديل الملفات المحلية وتشغيل أوامر shell وإنشاء ملفات Office، ويطلب موافقتك افتراضيًا قبل كتابة الملفات أو تنفيذ الأوامر."
          }
        ],
        items: [
          "الترخيص: AGPL-3.0 للتطبيق مع ترخيص تجاري متاح؛ حزمة SDK للإضافات بترخيص Apache-2.0.",
          "المنصات: Windows 10 أو أحدث وmacOS Sonoma 14 أو أحدث وLinux (يُوصى بـ Hyprland).",
          "النماذج: Everywhere Cloud وOpenAI وAnthropic وGemini وMistral وDeepSeek وغيرها، أو أي نقطة نهاية متوافقة مع OpenAI، أو Ollama محلي.",
          "الخصوصية: يُخزَّن سجل المحادثات محليًا وفق المشروع؛ ويذهب محتوى الرسائل إلى المزود الذي تختاره، والطلبات إلى مزودك الخاص أو Ollama لا تمر عبر Everywhere Cloud.",
          "أحدث إصدار مستقر هو 0.9.0 بتاريخ 25 نوفمبر 2026؛ تلته إصدارات canary، وكان آخر تعديل في 31 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum برنامج Everywhere عمليًا. تستند المراجعة إلى المستودع والموقع والوثائق وملاحظات البيانات، وقد قُرئت في 1 يناير 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Everywhere",
        content: [
          "**نزّل Everywhere من الموقع أو من GitHub Releases.** تتضمن الإصدارات مثبّت Windows وملف zip محمولًا، وحزم macOS لمعالجات Apple Silicon وIntel، وحزم Linux بصيغ .deb و.rpm و.tar.zst."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            "البند": "التنزيلات",
            "الرابط": "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            "البند": "ملاحظات البيانات والقياس عن بُعد",
            "الرابط": "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        note: "دعم Linux بصيانة المجتمع؛ وتوصي صفحة التنزيل بـ Hyprland وتذكر أن الدعم محدود على X11 وعلى Plasma وGNOME وNiri تحت Wayland، وأن بيئات Wayland الأخرى غير مدعومة."
      },
      setup: {
        id: "getting-started",
        title: "البدء مع Everywhere",
        content: "**ثبّته واربط نموذجًا وحدد اختصارًا.**",
        numberedItems: [
          "نزّل المثبّت من [صفحة التنزيل](https://everywhere.sylinko.com/download) أو [GitHub Releases](https://github.com/Sylinko/Everywhere/releases).",
          "في الإعداد الأول اختر Everywhere Cloud أو نقطة API خاصة بك أو Ollama المحلي.",
          "على macOS امنح إذني إمكانية الوصول وتسجيل الشاشة.",
          "حدد الاختصار العام، واستدعِ Everywhere داخل أي تطبيق وأرفق سياق الشاشة أو ملفات.",
          "اختر نموذجًا يدعم الأدوات وفعّل الأدوات أو الإضافات التي تحتاجها."
        ]
      },
      requirements: {
        id: "requirements",
        title: "متطلبات النظام",
        content: "**يعمل Everywhere على Windows وmacOS وLinux.**",
        columns: [
          "النظام",
          "الحد الأدنى"
        ],
        rows: [
          {
            "النظام": "Windows",
            "الحد الأدنى": "Windows 10 (بنية 19041)"
          },
          {
            "النظام": "macOS",
            "الحد الأدنى": "Sonoma 14 على Apple Silicon أو Intel"
          },
          {
            "النظام": "Linux",
            "الحد الأدنى": "يُنصح بـ Hyprland"
          }
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Everywhere"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Everywhere: "0.9.0"
          },
          {
            "البند": "تاريخ النشر",
            Everywhere: "25 نوفمبر 2026"
          },
          {
            "البند": "آخر commit على main",
            Everywhere: "31 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            Everywhere: "AGPL-3.0 (SDK: Apache-2.0)"
          },
          {
            "البند": "المنصات",
            Everywhere: "Windows وmacOS وLinux"
          },
          {
            "البند": "السعر",
            Everywhere: "Community مجانية؛ السحابة من $10 شهريًا"
          },
          {
            "البند": "مبني بـ",
            Everywhere: ".NET"
          }
        ]
      },
      whatIs: {
        id: "what-is-everywhere",
        title: "ما الذي يفعله Everywhere",
        content: [
          "**يعمل Everywhere في صينية النظام ويُفتح فوق التطبيق الذي تستخدمه.** يقرأ النافذة النشطة عبر بنية الواجهة ولقطات شاشة موجهة، إضافة إلى النص المحدد والملفات المرفقة، فلا تحتاج إلى نسخ السياق ولصقه.",
          "إلى جانب الدردشة، يذكر README البحث في الويب والبحث في الملفات المحلية وتعديلها وأوامر shell وإنشاء ملفات Word وExcel وPowerPoint عبر OfficeCLI وقوائم المهام والوكلاء الفرعيين والمهام الخلفية وخوادم MCP ومهارات SKILL.md. وعلى macOS يمكنه قراءة التذكيرات والتقويم وكتابتها.",
          "تضيف الإضافات من أطراف ثالثة محركات بحث أو أدوات دردشة أو سمات؛ ويصف المشروع كتالوجًا للإضافات وسجلًا موقّعًا."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة الاستخدام",
        content: "**أمثلة من README والوثائق.**",
        items: [
          "مع إرفاق صفحة ويب: اطلب شرائح ومذكرة Word تُنشأ عبر OfficeCLI.",
          "ظلل مصطلحًا واضغط Explain / Define ثم اطرح أسئلة متابعة.",
          "سلّمه نافذة طرفية فيها خطأ وراجع الأمر المقترح قبل السماح به.",
          "استدعه فوق مسودة بريد واطلب صيغة أكثر مهنية."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "الذكاء الاصطناعي والحدود",
        content: [
          "**يعمل Everywhere مع عدة مصادر للنماذج، واختيارك يحدد من يعالج بياناتك.** يذكر ملف README المزودين التاليين."
        ],
        columns: [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        rows: [
          {
            "البند": "Everywhere Cloud",
            "ما يذكره المشروع": "بوابة رسمية؛ وفق ملاحظات البيانات تمرير فقط دون تدريب ودون تخزين دائم للمطالبات",
            "الحد": "خطط مدفوعة، انظر الأسعار"
          },
          {
            "البند": "المزودون السحابيون",
            "ما يذكره المشروع": "OpenAI وAnthropic وGemini وMistral وDeepSeek وMoonshot وMiniMax وZ.ai وOpenRouter وSiliconFlow",
            "الحد": "مفتاح API الخاص بك"
          },
          {
            "البند": "النماذج المحلية",
            "ما يذكره المشروع": "Ollama أو أي نقطة نهاية متوافقة مع OpenAI",
            "الحد": "يتطلب تشغيل Ollama"
          },
          {
            "البند": "الموافقات",
            "ما يذكره المشروع": "يسأل قبل كتابة الملفات أو تنفيذ الأوامر افتراضيًا؛ والوصول الكامل اختياري",
            "الحد": "إعداد المستخدم"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**نقاط من الوثائق يسهل إغفالها.**",
        items: [
          "إغفال إذني إمكانية الوصول وتسجيل الشاشة على macOS.",
          "اختيار نموذج لا يدعم الأدوات ثم انتظار إجراءات على الملفات أو الطرفية.",
          "انتظار دعم كامل على X11 أو Plasma أو GNOME أو Niri تحت Wayland: صفحة التنزيل تصفه بالمحدود.",
          "الظن أن مفتاح التشخيص يوقف كل شيء: تقارير الأعطال الأساسية تُرسل رغم ذلك.",
          "تفعيل الوصول الكامل دون حاجة: افتراضيًا يسأل قبل كتابة الملفات أو تنفيذ الأوامر."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والحدود",
        content: [
          "**يوثق المشروع ما يخزنه العميل ويرسله، ويقول إن محتوى الشاشة لا يُقرأ إلا عندما تطلقه أنت.** استنادًا إلى سياسة الخصوصية وملاحظات البيانات المقروءة في 1 يناير 2027."
        ],
        items: [
          "تُخزَّن المحادثات والمطالبات والإعدادات والسجلات محليًا؛ وتستخدم مفاتيح API ورموز OAuth مخزن بيانات الاعتماد في نظام التشغيل، وفق ملاحظات البيانات.",
          "تذهب الطلبات إلى مزودك الخاص أو Ollama مباشرة إلى تلك النقطة ولا تمر عبر Everywhere Cloud، وفق المشروع.",
          "تُرسل تقارير الأعطال عبر Sentry. وحتى مع إيقاف بيانات التشخيص تُرسل تقارير الأعطال الأساسية وسجلات التحذير وما فوقها؛ ويعطّل `DO_NOT_TRACK=1` أو `EVERYWHERE_DISABLE_TELEMETRY=1` كل القياس عن بُعد.",
          "يمكن إيقاف إشعار النشاط اليومي المجهول من الإعدادات.",
          "تسمّي سياسة الخصوصية شركة Sylinko Inc. المتحكم في البيانات وقانون ولاية ديلاوير القانون الحاكم."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Everywhere مقابل البدائل",
        content: [
          "مساعدو الذكاء الاصطناعي التاليون لسطح المكتب موجودون أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Everywhere",
            "اختَرها عندما": "تريد مساعدًا يقرأ النافذة النشطة ويتعامل مع الملفات والتطبيقات",
            "السعر": "مجاني؛ AGPL-3.0"
          },
          {
            "الأداة": "[Witsy](/ar/power-local-llm/witsy-review)",
            "اختَرها عندما": "تريد مساعد سطح مكتب يدعم MCP ومزودين كثيرين",
            "السعر": "مجاني؛ AGPL-3.0"
          },
          {
            "الأداة": "[Sidekick](/ar/power-local-llm/sidekick-review)",
            "اختَرها عندما": "تريد مساعدًا محليًا أولًا لنظام macOS",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[DeepChat](/ar/power-local-llm/deepchat-review)",
            "اختَرها عندما": "تريد عميل دردشة لسطح المكتب يدعم MCP",
            "السعر": "مجاني؛ Apache-2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Everywhere مجاني؟",
            a: "نعم للاستخدام المحلي: تعرض صفحة الأسعار خطة Community مجانية تشمل كل المزايا المحلية بمفتاح API الخاص بك. وتظهر خطط Everywhere Cloud بأسعار $10 و$20 و$60 شهريًا (Starter وPlus وPro)، مع أرقام شهرية أقل هي $8 و$16 و$48. وعند استخدام مفتاحك يحاسبك مزود النموذج بشكل منفصل."
          },
          {
            q: "هل يستطيع Everywhere استخدام نماذج محلية؟",
            a: "نعم. يذكر README نموذج Ollama المحلي وأي نقطة نهاية متوافقة مع OpenAI كمصادر للنماذج. والطلبات إلى نقطتك الخاصة لا تمر عبر Everywhere Cloud، وفق المشروع."
          },
          {
            q: "هل يسجّل شاشتي في الخلفية؟",
            a: "لا، بحسب ملاحظات البيانات الخاصة بالمشروع: لا يُطَّلع على محتوى الشاشة إلا عندما تطلقه، ولا يُسجَّل في الخلفية."
          },
          {
            q: "على أي منصات يعمل Everywhere؟",
            a: "Windows 10 أو أحدث وmacOS Sonoma 14 أو أحدث وLinux. وفق صفحة التنزيل، دعم Linux بصيانة المجتمع ويتمحور حول Hyprland."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Everywhere من يريد وكيلًا لسطح المكتب يرى النافذة الحالية ويتعامل مع الملفات والتطبيقات، مع خطة Community مجانية ونماذج سحابية أو محلية.",
          "تحقق مما هو مفتوح قبل استدعائه لأنه يقرأ ما على الشاشة. دعم Linux يصونه المجتمع وهو محدود خارج Hyprland."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/Sylinko/Everywhere): ملف README وملفات الترخيص والإصدارات، قُرئت في 1 يناير 2027.",
          "[الموقع](https://everywhere.sylinko.com/download) و[البدء السريع](https://everywhere.sylinko.com/docs/quick-start) و[الأسعار](https://everywhere.sylinko.com/pricing).",
          "[سياسة الخصوصية](https://everywhere.sylinko.com/policies/privacy): المتحكم بالبيانات والقانون الواجب التطبيق.",
          "[مرجع البيانات والقياس عن بُعد](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md): التخزين المحلي وسياق الشاشة."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة تطبيقات الدردشة والمساعدين بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات الدردشة والمساعدون جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/everywhere-review-hero-ko.webp",
    title: "Everywhere 리뷰: 화면을 읽는 AI 에이전트",
    seoTitle: "Everywhere 리뷰: 화면을 읽는 AI 에이전트",
    intro: "Everywhere는 Sylinko Inc.의 데스크톱 AI 에이전트입니다. 시스템 트레이에 있다가 단축키로 열립니다. 활성 창, 선택한 텍스트나 파일을 읽고 클라우드 제공업체 또는 로컬 Ollama 모델로 작동합니다.",
    metaDescription: "Everywhere는 단축키로 열어 현재 창을 읽으므로 복사해 붙일 필요가 없습니다. 자신의 API 키나 로컬 Ollama를 쓰면 무료 Community 요금제를 이용합니다.",
    twitterDescription: "Everywhere 리뷰: 호출하면 활성 창을 읽는 데스크톱 AI 에이전트. 자신의 API 키나 로컬 Ollama를 지원합니다.",
    audience: "지금 작업 중인 창을 볼 수 있는 AI 어시스턴트를 원하고, 모델 제공업체를 직접 고르고 싶으며, 화면 내용이 언제 읽히는지 알고 싶은 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "everywhere review",
    targetKeywords: [
      "everywhere ai 리뷰",
      "데스크톱 ai 에이전트",
      "화면을 보는 ai 어시스턴트",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Everywhere의 강점은 어느 앱에서든 단축키를 누르면 에이전트가 UI 구조와 필요한 스크린샷으로 현재 창을 읽는다는 점입니다. 맥락을 복사해 붙일 필요가 없습니다.** 라이선스는 AGPL-3.0이며, 자신의 API 키나 로컬 Ollama를 쓰면 Community 요금제는 무료입니다. 프로젝트에 따르면 화면 내용은 사용자가 실행할 때만 읽습니다.",
    quickAnswerTop: {
      ko: {
        question: "Everywhere는 화면을 항상 읽나요?",
        answer: "아닙니다. 프로젝트의 데이터 안내에 따르면 화면 내용, UI 트리, 스크린샷, 선택한 텍스트는 단축키, 선택 도구 모음, 도구 승인으로 실행할 때만 접근합니다. 이렇게 호출하면 현재 창을 읽으므로 복사해 붙일 필요가 없습니다.",
        bullets: [
          "Community 요금제는 무료이며 모든 로컬 기능을 자신의 키로 사용합니다.",
          "Windows 10 이상, macOS Sonoma 14 이상, Linux는 커뮤니티가 유지합니다.",
          "최신 안정 버전은 2026년 11월 25일의 0.9.0입니다."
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
        label: "Everywhere 받기",
        anchor: "get-it"
      },
      {
        label: "Everywhere 시작하기",
        anchor: "getting-started"
      },
      {
        label: "시스템 요구 사항",
        anchor: "requirements"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "하는 일",
        anchor: "what-is-everywhere"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "AI와 한계",
        anchor: "ai-and-limits"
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
            text: "Everywhere는 필요할 때 활성 창을 읽는 AGPL-3.0 데스크톱 AI 에이전트로, 클라우드 제공업체나 로컬 Ollama 모델과 함께 동작합니다."
          },
          {
            type: "plain-terms",
            text: "어떤 앱에서든 단축키를 누르면 에이전트가 지금 있는 창을 봅니다. 웹 검색, 로컬 파일 편집, 셸 명령 실행, Office 파일 생성이 가능하며 기본 설정에서는 파일을 쓰거나 명령을 실행하기 전에 승인을 요청합니다."
          }
        ],
        items: [
          "라이선스: 앱은 AGPL-3.0이며 상용 라이선스도 제공합니다. 모드 SDK는 Apache-2.0입니다.",
          "플랫폼: Windows 10 이상, macOS Sonoma 14 이상, Linux(Hyprland 권장).",
          "모델: Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek 등, OpenAI 호환 엔드포인트, 로컬 Ollama.",
          "개인정보: 프로젝트에 따르면 채팅 기록은 로컬에 저장됩니다. 메시지 내용은 선택한 제공업체로 전송되며, 직접 설정한 제공업체나 Ollama로 가는 요청은 Everywhere Cloud를 거치지 않습니다.",
          "최신 안정 버전은 2026년 11월 25일의 0.9.0입니다. 이후 canary 빌드가 나왔고 마지막 커밋은 2026년 12월 31일이었습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Everywhere를 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 웹사이트, 문서, 데이터 안내를 바탕으로 하며 2027년 1월 1일에 확인했습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Everywhere 받기",
        content: [
          "**Everywhere는 웹사이트나 GitHub Releases에서 내려받을 수 있습니다.** 릴리스에는 Windows 설치 프로그램과 포터블 zip, Apple Silicon과 Intel용 macOS 패키지, Linux용 .deb, .rpm, .tar.zst 패키지가 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            "항목": "다운로드",
            "링크": "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            "항목": "릴리스",
            "링크": "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            "항목": "데이터·텔레메트리 안내",
            "링크": "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        note: "Linux 지원은 커뮤니티가 관리하며, 다운로드 페이지는 Hyprland를 권장하고 X11과 Wayland의 Plasma, GNOME, Niri에서는 지원이 제한적이라고 안내합니다. 그 밖의 Wayland 데스크톱은 지원하지 않습니다."
      },
      setup: {
        id: "getting-started",
        title: "Everywhere 시작하기",
        content: "**설치하고, 모델을 연결하고, 단축키를 정합니다.**",
        numberedItems: [
          "[다운로드 페이지](https://everywhere.sylinko.com/download) 또는 [GitHub Releases](https://github.com/Sylinko/Everywhere/releases)에서 설치 파일을 받습니다.",
          "첫 설정에서 Everywhere Cloud, 자신의 API 엔드포인트, 로컬 Ollama 중 하나를 고릅니다.",
          "macOS에서는 손쉬운 사용과 화면 기록 권한을 허용합니다.",
          "전역 단축키를 정하고, 앱에서 호출해 화면 맥락이나 파일을 첨부합니다.",
          "도구를 지원하는 모델을 고르고 필요한 도구나 Mod를 켭니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "시스템 요구 사항",
        content: "**Windows, macOS, Linux에서 작동합니다.**",
        columns: [
          "운영체제",
          "최소 사양"
        ],
        rows: [
          {
            "운영체제": "Windows",
            "최소 사양": "Windows 10(빌드 19041)"
          },
          {
            "운영체제": "macOS",
            "최소 사양": "Sonoma 14, Apple Silicon 또는 Intel"
          },
          {
            "운영체제": "Linux",
            "최소 사양": "Hyprland 권장"
          }
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Everywhere"
        ],
        rows: [
          {
            "항목": "버전",
            Everywhere: "0.9.0"
          },
          {
            "항목": "공개일",
            Everywhere: "2026년 11월 25일"
          },
          {
            "항목": "main 마지막 커밋",
            Everywhere: "2026년 12월 31일"
          },
          {
            "항목": "라이선스",
            Everywhere: "AGPL-3.0(SDK: Apache-2.0)"
          },
          {
            "항목": "플랫폼",
            Everywhere: "Windows, macOS, Linux"
          },
          {
            "항목": "가격",
            Everywhere: "Community 무료, 클라우드 월 $10부터"
          },
          {
            "항목": "개발 기술",
            Everywhere: ".NET"
          }
        ]
      },
      whatIs: {
        id: "what-is-everywhere",
        title: "Everywhere가 하는 일",
        content: [
          "**Everywhere는 시스템 트레이에서 실행되며 사용 중인 앱 위에 열립니다.** UI 구조와 대상을 좁힌 스크린샷으로 활성 창을 읽고, 선택한 텍스트와 첨부 파일도 다루므로 맥락을 복사해 붙여 넣을 필요가 없습니다.",
          "채팅 외에도 README에는 웹 검색, 로컬 파일 검색·편집, 셸 명령, OfficeCLI를 통한 Word·Excel·PowerPoint 생성, 할 일 목록, 서브에이전트, 백그라운드 작업, MCP 서버, SKILL.md 스킬이 나옵니다. macOS에서는 미리 알림과 캘린더를 읽고 쓸 수 있습니다.",
          "서드파티 모드로 검색 엔진, 채팅 도구, 테마를 추가할 수 있으며, 프로젝트는 모드 카탈로그와 서명된 레지스트리를 설명합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        content: "**README와 문서의 예입니다.**",
        items: [
          "웹페이지를 첨부해 슬라이드와 Word 메모를 요청하면 OfficeCLI로 만듭니다.",
          "용어를 선택해 Explain / Define을 누르고 이어서 질문합니다.",
          "오류가 난 터미널 창을 맡기고, 제안된 명령을 확인한 뒤 허용합니다.",
          "이메일 초안 위에서 호출해 더 격식 있는 문장을 요청합니다."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI와 한계",
        content: [
          "**Everywhere는 여러 모델 소스를 지원하며, 누가 데이터를 처리하는지는 선택에 달려 있습니다.** README가 드는 제공업체는 다음과 같습니다."
        ],
        columns: [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "Everywhere Cloud",
            "프로젝트 설명": "공식 게이트웨이. 데이터 안내에 따르면 중계만 하며 학습이나 프롬프트 영구 저장은 없음",
            "한계": "유료 요금제는 가격 페이지"
          },
          {
            "항목": "클라우드 제공업체",
            "프로젝트 설명": "OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Moonshot, MiniMax, Z.ai, OpenRouter, SiliconFlow",
            "한계": "본인 API 키"
          },
          {
            "항목": "로컬 모델",
            "프로젝트 설명": "Ollama 또는 OpenAI 호환 엔드포인트",
            "한계": "Ollama 실행 필요"
          },
          {
            "항목": "승인",
            "프로젝트 설명": "기본적으로 파일 쓰기·명령 실행 전에 확인. 전체 접근은 선택",
            "한계": "사용자 설정"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        content: "**문서에서 놓치기 쉬운 점입니다.**",
        items: [
          "macOS의 손쉬운 사용과 화면 기록 권한을 빠뜨리는 것.",
          "도구를 지원하지 않는 모델을 고르고 파일이나 터미널 작업을 기대하는 것.",
          "X11이나 Wayland의 Plasma, GNOME, Niri에서 완전한 지원을 기대하는 것. 다운로드 페이지는 제한적이라고 밝힙니다.",
          "진단 데이터 스위치가 모두 멈춘다고 여기는 것. 필수 충돌 보고는 계속 전송됩니다.",
          "필요 없이 전체 접근을 켜는 것. 기본값은 파일 쓰기나 명령 실행 전에 묻습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**프로젝트는 클라이언트가 저장하고 보내는 내용을 문서화하며, 화면 내용은 사용자가 실행할 때만 읽는다고 밝힙니다.** 2027년 1월 1일에 확인한 개인정보 처리방침과 데이터 안내를 바탕으로 합니다."
        ],
        items: [
          "데이터 안내에 따르면 채팅, 프롬프트, 설정, 로그는 로컬에 저장되며 API 키와 OAuth 토큰은 운영체제의 자격 증명 저장소를 사용합니다.",
          "프로젝트에 따르면 직접 설정한 제공업체나 Ollama로 가는 요청은 해당 엔드포인트로 바로 가며 Everywhere Cloud를 거치지 않습니다.",
          "충돌 보고는 Sentry를 사용합니다. 진단 데이터를 꺼도 필수 충돌 보고와 경고 수준 이상의 오류 로그는 전송됩니다. `DO_NOT_TRACK=1` 또는 `EVERYWHERE_DISABLE_TELEMETRY=1`을 설정하면 모든 원격 측정이 꺼집니다.",
          "익명 일일 활동 신호는 설정에서 끌 수 있습니다.",
          "개인정보 처리방침은 Sylinko Inc.를 데이터 관리자로, 델라웨어주 법을 준거법으로 명시합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Everywhere와 대안 비교",
        content: [
          "다음 데스크톱 AI 어시스턴트도 디렉터리에 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Everywhere",
            "이럴 때 선택": "활성 창을 읽고 파일과 앱을 다루는 어시스턴트를 원할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[Witsy](/ko/power-local-llm/witsy-review)",
            "이럴 때 선택": "MCP와 다양한 제공업체를 지원하는 데스크톱 어시스턴트를 원할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[Sidekick](/ko/power-local-llm/sidekick-review)",
            "이럴 때 선택": "macOS용 로컬 우선 어시스턴트를 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[DeepChat](/ko/power-local-llm/deepchat-review)",
            "이럴 때 선택": "MCP를 지원하는 데스크톱 채팅 클라이언트를 원할 때",
            "가격": "무료, Apache-2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Everywhere는 무료인가요?",
            a: "로컬 사용은 무료입니다. 가격 페이지에는 모든 로컬 기능과 자신의 API 키를 쓰는 무료 Community 요금제가 있습니다. Everywhere Cloud의 Starter, Plus, Pro는 월 $10, $20, $60로 표시되며 더 낮은 월 $8, $16, $48도 함께 표시됩니다. 자신의 키를 쓰면 모델 제공업체가 별도로 청구합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          },
          {
            q: "로컬 모델을 쓸 수 있나요?",
            a: "네. README는 로컬 Ollama와 OpenAI 호환 엔드포인트를 모델 소스로 언급합니다. 프로젝트에 따르면 직접 설정한 엔드포인트로 가는 요청은 Everywhere Cloud를 거치지 않습니다."
          },
          {
            q: "백그라운드에서 화면을 기록하나요?",
            a: "아닙니다. 프로젝트의 데이터 안내에 따르면 화면 내용은 사용자가 실행할 때만 접근하며 백그라운드에서 기록하지 않습니다."
          },
          {
            q: "어떤 플랫폼에서 실행되나요?",
            a: "Windows 10 이상, macOS Sonoma 14 이상, Linux입니다. 다운로드 페이지에 따르면 Linux 지원은 커뮤니티가 관리하며 Hyprland 중심입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "현재 창을 보고 파일과 앱을 다룰 수 있는 데스크톱 에이전트를 원한다면 Everywhere가 맞습니다. 무료 Community 요금제가 있고 클라우드나 로컬 모델을 고를 수 있습니다.",
          "화면 내용을 읽으므로 호출하기 전에 열린 창을 확인하십시오. Linux 지원은 커뮤니티가 유지하며 Hyprland 외에서는 제한적입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/Sylinko/Everywhere): README, 라이선스 파일, 릴리스(2027년 1월 1일 확인).",
          "[웹사이트](https://everywhere.sylinko.com/download), [빠른 시작](https://everywhere.sylinko.com/docs/quick-start), [가격](https://everywhere.sylinko.com/pricing).",
          "[개인정보 처리방침](https://everywhere.sylinko.com/policies/privacy): 개인정보 처리자와 준거법.",
          "[데이터 및 원격 측정 문서](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md): 로컬 저장, 화면 맥락, 원격 측정."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 AI 채팅·어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅 앱과 어시스턴트를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
