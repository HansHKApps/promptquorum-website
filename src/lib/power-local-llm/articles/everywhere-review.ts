// Everywhere Review: open-source desktop AI agent that reads the active window on demand, with cloud providers or local Ollama
// Slug: everywhere-review
// Facts read 2026-12-22 from the GitHub repository (README, LICENSE-COMMERCIAL.md, DATA_AND_PRIVACY.md, CHANGELOG, API, release 0.9.0), everywhere.sylinko.com (home, download, privacy policy, terms). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-12-21, release 0.9.0 on 2026-11-25). HQ flag US from the privacy policy governing law (Delaware).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/everywhere-review-hero-en.webp",
    "title": "Everywhere Review: Desktop AI Agent That Reads Your Active Window",
    "seoTitle": "Everywhere Review: Desktop AI Agent, AGPL-3.0, Free",
    "intro": "Everywhere is a desktop AI agent from Sylinko Inc. that sits in the system tray and opens with a shortcut. It reads the active window, selected text or files, and works with cloud providers or local Ollama models. This review covers platforms, models and privacy limits.",
    "metaDescription": "Everywhere is an AGPL-3.0 desktop AI agent for Windows, macOS and Linux that reads your active window on demand and connects to cloud providers or Ollama. Sources checked.",
    "twitterDescription": "Everywhere review: AGPL-3.0 desktop AI agent that reads your active window, with cloud providers or local Ollama. Sources checked, not hands-on tested.",
    "audience": "People who want an AI assistant that can see the window they are working in, who want to choose their own model provider, and who want to know when screen content is read.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "everywhere review",
    "targetKeywords": [
      "everywhere ai review",
      "desktop ai agent",
      "screen aware ai assistant",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Everywhere is an open-source desktop AI agent for Windows, macOS and Linux that reads your active window, selected text or files when you summon it.** It is licensed AGPL-3.0, can use cloud providers, any OpenAI-compatible endpoint or local Ollama models, and the project says screen content is only read when you trigger it. This review is based on the repository, the website and the project's data notes, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Everywhere read my screen all the time?",
        "answer": "According to the project's data notes, no. Screen content, UI trees, screenshots and text selections are accessed only when you trigger them with a shortcut, the selection toolbar or a tool approval, and are not recorded in the background. PromptQuorum did not inspect network traffic.",
        "bullets": [
          "AGPL-3.0 app; the app is listed as free, Everywhere Cloud pricing was not read.",
          "Windows 10 or later, macOS Sonoma 14 or later, Linux on a community-maintained basis.",
          "Latest release read: 0.9.0, published on 25 November 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Everywhere",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-everywhere"
      },
      {
        "label": "AI and Limits",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Everywhere is an AGPL-3.0 desktop AI agent that reads your active window on demand and runs on cloud providers or local Ollama models."
          },
          {
            "type": "plain-terms",
            "text": "You press a shortcut in any app, and the agent sees the window you are in. It can search the web, edit local files, run shell commands and build Office files, asking for approval before it writes files or runs commands by default."
          }
        ],
        "items": [
          "Licence: AGPL-3.0 for the app, with a commercial licence available; the modding SDK is Apache-2.0.",
          "Platforms: Windows 10 or later, macOS Sonoma 14 or later, Linux (Hyprland recommended).",
          "Models: Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek and others, any OpenAI-compatible endpoint, or local Ollama.",
          "Privacy: chat history is stored locally, according to the project; message content goes to the provider you choose, and calls to your own provider or Ollama do not pass through Everywhere Cloud.",
          "Latest release read: 0.9.0, published on 25 November 2026; last commit on 21 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Everywhere",
        "content": [
          "**Download Everywhere from the website or GitHub Releases.** The releases list a Windows installer and portable zip, macOS packages for Apple Silicon and Intel, and Linux .deb, .rpm and .tar.zst packages."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            "Item": "Downloads",
            "Link": "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            "Item": "Releases",
            "Link": "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            "Item": "Data and telemetry notes",
            "Link": "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        "note": "Linux support is community maintained; the download page recommends Hyprland and says support is limited on X11 and on Plasma, GNOME or Niri under Wayland."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Everywhere"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Everywhere": "0.9.0"
          },
          {
            "Attribute": "Released",
            "Everywhere": "25 November 2026"
          },
          {
            "Attribute": "Last commit on main",
            "Everywhere": "21 December 2026"
          },
          {
            "Attribute": "Licence",
            "Everywhere": "AGPL-3.0 (SDK: Apache-2.0)"
          },
          {
            "Attribute": "Platform",
            "Everywhere": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Price",
            "Everywhere": "Listed as free; cloud plan pricing not read"
          },
          {
            "Attribute": "Built with",
            "Everywhere": ".NET"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-everywhere",
        "title": "What Everywhere Does",
        "content": [
          "**Everywhere runs in the system tray and opens over the app you are using.** It reads the active window through its UI structure and targeted screenshots, plus selected text and attached files, so you do not copy and paste context.",
          "Beyond chat, the README lists web search, local file search and editing, shell commands, Word, Excel and PowerPoint creation through OfficeCLI, todo lists, subagents, background jobs, MCP servers and SKILL.md skills. On macOS it can read and write Reminders and Calendar.",
          "Third-party mods add search engines, chat tools or themes; the project describes a mod catalogue and a signed registry."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**Everywhere works with several model sources, and which one handles your data depends on your choice.** The README names the providers below; PromptQuorum did not test any of them."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Everywhere Cloud",
            "What the project says": "Official gateway; the data notes say pass-through with no training and no permanent prompt storage",
            "Limit": "Pricing not read"
          },
          {
            "Item": "Cloud providers",
            "What the project says": "OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Moonshot, MiniMax, Z.ai, OpenRouter, SiliconFlow",
            "Limit": "Your own API key"
          },
          {
            "Item": "Local models",
            "What the project says": "Ollama or any OpenAI-compatible endpoint",
            "Limit": "Needs Ollama running"
          },
          {
            "Item": "Approvals",
            "What the project says": "Asks before writing files or running commands by default; full access is optional",
            "Limit": "User setting"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The project documents what the client stores and sends, and it says screen content is read only when you trigger it.** PromptQuorum read the privacy policy and the data notes on 22 December 2026 and did not inspect network traffic."
        ],
        "items": [
          "Chats, prompts, settings and logs are stored locally; API keys and OAuth tokens use the operating system credential store, according to the data notes.",
          "Requests to your own provider or to Ollama go directly to that endpoint and not through Everywhere Cloud, according to the project.",
          "Crash reporting uses Sentry; it can be limited in settings, and the environment variable DO_NOT_TRACK=1 disables all telemetry.",
          "An anonymous daily activity ping can be switched off in Settings.",
          "The privacy policy names Sylinko Inc. as data controller and Delaware law as governing law."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Everywhere vs. Alternatives",
        "content": [
          "These desktop AI assistants are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Everywhere",
            "Pick it when": "You want an assistant that reads the active window and acts on files and apps",
            "Price": "Free; AGPL-3.0"
          },
          {
            "Tool": "[Witsy](/power-local-llm/witsy-review)",
            "Pick it when": "You want a desktop assistant with MCP and many providers",
            "Price": "Free; AGPL-3.0"
          },
          {
            "Tool": "[Sidekick](/power-local-llm/sidekick-review)",
            "Pick it when": "You want a local-first assistant for macOS",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[DeepChat](/power-local-llm/deepchat-review)",
            "Pick it when": "You want a desktop chat client with MCP support",
            "Price": "Free; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Everywhere free?",
            "a": "The app is AGPL-3.0 and the website lists it as free. Everywhere Cloud pricing was not on the pages PromptQuorum read, and model providers bill separately when you use your own API key."
          },
          {
            "q": "Can Everywhere use local models?",
            "a": "Yes. The README lists local Ollama and any OpenAI-compatible endpoint as model sources. Requests sent to your own endpoint do not pass through Everywhere Cloud, according to the project."
          },
          {
            "q": "Does it record my screen in the background?",
            "a": "The project's data notes say screen content is accessed only when you trigger it and is not passively recorded. PromptQuorum did not verify this by inspecting the app."
          },
          {
            "q": "Which platforms does Everywhere run on?",
            "a": "Windows 10 or later, macOS Sonoma 14 or later and Linux. Linux support is community maintained and centred on Hyprland, according to the download page."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Everywhere suits people who want a desktop agent that sees the current window and can act on files and apps, with a free AGPL-3.0 client and a choice of cloud or local models.",
          "The reservations: it reads on-screen content, so check what you have open before summoning it; Everywhere Cloud pricing was not read; Linux support is limited; and PromptQuorum did not test the app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Sylinko/Everywhere) — README, licence files and CHANGELOG.",
          "[Releases](https://github.com/Sylinko/Everywhere/releases) — Version 0.9.0.",
          "[Website](https://everywhere.sylinko.com) — Features, platforms and models.",
          "[Download](https://everywhere.sylinko.com/download) — Platforms and installers.",
          "[Privacy policy](https://everywhere.sylinko.com/policies/privacy) — Data controller and governing law.",
          "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md) — Local storage, screen context and telemetry."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Chat & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — chat apps and assistants side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/everywhere-review-hero-de.webp",
    "title": "Everywhere Test: Desktop-KI-Agent, der Ihr aktives Fenster liest",
    "seoTitle": "Everywhere Test: Desktop-KI-Agent, AGPL-3.0, kostenlos",
    "intro": "Everywhere ist ein Desktop-KI-Agent von Sylinko Inc., der im Infobereich der Taskleiste läuft und sich per Tastenkürzel öffnet. Er liest das aktive Fenster, markierten Text oder Dateien und arbeitet mit Cloud-Anbietern oder lokalen Ollama-Modellen. Der Test behandelt Plattformen, Modelle und Datenschutzgrenzen.",
    "metaDescription": "Everywhere ist ein Desktop-KI-Agent unter AGPL-3.0 für Windows, macOS und Linux, der auf Abruf das aktive Fenster liest und Cloud-Anbieter oder Ollama nutzt. Quellen geprüft.",
    "twitterDescription": "Everywhere im Test: Desktop-KI-Agent unter AGPL-3.0, der das aktive Fenster liest, mit Cloud-Anbietern oder lokalem Ollama. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die einen KI-Assistenten wollen, der das aktuelle Fenster sieht, ihren Modellanbieter selbst wählen möchten und wissen wollen, wann Bildschirminhalte gelesen werden.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "everywhere review",
    "targetKeywords": [
      "everywhere ki test",
      "desktop ki agent",
      "bildschirmbewusster ki assistent",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Everywhere ist ein quelloffener Desktop-KI-Agent für Windows, macOS und Linux, der auf Abruf das aktive Fenster, markierten Text oder Dateien liest.** Er steht unter AGPL-3.0, nutzt Cloud-Anbieter, beliebige OpenAI-kompatible Endpunkte oder lokale Ollama-Modelle, und laut Projekt werden Bildschirminhalte nur gelesen, wenn Sie es auslösen. Der Test beruht auf Repository, Website und den Datenhinweisen des Projekts, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Liest Everywhere ständig meinen Bildschirm mit?",
        "answer": "Laut den Datenhinweisen des Projekts nein. Bildschirminhalte, UI-Bäume, Screenshots und Textauswahl werden nur abgerufen, wenn Sie sie per Tastenkürzel, Auswahlleiste oder Tool-Freigabe auslösen, und nicht im Hintergrund aufgezeichnet. PromptQuorum hat den Netzwerkverkehr nicht geprüft.",
        "bullets": [
          "AGPL-3.0-App; als kostenlos gelistet, Preise für Everywhere Cloud wurden nicht gelesen.",
          "Windows 10 oder neuer, macOS Sonoma 14 oder neuer, Linux gemeinschaftlich gepflegt.",
          "Gelesene aktuelle Version: 0.9.0, veröffentlicht am 25. November 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Everywhere holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-everywhere"
      },
      {
        "label": "KI und Grenzen",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Weiterlesen",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Everywhere ist ein Desktop-KI-Agent unter AGPL-3.0, der auf Abruf das aktive Fenster liest und mit Cloud-Anbietern oder lokalen Ollama-Modellen läuft."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken in einer beliebigen App ein Tastenkürzel, und der Agent sieht das aktuelle Fenster. Er kann im Web suchen, lokale Dateien bearbeiten, Shell-Befehle ausführen und Office-Dateien erstellen und fragt standardmäßig vor dem Schreiben von Dateien oder dem Ausführen von Befehlen nach."
          }
        ],
        "items": [
          "Lizenz: AGPL-3.0 für die App, eine kommerzielle Lizenz ist erhältlich; das Modding-SDK steht unter Apache-2.0.",
          "Plattformen: Windows 10 oder neuer, macOS Sonoma 14 oder neuer, Linux (Hyprland empfohlen).",
          "Modelle: Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek u. a., beliebige OpenAI-kompatible Endpunkte oder lokales Ollama.",
          "Datenschutz: Der Chatverlauf liegt laut Projekt lokal; Nachrichteninhalte gehen an den von Ihnen gewählten Anbieter, und Anfragen an Ihren eigenen Anbieter oder an Ollama laufen nicht über Everywhere Cloud.",
          "Gelesene aktuelle Version: 0.9.0, veröffentlicht am 25. November 2026; letzter Commit am 21. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Everywhere bekommen",
        "content": [
          "**Laden Sie Everywhere von der Website oder von GitHub Releases herunter.** Die Releases enthalten einen Windows-Installer und ein portables Zip, macOS-Pakete für Apple Silicon und Intel sowie Linux-Pakete als .deb, .rpm und .tar.zst."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            "Angebot": "Downloads",
            "Link": "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            "Angebot": "Hinweise zu Daten und Telemetrie",
            "Link": "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        "note": "Die Linux-Unterstützung wird von der Community gepflegt; die Download-Seite empfiehlt Hyprland und nennt die Unterstützung unter X11 sowie unter Plasma, GNOME oder Niri mit Wayland eingeschränkt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Everywhere"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Everywhere": "0.9.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Everywhere": "25. November 2026"
          },
          {
            "Merkmal": "Letzter Commit auf main",
            "Everywhere": "21. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Everywhere": "AGPL-3.0 (SDK: Apache-2.0)"
          },
          {
            "Merkmal": "Plattform",
            "Everywhere": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Preis",
            "Everywhere": "Als kostenlos gelistet; Cloud-Tarife nicht gelesen"
          },
          {
            "Merkmal": "Gebaut mit",
            "Everywhere": ".NET"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-everywhere",
        "title": "Was Everywhere kann",
        "content": [
          "**Everywhere läuft im Infobereich und öffnet sich über der App, die Sie gerade nutzen.** Es liest das aktive Fenster über seine UI-Struktur und gezielte Screenshots sowie markierten Text und angehängte Dateien, sodass Sie Kontext nicht kopieren müssen.",
          "Neben dem Chat nennt die README Websuche, Suche und Bearbeitung lokaler Dateien, Shell-Befehle, das Erstellen von Word-, Excel- und PowerPoint-Dateien über OfficeCLI, To-do-Listen, Subagenten, Hintergrundaufgaben, MCP-Server und SKILL.md-Skills. Unter macOS kann es Erinnerungen und Kalender lesen und schreiben.",
          "Mods von Dritten ergänzen Suchmaschinen, Chat-Werkzeuge oder Themes; das Projekt beschreibt einen Mod-Katalog und eine signierte Registry."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**Everywhere arbeitet mit mehreren Modellquellen, und von Ihrer Wahl hängt ab, wer Ihre Daten verarbeitet.** Die README nennt die folgenden Anbieter; PromptQuorum hat keinen davon getestet."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Everywhere Cloud",
            "Laut Projekt": "Offizielles Gateway; laut Datenhinweisen Durchleitung ohne Training und ohne dauerhafte Speicherung von Prompts",
            "Grenze": "Preise nicht gelesen"
          },
          {
            "Punkt": "Cloud-Anbieter",
            "Laut Projekt": "OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Moonshot, MiniMax, Z.ai, OpenRouter, SiliconFlow",
            "Grenze": "Eigener API-Schlüssel"
          },
          {
            "Punkt": "Lokale Modelle",
            "Laut Projekt": "Ollama oder ein OpenAI-kompatibler Endpunkt",
            "Grenze": "Ollama muss laufen"
          },
          {
            "Punkt": "Freigaben",
            "Laut Projekt": "Fragt standardmäßig vor Schreibzugriffen und Befehlen nach; Vollzugriff optional",
            "Grenze": "Einstellung"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Das Projekt dokumentiert, was der Client speichert und sendet, und gibt an, dass Bildschirminhalte nur auf Ihren Auslöser gelesen werden.** PromptQuorum hat die Datenschutzerklärung und die Datenhinweise am 22. Dezember 2026 gelesen und den Netzwerkverkehr nicht geprüft."
        ],
        "items": [
          "Chats, Prompts, Einstellungen und Logs liegen lokal; API-Schlüssel und OAuth-Token nutzen laut Datenhinweisen den Anmeldedaten-Speicher des Betriebssystems.",
          "Anfragen an Ihren eigenen Anbieter oder an Ollama gehen laut Projekt direkt an diesen Endpunkt und nicht über Everywhere Cloud.",
          "Die Absturzberichte nutzen Sentry; sie lassen sich in den Einstellungen begrenzen, und die Umgebungsvariable DO_NOT_TRACK=1 schaltet jede Telemetrie ab.",
          "Ein anonymer täglicher Aktivitäts-Ping lässt sich in den Einstellungen abschalten.",
          "Die Datenschutzerklärung nennt Sylinko Inc. als Verantwortlichen und das Recht von Delaware als anwendbares Recht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Everywhere im Vergleich",
        "content": [
          "Diese Desktop-KI-Assistenten stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Everywhere",
            "Wählen, wenn": "Sie wollen einen Assistenten, der das aktive Fenster liest und mit Dateien und Apps arbeitet",
            "Preis": "Gratis; AGPL-3.0"
          },
          {
            "Tool": "[Witsy](/de/power-local-llm/witsy-review)",
            "Wählen, wenn": "Sie wollen einen Desktop-Assistenten mit MCP und vielen Anbietern",
            "Preis": "Gratis; AGPL-3.0"
          },
          {
            "Tool": "[Sidekick](/de/power-local-llm/sidekick-review)",
            "Wählen, wenn": "Sie wollen einen Local-first-Assistenten für macOS",
            "Preis": "Gratis; MIT"
          },
          {
            "Tool": "[DeepChat](/de/power-local-llm/deepchat-review)",
            "Wählen, wenn": "Sie wollen einen Desktop-Chat-Client mit MCP-Unterstützung",
            "Preis": "Gratis; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Everywhere kostenlos?",
            "a": "Die App steht unter AGPL-3.0, und die Website führt sie als kostenlos. Preise für Everywhere Cloud standen nicht auf den gelesenen Seiten, und Modellanbieter rechnen separat ab, wenn Sie einen eigenen API-Schlüssel nutzen."
          },
          {
            "q": "Kann Everywhere lokale Modelle nutzen?",
            "a": "Ja. Die README nennt lokales Ollama und jeden OpenAI-kompatiblen Endpunkt als Modellquellen. Anfragen an Ihren eigenen Endpunkt laufen laut Projekt nicht über Everywhere Cloud."
          },
          {
            "q": "Zeichnet es meinen Bildschirm im Hintergrund auf?",
            "a": "Die Datenhinweise des Projekts sagen, dass Bildschirminhalte nur auf Ihren Auslöser abgerufen und nicht passiv aufgezeichnet werden. PromptQuorum hat das nicht durch eine Prüfung der App verifiziert."
          },
          {
            "q": "Auf welchen Plattformen läuft Everywhere?",
            "a": "Windows 10 oder neuer, macOS Sonoma 14 oder neuer und Linux. Die Linux-Unterstützung wird laut Download-Seite von der Community gepflegt und konzentriert sich auf Hyprland."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Everywhere eignet sich für Menschen, die einen Desktop-Agenten wollen, der das aktuelle Fenster sieht und mit Dateien und Apps arbeiten kann, mit kostenlosem AGPL-3.0-Client und der Wahl zwischen Cloud- und lokalen Modellen.",
          "Die Vorbehalte: Die App liest Bildschirminhalte, prüfen Sie also vor dem Aufruf, was geöffnet ist; Preise für Everywhere Cloud wurden nicht gelesen; die Linux-Unterstützung ist begrenzt; und PromptQuorum hat die App nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/Sylinko/Everywhere) — README, Lizenzdateien und CHANGELOG.",
          "[Releases](https://github.com/Sylinko/Everywhere/releases) — Version 0.9.0.",
          "[Website](https://everywhere.sylinko.com) — Funktionen, Plattformen und Modelle.",
          "[Download](https://everywhere.sylinko.com/download) — Plattformen und Installer.",
          "[Datenschutzerklärung](https://everywhere.sylinko.com/policies/privacy) — Verantwortlicher und anwendbares Recht.",
          "[Daten- und Telemetrie-Referenz](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md) — Lokale Speicherung, Bildschirmkontext und Telemetrie."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Chat-Apps und Assistenten für lokale KI im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Chat-Apps und Assistenten nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/everywhere-review-hero-es.webp",
    "title": "Reseña de Everywhere: agente de IA de escritorio que lee tu ventana activa",
    "seoTitle": "Reseña de Everywhere: agente de IA, AGPL-3.0, gratis",
    "intro": "Everywhere es un agente de IA de escritorio de Sylinko Inc. que vive en la bandeja del sistema y se abre con un atajo. Lee la ventana activa, el texto seleccionado o los archivos, y funciona con proveedores en la nube o con modelos locales de Ollama. Esta reseña cubre plataformas, modelos y límites de privacidad.",
    "metaDescription": "Everywhere es un agente de IA de escritorio AGPL-3.0 para Windows, macOS y Linux que lee tu ventana activa bajo demanda y se conecta a proveedores en la nube u Ollama. Fuentes comprobadas.",
    "twitterDescription": "Reseña de Everywhere: agente de IA de escritorio AGPL-3.0 que lee tu ventana activa, con proveedores en la nube u Ollama local. Fuentes comprobadas, sin prueba práctica.",
    "audience": "Personas que quieren un asistente de IA que vea la ventana en la que trabajan, que prefieren elegir su proveedor de modelos y que quieren saber cuándo se lee el contenido de la pantalla.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "everywhere review",
    "targetKeywords": [
      "reseña everywhere ia",
      "agente de ia de escritorio",
      "asistente de ia que ve la pantalla",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Everywhere es un agente de IA de escritorio de código abierto para Windows, macOS y Linux que lee tu ventana activa, el texto seleccionado o los archivos cuando lo invocas.** Tiene licencia AGPL-3.0, puede usar proveedores en la nube, cualquier endpoint compatible con OpenAI o modelos locales de Ollama, y según el proyecto el contenido de la pantalla solo se lee cuando tú lo activas. Esta reseña se basa en el repositorio, el sitio web y las notas de datos del proyecto, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Everywhere lee mi pantalla todo el tiempo?",
        "answer": "Según las notas de datos del proyecto, no. El contenido de la pantalla, los árboles de interfaz, las capturas y las selecciones de texto solo se consultan cuando los activas con un atajo, la barra de selección o la aprobación de una herramienta, y no se graban en segundo plano. PromptQuorum no inspeccionó el tráfico de red.",
        "bullets": [
          "App AGPL-3.0; listada como gratuita, no se leyó el precio de Everywhere Cloud.",
          "Windows 10 o posterior, macOS Sonoma 14 o posterior, Linux mantenido por la comunidad.",
          "Última versión leída: 0.9.0, publicada el 25 de noviembre de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Everywhere",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-everywhere"
      },
      {
        "label": "IA y límites",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Everywhere es un agente de IA de escritorio AGPL-3.0 que lee tu ventana activa bajo demanda y funciona con proveedores en la nube o modelos locales de Ollama."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas un atajo en cualquier app y el agente ve la ventana en la que estás. Puede buscar en la web, editar archivos locales, ejecutar comandos de shell y crear archivos de Office, y por defecto pide aprobación antes de escribir archivos o ejecutar comandos."
          }
        ],
        "items": [
          "Licencia: AGPL-3.0 para la app, con licencia comercial disponible; el SDK de mods es Apache-2.0.",
          "Plataformas: Windows 10 o posterior, macOS Sonoma 14 o posterior, Linux (se recomienda Hyprland).",
          "Modelos: Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek y otros, cualquier endpoint compatible con OpenAI u Ollama local.",
          "Privacidad: el historial de chat se guarda en local, según el proyecto; el contenido de los mensajes va al proveedor que elijas, y las llamadas a tu propio proveedor o a Ollama no pasan por Everywhere Cloud.",
          "Última versión leída: 0.9.0, publicada el 25 de noviembre de 2026; último commit el 21 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Everywhere",
        "content": [
          "**Descarga Everywhere desde el sitio web o desde GitHub Releases.** Las versiones incluyen un instalador de Windows y un zip portátil, paquetes de macOS para Apple Silicon e Intel, y paquetes de Linux .deb, .rpm y .tar.zst."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            "Elemento": "Descargas",
            "Enlace": "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            "Elemento": "Notas sobre datos y telemetría",
            "Enlace": "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        "note": "El soporte para Linux lo mantiene la comunidad; la página de descarga recomienda Hyprland y indica que el soporte es limitado en X11 y en Plasma, GNOME o Niri con Wayland."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Everywhere"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Everywhere": "0.9.0"
          },
          {
            "Atributo": "Publicada",
            "Everywhere": "25 de noviembre de 2026"
          },
          {
            "Atributo": "Último commit en main",
            "Everywhere": "21 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Everywhere": "AGPL-3.0 (SDK: Apache-2.0)"
          },
          {
            "Atributo": "Plataforma",
            "Everywhere": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Precio",
            "Everywhere": "Listada como gratis; planes de la nube sin leer"
          },
          {
            "Atributo": "Creado con",
            "Everywhere": ".NET"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-everywhere",
        "title": "Qué hace Everywhere",
        "content": [
          "**Everywhere se ejecuta en la bandeja del sistema y se abre sobre la app que estás usando.** Lee la ventana activa mediante su estructura de interfaz y capturas dirigidas, además del texto seleccionado y los archivos adjuntos, así que no tienes que copiar y pegar el contexto.",
          "Más allá del chat, el README menciona búsqueda web, búsqueda y edición de archivos locales, comandos de shell, creación de archivos de Word, Excel y PowerPoint con OfficeCLI, listas de tareas, subagentes, tareas en segundo plano, servidores MCP y skills SKILL.md. En macOS puede leer y escribir Recordatorios y Calendario.",
          "Los mods de terceros añaden buscadores, herramientas de chat o temas; el proyecto describe un catálogo de mods y un registro firmado."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**Everywhere funciona con varias fuentes de modelos, y quién trata tus datos depende de lo que elijas.** El README nombra los proveedores siguientes; PromptQuorum no probó ninguno."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Everywhere Cloud",
            "Según el proyecto": "Pasarela oficial; según las notas de datos, sin entrenamiento ni almacenamiento permanente de prompts",
            "Límite": "Precio sin leer"
          },
          {
            "Elemento": "Proveedores en la nube",
            "Según el proyecto": "OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Moonshot, MiniMax, Z.ai, OpenRouter, SiliconFlow",
            "Límite": "Tu propia clave de API"
          },
          {
            "Elemento": "Modelos locales",
            "Según el proyecto": "Ollama o cualquier endpoint compatible con OpenAI",
            "Límite": "Requiere Ollama en marcha"
          },
          {
            "Elemento": "Aprobaciones",
            "Según el proyecto": "Pregunta antes de escribir archivos o ejecutar comandos; el acceso total es opcional",
            "Límite": "Ajuste del usuario"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El proyecto documenta qué guarda y qué envía el cliente, y afirma que el contenido de la pantalla solo se lee cuando lo activas.** PromptQuorum leyó la política de privacidad y las notas de datos el 22 de diciembre de 2026 y no inspeccionó el tráfico de red."
        ],
        "items": [
          "Los chats, prompts, ajustes y registros se guardan en local; las claves de API y los tokens OAuth usan el almacén de credenciales del sistema operativo, según las notas de datos.",
          "Las peticiones a tu propio proveedor o a Ollama van directamente a ese endpoint y no pasan por Everywhere Cloud, según el proyecto.",
          "Los informes de fallos usan Sentry; se pueden limitar en los ajustes, y la variable de entorno DO_NOT_TRACK=1 desactiva toda la telemetría.",
          "Un aviso de actividad anónimo diario se puede desactivar en los ajustes.",
          "La política de privacidad nombra a Sylinko Inc. como responsable del tratamiento y a la ley de Delaware como ley aplicable."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Everywhere frente a alternativas",
        "content": [
          "Estos asistentes de IA de escritorio también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Everywhere",
            "Elígela cuando": "Quieres un asistente que lea la ventana activa y actúe sobre archivos y apps",
            "Precio": "Gratis; AGPL-3.0"
          },
          {
            "Herramienta": "[Witsy](/es/power-local-llm/witsy-review)",
            "Elígela cuando": "Quieres un asistente de escritorio con MCP y muchos proveedores",
            "Precio": "Gratis; AGPL-3.0"
          },
          {
            "Herramienta": "[Sidekick](/es/power-local-llm/sidekick-review)",
            "Elígela cuando": "Quieres un asistente local-first para macOS",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[DeepChat](/es/power-local-llm/deepchat-review)",
            "Elígela cuando": "Quieres un cliente de chat de escritorio con soporte MCP",
            "Precio": "Gratis; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Everywhere es gratis?",
            "a": "La app es AGPL-3.0 y el sitio web la indica como gratuita. El precio de Everywhere Cloud no figuraba en las páginas que leyó PromptQuorum, y los proveedores de modelos facturan aparte si usas tu propia clave de API."
          },
          {
            "q": "¿Everywhere puede usar modelos locales?",
            "a": "Sí. El README menciona Ollama local y cualquier endpoint compatible con OpenAI como fuentes de modelos. Las peticiones a tu propio endpoint no pasan por Everywhere Cloud, según el proyecto."
          },
          {
            "q": "¿Graba mi pantalla en segundo plano?",
            "a": "Las notas de datos del proyecto dicen que el contenido de la pantalla solo se consulta cuando lo activas y no se graba de forma pasiva. PromptQuorum no lo verificó inspeccionando la app."
          },
          {
            "q": "¿En qué plataformas funciona Everywhere?",
            "a": "Windows 10 o posterior, macOS Sonoma 14 o posterior y Linux. Según la página de descarga, el soporte para Linux lo mantiene la comunidad y se centra en Hyprland."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Everywhere encaja con quien quiere un agente de escritorio que vea la ventana actual y pueda actuar sobre archivos y apps, con un cliente AGPL-3.0 gratuito y modelos en la nube o locales a elegir.",
          "Las reservas: lee el contenido de la pantalla, así que revisa qué tienes abierto antes de invocarlo; no se leyó el precio de Everywhere Cloud; el soporte para Linux es limitado; y PromptQuorum no probó la app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/Sylinko/Everywhere) — README, archivos de licencia y CHANGELOG.",
          "[Versiones](https://github.com/Sylinko/Everywhere/releases) — Versión 0.9.0.",
          "[Sitio web](https://everywhere.sylinko.com) — Funciones, plataformas y modelos.",
          "[Descarga](https://everywhere.sylinko.com/download) — Plataformas e instaladores.",
          "[Política de privacidad](https://everywhere.sylinko.com/policies/privacy) — Responsable del tratamiento y ley aplicable.",
          "[Referencia de datos y telemetría](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md) — Almacenamiento local, contexto de pantalla y telemetría."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Apps de chat y asistentes de IA local, comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat y asistentes lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/everywhere-review-hero-fr.webp",
    "title": "Test d’Everywhere : agent IA de bureau qui lit votre fenêtre active",
    "seoTitle": "Test d’Everywhere : agent IA de bureau, AGPL-3.0, gratuit",
    "intro": "Everywhere est un agent IA de bureau de Sylinko Inc. qui reste dans la zone de notification et s’ouvre par un raccourci. Il lit la fenêtre active, le texte sélectionné ou des fichiers, et fonctionne avec des fournisseurs cloud ou des modèles Ollama locaux. Ce test couvre les plateformes, les modèles et les limites de confidentialité.",
    "metaDescription": "Everywhere est un agent IA de bureau AGPL-3.0 pour Windows, macOS et Linux qui lit votre fenêtre active à la demande et se connecte à des fournisseurs cloud ou à Ollama. Sources vérifiées.",
    "twitterDescription": "Test d’Everywhere : agent IA de bureau AGPL-3.0 qui lit la fenêtre active, avec fournisseurs cloud ou Ollama local. Sources vérifiées, non testé en pratique.",
    "audience": "Les personnes qui veulent un assistant IA capable de voir la fenêtre dans laquelle elles travaillent, qui veulent choisir leur fournisseur de modèles et savoir quand le contenu de l’écran est lu.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "everywhere review",
    "targetKeywords": [
      "test everywhere ia",
      "agent ia de bureau",
      "assistant ia qui voit l’écran",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Everywhere est un agent IA de bureau open source pour Windows, macOS et Linux qui lit la fenêtre active, le texte sélectionné ou des fichiers quand vous l’appelez.** Il est sous licence AGPL-3.0, peut utiliser des fournisseurs cloud, tout point d’accès compatible OpenAI ou des modèles Ollama locaux, et selon le projet le contenu de l’écran n’est lu que lorsque vous le déclenchez. Ce test repose sur le dépôt, le site web et les notes de données du projet, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Everywhere lit-il mon écran en permanence ?",
        "answer": "Selon les notes de données du projet, non. Le contenu de l’écran, les arbres d’interface, les captures et les sélections de texte ne sont consultés que lorsque vous les déclenchez par un raccourci, la barre de sélection ou une approbation d’outil, et ne sont pas enregistrés en arrière-plan. PromptQuorum n’a pas inspecté le trafic réseau.",
        "bullets": [
          "Appli AGPL-3.0 ; affichée comme gratuite, les tarifs d’Everywhere Cloud n’ont pas été lus.",
          "Windows 10 ou plus récent, macOS Sonoma 14 ou plus récent, Linux maintenu par la communauté.",
          "Dernière version lue : 0.9.0, publiée le 25 novembre 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Everywhere",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-everywhere"
      },
      {
        "label": "IA et limites",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Everywhere est un agent IA de bureau AGPL-3.0 qui lit votre fenêtre active à la demande et fonctionne avec des fournisseurs cloud ou des modèles Ollama locaux."
          },
          {
            "type": "plain-terms",
            "text": "Vous appuyez sur un raccourci dans n’importe quelle appli, et l’agent voit la fenêtre où vous êtes. Il peut chercher sur le web, modifier des fichiers locaux, lancer des commandes shell et créer des fichiers Office, et demande par défaut votre accord avant d’écrire des fichiers ou d’exécuter des commandes."
          }
        ],
        "items": [
          "Licence : AGPL-3.0 pour l’appli, licence commerciale disponible ; le SDK de mods est sous Apache-2.0.",
          "Plateformes : Windows 10 ou plus récent, macOS Sonoma 14 ou plus récent, Linux (Hyprland recommandé).",
          "Modèles : Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek et d’autres, tout point d’accès compatible OpenAI ou Ollama local.",
          "Confidentialité : l’historique des conversations est stocké en local, selon le projet ; le contenu des messages va au fournisseur que vous choisissez, et les appels vers votre propre fournisseur ou Ollama ne passent pas par Everywhere Cloud.",
          "Dernière version lue : 0.9.0, publiée le 25 novembre 2026 ; dernier commit le 21 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Everywhere",
        "content": [
          "**Téléchargez Everywhere depuis le site web ou GitHub Releases.** Les versions comprennent un installeur Windows et un zip portable, des paquets macOS pour Apple Silicon et Intel, et des paquets Linux .deb, .rpm et .tar.zst."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            "Élément": "Téléchargements",
            "Lien": "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            "Élément": "Notes sur les données et la télémétrie",
            "Lien": "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        "note": "La prise en charge de Linux est assurée par la communauté ; la page de téléchargement recommande Hyprland et indique un support limité sous X11 et sous Plasma, GNOME ou Niri avec Wayland."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Everywhere"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Everywhere": "0.9.0"
          },
          {
            "Critère": "Publiée le",
            "Everywhere": "25 novembre 2026"
          },
          {
            "Critère": "Dernier commit sur main",
            "Everywhere": "21 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Everywhere": "AGPL-3.0 (SDK : Apache-2.0)"
          },
          {
            "Critère": "Plateforme",
            "Everywhere": "Windows, macOS, Linux"
          },
          {
            "Critère": "Prix",
            "Everywhere": "Affichée comme gratuite ; offres cloud non lues"
          },
          {
            "Critère": "Conçu avec",
            "Everywhere": ".NET"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-everywhere",
        "title": "Ce que fait Everywhere",
        "content": [
          "**Everywhere tourne dans la zone de notification et s’ouvre par-dessus l’appli que vous utilisez.** Il lit la fenêtre active via sa structure d’interface et des captures ciblées, ainsi que le texte sélectionné et les fichiers joints, sans copier-coller de contexte.",
          "Au-delà du chat, le README cite la recherche web, la recherche et la modification de fichiers locaux, les commandes shell, la création de fichiers Word, Excel et PowerPoint avec OfficeCLI, les listes de tâches, les sous-agents, les tâches en arrière-plan, les serveurs MCP et les skills SKILL.md. Sous macOS, il peut lire et écrire dans Rappels et Calendrier.",
          "Des mods tiers ajoutent des moteurs de recherche, des outils de chat ou des thèmes ; le projet décrit un catalogue de mods et un registre signé."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**Everywhere fonctionne avec plusieurs sources de modèles, et c’est votre choix qui détermine qui traite vos données.** Le README cite les fournisseurs ci-dessous ; PromptQuorum n’en a testé aucun."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Everywhere Cloud",
            "Selon le projet": "Passerelle officielle ; selon les notes de données, simple relais sans entraînement ni stockage permanent des prompts",
            "Limite": "Tarifs non lus"
          },
          {
            "Élément": "Fournisseurs cloud",
            "Selon le projet": "OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Moonshot, MiniMax, Z.ai, OpenRouter, SiliconFlow",
            "Limite": "Votre clé API"
          },
          {
            "Élément": "Modèles locaux",
            "Selon le projet": "Ollama ou tout point d’accès compatible OpenAI",
            "Limite": "Ollama doit tourner"
          },
          {
            "Élément": "Approbations",
            "Selon le projet": "Demande avant d’écrire des fichiers ou de lancer des commandes ; accès complet en option",
            "Limite": "Réglage utilisateur"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le projet documente ce que le client stocke et envoie, et indique que le contenu de l’écran n’est lu que lorsque vous le déclenchez.** PromptQuorum a lu la politique de confidentialité et les notes de données le 22 décembre 2026 et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "Conversations, prompts, réglages et journaux sont stockés en local ; les clés API et jetons OAuth utilisent le coffre d’identifiants du système, selon les notes de données.",
          "Les requêtes vers votre propre fournisseur ou Ollama vont directement à ce point d’accès et non via Everywhere Cloud, selon le projet.",
          "Les rapports de plantage utilisent Sentry ; ils peuvent être limités dans les réglages, et la variable d’environnement DO_NOT_TRACK=1 coupe toute télémétrie.",
          "Un ping d’activité anonyme quotidien peut être désactivé dans les réglages.",
          "La politique de confidentialité désigne Sylinko Inc. comme responsable du traitement et le droit du Delaware comme droit applicable."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Everywhere face aux alternatives",
        "content": [
          "Ces assistants IA de bureau figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Everywhere",
            "À choisir si": "Vous voulez un assistant qui lit la fenêtre active et agit sur fichiers et applis",
            "Prix": "Gratuit ; AGPL-3.0"
          },
          {
            "Outil": "[Witsy](/fr/power-local-llm/witsy-review)",
            "À choisir si": "Vous voulez un assistant de bureau avec MCP et de nombreux fournisseurs",
            "Prix": "Gratuit ; AGPL-3.0"
          },
          {
            "Outil": "[Sidekick](/fr/power-local-llm/sidekick-review)",
            "À choisir si": "Vous voulez un assistant local-first pour macOS",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[DeepChat](/fr/power-local-llm/deepchat-review)",
            "À choisir si": "Vous voulez un client de chat de bureau compatible MCP",
            "Prix": "Gratuit ; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Everywhere est-il gratuit ?",
            "a": "L’appli est sous AGPL-3.0 et le site l’indique comme gratuite. Les tarifs d’Everywhere Cloud ne figuraient pas sur les pages lues par PromptQuorum, et les fournisseurs de modèles facturent à part si vous utilisez votre propre clé API."
          },
          {
            "q": "Everywhere peut-il utiliser des modèles locaux ?",
            "a": "Oui. Le README cite Ollama local et tout point d’accès compatible OpenAI comme sources de modèles. Les requêtes vers votre propre point d’accès ne passent pas par Everywhere Cloud, selon le projet."
          },
          {
            "q": "Enregistre-t-il mon écran en arrière-plan ?",
            "a": "Les notes de données du projet indiquent que le contenu de l’écran n’est consulté que lorsque vous le déclenchez et n’est pas enregistré passivement. PromptQuorum ne l’a pas vérifié en inspectant l’appli."
          },
          {
            "q": "Sur quelles plateformes Everywhere fonctionne-t-il ?",
            "a": "Windows 10 ou plus récent, macOS Sonoma 14 ou plus récent et Linux. Selon la page de téléchargement, la prise en charge de Linux est communautaire et centrée sur Hyprland."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Everywhere convient à ceux qui veulent un agent de bureau qui voit la fenêtre courante et peut agir sur fichiers et applis, avec un client AGPL-3.0 gratuit et le choix entre modèles cloud et locaux.",
          "Les réserves : il lit le contenu de l’écran, vérifiez donc ce qui est ouvert avant de l’appeler ; les tarifs d’Everywhere Cloud n’ont pas été lus ; la prise en charge de Linux est limitée ; et PromptQuorum n’a pas testé l’appli."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Sylinko/Everywhere) — README, fichiers de licence et CHANGELOG.",
          "[Versions](https://github.com/Sylinko/Everywhere/releases) — Version 0.9.0.",
          "[Site web](https://everywhere.sylinko.com) — Fonctionnalités, plateformes et modèles.",
          "[Téléchargement](https://everywhere.sylinko.com/download) — Plateformes et installeurs.",
          "[Politique de confidentialité](https://everywhere.sylinko.com/policies/privacy) — Responsable du traitement et droit applicable.",
          "[Référence données et télémétrie](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md) — Stockage local, contexte d’écran et télémétrie."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Applis de chat et assistants d’IA locale : comparatif](/fr/power-local-llm/local-llm-chat-assistants-compared) — applis de chat et assistants côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/everywhere-review-hero-ja.webp",
    "title": "Everywhereレビュー：アクティブなウィンドウを読むデスクトップAIエージェント",
    "seoTitle": "Everywhereレビュー：デスクトップAIエージェント、AGPL-3.0、無料",
    "intro": "EverywhereはSylinko Inc.のデスクトップAIエージェントで、システムトレイに常駐し、ショートカットで開きます。アクティブなウィンドウ、選択テキスト、ファイルを読み取り、クラウドのAIプロバイダーまたはローカルのOllamaモデルで動きます。このレビューでは対応環境、モデル、プライバシー面の制約を扱います。",
    "metaDescription": "EverywhereはWindows・macOS・Linux向けのAGPL-3.0のデスクトップAIエージェントです。呼び出したときだけアクティブなウィンドウを読み、クラウドやOllamaに接続します。出典確認済み。",
    "twitterDescription": "Everywhereレビュー：アクティブなウィンドウを読むAGPL-3.0のデスクトップAIエージェント。クラウドまたはローカルのOllamaに対応。出典確認済み、実機未検証。",
    "audience": "作業中のウィンドウを見てくれるAIアシスタントがほしく、モデルの提供元を自分で選びたい人、画面の内容がいつ読み取られるのかを知りたい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "everywhere review",
    "targetKeywords": [
      "everywhere ai レビュー",
      "デスクトップ aiエージェント",
      "画面を読むaiアシスタント",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Everywhereは、呼び出したときにアクティブなウィンドウ、選択テキスト、ファイルを読み取る、Windows・macOS・Linux向けのオープンソースのデスクトップAIエージェントです。** ライセンスはAGPL-3.0で、クラウドのプロバイダー、OpenAI互換エンドポイント、ローカルのOllamaモデルを使え、プロジェクトによれば画面の内容はユーザーが操作したときだけ読み取られます。このレビューはリポジトリ、公式サイト、プロジェクトのデータ解説に基づくもので、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Everywhereは画面を常に読み取っていますか？",
        "answer": "プロジェクトのデータ解説によると、いいえ。画面の内容、UIツリー、スクリーンショット、テキスト選択は、ショートカット、選択ツールバー、ツールの承認でユーザーが操作したときだけ取得され、バックグラウンドでは記録されません。PromptQuorumはネットワーク通信を検査していません。",
        "bullets": [
          "AGPL-3.0のアプリ。無料として掲載、Everywhere Cloudの料金は未確認。",
          "Windows 10以降、macOS Sonoma 14以降、Linuxはコミュニティ保守。",
          "確認した最新リリース：0.9.0（2026年11月25日公開）。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Everywhereの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-everywhere"
      },
      {
        "label": "AIと制約",
        "anchor": "ai-and-limits"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "出典",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "EverywhereはAGPL-3.0のデスクトップAIエージェントで、呼び出したときだけアクティブなウィンドウを読み、クラウドのプロバイダーまたはローカルのOllamaモデルで動きます。"
          },
          {
            "type": "plain-terms",
            "text": "どのアプリでもショートカットを押すと、エージェントが今のウィンドウを見ます。Web検索、ローカルファイルの編集、シェルコマンドの実行、Officeファイルの作成ができ、初期設定ではファイルの書き込みやコマンド実行の前に確認を求めます。"
          }
        ],
        "items": [
          "ライセンス：アプリはAGPL-3.0で、商用ライセンスも提供。モッドSDKはApache-2.0。",
          "対応環境：Windows 10以降、macOS Sonoma 14以降、Linux（Hyprland推奨）。",
          "モデル：Everywhere Cloud、OpenAI、Anthropic、Gemini、Mistral、DeepSeekなど、OpenAI互換エンドポイント、ローカルのOllama。",
          "プライバシー：プロジェクトによればチャット履歴はローカルに保存。メッセージの内容は選んだプロバイダーに送られ、自分のプロバイダーやOllamaへの通信はEverywhere Cloudを経由しません。",
          "確認した最新リリース：0.9.0（2026年11月25日公開）、最終コミットは2026年12月21日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Everywhereを入手する",
        "content": [
          "**Everywhereは公式サイトまたはGitHubのReleasesからダウンロードできます。** リリースにはWindowsのインストーラーとポータブルzip、Apple SiliconとIntel向けのmacOSパッケージ、Linuxの.deb・.rpm・.tar.zstがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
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
        "note": "Linuxの対応はコミュニティが保守しており、ダウンロードページはHyprlandを推奨し、X11やWaylandのPlasma・GNOME・Niriでは対応が限定的としています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Everywhere"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Everywhere": "0.9.0"
          },
          {
            "項目": "公開日",
            "Everywhere": "2026年11月25日"
          },
          {
            "項目": "mainの最終コミット",
            "Everywhere": "2026年12月21日"
          },
          {
            "項目": "ライセンス",
            "Everywhere": "AGPL-3.0（SDKはApache-2.0）"
          },
          {
            "項目": "対応環境",
            "Everywhere": "Windows、macOS、Linux"
          },
          {
            "項目": "料金",
            "Everywhere": "無料として掲載、クラウド料金は未確認"
          },
          {
            "項目": "開発基盤",
            "Everywhere": ".NET"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-everywhere",
        "title": "Everywhereでできること",
        "content": [
          "**Everywhereはシステムトレイに常駐し、使っているアプリの上に開きます。** アクティブなウィンドウをUI構造と対象を絞ったスクリーンショットで読み取り、選択テキストや添付ファイルも扱うので、文脈をコピー＆ペーストする必要がありません。",
          "チャットのほか、READMEにはWeb検索、ローカルファイルの検索・編集、シェルコマンド、OfficeCLIによるWord・Excel・PowerPointの作成、ToDoリスト、サブエージェント、バックグラウンドジョブ、MCPサーバー、SKILL.mdのスキルが挙げられています。macOSではリマインダーとカレンダーの読み書きもできます。",
          "サードパーティのモッドで検索エンジン、チャットツール、テーマを追加でき、プロジェクトはモッドのカタログと署名付きレジストリを説明しています。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**Everywhereは複数のモデル提供元に対応し、データを誰が処理するかは選択次第です。** READMEは以下のプロバイダーを挙げており、PromptQuorumはどれも検証していません。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "Everywhere Cloud",
            "プロジェクトの説明": "公式ゲートウェイ。データ解説では中継のみで、学習やプロンプトの恒久保存はしない",
            "制約": "料金は未確認"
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
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プロジェクトはクライアントが保存・送信する内容を文書化しており、画面の内容はユーザーの操作時にだけ読み取ると説明しています。** PromptQuorumは2026年12月22日にプライバシーポリシーとデータ解説を読みましたが、ネットワーク通信は検査していません。"
        ],
        "items": [
          "データ解説によると、チャット、プロンプト、設定、ログはローカルに保存され、APIキーとOAuthトークンはOSの資格情報ストアを使います。",
          "自分のプロバイダーやOllamaへのリクエストは、プロジェクトの説明ではそのエンドポイントに直接送られ、Everywhere Cloudを経由しません。",
          "クラッシュレポートにはSentryを使います。設定で制限でき、環境変数DO_NOT_TRACK=1で全テレメトリを無効にできます。",
          "匿名の日次アクティビティ通知は設定でオフにできます。",
          "プライバシーポリシーはSylinko Inc.をデータ管理者、デラウェア州法を準拠法としています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Everywhereと他のツールの比較",
        "content": [
          "次のデスクトップAIアシスタントもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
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
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Everywhereは無料ですか？",
            "a": "アプリはAGPL-3.0で、公式サイトは無料として掲載しています。Everywhere Cloudの料金はPromptQuorumが読んだページになく、自分のAPIキーを使う場合はモデル提供元に別途課金されます。"
          },
          {
            "q": "ローカルモデルは使えますか？",
            "a": "はい。READMEはローカルのOllamaとOpenAI互換エンドポイントをモデルの接続先として挙げています。自分のエンドポイントへのリクエストはEverywhere Cloudを経由しないとプロジェクトは説明しています。"
          },
          {
            "q": "バックグラウンドで画面を記録しますか？",
            "a": "プロジェクトのデータ解説では、画面の内容はユーザーの操作時にだけ取得され、常時記録されないとされています。PromptQuorumはアプリを検査してこれを確認してはいません。"
          },
          {
            "q": "どの環境で動きますか？",
            "a": "Windows 10以降、macOS Sonoma 14以降、Linuxです。ダウンロードページによると、Linuxの対応はコミュニティ保守でHyprland中心です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Everywhereは、今のウィンドウを見てファイルやアプリを操作できるデスクトップエージェントがほしく、無料のAGPL-3.0クライアントでクラウドとローカルのモデルを選びたい人に向いています。",
          "注意点：画面の内容を読み取るため、呼び出す前に開いている内容を確認してください。Everywhere Cloudの料金は未確認、Linuxの対応は限定的で、PromptQuorumはアプリを検証していません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/Sylinko/Everywhere) — README、ライセンスファイル、CHANGELOG。",
          "[リリース](https://github.com/Sylinko/Everywhere/releases) — バージョン0.9.0。",
          "[公式サイト](https://everywhere.sylinko.com) — 機能、対応環境、対応モデル。",
          "[ダウンロード](https://everywhere.sylinko.com/download) — 対応環境とインストーラー。",
          "[プライバシーポリシー](https://everywhere.sylinko.com/policies/privacy) — データ管理者と準拠法。",
          "[データとテレメトリの解説](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md) — ローカル保存、画面コンテキスト、テレメトリ。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIのチャット・アシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャットアプリとアシスタントを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/everywhere-review-hero-zh.webp",
    "title": "Everywhere 评测：读取当前窗口的桌面 AI 智能体",
    "seoTitle": "Everywhere 评测：桌面 AI 智能体，AGPL-3.0，免费",
    "intro": "Everywhere 是 Sylinko Inc. 的桌面 AI 智能体，常驻系统托盘，用快捷键唤出。它会读取当前窗口、所选文字或文件，可搭配云端服务商或本地 Ollama 模型。本评测涵盖平台、模型和隐私限制。",
    "metaDescription": "Everywhere 是适用于 Windows、macOS 和 Linux 的 AGPL-3.0 桌面 AI 智能体，按需读取当前窗口，可连接云端服务商或 Ollama。已核对来源。",
    "twitterDescription": "Everywhere 评测：读取当前窗口的 AGPL-3.0 桌面 AI 智能体，可用云端服务商或本地 Ollama。已核对来源，未实测。",
    "audience": "想要一个能看到当前工作窗口的 AI 助手、希望自己选择模型服务商、并想知道屏幕内容何时被读取的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "everywhere review",
    "targetKeywords": [
      "everywhere ai 评测",
      "桌面 ai 智能体",
      "能看屏幕的 ai 助手",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Everywhere 是适用于 Windows、macOS 和 Linux 的开源桌面 AI 智能体，在你唤出时读取当前窗口、所选文字或文件。** 它采用 AGPL-3.0 许可，可使用云端服务商、任何 OpenAI 兼容端点或本地 Ollama 模型；据项目称，屏幕内容只在你触发时才会被读取。本评测依据代码仓库、官网和项目的数据说明，并非实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "Everywhere 会一直读取我的屏幕吗？",
        "answer": "据项目的数据说明，不会。屏幕内容、界面树、截图和文字选择，只在你通过快捷键、划词工具栏或工具授权触发时才会被获取，不会在后台录制。PromptQuorum 没有检查网络流量。",
        "bullets": [
          "AGPL-3.0 应用；标为免费，未读取 Everywhere Cloud 的价格。",
          "Windows 10 或更高版本、macOS Sonoma 14 或更高版本，Linux 由社区维护。",
          "已读取的最新版本：0.9.0，发布于 2026 年 11 月 25 日。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Everywhere",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-everywhere"
      },
      {
        "label": "AI 与限制",
        "anchor": "ai-and-limits"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
        "label": "来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Everywhere 是 AGPL-3.0 的桌面 AI 智能体，按需读取当前窗口，可搭配云端服务商或本地 Ollama 模型。"
          },
          {
            "type": "plain-terms",
            "text": "在任意应用中按下快捷键，智能体就能看到你所在的窗口。它可以搜索网页、编辑本地文件、运行 shell 命令并生成 Office 文件，默认在写入文件或运行命令前请求你的确认。"
          }
        ],
        "items": [
          "许可：应用为 AGPL-3.0，另有商业许可；Mod SDK 为 Apache-2.0。",
          "平台：Windows 10 或更高版本、macOS Sonoma 14 或更高版本、Linux（推荐 Hyprland）。",
          "模型：Everywhere Cloud、OpenAI、Anthropic、Gemini、Mistral、DeepSeek 等，任何 OpenAI 兼容端点，或本地 Ollama。",
          "隐私：据项目称，聊天记录保存在本地；消息内容会发送给你选择的服务商，发往你自己服务商或 Ollama 的请求不经过 Everywhere Cloud。",
          "已读取的最新版本：0.9.0，发布于 2026 年 11 月 25 日；最近一次提交为 2026 年 12 月 21 日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Everywhere",
        "content": [
          "**可从官网或 GitHub Releases 下载 Everywhere。** 发布版本包含 Windows 安装程序和便携 zip、适用于 Apple Silicon 与 Intel 的 macOS 安装包，以及 Linux 的 .deb、.rpm 和 .tar.zst 包。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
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
        "note": "Linux 支持由社区维护；下载页推荐 Hyprland，并称在 X11 以及 Wayland 下的 Plasma、GNOME 或 Niri 上支持有限。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Everywhere"
        ],
        "rows": [
          {
            "项目": "版本",
            "Everywhere": "0.9.0"
          },
          {
            "项目": "发布日期",
            "Everywhere": "2026 年 11 月 25 日"
          },
          {
            "项目": "main 最近提交",
            "Everywhere": "2026 年 12 月 21 日"
          },
          {
            "项目": "许可",
            "Everywhere": "AGPL-3.0（SDK：Apache-2.0）"
          },
          {
            "项目": "平台",
            "Everywhere": "Windows、macOS、Linux"
          },
          {
            "项目": "价格",
            "Everywhere": "标为免费；云端方案价格未读取"
          },
          {
            "项目": "技术栈",
            "Everywhere": ".NET"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-everywhere",
        "title": "Everywhere 能做什么",
        "content": [
          "**Everywhere 常驻系统托盘，在你正在使用的应用上方打开。** 它通过界面结构和定向截图读取当前窗口，并支持所选文字和附加文件，因此无需手动复制粘贴上下文。",
          "除聊天外，README 还列出网页搜索、本地文件的搜索与编辑、shell 命令、通过 OfficeCLI 生成 Word、Excel 和 PowerPoint 文件、待办列表、子智能体、后台任务、MCP 服务器以及 SKILL.md 技能。在 macOS 上可读写提醒事项和日历。",
          "第三方 Mod 可添加搜索引擎、聊天工具或主题；项目介绍了 Mod 目录和带签名的注册表。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与限制",
        "content": [
          "**Everywhere 支持多种模型来源，由谁处理你的数据取决于你的选择。** README 列出了下列服务商；PromptQuorum 没有测试其中任何一个。"
        ],
        "columns": [
          "项目",
          "项目方说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "Everywhere Cloud",
            "项目方说明": "官方网关；据数据说明仅作中转，不用于训练，也不长期保存提示词",
            "限制": "价格未读取"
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
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**项目记录了客户端存储和发送的内容，并称屏幕内容只在你触发时才会被读取。** PromptQuorum 于 2026 年 12 月 22 日阅读了隐私政策和数据说明，没有检查网络流量。"
        ],
        "items": [
          "据数据说明，聊天、提示词、设置和日志存储在本地；API 密钥和 OAuth 令牌使用操作系统的凭据存储。",
          "据项目称，发往你自己服务商或 Ollama 的请求直接到达该端点，不经过 Everywhere Cloud。",
          "崩溃报告使用 Sentry；可在设置中限制，环境变量 DO_NOT_TRACK=1 可关闭全部遥测。",
          "匿名的每日活跃上报可在设置中关闭。",
          "隐私政策将 Sylinko Inc. 列为数据控制者，并以特拉华州法律为适用法律。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Everywhere 与其他工具对比",
        "content": [
          "下列桌面 AI 助手也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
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
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Everywhere 免费吗？",
            "a": "应用采用 AGPL-3.0，官网标为免费。Everywhere Cloud 的价格不在 PromptQuorum 读取的页面上；使用自己的 API 密钥时，模型服务商另行收费。"
          },
          {
            "q": "Everywhere 能使用本地模型吗？",
            "a": "可以。README 将本地 Ollama 和任何 OpenAI 兼容端点列为模型来源。据项目称，发往你自己端点的请求不经过 Everywhere Cloud。"
          },
          {
            "q": "它会在后台录制我的屏幕吗？",
            "a": "项目的数据说明称，屏幕内容只在你触发时获取，不会被动录制。PromptQuorum 没有通过检查应用来验证这一点。"
          },
          {
            "q": "Everywhere 支持哪些平台？",
            "a": "Windows 10 或更高版本、macOS Sonoma 14 或更高版本以及 Linux。据下载页，Linux 支持由社区维护，主要围绕 Hyprland。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Everywhere 适合想要一个能看到当前窗口、可操作文件和应用的桌面智能体，并希望使用免费的 AGPL-3.0 客户端、在云端与本地模型间自选的用户。",
          "保留意见：它会读取屏幕内容，唤出前请先确认打开了什么；Everywhere Cloud 价格未读取；Linux 支持有限；PromptQuorum 没有实测该应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/Sylinko/Everywhere) — README、许可证文件和 CHANGELOG。",
          "[发布版本](https://github.com/Sylinko/Everywhere/releases) — 0.9.0 版。",
          "[官网](https://everywhere.sylinko.com) — 功能、平台与模型。",
          "[下载](https://everywhere.sylinko.com/download) — 平台与安装包。",
          "[隐私政策](https://everywhere.sylinko.com/policies/privacy) — 数据控制者与适用法律。",
          "[数据与遥测说明](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md) — 本地存储、屏幕上下文与遥测。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 聊天与助手工具对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 聊天应用与助手并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/everywhere-review-hero-pt.webp",
    "title": "Análise do Everywhere: agente de IA de desktop que lê a janela ativa",
    "seoTitle": "Análise do Everywhere: agente de IA, AGPL-3.0, grátis",
    "intro": "O Everywhere é um agente de IA de desktop da Sylinko Inc. que fica na bandeja do sistema e abre com um atalho. Ele lê a janela ativa, o texto selecionado ou arquivos e funciona com provedores na nuvem ou modelos locais do Ollama. Esta análise cobre plataformas, modelos e limites de privacidade.",
    "metaDescription": "O Everywhere é um agente de IA de desktop AGPL-3.0 para Windows, macOS e Linux que lê a janela ativa sob demanda e se conecta a provedores na nuvem ou ao Ollama. Fontes verificadas.",
    "twitterDescription": "Análise do Everywhere: agente de IA de desktop AGPL-3.0 que lê a janela ativa, com provedores na nuvem ou Ollama local. Fontes verificadas, sem teste prático.",
    "audience": "Pessoas que querem um assistente de IA que veja a janela em que trabalham, que preferem escolher o próprio provedor de modelos e que querem saber quando o conteúdo da tela é lido.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "everywhere review",
    "targetKeywords": [
      "análise everywhere ia",
      "agente de ia de desktop",
      "assistente de ia que vê a tela",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Everywhere é um agente de IA de desktop de código aberto para Windows, macOS e Linux que lê a janela ativa, o texto selecionado ou arquivos quando você o chama.** Tem licença AGPL-3.0, pode usar provedores na nuvem, qualquer endpoint compatível com a OpenAI ou modelos locais do Ollama e, segundo o projeto, o conteúdo da tela só é lido quando você aciona. Esta análise se baseia no repositório, no site e nas notas de dados do projeto, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Everywhere lê minha tela o tempo todo?",
        "answer": "Segundo as notas de dados do projeto, não. O conteúdo da tela, as árvores de interface, as capturas e as seleções de texto só são acessados quando você aciona por atalho, pela barra de seleção ou pela aprovação de uma ferramenta, e não são gravados em segundo plano. A PromptQuorum não inspecionou o tráfego de rede.",
        "bullets": [
          "App AGPL-3.0; listado como grátis, o preço do Everywhere Cloud não foi lido.",
          "Windows 10 ou posterior, macOS Sonoma 14 ou posterior, Linux mantido pela comunidade.",
          "Última versão lida: 0.9.0, publicada em 25 de novembro de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Everywhere",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-everywhere"
      },
      {
        "label": "IA e limites",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Everywhere é um agente de IA de desktop AGPL-3.0 que lê a janela ativa sob demanda e funciona com provedores na nuvem ou modelos locais do Ollama."
          },
          {
            "type": "plain-terms",
            "text": "Você aperta um atalho em qualquer app e o agente vê a janela em que está. Ele pode pesquisar na web, editar arquivos locais, executar comandos de shell e criar arquivos do Office, e por padrão pede aprovação antes de gravar arquivos ou executar comandos."
          }
        ],
        "items": [
          "Licença: AGPL-3.0 para o app, com licença comercial disponível; o SDK de mods é Apache-2.0.",
          "Plataformas: Windows 10 ou posterior, macOS Sonoma 14 ou posterior, Linux (Hyprland recomendado).",
          "Modelos: Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek e outros, qualquer endpoint compatível com a OpenAI ou Ollama local.",
          "Privacidade: o histórico de chat fica armazenado localmente, segundo o projeto; o conteúdo das mensagens vai ao provedor que você escolher, e chamadas ao seu próprio provedor ou ao Ollama não passam pelo Everywhere Cloud.",
          "Última versão lida: 0.9.0, publicada em 25 de novembro de 2026; último commit em 21 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Everywhere",
        "content": [
          "**Baixe o Everywhere pelo site ou pelo GitHub Releases.** As versões incluem um instalador do Windows e um zip portátil, pacotes do macOS para Apple Silicon e Intel e pacotes de Linux .deb, .rpm e .tar.zst."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[everywhere.sylinko.com](https://everywhere.sylinko.com)"
          },
          {
            "Item": "Downloads",
            "Link": "[Everywhere download](https://everywhere.sylinko.com/download)"
          },
          {
            "Item": "Versões",
            "Link": "[Everywhere releases](https://github.com/Sylinko/Everywhere/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Everywhere on GitHub](https://github.com/Sylinko/Everywhere)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Everywhere privacy policy](https://everywhere.sylinko.com/policies/privacy)"
          },
          {
            "Item": "Notas sobre dados e telemetria",
            "Link": "[Data and telemetry reference](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md)"
          }
        ],
        "note": "O suporte a Linux é mantido pela comunidade; a página de download recomenda o Hyprland e diz que o suporte é limitado no X11 e no Plasma, GNOME ou Niri com Wayland."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Everywhere"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Everywhere": "0.9.0"
          },
          {
            "Atributo": "Publicada em",
            "Everywhere": "25 de novembro de 2026"
          },
          {
            "Atributo": "Último commit na main",
            "Everywhere": "21 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Everywhere": "AGPL-3.0 (SDK: Apache-2.0)"
          },
          {
            "Atributo": "Plataforma",
            "Everywhere": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Preço",
            "Everywhere": "Listado como grátis; planos da nuvem não lidos"
          },
          {
            "Atributo": "Feito com",
            "Everywhere": ".NET"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-everywhere",
        "title": "O que o Everywhere faz",
        "content": [
          "**O Everywhere roda na bandeja do sistema e abre por cima do app que você está usando.** Ele lê a janela ativa pela estrutura da interface e por capturas direcionadas, além do texto selecionado e dos arquivos anexados, então você não precisa copiar e colar o contexto.",
          "Além do chat, o README lista pesquisa na web, busca e edição de arquivos locais, comandos de shell, criação de arquivos do Word, Excel e PowerPoint com o OfficeCLI, listas de tarefas, subagentes, tarefas em segundo plano, servidores MCP e skills SKILL.md. No macOS, pode ler e gravar em Lembretes e Calendário.",
          "Mods de terceiros adicionam mecanismos de busca, ferramentas de chat ou temas; o projeto descreve um catálogo de mods e um registro assinado."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**O Everywhere funciona com várias fontes de modelos, e quem trata seus dados depende da sua escolha.** O README cita os provedores abaixo; a PromptQuorum não testou nenhum deles."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Everywhere Cloud",
            "Segundo o projeto": "Gateway oficial; segundo as notas de dados, repasse sem treinamento e sem armazenamento permanente de prompts",
            "Limite": "Preço não lido"
          },
          {
            "Item": "Provedores na nuvem",
            "Segundo o projeto": "OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Moonshot, MiniMax, Z.ai, OpenRouter, SiliconFlow",
            "Limite": "Sua própria chave de API"
          },
          {
            "Item": "Modelos locais",
            "Segundo o projeto": "Ollama ou qualquer endpoint compatível com a OpenAI",
            "Limite": "Requer o Ollama em execução"
          },
          {
            "Item": "Aprovações",
            "Segundo o projeto": "Pergunta antes de gravar arquivos ou executar comandos; acesso total é opcional",
            "Limite": "Ajuste do usuário"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O projeto documenta o que o cliente guarda e envia e afirma que o conteúdo da tela só é lido quando você aciona.** A PromptQuorum leu a política de privacidade e as notas de dados em 22 de dezembro de 2026 e não inspecionou o tráfego de rede."
        ],
        "items": [
          "Chats, prompts, configurações e logs ficam locais; chaves de API e tokens OAuth usam o repositório de credenciais do sistema, segundo as notas de dados.",
          "Requisições ao seu próprio provedor ou ao Ollama vão direto a esse endpoint e não passam pelo Everywhere Cloud, segundo o projeto.",
          "Os relatórios de falha usam o Sentry; podem ser limitados nas configurações, e a variável de ambiente DO_NOT_TRACK=1 desativa toda a telemetria.",
          "Um aviso anônimo diário de atividade pode ser desativado nas configurações.",
          "A política de privacidade nomeia a Sylinko Inc. como controladora dos dados e a lei de Delaware como lei aplicável."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Everywhere x alternativas",
        "content": [
          "Estes assistentes de IA de desktop também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Everywhere",
            "Escolha quando": "Você quer um assistente que leia a janela ativa e atue em arquivos e apps",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            "Ferramenta": "[Witsy](/pt/power-local-llm/witsy-review)",
            "Escolha quando": "Você quer um assistente de desktop com MCP e muitos provedores",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            "Ferramenta": "[Sidekick](/pt/power-local-llm/sidekick-review)",
            "Escolha quando": "Você quer um assistente local-first para macOS",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[DeepChat](/pt/power-local-llm/deepchat-review)",
            "Escolha quando": "Você quer um cliente de chat de desktop com suporte a MCP",
            "Preço": "Grátis; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Everywhere é grátis?",
            "a": "O app é AGPL-3.0 e o site a lista como grátis. O preço do Everywhere Cloud não estava nas páginas lidas pela PromptQuorum, e os provedores de modelos cobram à parte se você usar sua própria chave de API."
          },
          {
            "q": "O Everywhere pode usar modelos locais?",
            "a": "Sim. O README cita o Ollama local e qualquer endpoint compatível com a OpenAI como fontes de modelos. Requisições ao seu próprio endpoint não passam pelo Everywhere Cloud, segundo o projeto."
          },
          {
            "q": "Ele grava minha tela em segundo plano?",
            "a": "As notas de dados do projeto dizem que o conteúdo da tela só é acessado quando você aciona e não é gravado passivamente. A PromptQuorum não verificou isso inspecionando o app."
          },
          {
            "q": "Em quais plataformas o Everywhere roda?",
            "a": "Windows 10 ou posterior, macOS Sonoma 14 ou posterior e Linux. Segundo a página de download, o suporte a Linux é mantido pela comunidade e centrado no Hyprland."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Everywhere serve a quem quer um agente de desktop que veja a janela atual e atue em arquivos e apps, com cliente AGPL-3.0 gratuito e modelos na nuvem ou locais à escolha.",
          "As ressalvas: ele lê o conteúdo da tela, então confira o que está aberto antes de chamá-lo; o preço do Everywhere Cloud não foi lido; o suporte a Linux é limitado; e a PromptQuorum não testou o app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/Sylinko/Everywhere) — README, arquivos de licença e CHANGELOG.",
          "[Versões](https://github.com/Sylinko/Everywhere/releases) — Versão 0.9.0.",
          "[Site](https://everywhere.sylinko.com) — Recursos, plataformas e modelos.",
          "[Download](https://everywhere.sylinko.com/download) — Plataformas e instaladores.",
          "[Política de privacidade](https://everywhere.sylinko.com/policies/privacy) — Controlador dos dados e lei aplicável.",
          "[Referência de dados e telemetria](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md) — Armazenamento local, contexto de tela e telemetria."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Apps de chat e assistentes de IA local, comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat e assistentes lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/everywhere-review-hero-ar.webp",
    "title": "مراجعة Everywhere: وكيل ذكاء اصطناعي لسطح المكتب يقرأ النافذة النشطة",
    "seoTitle": "مراجعة Everywhere: وكيل ذكاء اصطناعي، AGPL-3.0، مجاني",
    "intro": "Everywhere وكيل ذكاء اصطناعي لسطح المكتب من Sylinko Inc. يعمل في صينية النظام ويُفتح باختصار لوحة المفاتيح. يقرأ النافذة النشطة أو النص المحدد أو الملفات، ويعمل مع مزودين سحابيين أو نماذج Ollama المحلية. تغطي هذه المراجعة المنصات والنماذج وحدود الخصوصية.",
    "metaDescription": "Everywhere وكيل ذكاء اصطناعي لسطح المكتب بترخيص AGPL-3.0 لأنظمة Windows وmacOS وLinux، يقرأ النافذة النشطة عند الطلب ويتصل بمزودين سحابيين أو Ollama. المصادر مدققة.",
    "twitterDescription": "مراجعة Everywhere: وكيل ذكاء اصطناعي لسطح المكتب بترخيص AGPL-3.0 يقرأ النافذة النشطة، مع مزودين سحابيين أو Ollama محلي. المصادر مدققة ولم يُختبر عمليًا.",
    "audience": "من يريدون مساعد ذكاء اصطناعي يرى النافذة التي يعملون فيها، ويفضلون اختيار مزود النماذج بأنفسهم، ويريدون معرفة متى يُقرأ محتوى الشاشة.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "everywhere review",
    "targetKeywords": [
      "مراجعة everywhere",
      "وكيل ذكاء اصطناعي لسطح المكتب",
      "مساعد ذكاء اصطناعي يرى الشاشة",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Everywhere وكيل ذكاء اصطناعي مفتوح المصدر لسطح المكتب على Windows وmacOS وLinux، يقرأ النافذة النشطة أو النص المحدد أو الملفات عند استدعائه.** ترخيصه AGPL-3.0، ويمكنه استخدام مزودين سحابيين أو أي نقطة نهاية متوافقة مع OpenAI أو نماذج Ollama المحلية، ووفق المشروع لا يُقرأ محتوى الشاشة إلا عندما تُفعّل ذلك. تستند هذه المراجعة إلى المستودع والموقع وملاحظات البيانات الخاصة بالمشروع، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يقرأ Everywhere شاشتي طوال الوقت؟",
        "answer": "وفق ملاحظات البيانات الخاصة بالمشروع، لا. يُوصَل إلى محتوى الشاشة وأشجار الواجهة ولقطات الشاشة وتحديدات النص فقط عندما تُفعّلها باختصار أو بشريط التحديد أو بالموافقة على أداة، ولا تُسجَّل في الخلفية. لم تفحص PromptQuorum حركة الشبكة.",
        "bullets": [
          "تطبيق AGPL-3.0؛ معلن كتطبيق مجاني، ولم تُقرأ أسعار Everywhere Cloud.",
          "Windows 10 أو أحدث وmacOS Sonoma 14 أو أحدث، وLinux بصيانة المجتمع.",
          "آخر إصدار قُرئ: 0.9.0، نُشر في 25 نوفمبر 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Everywhere",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-everywhere"
      },
      {
        "label": "الذكاء الاصطناعي والحدود",
        "anchor": "ai-and-limits"
      },
      {
        "label": "الخصوصية والحدود",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Everywhere وكيل ذكاء اصطناعي لسطح المكتب بترخيص AGPL-3.0 يقرأ النافذة النشطة عند الطلب ويعمل مع مزودين سحابيين أو نماذج Ollama المحلية."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا في أي تطبيق فيرى الوكيل النافذة التي أنت فيها. يمكنه البحث في الويب وتعديل الملفات المحلية وتشغيل أوامر shell وإنشاء ملفات Office، ويطلب موافقتك افتراضيًا قبل كتابة الملفات أو تنفيذ الأوامر."
          }
        ],
        "items": [
          "الترخيص: AGPL-3.0 للتطبيق مع ترخيص تجاري متاح؛ حزمة SDK للإضافات بترخيص Apache-2.0.",
          "المنصات: Windows 10 أو أحدث وmacOS Sonoma 14 أو أحدث وLinux (يُوصى بـ Hyprland).",
          "النماذج: Everywhere Cloud وOpenAI وAnthropic وGemini وMistral وDeepSeek وغيرها، أو أي نقطة نهاية متوافقة مع OpenAI، أو Ollama محلي.",
          "الخصوصية: يُخزَّن سجل المحادثات محليًا وفق المشروع؛ ويذهب محتوى الرسائل إلى المزود الذي تختاره، والطلبات إلى مزودك الخاص أو Ollama لا تمر عبر Everywhere Cloud.",
          "آخر إصدار قُرئ: 0.9.0، نُشر في 25 نوفمبر 2026؛ وآخر commit في 21 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Everywhere",
        "content": [
          "**نزّل Everywhere من الموقع أو من GitHub Releases.** تتضمن الإصدارات مثبّت Windows وملف zip محمولًا، وحزم macOS لمعالجات Apple Silicon وIntel، وحزم Linux بصيغ .deb و.rpm و.tar.zst."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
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
        "note": "دعم Linux بصيانة المجتمع؛ وتوصي صفحة التنزيل بـ Hyprland وتذكر أن الدعم محدود على X11 وعلى Plasma وGNOME وNiri تحت Wayland."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Everywhere"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Everywhere": "0.9.0"
          },
          {
            "البند": "تاريخ النشر",
            "Everywhere": "25 نوفمبر 2026"
          },
          {
            "البند": "آخر commit على main",
            "Everywhere": "21 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Everywhere": "AGPL-3.0 (SDK: Apache-2.0)"
          },
          {
            "البند": "المنصات",
            "Everywhere": "Windows وmacOS وLinux"
          },
          {
            "البند": "السعر",
            "Everywhere": "معلن كمجاني؛ أسعار السحابة لم تُقرأ"
          },
          {
            "البند": "مبني بـ",
            "Everywhere": ".NET"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-everywhere",
        "title": "ما الذي يفعله Everywhere",
        "content": [
          "**يعمل Everywhere في صينية النظام ويُفتح فوق التطبيق الذي تستخدمه.** يقرأ النافذة النشطة عبر بنية الواجهة ولقطات شاشة موجهة، إضافة إلى النص المحدد والملفات المرفقة، فلا تحتاج إلى نسخ السياق ولصقه.",
          "إلى جانب الدردشة، يذكر README البحث في الويب والبحث في الملفات المحلية وتعديلها وأوامر shell وإنشاء ملفات Word وExcel وPowerPoint عبر OfficeCLI وقوائم المهام والوكلاء الفرعيين والمهام الخلفية وخوادم MCP ومهارات SKILL.md. وعلى macOS يمكنه قراءة التذكيرات والتقويم وكتابتها.",
          "تضيف الإضافات من أطراف ثالثة محركات بحث أو أدوات دردشة أو سمات؛ ويصف المشروع كتالوجًا للإضافات وسجلًا موقّعًا."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**يعمل Everywhere مع عدة مصادر للنماذج، ويعتمد من يعالج بياناتك على اختيارك.** يذكر README المزودين التالين؛ ولم تختبر PromptQuorum أيًا منهم."
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "Everywhere Cloud",
            "ما يذكره المشروع": "بوابة رسمية؛ وفق ملاحظات البيانات تمرير فقط دون تدريب ودون تخزين دائم للمطالبات",
            "الحد": "السعر لم يُقرأ"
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
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**يوثّق المشروع ما يخزّنه العميل وما يرسله، ويقول إن محتوى الشاشة لا يُقرأ إلا عندما تُفعّل ذلك.** قرأت PromptQuorum سياسة الخصوصية وملاحظات البيانات في 22 ديسمبر 2026 ولم تفحص حركة الشبكة."
        ],
        "items": [
          "تُخزَّن المحادثات والمطالبات والإعدادات والسجلات محليًا؛ وتستخدم مفاتيح API ورموز OAuth مخزن بيانات الاعتماد في نظام التشغيل، وفق ملاحظات البيانات.",
          "تذهب الطلبات إلى مزودك الخاص أو Ollama مباشرة إلى تلك النقطة ولا تمر عبر Everywhere Cloud، وفق المشروع.",
          "تستخدم تقارير الأعطال Sentry؛ ويمكن تقييدها من الإعدادات، ويعطّل متغير البيئة DO_NOT_TRACK=1 كل القياس عن بُعد.",
          "يمكن إيقاف إشعار النشاط اليومي المجهول من الإعدادات.",
          "تسمّي سياسة الخصوصية شركة Sylinko Inc. المتحكم في البيانات وقانون ولاية ديلاوير القانون الحاكم."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Everywhere مقابل البدائل",
        "content": [
          "مساعدو الذكاء الاصطناعي التاليون لسطح المكتب موجودون أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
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
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Everywhere مجاني؟",
            "a": "التطبيق بترخيص AGPL-3.0 ويُدرجه الموقع كتطبيق مجاني. لم تكن أسعار Everywhere Cloud في الصفحات التي قرأتها PromptQuorum، ويحاسب مزودو النماذج بشكل منفصل إذا استخدمت مفتاح API الخاص بك."
          },
          {
            "q": "هل يستطيع Everywhere استخدام نماذج محلية؟",
            "a": "نعم. يذكر README نموذج Ollama المحلي وأي نقطة نهاية متوافقة مع OpenAI كمصادر للنماذج. والطلبات إلى نقطتك الخاصة لا تمر عبر Everywhere Cloud، وفق المشروع."
          },
          {
            "q": "هل يسجّل شاشتي في الخلفية؟",
            "a": "تقول ملاحظات البيانات الخاصة بالمشروع إن محتوى الشاشة لا يُجلب إلا عندما تُفعّل ذلك ولا يُسجَّل بشكل سلبي. ولم تتحقق PromptQuorum من ذلك بفحص التطبيق."
          },
          {
            "q": "على أي منصات يعمل Everywhere؟",
            "a": "Windows 10 أو أحدث وmacOS Sonoma 14 أو أحدث وLinux. وفق صفحة التنزيل، دعم Linux بصيانة المجتمع ويتمحور حول Hyprland."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Everywhere من يريدون وكيل سطح مكتب يرى النافذة الحالية ويتعامل مع الملفات والتطبيقات، بعميل AGPL-3.0 مجاني وخيار بين النماذج السحابية والمحلية.",
          "التحفظات: يقرأ محتوى الشاشة، فتحقق مما هو مفتوح قبل استدعائه؛ لم تُقرأ أسعار Everywhere Cloud؛ دعم Linux محدود؛ ولم تختبر PromptQuorum التطبيق."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/Sylinko/Everywhere) — README وملفات الترخيص وCHANGELOG.",
          "[الإصدارات](https://github.com/Sylinko/Everywhere/releases) — الإصدار 0.9.0.",
          "[الموقع](https://everywhere.sylinko.com) — الميزات والمنصات والنماذج.",
          "[التنزيل](https://everywhere.sylinko.com/download) — المنصات وحزم التثبيت.",
          "[سياسة الخصوصية](https://everywhere.sylinko.com/policies/privacy) — المتحكم في البيانات والقانون الحاكم.",
          "[مرجع البيانات والقياس عن بُعد](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md) — التخزين المحلي وسياق الشاشة والقياس عن بُعد."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة تطبيقات الدردشة والمساعدين بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات الدردشة والمساعدون جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/everywhere-review-hero-ko.webp",
    "title": "Everywhere 리뷰: 활성 창을 읽는 데스크톱 AI 에이전트",
    "seoTitle": "Everywhere 리뷰: 데스크톱 AI 에이전트, AGPL-3.0, 무료",
    "intro": "Everywhere는 Sylinko Inc.의 데스크톱 AI 에이전트로, 시스템 트레이에 상주하며 단축키로 엽니다. 활성 창, 선택한 텍스트, 파일을 읽고 클라우드 제공업체나 로컬 Ollama 모델과 함께 동작합니다. 이 리뷰는 플랫폼, 모델, 개인정보 한계를 다룹니다.",
    "metaDescription": "Everywhere는 Windows, macOS, Linux용 AGPL-3.0 데스크톱 AI 에이전트로, 필요할 때 활성 창을 읽고 클라우드 제공업체나 Ollama에 연결합니다. 출처 확인 완료.",
    "twitterDescription": "Everywhere 리뷰: 활성 창을 읽는 AGPL-3.0 데스크톱 AI 에이전트. 클라우드 또는 로컬 Ollama 지원. 출처 확인, 직접 테스트하지 않음.",
    "audience": "지금 작업 중인 창을 볼 수 있는 AI 어시스턴트를 원하고, 모델 제공업체를 직접 고르고 싶으며, 화면 내용이 언제 읽히는지 알고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "everywhere review",
    "targetKeywords": [
      "everywhere ai 리뷰",
      "데스크톱 ai 에이전트",
      "화면을 보는 ai 어시스턴트",
      "everywhere ollama",
      "everywhere sylinko"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Everywhere는 호출했을 때 활성 창, 선택한 텍스트, 파일을 읽는 Windows, macOS, Linux용 오픈소스 데스크톱 AI 에이전트입니다.** 라이선스는 AGPL-3.0이며 클라우드 제공업체, OpenAI 호환 엔드포인트, 로컬 Ollama 모델을 쓸 수 있고, 프로젝트에 따르면 화면 내용은 사용자가 실행할 때만 읽습니다. 이 리뷰는 저장소, 웹사이트, 프로젝트의 데이터 안내를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Everywhere는 화면을 항상 읽나요?",
        "answer": "프로젝트의 데이터 안내에 따르면 그렇지 않습니다. 화면 내용, UI 트리, 스크린샷, 텍스트 선택은 단축키, 선택 도구 모음, 도구 승인으로 사용자가 실행할 때만 가져오며 백그라운드에서 기록하지 않습니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.",
        "bullets": [
          "AGPL-3.0 앱이며 무료로 표시되어 있습니다. Everywhere Cloud 요금은 확인하지 못했습니다.",
          "Windows 10 이상, macOS Sonoma 14 이상, Linux는 커뮤니티가 관리합니다.",
          "확인한 최신 릴리스: 0.9.0, 2026년 11월 25일 공개."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Everywhere 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-everywhere"
      },
      {
        "label": "AI와 한계",
        "anchor": "ai-and-limits"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Everywhere는 필요할 때 활성 창을 읽는 AGPL-3.0 데스크톱 AI 에이전트로, 클라우드 제공업체나 로컬 Ollama 모델과 함께 동작합니다."
          },
          {
            "type": "plain-terms",
            "text": "어떤 앱에서든 단축키를 누르면 에이전트가 지금 있는 창을 봅니다. 웹 검색, 로컬 파일 편집, 셸 명령 실행, Office 파일 생성이 가능하며 기본 설정에서는 파일을 쓰거나 명령을 실행하기 전에 승인을 요청합니다."
          }
        ],
        "items": [
          "라이선스: 앱은 AGPL-3.0이며 상용 라이선스도 제공합니다. 모드 SDK는 Apache-2.0입니다.",
          "플랫폼: Windows 10 이상, macOS Sonoma 14 이상, Linux(Hyprland 권장).",
          "모델: Everywhere Cloud, OpenAI, Anthropic, Gemini, Mistral, DeepSeek 등, OpenAI 호환 엔드포인트, 로컬 Ollama.",
          "개인정보: 프로젝트에 따르면 채팅 기록은 로컬에 저장됩니다. 메시지 내용은 선택한 제공업체로 전송되며, 직접 설정한 제공업체나 Ollama로 가는 요청은 Everywhere Cloud를 거치지 않습니다.",
          "확인한 최신 릴리스: 0.9.0(2026년 11월 25일 공개), 마지막 커밋은 2026년 12월 21일."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Everywhere 받기",
        "content": [
          "**Everywhere는 웹사이트나 GitHub Releases에서 내려받을 수 있습니다.** 릴리스에는 Windows 설치 프로그램과 포터블 zip, Apple Silicon과 Intel용 macOS 패키지, Linux용 .deb, .rpm, .tar.zst 패키지가 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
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
        "note": "Linux 지원은 커뮤니티가 관리하며, 다운로드 페이지는 Hyprland를 권장하고 X11과 Wayland의 Plasma, GNOME, Niri에서는 지원이 제한적이라고 안내합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Everywhere"
        ],
        "rows": [
          {
            "항목": "버전",
            "Everywhere": "0.9.0"
          },
          {
            "항목": "공개일",
            "Everywhere": "2026년 11월 25일"
          },
          {
            "항목": "main 마지막 커밋",
            "Everywhere": "2026년 12월 21일"
          },
          {
            "항목": "라이선스",
            "Everywhere": "AGPL-3.0(SDK: Apache-2.0)"
          },
          {
            "항목": "플랫폼",
            "Everywhere": "Windows, macOS, Linux"
          },
          {
            "항목": "가격",
            "Everywhere": "무료로 표시, 클라우드 요금 미확인"
          },
          {
            "항목": "개발 기술",
            "Everywhere": ".NET"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-everywhere",
        "title": "Everywhere가 하는 일",
        "content": [
          "**Everywhere는 시스템 트레이에서 실행되며 사용 중인 앱 위에 열립니다.** UI 구조와 대상을 좁힌 스크린샷으로 활성 창을 읽고, 선택한 텍스트와 첨부 파일도 다루므로 맥락을 복사해 붙여 넣을 필요가 없습니다.",
          "채팅 외에도 README에는 웹 검색, 로컬 파일 검색·편집, 셸 명령, OfficeCLI를 통한 Word·Excel·PowerPoint 생성, 할 일 목록, 서브에이전트, 백그라운드 작업, MCP 서버, SKILL.md 스킬이 나옵니다. macOS에서는 미리 알림과 캘린더를 읽고 쓸 수 있습니다.",
          "서드파티 모드로 검색 엔진, 채팅 도구, 테마를 추가할 수 있으며, 프로젝트는 모드 카탈로그와 서명된 레지스트리를 설명합니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**Everywhere는 여러 모델 소스를 지원하며, 누가 데이터를 처리하는지는 선택에 달려 있습니다.** README는 아래 제공업체를 언급하며 PromptQuorum은 그중 어느 것도 테스트하지 않았습니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "Everywhere Cloud",
            "프로젝트 설명": "공식 게이트웨이. 데이터 안내에 따르면 중계만 하며 학습이나 프롬프트 영구 저장은 없음",
            "한계": "요금 미확인"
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
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트는 클라이언트가 저장하고 보내는 내용을 문서화했으며, 화면 내용은 사용자가 실행할 때만 읽는다고 밝힙니다.** PromptQuorum은 2026년 12월 22일에 개인정보 처리방침과 데이터 안내를 읽었고 네트워크 트래픽은 검사하지 않았습니다."
        ],
        "items": [
          "데이터 안내에 따르면 채팅, 프롬프트, 설정, 로그는 로컬에 저장되며 API 키와 OAuth 토큰은 운영체제의 자격 증명 저장소를 사용합니다.",
          "프로젝트에 따르면 직접 설정한 제공업체나 Ollama로 가는 요청은 해당 엔드포인트로 바로 가며 Everywhere Cloud를 거치지 않습니다.",
          "충돌 보고에는 Sentry를 사용합니다. 설정에서 제한할 수 있으며 환경 변수 DO_NOT_TRACK=1로 모든 텔레메트리를 끌 수 있습니다.",
          "익명 일일 활동 신호는 설정에서 끌 수 있습니다.",
          "개인정보 처리방침은 Sylinko Inc.를 데이터 관리자로, 델라웨어주 법을 준거법으로 명시합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Everywhere와 대안 비교",
        "content": [
          "다음 데스크톱 AI 어시스턴트도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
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
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Everywhere는 무료인가요?",
            "a": "앱은 AGPL-3.0이며 웹사이트의 무료로 표시되어 있습니다. Everywhere Cloud 요금은 PromptQuorum이 읽은 페이지에 없었고, 본인 API 키를 쓰면 모델 제공업체가 별도로 청구합니다."
          },
          {
            "q": "로컬 모델을 쓸 수 있나요?",
            "a": "네. README는 로컬 Ollama와 OpenAI 호환 엔드포인트를 모델 소스로 언급합니다. 프로젝트에 따르면 직접 설정한 엔드포인트로 가는 요청은 Everywhere Cloud를 거치지 않습니다."
          },
          {
            "q": "백그라운드에서 화면을 기록하나요?",
            "a": "프로젝트의 데이터 안내는 화면 내용을 사용자가 실행할 때만 가져오며 수동으로 기록하지 않는다고 밝힙니다. PromptQuorum은 앱을 검사해 이를 확인하지는 않았습니다."
          },
          {
            "q": "어떤 플랫폼에서 실행되나요?",
            "a": "Windows 10 이상, macOS Sonoma 14 이상, Linux입니다. 다운로드 페이지에 따르면 Linux 지원은 커뮤니티가 관리하며 Hyprland 중심입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Everywhere는 현재 창을 보고 파일과 앱을 다룰 수 있는 데스크톱 에이전트를 원하며, 무료 AGPL-3.0 클라이언트로 클라우드와 로컬 모델 중에서 고르고 싶은 사용자에게 맞습니다.",
          "유의할 점: 화면 내용을 읽으므로 호출하기 전에 열려 있는 내용을 확인하세요. Everywhere Cloud 요금은 확인하지 못했고, Linux 지원은 제한적이며, PromptQuorum은 앱을 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/Sylinko/Everywhere) — README, 라이선스 파일, CHANGELOG.",
          "[릴리스](https://github.com/Sylinko/Everywhere/releases) — 버전 0.9.0.",
          "[웹사이트](https://everywhere.sylinko.com) — 기능, 플랫폼, 모델.",
          "[다운로드](https://everywhere.sylinko.com/download) — 플랫폼과 설치 파일.",
          "[개인정보 처리방침](https://everywhere.sylinko.com/policies/privacy) — 데이터 관리자와 준거법.",
          "[데이터·텔레메트리 안내](https://github.com/Sylinko/Everywhere/blob/main/DATA_AND_PRIVACY.md) — 로컬 저장, 화면 컨텍스트, 텔레메트리."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 채팅·어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅 앱과 어시스턴트를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
