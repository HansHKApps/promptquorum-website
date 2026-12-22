// LobsterAI Review: desktop AI agent for files, Office documents and chat apps
// Slug: lobsterai-review
// Facts read 2026-12-22 from the netease-youdao/LobsterAI README and releases (GitHub API), lobsterai.youdao.com (incl. /about and /en) and the LobsterAI service agreement. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 2026.12.22 published 2026-12-22).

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
    "heroImage": "/images/lobsterai-review-hero-en.webp",
    "title": "LobsterAI Review: Desktop AI Agent for Files and Tasks",
    "seoTitle": "LobsterAI Review: Local AI Desktop Agent for Files",
    "intro": "LobsterAI is an open-source desktop AI agent from NetEase Youdao. It edits Office documents, controls a browser and the computer, runs scheduled tasks and answers in chat apps such as WeChat, Feishu and Telegram. It can use built-in models after sign-in or your own models through Ollama and LM Studio. This review covers installation, local model setup, data handling and alternatives.",
    "metaDescription": "LobsterAI is an MIT desktop AI agent for Office files, browser tasks and chat apps. Local models via Ollama or LM Studio; install, privacy, sources.",
    "twitterDescription": "LobsterAI review: a desktop AI agent that can use local models through Ollama or LM Studio. Sources checked, not hands-on tested.",
    "audience": "People who want a desktop agent that works on files and Office documents and can reach chat apps, and who can accept an app from a company based in China.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lobsterai review",
    "targetKeywords": [
      "lobsterai review",
      "lobsterai ollama",
      "lobsterai local models",
      "lobsterai desktop agent",
      "netease youdao ai agent"
    ],
    "current_models_mentioned": [
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LobsterAI is an MIT-licensed desktop agent for macOS and Windows that works on your files and can use local models through Ollama or LM Studio.** It also offers built-in models after sign-in, and web search, connectors and phone sync still use the network. This review is based on the repository and website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can LobsterAI run with local models only?",
        "answer": "The model configuration guide lists local presets for Ollama and LM Studio, so a local model can power the agent; web search, connectors and sync still use the network when you turn them on.",
        "bullets": [
          "MIT licence; desktop installers for macOS 13 or newer and Windows 10 or 11.",
          "Local presets: Ollama at `http://localhost:11434/v1`, LM Studio at `http://localhost:1234/v1`.",
          "Telemetry is off by default; connecting a phone enables cloud sync."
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
        "label": "Get LobsterAI",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is"
      },
      {
        "label": "Local Model Setup",
        "anchor": "local-setup"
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
            "text": "LobsterAI is an open-source desktop AI agent that edits Office files, uses a browser and the computer, and answers in chat apps."
          },
          {
            "type": "plain-terms",
            "text": "You install it, pick built-in or your own models and give it tasks; it works on your files and can run them on a schedule."
          }
        ],
        "items": [
          "Built on the bundled DeepSeek Harness; permission presets control how much it may do.",
          "Memory is kept as local Markdown files; MCP, plugins and multiple agents are supported.",
          "Channels include WeChat, WeCom, DingTalk, Feishu or Lark, QQ, Telegram and Discord.",
          "Release 2026.12.22 was published on 22 December 2026.",
          "The built-in models need a sign-in; new users get a promotion of 1,000 credits for 0.01 yuan (CNY)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get LobsterAI",
        "content": [
          "**Download the macOS or Windows installer from the website or the GitHub releases page and sign in or add your own model.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[lobsterai.youdao.com](https://lobsterai.youdao.com/en)"
          },
          {
            "Item": "Download (macOS, Windows)",
            "Link": "[LobsterAI releases on GitHub](https://github.com/netease-youdao/LobsterAI/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[LobsterAI on GitHub](https://github.com/netease-youdao/LobsterAI)"
          },
          {
            "Item": "About page",
            "Link": "[About LobsterAI](https://lobsterai.youdao.com/about)"
          },
          {
            "Item": "Service agreement",
            "Link": "[Service agreement (Chinese)](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html)"
          }
        ],
        "note": "The 2026.12.22 release lists macOS (Apple silicon and Intel) disk images and a Windows x64 installer with SHA256 checksums. The README names macOS 13 or newer and Windows 10 or 11 (x64). The site has an English version; iOS, Android and HarmonyOS companion apps are listed for the mainland China stores. A fixed hardware minimum was not found; the model you run decides."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "LobsterAI"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "LobsterAI": "2026.12.22"
          },
          {
            "Attribute": "Last updated",
            "LobsterAI": "22 December 2026"
          },
          {
            "Attribute": "Licence",
            "LobsterAI": "MIT"
          },
          {
            "Attribute": "Platform",
            "LobsterAI": "macOS, Windows"
          },
          {
            "Attribute": "Local models",
            "LobsterAI": "Ollama, LM Studio, OpenAI-compatible APIs"
          },
          {
            "Attribute": "Price",
            "LobsterAI": "Free app; built-in models need credits"
          },
          {
            "Attribute": "Company",
            "LobsterAI": "NetEase Youdao (Hangzhou) / NetEase (Beijing)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What LobsterAI Does",
        "content": [
          "**LobsterAI is a desktop agent that works on your computer rather than only answering in a chat window.** It can edit Word, Excel and PowerPoint files live, browse the web, operate the computer and run scheduled tasks.",
          "Several agents can run in parallel, extended by MCP servers and plugins; permission presets limit what each may do.",
          "You can message it from chat apps (WeChat, WeCom, DingTalk, Feishu or Lark, QQ, Telegram, Discord) or from a companion phone app."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Local Model Setup",
        "content": [
          "**Add a local model in the model settings by choosing the Ollama or LM Studio preset.** Built-in models need a sign-in; your own keys and endpoints do not."
        ],
        "columns": [
          "Option",
          "Endpoint or requirement"
        ],
        "rows": [
          {
            "Option": "Ollama (local)",
            "Endpoint or requirement": "`http://localhost:11434/v1`"
          },
          {
            "Option": "LM Studio (local)",
            "Endpoint or requirement": "`http://localhost:1234/v1`"
          },
          {
            "Option": "OpenAI-compatible API",
            "Endpoint or requirement": "Your own base URL and API key"
          },
          {
            "Option": "Built-in models",
            "Endpoint or requirement": "Sign-in; credits or subscription"
          },
          {
            "Option": "Web search / connectors",
            "Endpoint or requirement": "Use the network even with a local model"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**With a local model your prompts stay on your machine; sign-in, built-in models, web search, connectors and phone sync use the network.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The README says telemetry is disabled by default, and memory is stored as local Markdown files.",
          "Connecting a phone enables cloud sync, as the project describes.",
          "Built-in models run after sign-in under the service agreement of NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd., effective 2026-03-24; read it before relying on them.",
          "The about page gives a NetEase Beijing company address; the service agreement is in Chinese.",
          "Browser and computer control can act on your accounts and files: choose a restrictive permission preset first."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LobsterAI vs. Alternatives",
        "content": [
          "These are also desktop agents."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "LobsterAI",
            "Pick it when": "You want an agent that works on Office files and chat apps",
            "Price": "Free app; credits for built-in models"
          },
          {
            "Tool": "[QwenPaw](/power-local-llm/qwenpaw-review)",
            "Pick it when": "You want a self-hosted assistant with memory and chat channels",
            "Price": "Free"
          },
          {
            "Tool": "[Halo](/power-local-llm/halo-review)",
            "Pick it when": "You want a desktop workstation with agents, a browser and Office documents",
            "Price": "Free"
          },
          {
            "Tool": "[Atomic Bot](/power-local-llm/atomic-bot-review)",
            "Pick it when": "You want a desktop and cloud coworker built on OpenClaw",
            "Price": "Free to run locally, paid hosted plans"
          },
          {
            "Tool": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a self-improving agent with persistent memory",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is LobsterAI free?",
            "a": "The app is MIT-licensed and free. The built-in models run on credits or a subscription after sign-in; local and own-key models do not use them."
          },
          {
            "q": "Which systems does it run on?",
            "a": "macOS 13 or newer and Windows 10 or 11 (x64). iOS, Android and HarmonyOS companion apps exist for remote control."
          },
          {
            "q": "Does it support MCP?",
            "a": "Yes, the README lists MCP support next to plugins and multi-agent work."
          },
          {
            "q": "Where is the company based?",
            "a": "The about page shows a NetEase Beijing address, and the service agreement names NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "LobsterAI suits people who want an open-source desktop agent that works on Office files and chat apps and can use Ollama or LM Studio models, and who accept software from a company based in China.",
          "The reservations: built-in models need a sign-in, web search and sync use the network, the service agreement is in Chinese and PromptQuorum did not test it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/netease-youdao/LobsterAI#readme) — features, platforms, models, telemetry.",
          "[Releases](https://github.com/netease-youdao/LobsterAI/releases) — release 2026.12.22 and installers.",
          "[Website](https://lobsterai.youdao.com/en) — product page and downloads.",
          "[About page](https://lobsterai.youdao.com/about) — company address.",
          "[Service agreement](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html) — terms for built-in models."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[QwenPaw Review](/power-local-llm/qwenpaw-review) — a self-hosted personal assistant.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime LobsterAI can use.",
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
    "heroImage": "/images/lobsterai-review-hero-de.webp",
    "title": "LobsterAI Test: Desktop-KI-Agent für Dateien und Aufgaben",
    "seoTitle": "LobsterAI Test: Desktop-Agent mit lokaler KI für Dateien",
    "intro": "LobsterAI ist ein quelloffener Desktop-KI-Agent von NetEase Youdao. Er bearbeitet Office-Dokumente, steuert einen Browser und den Computer, führt geplante Aufgaben aus und antwortet in Chat-Apps wie WeChat, Feishu und Telegram. Er nutzt eingebaute Modelle nach der Anmeldung oder eigene Modelle über Ollama und LM Studio. Dieser Test behandelt Installation, lokale Modelle, Datenverarbeitung und Alternativen.",
    "metaDescription": "LobsterAI: Desktop-KI-Agent (MIT) für Office-Dateien, Browser und Chat-Apps. Lokale Modelle über Ollama oder LM Studio; Installation, Datenschutz.",
    "twitterDescription": "LobsterAI im Test: Desktop-KI-Agent, der lokale Modelle über Ollama oder LM Studio nutzen kann. Quellen geprüft, nicht selbst getestet.",
    "audience": "Menschen, die einen Desktop-Agenten für Dateien und Office-Dokumente mit Zugang über Chat-Apps wollen und Software eines Unternehmens aus China akzeptieren.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lobsterai review",
    "targetKeywords": [
      "lobsterai test",
      "lobsterai ollama",
      "lobsterai lokale modelle",
      "lobsterai desktop agent",
      "netease youdao ki agent"
    ],
    "current_models_mentioned": [
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LobsterAI ist ein Desktop-Agent für macOS und Windows unter MIT-Lizenz, der mit Ihren Dateien arbeitet und lokale Modelle über Ollama oder LM Studio nutzen kann.** Nach der Anmeldung gibt es auch eingebaute Modelle; Websuche, Konnektoren und Handy-Sync nutzen weiterhin das Netz. Dieser Test stützt sich auf Repository und Website, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft LobsterAI nur mit lokalen Modellen?",
        "answer": "Die Anleitung zur Modellkonfiguration nennt lokale Voreinstellungen für Ollama und LM Studio, ein lokales Modell kann den Agenten also antreiben; Websuche, Konnektoren und Sync nutzen weiterhin das Netz, wenn Sie sie einschalten.",
        "bullets": [
          "MIT-Lizenz; Desktop-Installer für macOS 13 oder neuer und Windows 10 oder 11.",
          "Lokale Voreinstellungen: Ollama unter `http://localhost:11434/v1`, LM Studio unter `http://localhost:1234/v1`.",
          "Telemetrie ist standardmäßig aus; das Verbinden eines Handys aktiviert die Cloud-Synchronisierung."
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
        "label": "LobsterAI holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is"
      },
      {
        "label": "Lokales Modell einrichten",
        "anchor": "local-setup"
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
            "text": "LobsterAI ist ein quelloffener Desktop-KI-Agent, der Office-Dateien bearbeitet, Browser und Computer nutzt und in Chat-Apps antwortet."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren ihn, wählen eingebaute oder eigene Modelle und geben ihm Aufgaben; er arbeitet an Ihren Dateien und kann sie nach Zeitplan ausführen."
          }
        ],
        "items": [
          "Basiert auf dem mitgelieferten DeepSeek Harness; Berechtigungsvorlagen steuern, wie viel er darf.",
          "Das Gedächtnis liegt als lokale Markdown-Dateien; MCP, Plugins und mehrere Agenten werden unterstützt.",
          "Kanäle sind unter anderem WeChat, WeCom, DingTalk, Feishu oder Lark, QQ, Telegram und Discord.",
          "Das Release 2026.12.22 erschien am 22. Dezember 2026.",
          "Die eingebauten Modelle brauchen eine Anmeldung; neue Nutzer erhalten eine Aktion mit 1.000 Credits für 0,01 Yuan (CNY)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LobsterAI herunterladen",
        "content": [
          "**Laden Sie den Installer für macOS oder Windows von der Website oder der GitHub-Release-Seite und melden Sie sich an oder tragen Sie ein eigenes Modell ein.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[lobsterai.youdao.com](https://lobsterai.youdao.com/en)"
          },
          {
            "Angebot": "Download (macOS, Windows)",
            "Link": "[LobsterAI-Releases auf GitHub](https://github.com/netease-youdao/LobsterAI/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[LobsterAI auf GitHub](https://github.com/netease-youdao/LobsterAI)"
          },
          {
            "Angebot": "Über-Seite",
            "Link": "[Über LobsterAI](https://lobsterai.youdao.com/about)"
          },
          {
            "Angebot": "Servicevereinbarung",
            "Link": "[Servicevereinbarung (Chinesisch)](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html)"
          }
        ],
        "note": "Das Release 2026.12.22 listet macOS-Abbilder (Apple Silicon und Intel) und einen Windows-x64-Installer mit SHA256-Prüfsummen. Das README nennt macOS 13 oder neuer und Windows 10 oder 11 (x64). Die Website gibt es auf Englisch; Begleit-Apps für iOS, Android und HarmonyOS sind in den Stores des chinesischen Festlands aufgeführt. Eine feste Hardware-Mindestanforderung war nicht zu finden; das gewählte Modell entscheidet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "LobsterAI"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "LobsterAI": "2026.12.22"
          },
          {
            "Merkmal": "Letztes Update",
            "LobsterAI": "22. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "LobsterAI": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "LobsterAI": "macOS, Windows"
          },
          {
            "Merkmal": "Lokale Modelle",
            "LobsterAI": "Ollama, LM Studio, OpenAI-kompatible APIs"
          },
          {
            "Merkmal": "Preis",
            "LobsterAI": "Kostenlose App; eingebaute Modelle über Credits"
          },
          {
            "Merkmal": "Firma",
            "LobsterAI": "NetEase Youdao (Hangzhou) / NetEase (Peking)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was LobsterAI macht",
        "content": [
          "**LobsterAI ist ein Desktop-Agent, der auf Ihrem Computer arbeitet, statt nur in einem Chatfenster zu antworten.** Er kann Word-, Excel- und PowerPoint-Dateien live bearbeiten, im Web surfen, den Computer bedienen und geplante Aufgaben ausführen.",
          "Mehrere Agenten können parallel laufen, erweitert durch MCP-Server und Plugins; Berechtigungsvorlagen begrenzen, was jeder darf.",
          "Sie können ihn aus Chat-Apps (WeChat, WeCom, DingTalk, Feishu oder Lark, QQ, Telegram, Discord) oder über eine Begleit-App am Handy ansprechen."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Lokales Modell einrichten",
        "content": [
          "**Tragen Sie ein lokales Modell in den Modelleinstellungen ein, indem Sie die Voreinstellung für Ollama oder LM Studio wählen.** Eingebaute Modelle brauchen eine Anmeldung; eigene Schlüssel und Endpunkte nicht."
        ],
        "columns": [
          "Option",
          "Endpunkt oder Voraussetzung"
        ],
        "rows": [
          {
            "Option": "Ollama (lokal)",
            "Endpunkt oder Voraussetzung": "`http://localhost:11434/v1`"
          },
          {
            "Option": "LM Studio (lokal)",
            "Endpunkt oder Voraussetzung": "`http://localhost:1234/v1`"
          },
          {
            "Option": "OpenAI-kompatible API",
            "Endpunkt oder Voraussetzung": "Eigene Basis-URL und eigener API-Schlüssel"
          },
          {
            "Option": "Eingebaute Modelle",
            "Endpunkt oder Voraussetzung": "Anmeldung; Credits oder Abo"
          },
          {
            "Option": "Websuche / Konnektoren",
            "Endpunkt oder Voraussetzung": "Nutzen das Netz, auch mit lokalem Modell"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Mit einem lokalen Modell bleiben Ihre Prompts auf Ihrem Rechner; Anmeldung, eingebaute Modelle, Websuche, Konnektoren und Handy-Sync nutzen das Netz.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Laut README ist die Telemetrie standardmäßig deaktiviert, und das Gedächtnis liegt als lokale Markdown-Dateien.",
          "Das Verbinden eines Handys aktiviert laut Projekt die Cloud-Synchronisierung.",
          "Eingebaute Modelle laufen nach der Anmeldung unter der Servicevereinbarung der NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd. (gültig ab 2026-03-24); lesen Sie sie, bevor Sie sich darauf verlassen.",
          "Die Über-Seite nennt eine Firmenadresse von NetEase in Peking; die Servicevereinbarung ist auf Chinesisch.",
          "Browser- und Computersteuerung kann auf Ihre Konten und Dateien zugreifen: Wählen Sie zuerst eine restriktive Berechtigungsvorlage."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LobsterAI im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge sind Desktop-Agenten."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "LobsterAI",
            "Sinnvoll, wenn": "Sie einen Agenten für Office-Dateien und Chat-Apps wollen",
            "Preis": "Kostenlose App; Credits für eingebaute Modelle"
          },
          {
            "Werkzeug": "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            "Sinnvoll, wenn": "Sie einen selbst gehosteten Assistenten mit Gedächtnis und Chat-Kanälen wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Halo](/de/power-local-llm/halo-review)",
            "Sinnvoll, wenn": "Sie eine Desktop-Arbeitsstation mit Agenten, Browser und Office-Dokumenten wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Atomic Bot](/de/power-local-llm/atomic-bot-review)",
            "Sinnvoll, wenn": "Sie einen Desktop- und Cloud-Kollegen auf Basis von OpenClaw wollen",
            "Preis": "Lokal kostenlos, gehostete Tarife kostenpflichtig"
          },
          {
            "Werkzeug": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Sinnvoll, wenn": "Sie einen selbstverbessernden Agenten mit dauerhaftem Gedächtnis wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist LobsterAI kostenlos?",
            "a": "Die App steht unter MIT-Lizenz und ist kostenlos. Die eingebauten Modelle laufen nach der Anmeldung über Credits oder ein Abo; lokale Modelle und eigene Schlüssel brauchen sie nicht."
          },
          {
            "q": "Auf welchen Systemen läuft es?",
            "a": "macOS 13 oder neuer und Windows 10 oder 11 (x64). Für die Fernsteuerung gibt es Begleit-Apps für iOS, Android und HarmonyOS."
          },
          {
            "q": "Unterstützt es MCP?",
            "a": "Ja, das README nennt MCP-Unterstützung neben Plugins und Multi-Agent-Arbeit."
          },
          {
            "q": "Wo sitzt das Unternehmen?",
            "a": "Die Über-Seite zeigt eine Adresse von NetEase in Peking, und die Servicevereinbarung nennt die NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "LobsterAI passt zu Menschen, die einen quelloffenen Desktop-Agenten für Office-Dateien und Chat-Apps wollen, der Modelle über Ollama oder LM Studio nutzen kann, und die Software eines Unternehmens aus China akzeptieren.",
          "Die Vorbehalte: Eingebaute Modelle brauchen eine Anmeldung, Websuche und Sync nutzen das Netz, die Servicevereinbarung ist auf Chinesisch und PromptQuorum hat die App nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/netease-youdao/LobsterAI#readme) — Funktionen, Plattformen, Modelle, Telemetrie.",
          "[Releases](https://github.com/netease-youdao/LobsterAI/releases) — Release 2026.12.22 und Installer.",
          "[Website](https://lobsterai.youdao.com/en) — Produktseite und Downloads.",
          "[Über-Seite](https://lobsterai.youdao.com/about) — Firmenadresse.",
          "[Servicevereinbarung](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html) — Bedingungen für eingebaute Modelle."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[QwenPaw Test](/de/power-local-llm/qwenpaw-review) — ein selbst gehosteter persönlicher Assistent.",
          "[Ollama Test](/de/power-local-llm/ollama-review) — eine Laufzeit, die LobsterAI nutzen kann.",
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
    "heroImage": "/images/lobsterai-review-hero-es.webp",
    "title": "Reseña de LobsterAI: agente de IA de escritorio para archivos",
    "seoTitle": "Reseña de LobsterAI: agente de IA local para archivos",
    "intro": "LobsterAI es un agente de IA de escritorio de código abierto de NetEase Youdao. Edita documentos de Office, controla un navegador y el ordenador, ejecuta tareas programadas y responde en apps de chat como WeChat, Feishu y Telegram. Puede usar modelos integrados tras iniciar sesión o los tuyos mediante Ollama y LM Studio. Esta reseña cubre instalación, modelos locales, tratamiento de datos y alternativas.",
    "metaDescription": "LobsterAI es un agente de IA de escritorio (MIT) para Office, navegador y apps de chat. Modelos locales con Ollama o LM Studio; instalación y privacidad.",
    "twitterDescription": "Reseña de LobsterAI: agente de IA de escritorio que puede usar modelos locales con Ollama o LM Studio. Fuentes revisadas, sin pruebas propias.",
    "audience": "Personas que quieren un agente de escritorio que trabaje con archivos y documentos de Office y llegue a apps de chat, y que aceptan software de una empresa con sede en China.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lobsterai review",
    "targetKeywords": [
      "reseña lobsterai",
      "lobsterai ollama",
      "lobsterai modelos locales",
      "lobsterai agente de escritorio",
      "agente de ia netease youdao"
    ],
    "current_models_mentioned": [
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LobsterAI es un agente de escritorio con licencia MIT para macOS y Windows que trabaja con tus archivos y puede usar modelos locales con Ollama o LM Studio.** También ofrece modelos integrados tras iniciar sesión, y la búsqueda web, los conectores y la sincronización del móvil siguen usando la red. Esta reseña se basa en el repositorio y el sitio web, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿LobsterAI funciona solo con modelos locales?",
        "answer": "La guía de configuración de modelos incluye ajustes preestablecidos locales para Ollama y LM Studio, así que un modelo local puede mover el agente; la búsqueda web, los conectores y la sincronización siguen usando la red si los activas.",
        "bullets": [
          "Licencia MIT; instaladores de escritorio para macOS 13 o posterior y Windows 10 u 11.",
          "Ajustes locales: Ollama en `http://localhost:11434/v1`, LM Studio en `http://localhost:1234/v1`.",
          "La telemetría está desactivada por defecto; conectar un móvil activa la sincronización en la nube."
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
        "label": "Obtener LobsterAI",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is"
      },
      {
        "label": "Modelo local",
        "anchor": "local-setup"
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
            "text": "LobsterAI es un agente de IA de escritorio de código abierto que edita archivos de Office, usa un navegador y el ordenador y responde en apps de chat."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas, eliges modelos integrados o propios y le das tareas; trabaja sobre tus archivos y puede ejecutarlas de forma programada."
          }
        ],
        "items": [
          "Se basa en el DeepSeek Harness incluido; los perfiles de permisos controlan cuánto puede hacer.",
          "La memoria se guarda como archivos Markdown locales; admite MCP, plugins y varios agentes.",
          "Los canales incluyen WeChat, WeCom, DingTalk, Feishu o Lark, QQ, Telegram y Discord.",
          "La versión 2026.12.22 se publicó el 22 de diciembre de 2026.",
          "Los modelos integrados requieren iniciar sesión; los usuarios nuevos tienen una promoción de 1000 créditos por 0,01 yuanes (CNY)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener LobsterAI",
        "content": [
          "**Descarga el instalador para macOS o Windows desde el sitio web o la página de versiones de GitHub, e inicia sesión o añade tu propio modelo.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[lobsterai.youdao.com](https://lobsterai.youdao.com/en)"
          },
          {
            "Elemento": "Descarga (macOS, Windows)",
            "Enlace": "[Versiones de LobsterAI en GitHub](https://github.com/netease-youdao/LobsterAI/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[LobsterAI en GitHub](https://github.com/netease-youdao/LobsterAI)"
          },
          {
            "Elemento": "Página Acerca de",
            "Enlace": "[Acerca de LobsterAI](https://lobsterai.youdao.com/about)"
          },
          {
            "Elemento": "Acuerdo de servicio",
            "Enlace": "[Acuerdo de servicio (en chino)](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html)"
          }
        ],
        "note": "La versión 2026.12.22 incluye imágenes de disco para macOS (Apple silicon e Intel) y un instalador de Windows x64 con sumas SHA256. El README indica macOS 13 o posterior y Windows 10 u 11 (x64). El sitio tiene versión en inglés; las apps complementarias para iOS, Android y HarmonyOS figuran en las tiendas de China continental. No encontramos un requisito mínimo fijo de hardware; lo decide el modelo que ejecutes."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "LobsterAI"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "LobsterAI": "2026.12.22"
          },
          {
            "Atributo": "Última actualización",
            "LobsterAI": "22 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "LobsterAI": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "LobsterAI": "macOS, Windows"
          },
          {
            "Atributo": "Modelos locales",
            "LobsterAI": "Ollama, LM Studio, APIs compatibles con OpenAI"
          },
          {
            "Atributo": "Precio",
            "LobsterAI": "App gratis; modelos integrados con créditos"
          },
          {
            "Atributo": "Empresa",
            "LobsterAI": "NetEase Youdao (Hangzhou) / NetEase (Pekín)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace LobsterAI",
        "content": [
          "**LobsterAI es un agente de escritorio que trabaja en tu ordenador en lugar de limitarse a responder en una ventana de chat.** Puede editar archivos de Word, Excel y PowerPoint en vivo, navegar por la web, manejar el ordenador y ejecutar tareas programadas.",
          "Varios agentes pueden funcionar en paralelo, ampliados con servidores MCP y plugins; los perfiles de permisos limitan lo que puede hacer cada uno.",
          "Puedes escribirle desde apps de chat (WeChat, WeCom, DingTalk, Feishu o Lark, QQ, Telegram, Discord) o desde una app complementaria del móvil."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurar un modelo local",
        "content": [
          "**Añade un modelo local en los ajustes de modelos eligiendo el perfil de Ollama o de LM Studio.** Los modelos integrados requieren iniciar sesión; tus propias claves y endpoints no."
        ],
        "columns": [
          "Opción",
          "Endpoint o requisito"
        ],
        "rows": [
          {
            "Opción": "Ollama (local)",
            "Endpoint o requisito": "`http://localhost:11434/v1`"
          },
          {
            "Opción": "LM Studio (local)",
            "Endpoint o requisito": "`http://localhost:1234/v1`"
          },
          {
            "Opción": "API compatible con OpenAI",
            "Endpoint o requisito": "Tu propia URL base y clave de API"
          },
          {
            "Opción": "Modelos integrados",
            "Endpoint o requisito": "Inicio de sesión; créditos o suscripción"
          },
          {
            "Opción": "Búsqueda web / conectores",
            "Endpoint o requisito": "Usan la red incluso con un modelo local"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Con un modelo local tus prompts se quedan en tu equipo; el inicio de sesión, los modelos integrados, la búsqueda web, los conectores y la sincronización del móvil usan la red.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "El README dice que la telemetría está desactivada por defecto y que la memoria se guarda como archivos Markdown locales.",
          "Según el proyecto, conectar un móvil activa la sincronización en la nube.",
          "Los modelos integrados funcionan tras iniciar sesión bajo el acuerdo de servicio de NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd., vigente desde 2026-03-24; léelo antes de depender de ellos.",
          "La página Acerca de muestra una dirección de NetEase en Pekín; el acuerdo de servicio está en chino.",
          "El control del navegador y del ordenador puede actuar sobre tus cuentas y archivos: elige primero un perfil de permisos restrictivo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LobsterAI frente a las alternativas",
        "content": [
          "Estas herramientas también son agentes de escritorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "LobsterAI",
            "Elígela si": "Quieres un agente que trabaje con archivos de Office y apps de chat",
            "Precio": "App gratis; créditos para modelos integrados"
          },
          {
            "Herramienta": "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            "Elígela si": "Quieres un asistente autoalojado con memoria y canales de chat",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Halo](/es/power-local-llm/halo-review)",
            "Elígela si": "Quieres una estación de escritorio con agentes, navegador y documentos de Office",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Atomic Bot](/es/power-local-llm/atomic-bot-review)",
            "Elígela si": "Quieres un compañero de escritorio y nube basado en OpenClaw",
            "Precio": "Gratis en local, planes alojados de pago"
          },
          {
            "Herramienta": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela si": "Quieres un agente que se mejora solo y con memoria persistente",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿LobsterAI es gratis?",
            "a": "La app tiene licencia MIT y es gratuita. Los modelos integrados funcionan con créditos o suscripción tras iniciar sesión; los modelos locales y las claves propias no los usan."
          },
          {
            "q": "¿En qué sistemas funciona?",
            "a": "macOS 13 o posterior y Windows 10 u 11 (x64). Hay apps complementarias para iOS, Android y HarmonyOS para el control remoto."
          },
          {
            "q": "¿Admite MCP?",
            "a": "Sí, el README menciona la compatibilidad con MCP junto a plugins y trabajo multiagente."
          },
          {
            "q": "¿Dónde tiene sede la empresa?",
            "a": "La página Acerca de muestra una dirección de NetEase en Pekín, y el acuerdo de servicio nombra a NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "LobsterAI encaja con quien quiere un agente de escritorio de código abierto para archivos de Office y apps de chat que pueda usar modelos de Ollama o LM Studio y acepta software de una empresa con sede en China.",
          "Las reservas: los modelos integrados requieren iniciar sesión, la búsqueda web y la sincronización usan la red, el acuerdo de servicio está en chino y PromptQuorum no lo probó."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/netease-youdao/LobsterAI#readme) — funciones, plataformas, modelos, telemetría.",
          "[Versiones](https://github.com/netease-youdao/LobsterAI/releases) — versión 2026.12.22 e instaladores.",
          "[Sitio web](https://lobsterai.youdao.com/en) — página del producto y descargas.",
          "[Página Acerca de](https://lobsterai.youdao.com/about) — dirección de la empresa.",
          "[Acuerdo de servicio](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html) — condiciones de los modelos integrados."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de QwenPaw](/es/power-local-llm/qwenpaw-review) — un asistente personal autoalojado.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime que LobsterAI puede usar.",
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
    "heroImage": "/images/lobsterai-review-hero-fr.webp",
    "title": "Test de LobsterAI : agent d’IA de bureau pour fichiers et tâches",
    "seoTitle": "Test de LobsterAI : agent d’IA local de bureau et fichiers",
    "intro": "LobsterAI est un agent d’IA de bureau open source de NetEase Youdao. Il modifie des documents Office, pilote un navigateur et l’ordinateur, exécute des tâches planifiées et répond dans des applis de messagerie comme WeChat, Feishu et Telegram. Il peut utiliser des modèles intégrés après connexion ou les vôtres via Ollama et LM Studio. Ce test couvre l’installation, les modèles locaux, le traitement des données et les alternatives.",
    "metaDescription": "LobsterAI, agent d’IA de bureau (MIT) pour Office, navigateur et applis de chat. Modèles locaux via Ollama ou LM Studio ; installation, vie privée.",
    "twitterDescription": "LobsterAI en test : agent d’IA de bureau pouvant utiliser des modèles locaux via Ollama ou LM Studio. Sources vérifiées, pas de test pratique.",
    "audience": "Personnes qui veulent un agent de bureau travaillant sur des fichiers et documents Office, joignable par applis de messagerie, et qui acceptent un logiciel d’une entreprise basée en Chine.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lobsterai review",
    "targetKeywords": [
      "test lobsterai",
      "lobsterai ollama",
      "lobsterai modèles locaux",
      "lobsterai agent de bureau",
      "agent ia netease youdao"
    ],
    "current_models_mentioned": [
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LobsterAI est un agent de bureau sous licence MIT pour macOS et Windows qui travaille sur vos fichiers et peut utiliser des modèles locaux via Ollama ou LM Studio.** Il propose aussi des modèles intégrés après connexion, et la recherche web, les connecteurs et la synchronisation du téléphone utilisent toujours le réseau. Ce test s’appuie sur le dépôt et le site, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "LobsterAI peut-il fonctionner avec des modèles locaux uniquement ?",
        "answer": "Le guide de configuration des modèles propose des préréglages locaux pour Ollama et LM Studio : un modèle local peut donc animer l’agent ; la recherche web, les connecteurs et la synchronisation utilisent toujours le réseau si vous les activez.",
        "bullets": [
          "Licence MIT ; installateurs de bureau pour macOS 13 ou plus récent et Windows 10 ou 11.",
          "Préréglages locaux : Ollama sur `http://localhost:11434/v1`, LM Studio sur `http://localhost:1234/v1`.",
          "La télémétrie est désactivée par défaut ; connecter un téléphone active la synchronisation cloud."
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
        "label": "Obtenir LobsterAI",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is"
      },
      {
        "label": "Modèle local",
        "anchor": "local-setup"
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
            "text": "LobsterAI est un agent d’IA de bureau open source qui modifie des fichiers Office, utilise un navigateur et l’ordinateur et répond dans des applis de messagerie."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez, choisissez des modèles intégrés ou les vôtres et lui confiez des tâches ; il travaille sur vos fichiers et peut les exécuter selon un calendrier."
          }
        ],
        "items": [
          "Bâti sur le DeepSeek Harness fourni ; des profils de permissions règlent ce qu’il peut faire.",
          "La mémoire est stockée en fichiers Markdown locaux ; MCP, plugins et plusieurs agents sont pris en charge.",
          "Les canaux incluent WeChat, WeCom, DingTalk, Feishu ou Lark, QQ, Telegram et Discord.",
          "La version 2026.12.22 est parue le 22 décembre 2026.",
          "Les modèles intégrés exigent une connexion ; les nouveaux utilisateurs ont une promotion de 1 000 crédits pour 0,01 yuan (CNY)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir LobsterAI",
        "content": [
          "**Téléchargez l’installateur macOS ou Windows depuis le site ou la page des versions GitHub, puis connectez-vous ou ajoutez votre propre modèle.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[lobsterai.youdao.com](https://lobsterai.youdao.com/en)"
          },
          {
            "Élément": "Téléchargement (macOS, Windows)",
            "Lien": "[Versions de LobsterAI sur GitHub](https://github.com/netease-youdao/LobsterAI/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[LobsterAI sur GitHub](https://github.com/netease-youdao/LobsterAI)"
          },
          {
            "Élément": "Page À propos",
            "Lien": "[À propos de LobsterAI](https://lobsterai.youdao.com/about)"
          },
          {
            "Élément": "Contrat de service",
            "Lien": "[Contrat de service (en chinois)](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html)"
          }
        ],
        "note": "La version 2026.12.22 liste des images disque macOS (Apple silicon et Intel) et un installateur Windows x64 avec sommes SHA256. Le README indique macOS 13 ou plus récent et Windows 10 ou 11 (x64). Le site existe en anglais ; des applis compagnons iOS, Android et HarmonyOS sont listées dans les boutiques de Chine continentale. Nous n’avons pas trouvé de configuration matérielle minimale fixe ; le modèle exécuté en décide."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "LobsterAI"
        ],
        "rows": [
          {
            "Critère": "Version",
            "LobsterAI": "2026.12.22"
          },
          {
            "Critère": "Dernière mise à jour",
            "LobsterAI": "22 décembre 2026"
          },
          {
            "Critère": "Licence",
            "LobsterAI": "MIT"
          },
          {
            "Critère": "Plateforme",
            "LobsterAI": "macOS, Windows"
          },
          {
            "Critère": "Modèles locaux",
            "LobsterAI": "Ollama, LM Studio, API compatibles OpenAI"
          },
          {
            "Critère": "Prix",
            "LobsterAI": "Appli gratuite ; modèles intégrés avec crédits"
          },
          {
            "Critère": "Société",
            "LobsterAI": "NetEase Youdao (Hangzhou) / NetEase (Pékin)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait LobsterAI",
        "content": [
          "**LobsterAI est un agent de bureau qui travaille sur votre ordinateur au lieu de se contenter de répondre dans une fenêtre de chat.** Il peut modifier en direct des fichiers Word, Excel et PowerPoint, naviguer sur le web, piloter l’ordinateur et exécuter des tâches planifiées.",
          "Plusieurs agents peuvent tourner en parallèle, étendus par des serveurs MCP et des plugins ; des profils de permissions limitent ce que chacun peut faire.",
          "Vous pouvez lui écrire depuis des applis de messagerie (WeChat, WeCom, DingTalk, Feishu ou Lark, QQ, Telegram, Discord) ou depuis une appli compagnon sur téléphone."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurer un modèle local",
        "content": [
          "**Ajoutez un modèle local dans les réglages des modèles en choisissant le préréglage Ollama ou LM Studio.** Les modèles intégrés exigent une connexion ; vos propres clés et points d’accès non."
        ],
        "columns": [
          "Option",
          "Point d’accès ou prérequis"
        ],
        "rows": [
          {
            "Option": "Ollama (local)",
            "Point d’accès ou prérequis": "`http://localhost:11434/v1`"
          },
          {
            "Option": "LM Studio (local)",
            "Point d’accès ou prérequis": "`http://localhost:1234/v1`"
          },
          {
            "Option": "API compatible OpenAI",
            "Point d’accès ou prérequis": "Votre propre URL de base et clé d’API"
          },
          {
            "Option": "Modèles intégrés",
            "Point d’accès ou prérequis": "Connexion ; crédits ou abonnement"
          },
          {
            "Option": "Recherche web / connecteurs",
            "Point d’accès ou prérequis": "Utilisent le réseau même avec un modèle local"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Avec un modèle local, vos prompts restent sur votre machine ; la connexion, les modèles intégrés, la recherche web, les connecteurs et la synchronisation du téléphone utilisent le réseau.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Le README indique que la télémétrie est désactivée par défaut et que la mémoire est stockée en fichiers Markdown locaux.",
          "Selon le projet, connecter un téléphone active la synchronisation cloud.",
          "Les modèles intégrés fonctionnent après connexion selon le contrat de service de NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd., en vigueur depuis 2026-03-24 ; lisez-le avant de vous y fier.",
          "La page À propos donne une adresse de NetEase à Pékin ; le contrat de service est en chinois.",
          "Le contrôle du navigateur et de l’ordinateur peut agir sur vos comptes et fichiers : choisissez d’abord un profil de permissions restrictif."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LobsterAI face aux alternatives",
        "content": [
          "Ces outils sont eux aussi des agents de bureau."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "LobsterAI",
            "À choisir si": "Vous voulez un agent pour fichiers Office et applis de messagerie",
            "Prix": "Appli gratuite ; crédits pour les modèles intégrés"
          },
          {
            "Outil": "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "À choisir si": "Vous voulez un assistant auto-hébergé avec mémoire et canaux de chat",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Halo](/fr/power-local-llm/halo-review)",
            "À choisir si": "Vous voulez un poste de bureau avec agents, navigateur et documents Office",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Atomic Bot](/fr/power-local-llm/atomic-bot-review)",
            "À choisir si": "Vous voulez un collègue de bureau et cloud basé sur OpenClaw",
            "Prix": "Gratuit en local, offres hébergées payantes"
          },
          {
            "Outil": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent auto-améliorant à mémoire persistante",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LobsterAI est-il gratuit ?",
            "a": "L’appli est sous licence MIT et gratuite. Les modèles intégrés fonctionnent avec des crédits ou un abonnement après connexion ; les modèles locaux et les clés personnelles n’en ont pas besoin."
          },
          {
            "q": "Sur quels systèmes fonctionne-t-il ?",
            "a": "macOS 13 ou plus récent et Windows 10 ou 11 (x64). Des applis compagnons iOS, Android et HarmonyOS existent pour la commande à distance."
          },
          {
            "q": "Prend-il en charge MCP ?",
            "a": "Oui, le README mentionne la prise en charge de MCP à côté des plugins et du travail multi-agents."
          },
          {
            "q": "Où l’entreprise est-elle basée ?",
            "a": "La page À propos montre une adresse de NetEase à Pékin, et le contrat de service nomme NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "LobsterAI convient à ceux qui veulent un agent de bureau open source pour fichiers Office et applis de messagerie, capable d’utiliser des modèles Ollama ou LM Studio, et qui acceptent un logiciel d’une entreprise basée en Chine.",
          "Les réserves : les modèles intégrés exigent une connexion, la recherche web et la synchronisation utilisent le réseau, le contrat de service est en chinois et PromptQuorum ne l’a pas testé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/netease-youdao/LobsterAI#readme) — fonctions, plateformes, modèles, télémétrie.",
          "[Versions](https://github.com/netease-youdao/LobsterAI/releases) — version 2026.12.22 et installateurs.",
          "[Site web](https://lobsterai.youdao.com/en) — page produit et téléchargements.",
          "[Page À propos](https://lobsterai.youdao.com/about) — adresse de l’entreprise.",
          "[Contrat de service](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html) — conditions des modèles intégrés."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de QwenPaw](/fr/power-local-llm/qwenpaw-review) — un assistant personnel auto-hébergé.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un runtime utilisable avec LobsterAI.",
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
    "heroImage": "/images/lobsterai-review-hero-ja.webp",
    "title": "LobsterAIレビュー：ファイルとタスクのデスクトップAIエージェント",
    "seoTitle": "LobsterAIレビュー：ローカルAI対応のデスクトップ",
    "intro": "LobsterAIは、NetEase Youdaoによるオープンソースのデスクトップ向けAIエージェントです。Officeドキュメントの編集、ブラウザとパソコンの操作、定期タスクの実行ができ、WeChat、Feishu、Telegramなどのチャットアプリでも応答します。ログイン後に内蔵モデルを使うことも、OllamaやLM Studio経由で自分のモデルを使うこともできます。このレビューでは導入、ローカルモデル、データの扱い、代替候補を扱います。",
    "metaDescription": "LobsterAIはOfficeファイル、ブラウザ操作、チャットアプリに対応するMITライセンスのデスクトップAIエージェントです。OllamaやLM Studioのローカルモデル、導入、プライバシーを解説します。",
    "twitterDescription": "LobsterAIレビュー：OllamaやLM Studioのローカルモデルも使えるデスクトップAIエージェント。資料を確認した内容で、実機テストはしていません。",
    "audience": "ファイルやOfficeドキュメントを扱い、チャットアプリからも呼び出せるデスクトップエージェントがほしく、中国に拠点を置く企業のソフトウェアを受け入れられる人向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lobsterai review",
    "targetKeywords": [
      "lobsterai レビュー",
      "lobsterai ollama",
      "lobsterai ローカルモデル",
      "lobsterai デスクトップ エージェント",
      "netease youdao ai エージェント"
    ],
    "current_models_mentioned": [
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LobsterAIは、macOSとWindowsで動くMITライセンスのデスクトップエージェントで、ファイルを扱い、OllamaやLM Studioのローカルモデルも使えます。** ログイン後は内蔵モデルも使えますが、Web検索、コネクタ、スマートフォンとの同期はネットワークを使います。このレビューはリポジトリとWebサイトに基づき、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "LobsterAIはローカルモデルだけで動かせますか？",
        "answer": "モデル設定ガイドにOllamaとLM Studio向けのローカルプリセットがあるため、ローカルモデルでエージェントを動かせます。ただしWeb検索、コネクタ、同期は有効にするとネットワークを使います。",
        "bullets": [
          "MITライセンス。macOS 13以降とWindows 10または11向けのデスクトップインストーラーがあります。",
          "ローカルプリセット：Ollamaは `http://localhost:11434/v1`、LM Studioは `http://localhost:1234/v1`。",
          "テレメトリーは初期設定でオフで、スマートフォンを接続するとクラウド同期が有効になります。"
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
        "label": "LobsterAIの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is"
      },
      {
        "label": "ローカルモデル設定",
        "anchor": "local-setup"
      },
      {
        "label": "プライバシーと制限",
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
            "text": "LobsterAIは、Officeファイルの編集、ブラウザとパソコンの操作、チャットアプリでの応答ができるオープンソースのデスクトップAIエージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "インストールして内蔵モデルか自分のモデルを選び、タスクを任せると、手元のファイルを扱い、スケジュール実行もできます。"
          }
        ],
        "items": [
          "同梱のDeepSeek Harnessを基盤とし、権限プリセットで実行できる範囲を調整します。",
          "記憶はローカルのMarkdownファイルとして保存され、MCP、プラグイン、複数エージェントに対応します。",
          "チャネルはWeChat、WeCom、DingTalk、FeishuまたはLark、QQ、Telegram、Discordなどです。",
          "リリース2026.12.22は2026年12月22日に公開されました。",
          "内蔵モデルにはログインが必要で、新規ユーザー向けに0.01元（CNY）で1,000クレジットのキャンペーンがあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LobsterAIの入手方法",
        "content": [
          "**WebサイトまたはGitHubのリリースページからmacOS版かWindows版のインストーラーをダウンロードし、ログインするか自分のモデルを追加します。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[lobsterai.youdao.com](https://lobsterai.youdao.com/en)"
          },
          {
            "項目": "ダウンロード（macOS、Windows）",
            "リンク": "[GitHubのLobsterAIリリース](https://github.com/netease-youdao/LobsterAI/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのLobsterAI](https://github.com/netease-youdao/LobsterAI)"
          },
          {
            "項目": "会社情報ページ",
            "リンク": "[LobsterAIについて](https://lobsterai.youdao.com/about)"
          },
          {
            "項目": "サービス契約",
            "リンク": "[サービス契約（中国語）](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html)"
          }
        ],
        "note": "リリース2026.12.22にはmacOS（Apple siliconとIntel）のディスクイメージと、SHA256チェックサム付きのWindows x64インストーラーがあります。READMEはmacOS 13以降とWindows 10または11（x64）を挙げています。サイトには英語版があり、iOS、Android、HarmonyOSの連携アプリは中国本土のストアに掲載されています。固定の最低ハードウェア要件は見当たらず、動かすモデルで決まります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "LobsterAI"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "LobsterAI": "2026.12.22"
          },
          {
            "項目": "最終更新",
            "LobsterAI": "2026年12月22日"
          },
          {
            "項目": "ライセンス",
            "LobsterAI": "MIT"
          },
          {
            "項目": "対応環境",
            "LobsterAI": "macOS、Windows"
          },
          {
            "項目": "ローカルモデル",
            "LobsterAI": "Ollama、LM Studio、OpenAI互換API"
          },
          {
            "項目": "料金",
            "LobsterAI": "アプリは無料、内蔵モデルはクレジット制"
          },
          {
            "項目": "運営会社",
            "LobsterAI": "NetEase Youdao (Hangzhou) / NetEase（北京）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "LobsterAIができること",
        "content": [
          "**LobsterAIは、チャット画面で答えるだけでなく、パソコン上で作業するデスクトップエージェントです。** Word、Excel、PowerPointのファイルをその場で編集し、Webを閲覧し、パソコンを操作し、定期タスクを実行できます。",
          "複数のエージェントを並行して動かせ、MCPサーバーやプラグインで拡張でき、権限プリセットが各エージェントの動作範囲を制限します。",
          "WeChat、WeCom、DingTalk、FeishuまたはLark、QQ、Telegram、Discordなどのチャットアプリや、連携するスマートフォンアプリから指示できます。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ローカルモデルの設定",
        "content": [
          "**モデル設定でOllamaまたはLM Studioのプリセットを選び、ローカルモデルを追加します。** 内蔵モデルにはログインが必要ですが、自分のキーやエンドポイントには不要です。"
        ],
        "columns": [
          "選択肢",
          "エンドポイントまたは条件"
        ],
        "rows": [
          {
            "選択肢": "Ollama（ローカル）",
            "エンドポイントまたは条件": "`http://localhost:11434/v1`"
          },
          {
            "選択肢": "LM Studio（ローカル）",
            "エンドポイントまたは条件": "`http://localhost:1234/v1`"
          },
          {
            "選択肢": "OpenAI互換API",
            "エンドポイントまたは条件": "自分のベースURLとAPIキー"
          },
          {
            "選択肢": "内蔵モデル",
            "エンドポイントまたは条件": "ログイン、クレジットまたは購読"
          },
          {
            "選択肢": "Web検索・コネクタ",
            "エンドポイントまたは条件": "ローカルモデルでもネットワークを使う"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ローカルモデルならプロンプトは自分のPCに残りますが、ログイン、内蔵モデル、Web検索、コネクタ、スマートフォン同期はネットワークを使います。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "READMEは、テレメトリーが初期設定で無効で、記憶がローカルのMarkdownファイルとして保存されると説明しています。",
          "プロジェクトによれば、スマートフォンを接続するとクラウド同期が有効になります。",
          "内蔵モデルはログイン後、2026-03-24施行の網易有道（杭州）智能科技（NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd.）のサービス契約のもとで動きます。利用前にお読みください。",
          "会社情報ページにはNetEaseの北京の住所があり、サービス契約は中国語です。",
          "ブラウザとパソコンの操作はアカウントやファイルに作用しうるため、まず制限の厳しい権限プリセットを選んでください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LobsterAIと代替候補",
        "content": [
          "次のツールも、デスクトップ向けのエージェントです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "LobsterAI",
            "向いている場合": "OfficeファイルとチャットアプリのためのAIエージェントがほしい",
            "料金": "アプリは無料、内蔵モデルはクレジット制"
          },
          {
            "ツール": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "向いている場合": "記憶とチャット連携を備えた自己ホスト型アシスタントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Halo](/ja/power-local-llm/halo-review)",
            "向いている場合": "エージェント、ブラウザ、Officeを備えたデスクトップ環境がほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Atomic Bot](/ja/power-local-llm/atomic-bot-review)",
            "向いている場合": "OpenClawベースのデスクトップ兼クラウドの同僚がほしい",
            "料金": "ローカルは無料、ホスト型は有料"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "向いている場合": "自己改善し、記憶を保つエージェントがほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LobsterAIは無料ですか？",
            "a": "アプリはMITライセンスで無料です。内蔵モデルはログイン後にクレジットまたは購読で動き、ローカルモデルや自分のキーでは使いません。"
          },
          {
            "q": "どのOSで動きますか？",
            "a": "macOS 13以降とWindows 10または11（x64）です。リモート操作用にiOS、Android、HarmonyOSの連携アプリがあります。"
          },
          {
            "q": "MCPに対応していますか？",
            "a": "はい。READMEはプラグインや複数エージェントと並べてMCP対応を挙げています。"
          },
          {
            "q": "会社はどこに拠点がありますか？",
            "a": "会社情報ページにNetEaseの北京の住所があり、サービス契約には網易有道（杭州）智能科技（NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd.）が記載されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "LobsterAIは、OfficeファイルとチャットアプリのためのオープンソースのデスクトップAIエージェントがほしく、OllamaやLM Studioのモデルも使いたい人、そして中国に拠点を置く企業のソフトウェアを受け入れられる人に向いています。",
          "留意点：内蔵モデルにはログインが必要で、Web検索と同期はネットワークを使い、サービス契約は中国語で、PromptQuorumは実機テストをしていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/netease-youdao/LobsterAI#readme) — 機能、対応OS、モデル、テレメトリー。",
          "[リリース](https://github.com/netease-youdao/LobsterAI/releases) — リリース2026.12.22とインストーラー。",
          "[Webサイト](https://lobsterai.youdao.com/en) — 製品ページとダウンロード。",
          "[会社情報ページ](https://lobsterai.youdao.com/about) — 会社の住所。",
          "[サービス契約](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html) — 内蔵モデルの利用条件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[QwenPawレビュー](/ja/power-local-llm/qwenpaw-review) — 自己ホスト型の個人アシスタント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — LobsterAIが使えるランタイム。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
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
    "heroImage": "/images/lobsterai-review-hero-zh.webp",
    "title": "LobsterAI 评测：处理文件与任务的桌面 AI 智能体",
    "seoTitle": "LobsterAI 评测：支持本地 AI 的开源桌面智能体",
    "intro": "LobsterAI 是网易有道推出的开源桌面 AI 智能体。它能编辑 Office 文档，控制浏览器和电脑，执行定时任务，并在微信、飞书、Telegram 等聊天应用中回复。登录后可使用内置模型，也可通过 Ollama 和 LM Studio 使用自己的模型。本文介绍安装方式、本地模型、数据处理和同类工具。",
    "metaDescription": "LobsterAI 是采用 MIT 许可的桌面 AI 智能体，可处理 Office 文件、浏览器任务和聊天应用。可通过 Ollama 或 LM Studio 使用本地模型，介绍安装与隐私。",
    "twitterDescription": "LobsterAI 评测：可通过 Ollama 或 LM Studio 使用本地模型的桌面 AI 智能体。已核对来源，未做实测。",
    "audience": "想要能处理文件和 Office 文档、并可从聊天应用访问的桌面智能体，且接受中国公司软件的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lobsterai review",
    "targetKeywords": [
      "lobsterai 评测",
      "lobsterai ollama",
      "lobsterai 本地模型",
      "lobsterai 桌面智能体",
      "网易有道 ai 智能体"
    ],
    "current_models_mentioned": [
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LobsterAI 是适用于 macOS 和 Windows、采用 MIT 许可的桌面智能体，可处理你的文件，并可通过 Ollama 或 LM Studio 使用本地模型。** 登录后也可使用内置模型，网页搜索、连接器和手机同步仍会使用网络。本文基于代码仓库和官网，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "LobsterAI 能只用本地模型运行吗？",
        "answer": "模型配置指南提供了 Ollama 和 LM Studio 的本地预设，因此本地模型可以驱动该智能体；网页搜索、连接器和同步在开启后仍会使用网络。",
        "bullets": [
          "MIT 许可；提供 macOS 13 及以上、Windows 10 或 11 的桌面安装包。",
          "本地预设：Ollama 为 `http://localhost:11434/v1`，LM Studio 为 `http://localhost:1234/v1`。",
          "遥测默认关闭；连接手机会启用云同步。"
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
        "label": "获取 LobsterAI",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is"
      },
      {
        "label": "本地模型配置",
        "anchor": "local-setup"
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
            "text": "LobsterAI 是开源桌面 AI 智能体，能编辑 Office 文件、使用浏览器和电脑，并在聊天应用中回复。"
          },
          {
            "type": "plain-terms",
            "text": "安装后选择内置模型或自己的模型并交给它任务；它会处理你的文件，也可按计划运行。"
          }
        ],
        "items": [
          "基于随附的 DeepSeek Harness；权限预设控制它能做多少事。",
          "记忆以本地 Markdown 文件保存；支持 MCP、插件和多智能体。",
          "渠道包括微信、企业微信、钉钉、飞书（Lark）、QQ、Telegram 和 Discord 等。",
          "2026.12.22 版发布于 2026年12月22日。",
          "内置模型需要登录；新用户有 0.01 元（CNY）获得 1000 积分的优惠。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 LobsterAI",
        "content": [
          "**从官网或 GitHub 发布页下载 macOS 或 Windows 安装包，登录或添加自己的模型。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[lobsterai.youdao.com](https://lobsterai.youdao.com/)"
          },
          {
            "项目": "下载（macOS、Windows）",
            "链接": "[GitHub 上的 LobsterAI 发布页](https://github.com/netease-youdao/LobsterAI/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 LobsterAI](https://github.com/netease-youdao/LobsterAI)"
          },
          {
            "项目": "关于页面",
            "链接": "[关于 LobsterAI](https://lobsterai.youdao.com/about)"
          },
          {
            "项目": "服务协议",
            "链接": "[服务协议](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html)"
          }
        ],
        "note": "2026.12.22 版提供 macOS（Apple silicon 和 Intel）磁盘映像和带 SHA256 校验值的 Windows x64 安装包。README 写明需要 macOS 13 及以上或 Windows 10 或 11（x64）。官网提供中文页面；iOS、Android 和鸿蒙的配套应用上架于中国大陆应用商店。未找到固定的最低硬件要求，取决于所运行的模型。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "LobsterAI"
        ],
        "rows": [
          {
            "项目": "版本",
            "LobsterAI": "2026.12.22"
          },
          {
            "项目": "最后更新",
            "LobsterAI": "2026年12月22日"
          },
          {
            "项目": "许可证",
            "LobsterAI": "MIT"
          },
          {
            "项目": "平台",
            "LobsterAI": "macOS、Windows"
          },
          {
            "项目": "本地模型",
            "LobsterAI": "Ollama、LM Studio、OpenAI 兼容 API"
          },
          {
            "项目": "价格",
            "LobsterAI": "应用免费；内置模型按积分计费"
          },
          {
            "项目": "公司",
            "LobsterAI": "网易有道（杭州）/ 网易（北京）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "LobsterAI 能做什么",
        "content": [
          "**LobsterAI 是在你的电脑上工作的桌面智能体，而不只是在聊天窗口里回答。** 它能实时编辑 Word、Excel 和 PowerPoint 文件，浏览网页，操作电脑，并执行定时任务。",
          "可并行运行多个智能体，通过 MCP 服务器和插件扩展；权限预设限制每个智能体能做的事。",
          "你可以从微信、企业微信、钉钉、飞书（Lark）、QQ、Telegram、Discord 等聊天应用，或配套的手机应用向它下达指令。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "本地模型配置",
        "content": [
          "**在模型设置中选择 Ollama 或 LM Studio 预设，即可添加本地模型。** 内置模型需要登录；自己的密钥和端点则不需要。"
        ],
        "columns": [
          "选项",
          "端点或条件"
        ],
        "rows": [
          {
            "选项": "Ollama（本地）",
            "端点或条件": "`http://localhost:11434/v1`"
          },
          {
            "选项": "LM Studio（本地）",
            "端点或条件": "`http://localhost:1234/v1`"
          },
          {
            "选项": "OpenAI 兼容 API",
            "端点或条件": "自己的基础 URL 和 API 密钥"
          },
          {
            "选项": "内置模型",
            "端点或条件": "需登录；按积分或订阅"
          },
          {
            "选项": "网页搜索 / 连接器",
            "端点或条件": "即使使用本地模型也会联网"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**使用本地模型时，提示词留在你的电脑上；登录、内置模型、网页搜索、连接器和手机同步会使用网络。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "README 称遥测默认关闭，记忆以本地 Markdown 文件保存。",
          "据项目称，连接手机会启用云同步。",
          "内置模型登录后按网易有道（杭州）智能科技有限公司的服务协议（自 2026-03-24 起生效）运行；依赖前请先阅读。",
          "关于页面给出网易位于北京的公司地址；服务协议为中文。",
          "浏览器和电脑控制可以操作你的账户和文件：请先选择限制较严的权限预设。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LobsterAI 与同类工具",
        "content": [
          "以下工具同样是桌面端智能体。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "LobsterAI",
            "适合场景": "想要处理 Office 文件和聊天应用的智能体",
            "价格": "应用免费；内置模型按积分"
          },
          {
            "工具": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "适合场景": "想要带记忆和聊天渠道的自托管助手",
            "价格": "免费"
          },
          {
            "工具": "[Halo](/zh/power-local-llm/halo-review)",
            "适合场景": "想要带智能体、浏览器和 Office 的桌面工作站",
            "价格": "免费"
          },
          {
            "工具": "[Atomic Bot](/zh/power-local-llm/atomic-bot-review)",
            "适合场景": "想要基于 OpenClaw 的桌面与云端助手",
            "价格": "本地免费，托管方案付费"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合场景": "想要能自我改进、带持久记忆的智能体",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LobsterAI 免费吗？",
            "a": "应用采用 MIT 许可，免费。内置模型登录后按积分或订阅使用；本地模型和自己的密钥不使用积分。"
          },
          {
            "q": "支持哪些系统？",
            "a": "macOS 13 及以上，以及 Windows 10 或 11（x64）。另有 iOS、Android 和鸿蒙的配套应用用于远程控制。"
          },
          {
            "q": "支持 MCP 吗？",
            "a": "支持，README 将 MCP 与插件、多智能体并列列出。"
          },
          {
            "q": "公司总部在哪里？",
            "a": "关于页面显示网易位于北京的地址，服务协议署名为网易有道（杭州）智能科技有限公司。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "LobsterAI 适合想要处理 Office 文件和聊天应用、可使用 Ollama 或 LM Studio 模型的开源桌面智能体，并接受中国公司软件的用户。",
          "保留意见：内置模型需要登录，网页搜索和同步会联网，服务协议为中文，且 PromptQuorum 未做实际测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/netease-youdao/LobsterAI#readme) — 功能、平台、模型、遥测。",
          "[发布页](https://github.com/netease-youdao/LobsterAI/releases) — 2026.12.22 版与安装包。",
          "[官网](https://lobsterai.youdao.com/) — 产品页与下载。",
          "[关于页面](https://lobsterai.youdao.com/about) — 公司地址。",
          "[服务协议](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html) — 内置模型条款。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[QwenPaw 评测](/zh/power-local-llm/qwenpaw-review) — 自托管个人助手。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — LobsterAI 可使用的运行时。",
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
    "heroImage": "/images/lobsterai-review-hero-pt.webp",
    "title": "LobsterAI: avaliação do agente de IA de desktop para arquivos",
    "seoTitle": "LobsterAI: avaliação de agente de IA local no desktop",
    "intro": "O LobsterAI é um agente de IA de desktop de código aberto da NetEase Youdao. Ele edita documentos do Office, controla um navegador e o computador, executa tarefas agendadas e responde em apps de chat como WeChat, Feishu e Telegram. Pode usar modelos integrados após o login ou os seus próprios via Ollama e LM Studio. Esta avaliação cobre instalação, modelos locais, tratamento de dados e alternativas.",
    "metaDescription": "LobsterAI é um agente de IA de desktop (MIT) para Office, navegador e apps de chat. Modelos locais com Ollama ou LM Studio; instalação e privacidade.",
    "twitterDescription": "Avaliação do LobsterAI: agente de IA de desktop que pode usar modelos locais com Ollama ou LM Studio. Fontes verificadas, sem testes próprios.",
    "audience": "Pessoas que querem um agente de desktop que trabalhe com arquivos e documentos do Office e seja acessível por apps de chat, e que aceitam software de uma empresa sediada na China.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lobsterai review",
    "targetKeywords": [
      "lobsterai avaliação",
      "lobsterai ollama",
      "lobsterai modelos locais",
      "lobsterai agente de desktop",
      "agente de ia netease youdao"
    ],
    "current_models_mentioned": [
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O LobsterAI é um agente de desktop com licença MIT para macOS e Windows que trabalha com seus arquivos e pode usar modelos locais via Ollama ou LM Studio.** Também oferece modelos integrados após o login, e a busca na web, os conectores e a sincronização do celular continuam usando a rede. Esta avaliação se baseia no repositório e no site, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O LobsterAI funciona só com modelos locais?",
        "answer": "O guia de configuração de modelos traz predefinições locais para Ollama e LM Studio, então um modelo local pode mover o agente; a busca na web, os conectores e a sincronização continuam usando a rede quando você os ativa.",
        "bullets": [
          "Licença MIT; instaladores de desktop para macOS 13 ou mais novo e Windows 10 ou 11.",
          "Predefinições locais: Ollama em `http://localhost:11434/v1`, LM Studio em `http://localhost:1234/v1`.",
          "A telemetria vem desativada por padrão; conectar um celular ativa a sincronização na nuvem."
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
        "label": "Obter o LobsterAI",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelo local",
        "anchor": "local-setup"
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
            "text": "O LobsterAI é um agente de IA de desktop de código aberto que edita arquivos do Office, usa um navegador e o computador e responde em apps de chat."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala, escolhe modelos integrados ou os seus e lhe dá tarefas; ele trabalha nos seus arquivos e pode executá-las de forma agendada."
          }
        ],
        "items": [
          "Baseado no DeepSeek Harness incluído; perfis de permissão controlam o quanto ele pode fazer.",
          "A memória fica em arquivos Markdown locais; há suporte a MCP, plugins e vários agentes.",
          "Os canais incluem WeChat, WeCom, DingTalk, Feishu ou Lark, QQ, Telegram e Discord.",
          "A versão 2026.12.22 foi lançada em 22 de dezembro de 2026.",
          "Os modelos integrados exigem login; novos usuários têm uma promoção de 1.000 créditos por 0,01 yuan (CNY)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o LobsterAI",
        "content": [
          "**Baixe o instalador para macOS ou Windows no site ou na página de versões do GitHub e faça login ou adicione o seu próprio modelo.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[lobsterai.youdao.com](https://lobsterai.youdao.com/en)"
          },
          {
            "Item": "Download (macOS, Windows)",
            "Link": "[Versões do LobsterAI no GitHub](https://github.com/netease-youdao/LobsterAI/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[LobsterAI no GitHub](https://github.com/netease-youdao/LobsterAI)"
          },
          {
            "Item": "Página Sobre",
            "Link": "[Sobre o LobsterAI](https://lobsterai.youdao.com/about)"
          },
          {
            "Item": "Contrato de serviço",
            "Link": "[Contrato de serviço (em chinês)](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html)"
          }
        ],
        "note": "A versão 2026.12.22 lista imagens de disco para macOS (Apple silicon e Intel) e um instalador Windows x64 com somas SHA256. O README indica macOS 13 ou mais novo e Windows 10 ou 11 (x64). O site tem versão em inglês; apps complementares para iOS, Android e HarmonyOS aparecem nas lojas da China continental. Não encontramos um requisito mínimo fixo de hardware; o modelo executado decide."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "LobsterAI"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "LobsterAI": "2026.12.22"
          },
          {
            "Atributo": "Última atualização",
            "LobsterAI": "22 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "LobsterAI": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "LobsterAI": "macOS, Windows"
          },
          {
            "Atributo": "Modelos locais",
            "LobsterAI": "Ollama, LM Studio, APIs compatíveis com OpenAI"
          },
          {
            "Atributo": "Preço",
            "LobsterAI": "App grátis; modelos integrados com créditos"
          },
          {
            "Atributo": "Empresa",
            "LobsterAI": "NetEase Youdao (Hangzhou) / NetEase (Pequim)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o LobsterAI faz",
        "content": [
          "**O LobsterAI é um agente de desktop que trabalha no seu computador em vez de apenas responder numa janela de chat.** Ele pode editar arquivos do Word, Excel e PowerPoint ao vivo, navegar na web, operar o computador e executar tarefas agendadas.",
          "Vários agentes podem rodar em paralelo, ampliados por servidores MCP e plugins; perfis de permissão limitam o que cada um pode fazer.",
          "Você pode falar com ele por apps de chat (WeChat, WeCom, DingTalk, Feishu ou Lark, QQ, Telegram, Discord) ou por um app complementar no celular."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurar um modelo local",
        "content": [
          "**Adicione um modelo local nas configurações de modelos escolhendo a predefinição do Ollama ou do LM Studio.** Os modelos integrados exigem login; suas próprias chaves e endpoints não."
        ],
        "columns": [
          "Opção",
          "Endpoint ou requisito"
        ],
        "rows": [
          {
            "Opção": "Ollama (local)",
            "Endpoint ou requisito": "`http://localhost:11434/v1`"
          },
          {
            "Opção": "LM Studio (local)",
            "Endpoint ou requisito": "`http://localhost:1234/v1`"
          },
          {
            "Opção": "API compatível com OpenAI",
            "Endpoint ou requisito": "Sua própria URL base e chave de API"
          },
          {
            "Opção": "Modelos integrados",
            "Endpoint ou requisito": "Login; créditos ou assinatura"
          },
          {
            "Opção": "Busca na web / conectores",
            "Endpoint ou requisito": "Usam a rede mesmo com modelo local"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Com um modelo local, seus prompts ficam no seu computador; login, modelos integrados, busca na web, conectores e sincronização do celular usam a rede.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "O README diz que a telemetria vem desativada por padrão e que a memória fica em arquivos Markdown locais.",
          "Segundo o projeto, conectar um celular ativa a sincronização na nuvem.",
          "Os modelos integrados funcionam após o login sob o contrato de serviço da NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd., em vigor desde 2026-03-24; leia-o antes de depender deles.",
          "A página Sobre mostra um endereço da NetEase em Pequim; o contrato de serviço está em chinês.",
          "O controle do navegador e do computador pode agir sobre suas contas e arquivos: escolha primeiro um perfil de permissão restritivo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LobsterAI e as alternativas",
        "content": [
          "Estas ferramentas também são agentes de desktop."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "LobsterAI",
            "Escolha se": "Você quer um agente para arquivos do Office e apps de chat",
            "Preço": "App grátis; créditos para modelos integrados"
          },
          {
            "Ferramenta": "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            "Escolha se": "Você quer um assistente auto-hospedado com memória e canais de chat",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Halo](/pt/power-local-llm/halo-review)",
            "Escolha se": "Você quer uma estação de desktop com agentes, navegador e documentos do Office",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Atomic Bot](/pt/power-local-llm/atomic-bot-review)",
            "Escolha se": "Você quer um colega de desktop e nuvem baseado no OpenClaw",
            "Preço": "Grátis em local, planos hospedados pagos"
          },
          {
            "Ferramenta": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha se": "Você quer um agente que se aprimora sozinho, com memória persistente",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LobsterAI é gratuito?",
            "a": "O app tem licença MIT e é gratuito. Os modelos integrados funcionam com créditos ou assinatura após o login; modelos locais e chaves próprias não os usam."
          },
          {
            "q": "Em quais sistemas funciona?",
            "a": "macOS 13 ou mais novo e Windows 10 ou 11 (x64). Há apps complementares para iOS, Android e HarmonyOS para controle remoto."
          },
          {
            "q": "Suporta MCP?",
            "a": "Sim, o README cita o suporte a MCP junto de plugins e trabalho com vários agentes."
          },
          {
            "q": "Onde fica a sede da empresa?",
            "a": "A página Sobre mostra um endereço da NetEase em Pequim, e o contrato de serviço cita a NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O LobsterAI serve a quem quer um agente de desktop de código aberto para arquivos do Office e apps de chat que possa usar modelos do Ollama ou do LM Studio e aceita software de uma empresa sediada na China.",
          "As ressalvas: os modelos integrados exigem login, a busca na web e a sincronização usam a rede, o contrato de serviço está em chinês e a PromptQuorum não o testou."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/netease-youdao/LobsterAI#readme) — recursos, plataformas, modelos, telemetria.",
          "[Versões](https://github.com/netease-youdao/LobsterAI/releases) — versão 2026.12.22 e instaladores.",
          "[Site](https://lobsterai.youdao.com/en) — página do produto e downloads.",
          "[Página Sobre](https://lobsterai.youdao.com/about) — endereço da empresa.",
          "[Contrato de serviço](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html) — termos dos modelos integrados."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Avaliação do QwenPaw](/pt/power-local-llm/qwenpaw-review) — um assistente pessoal auto-hospedado.",
          "[Avaliação do Ollama](/pt/power-local-llm/ollama-review) — um runtime que o LobsterAI pode usar.",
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
    "heroImage": "/images/lobsterai-review-hero-ar.webp",
    "title": "مراجعة LobsterAI: وكيل ذكاء اصطناعي لسطح المكتب للملفات",
    "seoTitle": "مراجعة LobsterAI: وكيل سطح مكتب بذكاء اصطناعي محلي",
    "intro": "LobsterAI وكيل ذكاء اصطناعي مفتوح المصدر لسطح المكتب من NetEase Youdao. يحرر مستندات Office ويتحكم في المتصفح والحاسوب وينفذ مهاماً مجدولة ويرد في تطبيقات الدردشة مثل WeChat وFeishu وTelegram. يمكنه استخدام نماذج مدمجة بعد تسجيل الدخول أو نماذجك عبر Ollama وLM Studio. تغطي هذه المراجعة التثبيت والنماذج المحلية ومعالجة البيانات والبدائل.",
    "metaDescription": "LobsterAI وكيل ذكاء اصطناعي لسطح المكتب (MIT) لملفات Office والمتصفح وتطبيقات الدردشة. نماذج محلية عبر Ollama أو LM Studio مع التثبيت والخصوصية وخيارات.",
    "twitterDescription": "مراجعة LobsterAI: وكيل ذكاء اصطناعي لسطح المكتب يستخدم نماذج محلية عبر Ollama أو LM Studio. المصادر مفحوصة دون اختبار عملي.",
    "audience": "من يريد وكيل سطح مكتب يعمل على الملفات ومستندات Office ويمكن الوصول إليه من تطبيقات الدردشة، ويقبل برنامجاً من شركة مقرها الصين.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lobsterai review",
    "targetKeywords": [
      "مراجعة lobsterai",
      "lobsterai ollama",
      "lobsterai نماذج محلية",
      "lobsterai وكيل سطح المكتب",
      "وكيل ذكاء اصطناعي netease youdao"
    ],
    "current_models_mentioned": [
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LobsterAI وكيل لسطح المكتب برخصة MIT لنظامي macOS وWindows يعمل على ملفاتك ويمكنه استخدام نماذج محلية عبر Ollama أو LM Studio.** يقدم أيضاً نماذج مدمجة بعد تسجيل الدخول، ويظل البحث في الويب والموصلات ومزامنة الهاتف تستخدم الشبكة. تعتمد هذه المراجعة على المستودع والموقع، لا على اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل LobsterAI بنماذج محلية فقط؟",
        "answer": "يذكر دليل إعداد النماذج إعدادات محلية جاهزة لـ Ollama وLM Studio، لذا يمكن لنموذج محلي تشغيل الوكيل؛ أما البحث في الويب والموصلات والمزامنة فتستخدم الشبكة عند تفعيلها.",
        "bullets": [
          "رخصة MIT؛ مثبّتات سطح المكتب لـ macOS 13 أو أحدث وWindows 10 أو 11.",
          "إعدادات محلية: Ollama على `http://localhost:11434/v1` وLM Studio على `http://localhost:1234/v1`.",
          "القياس عن بُعد معطّل افتراضياً؛ وربط الهاتف يفعّل المزامنة السحابية."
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
        "label": "الحصول على LobsterAI",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is"
      },
      {
        "label": "إعداد النموذج المحلي",
        "anchor": "local-setup"
      },
      {
        "label": "الخصوصية والقيود",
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
            "text": "LobsterAI وكيل ذكاء اصطناعي مفتوح المصدر لسطح المكتب يحرر ملفات Office ويستخدم المتصفح والحاسوب ويرد في تطبيقات الدردشة."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته وتختار نماذج مدمجة أو نماذجك وتسند إليه مهاماً؛ يعمل على ملفاتك ويمكنه تنفيذها وفق جدول."
          }
        ],
        "items": [
          "مبني على DeepSeek Harness المرفق؛ وتتحكم إعدادات الأذونات الجاهزة فيما يُسمح له به.",
          "تُحفظ الذاكرة في ملفات Markdown محلية؛ ويدعم MCP والإضافات وتعدد الوكلاء.",
          "تشمل القنوات WeChat وWeCom وDingTalk وFeishu أو Lark وQQ وTelegram وDiscord.",
          "نُشر الإصدار 2026.12.22 في 22 ديسمبر 2026.",
          "النماذج المدمجة تتطلب تسجيل الدخول؛ ولدى المستخدمين الجدد عرض 1000 رصيد مقابل 0.01 يوان (CNY)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على LobsterAI",
        "content": [
          "**نزّل مثبّت macOS أو Windows من الموقع أو صفحة إصدارات GitHub، ثم سجّل الدخول أو أضف نموذجك.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[lobsterai.youdao.com](https://lobsterai.youdao.com/en)"
          },
          {
            "البند": "التنزيل (macOS وWindows)",
            "الرابط": "[إصدارات LobsterAI على GitHub](https://github.com/netease-youdao/LobsterAI/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[LobsterAI على GitHub](https://github.com/netease-youdao/LobsterAI)"
          },
          {
            "البند": "صفحة نبذة",
            "الرابط": "[نبذة عن LobsterAI](https://lobsterai.youdao.com/about)"
          },
          {
            "البند": "اتفاقية الخدمة",
            "الرابط": "[اتفاقية الخدمة (بالصينية)](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html)"
          }
        ],
        "note": "يضم الإصدار 2026.12.22 صور أقراص لـ macOS (Apple silicon وIntel) ومثبّت Windows x64 مع مجاميع SHA256. يذكر README نظام macOS 13 أو أحدث وWindows 10 أو 11 (x64). للموقع نسخة إنجليزية؛ وتطبيقات مرافقة لـ iOS وAndroid وHarmonyOS مدرجة في متاجر البر الرئيسي للصين. لم نجد حداً أدنى ثابتاً للعتاد؛ فالنموذج الذي تشغّله هو الذي يحدد ذلك."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "LobsterAI"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "LobsterAI": "2026.12.22"
          },
          {
            "البند": "آخر تحديث",
            "LobsterAI": "22 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "LobsterAI": "MIT"
          },
          {
            "البند": "المنصة",
            "LobsterAI": "macOS وWindows"
          },
          {
            "البند": "النماذج المحلية",
            "LobsterAI": "Ollama وLM Studio وواجهات متوافقة مع OpenAI"
          },
          {
            "البند": "السعر",
            "LobsterAI": "التطبيق مجاني؛ النماذج المدمجة برصيد"
          },
          {
            "البند": "الشركة",
            "LobsterAI": "NetEase Youdao (Hangzhou) / NetEase (بكين)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل LobsterAI",
        "content": [
          "**LobsterAI وكيل لسطح المكتب يعمل على حاسوبك بدلاً من الاكتفاء بالرد في نافذة دردشة.** يمكنه تحرير ملفات Word وExcel وPowerPoint مباشرة وتصفح الويب والتحكم في الحاسوب وتنفيذ مهام مجدولة.",
          "يمكن تشغيل عدة وكلاء بالتوازي، ويُوسَّعون بخوادم MCP والإضافات؛ وتحدّ إعدادات الأذونات الجاهزة مما يفعله كل وكيل.",
          "يمكنك مراسلته من تطبيقات الدردشة (WeChat وWeCom وDingTalk وFeishu أو Lark وQQ وTelegram وDiscord) أو من تطبيق مرافق على الهاتف."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "إعداد نموذج محلي",
        "content": [
          "**أضف نموذجاً محلياً في إعدادات النماذج باختيار إعداد Ollama أو LM Studio الجاهز.** النماذج المدمجة تتطلب تسجيل الدخول؛ أما مفاتيحك ونقاط الاتصال الخاصة بك فلا."
        ],
        "columns": [
          "الخيار",
          "نقطة الاتصال أو الشرط"
        ],
        "rows": [
          {
            "الخيار": "Ollama (محلي)",
            "نقطة الاتصال أو الشرط": "`http://localhost:11434/v1`"
          },
          {
            "الخيار": "LM Studio (محلي)",
            "نقطة الاتصال أو الشرط": "`http://localhost:1234/v1`"
          },
          {
            "الخيار": "واجهة متوافقة مع OpenAI",
            "نقطة الاتصال أو الشرط": "عنوان URL أساسي ومفتاح API خاصان بك"
          },
          {
            "الخيار": "النماذج المدمجة",
            "نقطة الاتصال أو الشرط": "تسجيل الدخول؛ رصيد أو اشتراك"
          },
          {
            "الخيار": "البحث في الويب / الموصلات",
            "نقطة الاتصال أو الشرط": "تستخدم الشبكة حتى مع نموذج محلي"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**مع نموذج محلي تبقى مطالباتك على جهازك؛ أما تسجيل الدخول والنماذج المدمجة والبحث في الويب والموصلات ومزامنة الهاتف فتستخدم الشبكة.** لم تفحص PromptQuorum حركة البيانات."
        ],
        "items": [
          "يقول README إن القياس عن بُعد معطّل افتراضياً وإن الذاكرة تُحفظ في ملفات Markdown محلية.",
          "بحسب المشروع، ربط الهاتف يفعّل المزامنة السحابية.",
          "تعمل النماذج المدمجة بعد تسجيل الدخول بموجب اتفاقية الخدمة الخاصة بـ NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd. السارية منذ 2026-03-24؛ اقرأها قبل الاعتماد عليها.",
          "تعرض صفحة النبذة عنوان شركة NetEase في بكين؛ واتفاقية الخدمة بالصينية.",
          "قد يؤثر التحكم في المتصفح والحاسوب على حساباتك وملفاتك: اختر أولاً إعداد أذونات مقيِّداً."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LobsterAI مقارنة بالبدائل",
        "content": [
          "هذه الأدوات أيضاً وكلاء لسطح المكتب."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "LobsterAI",
            "اخترها إذا": "أردت وكيلاً لملفات Office وتطبيقات الدردشة",
            "السعر": "التطبيق مجاني؛ رصيد للنماذج المدمجة"
          },
          {
            "الأداة": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "اخترها إذا": "أردت مساعداً مستضافاً ذاتياً بذاكرة وقنوات دردشة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Halo](/ar/power-local-llm/halo-review)",
            "اخترها إذا": "أردت محطة سطح مكتب بوكلاء ومتصفح ومستندات Office",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Atomic Bot](/ar/power-local-llm/atomic-bot-review)",
            "اخترها إذا": "أردت زميل عمل لسطح المكتب والسحابة مبنياً على OpenClaw",
            "السعر": "مجاني محلياً وباقات مستضافة مدفوعة"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اخترها إذا": "أردت وكيلاً يحسّن نفسه بذاكرة دائمة",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل LobsterAI مجاني؟",
            "a": "التطبيق برخصة MIT ومجاني. النماذج المدمجة تعمل برصيد أو اشتراك بعد تسجيل الدخول؛ ولا تستخدمه النماذج المحلية والمفاتيح الخاصة."
          },
          {
            "q": "على أي أنظمة يعمل؟",
            "a": "macOS 13 أو أحدث وWindows 10 أو 11 (x64). وتوجد تطبيقات مرافقة لـ iOS وAndroid وHarmonyOS للتحكم عن بُعد."
          },
          {
            "q": "هل يدعم MCP؟",
            "a": "نعم، يذكر README دعم MCP إلى جانب الإضافات والعمل متعدد الوكلاء."
          },
          {
            "q": "أين مقر الشركة؟",
            "a": "تعرض صفحة النبذة عنواناً لـ NetEase في بكين، وتذكر اتفاقية الخدمة شركة NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب LobsterAI من يريد وكيل سطح مكتب مفتوح المصدر لملفات Office وتطبيقات الدردشة يستخدم نماذج Ollama أو LM Studio، ويقبل برنامجاً من شركة مقرها الصين.",
          "التحفظات: النماذج المدمجة تتطلب تسجيل الدخول، والبحث في الويب والمزامنة يستخدمان الشبكة، واتفاقية الخدمة بالصينية، ولم تختبره PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/netease-youdao/LobsterAI#readme) — الميزات والمنصات والنماذج والقياس عن بُعد.",
          "[الإصدارات](https://github.com/netease-youdao/LobsterAI/releases) — الإصدار 2026.12.22 والمثبّتات.",
          "[الموقع](https://lobsterai.youdao.com/en) — صفحة المنتج والتنزيلات.",
          "[صفحة النبذة](https://lobsterai.youdao.com/about) — عنوان الشركة.",
          "[اتفاقية الخدمة](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html) — شروط النماذج المدمجة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة QwenPaw](/ar/power-local-llm/qwenpaw-review) — مساعد شخصي مستضاف ذاتياً.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل يمكن لـ LobsterAI استخدامها.",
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
    "heroImage": "/images/lobsterai-review-hero-ko.webp",
    "title": "LobsterAI 리뷰: 파일과 작업을 처리하는 데스크톱 AI 에이전트",
    "seoTitle": "LobsterAI 리뷰: 로컬 AI 지원 데스크톱 에이전트",
    "intro": "LobsterAI는 NetEase Youdao가 만든 오픈소스 데스크톱 AI 에이전트입니다. Office 문서를 편집하고, 브라우저와 컴퓨터를 제어하고, 예약 작업을 실행하며, WeChat, Feishu, Telegram 같은 채팅 앱에서도 응답합니다. 로그인 후 내장 모델을 쓰거나 Ollama와 LM Studio로 내 모델을 쓸 수 있습니다. 이 리뷰는 설치, 로컬 모델, 데이터 처리, 대안을 다룹니다.",
    "metaDescription": "LobsterAI는 Office 파일, 브라우저 작업, 채팅 앱을 지원하는 MIT 라이선스 데스크톱 AI 에이전트입니다. Ollama와 LM Studio 로컬 모델, 설치, 개인정보를 정리했습니다.",
    "twitterDescription": "LobsterAI 리뷰: Ollama나 LM Studio의 로컬 모델도 쓸 수 있는 데스크톱 AI 에이전트. 자료를 확인했으며 직접 테스트하지는 않았습니다.",
    "audience": "파일과 Office 문서를 다루고 채팅 앱에서도 부를 수 있는 데스크톱 에이전트를 원하며, 중국에 본사를 둔 기업의 소프트웨어를 받아들일 수 있는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lobsterai review",
    "targetKeywords": [
      "lobsterai 리뷰",
      "lobsterai ollama",
      "lobsterai 로컬 모델",
      "lobsterai 데스크톱 에이전트",
      "netease youdao ai 에이전트"
    ],
    "current_models_mentioned": [
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LobsterAI는 macOS와 Windows에서 실행되는 MIT 라이선스 데스크톱 에이전트로, 내 파일을 다루고 Ollama나 LM Studio의 로컬 모델도 쓸 수 있습니다.** 로그인 후에는 내장 모델도 쓸 수 있지만, 웹 검색, 커넥터, 휴대폰 동기화는 여전히 네트워크를 사용합니다. 이 리뷰는 저장소와 웹사이트를 바탕으로 했으며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "LobsterAI를 로컬 모델만으로 쓸 수 있습니까?",
        "answer": "모델 설정 가이드에 Ollama와 LM Studio용 로컬 프리셋이 있어 로컬 모델로 에이전트를 구동할 수 있습니다. 다만 웹 검색, 커넥터, 동기화는 켜면 네트워크를 사용합니다.",
        "bullets": [
          "MIT 라이선스. macOS 13 이상과 Windows 10 또는 11용 데스크톱 설치 파일이 있습니다.",
          "로컬 프리셋: Ollama는 `http://localhost:11434/v1`, LM Studio는 `http://localhost:1234/v1`.",
          "텔레메트리는 기본으로 꺼져 있고, 휴대폰을 연결하면 클라우드 동기화가 켜집니다."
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
        "label": "LobsterAI 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is"
      },
      {
        "label": "로컬 모델 설정",
        "anchor": "local-setup"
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
            "text": "LobsterAI는 Office 파일을 편집하고, 브라우저와 컴퓨터를 사용하며, 채팅 앱에서 응답하는 오픈소스 데스크톱 AI 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "설치한 뒤 내장 모델이나 내 모델을 고르고 작업을 맡기면, 내 파일을 다루고 일정에 맞춰 실행할 수도 있습니다."
          }
        ],
        "items": [
          "함께 제공되는 DeepSeek Harness를 기반으로 하며, 권한 프리셋으로 허용 범위를 조절합니다.",
          "기억은 로컬 Markdown 파일로 저장되며 MCP, 플러그인, 다중 에이전트를 지원합니다.",
          "채널에는 WeChat, WeCom, DingTalk, Feishu 또는 Lark, QQ, Telegram, Discord 등이 있습니다.",
          "릴리스 2026.12.22는 2026년 12월 22일에 공개되었습니다.",
          "내장 모델은 로그인이 필요하며, 신규 사용자에게는 0.01위안(CNY)에 1,000크레딧을 주는 프로모션이 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "LobsterAI 받기",
        "content": [
          "**웹사이트나 GitHub 릴리스 페이지에서 macOS 또는 Windows 설치 파일을 내려받아 로그인하거나 내 모델을 추가합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[lobsterai.youdao.com](https://lobsterai.youdao.com/en)"
          },
          {
            "항목": "다운로드(macOS, Windows)",
            "링크": "[GitHub의 LobsterAI 릴리스](https://github.com/netease-youdao/LobsterAI/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 LobsterAI](https://github.com/netease-youdao/LobsterAI)"
          },
          {
            "항목": "소개 페이지",
            "링크": "[LobsterAI 소개](https://lobsterai.youdao.com/about)"
          },
          {
            "항목": "서비스 약관",
            "링크": "[서비스 약관(중국어)](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html)"
          }
        ],
        "note": "릴리스 2026.12.22에는 macOS(Apple silicon과 Intel)용 디스크 이미지와 SHA256 체크섬이 있는 Windows x64 설치 파일이 있습니다. README는 macOS 13 이상과 Windows 10 또는 11(x64)을 명시합니다. 사이트에는 영어 버전이 있으며, iOS, Android, HarmonyOS 보조 앱은 중국 본토 스토어에 올라 있습니다. 고정된 최소 하드웨어 사양은 찾지 못했으며 실행하는 모델에 따라 달라집니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "LobsterAI"
        ],
        "rows": [
          {
            "항목": "버전",
            "LobsterAI": "2026.12.22"
          },
          {
            "항목": "최근 업데이트",
            "LobsterAI": "2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            "LobsterAI": "MIT"
          },
          {
            "항목": "플랫폼",
            "LobsterAI": "macOS, Windows"
          },
          {
            "항목": "로컬 모델",
            "LobsterAI": "Ollama, LM Studio, OpenAI 호환 API"
          },
          {
            "항목": "가격",
            "LobsterAI": "앱은 무료, 내장 모델은 크레딧제"
          },
          {
            "항목": "회사",
            "LobsterAI": "NetEase Youdao (Hangzhou) / NetEase(베이징)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "LobsterAI가 하는 일",
        "content": [
          "**LobsterAI는 채팅 창에서 답하는 데 그치지 않고 내 컴퓨터에서 직접 일하는 데스크톱 에이전트입니다.** Word, Excel, PowerPoint 파일을 실시간으로 편집하고, 웹을 탐색하고, 컴퓨터를 조작하고, 예약 작업을 실행할 수 있습니다.",
          "여러 에이전트를 병렬로 실행할 수 있고 MCP 서버와 플러그인으로 확장하며, 권한 프리셋이 각 에이전트가 할 수 있는 일을 제한합니다.",
          "WeChat, WeCom, DingTalk, Feishu 또는 Lark, QQ, Telegram, Discord 같은 채팅 앱이나 보조 휴대폰 앱에서 지시할 수 있습니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "로컬 모델 설정",
        "content": [
          "**모델 설정에서 Ollama 또는 LM Studio 프리셋을 골라 로컬 모델을 추가합니다.** 내장 모델은 로그인이 필요하지만, 내 키와 엔드포인트는 필요하지 않습니다."
        ],
        "columns": [
          "옵션",
          "엔드포인트 또는 조건"
        ],
        "rows": [
          {
            "옵션": "Ollama(로컬)",
            "엔드포인트 또는 조건": "`http://localhost:11434/v1`"
          },
          {
            "옵션": "LM Studio(로컬)",
            "엔드포인트 또는 조건": "`http://localhost:1234/v1`"
          },
          {
            "옵션": "OpenAI 호환 API",
            "엔드포인트 또는 조건": "내 기본 URL과 API 키"
          },
          {
            "옵션": "내장 모델",
            "엔드포인트 또는 조건": "로그인, 크레딧 또는 구독"
          },
          {
            "옵션": "웹 검색 / 커넥터",
            "엔드포인트 또는 조건": "로컬 모델이어도 네트워크 사용"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**로컬 모델을 쓰면 프롬프트는 내 컴퓨터에 남지만, 로그인, 내장 모델, 웹 검색, 커넥터, 휴대폰 동기화는 네트워크를 사용합니다.** PromptQuorum은 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "README는 텔레메트리가 기본으로 비활성화되어 있고 기억이 로컬 Markdown 파일로 저장된다고 설명합니다.",
          "프로젝트에 따르면 휴대폰을 연결하면 클라우드 동기화가 켜집니다.",
          "내장 모델은 로그인 후 2026-03-24부터 시행된 NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd.의 서비스 약관에 따라 동작하므로, 의존하기 전에 읽어 보십시오.",
          "소개 페이지에는 NetEase의 베이징 회사 주소가 있고, 서비스 약관은 중국어입니다.",
          "브라우저와 컴퓨터 제어는 내 계정과 파일에 작용할 수 있으므로, 먼저 제한적인 권한 프리셋을 고르십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "LobsterAI와 대안 비교",
        "content": [
          "아래 도구도 데스크톱용 에이전트입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "LobsterAI",
            "이럴 때 선택": "Office 파일과 채팅 앱을 위한 에이전트를 원할 때",
            "가격": "앱 무료, 내장 모델은 크레딧"
          },
          {
            "도구": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "이럴 때 선택": "기억과 채팅 채널을 갖춘 자체 호스팅 어시스턴트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Halo](/ko/power-local-llm/halo-review)",
            "이럴 때 선택": "에이전트, 브라우저, Office를 갖춘 데스크톱 작업 환경을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Atomic Bot](/ko/power-local-llm/atomic-bot-review)",
            "이럴 때 선택": "OpenClaw 기반의 데스크톱·클라우드 동료를 원할 때",
            "가격": "로컬은 무료, 호스팅 요금제는 유료"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "스스로 개선되고 기억을 유지하는 에이전트를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LobsterAI는 무료입니까?",
            "a": "앱은 MIT 라이선스이며 무료입니다. 내장 모델은 로그인 후 크레딧이나 구독으로 동작하며, 로컬 모델과 내 키는 이를 쓰지 않습니다."
          },
          {
            "q": "어떤 시스템에서 실행됩니까?",
            "a": "macOS 13 이상과 Windows 10 또는 11(x64)입니다. 원격 제어용으로 iOS, Android, HarmonyOS 보조 앱이 있습니다."
          },
          {
            "q": "MCP를 지원합니까?",
            "a": "네, README는 플러그인과 다중 에이전트 작업과 함께 MCP 지원을 들고 있습니다."
          },
          {
            "q": "회사는 어디에 있습니까?",
            "a": "소개 페이지에 NetEase의 베이징 주소가 있고, 서비스 약관에는 NetEase Youdao (Hangzhou) Intelligent Technology Co., Ltd.가 명시되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "LobsterAI는 Office 파일과 채팅 앱을 위한 오픈소스 데스크톱 에이전트를 원하고 Ollama나 LM Studio 모델을 쓰고 싶으며, 중국에 본사를 둔 기업의 소프트웨어를 받아들일 수 있는 사람에게 맞습니다.",
          "유의할 점: 내장 모델은 로그인이 필요하고, 웹 검색과 동기화는 네트워크를 쓰며, 서비스 약관은 중국어이고, PromptQuorum이 직접 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/netease-youdao/LobsterAI#readme) — 기능, 플랫폼, 모델, 텔레메트리.",
          "[릴리스](https://github.com/netease-youdao/LobsterAI/releases) — 릴리스 2026.12.22와 설치 파일.",
          "[웹사이트](https://lobsterai.youdao.com/en) — 제품 페이지와 다운로드.",
          "[소개 페이지](https://lobsterai.youdao.com/about) — 회사 주소.",
          "[서비스 약관](https://c.youdao.com/dict/hardware/lobsterai/lobsterai_service.html) — 내장 모델 이용 조건."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[QwenPaw 리뷰](/ko/power-local-llm/qwenpaw-review) — 자체 호스팅 개인 어시스턴트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — LobsterAI가 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
