// QwenPaw Review: personal AI agent with memory and a local runtime
// Slug: qwenpaw-review
// Facts read 2026-12-22 from the agentscope-ai/QwenPaw README, releases and SECURITY.md (GitHub API) and qwenpaw.agentscope.io. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest commit 2026-12-22, release 2.3.1 on 2026-12-15).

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
    "heroImage": "/images/qwenpaw-review-hero-en.webp",
    "title": "QwenPaw Review: Personal AI Agent with a Local Runtime",
    "seoTitle": "QwenPaw Review: Local AI Agent with Memory and Skills",
    "intro": "QwenPaw is an open-source personal AI assistant from the AgentScope team. It keeps memory across conversations, connects to chat apps such as Discord, Telegram and DingTalk, and can run models locally through a built-in runtime, Ollama or LM Studio. This review covers installation, local models, data handling and alternatives.",
    "metaDescription": "QwenPaw is an Apache-2.0 personal AI assistant with memory, skills and chat channels. Local models via Ollama or LM Studio, install options, privacy.",
    "twitterDescription": "QwenPaw review: a personal AI agent with memory and a local runtime. Sources checked, not hands-on tested.",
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
    "leadAnswerBlock": "**QwenPaw is an Apache-2.0 personal assistant that runs on your own machine, remembers across sessions and works with local or cloud models.** The built-in local runtime, Ollama and LM Studio need no API key; cloud providers do. This review is based on the repository and website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does QwenPaw run fully locally?",
        "answer": "It can. Choose QwenPaw Local, Ollama or LM Studio as the model backend and no API key or cloud model is needed; the project says data stays on your machine when you deploy it locally.",
        "bullets": [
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
            "text": "QwenPaw is an open-source personal AI assistant you run yourself, with long-term memory, skills and chat-app channels."
          },
          {
            "type": "plain-terms",
            "text": "You install it, pick a model and talk to it in a web console, a terminal or your chat apps while it remembers earlier work."
          }
        ],
        "items": [
          "Three-layer memory: live working context, full history and a personal knowledge base in Markdown, powered by ReMe.",
          "QwenPaw-Flash models (2B, 4B, 9B, 35B-A3B, 27B) are trained for agent tasks and run on the built-in QwenPaw Local runtime.",
          "Skills, plugins and MCP extend it; a sandbox, tool guard and file guard check risky actions.",
          "Version 2.3.1 was released on 15 December 2026.",
          "The desktop app is labelled Beta and the macOS build is not notarized."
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
        "note": "The pip route needs Python 3.11 to 3.13. The desktop app needs Windows 10 or newer or macOS 14 or newer (Apple Silicon recommended); macOS asks you to confirm opening it because it is not notarized. The 2.3.1 release also ships a Linux `.deb`. A fixed hardware minimum was not found; the model you run decides."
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
            "QwenPaw": "2.3.1"
          },
          {
            "Attribute": "Last updated",
            "QwenPaw": "22 December 2026"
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
            "QwenPaw": "QwenPaw Local (llama.cpp), Ollama, LM Studio"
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
          "Models come from the built-in QwenPaw Local runtime, Ollama, LM Studio or more than 14 cloud providers; cloud providers need an API key."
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
            "How to set it up": "Built in; click Download in the web UI; supports QwenPaw-Flash with hardware-aware recommendations"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Deployed locally, QwenPaw keeps its data on your machine; cloud providers and channels receive what you send through them.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The README says a local deployment keeps data on your machine, with no third-party hosting and no data upload.",
          "During `qwenpaw init` it sends anonymous usage data once per version: QwenPaw version, install method, OS and version, Python version, CPU architecture and GPU availability. The interactive prompt asks you to opt in; `--defaults` accepts it automatically.",
          "Cloud model providers you configure and channels such as Discord or Telegram receive the content you send through them.",
          "The project lists a sandbox, tool guard, file guard, skill scanner and access policy; PromptQuorum did not test them.",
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
          "The reservations: the desktop app is Beta, `--defaults` accepts anonymous usage data automatically, hardware needs depend on the model and PromptQuorum did not test it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — features, install options, local models, telemetry.",
          "[Releases](https://github.com/agentscope-ai/QwenPaw/releases) — version 2.3.1 and desktop files.",
          "[Website](https://qwenpaw.agentscope.io/) — channels and install options.",
          "[Licence](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0."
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
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-de.webp",
    "title": "QwenPaw Test: Persönlicher KI-Agent mit lokaler Laufzeit",
    "seoTitle": "QwenPaw Test: Persönlicher KI-Agent mit Gedächtnis",
    "intro": "QwenPaw ist ein quelloffener persönlicher KI-Assistent des AgentScope-Teams. Er behält Gespräche im Gedächtnis, verbindet sich mit Chat-Apps wie Discord, Telegram und DingTalk und kann Modelle lokal betreiben, über eine eingebaute Laufzeit, Ollama oder LM Studio. Dieser Test zeigt Installation, lokale Modelle, Datenverarbeitung und Alternativen.",
    "metaDescription": "QwenPaw: persönlicher KI-Assistent (Apache-2.0) mit Gedächtnis, Skills, Chat-Kanälen. Lokale Modelle via Ollama oder LM Studio, Installation, Datenschutz.",
    "twitterDescription": "QwenPaw im Test: persönlicher KI-Agent mit Gedächtnis und lokaler Laufzeit. Quellen geprüft, nicht selbst getestet.",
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
    "leadAnswerBlock": "**QwenPaw ist ein persönlicher Assistent unter Apache-2.0, der auf Ihrem eigenen Rechner läuft, sich über Sitzungen hinweg erinnert und mit lokalen oder Cloud-Modellen arbeitet.** Die eingebaute lokale Laufzeit, Ollama und LM Studio brauchen keinen API-Schlüssel, Cloud-Anbieter schon. Dieser Test stützt sich auf Repository und Website, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft QwenPaw vollständig lokal?",
        "answer": "Das ist möglich. Wählen Sie QwenPaw Local, Ollama oder LM Studio als Modell-Backend, dann sind weder API-Schlüssel noch Cloud-Modell nötig; laut Projekt bleiben die Daten bei lokaler Bereitstellung auf Ihrem Rechner.",
        "bullets": [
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
            "text": "QwenPaw ist ein quelloffener persönlicher KI-Assistent zum Selbstbetrieb, mit Langzeitgedächtnis, Skills und Chat-Kanälen."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren ihn, wählen ein Modell und sprechen mit ihm in einer Web-Konsole, im Terminal oder in Ihren Chat-Apps, während er frühere Arbeit behält."
          }
        ],
        "items": [
          "Dreischichtiges Gedächtnis: laufender Arbeitskontext, vollständiger Verlauf und eine persönliche Wissensbasis in Markdown, betrieben von ReMe.",
          "QwenPaw-Flash-Modelle (2B, 4B, 9B, 35B-A3B, 27B) sind für Agentenaufgaben trainiert und laufen auf der eingebauten Laufzeit QwenPaw Local.",
          "Skills, Plugins und MCP erweitern ihn; Sandbox, Tool Guard und File Guard prüfen riskante Aktionen.",
          "Version 2.3.1 erschien am 15. Dezember 2026.",
          "Die Desktop-App ist als Beta gekennzeichnet, der macOS-Build ist nicht notarisiert."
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
        "note": "Der pip-Weg braucht Python 3.11 bis 3.13. Die Desktop-App braucht Windows 10 oder neuer oder macOS 14 oder neuer (Apple Silicon empfohlen); macOS verlangt eine Bestätigung beim Öffnen, weil der Build nicht notarisiert ist. Das Release 2.3.1 enthält außerdem ein Linux-`.deb`. Eine feste Hardware-Mindestanforderung war nicht zu finden; das gewählte Modell entscheidet."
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
            "QwenPaw": "2.3.1"
          },
          {
            "Merkmal": "Letztes Update",
            "QwenPaw": "22. Dezember 2026"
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
            "QwenPaw": "QwenPaw Local (llama.cpp), Ollama, LM Studio"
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
          "Modelle stammen von der eingebauten Laufzeit QwenPaw Local, von Ollama, LM Studio oder mehr als 14 Cloud-Anbietern; Cloud-Anbieter brauchen einen API-Schlüssel."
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
            "So richten Sie es ein": "Eingebaut; in der Web-Oberfläche auf Download klicken; unterstützt QwenPaw-Flash mit hardwarebezogenen Empfehlungen"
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
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Lokal betrieben behält QwenPaw seine Daten auf Ihrem Rechner; Cloud-Anbieter und Kanäle erhalten, was Sie darüber senden.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Laut README bleiben die Daten bei lokaler Bereitstellung auf Ihrem Rechner, ohne Hosting durch Dritte und ohne Datenupload.",
          "Bei `qwenpaw init` sendet es einmal pro Version anonyme Nutzungsdaten: QwenPaw-Version, Installationsart, Betriebssystem samt Version, Python-Version, CPU-Architektur und GPU-Verfügbarkeit. Die interaktive Abfrage fragt nach Ihrer Zustimmung; `--defaults` stimmt automatisch zu.",
          "Cloud-Modellanbieter, die Sie einrichten, und Kanäle wie Discord oder Telegram erhalten die Inhalte, die Sie darüber senden.",
          "Das Projekt nennt Sandbox, Tool Guard, File Guard, Skill Scanner und Zugriffsrichtlinie; PromptQuorum hat sie nicht getestet.",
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
          "Die Vorbehalte: Die Desktop-App ist Beta, `--defaults` stimmt anonymen Nutzungsdaten automatisch zu, der Hardwarebedarf hängt vom Modell ab und PromptQuorum hat ihn nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — Funktionen, Installationswege, lokale Modelle, Telemetrie.",
          "[Releases](https://github.com/agentscope-ai/QwenPaw/releases) — Version 2.3.1 und Desktop-Dateien.",
          "[Website](https://qwenpaw.agentscope.io/) — Kanäle und Installationswege.",
          "[Lizenz](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LobsterAI Test](/de/power-local-llm/lobsterai-review) — ein Desktop-Agent für Dateien und Aufgaben.",
          "[Ollama Test](/de/power-local-llm/ollama-review) — eine Laufzeit, die QwenPaw nutzen kann.",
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
    "heroImage": "/images/qwenpaw-review-hero-es.webp",
    "title": "Reseña de QwenPaw: agente de IA personal con runtime local",
    "seoTitle": "Reseña de QwenPaw: agente de IA local con memoria y skills",
    "intro": "QwenPaw es un asistente de IA personal de código abierto del equipo AgentScope. Conserva memoria entre conversaciones, se conecta a apps de chat como Discord, Telegram y DingTalk y puede ejecutar modelos en local con un runtime integrado, Ollama o LM Studio. Esta reseña cubre instalación, modelos locales, tratamiento de datos y alternativas.",
    "metaDescription": "QwenPaw es un asistente de IA personal Apache-2.0 con memoria, skills y canales de chat. Modelos locales con Ollama o LM Studio, instalación y privacidad.",
    "twitterDescription": "Reseña de QwenPaw: agente de IA personal con memoria y runtime local. Fuentes revisadas, sin pruebas propias.",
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
    "leadAnswerBlock": "**QwenPaw es un asistente personal con licencia Apache-2.0 que se ejecuta en tu propio equipo, recuerda entre sesiones y funciona con modelos locales o en la nube.** El runtime local integrado, Ollama y LM Studio no necesitan clave de API; los proveedores en la nube sí. Esta reseña se basa en el repositorio y el sitio web, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿QwenPaw funciona totalmente en local?",
        "answer": "Puede. Elige QwenPaw Local, Ollama o LM Studio como backend de modelos y no hacen falta clave de API ni modelo en la nube; según el proyecto, los datos se quedan en tu equipo si lo despliegas en local.",
        "bullets": [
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
            "text": "QwenPaw es un asistente de IA personal de código abierto que ejecutas tú, con memoria a largo plazo, skills y canales de chat."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas, eliges un modelo y hablas con él en una consola web, en la terminal o en tus apps de chat mientras recuerda el trabajo anterior."
          }
        ],
        "items": [
          "Memoria en tres capas: contexto de trabajo activo, historial completo y una base de conocimiento personal en Markdown, con ReMe.",
          "Los modelos QwenPaw-Flash (2B, 4B, 9B, 35B-A3B, 27B) están entrenados para tareas de agente y funcionan con el runtime QwenPaw Local integrado.",
          "Skills, plugins y MCP lo amplían; un sandbox, un tool guard y un file guard revisan las acciones de riesgo.",
          "La versión 2.3.1 se publicó el 15 de diciembre de 2026.",
          "La app de escritorio está marcada como Beta y la versión de macOS no está notarizada."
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
        "note": "La vía pip requiere Python 3.11 a 3.13. La app de escritorio requiere Windows 10 o posterior o macOS 14 o posterior (se recomienda Apple Silicon); macOS pide confirmar la apertura porque no está notarizada. La versión 2.3.1 también incluye un `.deb` para Linux. No encontramos un requisito mínimo fijo de hardware; lo decide el modelo que ejecutes."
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
            "QwenPaw": "2.3.1"
          },
          {
            "Atributo": "Última actualización",
            "QwenPaw": "22 de diciembre de 2026"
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
            "QwenPaw": "QwenPaw Local (llama.cpp), Ollama, LM Studio"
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
          "Los modelos vienen del runtime integrado QwenPaw Local, de Ollama, de LM Studio o de más de 14 proveedores en la nube; estos últimos necesitan una clave de API."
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
            "Cómo configurarlo": "Integrado; pulsa Download en la interfaz web; admite QwenPaw-Flash con recomendaciones según el hardware"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Desplegado en local, QwenPaw guarda sus datos en tu equipo; los proveedores en la nube y los canales reciben lo que envías por ellos.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "El README dice que un despliegue local mantiene los datos en tu equipo, sin alojamiento de terceros ni subida de datos.",
          "Durante `qwenpaw init` envía datos de uso anónimos una vez por versión: versión de QwenPaw, método de instalación, sistema operativo y versión, versión de Python, arquitectura de CPU y disponibilidad de GPU. El aviso interactivo pide tu consentimiento; `--defaults` lo acepta automáticamente.",
          "Los proveedores de modelos en la nube que configures y canales como Discord o Telegram reciben el contenido que envías por ellos.",
          "El proyecto menciona un sandbox, tool guard, file guard, skill scanner y política de acceso; PromptQuorum no los probó.",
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
          "Las reservas: la app de escritorio es Beta, `--defaults` acepta automáticamente los datos de uso anónimos, el hardware necesario depende del modelo y PromptQuorum no lo probó."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — funciones, instalación, modelos locales, telemetría.",
          "[Versiones](https://github.com/agentscope-ai/QwenPaw/releases) — versión 2.3.1 y archivos de escritorio.",
          "[Sitio web](https://qwenpaw.agentscope.io/) — canales y opciones de instalación.",
          "[Licencia](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0."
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-fr.webp",
    "title": "Test de QwenPaw : agent d’IA personnel avec runtime local",
    "seoTitle": "Test de QwenPaw : agent d’IA local avec mémoire et skills",
    "intro": "QwenPaw est un assistant d’IA personnel open source de l’équipe AgentScope. Il garde une mémoire entre les conversations, se connecte à des applis de messagerie comme Discord, Telegram et DingTalk et peut exécuter des modèles en local via un runtime intégré, Ollama ou LM Studio. Ce test couvre l’installation, les modèles locaux, le traitement des données et les alternatives.",
    "metaDescription": "QwenPaw, assistant d’IA personnel Apache-2.0 avec mémoire, skills et canaux de chat. Modèles locaux via Ollama ou LM Studio, installation, vie privée.",
    "twitterDescription": "QwenPaw en test : agent d’IA personnel avec mémoire et runtime local. Sources vérifiées, pas de test pratique.",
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
    "leadAnswerBlock": "**QwenPaw est un assistant personnel sous Apache-2.0 qui tourne sur votre machine, se souvient d’une session à l’autre et fonctionne avec des modèles locaux ou cloud.** Le runtime local intégré, Ollama et LM Studio n’exigent pas de clé d’API ; les fournisseurs cloud, si. Ce test s’appuie sur le dépôt et le site, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "QwenPaw fonctionne-t-il entièrement en local ?",
        "answer": "C’est possible. Choisissez QwenPaw Local, Ollama ou LM Studio comme backend de modèles : ni clé d’API ni modèle cloud ne sont nécessaires ; selon le projet, les données restent sur votre machine en déploiement local.",
        "bullets": [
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
            "text": "QwenPaw est un assistant d’IA personnel open source que vous exécutez vous-même, avec mémoire à long terme, skills et canaux de messagerie."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez, choisissez un modèle et lui parlez dans une console web, un terminal ou vos applis de messagerie, tandis qu’il retient le travail passé."
          }
        ],
        "items": [
          "Mémoire à trois couches : contexte de travail actif, historique complet et base de connaissances personnelle en Markdown, propulsée par ReMe.",
          "Les modèles QwenPaw-Flash (2B, 4B, 9B, 35B-A3B, 27B) sont entraînés pour les tâches d’agent et tournent sur le runtime QwenPaw Local intégré.",
          "Skills, plugins et MCP l’étendent ; un sandbox, un tool guard et un file guard contrôlent les actions risquées.",
          "La version 2.3.1 est sortie le 15 décembre 2026.",
          "L’appli de bureau est marquée Bêta et la version macOS n’est pas notarisée."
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
        "note": "La voie pip exige Python 3.11 à 3.13. L’appli de bureau exige Windows 10 ou plus récent ou macOS 14 ou plus récent (Apple Silicon recommandé) ; macOS demande une confirmation à l’ouverture car elle n’est pas notarisée. La version 2.3.1 fournit aussi un `.deb` pour Linux. Nous n’avons pas trouvé de configuration matérielle minimale fixe ; le modèle exécuté en décide."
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
            "QwenPaw": "2.3.1"
          },
          {
            "Critère": "Dernière mise à jour",
            "QwenPaw": "22 décembre 2026"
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
            "QwenPaw": "QwenPaw Local (llama.cpp), Ollama, LM Studio"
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
          "Les modèles viennent du runtime intégré QwenPaw Local, d’Ollama, de LM Studio ou de plus de 14 fournisseurs cloud ; ces derniers exigent une clé d’API."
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
            "Mise en place": "Intégré ; cliquez sur Download dans l’interface web ; prend en charge QwenPaw-Flash avec des recommandations selon le matériel"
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
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Déployé en local, QwenPaw garde ses données sur votre machine ; les fournisseurs cloud et les canaux reçoivent ce que vous leur envoyez.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Le README indique qu’un déploiement local garde les données sur votre machine, sans hébergement tiers ni envoi de données.",
          "Pendant `qwenpaw init`, il envoie des données d’usage anonymes une fois par version : version de QwenPaw, mode d’installation, système et version, version de Python, architecture du processeur et disponibilité d’un GPU. L’invite interactive demande votre accord ; `--defaults` l’accepte automatiquement.",
          "Les fournisseurs de modèles cloud que vous configurez et des canaux comme Discord ou Telegram reçoivent le contenu que vous y envoyez.",
          "Le projet cite un sandbox, un tool guard, un file guard, un skill scanner et une politique d’accès ; PromptQuorum ne les a pas testés.",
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
          "Les réserves : l’appli de bureau est en Bêta, `--defaults` accepte automatiquement les données d’usage anonymes, le matériel nécessaire dépend du modèle et PromptQuorum ne l’a pas testé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — fonctions, installation, modèles locaux, télémétrie.",
          "[Versions](https://github.com/agentscope-ai/QwenPaw/releases) — version 2.3.1 et fichiers de bureau.",
          "[Site web](https://qwenpaw.agentscope.io/) — canaux et options d’installation.",
          "[Licence](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de LobsterAI](/fr/power-local-llm/lobsterai-review) — un agent de bureau pour fichiers et tâches.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un runtime utilisable avec QwenPaw.",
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
    "heroImage": "/images/qwenpaw-review-hero-ja.webp",
    "title": "QwenPawレビュー：ローカル実行もできる個人AIエージェント",
    "seoTitle": "QwenPawレビュー：記憶付きのローカルAIエージェント",
    "intro": "QwenPawは、AgentScopeチームによるオープンソースの個人向けAIアシスタントです。会話をまたいで記憶を保ち、Discord、Telegram、DingTalkなどのチャットアプリとつながり、内蔵ランタイム、Ollama、LM Studioでモデルをローカル実行できます。このレビューでは導入、ローカルモデル、データの扱い、代替候補を扱います。",
    "metaDescription": "QwenPawは記憶、スキル、チャット連携を備えたApache-2.0の個人向けAIアシスタントです。OllamaやLM Studioのローカルモデル、導入方法、プライバシーを解説します。",
    "twitterDescription": "QwenPawレビュー：記憶とローカルランタイムを備えた個人向けAIエージェント。資料を確認した内容で、実機テストはしていません。",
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
    "leadAnswerBlock": "**QwenPawは自分のPCで動くApache-2.0の個人アシスタントで、セッションをまたいで記憶し、ローカルモデルにもクラウドモデルにも対応します。** 内蔵のローカルランタイム、Ollama、LM StudioにAPIキーは不要ですが、クラウドのプロバイダーには必要です。このレビューはリポジトリとWebサイトに基づき、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "QwenPawは完全にローカルで動きますか？",
        "answer": "動かせます。モデルのバックエンドにQwenPaw Local、Ollama、LM Studioのいずれかを選べばAPIキーもクラウドモデルも不要で、プロジェクトによればローカル展開ならデータは自分のPCに残ります。",
        "bullets": [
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
            "text": "QwenPawは、長期記憶、スキル、チャット連携を備えた、自分で運用するオープンソースの個人向けAIアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "インストールしてモデルを選び、Webコンソール、ターミナル、チャットアプリから話しかけると、以前の作業を覚えたまま応じます。"
          }
        ],
        "items": [
          "3層の記憶：作業中の文脈、完全な履歴、ReMeによるMarkdown形式の個人ナレッジベースです。",
          "QwenPaw-Flashモデル（2B、4B、9B、35B-A3B、27B）はエージェント向けに訓練され、内蔵のQwenPaw Localランタイムで動きます。",
          "スキル、プラグイン、MCPで拡張でき、サンドボックス、ツールガード、ファイルガードが危険な操作を確認します。",
          "バージョン2.3.1は2026年12月15日に公開されました。",
          "デスクトップアプリはベータ版と表示され、macOS版は公証されていません。"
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
        "note": "pipで導入するにはPython 3.11〜3.13が必要です。デスクトップアプリはWindows 10以降またはmacOS 14以降（Apple Silicon推奨）が必要で、macOS版は公証されていないため開く際に確認を求められます。2.3.1のリリースにはLinux用の `.deb` もあります。固定の最低ハードウェア要件は見当たらず、動かすモデルで決まります。"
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
            "QwenPaw": "2.3.1"
          },
          {
            "項目": "最終更新",
            "QwenPaw": "2026年12月22日"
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
            "QwenPaw": "QwenPaw Local（llama.cpp）、Ollama、LM Studio"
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
          "モデルは、内蔵のQwenPaw Localランタイム、Ollama、LM Studio、または14以上のクラウドプロバイダーから選びます。クラウドにはAPIキーが必要です。"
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
            "設定方法": "内蔵。WebのUIでDownloadをクリック。QwenPaw-Flashに対応し、ハードウェアに応じた推奨を表示"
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
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ローカルで展開すればQwenPawのデータは自分のPCに残りますが、クラウドのプロバイダーやチャネルには送った内容が渡ります。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "READMEは、ローカル展開ならデータは自分のマシンに残り、第三者のホスティングもデータのアップロードもないと説明しています。",
          "`qwenpaw init` の際に、バージョンごとに一度、匿名の利用データを送信します。内容はQwenPawのバージョン、導入方法、OSとバージョン、Pythonのバージョン、CPUアーキテクチャ、GPUの有無です。対話式では同意を尋ねられ、`--defaults` は自動で承諾します。",
          "設定したクラウドのモデルプロバイダーや、DiscordやTelegramなどのチャネルには、それらを通じて送った内容が渡ります。",
          "プロジェクトはサンドボックス、ツールガード、ファイルガード、スキルスキャナー、アクセスポリシーを挙げていますが、PromptQuorumは検証していません。",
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
          "留意点：デスクトップアプリがベータ版であること、`--defaults` が匿名の利用データを自動で承諾すること、必要なハードウェアがモデル次第であること、そしてPromptQuorumが実機テストをしていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — 機能、導入方法、ローカルモデル、テレメトリー（日本語版 [README_ja](https://github.com/agentscope-ai/QwenPaw/blob/main/README_ja.md) もあります）。",
          "[リリース](https://github.com/agentscope-ai/QwenPaw/releases) — バージョン2.3.1とデスクトップ版ファイル。",
          "[Webサイト](https://qwenpaw.agentscope.io/) — チャネルと導入方法。",
          "[ライセンス](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0。"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-zh.webp",
    "title": "QwenPaw 评测：带本地运行时的个人 AI 智能体",
    "seoTitle": "QwenPaw 评测：带记忆和技能的开源本地 AI 智能体",
    "intro": "QwenPaw 是 AgentScope 团队推出的开源个人 AI 助手。它能跨对话保留记忆，连接 Discord、Telegram、钉钉等聊天应用，并可通过内置运行时、Ollama 或 LM Studio 在本地运行模型。本文介绍安装方式、本地模型、数据处理和同类工具。",
    "metaDescription": "QwenPaw 是采用 Apache-2.0 许可的个人 AI 助手，具备记忆、技能和聊天应用渠道。可通过 Ollama 或 LM Studio 使用本地模型，介绍安装与隐私。",
    "twitterDescription": "QwenPaw 评测：带记忆和本地运行时的个人 AI 智能体。已核对来源，未做实测。",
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
    "leadAnswerBlock": "**QwenPaw 是采用 Apache-2.0 许可的个人助手，在你自己的电脑上运行，能跨会话记忆，支持本地或云端模型。** 内置本地运行时、Ollama 和 LM Studio 不需要 API 密钥，云端提供商则需要。本文基于代码仓库和官网，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "QwenPaw 能完全在本地运行吗？",
        "answer": "可以。把模型后端选为 QwenPaw Local、Ollama 或 LM Studio，就不需要 API 密钥或云端模型；据项目称，本地部署时数据留在你的电脑上。",
        "bullets": [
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
            "text": "QwenPaw 是可自己运行的开源个人 AI 助手，具备长期记忆、技能和聊天应用渠道。"
          },
          {
            "type": "plain-terms",
            "text": "安装后选一个模型，就可以在网页控制台、终端或聊天应用里与它对话，它会记住之前的工作。"
          }
        ],
        "items": [
          "三层记忆：实时工作上下文、完整历史，以及由 ReMe 驱动的 Markdown 个人知识库。",
          "QwenPaw-Flash 模型（2B、4B、9B、35B-A3B、27B）专为智能体任务训练，可在内置的 QwenPaw Local 运行时上运行。",
          "可用技能、插件和 MCP 扩展；沙箱、工具守卫和文件守卫会检查有风险的操作。",
          "2.3.1 版发布于 2026年12月15日。",
          "桌面应用标注为 Beta，macOS 版本未经公证。"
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
        "note": "pip 方式需要 Python 3.11 至 3.13。桌面应用需要 Windows 10 或更高版本，或 macOS 14 或更高版本（推荐 Apple Silicon）；macOS 版本未经公证，打开时系统会要求确认。2.3.1 版还提供 Linux 的 `.deb` 包。未找到固定的最低硬件要求，取决于所运行的模型。"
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
            "QwenPaw": "2.3.1"
          },
          {
            "项目": "最后更新",
            "QwenPaw": "2026年12月22日"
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
            "QwenPaw": "QwenPaw Local（llama.cpp）、Ollama、LM Studio"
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
          "模型来自内置的 QwenPaw Local 运行时、Ollama、LM Studio，或 14 家以上的云端提供商；云端提供商需要 API 密钥。"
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
            "配置方法": "内置；在网页界面点击 Download；支持 QwenPaw-Flash，并按硬件给出推荐"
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
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**本地部署时，QwenPaw 的数据留在你的电脑上；云端提供商和聊天渠道会收到你通过它们发送的内容。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "README 称，本地部署时数据留在你的机器上，没有第三方托管，也不上传数据。",
          "运行 `qwenpaw init` 时，每个版本会发送一次匿名使用数据：QwenPaw 版本、安装方式、操作系统及版本、Python 版本、CPU 架构和是否有 GPU。交互式提示会询问是否同意；`--defaults` 会自动同意。",
          "你配置的云端模型提供商，以及 Discord、Telegram 等渠道，会收到你通过它们发送的内容。",
          "项目列出了沙箱、工具守卫、文件守卫、技能扫描器和访问策略；PromptQuorum 没有测试它们。",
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
          "保留意见：桌面应用为 Beta，`--defaults` 会自动同意匿名使用数据，硬件需求取决于模型，且 PromptQuorum 未做实际测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — 功能、安装方式、本地模型、遥测。",
          "[发布页](https://github.com/agentscope-ai/QwenPaw/releases) — 2.3.1 版与桌面版文件。",
          "[官网](https://qwenpaw.agentscope.io/) — 渠道与安装方式。",
          "[许可证](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0。"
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-pt.webp",
    "title": "QwenPaw: avaliação do agente de IA pessoal com runtime local",
    "seoTitle": "QwenPaw: avaliação de agente de IA local com memória",
    "intro": "O QwenPaw é um assistente de IA pessoal de código aberto da equipe AgentScope. Ele guarda memória entre conversas, conecta-se a apps de chat como Discord, Telegram e DingTalk e pode executar modelos localmente com um runtime integrado, o Ollama ou o LM Studio. Esta avaliação cobre instalação, modelos locais, tratamento de dados e alternativas.",
    "metaDescription": "O QwenPaw é um assistente de IA pessoal Apache-2.0 com memória, skills e canais de chat. Modelos locais com Ollama ou LM Studio, instalação e privacidade.",
    "twitterDescription": "Avaliação do QwenPaw: agente de IA pessoal com memória e runtime local. Fontes verificadas, sem testes próprios.",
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
    "leadAnswerBlock": "**O QwenPaw é um assistente pessoal Apache-2.0 que roda no seu próprio computador, lembra entre sessões e funciona com modelos locais ou na nuvem.** O runtime local integrado, o Ollama e o LM Studio dispensam chave de API; provedores na nuvem exigem. Esta avaliação se baseia no repositório e no site, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O QwenPaw roda totalmente em local?",
        "answer": "Pode. Escolha QwenPaw Local, Ollama ou LM Studio como backend de modelos e não são necessários chave de API nem modelo na nuvem; segundo o projeto, os dados ficam no seu computador na implantação local.",
        "bullets": [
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
            "text": "O QwenPaw é um assistente de IA pessoal de código aberto que você mesmo executa, com memória de longo prazo, skills e canais de chat."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala, escolhe um modelo e conversa com ele em um console web, no terminal ou nos seus apps de chat, enquanto ele lembra do trabalho anterior."
          }
        ],
        "items": [
          "Memória em três camadas: contexto de trabalho ao vivo, histórico completo e uma base de conhecimento pessoal em Markdown, com o ReMe.",
          "Os modelos QwenPaw-Flash (2B, 4B, 9B, 35B-A3B, 27B) são treinados para tarefas de agente e rodam no runtime QwenPaw Local integrado.",
          "Skills, plugins e MCP o ampliam; sandbox, tool guard e file guard verificam ações arriscadas.",
          "A versão 2.3.1 foi lançada em 15 de dezembro de 2026.",
          "O app de desktop está marcado como Beta e a versão para macOS não é notarizada."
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
        "note": "O caminho pip exige Python 3.11 a 3.13. O app de desktop exige Windows 10 ou mais novo ou macOS 14 ou mais novo (Apple Silicon recomendado); o macOS pede confirmação para abrir porque o app não é notarizado. A versão 2.3.1 também traz um `.deb` para Linux. Não encontramos um requisito mínimo fixo de hardware; o modelo executado decide."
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
            "QwenPaw": "2.3.1"
          },
          {
            "Atributo": "Última atualização",
            "QwenPaw": "22 de dezembro de 2026"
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
            "QwenPaw": "QwenPaw Local (llama.cpp), Ollama, LM Studio"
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
          "Os modelos vêm do runtime integrado QwenPaw Local, do Ollama, do LM Studio ou de mais de 14 provedores na nuvem; estes exigem uma chave de API."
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
            "Como configurar": "Integrado; clique em Download na interface web; suporta QwenPaw-Flash com recomendações conforme o hardware"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Implantado em local, o QwenPaw mantém seus dados no seu computador; provedores na nuvem e canais recebem o que você envia por eles.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "O README diz que uma implantação local mantém os dados no seu computador, sem hospedagem de terceiros nem envio de dados.",
          "Durante o `qwenpaw init`, ele envia dados de uso anônimos uma vez por versão: versão do QwenPaw, método de instalação, sistema operacional e versão, versão do Python, arquitetura da CPU e disponibilidade de GPU. O aviso interativo pede seu consentimento; `--defaults` o aceita automaticamente.",
          "Os provedores de modelos na nuvem que você configurar e canais como Discord ou Telegram recebem o conteúdo que você envia por eles.",
          "O projeto cita sandbox, tool guard, file guard, skill scanner e política de acesso; a PromptQuorum não os testou.",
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
          "As ressalvas: o app de desktop é Beta, `--defaults` aceita automaticamente os dados de uso anônimos, o hardware necessário depende do modelo e a PromptQuorum não o testou."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — recursos, instalação, modelos locais, telemetria.",
          "[Versões](https://github.com/agentscope-ai/QwenPaw/releases) — versão 2.3.1 e arquivos de desktop.",
          "[Site](https://qwenpaw.agentscope.io/) — canais e opções de instalação.",
          "[Licença](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0."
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-ar.webp",
    "title": "مراجعة QwenPaw: وكيل ذكاء اصطناعي شخصي مع تشغيل محلي",
    "seoTitle": "مراجعة QwenPaw: وكيل ذكاء اصطناعي محلي بذاكرة ومهارات",
    "intro": "QwenPaw مساعد ذكاء اصطناعي شخصي مفتوح المصدر من فريق AgentScope. يحتفظ بالذاكرة بين المحادثات، ويتصل بتطبيقات الدردشة مثل Discord وTelegram وDingTalk، ويمكنه تشغيل النماذج محلياً عبر بيئة تشغيل مدمجة أو Ollama أو LM Studio. تغطي هذه المراجعة التثبيت والنماذج المحلية ومعالجة البيانات والبدائل.",
    "metaDescription": "QwenPaw مساعد ذكاء اصطناعي شخصي برخصة Apache-2.0 بذاكرة ومهارات وقنوات دردشة. نماذج محلية عبر Ollama أو LM Studio مع التثبيت والخصوصية وخيارات التشغيل.",
    "twitterDescription": "مراجعة QwenPaw: وكيل ذكاء اصطناعي شخصي بذاكرة وتشغيل محلي. المصادر مفحوصة دون اختبار عملي.",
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
    "leadAnswerBlock": "**QwenPaw مساعد شخصي برخصة Apache-2.0 يعمل على جهازك ويتذكر بين الجلسات ويعمل مع نماذج محلية أو سحابية.** بيئة التشغيل المحلية المدمجة وOllama وLM Studio لا تحتاج مفتاح API، أما مزودو السحابة فيحتاجون. تعتمد هذه المراجعة على المستودع والموقع، لا على اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل QwenPaw محلياً بالكامل؟",
        "answer": "يمكن ذلك. اختر QwenPaw Local أو Ollama أو LM Studio كخلفية للنماذج فلا تحتاج مفتاح API ولا نموذجاً سحابياً؛ ويقول المشروع إن البيانات تبقى على جهازك عند النشر محلياً.",
        "bullets": [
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
            "text": "QwenPaw مساعد ذكاء اصطناعي شخصي مفتوح المصدر تشغّله بنفسك، بذاكرة طويلة المدى ومهارات وقنوات دردشة."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته وتختار نموذجاً وتتحدث معه في وحدة تحكم ويب أو في الطرفية أو في تطبيقات الدردشة، وهو يتذكر العمل السابق."
          }
        ],
        "items": [
          "ذاكرة من ثلاث طبقات: سياق العمل الحالي والسجل الكامل وقاعدة معرفة شخصية بصيغة Markdown تعمل بـ ReMe.",
          "نماذج QwenPaw-Flash (2B و4B و9B و35B-A3B و27B) مدرَّبة على مهام الوكلاء وتعمل على بيئة QwenPaw Local المدمجة.",
          "تتوسع عبر المهارات والإضافات وMCP؛ وتفحص صندوق الحماية وحارس الأدوات وحارس الملفات الإجراءات الخطرة.",
          "صدر الإصدار 2.3.1 في 15 ديسمبر 2026.",
          "تطبيق سطح المكتب موسوم بأنه تجريبي، ونسخة macOS غير موثّقة (notarized)."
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
        "note": "يتطلب مسار pip إصدار Python من 3.11 إلى 3.13. ويتطلب تطبيق سطح المكتب Windows 10 أو أحدث أو macOS 14 أو أحدث (يُنصح بـ Apple Silicon)؛ ويطلب macOS تأكيد الفتح لأن النسخة غير موثّقة. ويضم الإصدار 2.3.1 أيضاً حزمة `.deb` للينكس. لم نجد حداً أدنى ثابتاً للعتاد؛ فالنموذج الذي تشغّله هو الذي يحدد ذلك."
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
            "QwenPaw": "2.3.1"
          },
          {
            "البند": "آخر تحديث",
            "QwenPaw": "22 ديسمبر 2026"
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
            "QwenPaw": "QwenPaw Local (llama.cpp) وOllama وLM Studio"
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
          "تأتي النماذج من بيئة QwenPaw Local المدمجة أو Ollama أو LM Studio أو أكثر من 14 مزوداً سحابياً؛ والمزودون السحابيون يحتاجون مفتاح API."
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
            "طريقة الإعداد": "مدمجة؛ اضغط Download في واجهة الويب؛ تدعم QwenPaw-Flash مع توصيات بحسب العتاد"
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
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**عند النشر محلياً يُبقي QwenPaw بياناته على جهازك؛ أما مزودو السحابة والقنوات فيتلقون ما ترسله عبرهم.** لم تفحص PromptQuorum حركة البيانات."
        ],
        "items": [
          "يقول README إن النشر المحلي يُبقي البيانات على جهازك، دون استضافة من طرف ثالث ودون رفع بيانات.",
          "أثناء `qwenpaw init` يرسل بيانات استخدام مجهولة مرة لكل إصدار: إصدار QwenPaw وطريقة التثبيت ونظام التشغيل وإصداره وإصدار Python ومعمارية المعالج وتوفر GPU. ويطلب السؤال التفاعلي موافقتك؛ و`--defaults` يوافق تلقائياً.",
          "مزودو النماذج السحابية الذين تضبطهم وقنوات مثل Discord وTelegram يتلقون المحتوى الذي ترسله عبرهم.",
          "يذكر المشروع صندوق حماية وحارس أدوات وحارس ملفات وماسح مهارات وسياسة وصول؛ ولم تختبرها PromptQuorum.",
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
          "التحفظات: تطبيق سطح المكتب تجريبي، و`--defaults` يوافق تلقائياً على بيانات الاستخدام المجهولة، ومتطلبات العتاد تتبع النموذج، ولم تختبره PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — الميزات وخيارات التثبيت والنماذج المحلية والقياس عن بُعد.",
          "[الإصدارات](https://github.com/agentscope-ai/QwenPaw/releases) — الإصدار 2.3.1 وملفات سطح المكتب.",
          "[الموقع](https://qwenpaw.agentscope.io/) — القنوات وخيارات التثبيت.",
          "[الرخصة](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0."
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/qwenpaw-review-hero-ko.webp",
    "title": "QwenPaw 리뷰: 로컬 런타임을 갖춘 개인 AI 에이전트",
    "seoTitle": "QwenPaw 리뷰: 기억과 스킬을 갖춘 로컬 AI 에이전트",
    "intro": "QwenPaw는 AgentScope 팀이 만든 오픈소스 개인 AI 어시스턴트입니다. 대화를 넘나들며 기억을 유지하고, Discord, Telegram, DingTalk 같은 채팅 앱과 연결되며, 내장 런타임, Ollama, LM Studio로 모델을 로컬에서 실행할 수 있습니다. 이 리뷰는 설치, 로컬 모델, 데이터 처리, 대안을 다룹니다.",
    "metaDescription": "QwenPaw는 기억, 스킬, 채팅 앱 채널을 갖춘 Apache-2.0 개인 AI 어시스턴트입니다. Ollama와 LM Studio 로컬 모델, 설치 방법, 개인정보를 정리했습니다.",
    "twitterDescription": "QwenPaw 리뷰: 기억과 로컬 런타임을 갖춘 개인 AI 에이전트. 자료를 확인했으며 직접 테스트하지는 않았습니다.",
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
    "leadAnswerBlock": "**QwenPaw는 내 컴퓨터에서 실행되는 Apache-2.0 개인 어시스턴트로, 세션을 넘나들며 기억하고 로컬 모델과 클라우드 모델을 모두 쓸 수 있습니다.** 내장 로컬 런타임, Ollama, LM Studio에는 API 키가 필요 없지만 클라우드 제공업체에는 필요합니다. 이 리뷰는 저장소와 웹사이트를 바탕으로 했으며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "QwenPaw는 완전히 로컬로 실행됩니까?",
        "answer": "가능합니다. 모델 백엔드로 QwenPaw Local, Ollama, LM Studio 중 하나를 고르면 API 키도 클라우드 모델도 필요 없으며, 프로젝트에 따르면 로컬로 배포할 때 데이터는 내 컴퓨터에 남습니다.",
        "bullets": [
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
            "text": "QwenPaw는 장기 기억, 스킬, 채팅 앱 채널을 갖춘, 직접 운영하는 오픈소스 개인 AI 어시스턴트입니다."
          },
          {
            "type": "plain-terms",
            "text": "설치하고 모델을 고른 뒤 웹 콘솔, 터미널, 채팅 앱에서 말을 걸면 이전 작업을 기억한 채 응답합니다."
          }
        ],
        "items": [
          "3계층 기억: 작업 중 맥락, 전체 기록, ReMe 기반의 Markdown 개인 지식 베이스입니다.",
          "QwenPaw-Flash 모델(2B, 4B, 9B, 35B-A3B, 27B)은 에이전트 작업용으로 학습되었고 내장 QwenPaw Local 런타임에서 실행됩니다.",
          "스킬, 플러그인, MCP로 확장하며, 샌드박스·도구 가드·파일 가드가 위험한 동작을 점검합니다.",
          "버전 2.3.1은 2026년 12월 15일에 공개되었습니다.",
          "데스크톱 앱은 베타로 표시되어 있고 macOS 빌드는 공증되지 않았습니다."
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
        "note": "pip 방식에는 Python 3.11~3.13이 필요합니다. 데스크톱 앱은 Windows 10 이상 또는 macOS 14 이상(Apple Silicon 권장)이 필요하며, macOS 빌드는 공증되지 않아 열 때 확인을 요구합니다. 2.3.1 릴리스에는 Linux용 `.deb`도 있습니다. 고정된 최소 하드웨어 사양은 찾지 못했으며 실행하는 모델에 따라 달라집니다."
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
            "QwenPaw": "2.3.1"
          },
          {
            "항목": "최근 업데이트",
            "QwenPaw": "2026년 12월 22일"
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
            "QwenPaw": "QwenPaw Local(llama.cpp), Ollama, LM Studio"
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
          "모델은 내장 QwenPaw Local 런타임, Ollama, LM Studio 또는 14곳 이상의 클라우드 제공업체에서 가져옵니다. 클라우드에는 API 키가 필요합니다."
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
            "설정 방법": "내장. 웹 UI에서 Download 클릭. QwenPaw-Flash를 지원하며 하드웨어에 맞춘 추천 제공"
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
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**로컬로 배포하면 QwenPaw의 데이터는 내 컴퓨터에 남지만, 클라우드 제공업체와 채널은 그곳으로 보낸 내용을 받습니다.** PromptQuorum은 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "README는 로컬 배포 시 데이터가 내 기기에 남고 제3자 호스팅도 데이터 업로드도 없다고 설명합니다.",
          "`qwenpaw init` 중 버전마다 한 번 익명 사용 데이터를 전송합니다. QwenPaw 버전, 설치 방법, OS와 버전, Python 버전, CPU 아키텍처, GPU 유무입니다. 대화형 프롬프트에서는 동의 여부를 묻고, `--defaults`는 자동으로 동의합니다.",
          "설정한 클라우드 모델 제공업체와 Discord, Telegram 같은 채널은 그곳으로 보낸 내용을 받습니다.",
          "프로젝트는 샌드박스, 도구 가드, 파일 가드, 스킬 스캐너, 접근 정책을 내세우지만 PromptQuorum은 이를 테스트하지 않았습니다.",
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
          "유의할 점: 데스크톱 앱이 베타이고, `--defaults`가 익명 사용 데이터에 자동으로 동의하며, 필요한 하드웨어는 모델에 달렸고, PromptQuorum이 직접 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/agentscope-ai/QwenPaw#readme) — 기능, 설치 방법, 로컬 모델, 텔레메트리.",
          "[릴리스](https://github.com/agentscope-ai/QwenPaw/releases) — 버전 2.3.1과 데스크톱 파일.",
          "[웹사이트](https://qwenpaw.agentscope.io/) — 채널과 설치 방법.",
          "[라이선스](https://github.com/agentscope-ai/QwenPaw/blob/main/LICENSE) — Apache-2.0."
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
  },
}
