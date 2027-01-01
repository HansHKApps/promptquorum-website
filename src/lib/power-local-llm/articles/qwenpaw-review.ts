// QwenPaw Review: personal AI agent with memory and a local runtime
// Slug: qwenpaw-review
// Facts read 2026-12-22 from the agentscope-ai/QwenPaw README, releases and SECURITY.md (GitHub API) and qwenpaw.agentscope.io. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest commit 2026-12-30, release 2.3.1.post1 on 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-en.webp",
    "title": "QwenPaw Review: A Personal Agent With Its Own Local Models",
    "seoTitle": "QwenPaw Review: Personal Agent With Its Own Local Models",
    "intro": "QwenPaw is an open-source personal AI assistant from the AgentScope team. It keeps memory across conversations, connects to chat apps such as Discord, Telegram and DingTalk, and can run models locally through the QwenPaw Local plugin, Ollama or LM Studio. This review covers installation, local models, data handling and alternatives.",
    "metaDescription": "QwenPaw offers its own agent-tuned Flash models for local use, plus memory, skills and chat channels. Setup, hardware, local backends and alternatives.",
    "twitterDescription": "QwenPaw offers its own agent-tuned Flash models for local use, plus memory, skills and chat channels. Setup, hardware, local backends and alternatives.",
    "audience": "People who want a self-hosted personal assistant with memory and chat-app access and are comfortable with a terminal or a beta desktop app.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qwenpaw review",
    "targetKeywords": [
      "qwenpaw review",
      "qwenpaw ollama",
      "qwenpaw local models",
      "qwenpaw desktop app",
      "open source personal ai assistant"
    ],
    "current_models_mentioned": [
      "QwenPaw-Flash"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QwenPaw has its own QwenPaw-Flash models, which the project says are trained for agent tasks and can run on your own computer with no API key.** It is an Apache-2.0 personal assistant that remembers across sessions. Local backends are the optional QwenPaw Local plugin, Ollama and LM Studio; cloud providers need a key.",
    "quickAnswerTop": {
      "en": {
        "question": "Does QwenPaw run fully locally?",
        "answer": "It can. Choose QwenPaw Local, Ollama or LM Studio as the model backend and no API key or cloud model is needed; the project says data stays on your machine when you deploy it locally.",
        "bullets": [
          "The QwenPaw team publishes its own QwenPaw-Flash models for local agent work.",
          "Apache-2.0 licence; install with pip, a script, Docker or a beta desktop app.",
          "Connects to channels such as DingTalk, Lark, WeChat, Discord and Telegram.",
          "The interactive `qwenpaw init` asks about anonymous usage data; `--defaults` accepts it automatically."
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
        "label": "Get QwenPaw",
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
        "label": "Setup Step by Step",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Setup",
        "anchor": "local-setup"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "QwenPaw is an open-source personal AI assistant you run yourself, with long-term memory, skills and chat-app channels."
          },
          {
            "type": "plain-terms",
            "text": "You install it, pick a model and talk to it in a web console, a terminal or your chat apps while it remembers earlier work."
          }
        ],
        "items": [
          "Three-layer memory: live working context, full history and a personal knowledge base in Markdown, powered by ReMe.",
          "QwenPaw-Flash models (2B, 4B, 9B, 35B-A3B, 27B) are trained for agent tasks; run them with the optional QwenPaw Local plugin, Ollama or LM Studio.",
          "Skills, plugins and MCP extend it; a sandbox, tool guard and file guard check risky actions.",
          "Version 2.3.1.post1 was released on 25 December 2026.",
          "The desktop app is labelled Beta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum did not test QwenPaw hands-on; statements come from the project's repository, website and documentation."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get QwenPaw",
        "content": [
          "**Run `pip install qwenpaw`, then `qwenpaw init` and `qwenpaw app`, and open the console at `http://127.0.0.1:8088/`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[qwenpaw.agentscope.io](https://qwenpaw.agentscope.io/)"
          },
          {
            "Item": "Python package",
            "Link": "[qwenpaw on PyPI](https://pypi.org/project/qwenpaw/)"
          },
          {
            "Item": "Desktop app (Beta)",
            "Link": "[Download page](https://qwenpaw.agentscope.io/downloads)"
          },
          {
            "Item": "Source code",
            "Link": "[QwenPaw on GitHub](https://github.com/agentscope-ai/QwenPaw)"
          },
          {
            "Item": "Documentation",
            "Link": "[QwenPaw documentation](https://qwenpaw.agentscope.io/docs)"
          }
        ],
        "note": "The pip route needs Python 3.11 to 3.13. The desktop app needs Windows 10 or newer or macOS 14 or newer (Apple Silicon); the macOS build is not signed or notarized, so you confirm it on first launch. Releases also ship a Linux `.deb`."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "QwenPaw"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "QwenPaw": "2.3.1.post1 (25 December 2026)"
          },
          {
            "Attribute": "Last updated",
            "QwenPaw": "30 December 2026"
          },
          {
            "Attribute": "Licence",
            "QwenPaw": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "QwenPaw": "Windows, macOS, Linux; Docker"
          },
          {
            "Attribute": "Local models",
            "QwenPaw": "QwenPaw Local (llama.cpp plugin), Ollama, LM Studio"
          },
          {
            "Attribute": "Price",
            "QwenPaw": "Free"
          },
          {
            "Attribute": "Company",
            "QwenPaw": "AgentScope team (no company address found)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What QwenPaw Does",
        "content": [
          "**QwenPaw (Qwen Personal Agent Workstation) is one personal assistant with memory, skills and many ways to reach it.** You can use it in a web console, a terminal UI, a desktop app or chat apps such as DingTalk, Lark, WeChat, Discord, Telegram and iMessage.",
          "It can schedule recurring tasks, process PDF, Word, Excel and PowerPoint files, search the web, run several agents with their own memory and skills, and call MCP tools.",
          "Models come from the optional QwenPaw Local plugin, Ollama, LM Studio or more than 14 cloud providers; cloud providers need an API key."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Setup Step by Step",
        "content": [
          "**The shortest route is pip, then a model.**"
        ],
        "numberedItems": [
          "Install Python 3.11 to 3.13, then run `pip install qwenpaw`.",
          "Run `qwenpaw init` and answer the questions, including the one on anonymous usage data.",
          "Run `qwenpaw app` and open `http://127.0.0.1:8088/`.",
          "Open `Settings > Models` and pick a local backend or a cloud provider.",
          "For a local model, set the context length to at least 32k and send a test message."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**The model you choose sets the memory need.**"
        ],
        "items": [
          "**Windows desktop app:** Windows 10 or later, x64.",
          "**macOS desktop app:** macOS 14 or later on Apple Silicon; Intel Macs use the Python install.",
          "**Linux desktop app:** Ubuntu 24.04 or Debian 13 or newer, about 3.5 GB of disk after installation.",
          "**Models:** QwenPaw-Flash 2B, 4B and 9B come as original, 4-bit and 8-bit versions for different VRAM budgets; longer context needs more memory.",
          "**Acceleration:** QwenPaw Local uses Metal on Apple Silicon, CUDA if the installed runtime includes it, and the CPU otherwise."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Local Model Setup",
        "content": [
          "**Pick a local backend in `Settings > Models` of the console; none of the three needs an API key.** In Docker, point the base URL at `http://host.docker.internal:11434` for Ollama."
        ],
        "columns": [
          "Backend",
          "How to set it up"
        ],
        "rows": [
          {
            "Backend": "QwenPaw Local (llama.cpp)",
            "How to set it up": "Official plugin: install it under `Settings > Extension`, then install llama.cpp and a model; the docs say it is still in testing"
          },
          {
            "Backend": "Ollama",
            "How to set it up": "Install and start Ollama; set the context length to at least 32k"
          },
          {
            "Backend": "LM Studio",
            "How to set it up": "Install and start LM Studio; enable Local Server"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Recurring task.** Create a scheduled job under `Control > Cron Jobs`, for example a daily summary.",
          "**Chat app.** Connect Telegram, Discord or DingTalk and message the assistant from your phone.",
          "**Office files.** Give it a PDF, Word or Excel file and ask questions about it."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Context too short.** The [FAQ](https://qwenpaw.agentscope.io/docs/faq) says Ollama and LM Studio models need at least 32k, or multi-step tasks and memory of earlier instructions suffer.",
          "**Docker and localhost.** Inside the container, `localhost` is the container; use `http://host.docker.internal:11434` for Ollama on the host.",
          "**Port 8088 blocked on Windows.** Hyper-V or WSL2 can reserve it; start with `qwenpaw app --port 8090`.",
          "**Looking for QwenPaw Local on a fresh install.** It appears after you install the official plugin."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, a local deployment keeps QwenPaw’s data on your machine, apart from the anonymous usage data described below; cloud providers and channels receive what you send through them.**"
        ],
        "items": [
          "The README says a local deployment keeps data on your machine, with no third-party hosting and no data upload.",
          "During `qwenpaw init` it sends anonymous usage data once per version: QwenPaw version, install method, OS and version, Python version, CPU architecture and GPU availability. The interactive prompt asks you to opt in; `--defaults` accepts it automatically.",
          "Cloud model providers you configure and channels such as Discord or Telegram receive the content you send through them.",
          "The project lists a sandbox, tool guard, file guard, skill scanner and access policy.",
          "Plugins and skills can come from a marketplace, so check what you install."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "QwenPaw vs. Alternatives",
        "content": [
          "These are also personal assistants you run yourself."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "QwenPaw",
            "Pick it when": "You want memory, skills and many chat-app channels in one assistant",
            "Price": "Free"
          },
          {
            "Tool": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a self-improving personal agent with persistent memory",
            "Price": "Free"
          },
          {
            "Tool": "[Atomic Bot](/power-local-llm/atomic-bot-review)",
            "Pick it when": "You want a desktop and cloud coworker built on OpenClaw",
            "Price": "Free to run locally, paid hosted plans"
          },
          {
            "Tool": "[Arden](/power-local-llm/arden-review)",
            "Pick it when": "You have an Apple silicon Mac and want an assistant in your files and apps",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is QwenPaw free?",
            "a": "The code is Apache-2.0 and free. Cloud model providers bill you separately if you use them."
          },
          {
            "q": "Which chat apps does it support?",
            "a": "The README lists DingTalk, Lark, WeChat, Discord, Telegram, iMessage and QQ; the website adds channels such as Mattermost, Matrix and WeCom."
          },
          {
            "q": "Is there a desktop app?",
            "a": "Yes, a Tauri build labelled Beta for Windows and macOS, plus a Linux `.deb` in the 2.3.1 release."
          },
          {
            "q": "Does it support MCP?",
            "a": "Yes, the README lists MCP integration for external tools."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "QwenPaw suits people who want a self-hosted personal assistant with memory and many chat-app channels and who are comfortable with a terminal or a beta desktop app.",
          "The reservations: the desktop app is Beta, the QwenPaw Local plugin is still in testing, `--defaults` accepts anonymous usage data automatically, and hardware needs depend on the model."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — features, install options, local models, telemetry.",
          "[Releases](https://github.com/agentscope-ai/QwenPaw/releases) — version 2.3.1.post1 and desktop files.",
          "[Website](https://qwenpaw.agentscope.io/) — channels and install options.",
          "[Licence](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0.",
          "[Local model docs](https://qwenpaw.agentscope.io/docs/models) — QwenPaw Local plugin, Ollama, LM Studio.",
          "[FAQ](https://qwenpaw.agentscope.io/docs/faq) and [desktop guide](https://qwenpaw.agentscope.io/docs/desktop) — troubleshooting and system requirements."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LobsterAI Review](/power-local-llm/lobsterai-review) — a desktop agent for files and tasks.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime QwenPaw can use.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "own agent-tuned local models",
      "fact": "The README says the project offers QwenPaw-Flash models (2B to 35B-A3B) trained for agent tasks that run locally with no API key.",
      "sourceUrl": "https://github.com/agentscope-ai/QwenPaw#readme",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-de.webp",
    "title": "QwenPaw Rezension: persönlicher Agent mit eigenen lokalen Modellen",
    "seoTitle": "QwenPaw Rezension: Agent mit eigenen lokalen Modellen",
    "intro": "QwenPaw ist ein quelloffener persönlicher KI-Assistent des AgentScope-Teams. Er behält Gedächtnis über Gespräche hinweg, verbindet sich mit Chat-Apps wie Discord, Telegram und DingTalk und kann Modelle lokal über das Plugin QwenPaw Local, Ollama oder LM Studio ausführen. Diese Rezension behandelt Installation, lokale Modelle, Datenumgang und Alternativen.",
    "metaDescription": "QwenPaw bietet eigene, auf Agentenaufgaben trainierte Flash-Modelle für den lokalen Betrieb. Einrichtung, Hardware, Backends und Alternativen.",
    "twitterDescription": "QwenPaw bietet eigene, auf Agentenaufgaben trainierte Flash-Modelle für den lokalen Betrieb. Einrichtung, Hardware, Backends und Alternativen.",
    "audience": "Menschen, die einen selbst gehosteten persönlichen Assistenten mit Gedächtnis und Zugriff über Chat-Apps wollen und mit Terminal oder einer Beta-Desktop-App zurechtkommen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qwenpaw review",
    "targetKeywords": [
      "qwenpaw test",
      "qwenpaw ollama",
      "qwenpaw lokale modelle",
      "qwenpaw desktop app",
      "open source persönlicher ki assistent"
    ],
    "current_models_mentioned": [
      "QwenPaw-Flash"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QwenPaw bringt eigene QwenPaw-Flash-Modelle mit, die laut Projekt auf Agentenaufgaben trainiert sind und ohne API-Schlüssel auf Ihrem Rechner laufen.** Es ist ein persönlicher Assistent unter Apache-2.0, der sich über Sitzungen hinweg erinnert. Lokale Backends sind das optionale Plugin QwenPaw Local, Ollama und LM Studio; Cloud-Anbieter brauchen einen Schlüssel.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft QwenPaw vollständig lokal?",
        "answer": "Das ist möglich. Wählen Sie QwenPaw Local, Ollama oder LM Studio als Modell-Backend, dann sind weder API-Schlüssel noch Cloud-Modell nötig; laut Projekt bleiben die Daten bei lokaler Bereitstellung auf Ihrem Rechner.",
        "bullets": [
          "Das QwenPaw-Team veröffentlicht eigene QwenPaw-Flash-Modelle für lokale Agentenaufgaben.",
          "Apache-2.0-Lizenz; Installation per pip, Skript, Docker oder Beta-Desktop-App.",
          "Verbindet sich mit Kanälen wie DingTalk, Lark, WeChat, Discord und Telegram.",
          "Das interaktive `qwenpaw init` fragt nach anonymen Nutzungsdaten; `--defaults` stimmt automatisch zu."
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
        "label": "QwenPaw holen",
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
        "label": "Einrichtung Schritt für Schritt",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokales Modell einrichten",
        "anchor": "local-setup"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "QwenPaw ist ein quelloffener persönlicher KI-Assistent zum Selbstbetrieb, mit Langzeitgedächtnis, Skills und Chat-Kanälen."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren ihn, wählen ein Modell und sprechen mit ihm in einer Web-Konsole, im Terminal oder in Ihren Chat-Apps, während er frühere Arbeit behält."
          }
        ],
        "items": [
          "Dreischichtiges Gedächtnis: laufender Arbeitskontext, vollständiger Verlauf und eine persönliche Wissensbasis in Markdown, betrieben von ReMe.",
          "QwenPaw-Flash-Modelle (2B, 4B, 9B, 35B-A3B, 27B) sind für Agentenaufgaben trainiert; sie laufen mit dem optionalen Plugin QwenPaw Local, Ollama oder LM Studio.",
          "Skills, Plugins und MCP erweitern ihn; Sandbox, Tool Guard und File Guard prüfen riskante Aktionen.",
          "Version 2.3.1.post1 erschien am 25. Dezember 2026.",
          "Die Desktop-App ist als Beta gekennzeichnet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat QwenPaw nicht selbst getestet; die Angaben stammen aus Repository, Website und Dokumentation des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "QwenPaw herunterladen",
        "content": [
          "**Führen Sie `pip install qwenpaw` aus, dann `qwenpaw init` und `qwenpaw app`, und öffnen Sie die Konsole unter `http://127.0.0.1:8088/`.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[qwenpaw.agentscope.io](https://qwenpaw.agentscope.io/)"
          },
          {
            "Angebot": "Python-Paket",
            "Link": "[qwenpaw auf PyPI](https://pypi.org/project/qwenpaw/)"
          },
          {
            "Angebot": "Desktop-App (Beta)",
            "Link": "[Download-Seite](https://qwenpaw.agentscope.io/downloads)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[QwenPaw auf GitHub](https://github.com/agentscope-ai/QwenPaw)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[QwenPaw-Dokumentation](https://qwenpaw.agentscope.io/docs)"
          }
        ],
        "note": "Der pip-Weg braucht Python 3.11 bis 3.13. Die Desktop-App braucht Windows 10 oder neuer oder macOS 14 oder neuer (Apple Silicon); die macOS-Version ist nicht signiert oder notarisiert, Sie bestätigen sie beim ersten Start. Die Releases enthalten auch ein Linux-`.deb`."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "QwenPaw"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "QwenPaw": "2.3.1.post1 (25. Dezember 2026)"
          },
          {
            "Merkmal": "Letztes Update",
            "QwenPaw": "30. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "QwenPaw": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "QwenPaw": "Windows, macOS, Linux; Docker"
          },
          {
            "Merkmal": "Lokale Modelle",
            "QwenPaw": "QwenPaw Local (llama.cpp-Plugin), Ollama, LM Studio"
          },
          {
            "Merkmal": "Preis",
            "QwenPaw": "Kostenlos"
          },
          {
            "Merkmal": "Firma",
            "QwenPaw": "AgentScope-Team (keine Firmenadresse gefunden)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was QwenPaw macht",
        "content": [
          "**QwenPaw (Qwen Personal Agent Workstation) ist ein persönlicher Assistent mit Gedächtnis, Skills und vielen Zugangswegen.** Sie nutzen ihn in einer Web-Konsole, einer Terminal-Oberfläche, einer Desktop-App oder Chat-Apps wie DingTalk, Lark, WeChat, Discord, Telegram und iMessage.",
          "Er kann wiederkehrende Aufgaben planen, PDF-, Word-, Excel- und PowerPoint-Dateien verarbeiten, im Web suchen, mehrere Agenten mit eigenem Gedächtnis und eigenen Skills betreiben und MCP-Werkzeuge aufrufen.",
          "Modelle kommen aus dem optionalen Plugin QwenPaw Local, aus Ollama, LM Studio oder von mehr als 14 Cloud-Anbietern; Cloud-Anbieter brauchen einen API-Schlüssel."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Einrichtung Schritt für Schritt",
        "content": [
          "**Der kürzeste Weg ist pip und dann ein Modell.**"
        ],
        "numberedItems": [
          "Python 3.11 bis 3.13 installieren und `pip install qwenpaw` ausführen.",
          "`qwenpaw init` ausführen und die Fragen beantworten, auch die zu anonymen Nutzungsdaten.",
          "`qwenpaw app` starten und `http://127.0.0.1:8088/` öffnen.",
          "`Settings > Models` öffnen und ein lokales Backend oder einen Cloud-Anbieter wählen.",
          "Bei lokalen Modellen die Kontextlänge auf mindestens 32k setzen und eine Testnachricht senden."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Das gewählte Modell bestimmt den Speicherbedarf.**"
        ],
        "items": [
          "**Windows-App:** Windows 10 oder neuer, x64.",
          "**macOS-App:** macOS 14 oder neuer auf Apple Silicon; Intel-Macs nutzen die Python-Installation.",
          "**Linux-App:** Ubuntu 24.04 oder Debian 13 oder neuer, nach der Installation etwa 3,5 GB Speicherplatz.",
          "**Modelle:** QwenPaw-Flash 2B, 4B und 9B gibt es als Original-, 4-Bit- und 8-Bit-Versionen für verschiedene VRAM-Budgets; längerer Kontext braucht mehr Speicher.",
          "**Beschleunigung:** QwenPaw Local nutzt Metal auf Apple Silicon, CUDA, falls die installierte Laufzeit es enthält, sonst die CPU."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Lokales Modell einrichten",
        "content": [
          "**Wählen Sie in der Konsole unter `Settings > Models` ein lokales Backend; keines der drei braucht einen API-Schlüssel.** In Docker zeigen Sie die Basis-URL für Ollama auf `http://host.docker.internal:11434`."
        ],
        "columns": [
          "Backend",
          "So richten Sie es ein"
        ],
        "rows": [
          {
            "Backend": "QwenPaw Local (llama.cpp)",
            "So richten Sie es ein": "Offizielles Plugin: unter `Settings > Extension` installieren, dann llama.cpp und ein Modell; laut Doku noch in der Testphase"
          },
          {
            "Backend": "Ollama",
            "So richten Sie es ein": "Ollama installieren und starten; Kontextlänge auf mindestens 32k setzen"
          },
          {
            "Backend": "LM Studio",
            "So richten Sie es ein": "LM Studio installieren und starten; den lokalen Server aktivieren"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Wiederkehrende Aufgabe.** Unter `Control > Cron Jobs` einen Zeitplan anlegen, etwa eine tägliche Zusammenfassung.",
          "**Chat-App.** Telegram, Discord oder DingTalk verbinden und den Assistenten vom Telefon aus anschreiben.",
          "**Office-Dateien.** Eine PDF-, Word- oder Excel-Datei übergeben und Fragen dazu stellen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Kontext zu kurz.** Laut [FAQ](https://qwenpaw.agentscope.io/docs/faq) brauchen Modelle in Ollama und LM Studio mindestens 32k, sonst leiden mehrstufige Aufgaben und das Erinnern früherer Anweisungen.",
          "**Docker und localhost.** Im Container meint `localhost` den Container selbst; für Ollama auf dem Host `http://host.docker.internal:11434` verwenden.",
          "**Port 8088 unter Windows belegt.** Hyper-V oder WSL2 können ihn reservieren; mit `qwenpaw app --port 8090` starten.",
          "**QwenPaw Local nach der Neuinstallation gesucht.** Es erscheint erst nach Installation des offiziellen Plugins."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt bleiben die Daten von QwenPaw bei lokalem Betrieb auf Ihrem Rechner, abgesehen von den unten beschriebenen anonymen Nutzungsdaten; Cloud-Anbieter und Kanäle erhalten, was Sie darüber senden.**"
        ],
        "items": [
          "Laut README bleiben die Daten bei lokaler Bereitstellung auf Ihrem Rechner, ohne Hosting durch Dritte und ohne Datenupload.",
          "Bei `qwenpaw init` sendet es einmal pro Version anonyme Nutzungsdaten: QwenPaw-Version, Installationsart, Betriebssystem samt Version, Python-Version, CPU-Architektur und GPU-Verfügbarkeit. Die interaktive Abfrage fragt nach Ihrer Zustimmung; `--defaults` stimmt automatisch zu.",
          "Cloud-Modellanbieter, die Sie einrichten, und Kanäle wie Discord oder Telegram erhalten die Inhalte, die Sie darüber senden.",
          "Das Projekt nennt Sandbox, Tool Guard, File Guard, Skill Scanner und Zugriffsrichtlinie.",
          "Plugins und Skills können aus einem Marktplatz stammen; prüfen Sie, was Sie installieren."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "QwenPaw im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge sind persönliche Assistenten zum Selbstbetrieb."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "QwenPaw",
            "Sinnvoll, wenn": "Sie Gedächtnis, Skills und viele Chat-Kanäle in einem Assistenten wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Sinnvoll, wenn": "Sie einen selbstverbessernden persönlichen Agenten mit dauerhaftem Gedächtnis wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Atomic Bot](/de/power-local-llm/atomic-bot-review)",
            "Sinnvoll, wenn": "Sie einen Desktop- und Cloud-Kollegen auf Basis von OpenClaw wollen",
            "Preis": "Lokal kostenlos, gehostete Tarife kostenpflichtig"
          },
          {
            "Werkzeug": "[Arden](/de/power-local-llm/arden-review)",
            "Sinnvoll, wenn": "Sie einen Mac mit Apple Silicon haben und einen Assistenten in Dateien und Apps wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist QwenPaw kostenlos?",
            "a": "Der Code steht unter Apache-2.0 und ist kostenlos. Cloud-Modellanbieter berechnen Ihnen ihre Nutzung gesondert."
          },
          {
            "q": "Welche Chat-Apps unterstützt es?",
            "a": "Das README nennt DingTalk, Lark, WeChat, Discord, Telegram, iMessage und QQ; die Website ergänzt Kanäle wie Mattermost, Matrix und WeCom."
          },
          {
            "q": "Gibt es eine Desktop-App?",
            "a": "Ja, einen als Beta gekennzeichneten Tauri-Build für Windows und macOS sowie ein Linux-`.deb` im Release 2.3.1."
          },
          {
            "q": "Unterstützt es MCP?",
            "a": "Ja, das README nennt die MCP-Anbindung externer Werkzeuge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "QwenPaw passt zu Menschen, die einen selbst gehosteten persönlichen Assistenten mit Gedächtnis und vielen Chat-Kanälen wollen und mit Terminal oder einer Beta-Desktop-App zurechtkommen.",
          "Die Vorbehalte: Die Desktop-App ist Beta, das Plugin QwenPaw Local ist noch in der Testphase, `--defaults` stimmt anonymen Nutzungsdaten automatisch zu, und der Hardwarebedarf hängt vom Modell ab."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — Funktionen, Installationswege, lokale Modelle, Telemetrie.",
          "[Releases](https://github.com/agentscope-ai/QwenPaw/releases) — Version 2.3.1.post1 und Desktop-Dateien.",
          "[Website](https://qwenpaw.agentscope.io/) — Kanäle und Installationswege.",
          "[Lizenz](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0.",
          "[Doku zu lokalen Modellen](https://qwenpaw.agentscope.io/docs/models) — Plugin QwenPaw Local, Ollama, LM Studio.",
          "[FAQ](https://qwenpaw.agentscope.io/docs/faq) und [Desktop-Anleitung](https://qwenpaw.agentscope.io/docs/desktop) — Fehlerbehebung und Systemanforderungen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LobsterAI-Rezension](/de/power-local-llm/lobsterai-review) — ein Desktop-Agent für Dateien und Aufgaben.",
          "[Ollama-Rezension](/de/power-local-llm/ollama-review) — eine Laufzeit, die QwenPaw nutzen kann.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-es.webp",
    "title": "QwenPaw: reseña de un agente personal con sus modelos locales",
    "seoTitle": "Reseña de QwenPaw: agente con sus propios modelos locales",
    "intro": "QwenPaw es un asistente de IA personal de código abierto del equipo AgentScope. Guarda memoria entre conversaciones, se conecta a apps como Discord, Telegram y DingTalk y puede ejecutar modelos en local con el plugin QwenPaw Local, Ollama o LM Studio. Esta reseña cubre instalación, modelos locales, datos y alternativas.",
    "metaDescription": "QwenPaw ofrece sus propios modelos Flash entrenados para tareas de agente en local. Instalación, hardware, backends y alternativas.",
    "twitterDescription": "QwenPaw ofrece sus propios modelos Flash entrenados para tareas de agente en local. Instalación, hardware, backends y alternativas.",
    "audience": "Personas que quieren un asistente personal autoalojado con memoria y acceso desde apps de chat, y que se manejan con la terminal o una app de escritorio en beta.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qwenpaw review",
    "targetKeywords": [
      "reseña qwenpaw",
      "qwenpaw ollama",
      "qwenpaw modelos locales",
      "qwenpaw app de escritorio",
      "asistente de ia personal código abierto"
    ],
    "current_models_mentioned": [
      "QwenPaw-Flash"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QwenPaw tiene sus propios modelos QwenPaw-Flash, que según el proyecto están entrenados para tareas de agente y funcionan en tu equipo sin clave de API.** Es un asistente personal con licencia Apache-2.0 que recuerda entre sesiones. Los backends locales son el plugin opcional QwenPaw Local, Ollama y LM Studio; los proveedores en la nube necesitan clave.",
    "quickAnswerTop": {
      "es": {
        "question": "¿QwenPaw funciona totalmente en local?",
        "answer": "Puede. Elige QwenPaw Local, Ollama o LM Studio como backend de modelos y no hacen falta clave de API ni modelo en la nube; según el proyecto, los datos se quedan en tu equipo si lo despliegas en local.",
        "bullets": [
          "El equipo de QwenPaw publica sus propios modelos QwenPaw-Flash para tareas de agente en local.",
          "Licencia Apache-2.0; se instala con pip, un script, Docker o una app de escritorio en beta.",
          "Se conecta a canales como DingTalk, Lark, WeChat, Discord y Telegram.",
          "El comando interactivo `qwenpaw init` pregunta por datos de uso anónimos; `--defaults` los acepta automáticamente."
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
        "label": "Obtener QwenPaw",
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
        "label": "Instalación paso a paso",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelo local",
        "anchor": "local-setup"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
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
            "text": "QwenPaw es un asistente de IA personal de código abierto que ejecutas tú, con memoria a largo plazo, skills y canales de chat."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas, eliges un modelo y hablas con él en una consola web, en la terminal o en tus apps de chat mientras recuerda el trabajo anterior."
          }
        ],
        "items": [
          "Memoria en tres capas: contexto de trabajo activo, historial completo y una base de conocimiento personal en Markdown, con ReMe.",
          "Los modelos QwenPaw-Flash (2B, 4B, 9B, 35B-A3B, 27B) están entrenados para tareas de agente; funcionan con el plugin opcional QwenPaw Local, Ollama o LM Studio.",
          "Skills, plugins y MCP lo amplían; un sandbox, un tool guard y un file guard revisan las acciones de riesgo.",
          "La versión 2.3.1.post1 se publicó el 25 de diciembre de 2026.",
          "La app de escritorio está marcada como Beta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado QwenPaw en la práctica; los datos proceden del repositorio, el sitio web y la documentación del proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener QwenPaw",
        "content": [
          "**Ejecuta `pip install qwenpaw`, luego `qwenpaw init` y `qwenpaw app`, y abre la consola en `http://127.0.0.1:8088/`.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[qwenpaw.agentscope.io](https://qwenpaw.agentscope.io/)"
          },
          {
            "Elemento": "Paquete de Python",
            "Enlace": "[qwenpaw en PyPI](https://pypi.org/project/qwenpaw/)"
          },
          {
            "Elemento": "App de escritorio (Beta)",
            "Enlace": "[Página de descarga](https://qwenpaw.agentscope.io/downloads)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[QwenPaw en GitHub](https://github.com/agentscope-ai/QwenPaw)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de QwenPaw](https://qwenpaw.agentscope.io/docs)"
          }
        ],
        "note": "La vía pip requiere Python 3.11 a 3.13. La app de escritorio requiere Windows 10 o posterior o macOS 14 o posterior (Apple Silicon); la versión de macOS no está firmada ni notarizada, así que hay que confirmarla al primer arranque. Las versiones incluyen también un `.deb` para Linux."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "QwenPaw"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "QwenPaw": "2.3.1.post1 (25 de diciembre de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "QwenPaw": "30 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "QwenPaw": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "QwenPaw": "Windows, macOS, Linux; Docker"
          },
          {
            "Atributo": "Modelos locales",
            "QwenPaw": "QwenPaw Local (plugin llama.cpp), Ollama, LM Studio"
          },
          {
            "Atributo": "Precio",
            "QwenPaw": "Gratis"
          },
          {
            "Atributo": "Empresa",
            "QwenPaw": "Equipo AgentScope (sin dirección de empresa)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace QwenPaw",
        "content": [
          "**QwenPaw (Qwen Personal Agent Workstation) es un asistente personal con memoria, skills y muchas formas de acceder a él.** Lo usas en una consola web, una interfaz de terminal, una app de escritorio o apps de chat como DingTalk, Lark, WeChat, Discord, Telegram e iMessage.",
          "Puede programar tareas recurrentes, procesar archivos PDF, Word, Excel y PowerPoint, buscar en la web, ejecutar varios agentes con su propia memoria y skills, y llamar a herramientas MCP.",
          "Los modelos vienen del plugin opcional QwenPaw Local, de Ollama, LM Studio o de más de 14 proveedores en la nube; estos necesitan clave de API."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Instalación paso a paso",
        "content": [
          "**La vía más corta es pip y después un modelo.**"
        ],
        "numberedItems": [
          "Instala Python 3.11 a 3.13 y ejecuta `pip install qwenpaw`.",
          "Ejecuta `qwenpaw init` y responde las preguntas, incluida la de los datos de uso anónimos.",
          "Ejecuta `qwenpaw app` y abre `http://127.0.0.1:8088/`.",
          "Abre `Settings > Models` y elige un backend local o un proveedor en la nube.",
          "Con un modelo local, fija la longitud de contexto en 32k como mínimo y envía un mensaje de prueba."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**El modelo que elijas determina la memoria necesaria.**"
        ],
        "items": [
          "**App de Windows:** Windows 10 o posterior, x64.",
          "**App de macOS:** macOS 14 o posterior en Apple Silicon; los Mac Intel usan la instalación con Python.",
          "**App de Linux:** Ubuntu 24.04 o Debian 13 o posterior, unos 3,5 GB de disco tras instalar.",
          "**Modelos:** QwenPaw-Flash 2B, 4B y 9B existen en versiones original, de 4 bits y de 8 bits según la VRAM; un contexto más largo pide más memoria.",
          "**Aceleración:** QwenPaw Local usa Metal en Apple Silicon, CUDA si el motor instalado lo incluye y, si no, la CPU."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurar un modelo local",
        "content": [
          "**Elige un backend local en `Settings > Models` de la consola; ninguno de los tres necesita clave de API.** En Docker, apunta la URL base a `http://host.docker.internal:11434` para Ollama."
        ],
        "columns": [
          "Backend",
          "Cómo configurarlo"
        ],
        "rows": [
          {
            "Backend": "QwenPaw Local (llama.cpp)",
            "Cómo configurarlo": "Plugin oficial: se instala en `Settings > Extension`, luego llama.cpp y un modelo; la documentación dice que sigue en pruebas"
          },
          {
            "Backend": "Ollama",
            "Cómo configurarlo": "Instala e inicia Ollama; fija la longitud de contexto en al menos 32k"
          },
          {
            "Backend": "LM Studio",
            "Cómo configurarlo": "Instala e inicia LM Studio; activa el servidor local"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Tarea recurrente.** Crea un trabajo programado en `Control > Cron Jobs`, por ejemplo un resumen diario.",
          "**App de chat.** Conecta Telegram, Discord o DingTalk y escribe al asistente desde el móvil.",
          "**Archivos de oficina.** Dale un PDF, Word o Excel y pregúntale sobre él."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Contexto demasiado corto.** Según la [FAQ](https://qwenpaw.agentscope.io/docs/faq), los modelos de Ollama y LM Studio necesitan al menos 32k; si no, fallan las tareas de varios pasos y el recuerdo de instrucciones.",
          "**Docker y localhost.** Dentro del contenedor, `localhost` es el propio contenedor; para Ollama en el host usa `http://host.docker.internal:11434`.",
          "**Puerto 8088 ocupado en Windows.** Hyper-V o WSL2 pueden reservarlo; arranca con `qwenpaw app --port 8090`.",
          "**Buscar QwenPaw Local en una instalación nueva.** Aparece al instalar el plugin oficial."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, un despliegue local mantiene los datos de QwenPaw en tu equipo, salvo los datos de uso anónimos descritos abajo; los proveedores en la nube y los canales reciben lo que envías por ellos.**"
        ],
        "items": [
          "El README dice que un despliegue local mantiene los datos en tu equipo, sin alojamiento de terceros ni subida de datos.",
          "Durante `qwenpaw init` envía datos de uso anónimos una vez por versión: versión de QwenPaw, método de instalación, sistema operativo y versión, versión de Python, arquitectura de CPU y disponibilidad de GPU. El aviso interactivo pide tu consentimiento; `--defaults` lo acepta automáticamente.",
          "Los proveedores de modelos en la nube que configures y canales como Discord o Telegram reciben el contenido que envías por ellos.",
          "El proyecto menciona un sandbox, tool guard, file guard, skill scanner y política de acceso.",
          "Los plugins y skills pueden venir de un marketplace, así que revisa lo que instalas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "QwenPaw frente a las alternativas",
        "content": [
          "Estas herramientas también son asistentes personales que ejecutas tú."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "QwenPaw",
            "Elígela si": "Quieres memoria, skills y muchos canales de chat en un solo asistente",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela si": "Quieres un agente personal que se mejora solo y con memoria persistente",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Atomic Bot](/es/power-local-llm/atomic-bot-review)",
            "Elígela si": "Quieres un compañero de escritorio y nube basado en OpenClaw",
            "Precio": "Gratis en local, planes alojados de pago"
          },
          {
            "Herramienta": "[Arden](/es/power-local-llm/arden-review)",
            "Elígela si": "Tienes un Mac con Apple silicon y quieres un asistente en tus archivos y apps",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿QwenPaw es gratis?",
            "a": "El código es Apache-2.0 y gratuito. Los proveedores de modelos en la nube te cobran aparte si los usas."
          },
          {
            "q": "¿Qué apps de chat admite?",
            "a": "El README menciona DingTalk, Lark, WeChat, Discord, Telegram, iMessage y QQ; el sitio web añade canales como Mattermost, Matrix y WeCom."
          },
          {
            "q": "¿Hay app de escritorio?",
            "a": "Sí, una versión Tauri marcada como Beta para Windows y macOS, además de un `.deb` para Linux en la versión 2.3.1."
          },
          {
            "q": "¿Admite MCP?",
            "a": "Sí, el README menciona la integración de MCP con herramientas externas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "QwenPaw encaja con quien quiere un asistente personal autoalojado con memoria y muchos canales de chat y se maneja con la terminal o una app de escritorio en beta.",
          "Las reservas: la app de escritorio es Beta, el plugin QwenPaw Local sigue en pruebas, `--defaults` acepta automáticamente los datos de uso anónimos y el hardware necesario depende del modelo."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — funciones, instalación, modelos locales, telemetría.",
          "[Versiones](https://github.com/agentscope-ai/QwenPaw/releases) — versión 2.3.1.post1 y archivos de escritorio.",
          "[Sitio web](https://qwenpaw.agentscope.io/) — canales y opciones de instalación.",
          "[Licencia](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0.",
          "[Documentación de modelos locales](https://qwenpaw.agentscope.io/docs/models) — plugin QwenPaw Local, Ollama, LM Studio.",
          "[FAQ](https://qwenpaw.agentscope.io/docs/faq) y [guía de escritorio](https://qwenpaw.agentscope.io/docs/desktop) — solución de problemas y requisitos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de LobsterAI](/es/power-local-llm/lobsterai-review) — un agente de escritorio para archivos y tareas.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime que QwenPaw puede usar.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-fr.webp",
    "title": "QwenPaw : avis sur un agent personnel avec ses modèles locaux",
    "seoTitle": "Avis QwenPaw : un agent avec ses propres modèles locaux",
    "intro": "QwenPaw est un assistant d’IA personnel open source de l’équipe AgentScope. Il garde la mémoire d’une conversation à l’autre, se connecte à des applis comme Discord, Telegram et DingTalk, et peut exécuter des modèles en local via le plugin QwenPaw Local, Ollama ou LM Studio. Cet avis couvre l’installation, les modèles locaux, les données et les alternatives.",
    "metaDescription": "QwenPaw propose ses propres modèles Flash entraînés pour les tâches d’agent, en local. Installation, matériel, backends et alternatives.",
    "twitterDescription": "QwenPaw propose ses propres modèles Flash entraînés pour les tâches d’agent, en local. Installation, matériel, backends et alternatives.",
    "audience": "Personnes qui veulent un assistant personnel auto-hébergé avec mémoire et accès par applis de messagerie, à l’aise avec le terminal ou une appli de bureau en bêta.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qwenpaw review",
    "targetKeywords": [
      "test qwenpaw",
      "qwenpaw ollama",
      "qwenpaw modèles locaux",
      "qwenpaw appli de bureau",
      "assistant ia personnel open source"
    ],
    "current_models_mentioned": [
      "QwenPaw-Flash"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QwenPaw dispose de ses propres modèles QwenPaw-Flash, entraînés selon le projet pour les tâches d’agent et exécutables sur votre machine sans clé d’API.** C’est un assistant personnel sous Apache-2.0 qui se souvient d’une session à l’autre. Les backends locaux sont le plugin optionnel QwenPaw Local, Ollama et LM Studio ; les fournisseurs cloud exigent une clé.",
    "quickAnswerTop": {
      "fr": {
        "question": "QwenPaw fonctionne-t-il entièrement en local ?",
        "answer": "C’est possible. Choisissez QwenPaw Local, Ollama ou LM Studio comme backend de modèles : ni clé d’API ni modèle cloud ne sont nécessaires ; selon le projet, les données restent sur votre machine en déploiement local.",
        "bullets": [
          "L’équipe QwenPaw publie ses propres modèles QwenPaw-Flash pour les tâches d’agent en local.",
          "Licence Apache-2.0 ; installation par pip, script, Docker ou appli de bureau en bêta.",
          "Se connecte à des canaux comme DingTalk, Lark, WeChat, Discord et Telegram.",
          "La commande interactive `qwenpaw init` interroge sur les données d’usage anonymes ; `--defaults` les accepte automatiquement."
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
        "label": "Obtenir QwenPaw",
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
        "label": "Installation pas à pas",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèle local",
        "anchor": "local-setup"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "QwenPaw est un assistant d’IA personnel open source que vous exécutez vous-même, avec mémoire à long terme, skills et canaux de messagerie."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez, choisissez un modèle et lui parlez dans une console web, un terminal ou vos applis de messagerie, tandis qu’il retient le travail passé."
          }
        ],
        "items": [
          "Mémoire à trois couches : contexte de travail actif, historique complet et base de connaissances personnelle en Markdown, propulsée par ReMe.",
          "Les modèles QwenPaw-Flash (2B, 4B, 9B, 35B-A3B, 27B) sont entraînés pour les tâches d’agent ; ils tournent avec le plugin optionnel QwenPaw Local, Ollama ou LM Studio.",
          "Skills, plugins et MCP l’étendent ; un sandbox, un tool guard et un file guard contrôlent les actions risquées.",
          "La version 2.3.1.post1 est sortie le 25 décembre 2026.",
          "L’appli de bureau est marquée Bêta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé QwenPaw en pratique ; les informations viennent du dépôt, du site et de la documentation du projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir QwenPaw",
        "content": [
          "**Lancez `pip install qwenpaw`, puis `qwenpaw init` et `qwenpaw app`, et ouvrez la console sur `http://127.0.0.1:8088/`.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[qwenpaw.agentscope.io](https://qwenpaw.agentscope.io/)"
          },
          {
            "Élément": "Paquet Python",
            "Lien": "[qwenpaw sur PyPI](https://pypi.org/project/qwenpaw/)"
          },
          {
            "Élément": "Appli de bureau (bêta)",
            "Lien": "[Page de téléchargement](https://qwenpaw.agentscope.io/downloads)"
          },
          {
            "Élément": "Code source",
            "Lien": "[QwenPaw sur GitHub](https://github.com/agentscope-ai/QwenPaw)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation de QwenPaw](https://qwenpaw.agentscope.io/docs)"
          }
        ],
        "note": "La voie pip exige Python 3.11 à 3.13. L’appli de bureau exige Windows 10 ou plus récent ou macOS 14 ou plus récent (Apple Silicon) ; la version macOS n’est ni signée ni notarisée, il faut la confirmer au premier lancement. Les versions fournissent aussi un `.deb` pour Linux."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "QwenPaw"
        ],
        "rows": [
          {
            "Critère": "Version",
            "QwenPaw": "2.3.1.post1 (25 décembre 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            "QwenPaw": "30 décembre 2026"
          },
          {
            "Critère": "Licence",
            "QwenPaw": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "QwenPaw": "Windows, macOS, Linux ; Docker"
          },
          {
            "Critère": "Modèles locaux",
            "QwenPaw": "QwenPaw Local (plugin llama.cpp), Ollama, LM Studio"
          },
          {
            "Critère": "Prix",
            "QwenPaw": "Gratuit"
          },
          {
            "Critère": "Société",
            "QwenPaw": "Équipe AgentScope (aucune adresse de société trouvée)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait QwenPaw",
        "content": [
          "**QwenPaw (Qwen Personal Agent Workstation) est un assistant personnel avec mémoire, skills et de nombreux moyens d’y accéder.** Vous l’utilisez dans une console web, une interface terminal, une appli de bureau ou des applis de messagerie comme DingTalk, Lark, WeChat, Discord, Telegram et iMessage.",
          "Il peut planifier des tâches récurrentes, traiter des fichiers PDF, Word, Excel et PowerPoint, chercher sur le web, faire tourner plusieurs agents avec leur propre mémoire et leurs skills, et appeler des outils MCP.",
          "Les modèles viennent du plugin optionnel QwenPaw Local, d’Ollama, de LM Studio ou de plus de 14 fournisseurs cloud ; ces derniers exigent une clé d’API."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installation pas à pas",
        "content": [
          "**Le plus court : pip, puis un modèle.**"
        ],
        "numberedItems": [
          "Installer Python 3.11 à 3.13, puis exécuter `pip install qwenpaw`.",
          "Lancer `qwenpaw init` et répondre aux questions, dont celle sur les données d’usage anonymes.",
          "Lancer `qwenpaw app` et ouvrir `http://127.0.0.1:8088/`.",
          "Ouvrir `Settings > Models` et choisir un backend local ou un fournisseur cloud.",
          "Pour un modèle local, régler la longueur de contexte à 32k au minimum et envoyer un message de test."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Le modèle choisi détermine la mémoire nécessaire.**"
        ],
        "items": [
          "**Appli Windows :** Windows 10 ou plus récent, x64.",
          "**Appli macOS :** macOS 14 ou plus récent sur Apple Silicon ; les Mac Intel utilisent l’installation Python.",
          "**Appli Linux :** Ubuntu 24.04 ou Debian 13 ou plus récent, environ 3,5 Go de disque après installation.",
          "**Modèles :** QwenPaw-Flash 2B, 4B et 9B existent en versions d’origine, 4 bits et 8 bits selon le budget de VRAM ; un contexte plus long demande plus de mémoire.",
          "**Accélération :** QwenPaw Local utilise Metal sur Apple Silicon, CUDA si le moteur installé l’inclut, sinon le CPU."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurer un modèle local",
        "content": [
          "**Choisissez un backend local dans `Settings > Models` de la console ; aucun des trois n’exige de clé d’API.** Sous Docker, pointez l’URL de base vers `http://host.docker.internal:11434` pour Ollama."
        ],
        "columns": [
          "Backend",
          "Mise en place"
        ],
        "rows": [
          {
            "Backend": "QwenPaw Local (llama.cpp)",
            "Mise en place": "Plugin officiel : à installer dans `Settings > Extension`, puis llama.cpp et un modèle ; la doc le dit encore en phase de test"
          },
          {
            "Backend": "Ollama",
            "Mise en place": "Installez et lancez Ollama ; réglez la longueur de contexte à 32k au moins"
          },
          {
            "Backend": "LM Studio",
            "Mise en place": "Installez et lancez LM Studio ; activez le serveur local"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Tâche récurrente.** Créer une tâche planifiée dans `Control > Cron Jobs`, par exemple un résumé quotidien.",
          "**Appli de chat.** Connecter Telegram, Discord ou DingTalk et écrire à l’assistant depuis son téléphone.",
          "**Fichiers bureautiques.** Lui donner un PDF, un Word ou un Excel et poser des questions."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Contexte trop court.** Selon la [FAQ](https://qwenpaw.agentscope.io/docs/faq), les modèles Ollama et LM Studio ont besoin d’au moins 32k, sinon les tâches en plusieurs étapes et le rappel des consignes en pâtissent.",
          "**Docker et localhost.** Dans le conteneur, `localhost` désigne le conteneur ; pour Ollama sur l’hôte, utiliser `http://host.docker.internal:11434`.",
          "**Port 8088 bloqué sous Windows.** Hyper-V ou WSL2 peuvent le réserver ; lancer `qwenpaw app --port 8090`.",
          "**Chercher QwenPaw Local sur une installation neuve.** Il apparaît après l’installation du plugin officiel."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, un déploiement local garde les données de QwenPaw sur votre machine, hormis les données d’usage anonymes décrites ci-dessous ; les fournisseurs cloud et les canaux reçoivent ce que vous leur envoyez.**"
        ],
        "items": [
          "Le README indique qu’un déploiement local garde les données sur votre machine, sans hébergement tiers ni envoi de données.",
          "Pendant `qwenpaw init`, il envoie des données d’usage anonymes une fois par version : version de QwenPaw, mode d’installation, système et version, version de Python, architecture du processeur et disponibilité d’un GPU. L’invite interactive demande votre accord ; `--defaults` l’accepte automatiquement.",
          "Les fournisseurs de modèles cloud que vous configurez et des canaux comme Discord ou Telegram reçoivent le contenu que vous y envoyez.",
          "Le projet cite un sandbox, un tool guard, un file guard, un skill scanner et une politique d’accès.",
          "Les plugins et skills peuvent venir d’une place de marché : vérifiez ce que vous installez."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "QwenPaw face aux alternatives",
        "content": [
          "Ces outils sont eux aussi des assistants personnels que vous exécutez vous-même."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "QwenPaw",
            "À choisir si": "Vous voulez mémoire, skills et de nombreux canaux de messagerie dans un seul assistant",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent personnel auto-améliorant à mémoire persistante",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Atomic Bot](/fr/power-local-llm/atomic-bot-review)",
            "À choisir si": "Vous voulez un collègue de bureau et cloud basé sur OpenClaw",
            "Prix": "Gratuit en local, offres hébergées payantes"
          },
          {
            "Outil": "[Arden](/fr/power-local-llm/arden-review)",
            "À choisir si": "Vous avez un Mac Apple silicon et voulez un assistant dans vos fichiers et applis",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "QwenPaw est-il gratuit ?",
            "a": "Le code est sous Apache-2.0 et gratuit. Les fournisseurs de modèles cloud vous facturent séparément si vous les utilisez."
          },
          {
            "q": "Quelles applis de messagerie prend-il en charge ?",
            "a": "Le README cite DingTalk, Lark, WeChat, Discord, Telegram, iMessage et QQ ; le site ajoute des canaux comme Mattermost, Matrix et WeCom."
          },
          {
            "q": "Existe-t-il une appli de bureau ?",
            "a": "Oui, une version Tauri marquée Bêta pour Windows et macOS, plus un `.deb` Linux dans la version 2.3.1."
          },
          {
            "q": "Prend-il en charge MCP ?",
            "a": "Oui, le README mentionne l’intégration MCP pour des outils externes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "QwenPaw convient à ceux qui veulent un assistant personnel auto-hébergé avec mémoire et de nombreux canaux de messagerie, et qui sont à l’aise avec le terminal ou une appli de bureau en bêta.",
          "Les réserves : l’appli de bureau est en Bêta, le plugin QwenPaw Local est encore en test, `--defaults` accepte automatiquement les données d’usage anonymes, et le matériel nécessaire dépend du modèle."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — fonctions, installation, modèles locaux, télémétrie.",
          "[Versions](https://github.com/agentscope-ai/QwenPaw/releases) — version 2.3.1.post1 et fichiers de bureau.",
          "[Site web](https://qwenpaw.agentscope.io/) — canaux et options d’installation.",
          "[Licence](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0.",
          "[Doc des modèles locaux](https://qwenpaw.agentscope.io/docs/models) — plugin QwenPaw Local, Ollama, LM Studio.",
          "[FAQ](https://qwenpaw.agentscope.io/docs/faq) et [guide de l’appli de bureau](https://qwenpaw.agentscope.io/docs/desktop) — dépannage et configuration requise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur LobsterAI](/fr/power-local-llm/lobsterai-review) — un agent de bureau pour fichiers et tâches.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — un runtime utilisable avec QwenPaw.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-ja.webp",
    "title": "QwenPawレビュー：独自のローカルモデルを持つ個人エージェント",
    "seoTitle": "QwenPawレビュー：独自のローカルモデルを持つ個人エージェント",
    "intro": "QwenPawはAgentScopeチームによるオープンソースの個人向けAIアシスタントです。会話をまたいで記憶し、Discord、Telegram、DingTalkなどのチャットアプリにつながり、QwenPaw Localプラグイン、Ollama、LM Studioでモデルをローカル実行できます。このレビューでは導入、ローカルモデル、データの扱い、代替を取り上げます。",
    "metaDescription": "QwenPawはエージェント作業向けに学習した独自のFlashモデルをローカルで使えます。導入手順、ハードウェア、バックエンド、代替を紹介します。",
    "twitterDescription": "QwenPawはエージェント作業向けに学習した独自のFlashモデルをローカルで使えます。導入手順、ハードウェア、バックエンド、代替を紹介します。",
    "audience": "記憶を持ちチャットアプリからも使える、自分で運用する個人アシスタントがほしく、ターミナルやベータ版のデスクトップアプリを使える人向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qwenpaw review",
    "targetKeywords": [
      "qwenpaw レビュー",
      "qwenpaw ollama",
      "qwenpaw ローカルモデル",
      "qwenpaw デスクトップアプリ",
      "オープンソース 個人 ai アシスタント"
    ],
    "current_models_mentioned": [
      "QwenPaw-Flash"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QwenPawには独自のQwenPaw-Flashモデルがあり、プロジェクトによるとエージェント作業向けに学習され、APIキーなしで自分のPC上で動きます。** セッションをまたいで記憶するApache-2.0の個人アシスタントです。ローカルのバックエンドは任意のQwenPaw Localプラグイン、Ollama、LM Studioで、クラウドのプロバイダーにはキーが必要です。",
    "quickAnswerTop": {
      "ja": {
        "question": "QwenPawは完全にローカルで動きますか？",
        "answer": "動かせます。モデルのバックエンドにQwenPaw Local、Ollama、LM Studioのいずれかを選べばAPIキーもクラウドモデルも不要で、プロジェクトによればローカル展開ならデータは自分のPCに残ります。",
        "bullets": [
          "QwenPawチームは、ローカルのエージェント作業向けに独自のQwenPaw-Flashモデルを公開しています。",
          "ライセンスはApache-2.0で、pip、スクリプト、Docker、ベータ版デスクトップアプリで導入できます。",
          "DingTalk、Lark、WeChat、Discord、Telegramなどのチャネルとつながります。",
          "対話式の `qwenpaw init` は匿名の利用データについて尋ね、`--defaults` は自動で承諾します。"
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
        "label": "QwenPawの入手",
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
        "label": "セットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル設定",
        "anchor": "local-setup"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "QwenPawは、長期記憶、スキル、チャット連携を備えた、自分で運用するオープンソースの個人向けAIアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "インストールしてモデルを選び、Webコンソール、ターミナル、チャットアプリから話しかけると、以前の作業を覚えたまま応じます。"
          }
        ],
        "items": [
          "3層の記憶：作業中の文脈、完全な履歴、ReMeによるMarkdown形式の個人ナレッジベースです。",
          "QwenPaw-Flashモデル（2B、4B、9B、35B-A3B、27B）はエージェント作業向けに学習され、任意のQwenPaw Localプラグイン、Ollama、LM Studioで動かせます。",
          "スキル、プラグイン、MCPで拡張でき、サンドボックス、ツールガード、ファイルガードが危険な操作を確認します。",
          "バージョン2.3.1.post1は2026年12月25日に公開されました。",
          "デスクトップアプリはベータ版と表示されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはQwenPawを実機テストしていません。内容はプロジェクトのリポジトリ、Webサイト、ドキュメントに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "QwenPawの入手方法",
        "content": [
          "**`pip install qwenpaw` を実行し、続けて `qwenpaw init` と `qwenpaw app` を実行して、`http://127.0.0.1:8088/` でコンソールを開きます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[qwenpaw.agentscope.io](https://qwenpaw.agentscope.io/)"
          },
          {
            "項目": "Pythonパッケージ",
            "リンク": "[PyPIのqwenpaw](https://pypi.org/project/qwenpaw/)"
          },
          {
            "項目": "デスクトップアプリ（ベータ）",
            "リンク": "[ダウンロードページ](https://qwenpaw.agentscope.io/downloads)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのQwenPaw](https://github.com/agentscope-ai/QwenPaw)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[QwenPawのドキュメント](https://qwenpaw.agentscope.io/docs)"
          }
        ],
        "note": "pipで導入するにはPython 3.11〜3.13が必要です。デスクトップアプリはWindows 10以降またはmacOS 14以降（Apple Silicon）が必要で、macOS版は署名・公証されていないため初回起動時に許可の操作をします。リリースにはLinux用の `.deb` もあります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "QwenPaw"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "QwenPaw": "2.3.1.post1（2026年12月25日）"
          },
          {
            "項目": "最終更新",
            "QwenPaw": "2026年12月30日"
          },
          {
            "項目": "ライセンス",
            "QwenPaw": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "QwenPaw": "Windows、macOS、Linux、Docker"
          },
          {
            "項目": "ローカルモデル",
            "QwenPaw": "QwenPaw Local（llama.cppプラグイン）、Ollama、LM Studio"
          },
          {
            "項目": "料金",
            "QwenPaw": "無料"
          },
          {
            "項目": "運営会社",
            "QwenPaw": "AgentScopeチーム（会社の所在地は確認できず）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "QwenPawができること",
        "content": [
          "**QwenPaw（Qwen Personal Agent Workstation）は、記憶とスキルを備え、さまざまな方法で呼び出せる個人アシスタントです。** Webコンソール、ターミナルUI、デスクトップアプリのほか、DingTalk、Lark、WeChat、Discord、Telegram、iMessageなどのチャットアプリから使えます。",
          "定期タスクの予約、PDF・Word・Excel・PowerPointの処理、Web検索、記憶とスキルを別々に持つ複数エージェントの運用、MCPツールの呼び出しができます。",
          "モデルは任意のQwenPaw Localプラグイン、Ollama、LM Studio、または14以上のクラウドプロバイダーから利用します。クラウドにはAPIキーが必要です。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "セットアップ手順",
        "content": [
          "**最短の方法はpipで導入してからモデルを選ぶことです。**"
        ],
        "numberedItems": [
          "Python 3.11〜3.13を用意し、`pip install qwenpaw`を実行します。",
          "`qwenpaw init` を実行し、匿名の利用データに関する質問を含めて答えます。",
          "`qwenpaw app` を起動し、`http://127.0.0.1:8088/` を開きます。",
          "`Settings > Models` でローカルのバックエンドかクラウドプロバイダーを選びます。",
          "ローカルモデルではコンテキスト長を32k以上にし、テストメッセージを送ります。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "content": [
          "**必要なメモリは選ぶモデルで決まります。**"
        ],
        "items": [
          "**Windowsアプリ：**Windows 10以降、x64。",
          "**macOSアプリ：**Apple SiliconのmacOS 14以降。Intel MacはPython版を使います。",
          "**Linuxアプリ：**Ubuntu 24.04またはDebian 13以降、導入後のディスクは約3.5 GB。",
          "**モデル：**QwenPaw-Flashの2B、4B、9Bには通常版、4bit版、8bit版があり、VRAMに合わせて選べます。長いコンテキストほどメモリが必要です。",
          "**高速化：**QwenPaw LocalはApple SiliconではMetal、導入したランタイムに含まれる場合はCUDA、それ以外はCPUで動きます。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ローカルモデルの設定",
        "content": [
          "**コンソールの `Settings > Models` でローカルのバックエンドを選びます。3つともAPIキーは不要です。** Dockerで使う場合、OllamaのベースURLは `http://host.docker.internal:11434` にします。"
        ],
        "columns": [
          "バックエンド",
          "設定方法"
        ],
        "rows": [
          {
            "バックエンド": "QwenPaw Local（llama.cpp）",
            "設定方法": "公式プラグイン：`Settings > Extension` で導入し、llama.cppとモデルを追加。ドキュメントによるとまだテスト段階"
          },
          {
            "バックエンド": "Ollama",
            "設定方法": "Ollamaをインストールして起動し、コンテキスト長を32k以上にする"
          },
          {
            "バックエンド": "LM Studio",
            "設定方法": "LM Studioをインストールして起動し、Local Serverを有効にする"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**定期タスク。**`Control > Cron Jobs` で毎日の要約などを登録します。",
          "**チャットアプリ。**Telegram、Discord、DingTalkを接続し、スマートフォンから話しかけます。",
          "**オフィス文書。**PDF、Word、Excelファイルを渡して内容を質問します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**コンテキストが短すぎる。**[FAQ](https://qwenpaw.agentscope.io/docs/faq)によると、OllamaやLM Studioのモデルは32k以上が必要で、足りないと複数段階の作業や以前の指示の記憶に影響します。",
          "**Dockerとlocalhost。**コンテナ内の `localhost` はコンテナ自身です。ホストのOllamaには `http://host.docker.internal:11434` を使います。",
          "**Windowsで8088番ポートが使えない。**Hyper-VやWSL2が予約することがあります。`qwenpaw app --port 8090` で起動します。",
          "**新規導入直後にQwenPaw Localが見当たらない。**公式プラグインを入れると表示されます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プロジェクトによると、ローカルで展開すればQwenPawのデータは、下記の匿名の利用データを除いて自分のPCに残りますが、クラウドのプロバイダーやチャネルには送った内容が渡ります。**"
        ],
        "items": [
          "READMEは、ローカル展開ならデータは自分のマシンに残り、第三者のホスティングもデータのアップロードもないと説明しています。",
          "`qwenpaw init` の際に、バージョンごとに一度、匿名の利用データを送信します。内容はQwenPawのバージョン、導入方法、OSとバージョン、Pythonのバージョン、CPUアーキテクチャ、GPUの有無です。対話式では同意を尋ねられ、`--defaults` は自動で承諾します。",
          "設定したクラウドのモデルプロバイダーや、DiscordやTelegramなどのチャネルには、それらを通じて送った内容が渡ります。",
          "プロジェクトはサンドボックス、ツールガード、ファイルガード、スキルスキャナー、アクセスポリシーを挙げています。",
          "プラグインやスキルはマーケットプレイスから入手できるため、入れるものは確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "QwenPawと代替候補",
        "content": [
          "次のツールも、自分で運用する個人アシスタントです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "QwenPaw",
            "向いている場合": "記憶、スキル、多数のチャット連携を1つのアシスタントに求める",
            "料金": "無料"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "向いている場合": "自己改善し、記憶を保つ個人エージェントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Atomic Bot](/ja/power-local-llm/atomic-bot-review)",
            "向いている場合": "OpenClawベースのデスクトップ兼クラウドの同僚がほしい",
            "料金": "ローカルは無料、ホスト型は有料"
          },
          {
            "ツール": "[Arden](/ja/power-local-llm/arden-review)",
            "向いている場合": "Apple siliconのMacで、ファイルとアプリの中で働くアシスタントがほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "QwenPawは無料ですか？",
            "a": "コードはApache-2.0で無料です。クラウドのモデルプロバイダーを使う場合は、その利用料が別にかかります。"
          },
          {
            "q": "どのチャットアプリに対応していますか？",
            "a": "READMEはDingTalk、Lark、WeChat、Discord、Telegram、iMessage、QQを挙げ、WebサイトはMattermost、Matrix、WeComなどを加えています。"
          },
          {
            "q": "デスクトップアプリはありますか？",
            "a": "はい。WindowsとmacOS向けにベータ表示のTauri版があり、2.3.1のリリースにはLinux用の `.deb` もあります。"
          },
          {
            "q": "MCPに対応していますか？",
            "a": "はい。READMEは外部ツール向けのMCP連携を挙げています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "QwenPawは、記憶と多数のチャット連携を備えた自己ホスト型の個人アシスタントがほしく、ターミナルやベータ版のデスクトップアプリを使える人に向いています。",
          "留意点：デスクトップアプリがベータ版であること、QwenPaw Localプラグインがテスト段階であること、`--defaults` が匿名の利用データを自動で承諾すること、必要なハードウェアがモデル次第であることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — 機能、導入方法、ローカルモデル、テレメトリー（日本語版 [README_ja](https://github.com/agentscope-ai/QwenPaw/blob/main/README_ja.md) もあります）。",
          "[リリース](https://github.com/agentscope-ai/QwenPaw/releases)：バージョン2.3.1.post1とデスクトップ用ファイル。",
          "[Webサイト](https://qwenpaw.agentscope.io/) — チャネルと導入方法。",
          "[ライセンス](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0。",
          "[ローカルモデルの解説](https://qwenpaw.agentscope.io/docs/models)：QwenPaw Localプラグイン、Ollama、LM Studio。",
          "[FAQ](https://qwenpaw.agentscope.io/docs/faq)と[デスクトップガイド](https://qwenpaw.agentscope.io/docs/desktop)：トラブル対応とシステム要件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LobsterAIレビュー](/ja/power-local-llm/lobsterai-review) — ファイルとタスクのためのデスクトップエージェント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — QwenPawが使えるランタイム。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-zh.webp",
    "title": "QwenPaw 评测：自带本地模型的个人智能体",
    "seoTitle": "QwenPaw 评测：自带本地模型的个人智能体",
    "intro": "QwenPaw 是 AgentScope 团队推出的开源个人 AI 助手。它能跨对话记忆，可连接 Discord、Telegram、DingTalk 等聊天应用，并通过 QwenPaw Local 插件、Ollama 或 LM Studio 在本地运行模型。本评测介绍安装、本地模型、数据处理和替代方案。",
    "metaDescription": "QwenPaw 提供为智能体任务训练的自有 Flash 模型，可在本地运行。本文介绍安装步骤、硬件要求、本地后端和替代方案。",
    "twitterDescription": "QwenPaw 提供为智能体任务训练的自有 Flash 模型，可在本地运行。本文介绍安装步骤、硬件要求、本地后端和替代方案。",
    "audience": "想要带记忆、可从聊天应用访问的自托管个人助手，并能使用终端或测试版桌面应用的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qwenpaw review",
    "targetKeywords": [
      "qwenpaw 评测",
      "qwenpaw ollama",
      "qwenpaw 本地模型",
      "qwenpaw 桌面应用",
      "开源个人 ai 助手"
    ],
    "current_models_mentioned": [
      "QwenPaw-Flash"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QwenPaw 有自己的 QwenPaw-Flash 模型，项目称其为智能体任务而训练，无需 API 密钥即可在你自己的电脑上运行。** 它是采用 Apache-2.0 许可、能跨会话记忆的个人助手。本地后端包括可选的 QwenPaw Local 插件、Ollama 和 LM Studio；云端提供商需要密钥。",
    "quickAnswerTop": {
      "zh": {
        "question": "QwenPaw 能完全在本地运行吗？",
        "answer": "可以。把模型后端选为 QwenPaw Local、Ollama 或 LM Studio，就不需要 API 密钥或云端模型；据项目称，本地部署时数据留在你的电脑上。",
        "bullets": [
          "QwenPaw 团队发布了自有的 QwenPaw-Flash 模型，用于本地智能体任务。",
          "Apache-2.0 许可；可用 pip、脚本、Docker 或测试版桌面应用安装。",
          "可连接钉钉、飞书（Lark）、微信、Discord 和 Telegram 等渠道。",
          "交互式的 `qwenpaw init` 会询问是否同意匿名使用数据；`--defaults` 会自动同意。"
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
        "label": "获取 QwenPaw",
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
        "label": "安装步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型配置",
        "anchor": "local-setup"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "QwenPaw 是可自己运行的开源个人 AI 助手，具备长期记忆、技能和聊天应用渠道。"
          },
          {
            "type": "plain-terms",
            "text": "安装后选一个模型，就可以在网页控制台、终端或聊天应用里与它对话，它会记住之前的工作。"
          }
        ],
        "items": [
          "三层记忆：实时工作上下文、完整历史，以及由 ReMe 驱动的 Markdown 个人知识库。",
          "QwenPaw-Flash 模型（2B、4B、9B、35B-A3B、27B）为智能体任务训练，可用可选的 QwenPaw Local 插件、Ollama 或 LM Studio 运行。",
          "可用技能、插件和 MCP 扩展；沙箱、工具守卫和文件守卫会检查有风险的操作。",
          "版本 2.3.1.post1 于 2026 年 12 月 25 日发布。",
          "桌面应用标注为 Beta。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 QwenPaw 做实际测试；内容来自项目的代码仓库、官网和文档。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 QwenPaw",
        "content": [
          "**运行 `pip install qwenpaw`，再运行 `qwenpaw init` 和 `qwenpaw app`，然后在 `http://127.0.0.1:8088/` 打开控制台。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[qwenpaw.agentscope.io](https://qwenpaw.agentscope.io/)"
          },
          {
            "项目": "Python 包",
            "链接": "[PyPI 上的 qwenpaw](https://pypi.org/project/qwenpaw/)"
          },
          {
            "项目": "桌面应用（Beta）",
            "链接": "[下载页面](https://qwenpaw.agentscope.io/downloads)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 QwenPaw](https://github.com/agentscope-ai/QwenPaw)"
          },
          {
            "项目": "文档",
            "链接": "[QwenPaw 文档](https://qwenpaw.agentscope.io/docs)"
          }
        ],
        "note": "pip 方式需要 Python 3.11 至 3.13。桌面应用需要 Windows 10 或更高版本，或 macOS 14 或更高版本（Apple Silicon）；macOS 版本未签名也未公证，首次启动时需手动确认。发布版本还提供 Linux 的 `.deb` 包。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "QwenPaw"
        ],
        "rows": [
          {
            "项目": "版本",
            "QwenPaw": "2.3.1.post1（2026年12月25日）"
          },
          {
            "项目": "最后更新",
            "QwenPaw": "2026年12月30日"
          },
          {
            "项目": "许可证",
            "QwenPaw": "Apache-2.0"
          },
          {
            "项目": "平台",
            "QwenPaw": "Windows、macOS、Linux；Docker"
          },
          {
            "项目": "本地模型",
            "QwenPaw": "QwenPaw Local（llama.cpp 插件）、Ollama、LM Studio"
          },
          {
            "项目": "价格",
            "QwenPaw": "免费"
          },
          {
            "项目": "公司",
            "QwenPaw": "AgentScope 团队（未找到公司地址）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "QwenPaw 能做什么",
        "content": [
          "**QwenPaw（Qwen Personal Agent Workstation）是一个带记忆、技能，并有多种访问方式的个人助手。** 你可以在网页控制台、终端界面、桌面应用或钉钉、飞书、微信、Discord、Telegram、iMessage 等聊天应用中使用它。",
          "它可以安排定时任务，处理 PDF、Word、Excel 和 PowerPoint 文件，搜索网页，运行多个各有记忆和技能的智能体，并调用 MCP 工具。",
          "模型来自可选的 QwenPaw Local 插件、Ollama、LM Studio 或 14 家以上云端提供商；云端提供商需要 API 密钥。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "安装步骤",
        "content": [
          "**最快的方式是先用 pip 安装，再选模型。**"
        ],
        "numberedItems": [
          "安装 Python 3.11 至 3.13，然后运行 `pip install qwenpaw`。",
          "运行 `qwenpaw init` 并回答问题，其中包括匿名使用数据的选项。",
          "运行 `qwenpaw app` 并打开 `http://127.0.0.1:8088/`。",
          "打开 `Settings > Models`，选择本地后端或云端提供商。",
          "使用本地模型时，将上下文长度设为至少 32k，并发送一条测试消息。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**所需内存取决于你选择的模型。**"
        ],
        "items": [
          "**Windows 应用：**Windows 10 或更高版本，x64。",
          "**macOS 应用：**Apple Silicon 上的 macOS 14 或更高版本；Intel Mac 使用 Python 安装。",
          "**Linux 应用：**Ubuntu 24.04 或 Debian 13 及更新版本，安装后占用约 3.5 GB 磁盘。",
          "**模型：**QwenPaw-Flash 2B、4B、9B 有原始版、4 位和 8 位版本，适配不同显存；上下文越长，内存需求越大。",
          "**加速：**QwenPaw Local 在 Apple Silicon 上使用 Metal，若所装运行时含 CUDA 则使用 CUDA，否则用 CPU。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "本地模型配置",
        "content": [
          "**在控制台的 `Settings > Models` 中选择本地后端；三种都不需要 API 密钥。** 在 Docker 中，Ollama 的基础 URL 请指向 `http://host.docker.internal:11434`。"
        ],
        "columns": [
          "后端",
          "配置方法"
        ],
        "rows": [
          {
            "后端": "QwenPaw Local（llama.cpp）",
            "配置方法": "官方插件：在 `Settings > Extension` 中安装，再装 llama.cpp 和模型；文档称仍处于测试阶段"
          },
          {
            "后端": "Ollama",
            "配置方法": "安装并启动 Ollama；将上下文长度设为至少 32k"
          },
          {
            "后端": "LM Studio",
            "配置方法": "安装并启动 LM Studio；开启 Local Server"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**定时任务。**在 `Control > Cron Jobs` 中创建计划任务，例如每日摘要。",
          "**聊天应用。**连接 Telegram、Discord 或 DingTalk，用手机给助手发消息。",
          "**办公文件。**把 PDF、Word 或 Excel 文件交给它并提问。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**上下文过短。**[常见问题](https://qwenpaw.agentscope.io/docs/faq)指出，Ollama 和 LM Studio 中的模型至少需要 32k，否则多步任务和对先前指令的记忆会受影响。",
          "**Docker 与 localhost。**容器内的 `localhost` 指容器本身；访问宿主机上的 Ollama 请用 `http://host.docker.internal:11434`。",
          "**Windows 上 8088 端口被占用。**Hyper-V 或 WSL2 可能保留该端口；用 `qwenpaw app --port 8090` 启动。",
          "**全新安装后找不到 QwenPaw Local。**安装官方插件后才会出现。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目介绍，本地部署时 QwenPaw 的数据留在你的电脑上（下述匿名使用数据除外）；云端提供商和聊天渠道会收到你通过它们发送的内容。**"
        ],
        "items": [
          "README 称，本地部署时数据留在你的机器上，没有第三方托管，也不上传数据。",
          "运行 `qwenpaw init` 时，每个版本会发送一次匿名使用数据：QwenPaw 版本、安装方式、操作系统及版本、Python 版本、CPU 架构和是否有 GPU。交互式提示会询问是否同意；`--defaults` 会自动同意。",
          "你配置的云端模型提供商，以及 Discord、Telegram 等渠道，会收到你通过它们发送的内容。",
          "项目列出了沙箱、工具守卫、文件守卫、技能扫描器和访问策略。",
          "插件和技能可能来自市场，安装前请自行核查。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "QwenPaw 与同类工具",
        "content": [
          "以下工具同样是可自己运行的个人助手。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "QwenPaw",
            "适合场景": "想把记忆、技能和多种聊天渠道集中在一个助手里",
            "价格": "免费"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合场景": "想要能自我改进、带持久记忆的个人智能体",
            "价格": "免费"
          },
          {
            "工具": "[Atomic Bot](/zh/power-local-llm/atomic-bot-review)",
            "适合场景": "想要基于 OpenClaw 的桌面与云端助手",
            "价格": "本地免费，托管方案付费"
          },
          {
            "工具": "[Arden](/zh/power-local-llm/arden-review)",
            "适合场景": "用 Apple silicon Mac，想要在文件和应用中工作的助手",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "QwenPaw 免费吗？",
            "a": "代码采用 Apache-2.0 许可，免费。若使用云端模型提供商，则由其另行收费。"
          },
          {
            "q": "支持哪些聊天应用？",
            "a": "README 列出钉钉、飞书（Lark）、微信、Discord、Telegram、iMessage 和 QQ；官网还列出 Mattermost、Matrix、企业微信等渠道。"
          },
          {
            "q": "有桌面应用吗？",
            "a": "有，标注为 Beta 的 Tauri 版本，支持 Windows 和 macOS；2.3.1 版还附带 Linux 的 `.deb` 包。"
          },
          {
            "q": "支持 MCP 吗？",
            "a": "支持，README 列出了对外部工具的 MCP 集成。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "QwenPaw 适合想要带记忆和多种聊天渠道的自托管个人助手，并能使用终端或测试版桌面应用的用户。",
          "保留意见：桌面应用为 Beta，QwenPaw Local 插件仍在测试阶段，`--defaults` 会自动同意匿名使用数据，硬件需求取决于模型。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — 功能、安装方式、本地模型、遥测。",
          "[发布页](https://github.com/agentscope-ai/QwenPaw/releases)：版本 2.3.1.post1 及桌面安装文件。",
          "[官网](https://qwenpaw.agentscope.io/) — 渠道与安装方式。",
          "[许可证](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0。",
          "[本地模型文档](https://qwenpaw.agentscope.io/docs/models)：QwenPaw Local 插件、Ollama、LM Studio。",
          "[常见问题](https://qwenpaw.agentscope.io/docs/faq)和[桌面版指南](https://qwenpaw.agentscope.io/docs/desktop)：故障排除与系统要求。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LobsterAI 评测](/zh/power-local-llm/lobsterai-review) — 处理文件和任务的桌面智能体。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — QwenPaw 可使用的运行时。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-pt.webp",
    "title": "QwenPaw: avaliação de um agente pessoal com modelos locais próprios",
    "seoTitle": "Avaliação do QwenPaw: agente com modelos locais próprios",
    "intro": "O QwenPaw é um assistente de IA pessoal de código aberto da equipe AgentScope. Ele mantém memória entre conversas, conecta-se a apps como Discord, Telegram e DingTalk e pode rodar modelos localmente com o plugin QwenPaw Local, o Ollama ou o LM Studio. Esta avaliação aborda instalação, modelos locais, dados e alternativas.",
    "metaDescription": "O QwenPaw oferece modelos Flash próprios, treinados para tarefas de agente, para uso local. Instalação, hardware, backends e alternativas.",
    "twitterDescription": "O QwenPaw oferece modelos Flash próprios, treinados para tarefas de agente, para uso local. Instalação, hardware, backends e alternativas.",
    "audience": "Pessoas que querem um assistente pessoal auto-hospedado com memória e acesso por apps de chat e que se viram com o terminal ou um app de desktop em beta.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qwenpaw review",
    "targetKeywords": [
      "qwenpaw avaliação",
      "qwenpaw ollama",
      "qwenpaw modelos locais",
      "qwenpaw app de desktop",
      "assistente de ia pessoal código aberto"
    ],
    "current_models_mentioned": [
      "QwenPaw-Flash"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O QwenPaw tem modelos QwenPaw-Flash próprios, que segundo o projeto são treinados para tarefas de agente e rodam no seu computador sem chave de API.** É um assistente pessoal Apache-2.0 que lembra entre sessões. Os backends locais são o plugin opcional QwenPaw Local, o Ollama e o LM Studio; provedores na nuvem exigem chave.",
    "quickAnswerTop": {
      "pt": {
        "question": "O QwenPaw roda totalmente em local?",
        "answer": "Pode. Escolha QwenPaw Local, Ollama ou LM Studio como backend de modelos e não são necessários chave de API nem modelo na nuvem; segundo o projeto, os dados ficam no seu computador na implantação local.",
        "bullets": [
          "A equipe do QwenPaw publica modelos QwenPaw-Flash próprios para tarefas de agente locais.",
          "Licença Apache-2.0; instala-se com pip, um script, Docker ou um app de desktop em beta.",
          "Conecta-se a canais como DingTalk, Lark, WeChat, Discord e Telegram.",
          "O `qwenpaw init` interativo pergunta sobre dados de uso anônimos; `--defaults` os aceita automaticamente."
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
        "label": "Obter o QwenPaw",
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
        "label": "Instalação passo a passo",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelo local",
        "anchor": "local-setup"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O QwenPaw é um assistente de IA pessoal de código aberto que você mesmo executa, com memória de longo prazo, skills e canais de chat."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala, escolhe um modelo e conversa com ele em um console web, no terminal ou nos seus apps de chat, enquanto ele lembra do trabalho anterior."
          }
        ],
        "items": [
          "Memória em três camadas: contexto de trabalho ao vivo, histórico completo e uma base de conhecimento pessoal em Markdown, com o ReMe.",
          "Os modelos QwenPaw-Flash (2B, 4B, 9B, 35B-A3B, 27B) são treinados para tarefas de agente; rodam com o plugin opcional QwenPaw Local, o Ollama ou o LM Studio.",
          "Skills, plugins e MCP o ampliam; sandbox, tool guard e file guard verificam ações arriscadas.",
          "A versão 2.3.1.post1 saiu em 25 de dezembro de 2026.",
          "O app de desktop é marcado como Beta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o QwenPaw na prática; as informações vêm do repositório, do site e da documentação do projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o QwenPaw",
        "content": [
          "**Execute `pip install qwenpaw`, depois `qwenpaw init` e `qwenpaw app`, e abra o console em `http://127.0.0.1:8088/`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[qwenpaw.agentscope.io](https://qwenpaw.agentscope.io/)"
          },
          {
            "Item": "Pacote Python",
            "Link": "[qwenpaw no PyPI](https://pypi.org/project/qwenpaw/)"
          },
          {
            "Item": "App de desktop (Beta)",
            "Link": "[Página de download](https://qwenpaw.agentscope.io/downloads)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[QwenPaw no GitHub](https://github.com/agentscope-ai/QwenPaw)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do QwenPaw](https://qwenpaw.agentscope.io/docs)"
          }
        ],
        "note": "O caminho pip exige Python 3.11 a 3.13. O app de desktop exige Windows 10 ou mais novo ou macOS 14 ou mais novo (Apple Silicon); a versão para macOS não é assinada nem notarizada, então é preciso confirmá-la na primeira abertura. As versões também trazem um `.deb` para Linux."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "QwenPaw"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "QwenPaw": "2.3.1.post1 (25 de dezembro de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "QwenPaw": "30 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "QwenPaw": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "QwenPaw": "Windows, macOS, Linux; Docker"
          },
          {
            "Atributo": "Modelos locais",
            "QwenPaw": "QwenPaw Local (plugin llama.cpp), Ollama, LM Studio"
          },
          {
            "Atributo": "Preço",
            "QwenPaw": "Grátis"
          },
          {
            "Atributo": "Empresa",
            "QwenPaw": "Equipe AgentScope (sem endereço de empresa)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o QwenPaw faz",
        "content": [
          "**O QwenPaw (Qwen Personal Agent Workstation) é um assistente pessoal com memória, skills e várias formas de acesso.** Você o usa em um console web, uma interface de terminal, um app de desktop ou apps de chat como DingTalk, Lark, WeChat, Discord, Telegram e iMessage.",
          "Ele pode agendar tarefas recorrentes, processar arquivos PDF, Word, Excel e PowerPoint, pesquisar na web, rodar vários agentes com memória e skills próprias e chamar ferramentas MCP.",
          "Os modelos vêm do plugin opcional QwenPaw Local, do Ollama, do LM Studio ou de mais de 14 provedores na nuvem; estes exigem chave de API."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Instalação passo a passo",
        "content": [
          "**O caminho mais curto é o pip e depois um modelo.**"
        ],
        "numberedItems": [
          "Instale o Python 3.11 a 3.13 e execute `pip install qwenpaw`.",
          "Execute `qwenpaw init` e responda às perguntas, inclusive a dos dados de uso anônimos.",
          "Execute `qwenpaw app` e abra `http://127.0.0.1:8088/`.",
          "Abra `Settings > Models` e escolha um backend local ou um provedor na nuvem.",
          "Com um modelo local, defina o tamanho de contexto em pelo menos 32k e envie uma mensagem de teste."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**O modelo escolhido determina a memória necessária.**"
        ],
        "items": [
          "**App para Windows:** Windows 10 ou mais novo, x64.",
          "**App para macOS:** macOS 14 ou mais novo em Apple Silicon; Macs Intel usam a instalação em Python.",
          "**App para Linux:** Ubuntu 24.04 ou Debian 13 ou mais novo, cerca de 3,5 GB de disco após instalar.",
          "**Modelos:** QwenPaw-Flash 2B, 4B e 9B têm versões originais, de 4 bits e de 8 bits conforme a VRAM; contexto maior pede mais memória.",
          "**Aceleração:** o QwenPaw Local usa Metal no Apple Silicon, CUDA se o runtime instalado o incluir e, caso contrário, a CPU."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurar um modelo local",
        "content": [
          "**Escolha um backend local em `Settings > Models` no console; nenhum dos três precisa de chave de API.** No Docker, aponte a URL base para `http://host.docker.internal:11434` no caso do Ollama."
        ],
        "columns": [
          "Backend",
          "Como configurar"
        ],
        "rows": [
          {
            "Backend": "QwenPaw Local (llama.cpp)",
            "Como configurar": "Plugin oficial: instale em `Settings > Extension`, depois llama.cpp e um modelo; a documentação diz que ainda está em testes"
          },
          {
            "Backend": "Ollama",
            "Como configurar": "Instale e inicie o Ollama; defina o comprimento de contexto para pelo menos 32k"
          },
          {
            "Backend": "LM Studio",
            "Como configurar": "Instale e inicie o LM Studio; ative o servidor local"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Tarefa recorrente.** Crie um agendamento em `Control > Cron Jobs`, por exemplo um resumo diário.",
          "**App de chat.** Conecte Telegram, Discord ou DingTalk e fale com o assistente pelo celular.",
          "**Arquivos de escritório.** Entregue um PDF, Word ou Excel e faça perguntas sobre ele."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Contexto curto demais.** Segundo a [FAQ](https://qwenpaw.agentscope.io/docs/faq), modelos no Ollama e no LM Studio precisam de pelo menos 32k, senão tarefas de várias etapas e a memória de instruções sofrem.",
          "**Docker e localhost.** Dentro do contêiner, `localhost` é o próprio contêiner; para o Ollama no host use `http://host.docker.internal:11434`.",
          "**Porta 8088 ocupada no Windows.** O Hyper-V ou o WSL2 podem reservá-la; inicie com `qwenpaw app --port 8090`.",
          "**Procurar o QwenPaw Local numa instalação nova.** Ele aparece após instalar o plugin oficial."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, uma implantação local mantém os dados do QwenPaw no seu computador, exceto os dados de uso anônimos descritos abaixo; provedores na nuvem e canais recebem o que você envia por eles.**"
        ],
        "items": [
          "O README diz que uma implantação local mantém os dados no seu computador, sem hospedagem de terceiros nem envio de dados.",
          "Durante o `qwenpaw init`, ele envia dados de uso anônimos uma vez por versão: versão do QwenPaw, método de instalação, sistema operacional e versão, versão do Python, arquitetura da CPU e disponibilidade de GPU. O aviso interativo pede seu consentimento; `--defaults` o aceita automaticamente.",
          "Os provedores de modelos na nuvem que você configurar e canais como Discord ou Telegram recebem o conteúdo que você envia por eles.",
          "O projeto cita sandbox, tool guard, file guard, skill scanner e política de acesso.",
          "Plugins e skills podem vir de um marketplace, então verifique o que instala."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "QwenPaw e as alternativas",
        "content": [
          "Estas ferramentas também são assistentes pessoais que você mesmo executa."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "QwenPaw",
            "Escolha se": "Você quer memória, skills e muitos canais de chat em um só assistente",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha se": "Você quer um agente pessoal que se aprimora sozinho, com memória persistente",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Atomic Bot](/pt/power-local-llm/atomic-bot-review)",
            "Escolha se": "Você quer um colega de desktop e nuvem baseado no OpenClaw",
            "Preço": "Grátis em local, planos hospedados pagos"
          },
          {
            "Ferramenta": "[Arden](/pt/power-local-llm/arden-review)",
            "Escolha se": "Você tem um Mac com Apple silicon e quer um assistente nos seus arquivos e apps",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O QwenPaw é gratuito?",
            "a": "O código é Apache-2.0 e gratuito. Os provedores de modelos na nuvem cobram à parte se você os usar."
          },
          {
            "q": "Quais apps de chat ele suporta?",
            "a": "O README cita DingTalk, Lark, WeChat, Discord, Telegram, iMessage e QQ; o site acrescenta canais como Mattermost, Matrix e WeCom."
          },
          {
            "q": "Existe app de desktop?",
            "a": "Sim, uma versão Tauri marcada como Beta para Windows e macOS, além de um `.deb` para Linux na versão 2.3.1."
          },
          {
            "q": "Suporta MCP?",
            "a": "Sim, o README cita a integração de MCP com ferramentas externas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O QwenPaw serve a quem quer um assistente pessoal auto-hospedado com memória e muitos canais de chat e se vira com o terminal ou um app de desktop em beta.",
          "As ressalvas: o app de desktop é Beta, o plugin QwenPaw Local ainda está em testes, `--defaults` aceita automaticamente os dados de uso anônimos e o hardware necessário depende do modelo."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — recursos, instalação, modelos locais, telemetria.",
          "[Versões](https://github.com/agentscope-ai/QwenPaw/releases) — versão 2.3.1.post1 e arquivos de desktop.",
          "[Site](https://qwenpaw.agentscope.io/) — canais e opções de instalação.",
          "[Licença](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0.",
          "[Documentação de modelos locais](https://qwenpaw.agentscope.io/docs/models) — plugin QwenPaw Local, Ollama, LM Studio.",
          "[FAQ](https://qwenpaw.agentscope.io/docs/faq) e [guia do desktop](https://qwenpaw.agentscope.io/docs/desktop) — solução de problemas e requisitos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Avaliação do LobsterAI](/pt/power-local-llm/lobsterai-review) — um agente de desktop para arquivos e tarefas.",
          "[Avaliação do Ollama](/pt/power-local-llm/ollama-review) — um runtime que o QwenPaw pode usar.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-ar.webp",
    "title": "مراجعة QwenPaw: وكيل شخصي بنماذجه المحلية الخاصة",
    "seoTitle": "مراجعة QwenPaw: وكيل شخصي بنماذجه المحلية الخاصة",
    "intro": "QwenPaw مساعد ذكاء اصطناعي شخصي مفتوح المصدر من فريق AgentScope. يحتفظ بالذاكرة بين المحادثات ويتصل بتطبيقات مثل Discord وTelegram وDingTalk، ويمكنه تشغيل النماذج محلياً عبر إضافة QwenPaw Local أو Ollama أو LM Studio. تغطي هذه المراجعة التثبيت والنماذج المحلية والتعامل مع البيانات والبدائل.",
    "metaDescription": "يوفّر QwenPaw نماذج Flash خاصة به مدرّبة على مهام الوكلاء للتشغيل المحلي. التثبيت والعتاد والخلفيات المحلية والبدائل.",
    "twitterDescription": "يوفّر QwenPaw نماذج Flash خاصة به مدرّبة على مهام الوكلاء للتشغيل المحلي. التثبيت والعتاد والخلفيات المحلية والبدائل.",
    "audience": "من يريد مساعداً شخصياً مستضافاً ذاتياً بذاكرة ووصول عبر تطبيقات الدردشة، ولا يمانع استخدام الطرفية أو تطبيق سطح مكتب تجريبي.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qwenpaw review",
    "targetKeywords": [
      "مراجعة qwenpaw",
      "qwenpaw ollama",
      "qwenpaw نماذج محلية",
      "qwenpaw تطبيق سطح المكتب",
      "مساعد ذكاء اصطناعي شخصي مفتوح المصدر"
    ],
    "current_models_mentioned": [
      "QwenPaw-Flash"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**لدى QwenPaw نماذجه الخاصة QwenPaw-Flash، ويقول المشروع إنها مدرّبة على مهام الوكلاء وتعمل على جهازك دون مفتاح API.** وهو مساعد شخصي برخصة Apache-2.0 يتذكر بين الجلسات. الخلفيات المحلية هي إضافة QwenPaw Local الاختيارية وOllama وLM Studio؛ أما مزودو السحابة فيحتاجون مفتاحاً.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل QwenPaw محلياً بالكامل؟",
        "answer": "يمكن ذلك. اختر QwenPaw Local أو Ollama أو LM Studio كخلفية للنماذج فلا تحتاج مفتاح API ولا نموذجاً سحابياً؛ ويقول المشروع إن البيانات تبقى على جهازك عند النشر محلياً.",
        "bullets": [
          "ينشر فريق QwenPaw نماذج QwenPaw-Flash خاصة به لمهام الوكلاء المحلية.",
          "رخصة Apache-2.0؛ يُثبَّت عبر pip أو سكربت أو Docker أو تطبيق سطح مكتب تجريبي.",
          "يتصل بقنوات مثل DingTalk وLark وWeChat وDiscord وTelegram.",
          "الأمر التفاعلي `qwenpaw init` يسأل عن بيانات الاستخدام المجهولة؛ و`--defaults` يوافق عليها تلقائياً."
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
        "label": "الحصول على QwenPaw",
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
        "label": "الإعداد خطوة بخطوة",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "إعداد النموذج المحلي",
        "anchor": "local-setup"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "QwenPaw مساعد ذكاء اصطناعي شخصي مفتوح المصدر تشغّله بنفسك، بذاكرة طويلة المدى ومهارات وقنوات دردشة."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته وتختار نموذجاً وتتحدث معه في وحدة تحكم ويب أو في الطرفية أو في تطبيقات الدردشة، وهو يتذكر العمل السابق."
          }
        ],
        "items": [
          "ذاكرة من ثلاث طبقات: سياق العمل الحالي والسجل الكامل وقاعدة معرفة شخصية بصيغة Markdown تعمل بـ ReMe.",
          "نماذج QwenPaw-Flash ‏(2B و4B و9B و35B-A3B و27B) مدرّبة على مهام الوكلاء، وتعمل عبر إضافة QwenPaw Local الاختيارية أو Ollama أو LM Studio.",
          "تتوسع عبر المهارات والإضافات وMCP؛ وتفحص صندوق الحماية وحارس الأدوات وحارس الملفات الإجراءات الخطرة.",
          "صدر الإصدار 2.3.1.post1 في 25 ديسمبر 2026.",
          "تطبيق سطح المكتب موسوم بأنه تجريبي (Beta)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق QwenPaw عملياً؛ المعلومات مأخوذة من مستودع المشروع وموقعه ووثائقه."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على QwenPaw",
        "content": [
          "**نفّذ `pip install qwenpaw` ثم `qwenpaw init` و`qwenpaw app`، وافتح وحدة التحكم على `http://127.0.0.1:8088/`.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[qwenpaw.agentscope.io](https://qwenpaw.agentscope.io/)"
          },
          {
            "البند": "حزمة Python",
            "الرابط": "[qwenpaw على PyPI](https://pypi.org/project/qwenpaw/)"
          },
          {
            "البند": "تطبيق سطح المكتب (تجريبي)",
            "الرابط": "[صفحة التنزيل](https://qwenpaw.agentscope.io/downloads)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[QwenPaw على GitHub](https://github.com/agentscope-ai/QwenPaw)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[توثيق QwenPaw](https://qwenpaw.agentscope.io/docs)"
          }
        ],
        "note": "يتطلب مسار pip إصدار Python من 3.11 إلى 3.13. ويتطلب تطبيق سطح المكتب Windows 10 أو أحدث أو macOS 14 أو أحدث (Apple Silicon)؛ نسخة macOS غير موقّعة وغير موثّقة، لذا تؤكدها عند أول تشغيل. وتضم الإصدارات أيضاً حزمة `.deb` للينكس."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "QwenPaw"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "QwenPaw": "2.3.1.post1 (25 ديسمبر 2026)"
          },
          {
            "البند": "آخر تحديث",
            "QwenPaw": "30 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "QwenPaw": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "QwenPaw": "Windows وmacOS وLinux؛ Docker"
          },
          {
            "البند": "النماذج المحلية",
            "QwenPaw": "QwenPaw Local (إضافة llama.cpp)، Ollama، LM Studio"
          },
          {
            "البند": "السعر",
            "QwenPaw": "مجاني"
          },
          {
            "البند": "الشركة",
            "QwenPaw": "فريق AgentScope (لم نجد عنوان شركة)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل QwenPaw",
        "content": [
          "**QwenPaw (Qwen Personal Agent Workstation) مساعد شخصي بذاكرة ومهارات وطرق وصول كثيرة.** تستخدمه في وحدة تحكم ويب أو واجهة طرفية أو تطبيق سطح مكتب أو تطبيقات دردشة مثل DingTalk وLark وWeChat وDiscord وTelegram وiMessage.",
          "يستطيع جدولة مهام متكررة ومعالجة ملفات PDF وWord وExcel وPowerPoint والبحث في الويب وتشغيل عدة وكلاء لكل منهم ذاكرته ومهاراته واستدعاء أدوات MCP.",
          "تأتي النماذج من إضافة QwenPaw Local الاختيارية أو Ollama أو LM Studio أو أكثر من 14 مزوداً سحابياً؛ ويحتاج المزودون السحابيون إلى مفتاح API."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "الإعداد خطوة بخطوة",
        "content": [
          "**أقصر طريق هو pip ثم اختيار نموذج.**"
        ],
        "numberedItems": [
          "ثبّت Python من 3.11 إلى 3.13 ثم نفّذ `pip install qwenpaw`.",
          "نفّذ `qwenpaw init` وأجب عن الأسئلة، ومنها سؤال بيانات الاستخدام المجهولة.",
          "شغّل `qwenpaw app` وافتح `http://127.0.0.1:8088/`.",
          "افتح `Settings > Models` واختر خلفية محلية أو مزوداً سحابياً.",
          "مع النموذج المحلي اضبط طول السياق على 32k على الأقل وأرسل رسالة تجريبية."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**النموذج الذي تختاره يحدد الذاكرة المطلوبة.**"
        ],
        "items": [
          "**تطبيق Windows:** ‏Windows 10 أو أحدث، x64.",
          "**تطبيق macOS:** ‏macOS 14 أو أحدث على Apple Silicon؛ وأجهزة Mac بمعالج Intel تستخدم تثبيت Python.",
          "**تطبيق Linux:** ‏Ubuntu 24.04 أو Debian 13 أو أحدث، ونحو 3.5 GB من القرص بعد التثبيت.",
          "**النماذج:** تتوفر QwenPaw-Flash ‏2B و4B و9B بنسخ أصلية و4 بت و8 بت بحسب ذاكرة VRAM؛ والسياق الأطول يحتاج ذاكرة أكبر.",
          "**التسريع:** يستخدم QwenPaw Local ‏Metal على Apple Silicon وCUDA إذا تضمنته بيئة التشغيل المثبتة، وإلا فالمعالج."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "إعداد نموذج محلي",
        "content": [
          "**اختر خلفية محلية من `Settings > Models` في وحدة التحكم؛ ولا تحتاج أي من الثلاث مفتاح API.** في Docker وجّه عنوان URL الأساسي إلى `http://host.docker.internal:11434` لـ Ollama."
        ],
        "columns": [
          "الخلفية",
          "طريقة الإعداد"
        ],
        "rows": [
          {
            "الخلفية": "QwenPaw Local (llama.cpp)",
            "طريقة الإعداد": "إضافة رسمية: ثبّتها من `Settings > Extension` ثم llama.cpp ونموذجاً؛ وتقول الوثائق إنها ما زالت قيد الاختبار"
          },
          {
            "الخلفية": "Ollama",
            "طريقة الإعداد": "ثبّت Ollama وشغّله؛ واضبط طول السياق على 32k على الأقل"
          },
          {
            "الخلفية": "LM Studio",
            "طريقة الإعداد": "ثبّت LM Studio وشغّله؛ وفعّل الخادم المحلي"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**مهمة متكررة.** أنشئ مهمة مجدولة في `Control > Cron Jobs`، مثل ملخص يومي.",
          "**تطبيق دردشة.** اربط Telegram أو Discord أو DingTalk وراسل المساعد من هاتفك.",
          "**ملفات المكتب.** أعطه ملف PDF أو Word أو Excel واسأل عنه."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**سياق قصير جداً.** تقول [الأسئلة الشائعة](https://qwenpaw.agentscope.io/docs/faq) إن نماذج Ollama وLM Studio تحتاج 32k على الأقل، وإلا تأثرت المهام متعددة الخطوات وتذكّر التعليمات السابقة.",
          "**Docker وlocalhost.** داخل الحاوية يشير `localhost` إلى الحاوية نفسها؛ للوصول إلى Ollama على المضيف استخدم `http://host.docker.internal:11434`.",
          "**المنفذ 8088 محجوز في Windows.** قد يحجزه Hyper-V أو WSL2؛ شغّل `qwenpaw app --port 8090`.",
          "**البحث عن QwenPaw Local في تثبيت جديد.** يظهر بعد تثبيت الإضافة الرسمية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**وفقاً للمشروع، يُبقي النشر المحلي بيانات QwenPaw على جهازك، باستثناء بيانات الاستخدام المجهولة الموضحة أدناه؛ أما مزودو السحابة والقنوات فيتلقون ما ترسله عبرهم.**"
        ],
        "items": [
          "يقول README إن النشر المحلي يُبقي البيانات على جهازك، دون استضافة من طرف ثالث ودون رفع بيانات.",
          "أثناء `qwenpaw init` يرسل بيانات استخدام مجهولة مرة لكل إصدار: إصدار QwenPaw وطريقة التثبيت ونظام التشغيل وإصداره وإصدار Python ومعمارية المعالج وتوفر GPU. ويطلب السؤال التفاعلي موافقتك؛ و`--defaults` يوافق تلقائياً.",
          "مزودو النماذج السحابية الذين تضبطهم وقنوات مثل Discord وTelegram يتلقون المحتوى الذي ترسله عبرهم.",
          "يذكر المشروع صندوق حماية وحارس أدوات وحارس ملفات وماسح مهارات وسياسة وصول.",
          "قد تأتي الإضافات والمهارات من سوق، فتحقق مما تثبّته."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "QwenPaw مقارنة بالبدائل",
        "content": [
          "هذه الأدوات أيضاً مساعدون شخصيون تشغّلهم بنفسك."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "QwenPaw",
            "اخترها إذا": "أردت الذاكرة والمهارات وقنوات دردشة كثيرة في مساعد واحد",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اخترها إذا": "أردت وكيلاً شخصياً يحسّن نفسه بذاكرة دائمة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Atomic Bot](/ar/power-local-llm/atomic-bot-review)",
            "اخترها إذا": "أردت زميل عمل لسطح المكتب والسحابة مبنياً على OpenClaw",
            "السعر": "مجاني محلياً وباقات مستضافة مدفوعة"
          },
          {
            "الأداة": "[Arden](/ar/power-local-llm/arden-review)",
            "اخترها إذا": "لديك Mac بمعالج Apple silicon وتريد مساعداً داخل ملفاتك وتطبيقاتك",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل QwenPaw مجاني؟",
            "a": "الشيفرة برخصة Apache-2.0 ومجانية. ويحاسبك مزودو النماذج السحابية بشكل منفصل إن استخدمتهم."
          },
          {
            "q": "ما تطبيقات الدردشة التي يدعمها؟",
            "a": "يذكر README كلاً من DingTalk وLark وWeChat وDiscord وTelegram وiMessage وQQ؛ ويضيف الموقع قنوات مثل Mattermost وMatrix وWeCom."
          },
          {
            "q": "هل يوجد تطبيق سطح مكتب؟",
            "a": "نعم، نسخة Tauri موسومة بأنها تجريبية لنظامي Windows وmacOS، إضافة إلى حزمة `.deb` للينكس في الإصدار 2.3.1."
          },
          {
            "q": "هل يدعم MCP؟",
            "a": "نعم، يذكر README تكامل MCP مع الأدوات الخارجية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب QwenPaw من يريد مساعداً شخصياً مستضافاً ذاتياً بذاكرة وقنوات دردشة كثيرة ولا يمانع استخدام الطرفية أو تطبيق سطح مكتب تجريبي.",
          "التحفظات: تطبيق سطح المكتب تجريبي، وإضافة QwenPaw Local ما زالت قيد الاختبار، و`--defaults` يوافق تلقائياً على بيانات الاستخدام المجهولة، ومتطلبات العتاد تتبع النموذج."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — الميزات وخيارات التثبيت والنماذج المحلية والقياس عن بُعد.",
          "[الإصدارات](https://github.com/agentscope-ai/QwenPaw/releases): الإصدار 2.3.1.post1 وملفات سطح المكتب.",
          "[الموقع](https://qwenpaw.agentscope.io/) — القنوات وخيارات التثبيت.",
          "[الرخصة](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0.",
          "[وثائق النماذج المحلية](https://qwenpaw.agentscope.io/docs/models): إضافة QwenPaw Local وOllama وLM Studio.",
          "[الأسئلة الشائعة](https://qwenpaw.agentscope.io/docs/faq) و[دليل سطح المكتب](https://qwenpaw.agentscope.io/docs/desktop): حل المشكلات ومتطلبات النظام."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة LobsterAI](/ar/power-local-llm/lobsterai-review) — وكيل سطح مكتب للملفات والمهام.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل يمكن لـ QwenPaw استخدامها.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-ko.webp",
    "title": "QwenPaw 리뷰: 자체 로컬 모델을 갖춘 개인 에이전트",
    "seoTitle": "QwenPaw 리뷰: 자체 로컬 모델을 갖춘 개인 에이전트",
    "intro": "QwenPaw는 AgentScope 팀의 오픈소스 개인 AI 어시스턴트입니다. 대화를 넘어 기억하고 Discord, Telegram, DingTalk 같은 채팅 앱에 연결되며, QwenPaw Local 플러그인, Ollama, LM Studio로 모델을 로컬에서 실행할 수 있습니다. 이 리뷰는 설치, 로컬 모델, 데이터 처리, 대안을 다룹니다.",
    "metaDescription": "QwenPaw는 에이전트 작업용으로 학습한 자체 Flash 모델을 로컬에서 쓸 수 있습니다. 설치, 하드웨어, 로컬 백엔드, 대안을 정리했습니다.",
    "twitterDescription": "QwenPaw는 에이전트 작업용으로 학습한 자체 Flash 모델을 로컬에서 쓸 수 있습니다. 설치, 하드웨어, 로컬 백엔드, 대안을 정리했습니다.",
    "audience": "기억을 가지고 채팅 앱에서도 쓸 수 있는 자체 호스팅 개인 어시스턴트를 원하며, 터미널이나 베타 데스크톱 앱을 다룰 수 있는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qwenpaw review",
    "targetKeywords": [
      "qwenpaw 리뷰",
      "qwenpaw ollama",
      "qwenpaw 로컬 모델",
      "qwenpaw 데스크톱 앱",
      "오픈소스 개인 ai 어시스턴트"
    ],
    "current_models_mentioned": [
      "QwenPaw-Flash"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QwenPaw에는 자체 QwenPaw-Flash 모델이 있으며, 프로젝트에 따르면 에이전트 작업용으로 학습되어 API 키 없이 내 컴퓨터에서 실행됩니다.** 세션을 넘어 기억하는 Apache-2.0 개인 어시스턴트입니다. 로컬 백엔드는 선택형 QwenPaw Local 플러그인, Ollama, LM Studio이며 클라우드 제공업체에는 키가 필요합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "QwenPaw는 완전히 로컬로 실행됩니까?",
        "answer": "가능합니다. 모델 백엔드로 QwenPaw Local, Ollama, LM Studio 중 하나를 고르면 API 키도 클라우드 모델도 필요 없으며, 프로젝트에 따르면 로컬로 배포할 때 데이터는 내 컴퓨터에 남습니다.",
        "bullets": [
          "QwenPaw 팀은 로컬 에이전트 작업용 자체 QwenPaw-Flash 모델을 공개합니다.",
          "라이선스는 Apache-2.0이며 pip, 스크립트, Docker, 베타 데스크톱 앱으로 설치합니다.",
          "DingTalk, Lark, WeChat, Discord, Telegram 등의 채널과 연결됩니다.",
          "대화형 `qwenpaw init`은 익명 사용 데이터에 대해 묻고, `--defaults`는 자동으로 동의합니다."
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
        "label": "QwenPaw 받기",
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
        "label": "단계별 설정",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 설정",
        "anchor": "local-setup"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "QwenPaw는 장기 기억, 스킬, 채팅 앱 채널을 갖춘, 직접 운영하는 오픈소스 개인 AI 어시스턴트입니다."
          },
          {
            "type": "plain-terms",
            "text": "설치하고 모델을 고른 뒤 웹 콘솔, 터미널, 채팅 앱에서 말을 걸면 이전 작업을 기억한 채 응답합니다."
          }
        ],
        "items": [
          "3계층 기억: 작업 중 맥락, 전체 기록, ReMe 기반의 Markdown 개인 지식 베이스입니다.",
          "QwenPaw-Flash 모델(2B, 4B, 9B, 35B-A3B, 27B)은 에이전트 작업용으로 학습되었으며, 선택형 QwenPaw Local 플러그인, Ollama, LM Studio로 실행합니다.",
          "스킬, 플러그인, MCP로 확장하며, 샌드박스·도구 가드·파일 가드가 위험한 동작을 점검합니다.",
          "버전 2.3.1.post1은 2026년 12월 25일에 출시되었습니다.",
          "데스크톱 앱은 베타로 표시되어 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 QwenPaw를 직접 테스트하지 않았으며, 내용은 프로젝트의 저장소, 웹사이트, 문서에 근거합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "QwenPaw 받기",
        "content": [
          "**`pip install qwenpaw`를 실행한 뒤 `qwenpaw init`과 `qwenpaw app`을 실행하고 `http://127.0.0.1:8088/`에서 콘솔을 엽니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[qwenpaw.agentscope.io](https://qwenpaw.agentscope.io/)"
          },
          {
            "항목": "Python 패키지",
            "링크": "[PyPI의 qwenpaw](https://pypi.org/project/qwenpaw/)"
          },
          {
            "항목": "데스크톱 앱(베타)",
            "링크": "[다운로드 페이지](https://qwenpaw.agentscope.io/downloads)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 QwenPaw](https://github.com/agentscope-ai/QwenPaw)"
          },
          {
            "항목": "문서",
            "링크": "[QwenPaw 문서](https://qwenpaw.agentscope.io/docs)"
          }
        ],
        "note": "pip 방식에는 Python 3.11~3.13이 필요합니다. 데스크톱 앱은 Windows 10 이상 또는 macOS 14 이상(Apple Silicon)이 필요하며, macOS 빌드는 서명·공증되지 않아 첫 실행 때 직접 허용해야 합니다. 릴리스에는 Linux용 `.deb`도 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "QwenPaw"
        ],
        "rows": [
          {
            "항목": "버전",
            "QwenPaw": "2.3.1.post1 (2026년 12월 25일)"
          },
          {
            "항목": "최근 업데이트",
            "QwenPaw": "2026년 12월 30일"
          },
          {
            "항목": "라이선스",
            "QwenPaw": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "QwenPaw": "Windows, macOS, Linux, Docker"
          },
          {
            "항목": "로컬 모델",
            "QwenPaw": "QwenPaw Local(llama.cpp 플러그인), Ollama, LM Studio"
          },
          {
            "항목": "가격",
            "QwenPaw": "무료"
          },
          {
            "항목": "회사",
            "QwenPaw": "AgentScope 팀(회사 주소 확인 안 됨)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "QwenPaw가 하는 일",
        "content": [
          "**QwenPaw(Qwen Personal Agent Workstation)는 기억과 스킬을 갖추고 다양한 경로로 접근할 수 있는 개인 어시스턴트입니다.** 웹 콘솔, 터미널 UI, 데스크톱 앱, DingTalk·Lark·WeChat·Discord·Telegram·iMessage 같은 채팅 앱에서 쓸 수 있습니다.",
          "반복 작업 예약, PDF·Word·Excel·PowerPoint 파일 처리, 웹 검색, 기억과 스킬이 각각 따로인 여러 에이전트 운영, MCP 도구 호출을 할 수 있습니다.",
          "모델은 선택형 QwenPaw Local 플러그인, Ollama, LM Studio 또는 14곳이 넘는 클라우드 제공업체에서 가져오며, 클라우드에는 API 키가 필요합니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "단계별 설정",
        "content": [
          "**가장 빠른 방법은 pip로 설치한 뒤 모델을 고르는 것입니다.**"
        ],
        "numberedItems": [
          "Python 3.11~3.13을 설치하고 `pip install qwenpaw`를 실행합니다.",
          "`qwenpaw init`을 실행해 익명 사용 데이터 항목을 포함한 질문에 답합니다.",
          "`qwenpaw app`을 실행하고 `http://127.0.0.1:8088/`을 엽니다.",
          "`Settings > Models`에서 로컬 백엔드나 클라우드 제공업체를 고릅니다.",
          "로컬 모델은 컨텍스트 길이를 32k 이상으로 설정하고 테스트 메시지를 보냅니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**필요한 메모리는 선택한 모델이 결정합니다.**"
        ],
        "items": [
          "**Windows 앱:** Windows 10 이상, x64.",
          "**macOS 앱:** Apple Silicon의 macOS 14 이상. Intel Mac은 Python 설치를 사용합니다.",
          "**Linux 앱:** Ubuntu 24.04 또는 Debian 13 이상, 설치 후 디스크 약 3.5 GB.",
          "**모델:** QwenPaw-Flash 2B, 4B, 9B는 원본, 4비트, 8비트 버전이 있어 VRAM에 맞춰 고를 수 있습니다. 컨텍스트가 길수록 메모리가 더 필요합니다.",
          "**가속:** QwenPaw Local은 Apple Silicon에서는 Metal, 설치한 런타임에 포함된 경우 CUDA, 그 외에는 CPU를 사용합니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "로컬 모델 설정",
        "content": [
          "**콘솔의 `Settings > Models`에서 로컬 백엔드를 고릅니다. 세 가지 모두 API 키가 필요 없습니다.** Docker에서는 Ollama의 기본 URL을 `http://host.docker.internal:11434`로 지정합니다."
        ],
        "columns": [
          "백엔드",
          "설정 방법"
        ],
        "rows": [
          {
            "백엔드": "QwenPaw Local(llama.cpp)",
            "설정 방법": "공식 플러그인: `Settings > Extension`에서 설치한 뒤 llama.cpp와 모델 추가. 문서상 아직 테스트 단계"
          },
          {
            "백엔드": "Ollama",
            "설정 방법": "Ollama를 설치해 실행하고 컨텍스트 길이를 32k 이상으로 설정"
          },
          {
            "백엔드": "LM Studio",
            "설정 방법": "LM Studio를 설치해 실행하고 Local Server 활성화"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**반복 작업.** `Control > Cron Jobs`에서 매일 요약 같은 예약 작업을 만듭니다.",
          "**채팅 앱.** Telegram, Discord, DingTalk를 연결해 휴대전화에서 어시스턴트에게 메시지를 보냅니다.",
          "**오피스 파일.** PDF, Word, Excel 파일을 주고 내용을 묻습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**컨텍스트가 너무 짧음.** [FAQ](https://qwenpaw.agentscope.io/docs/faq)에 따르면 Ollama와 LM Studio 모델은 32k 이상이 필요하며, 부족하면 여러 단계 작업과 이전 지시 기억이 나빠집니다.",
          "**Docker와 localhost.** 컨테이너 안의 `localhost`는 컨테이너 자신입니다. 호스트의 Ollama에는 `http://host.docker.internal:11434`를 사용합니다.",
          "**Windows에서 8088 포트가 막힘.** Hyper-V나 WSL2가 예약할 수 있습니다. `qwenpaw app --port 8090`으로 시작합니다.",
          "**새로 설치한 뒤 QwenPaw Local이 안 보임.** 공식 플러그인을 설치하면 나타납니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 로컬로 배포하면 QwenPaw의 데이터는 아래에 설명한 익명 사용 데이터를 제외하고 내 컴퓨터에 남지만, 클라우드 제공업체와 채널은 그곳으로 보낸 내용을 받습니다.**"
        ],
        "items": [
          "README는 로컬 배포 시 데이터가 내 기기에 남고 제3자 호스팅도 데이터 업로드도 없다고 설명합니다.",
          "`qwenpaw init` 중 버전마다 한 번 익명 사용 데이터를 전송합니다. QwenPaw 버전, 설치 방법, OS와 버전, Python 버전, CPU 아키텍처, GPU 유무입니다. 대화형 프롬프트에서는 동의 여부를 묻고, `--defaults`는 자동으로 동의합니다.",
          "설정한 클라우드 모델 제공업체와 Discord, Telegram 같은 채널은 그곳으로 보낸 내용을 받습니다.",
          "프로젝트는 샌드박스, 도구 가드, 파일 가드, 스킬 스캐너, 접근 정책을 내세웁니다.",
          "플러그인과 스킬은 마켓플레이스에서 올 수 있으므로 설치하는 내용을 확인하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "QwenPaw와 대안 비교",
        "content": [
          "아래 도구도 직접 운영하는 개인 어시스턴트입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "QwenPaw",
            "이럴 때 선택": "기억, 스킬, 다양한 채팅 채널을 하나의 어시스턴트에서 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "스스로 개선되고 기억을 유지하는 개인 에이전트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Atomic Bot](/ko/power-local-llm/atomic-bot-review)",
            "이럴 때 선택": "OpenClaw 기반의 데스크톱·클라우드 동료를 원할 때",
            "가격": "로컬은 무료, 호스팅 요금제는 유료"
          },
          {
            "도구": "[Arden](/ko/power-local-llm/arden-review)",
            "이럴 때 선택": "Apple silicon Mac에서 파일과 앱 안에서 일하는 어시스턴트를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "QwenPaw는 무료입니까?",
            "a": "코드는 Apache-2.0이며 무료입니다. 클라우드 모델 제공업체를 쓰면 그쪽 요금이 따로 청구됩니다."
          },
          {
            "q": "어떤 채팅 앱을 지원합니까?",
            "a": "README는 DingTalk, Lark, WeChat, Discord, Telegram, iMessage, QQ를 들고, 웹사이트는 Mattermost, Matrix, WeCom 같은 채널을 더합니다."
          },
          {
            "q": "데스크톱 앱이 있습니까?",
            "a": "네, Windows와 macOS용 베타 표시의 Tauri 빌드가 있고, 2.3.1 릴리스에는 Linux용 `.deb`도 있습니다."
          },
          {
            "q": "MCP를 지원합니까?",
            "a": "네, README는 외부 도구를 위한 MCP 연동을 들고 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "QwenPaw는 기억과 다양한 채팅 채널을 갖춘 자체 호스팅 개인 어시스턴트를 원하며 터미널이나 베타 데스크톱 앱을 다룰 수 있는 사람에게 맞습니다.",
          "유의할 점: 데스크톱 앱이 베타이고, QwenPaw Local 플러그인이 아직 테스트 단계이며, `--defaults`가 익명 사용 데이터에 자동으로 동의하고, 필요한 하드웨어는 모델에 달렸습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — 기능, 설치 방법, 로컬 모델, 텔레메트리.",
          "[릴리스](https://github.com/agentscope-ai/QwenPaw/releases): 버전 2.3.1.post1과 데스크톱 파일.",
          "[웹사이트](https://qwenpaw.agentscope.io/) — 채널과 설치 방법.",
          "[라이선스](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0.",
          "[로컬 모델 문서](https://qwenpaw.agentscope.io/docs/models): QwenPaw Local 플러그인, Ollama, LM Studio.",
          "[FAQ](https://qwenpaw.agentscope.io/docs/faq)와 [데스크톱 가이드](https://qwenpaw.agentscope.io/docs/desktop): 문제 해결과 시스템 요구 사항."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LobsterAI 리뷰](/ko/power-local-llm/lobsterai-review) — 파일과 작업을 위한 데스크톱 에이전트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — QwenPaw가 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
