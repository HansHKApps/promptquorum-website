// Octop Review: open-source self-hosted multi-user, multi-agent AI assistant (TencentCloud/Octop); local models through Ollama or cloud providers
// Slug: octop-review
// Facts read 2026-12-23 from the TencentCloud/Octop README, docs/user-guide.md (section 4.6 Ollama), desktop/README.md, the GitHub API (MIT, release v1.0.3b14 published 2026-12-21, last push 2026-12-23), Version re-read 2027-01-01: v1.0.4b1 (2026-12-31).
// the Octop terms and privacy policy at octop.cloud/legal (read in Chinese; terms section 15.4 applies mainland China law) and the cls_observability / self_update source files (shallow clone, nothing executed).
// Not hands-on tested, no network capture. Stale-project warning is OFF (last push 2026-12-23). HQ flag CN from the governing-law clause of the terms.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/octop-review-hero-en.webp",
    "title": "Octop Review: Self-Hosted Multi-Agent AI Assistant",
    "seoTitle": "Octop Review: Self-Hosted AI Assistant with Ollama",
    "intro": "Octop is an open-source AI assistant that you host yourself, as a desktop app, with Docker or from the command line. It gives each user a team of agents, called experts, with memory, a knowledge base and chat-app channels. This review covers installation, model sources, data handling and alternatives.",
    "metaDescription": "Octop is an MIT-licensed self-hosted AI assistant with multi-user experts, memory and chat channels. Desktop installers, Docker and Ollama support.",
    "twitterDescription": "Octop review: a self-hosted AI assistant that gives each user a team of agents, with chat-app channels and local models through Ollama.",
    "audience": "Households and small teams who want a self-hosted assistant with several agents per user, chat-app channels and an Ollama route to local models.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "octop review",
    "targetKeywords": [
      "octop review",
      "octop ai assistant",
      "octop self-hosted",
      "self-hosted multi-agent ai assistant",
      "octop ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Octop is an MIT-licensed, self-hosted AI assistant that gives each user a team of agents, and it can use local models through Ollama or cloud model providers you configure.** It is published in the TencentCloud GitHub organization. The software is free; any cloud provider bills separately.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Octop run local models?",
        "answer": "Yes, through Ollama. The user guide lists an Ollama preset that needs no API key and calls it suited to privacy-sensitive or offline use. The README mentions an optional local embedding model, not a chat model.",
        "bullets": [
          "Free MIT software: desktop installers for macOS, Windows and Linux, a one-line installer, pip and Docker.",
          "Multi-user web dashboard with agents called experts, memory, a knowledge base, scheduled jobs and chat-app channels.",
          "Ollama is supported for local models; the docs also list OpenAI-compatible, Anthropic, Bedrock and other cloud providers."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Octop",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Octop",
        "anchor": "setup"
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
        "label": "Models and Local Setup",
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
            "text": "Octop is an open-source, self-hosted AI assistant where each user gets a team of agents with memory, tools and chat-app channels."
          },
          {
            "type": "plain-terms",
            "text": "You install Octop on your computer or server, open its web dashboard, connect a model provider such as Ollama and talk to your agents there or in a chat app."
          }
        ],
        "items": [
          "Install options: desktop installers (macOS dmg, Windows exe, Linux deb and rpm), a one-line install script, pip, Docker Compose and NAS packages.",
          "Model sources: Ollama for local models, plus OpenAI-compatible, Anthropic, AWS Bedrock, DashScope and other providers, according to the user guide.",
          "Features: several agents per user, memory, a knowledge base, browser and terminal tools, MCP connectors, scheduled jobs and chat channels such as Feishu, DingTalk, WeChat, Telegram, Discord and Slack.",
          "Data handling: per the privacy policy, a self-hosted instance keeps its data in your own environment; the policy also says the built-in web search sends query keywords to a public search API unless you replace it.",
          "Version 1.0.4b1 was released on 31 December 2026, the same day as the last code change read for this page."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Octop. This review rests on the repository, release files, documentation and legal pages."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Octop",
        "content": [
          "**Use the one-line installer or a desktop installer from the GitHub release page, or run the Docker Compose file from the repository to host it on a server.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[octop.cloud](https://octop.cloud/)"
          },
          {
            "Item": "Download page",
            "Link": "[GitHub Releases](https://github.com/TencentCloud/Octop/releases/latest)"
          },
          {
            "Item": "Source code",
            "Link": "[Octop on GitHub](https://github.com/TencentCloud/Octop)"
          },
          {
            "Item": "Documentation",
            "Link": "[Octop documentation](https://docs.octop.cloud/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy (in Chinese)](https://octop.cloud/legal/privacy)"
          }
        ],
        "note": "The 1.0.4b1 release lists desktop installers for macOS (`.dmg`, Apple silicon and Intel), Windows (`.exe`, 64-bit and ARM64) and Linux (`.deb` and `.rpm`), plus portable zips and NAS packages. The desktop README says the installers are unsigned and not notarized, so expect extra security prompts. The README asks for a modern multi-core CPU with a few GB of RAM; no fixed minimum is stated."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Octop",
        "content": [
          "**The order follows the README and the user guide.**"
        ],
        "numberedItems": [
          "Install with `curl -fsSL https://download.octop.cloud/octop/scripts/install.sh | bash` on macOS or Linux, or `irm https://download.octop.cloud/octop/scripts/install.ps1 | iex` in Windows PowerShell; a desktop installer or Docker Compose also works.",
          "Open a new terminal and run `octop init`. The wizard creates the database and first admin account; the password needs at least 8 characters with letters and digits.",
          "Run `octop run` and open [http://127.0.0.1:8088](http://127.0.0.1:8088).",
          "In the model settings, choose the Ollama preset; it needs no API key.",
          "For an always-on instance, run `octop service start`."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Octop"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Octop": "1.0.4b1"
          },
          {
            "Attribute": "Last updated",
            "Octop": "31 December 2026"
          },
          {
            "Attribute": "Licence",
            "Octop": "MIT"
          },
          {
            "Attribute": "Platform",
            "Octop": "Windows, macOS, Linux; Docker, pip, NAS"
          },
          {
            "Attribute": "Local models",
            "Octop": "Ollama (local) or cloud providers"
          },
          {
            "Attribute": "Price",
            "Octop": "Free"
          },
          {
            "Attribute": "Company",
            "Octop": "TencentCloud GitHub organization (terms apply mainland China law)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Octop Does",
        "content": [
          "**Octop is a self-hosted assistant platform where each user can run several specialised agents, called experts, from one web dashboard.** Per the README, one process serves the dashboard, a command-line tool, chat channels and scheduled jobs, with data under the `~/.octop/` folder, in SQLite by default.",
          "Experts keep their own memory and can use a knowledge base over your documents, headless browser sessions, a terminal, MCP connectors and plugins. The README also lists remote desktop control, delegation to coding agents over ACP and an expert library. Channels include Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack and WhatsApp."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Models and Local Setup",
        "content": [
          "**After installing, run the setup wizard (`octop init`), open the dashboard at http://127.0.0.1:8088, and add a provider in the settings; for local models choose the Ollama preset.**"
        ],
        "columns": [
          "Model source",
          "What the sources say"
        ],
        "rows": [
          {
            "Model source": "Ollama (local)",
            "What the sources say": "Preset with a local base URL and no API key; a model download folder can be set; the guide calls it suited to privacy-sensitive or offline use"
          },
          {
            "Model source": "Cloud providers",
            "What the sources say": "OpenAI-compatible, Anthropic, AWS Bedrock, DashScope, DeepSeek, Zhipu and Kimi presets, or a custom endpoint"
          },
          {
            "Model source": "Local embeddings",
            "What the sources say": "Optional local embedding model download (`octop[local-embedding]`); the README says it is not a chat model"
          },
          {
            "Model source": "Hardware",
            "What the sources say": "A modern multi-core CPU with a few GB of RAM plus model and embedding caches; no GPU requirement is stated"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Chat with your own experts.** Use the web dashboard or a connected chat app.",
          "**Ask your documents.** Add files or a public web page to the knowledge base and search them.",
          "**Schedule jobs.** Agents can run recurring tasks from the dashboard.",
          "**Use it from an editor.** `octop acp --agent main` starts an ACP server for tools such as Zed or OpenCode."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Running `octop` in the old terminal.** The README says to open a new terminal or reload the shell after installing.",
          "**Expecting every extra in the desktop app.** Desktop installers bundle only the browser extra; desktop control, OCR and local embedding are in the Docker `-full` image.",
          "**Treating the local embedding download as a chat model.** It is not one; use Ollama or a cloud provider for chat.",
          "**Leaving the default web search on for sensitive topics.** Per the privacy policy, query keywords go to a public search endpoint unless you replace or disable it."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to its privacy policy, a self-hosted Octop instance keeps conversations and files in your own environment; the policy also lists the cases where data does leave it.**"
        ],
        "items": [
          "The privacy policy (read in Chinese) says data created in a self-hosted instance stays under the control of whoever runs it, and that the software does not by default send data back to the project.",
          "It also says that with web search enabled and no private search API configured, the query keywords go to a public search endpoint; an admin can turn this off or replace it.",
          "Prompts and needed context go to any external model provider, MCP connector or plugin you configure, and their own terms apply. A model served locally through Ollama does not need an outside provider.",
          "For the companion desktop client OctopPet the policy says no device identifier, usage statistics or crash reports are collected. It also says the project website may use a Tencent performance-monitoring component.",
          "The desktop README says the installers are unsigned and not notarized. Reading parts of the code shows that trace export to Tencent Cloud CLS needs an opt-in environment flag."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Octop vs. Alternatives",
        "content": [
          "These are also self-hosted personal assistants and agent apps."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Octop",
            "Pick it when": "You want several agents per user, a web dashboard and many chat channels in one self-hosted app",
            "Price": "Free"
          },
          {
            "Tool": "[QwenPaw](/power-local-llm/qwenpaw-review)",
            "Pick it when": "You want a personal assistant with a built-in local runtime and long-term memory",
            "Price": "Free"
          },
          {
            "Tool": "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a self-improving personal agent with persistent memory",
            "Price": "Free"
          },
          {
            "Tool": "[OpenClaw](/power-local-llm/openclaw-review)",
            "Pick it when": "You want an open-source personal agent that connects to chat apps",
            "Price": "Free"
          },
          {
            "Tool": "[LobsterAI](/power-local-llm/lobsterai-review)",
            "Pick it when": "You want a desktop agent for files and Office documents",
            "Price": "Free app; built-in models use credits"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Octop free?",
            "a": "The code is MIT-licensed and free. Cloud model providers bill separately if you use them; Ollama models run on your own hardware."
          },
          {
            "q": "Which chat apps does it support?",
            "a": "The README lists Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack and WhatsApp, and says there are more."
          },
          {
            "q": "Is there a desktop app?",
            "a": "Yes. The release lists installers for macOS, Windows and Linux, but the desktop README says they are unsigned and not notarized."
          },
          {
            "q": "Does it support MCP?",
            "a": "Yes. The README describes connectors that use OAuth and an MCP gateway."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Octop suits households and small teams who want a self-hosted assistant with several agents per user, a web dashboard, chat-app channels and an Ollama route to local models.",
          "The reservations: the desktop README says the installers are unsigned, the privacy policy says the default web search sends query keywords to a public service, and the legal pages are in Chinese and apply mainland China law."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/TencentCloud/Octop#readme) — features, install options and ports.",
          "[User guide](https://github.com/TencentCloud/Octop/blob/main/docs/user-guide.md) — model providers and the Ollama preset.",
          "[Desktop README](https://github.com/TencentCloud/Octop/blob/main/desktop/README.md) — installers and signing status.",
          "[Privacy policy](https://octop.cloud/legal/privacy) — data boundaries (in Chinese).",
          "[Terms of service](https://octop.cloud/legal/terms) — governing law (in Chinese).",
          "[Releases](https://github.com/TencentCloud/Octop/releases) — version 1.0.4b1 and installer files."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[QwenPaw Review](/power-local-llm/qwenpaw-review) — a personal assistant with a built-in local runtime.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime Octop can use for local models.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "a team of agents for each user",
      "fact": "The README says each user can run several specialised agents, called experts, from one self-hosted web dashboard.",
      "sourceUrl": "https://github.com/TencentCloud/Octop",
      "readDate": "2027-01-01"
    },
    "originalSource": "https://octop.cloud/"
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/octop-review-hero-de.webp",
    "title": "Octop Rezension: KI-Assistent mit Agententeam",
    "seoTitle": "Octop Rezension: Selbst gehosteter KI-Assistent",
    "intro": "Octop ist ein quelloffener KI-Assistent, den Sie selbst betreiben, als Desktop-App, mit Docker oder über die Kommandozeile. Jeder Nutzer erhält ein Team aus Agenten, sogenannten Experten, mit Gedächtnis, Wissensdatenbank und Chat-App-Kanälen. Diese Rezension behandelt Installation, Modellquellen, Datenverarbeitung und Alternativen.",
    "metaDescription": "Octop ist ein selbst gehosteter KI-Assistent unter MIT-Lizenz mit Mehrnutzer-Experten, Gedächtnis und Chat-Kanälen. Desktop-Installer, Docker und Ollama.",
    "twitterDescription": "Octop Rezension: selbst gehosteter KI-Assistent, der jedem Nutzer ein Agententeam gibt, mit Chat-App-Kanälen und lokalen Modellen über Ollama.",
    "audience": "Haushalte und kleine Teams, die einen selbst gehosteten Assistenten mit mehreren Agenten pro Nutzer, Chat-App-Kanälen und einem Ollama-Weg zu lokalen Modellen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "octop review",
    "targetKeywords": [
      "octop test",
      "octop ki assistent",
      "octop selbst gehostet",
      "selbst gehosteter multi-agent ki assistent",
      "octop ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Octop ist ein selbst gehosteter KI-Assistent unter MIT-Lizenz, der jedem Nutzer ein Agententeam gibt und lokale Modelle über Ollama oder von Ihnen eingerichtete Cloud-Anbieter nutzen kann.** Er ist in der GitHub-Organisation TencentCloud veröffentlicht. Die Software ist kostenlos; Cloud-Anbieter rechnen separat ab.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Octop lokale Modelle ausführen?",
        "answer": "Ja, über Ollama. Das Benutzerhandbuch nennt eine Ollama-Voreinstellung ohne API-Schlüssel und bezeichnet sie als geeignet für datenschutzsensible oder Offline-Szenarien. Die README erwähnt ein optionales lokales Embedding-Modell, kein Chat-Modell.",
        "bullets": [
          "Kostenlose MIT-Software: Desktop-Installer für macOS, Windows und Linux, ein Ein-Zeilen-Installer, pip und Docker.",
          "Mehrnutzer-Weboberfläche mit Agenten namens Experten, Gedächtnis, Wissensdatenbank, geplanten Aufgaben und Chat-App-Kanälen.",
          "Ollama wird für lokale Modelle unterstützt; die Dokumentation nennt außerdem OpenAI-kompatible, Anthropic-, Bedrock- und weitere Cloud-Anbieter."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Octop holen",
        "anchor": "get-it"
      },
      {
        "label": "So richten Sie Octop ein",
        "anchor": "setup"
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
        "label": "Modelle und lokale Einrichtung",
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
            "text": "Octop ist ein quelloffener, selbst gehosteter KI-Assistent, bei dem jeder Nutzer ein Team aus Agenten mit Gedächtnis, Werkzeugen und Chat-App-Kanälen erhält."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren Octop auf Ihrem Computer oder Server, öffnen das Web-Dashboard, binden einen Modellanbieter wie Ollama an und sprechen dort oder in einer Chat-App mit Ihren Agenten."
          }
        ],
        "items": [
          "Installationswege: Desktop-Installer (macOS-dmg, Windows-exe, Linux-deb und -rpm), ein Ein-Zeilen-Installationsskript, pip, Docker Compose und NAS-Pakete.",
          "Modellquellen: Ollama für lokale Modelle sowie OpenAI-kompatible, Anthropic-, AWS-Bedrock-, DashScope- und weitere Anbieter, laut Benutzerhandbuch.",
          "Funktionen: mehrere Agenten pro Nutzer, Gedächtnis, Wissensdatenbank, Browser- und Terminal-Werkzeuge, MCP-Konnektoren, geplante Aufgaben und Chat-Kanäle wie Feishu, DingTalk, WeChat, Telegram, Discord und Slack.",
          "Datenverarbeitung: Laut Datenschutzerklärung bleiben die Daten einer selbst gehosteten Instanz in Ihrer eigenen Umgebung; außerdem nennt sie, dass die eingebaute Websuche Suchbegriffe an eine öffentliche Such-API sendet, sofern Sie sie nicht ersetzen.",
          "Version 1.0.4b1 erschien am 31. Dezember 2026, am selben Tag wie die letzte für diese Seite gelesene Code-Änderung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Octop nicht selbst ausprobiert. Diese Rezension beruht auf Repository, Release-Dateien, Dokumentation und Rechtstexten."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Octop herunterladen",
        "content": [
          "**Nutzen Sie den Ein-Zeilen-Installer oder einen Desktop-Installer von der GitHub-Release-Seite, oder starten Sie die Docker-Compose-Datei aus dem Repository, um Octop auf einem Server zu betreiben.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[octop.cloud](https://octop.cloud/)"
          },
          {
            "Angebot": "Downloadseite",
            "Link": "[GitHub-Releases](https://github.com/TencentCloud/Octop/releases/latest)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Octop auf GitHub](https://github.com/TencentCloud/Octop)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Octop-Dokumentation](https://docs.octop.cloud/)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung (auf Chinesisch)](https://octop.cloud/legal/privacy)"
          }
        ],
        "note": "Das Release 1.0.4b1 enthält Desktop-Installer für macOS (`.dmg`, Apple Silicon und Intel), Windows (`.exe`, 64 Bit und ARM64) und Linux (`.deb` und `.rpm`) sowie portable ZIP-Dateien und NAS-Pakete. Die Desktop-README nennt die Installer nicht signiert und nicht notarisiert, rechnen Sie also mit zusätzlichen Sicherheitsabfragen. Die README verlangt eine moderne Mehrkern-CPU mit einigen GB RAM; ein festes Minimum wird nicht genannt."
      },
      "setup": {
        "id": "setup",
        "title": "So richten Sie Octop ein",
        "content": [
          "**Die Reihenfolge folgt README und Benutzerhandbuch.**"
        ],
        "numberedItems": [
          "Unter macOS oder Linux mit `curl -fsSL https://download.octop.cloud/octop/scripts/install.sh | bash` installieren, in Windows PowerShell mit `irm https://download.octop.cloud/octop/scripts/install.ps1 | iex`; ein Desktop-Installer oder Docker Compose geht ebenfalls.",
          "Ein neues Terminal öffnen und `octop init` ausführen. Der Assistent legt Datenbank und erstes Admin-Konto an; das Passwort braucht mindestens 8 Zeichen mit Buchstaben und Ziffern.",
          "`octop run` starten und [http://127.0.0.1:8088](http://127.0.0.1:8088) öffnen.",
          "In den Modelleinstellungen die Ollama-Voreinstellung wählen; sie braucht keinen API-Schlüssel.",
          "Für den Dauerbetrieb `octop service start` ausführen."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Octop"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Octop": "1.0.4b1"
          },
          {
            "Merkmal": "Letztes Update",
            "Octop": "31. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Octop": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "Octop": "Windows, macOS, Linux; Docker, pip, NAS"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Octop": "Ollama (lokal) oder Cloud-Anbieter"
          },
          {
            "Merkmal": "Preis",
            "Octop": "Kostenlos"
          },
          {
            "Merkmal": "Firma",
            "Octop": "GitHub-Organisation TencentCloud (Nutzungsbedingungen: Recht des chinesischen Festlands)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Octop macht",
        "content": [
          "**Octop ist eine selbst gehostete Assistenten-Plattform, auf der jeder Nutzer mehrere spezialisierte Agenten, sogenannte Experten, über ein Web-Dashboard betreiben kann.** Laut README bedient ein einziger Prozess das Dashboard, ein Kommandozeilenwerkzeug, Chat-Kanäle und geplante Aufgaben; die Daten liegen im Ordner `~/.octop/`, standardmäßig in SQLite.",
          "Experten haben ein eigenes Gedächtnis und können eine Wissensdatenbank über Ihre Dokumente, Headless-Browser-Sitzungen, ein Terminal, MCP-Konnektoren und Plugins nutzen. Die README nennt außerdem Fernsteuerung des Desktops, Delegation an Coding-Agenten über ACP und eine Expertenbibliothek. Zu den Kanälen zählen Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack und WhatsApp."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelle und lokale Einrichtung",
        "content": [
          "**Führen Sie nach der Installation den Einrichtungsassistenten aus (`octop init`), öffnen Sie das Dashboard unter http://127.0.0.1:8088 und fügen Sie in den Einstellungen einen Anbieter hinzu; für lokale Modelle wählen Sie die Ollama-Voreinstellung.**"
        ],
        "columns": [
          "Modellquelle",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Modellquelle": "Ollama (lokal)",
            "Das sagen die Quellen": "Voreinstellung mit lokaler Basis-URL und ohne API-Schlüssel; ein Ordner für Modell-Downloads lässt sich festlegen; das Handbuch nennt sie geeignet für datenschutzsensible oder Offline-Szenarien"
          },
          {
            "Modellquelle": "Cloud-Anbieter",
            "Das sagen die Quellen": "Voreinstellungen für OpenAI-kompatible Dienste, Anthropic, AWS Bedrock, DashScope, DeepSeek, Zhipu und Kimi oder ein eigener Endpunkt"
          },
          {
            "Modellquelle": "Lokale Embeddings",
            "Das sagen die Quellen": "Optionaler Download eines lokalen Embedding-Modells (`octop[local-embedding]`); laut README ist es kein Chat-Modell"
          },
          {
            "Modellquelle": "Hardware",
            "Das sagen die Quellen": "Eine moderne Mehrkern-CPU mit einigen GB RAM plus Platz für Modell- und Embedding-Caches; eine GPU-Anforderung wird nicht genannt"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Mit den eigenen Experten chatten.** Über das Web-Dashboard oder eine verbundene Chat-App.",
          "**Dokumente befragen.** Dateien oder eine öffentliche Webseite in die Wissensdatenbank aufnehmen und durchsuchen.",
          "**Aufgaben planen.** Agenten können wiederkehrende Aufgaben aus dem Dashboard ausführen.",
          "**Aus dem Editor nutzen.** `octop acp --agent main` startet einen ACP-Server für Werkzeuge wie Zed oder OpenCode."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**`octop` im alten Terminal starten.** Laut README nach der Installation ein neues Terminal öffnen oder die Shell neu laden.",
          "**Alle Extras in der Desktop-App erwarten.** Die Desktop-Installer enthalten nur das Browser-Extra; Desktop-Steuerung, OCR und lokales Embedding stecken im Docker-Image `-full`.",
          "**Den lokalen Embedding-Download für ein Chat-Modell halten.** Es ist keines; zum Chatten Ollama oder einen Cloud-Anbieter nutzen.",
          "**Die Standard-Websuche bei sensiblen Themen aktiv lassen.** Laut Datenschutzerklärung gehen Suchbegriffe an einen öffentlichen Suchdienst, solange Sie ihn nicht ersetzen oder abschalten."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung bleiben Gespräche und Dateien einer selbst gehosteten Octop-Instanz in Ihrer eigenen Umgebung; die Erklärung nennt zugleich die Fälle, in denen Daten sie verlassen.**"
        ],
        "items": [
          "Die Datenschutzerklärung (auf Chinesisch gelesen) besagt, dass in einer selbst gehosteten Instanz erzeugte Daten unter der Kontrolle des Betreibers bleiben und die Software standardmäßig keine Daten an das Projekt zurücksendet.",
          "Sie besagt außerdem, dass bei aktivierter Websuche ohne private Such-API die Suchbegriffe an einen öffentlichen Such-Endpunkt gehen; ein Admin kann das abschalten oder ersetzen.",
          "Prompts und nötiger Kontext gehen an jeden externen Modellanbieter, MCP-Konnektor oder jedes Plugin, das Sie einrichten; deren eigene Bedingungen gelten. Ein lokal über Ollama bereitgestelltes Modell braucht keinen externen Anbieter.",
          "Für den Begleit-Desktop-Client OctopPet nennt die Erklärung, dass keine Gerätekennung, Nutzungsstatistik oder Absturzberichte erhoben werden. Sie nennt außerdem, dass die Projekt-Website eine Leistungsüberwachungs-Komponente von Tencent einsetzen kann.",
          "Die Desktop-README nennt die Installer nicht signiert und nicht notarisiert. Im gelesenen Teil des Codes braucht der Trace-Export zu Tencent Cloud CLS ein per Umgebungsvariable aktiviertes Opt-in."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Octop im Vergleich mit Alternativen",
        "content": [
          "Auch dies sind selbst gehostete persönliche Assistenten und Agenten-Apps."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Octop",
            "Sinnvoll, wenn": "Sie wollen mehrere Agenten pro Nutzer, ein Web-Dashboard und viele Chat-Kanäle in einer selbst gehosteten App",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            "Sinnvoll, wenn": "Sie wollen einen persönlichen Assistenten mit eingebauter lokaler Laufzeit und Langzeitgedächtnis",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Sinnvoll, wenn": "Sie wollen einen sich selbst verbessernden persönlichen Agenten mit dauerhaftem Gedächtnis",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Sinnvoll, wenn": "Sie wollen einen quelloffenen persönlichen Agenten, der sich mit Chat-Apps verbindet",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[LobsterAI](/de/power-local-llm/lobsterai-review)",
            "Sinnvoll, wenn": "Sie wollen einen Desktop-Agenten für Dateien und Office-Dokumente",
            "Preis": "Kostenlose App; eingebaute Modelle verbrauchen Credits"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Octop kostenlos?",
            "a": "Der Code steht unter MIT-Lizenz und ist kostenlos. Cloud-Modellanbieter rechnen separat ab, wenn Sie sie nutzen; Ollama-Modelle laufen auf Ihrer eigenen Hardware."
          },
          {
            "q": "Welche Chat-Apps werden unterstützt?",
            "a": "Die README nennt Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack und WhatsApp und erwähnt weitere."
          },
          {
            "q": "Gibt es eine Desktop-App?",
            "a": "Ja. Das Release enthält Installer für macOS, Windows und Linux, doch laut Desktop-README sind sie nicht signiert und nicht notarisiert."
          },
          {
            "q": "Unterstützt es MCP?",
            "a": "Ja. Die README beschreibt Konnektoren, die OAuth und ein MCP-Gateway nutzen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Octop eignet sich für Haushalte und kleine Teams, die einen selbst gehosteten Assistenten mit mehreren Agenten pro Nutzer, Web-Dashboard, Chat-App-Kanälen und einem Ollama-Weg zu lokalen Modellen wollen.",
          "Die Vorbehalte: Laut Desktop-README sind die Installer nicht signiert, laut Datenschutzerklärung sendet die Standard-Websuche Suchbegriffe an einen öffentlichen Dienst, und die Rechtstexte sind auf Chinesisch und wenden das Recht des chinesischen Festlands an."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/TencentCloud/Octop#readme) — Funktionen, Installationswege und Ports.",
          "[Benutzerhandbuch](https://github.com/TencentCloud/Octop/blob/main/docs/user-guide.md) — Modellanbieter und die Ollama-Voreinstellung.",
          "[Desktop-README](https://github.com/TencentCloud/Octop/blob/main/desktop/README.md) — Installer und Signierstatus.",
          "[Datenschutzerklärung](https://octop.cloud/legal/privacy) — Datengrenzen (auf Chinesisch).",
          "[Nutzungsbedingungen](https://octop.cloud/legal/terms) — anwendbares Recht (auf Chinesisch).",
          "[Releases](https://github.com/TencentCloud/Octop/releases) — Version 1.0.4b1 und Installer-Dateien."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[QwenPaw Rezension](/de/power-local-llm/qwenpaw-review) — ein persönlicher Assistent mit eingebauter lokaler Laufzeit.",
          "[Ollama Rezension](/de/power-local-llm/ollama-review) — eine Laufzeit, die Octop für lokale Modelle nutzen kann.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/octop-review-hero-es.webp",
    "title": "Octop: reseña del asistente de IA multiagente autoalojado",
    "seoTitle": "Octop reseña: asistente de IA autoalojado con Ollama",
    "intro": "Octop es un asistente de IA de código abierto que alojas tú mismo, como app de escritorio, con Docker o desde la línea de comandos. Da a cada usuario un equipo de agentes, llamados expertos, con memoria, base de conocimiento y canales de apps de chat. Esta reseña cubre la instalación, el origen de los modelos, el tratamiento de datos y las alternativas.",
    "metaDescription": "Octop es un asistente de IA autoalojado con licencia MIT: expertos multiusuario, memoria y canales de chat. Instaladores de escritorio, Docker y Ollama.",
    "twitterDescription": "Reseña de Octop: un asistente de IA autoalojado que da a cada usuario un equipo de agentes, con apps de chat y modelos locales con Ollama.",
    "audience": "Hogares y equipos pequeños que quieren un asistente autoalojado con varios agentes por usuario, canales de apps de chat y una vía a modelos locales con Ollama.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "octop review",
    "targetKeywords": [
      "reseña octop",
      "octop asistente ia",
      "octop autoalojado",
      "asistente ia multiagente autoalojado",
      "octop ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Octop es un asistente de IA autoalojado con licencia MIT que da a cada usuario un equipo de agentes y puede usar modelos locales con Ollama o los proveedores en la nube que configures.** Se publica en la organización TencentCloud de GitHub. El software es gratuito; cada proveedor en la nube factura aparte.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Octop ejecutar modelos locales?",
        "answer": "Sí, mediante Ollama. La guía de usuario incluye un preajuste de Ollama que no necesita clave de API y lo describe como adecuado para uso sensible a la privacidad o sin conexión. El README menciona un modelo de embeddings local opcional, no un modelo de chat.",
        "bullets": [
          "Software MIT gratuito: instaladores de escritorio para macOS, Windows y Linux, un instalador de una línea, pip y Docker.",
          "Panel web multiusuario con agentes llamados expertos, memoria, base de conocimiento, tareas programadas y canales de apps de chat.",
          "Ollama es compatible para modelos locales; la documentación también menciona proveedores compatibles con OpenAI, Anthropic, Bedrock y otros en la nube."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Octop",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Octop",
        "anchor": "setup"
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
        "label": "Modelos y configuración local",
        "anchor": "local-setup"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores habituales",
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
            "text": "Octop es un asistente de IA de código abierto y autoalojado en el que cada usuario recibe un equipo de agentes con memoria, herramientas y canales de apps de chat."
          },
          {
            "type": "plain-terms",
            "text": "Instalas Octop en tu ordenador o servidor, abres su panel web, conectas un proveedor de modelos como Ollama y hablas con tus agentes allí o en una app de chat."
          }
        ],
        "items": [
          "Opciones de instalación: instaladores de escritorio (dmg para macOS, exe para Windows, deb y rpm para Linux), un script de instalación de una línea, pip, Docker Compose y paquetes para NAS.",
          "Origen de los modelos: Ollama para modelos locales, además de proveedores compatibles con OpenAI, Anthropic, AWS Bedrock, DashScope y otros, según la guía de usuario.",
          "Funciones: varios agentes por usuario, memoria, base de conocimiento, herramientas de navegador y terminal, conectores MCP, tareas programadas y canales de chat como Feishu, DingTalk, WeChat, Telegram, Discord y Slack.",
          "Tratamiento de datos: según la política de privacidad, una instancia autoalojada conserva sus datos en tu propio entorno; la política añade que la búsqueda web integrada envía palabras clave a una API de búsqueda pública salvo que la sustituyas.",
          "La versión 1.0.4b1 se publicó el 31 de diciembre de 2026, el mismo día que el último cambio de código leído para esta página."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Octop de primera mano. Esta reseña se basa en el repositorio, los archivos de versión, la documentación y los textos legales."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Octop",
        "content": [
          "**Usa el instalador de una línea o un instalador de escritorio de la página de versiones de GitHub, o ejecuta el archivo Docker Compose del repositorio para alojarlo en un servidor.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[octop.cloud](https://octop.cloud/)"
          },
          {
            "Elemento": "Página de descargas",
            "Enlace": "[Versiones en GitHub](https://github.com/TencentCloud/Octop/releases/latest)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Octop en GitHub](https://github.com/TencentCloud/Octop)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de Octop](https://docs.octop.cloud/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad (en chino)](https://octop.cloud/legal/privacy)"
          }
        ],
        "note": "La versión 1.0.4b1 incluye instaladores de escritorio para macOS (`.dmg`, Apple silicon e Intel), Windows (`.exe`, 64 bits y ARM64) y Linux (`.deb` y `.rpm`), además de ZIP portables y paquetes para NAS. El README de escritorio dice que los instaladores no están firmados ni notarizados, así que espera avisos de seguridad adicionales. El README pide una CPU multinúcleo moderna con unos pocos GB de RAM; no indica un mínimo fijo."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Octop",
        "content": [
          "**El orden sigue el README y la guía de usuario.**"
        ],
        "numberedItems": [
          "Instala con `curl -fsSL https://download.octop.cloud/octop/scripts/install.sh | bash` en macOS o Linux, o con `irm https://download.octop.cloud/octop/scripts/install.ps1 | iex` en Windows PowerShell; también sirven un instalador de escritorio o Docker Compose.",
          "Abre un terminal nuevo y ejecuta `octop init`. El asistente crea la base de datos y la primera cuenta de administrador; la contraseña necesita al menos 8 caracteres con letras y números.",
          "Ejecuta `octop run` y abre [http://127.0.0.1:8088](http://127.0.0.1:8088).",
          "En los ajustes de modelos, elige el preajuste de Ollama; no necesita clave de API.",
          "Para tenerlo siempre activo, ejecuta `octop service start`."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Octop"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Octop": "1.0.4b1"
          },
          {
            "Atributo": "Última actualización",
            "Octop": "31 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Octop": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Octop": "Windows, macOS, Linux; Docker, pip, NAS"
          },
          {
            "Atributo": "Modelos locales",
            "Octop": "Ollama (local) o proveedores en la nube"
          },
          {
            "Atributo": "Precio",
            "Octop": "Gratis"
          },
          {
            "Atributo": "Empresa",
            "Octop": "Organización TencentCloud en GitHub (los términos aplican la ley de China continental)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Octop",
        "content": [
          "**Octop es una plataforma de asistente autoalojada en la que cada usuario puede ejecutar varios agentes especializados, llamados expertos, desde un único panel web.** Según el README, un solo proceso sirve el panel, una herramienta de línea de comandos, canales de chat y tareas programadas, con los datos en la carpeta `~/.octop/`, en SQLite por defecto.",
          "Los expertos tienen su propia memoria y pueden usar una base de conocimiento sobre tus documentos, sesiones de navegador sin interfaz, un terminal, conectores MCP y plugins. El README también menciona control remoto del escritorio, delegación a agentes de programación mediante ACP y una biblioteca de expertos. Los canales incluyen Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack y WhatsApp."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos y configuración local",
        "content": [
          "**Tras instalar, ejecuta el asistente de configuración (`octop init`), abre el panel en http://127.0.0.1:8088 y añade un proveedor en los ajustes; para modelos locales elige el preajuste de Ollama.**"
        ],
        "columns": [
          "Fuente de modelos",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Fuente de modelos": "Ollama (local)",
            "Lo que dicen las fuentes": "Preajuste con URL base local y sin clave de API; se puede fijar una carpeta de descarga de modelos; la guía lo describe como adecuado para uso sensible a la privacidad o sin conexión"
          },
          {
            "Fuente de modelos": "Proveedores en la nube",
            "Lo que dicen las fuentes": "Preajustes compatibles con OpenAI, Anthropic, AWS Bedrock, DashScope, DeepSeek, Zhipu y Kimi, o un endpoint personalizado"
          },
          {
            "Fuente de modelos": "Embeddings locales",
            "Lo que dicen las fuentes": "Descarga opcional de un modelo de embeddings local (`octop[local-embedding]`); el README dice que no es un modelo de chat"
          },
          {
            "Fuente de modelos": "Hardware",
            "Lo que dicen las fuentes": "Una CPU multinúcleo moderna con unos pocos GB de RAM más espacio para cachés de modelos y embeddings; no se indica requisito de GPU"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Chatear con tus expertos.** Desde el panel web o una app de chat conectada.",
          "**Preguntar a tus documentos.** Añade archivos o una página web pública a la base de conocimiento.",
          "**Programar tareas.** Los agentes pueden ejecutar tareas recurrentes.",
          "**Usarlo desde el editor.** `octop acp --agent main` inicia un servidor ACP para herramientas como Zed u OpenCode."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Ejecutar `octop` en el terminal antiguo.** El README indica abrir un terminal nuevo o recargar el shell tras instalar.",
          "**Esperar todos los extras en la app de escritorio.** Los instaladores solo incluyen el extra de navegador; el control del escritorio, el OCR y los embeddings locales están en la imagen Docker `-full`.",
          "**Confundir el modelo de embeddings local con un modelo de chat.** No lo es; para chatear usa Ollama o un proveedor en la nube.",
          "**Dejar la búsqueda web por defecto para temas sensibles.** Según la política de privacidad, las palabras clave van a un servicio público salvo que lo sustituyas o desactives."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según su política de privacidad, una instancia autoalojada de Octop conserva las conversaciones y los archivos en tu propio entorno; la política también enumera los casos en que los datos sí salen de él.**"
        ],
        "items": [
          "La política de privacidad (leída en chino) dice que los datos creados en una instancia autoalojada quedan bajo el control de quien la ejecuta y que el software, por defecto, no envía datos de vuelta al proyecto.",
          "También dice que, con la búsqueda web activada y sin una API de búsqueda privada, las palabras clave van a un endpoint de búsqueda público; un administrador puede desactivarlo o sustituirlo.",
          "Los prompts y el contexto necesario van a cualquier proveedor de modelos, conector MCP o plugin externo que configures, y se aplican sus propios términos. Un modelo servido en local con Ollama no necesita un proveedor externo.",
          "Para el cliente de escritorio complementario OctopPet, la política dice que no se recopilan identificadores de dispositivo, estadísticas de uso ni informes de fallos. También dice que el sitio web del proyecto puede usar un componente de monitorización de rendimiento de Tencent.",
          "El README de escritorio dice que los instaladores no están firmados ni notarizados. En la parte del código leída, la exportación de trazas a Tencent Cloud CLS requiere activar una variable de entorno."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Octop frente a las alternativas",
        "content": [
          "Estos también son asistentes personales y apps de agentes autoalojados."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Octop",
            "Elígela si": "Quieres varios agentes por usuario, un panel web y muchos canales de chat en una sola app autoalojada",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            "Elígela si": "Quieres un asistente personal con runtime local integrado y memoria a largo plazo",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela si": "Quieres un agente personal que se mejora solo y tiene memoria persistente",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Elígela si": "Quieres un agente personal de código abierto que se conecte a apps de chat",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[LobsterAI](/es/power-local-llm/lobsterai-review)",
            "Elígela si": "Quieres un agente de escritorio para archivos y documentos de Office",
            "Precio": "App gratuita; los modelos integrados usan créditos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Octop?",
            "a": "El código tiene licencia MIT y es gratuito. Los proveedores de modelos en la nube facturan aparte si los usas; los modelos de Ollama se ejecutan en tu propio hardware."
          },
          {
            "q": "¿Qué apps de chat admite?",
            "a": "El README menciona Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack y WhatsApp, y dice que hay más."
          },
          {
            "q": "¿Hay una app de escritorio?",
            "a": "Sí. La versión incluye instaladores para macOS, Windows y Linux, pero el README de escritorio dice que no están firmados ni notarizados."
          },
          {
            "q": "¿Admite MCP?",
            "a": "Sí. El README describe conectores que usan OAuth y una pasarela MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Octop encaja con hogares y equipos pequeños que quieren un asistente autoalojado con varios agentes por usuario, un panel web, canales de apps de chat y una vía a modelos locales con Ollama.",
          "Las reservas: según el README de escritorio, los instaladores no están firmados; según la política de privacidad, la búsqueda web por defecto envía palabras clave a un servicio público; y los textos legales están en chino y aplican la ley de China continental."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/TencentCloud/Octop#readme) — funciones, opciones de instalación y puertos.",
          "[Guía de usuario](https://github.com/TencentCloud/Octop/blob/main/docs/user-guide.md) — proveedores de modelos y el preajuste de Ollama.",
          "[README de escritorio](https://github.com/TencentCloud/Octop/blob/main/desktop/README.md) — instaladores y estado de la firma.",
          "[Política de privacidad](https://octop.cloud/legal/privacy) — límites de los datos (en chino).",
          "[Términos del servicio](https://octop.cloud/legal/terms) — ley aplicable (en chino).",
          "[Versiones](https://github.com/TencentCloud/Octop/releases) — versión 1.0.4b1 y archivos de instalación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de QwenPaw](/es/power-local-llm/qwenpaw-review) — un asistente personal con runtime local integrado.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime que Octop puede usar para modelos locales.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/octop-review-hero-fr.webp",
    "title": "Octop Avis : assistant IA multi-agents auto-hébergé",
    "seoTitle": "Octop Avis : assistant IA auto-hébergé avec Ollama",
    "intro": "Octop est un assistant IA open source que vous hébergez vous-même, en application de bureau, avec Docker ou en ligne de commande. Il donne à chaque utilisateur une équipe d’agents, appelés experts, avec mémoire, base de connaissances et canaux d’applis de chat. Cet avis couvre l’installation, les sources de modèles, le traitement des données et les alternatives.",
    "metaDescription": "Octop est un assistant IA auto-hébergé sous licence MIT : experts multi-utilisateurs, mémoire et canaux de chat. Installateurs de bureau, Docker, Ollama.",
    "twitterDescription": "Avis sur Octop : un assistant IA auto-hébergé qui donne à chaque utilisateur une équipe d’agents, avec applis de chat et modèles locaux via Ollama.",
    "audience": "Foyers et petites équipes qui veulent un assistant auto-hébergé avec plusieurs agents par utilisateur, des canaux d’applis de chat et une voie vers les modèles locaux avec Ollama.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "octop review",
    "targetKeywords": [
      "test octop",
      "octop assistant ia",
      "octop auto-hébergé",
      "assistant ia multi-agents auto-hébergé",
      "octop ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Octop est un assistant IA auto-hébergé sous licence MIT qui donne à chaque utilisateur une équipe d’agents et peut utiliser des modèles locaux via Ollama ou les fournisseurs cloud que vous configurez.** Il est publié dans l’organisation GitHub TencentCloud. Le logiciel est gratuit ; chaque fournisseur cloud facture à part.",
    "quickAnswerTop": {
      "fr": {
        "question": "Octop peut-il exécuter des modèles locaux ?",
        "answer": "Oui, via Ollama. Le guide d’utilisation propose un préréglage Ollama sans clé d’API et le juge adapté à un usage sensible à la confidentialité ou hors ligne. Le README mentionne un modèle d’embeddings local facultatif, pas un modèle de chat.",
        "bullets": [
          "Logiciel MIT gratuit : installateurs de bureau pour macOS, Windows et Linux, un installateur en une ligne, pip et Docker.",
          "Tableau de bord web multi-utilisateur avec des agents appelés experts, mémoire, base de connaissances, tâches planifiées et canaux d’applis de chat.",
          "Ollama est pris en charge pour les modèles locaux ; la documentation cite aussi des fournisseurs cloud compatibles OpenAI, Anthropic, Bedrock et d’autres."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Octop",
        "anchor": "get-it"
      },
      {
        "label": "Installer Octop",
        "anchor": "setup"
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
        "label": "Modèles et configuration locale",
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
            "text": "Octop est un assistant IA open source et auto-hébergé où chaque utilisateur reçoit une équipe d’agents avec mémoire, outils et canaux d’applis de chat."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez Octop sur votre ordinateur ou serveur, ouvrez son tableau de bord web, connectez un fournisseur de modèles comme Ollama et parlez à vos agents là ou dans une appli de chat."
          }
        ],
        "items": [
          "Options d’installation : installateurs de bureau (dmg macOS, exe Windows, deb et rpm Linux), un script d’installation en une ligne, pip, Docker Compose et paquets NAS.",
          "Sources de modèles : Ollama pour les modèles locaux, plus des fournisseurs compatibles OpenAI, Anthropic, AWS Bedrock, DashScope et d’autres, selon le guide d’utilisation.",
          "Fonctions : plusieurs agents par utilisateur, mémoire, base de connaissances, outils de navigateur et de terminal, connecteurs MCP, tâches planifiées et canaux de chat comme Feishu, DingTalk, WeChat, Telegram, Discord et Slack.",
          "Traitement des données : selon la politique de confidentialité, une instance auto-hébergée garde ses données dans votre propre environnement ; la politique précise aussi que la recherche web intégrée envoie des mots-clés à une API de recherche publique, sauf si vous la remplacez.",
          "La version 1.0.4b1 est sortie le 31 décembre 2026, le même jour que la dernière modification du code lue pour cette page."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas pris Octop en main. Cet avis repose sur le dépôt, les fichiers de version, la documentation et les textes juridiques."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Octop",
        "content": [
          "**Utilisez l’installateur en une ligne ou un installateur de bureau depuis la page des versions GitHub, ou lancez le fichier Docker Compose du dépôt pour l’héberger sur un serveur.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[octop.cloud](https://octop.cloud/)"
          },
          {
            "Élément": "Page de téléchargement",
            "Lien": "[Versions GitHub](https://github.com/TencentCloud/Octop/releases/latest)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Octop sur GitHub](https://github.com/TencentCloud/Octop)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation d’Octop](https://docs.octop.cloud/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité (en chinois)](https://octop.cloud/legal/privacy)"
          }
        ],
        "note": "La version 1.0.4b1 propose des installateurs de bureau pour macOS (`.dmg`, Apple silicon et Intel), Windows (`.exe`, 64 bits et ARM64) et Linux (`.deb` et `.rpm`), ainsi que des ZIP portables et des paquets NAS. Le README du bureau indique que les installateurs ne sont ni signés ni notarisés ; attendez-vous à des alertes de sécurité supplémentaires. Le README demande un processeur multicœur récent avec quelques Go de RAM ; aucun minimum fixe n’est indiqué."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Octop",
        "content": [
          "**L’ordre suit le README et le guide d’utilisation.**"
        ],
        "numberedItems": [
          "Installez avec `curl -fsSL https://download.octop.cloud/octop/scripts/install.sh | bash` sous macOS ou Linux, ou `irm https://download.octop.cloud/octop/scripts/install.ps1 | iex` dans Windows PowerShell ; un installateur de bureau ou Docker Compose convient aussi.",
          "Ouvrez un nouveau terminal et lancez `octop init`. L’assistant crée la base de données et le premier compte administrateur ; le mot de passe exige au moins 8 caractères, lettres et chiffres.",
          "Lancez `octop run` et ouvrez [http://127.0.0.1:8088](http://127.0.0.1:8088).",
          "Dans les réglages des modèles, choisissez le préréglage Ollama, sans clé d’API.",
          "Pour un service permanent, exécutez `octop service start`."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Octop"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Octop": "1.0.4b1"
          },
          {
            "Critère": "Dernière mise à jour",
            "Octop": "31 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Octop": "MIT"
          },
          {
            "Critère": "Plateforme",
            "Octop": "Windows, macOS, Linux ; Docker, pip, NAS"
          },
          {
            "Critère": "Modèles locaux",
            "Octop": "Ollama (local) ou fournisseurs cloud"
          },
          {
            "Critère": "Prix",
            "Octop": "Gratuit"
          },
          {
            "Critère": "Société",
            "Octop": "Organisation GitHub TencentCloud (les conditions appliquent le droit de la Chine continentale)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Octop",
        "content": [
          "**Octop est une plateforme d’assistant auto-hébergée où chaque utilisateur peut faire tourner plusieurs agents spécialisés, appelés experts, depuis un seul tableau de bord web.** Selon le README, un seul processus sert le tableau de bord, un outil en ligne de commande, des canaux de chat et des tâches planifiées, avec les données dans le dossier `~/.octop/`, en SQLite par défaut.",
          "Les experts ont leur propre mémoire et peuvent utiliser une base de connaissances sur vos documents, des sessions de navigateur sans interface, un terminal, des connecteurs MCP et des plugins. Le README cite aussi le contrôle du bureau à distance, la délégation à des agents de code via ACP et une bibliothèque d’experts. Les canaux comprennent Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack et WhatsApp."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles et configuration locale",
        "content": [
          "**Après l’installation, lancez l’assistant de configuration (`octop init`), ouvrez le tableau de bord sur http://127.0.0.1:8088 et ajoutez un fournisseur dans les réglages ; pour les modèles locaux, choisissez le préréglage Ollama.**"
        ],
        "columns": [
          "Source de modèles",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Source de modèles": "Ollama (local)",
            "Ce que disent les sources": "Préréglage avec une URL de base locale et sans clé d’API ; un dossier de téléchargement des modèles peut être défini ; le guide le juge adapté à un usage sensible à la confidentialité ou hors ligne"
          },
          {
            "Source de modèles": "Fournisseurs cloud",
            "Ce que disent les sources": "Préréglages compatibles OpenAI, Anthropic, AWS Bedrock, DashScope, DeepSeek, Zhipu et Kimi, ou point d’accès personnalisé"
          },
          {
            "Source de modèles": "Embeddings locaux",
            "Ce que disent les sources": "Téléchargement facultatif d’un modèle d’embeddings local (`octop[local-embedding]`) ; le README précise que ce n’est pas un modèle de chat"
          },
          {
            "Source de modèles": "Matériel",
            "Ce que disent les sources": "Un processeur multicœur récent avec quelques Go de RAM, plus de la place pour les caches de modèles et d’embeddings ; aucune exigence de GPU n’est indiquée"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Discuter avec vos experts.** Via le tableau de bord web ou une appli de chat connectée.",
          "**Interroger vos documents.** Ajoutez des fichiers ou une page web publique à la base de connaissances.",
          "**Planifier des tâches.** Les agents peuvent exécuter des tâches récurrentes.",
          "**Depuis un éditeur.** `octop acp --agent main` démarre un serveur ACP pour des outils comme Zed ou OpenCode."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Lancer `octop` dans l’ancien terminal.** Le README demande d’ouvrir un nouveau terminal ou de recharger le shell après l’installation.",
          "**Attendre tous les extras dans l’appli de bureau.** Les installateurs n’incluent que l’extra navigateur ; le contrôle du bureau, l’OCR et l’embedding local sont dans l’image Docker `-full`.",
          "**Prendre le modèle d’embeddings local pour un modèle de chat.** Ce n’en est pas un ; utilisez Ollama ou un fournisseur cloud pour discuter.",
          "**Garder la recherche web par défaut pour des sujets sensibles.** Selon la politique de confidentialité, les mots-clés partent vers un service public tant que vous ne le remplacez pas ou ne le désactivez pas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon sa politique de confidentialité, une instance Octop auto-hébergée garde conversations et fichiers dans votre propre environnement ; la politique énumère aussi les cas où des données en sortent.**"
        ],
        "items": [
          "La politique de confidentialité (lue en chinois) indique que les données créées dans une instance auto-hébergée restent sous le contrôle de celui qui l’exploite et que le logiciel n’envoie pas de données au projet par défaut.",
          "Elle indique aussi que, avec la recherche web activée et sans API de recherche privée, les mots-clés partent vers un point d’accès de recherche public ; un administrateur peut le désactiver ou le remplacer.",
          "Les prompts et le contexte nécessaire vont à tout fournisseur de modèles, connecteur MCP ou plugin externe que vous configurez, et leurs propres conditions s’appliquent. Un modèle servi en local via Ollama n’a pas besoin de fournisseur externe.",
          "Pour le client de bureau complémentaire OctopPet, la politique indique qu’aucun identifiant d’appareil, aucune statistique d’usage ni aucun rapport de plantage ne sont collectés. Elle indique aussi que le site du projet peut utiliser un composant de surveillance des performances de Tencent.",
          "Le README du bureau indique que les installateurs ne sont ni signés ni notarisés. Dans la partie du code lue, l’export de traces vers Tencent Cloud CLS exige l’activation d’une variable d’environnement."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Octop face aux alternatives",
        "content": [
          "Ce sont aussi des assistants personnels et applis d’agents auto-hébergés."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Octop",
            "À choisir si": "Vous voulez plusieurs agents par utilisateur, un tableau de bord web et de nombreux canaux de chat dans une seule appli auto-hébergée",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "À choisir si": "Vous voulez un assistant personnel avec runtime local intégré et mémoire à long terme",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent personnel qui s’améliore seul, avec mémoire persistante",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "À choisir si": "Vous voulez un agent personnel open source qui se connecte aux applis de chat",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[LobsterAI](/fr/power-local-llm/lobsterai-review)",
            "À choisir si": "Vous voulez un agent de bureau pour les fichiers et documents Office",
            "Prix": "Appli gratuite ; les modèles intégrés consomment des crédits"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Octop est-il gratuit ?",
            "a": "Le code est sous licence MIT et gratuit. Les fournisseurs de modèles cloud facturent à part si vous les utilisez ; les modèles Ollama tournent sur votre propre matériel."
          },
          {
            "q": "Quelles applis de chat sont prises en charge ?",
            "a": "Le README cite Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack et WhatsApp, et indique qu’il y en a d’autres."
          },
          {
            "q": "Existe-t-il une application de bureau ?",
            "a": "Oui. La version propose des installateurs pour macOS, Windows et Linux, mais le README du bureau indique qu’ils ne sont ni signés ni notarisés."
          },
          {
            "q": "Prend-il en charge MCP ?",
            "a": "Oui. Le README décrit des connecteurs qui utilisent OAuth et une passerelle MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Octop convient aux foyers et aux petites équipes qui veulent un assistant auto-hébergé avec plusieurs agents par utilisateur, un tableau de bord web, des canaux d’applis de chat et une voie vers les modèles locaux avec Ollama.",
          "Les réserves : selon le README du bureau, les installateurs ne sont pas signés ; selon la politique de confidentialité, la recherche web par défaut envoie des mots-clés à un service public ; et les textes juridiques sont en chinois et appliquent le droit de la Chine continentale."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/TencentCloud/Octop#readme) — fonctions, options d’installation et ports.",
          "[Guide d’utilisation](https://github.com/TencentCloud/Octop/blob/main/docs/user-guide.md) — fournisseurs de modèles et préréglage Ollama.",
          "[README du bureau](https://github.com/TencentCloud/Octop/blob/main/desktop/README.md) — installateurs et état de la signature.",
          "[Politique de confidentialité](https://octop.cloud/legal/privacy) — limites des données (en chinois).",
          "[Conditions d’utilisation](https://octop.cloud/legal/terms) — droit applicable (en chinois).",
          "[Versions](https://github.com/TencentCloud/Octop/releases) — version 1.0.4b1 et fichiers d’installation."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur QwenPaw](/fr/power-local-llm/qwenpaw-review) — un assistant personnel avec runtime local intégré.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — un runtime qu’Octop peut utiliser pour les modèles locaux.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/octop-review-hero-ja.webp",
    "title": "Octopレビュー：セルフホスト型マルチエージェントAIアシスタント",
    "seoTitle": "Octopレビュー：Ollama対応のセルフホストAI",
    "intro": "Octopは、デスクトップアプリ、Docker、コマンドラインのいずれかで自分で動かせるオープンソースのAIアシスタントです。ユーザーごとに、メモリ、ナレッジベース、チャットアプリ連携を備えた「エキスパート」と呼ばれるエージェントのチームを持てます。このレビューでは、導入方法、モデルの調達先、データの扱い、代替候補を整理します。",
    "metaDescription": "OctopはMITライセンスのセルフホスト型AIアシスタント。マルチユーザーのエキスパート、メモリ、チャット連携を備え、デスクトップ版、Docker、Ollamaに対応します。",
    "twitterDescription": "Octopレビュー：ユーザーごとにエージェントのチームを持てるセルフホスト型AIアシスタント。チャットアプリ連携とOllamaのローカルモデルに対応。",
    "audience": "ユーザーごとに複数のエージェント、チャットアプリ連携、Ollamaによるローカルモデルの経路を備えた、セルフホスト型アシスタントを求める家庭や小規模チーム。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "octop review",
    "targetKeywords": [
      "octop レビュー",
      "octop aiアシスタント",
      "octop セルフホスト",
      "セルフホスト マルチエージェント ai",
      "octop ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OctopはMITライセンスのセルフホスト型AIアシスタントで、ユーザーごとにエージェントのチームを持てます。Ollama経由のローカルモデルか、設定したクラウドのモデルプロバイダーを使えます。** GitHubのTencentCloud組織で公開されています。ソフトウェアは無料で、クラウドプロバイダーの料金は別にかかります。",
    "quickAnswerTop": {
      "ja": {
        "question": "Octopはローカルモデルを動かせますか？",
        "answer": "はい、Ollama経由で可能です。ユーザーガイドにはAPIキー不要のOllamaプリセットがあり、プライバシーを重視する用途やオフライン用途に向くと説明されています。READMEが触れているのは任意のローカル埋め込みモデルで、チャットモデルではありません。",
        "bullets": [
          "無料のMITソフトウェア。macOS・Windows・Linux向けデスクトップ版、ワンライナーのインストーラー、pip、Docker。",
          "エキスパートと呼ばれるエージェント、メモリ、ナレッジベース、定期ジョブ、チャットアプリ連携を備えたマルチユーザーのWeb画面。",
          "ローカルモデルはOllamaに対応。ドキュメントにはOpenAI互換、Anthropic、Bedrockなどのクラウドも記載。"
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Octopの入手",
        "anchor": "get-it"
      },
      {
        "label": "Octopの導入手順",
        "anchor": "setup"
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
        "label": "モデルとローカル設定",
        "anchor": "local-setup"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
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
            "text": "Octopは、ユーザーごとにメモリ、ツール、チャットアプリ連携を備えたエージェントのチームを持てる、オープンソースのセルフホスト型AIアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "OctopをPCやサーバーに入れてWeb画面を開き、Ollamaなどのモデルプロバイダーを接続すれば、その画面やチャットアプリからエージェントと話せます。"
          }
        ],
        "items": [
          "導入方法：デスクトップ版（macOSのdmg、Windowsのexe、Linuxのdebとrpm）、ワンライナーのインストールスクリプト、pip、Docker Compose、NAS向けパッケージ。",
          "モデルの調達先：ユーザーガイドによると、ローカルモデルはOllama、ほかにOpenAI互換、Anthropic、AWS Bedrock、DashScopeなどのプロバイダー。",
          "機能：ユーザーごとの複数エージェント、メモリ、ナレッジベース、ブラウザとターミナルのツール、MCPコネクター、定期ジョブ、Feishu・DingTalk・WeChat・Telegram・Discord・Slackなどのチャット連携。",
          "データの扱い：プライバシーポリシーによると、セルフホスト環境のデータは自分の環境に残ります。",
          "バージョン1.0.4b1は2026年12月31日に公開されました。このページで確認した最後のコード変更も同じ日です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはOctopを実機で試していません。本レビューはリポジトリ、リリースファイル、ドキュメント、法的文書に基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Octopの入手方法",
        "content": [
          "**ワンライナーのインストーラーかGitHubのリリースページのデスクトップ版インストーラーを使うか、リポジトリのDocker Composeファイルでサーバーにホストします。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[octop.cloud](https://octop.cloud/)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[GitHubリリース](https://github.com/TencentCloud/Octop/releases/latest)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのOctop](https://github.com/TencentCloud/Octop)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Octopドキュメント](https://docs.octop.cloud/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー（中国語）](https://octop.cloud/legal/privacy)"
          }
        ],
        "note": "1.0.4b1のリリースには、macOS（`.dmg`、Apple siliconとIntel）、Windows（`.exe`、64ビットとARM64）、Linux（`.deb`と`.rpm`）のデスクトップ版インストーラーと、ポータブルZIP、NAS向けパッケージが含まれます。デスクトップ版READMEによると、インストーラーは署名もノータライズもされていないため、追加のセキュリティ確認が出ることがあります。READMEが求めるのは最近のマルチコアCPUと数GBのRAMで、固定の最小要件は示されていません。"
      },
      "setup": {
        "id": "setup",
        "title": "Octopの導入手順",
        "content": [
          "**順序はREADMEとユーザーガイドに沿っています。**"
        ],
        "numberedItems": [
          "macOSまたはLinuxでは`curl -fsSL https://download.octop.cloud/octop/scripts/install.sh | bash`、WindowsのPowerShellでは`irm https://download.octop.cloud/octop/scripts/install.ps1 | iex`でインストールします。デスクトップ版やDocker Composeも使えます。",
          "新しいターミナルを開いて`octop init`を実行します。データベースと最初の管理者アカウントが作られ、パスワードは英字と数字を含む8文字以上が必要です。",
          "`octop run`を実行し、[http://127.0.0.1:8088](http://127.0.0.1:8088)を開きます。",
          "モデル設定でOllamaのプリセットを選びます。APIキーは不要です。",
          "常駐させるには`octop service start`を実行します。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Octop"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Octop": "1.0.4b1"
          },
          {
            "項目": "最終更新",
            "Octop": "2026年12月31日"
          },
          {
            "項目": "ライセンス",
            "Octop": "MIT"
          },
          {
            "項目": "対応環境",
            "Octop": "Windows、macOS、Linux、Docker、pip、NAS"
          },
          {
            "項目": "ローカルモデル",
            "Octop": "Ollama（ローカル）またはクラウドプロバイダー"
          },
          {
            "項目": "料金",
            "Octop": "無料"
          },
          {
            "項目": "運営会社",
            "Octop": "GitHubのTencentCloud組織（利用規約は中国本土の法律を適用）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Octopができること",
        "content": [
          "**Octopは、ユーザーごとに「エキスパート」と呼ばれる専門エージェントを複数動かせる、セルフホスト型のアシスタント基盤です。** READMEによると、1つのプロセスがWeb画面、コマンドラインツール、チャット連携、定期ジョブを担い、データは`~/.octop/`フォルダ（既定はSQLite）に置かれます。",
          "エキスパートは個別のメモリを持ち、手元の文書を対象にしたナレッジベース、ヘッドレスブラウザ、ターミナル、MCPコネクター、プラグインを使えます。READMEには、リモートデスクトップ操作、ACP経由のコーディングエージェントへの委任、エキスパートライブラリも挙がっています。連携先にはFeishu、DingTalk、QQ、WeChat、WeCom、Telegram、Discord、Slack、WhatsAppがあります。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "モデルとローカル設定",
        "content": [
          "**インストール後にセットアップウィザード（`octop init`）を実行し、http://127.0.0.1:8088 で管理画面を開き、設定でプロバイダーを追加します。ローカルモデルにはOllamaプリセットを選びます。**"
        ],
        "columns": [
          "モデルの調達先",
          "資料の記載"
        ],
        "rows": [
          {
            "モデルの調達先": "Ollama（ローカル）",
            "資料の記載": "ローカルのベースURLを持つAPIキー不要のプリセット。モデルのダウンロード先フォルダを指定可能。ガイドはプライバシー重視やオフライン用途に向くと説明"
          },
          {
            "モデルの調達先": "クラウドプロバイダー",
            "資料の記載": "OpenAI互換、Anthropic、AWS Bedrock、DashScope、DeepSeek、Zhipu、Kimiのプリセット、またはカスタムエンドポイント"
          },
          {
            "モデルの調達先": "ローカル埋め込み",
            "資料の記載": "任意のローカル埋め込みモデルのダウンロード（`octop[local-embedding]`）。READMEによるとチャットモデルではありません"
          },
          {
            "モデルの調達先": "ハードウェア",
            "資料の記載": "最近のマルチコアCPUと数GBのRAM、さらにモデルと埋め込みのキャッシュ用の容量。GPU要件は記載なし"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**自分のエキスパートと会話。** Web画面か接続したチャットアプリから使います。",
          "**文書に質問。** ファイルや公開Webページをナレッジベースに追加して検索します。",
          "**定期実行。** エージェントに繰り返しの作業を任せられます。",
          "**エディタから利用。** `octop acp --agent main`でZedやOpenCode向けのACPサーバーを起動します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**古いターミナルで`octop`を実行する。** READMEはインストール後に新しいターミナルを開くか、シェルを再読み込みするよう案内しています。",
          "**デスクトップ版に全機能があると思う。** 同梱されるのはブラウザ機能だけで、デスクトップ操作、OCR、ローカル埋め込みはDockerの`-full`イメージにあります。",
          "**ローカル埋め込みモデルをチャットモデルと思う。** チャット用ではないため、Ollamaかクラウドのプロバイダーを使います。",
          "**機微な内容で既定のWeb検索を使い続ける。** プライバシーポリシーによると、置き換えるか無効にしない限り、キーワードは公開検索サービスに送られます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プライバシーポリシーによると、セルフホストしたOctopでは会話とファイルが自分の環境に残ります。ポリシーは、データが外に出るケースも挙げています。**"
        ],
        "items": [
          "プライバシーポリシー（中国語で確認）は、セルフホスト環境で生成されたデータは運用者の管理下に残り、ソフトウェアは既定ではプロジェクト側へデータを送り返さないと述べています。",
          "同じポリシーによると、Web検索を有効にして専用の検索APIを設定していない場合、検索キーワードは公開の検索エンドポイントへ送られます。管理者はこれを無効にするか置き換えられます。",
          "プロンプトと必要な文脈は、設定した外部のモデルプロバイダー、MCPコネクター、プラグインに送られ、それぞれの規約が適用されます。Ollamaでローカルに動かすモデルなら、外部プロバイダーは不要です。",
          "付属のデスクトップクライアントOctopPetについて、ポリシーはデバイス識別子、利用統計、クラッシュレポートを収集しないと述べています。また、プロジェクトのWebサイトがTencentのパフォーマンス監視コンポーネントを使う場合があるとも述べています。",
          "デスクトップ版READMEによると、インストーラーは署名もノータライズもされていません。コードの一部を読むと、Tencent Cloud CLSへのトレース送信には環境変数によるオプトインが必要です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Octopと代替候補",
        "content": [
          "こちらもセルフホストできる個人向けアシスタントやエージェントアプリです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Octop",
            "向いている場合": "ユーザーごとの複数エージェント、Web管理画面、多数のチャット連携を1つのセルフホストアプリで使いたい",
            "料金": "無料"
          },
          {
            "ツール": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "向いている場合": "内蔵のローカルランタイムと長期メモリを持つ個人アシスタントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "向いている場合": "永続メモリを持ち、自己改善する個人エージェントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "向いている場合": "チャットアプリにつなげるオープンソースの個人エージェントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[LobsterAI](/ja/power-local-llm/lobsterai-review)",
            "向いている場合": "ファイルやOffice文書を扱うデスクトップエージェントがほしい",
            "料金": "無料アプリ、内蔵モデルはクレジット制"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Octopは無料ですか？",
            "a": "コードはMITライセンスで無料です。クラウドのモデルプロバイダーを使う場合は別途料金がかかり、Ollamaのモデルは自分のハードウェアで動きます。"
          },
          {
            "q": "どのチャットアプリに対応していますか？",
            "a": "READMEにはFeishu、DingTalk、QQ、WeChat、WeCom、Telegram、Discord、Slack、WhatsAppなどが挙がっています。LINEについては記載がありません。"
          },
          {
            "q": "デスクトップアプリはありますか？",
            "a": "はい。リリースにはmacOS、Windows、Linux向けのインストーラーがありますが、デスクトップ版READMEによると署名もノータライズもされていません。"
          },
          {
            "q": "MCPに対応していますか？",
            "a": "はい。READMEには、OAuthとMCPゲートウェイを使うコネクターが記載されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Octopは、ユーザーごとに複数のエージェント、Web管理画面、チャットアプリ連携、Ollamaによるローカルモデルの経路を備えたセルフホスト型アシスタントを求める家庭や小規模チームに向きます。",
          "留意点：デスクトップ版READMEによるとインストーラーは署名されておらず、プライバシーポリシーによると既定のWeb検索は検索キーワードを公開サービスへ送ります。法的文書は中国語で、中国本土の法律を適用しています。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/TencentCloud/Octop#readme) — 機能、導入方法、ポート。",
          "[ユーザーガイド](https://github.com/TencentCloud/Octop/blob/main/docs/user-guide.md) — モデルプロバイダーとOllamaプリセット。",
          "[デスクトップ版README](https://github.com/TencentCloud/Octop/blob/main/desktop/README.md) — インストーラーと署名の状況。",
          "[プライバシーポリシー](https://octop.cloud/legal/privacy) — データの境界（中国語）。",
          "[利用規約](https://octop.cloud/legal/terms) — 準拠法（中国語）。",
          "[リリース](https://github.com/TencentCloud/Octop/releases) — バージョン1.0.4b1とインストーラーファイル。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[QwenPawレビュー](/ja/power-local-llm/qwenpaw-review) — 内蔵のローカルランタイムを持つ個人アシスタント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Octopがローカルモデルに使えるランタイム。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/octop-review-hero-zh.webp",
    "title": "Octop 评测：自托管多智能体 AI 助手",
    "seoTitle": "Octop 评测：支持 Ollama 的自托管 AI 助手",
    "intro": "Octop 是一款开源 AI 助手，可以自己托管，支持桌面应用、Docker 或命令行。它为每位用户提供一组称为“专家”的智能体，带有记忆、知识库和聊天应用渠道。本评测涵盖安装方式、模型来源、数据处理和替代方案。",
    "metaDescription": "Octop 是 MIT 许可证的自托管 AI 助手，支持多用户专家、记忆和聊天渠道。提供桌面安装包、Docker，并支持 Ollama 本地模型。",
    "twitterDescription": "Octop 评测：为每位用户提供一组智能体的自托管 AI 助手，支持聊天应用渠道和 Ollama 本地模型。",
    "audience": "希望自托管助手、每位用户拥有多个智能体、接入聊天应用并可通过 Ollama 使用本地模型的家庭和小型团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "octop review",
    "targetKeywords": [
      "octop 评测",
      "octop ai 助手",
      "octop 自托管",
      "自托管多智能体 ai 助手",
      "octop ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Octop 是采用 MIT 许可证的自托管 AI 助手，为每位用户提供一组智能体，可通过 Ollama 使用本地模型，也可使用你自行配置的云端模型提供商。** 它发布在 GitHub 的 TencentCloud 组织下。软件本身免费，云端提供商另行计费。",
    "quickAnswerTop": {
      "zh": {
        "question": "Octop 能运行本地模型吗？",
        "answer": "可以，通过 Ollama。用户指南提供无需 API Key 的 Ollama 预设，并称其适合注重隐私或离线的场景。README 提到的是可选的本地嵌入模型，而不是聊天模型。",
        "bullets": [
          "免费的 MIT 软件：有 macOS、Windows、Linux 桌面安装包，以及一行命令安装、pip 和 Docker。",
          "多用户 Web 控制台，包含称为专家的智能体、记忆、知识库、定时任务和聊天应用渠道。",
          "本地模型支持 Ollama；文档还列出 OpenAI 兼容、Anthropic、Bedrock 等云端提供商。"
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Octop",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Octop",
        "anchor": "setup"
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
        "label": "模型与本地设置",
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
            "text": "Octop 是一款开源的自托管 AI 助手，每位用户都有一组带记忆、工具和聊天应用渠道的智能体。"
          },
          {
            "type": "plain-terms",
            "text": "把 Octop 安装在自己的电脑或服务器上，打开 Web 控制台，接入 Ollama 等模型提供商，就可以在控制台或聊天应用里与智能体对话。"
          }
        ],
        "items": [
          "安装方式：桌面安装包（macOS 的 dmg、Windows 的 exe、Linux 的 deb 和 rpm）、一行命令安装脚本、pip、Docker Compose 和 NAS 安装包。",
          "模型来源：据用户指南，本地模型用 Ollama，另有 OpenAI 兼容、Anthropic、AWS Bedrock、DashScope 等提供商。",
          "功能：每位用户可有多个智能体，另有记忆、知识库、浏览器和终端工具、MCP 连接器、定时任务，以及飞书、钉钉、微信、Telegram、Discord、Slack 等聊天渠道。",
          "数据处理：据隐私政策，自托管实例的数据保存在你自己的环境中。",
          "1.0.4b1 版本发布于 2026 年 12 月 31 日，本页读到的最近一次代码变更也在同一天。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有上手实测过 Octop。本评测依据代码仓库、发布文件、文档和法律文本。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Octop",
        "content": [
          "**可使用一行命令安装脚本，或从 GitHub 发布页下载桌面安装包；也可以用仓库中的 Docker Compose 文件部署到服务器。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[octop.cloud](https://octop.cloud/)"
          },
          {
            "项目": "下载页",
            "链接": "[GitHub 发布页](https://github.com/TencentCloud/Octop/releases/latest)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Octop](https://github.com/TencentCloud/Octop)"
          },
          {
            "项目": "文档",
            "链接": "[Octop 文档](https://docs.octop.cloud/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://octop.cloud/legal/privacy)"
          }
        ],
        "note": "1.0.4b1 版本提供 macOS（`.dmg`，Apple 芯片和 Intel）、Windows（`.exe`，64 位和 ARM64）、Linux（`.deb` 和 `.rpm`）桌面安装包，另有便携 ZIP 和 NAS 安装包。桌面版 README 说明安装包未签名也未公证，因此可能出现额外的系统安全提示。README 要求较新的多核 CPU 和数 GB 内存，没有给出固定的最低配置。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Octop",
        "content": [
          "**步骤顺序依据 README 和用户指南。**"
        ],
        "numberedItems": [
          "macOS 或 Linux 用 `curl -fsSL https://download.octop.cloud/octop/scripts/install.sh | bash` 安装，Windows PowerShell 用 `irm https://download.octop.cloud/octop/scripts/install.ps1 | iex`；也可用桌面安装包或 Docker Compose。",
          "打开新的终端，运行 `octop init`。向导会创建数据库和首个管理员账户；密码至少 8 位，需包含字母和数字。",
          "运行 `octop run`，打开 [http://127.0.0.1:8088](http://127.0.0.1:8088)。",
          "在模型设置中选择 Ollama 预设，无需 API Key。",
          "如需常驻运行，执行 `octop service start`。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Octop"
        ],
        "rows": [
          {
            "项目": "版本",
            "Octop": "1.0.4b1"
          },
          {
            "项目": "最后更新",
            "Octop": "2026年12月31日"
          },
          {
            "项目": "许可证",
            "Octop": "MIT"
          },
          {
            "项目": "平台",
            "Octop": "Windows、macOS、Linux；Docker、pip、NAS"
          },
          {
            "项目": "本地模型",
            "Octop": "Ollama（本地）或云端提供商"
          },
          {
            "项目": "价格",
            "Octop": "免费"
          },
          {
            "项目": "公司",
            "Octop": "GitHub 的 TencentCloud 组织（服务条款适用中国大陆法律）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Octop 能做什么",
        "content": [
          "**Octop 是一个自托管的助手平台，每位用户可在同一个 Web 控制台里运行多个称为“专家”的专业智能体。** 据 README，一个进程同时提供控制台、命令行工具、聊天渠道和定时任务，数据默认存放在 `~/.octop/` 文件夹，使用 SQLite。",
          "专家各有自己的记忆，可以使用基于你文档的知识库、无头浏览器会话、终端、MCP 连接器和插件。README 还列出远程桌面控制、通过 ACP 委派编程智能体，以及专家库。聊天渠道包括飞书、钉钉、QQ、微信、企业微信、Telegram、Discord、Slack 和 WhatsApp。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "模型与本地设置",
        "content": [
          "**安装后运行设置向导（`octop init`），在 http://127.0.0.1:8088 打开控制台，并在设置中添加模型提供商；要用本地模型，请选择 Ollama 预设。**"
        ],
        "columns": [
          "模型来源",
          "资料中的说明"
        ],
        "rows": [
          {
            "模型来源": "Ollama（本地）",
            "资料中的说明": "使用本地地址、无需 API Key 的预设；可设置模型下载目录；指南称其适合注重隐私或离线的场景"
          },
          {
            "模型来源": "云端提供商",
            "资料中的说明": "OpenAI 兼容、Anthropic、AWS Bedrock、DashScope、DeepSeek、智谱和 Kimi 预设，或自定义端点"
          },
          {
            "模型来源": "本地嵌入",
            "资料中的说明": "可选的本地嵌入模型下载（`octop[local-embedding]`）；README 说明它不是聊天模型"
          },
          {
            "模型来源": "硬件",
            "资料中的说明": "较新的多核 CPU 和数 GB 内存，外加模型与嵌入缓存空间；未说明 GPU 要求"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**与自己的专家对话。** 通过网页控制台或已连接的聊天应用。",
          "**向文档提问。** 把文件或公开网页加入知识库后检索。",
          "**定时任务。** 智能体可以执行周期性任务。",
          "**在编辑器中使用。** `octop acp --agent main` 为 Zed、OpenCode 等启动 ACP 服务。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在旧终端里运行 `octop`。** README 要求安装后打开新终端或重新加载 shell。",
          "**以为桌面版包含全部扩展。** 桌面安装包只附带浏览器扩展；桌面控制、OCR 和本地嵌入在 Docker 的 `-full` 镜像里。",
          "**把本地嵌入模型当成聊天模型。** 它不是；聊天请用 Ollama 或云端提供商。",
          "**处理敏感话题时保留默认联网搜索。** 据隐私政策，除非替换或关闭，查询关键词会发送到公共搜索服务。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据其隐私政策，自托管的 Octop 实例会把对话和文件保存在你自己的环境中；政策同时列出了数据会离开该环境的情形。**"
        ],
        "items": [
          "隐私政策（以中文阅读）称，自托管实例中产生的数据由运行者掌控，软件默认不会向项目方回传数据。",
          "政策还称，启用联网搜索且没有配置私有搜索接口时，查询关键词会发送到公共搜索接口；管理员可以关闭或替换。",
          "提示词和必要的上下文会发送到你配置的任何外部模型提供商、MCP 连接器或插件，并适用它们自己的条款。通过 Ollama 在本地运行的模型则不需要外部提供商。",
          "关于配套桌面客户端 OctopPet，政策称不收集设备标识、使用统计或崩溃报告；政策还称项目官网可能使用腾讯的性能监控组件。",
          "桌面版 README 说明安装包未签名也未公证。从读到的部分代码看，向腾讯云 CLS 导出追踪数据需要通过环境变量主动开启。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Octop 与同类工具",
        "content": [
          "这些同样是可以自托管的个人助手和智能体应用。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Octop",
            "适合场景": "想在一个自托管应用里获得每位用户多个智能体、Web 控制台和众多聊天渠道",
            "价格": "免费"
          },
          {
            "工具": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "适合场景": "想要带内置本地运行时和长期记忆的个人助手",
            "价格": "免费"
          },
          {
            "工具": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "适合场景": "想要带持久记忆、能自我改进的个人智能体",
            "价格": "免费"
          },
          {
            "工具": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "适合场景": "想要能接入聊天应用的开源个人智能体",
            "价格": "免费"
          },
          {
            "工具": "[LobsterAI](/zh/power-local-llm/lobsterai-review)",
            "适合场景": "想要处理文件和 Office 文档的桌面智能体",
            "价格": "应用免费；内置模型按积分计费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Octop 免费吗？",
            "a": "代码采用 MIT 许可证，免费。使用云端模型提供商时另行计费；Ollama 模型运行在你自己的硬件上。"
          },
          {
            "q": "支持哪些聊天应用？",
            "a": "README 列出飞书、钉钉、QQ、微信、企业微信、Telegram、Discord、Slack 和 WhatsApp，并说明还有更多。"
          },
          {
            "q": "有桌面应用吗？",
            "a": "有。发布页提供 macOS、Windows 和 Linux 安装包，但桌面版 README 说明它们未签名也未公证。"
          },
          {
            "q": "支持 MCP 吗？",
            "a": "支持。README 介绍了使用 OAuth 和 MCP 网关的连接器。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Octop 适合希望自托管助手的家庭和小型团队：每位用户有多个智能体、Web 控制台、聊天应用渠道，并可通过 Ollama 使用本地模型。",
          "需要留意：据桌面版 README，安装包未签名；据隐私政策，默认联网搜索会把查询关键词发送到公共服务；法律文本以中文撰写并适用中国大陆法律。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/TencentCloud/Octop#readme) — 功能、安装方式和端口。",
          "[用户指南](https://github.com/TencentCloud/Octop/blob/main/docs/user-guide.md) — 模型提供商和 Ollama 预设。",
          "[桌面版 README](https://github.com/TencentCloud/Octop/blob/main/desktop/README.md) — 安装包与签名情况。",
          "[隐私政策](https://octop.cloud/legal/privacy) — 数据边界（中文）。",
          "[服务条款](https://octop.cloud/legal/terms) — 适用法律（中文）。",
          "[发布页](https://github.com/TencentCloud/Octop/releases) — 1.0.4b1 版本和安装文件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[QwenPaw 评测](/zh/power-local-llm/qwenpaw-review) — 带内置本地运行时的个人助手。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Octop 可用于本地模型的运行时。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/octop-review-hero-pt.webp",
    "title": "Octop: análise do assistente de IA multiagente autohospedado",
    "seoTitle": "Octop: assistente de IA autohospedado com Ollama",
    "intro": "O Octop é um assistente de IA de código aberto que você hospeda por conta própria, como app de desktop, com Docker ou pela linha de comando. Ele dá a cada usuário uma equipe de agentes, chamados especialistas, com memória, base de conhecimento e canais de apps de chat. Esta análise cobre instalação, origem dos modelos, tratamento de dados e alternativas.",
    "metaDescription": "O Octop é um assistente de IA autohospedado com licença MIT: especialistas multiusuário, memória e canais de chat. Instaladores de desktop, Docker, Ollama.",
    "twitterDescription": "Análise do Octop: um assistente de IA autohospedado que dá a cada usuário uma equipe de agentes, com apps de chat e modelos locais pelo Ollama.",
    "audience": "Famílias e equipes pequenas que querem um assistente autohospedado com vários agentes por usuário, canais de apps de chat e um caminho para modelos locais com o Ollama.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "octop review",
    "targetKeywords": [
      "análise octop",
      "octop assistente ia",
      "octop autohospedado",
      "assistente ia multiagente autohospedado",
      "octop ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Octop é um assistente de IA autohospedado com licença MIT que dá a cada usuário uma equipe de agentes e pode usar modelos locais pelo Ollama ou provedores na nuvem que você configurar.** Ele é publicado na organização TencentCloud do GitHub. O software é gratuito; cada provedor na nuvem cobra à parte.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Octop consegue executar modelos locais?",
        "answer": "Sim, pelo Ollama. O guia do usuário traz uma predefinição do Ollama que dispensa chave de API e a descreve como adequada para uso sensível à privacidade ou offline. O README menciona um modelo de embeddings local opcional, não um modelo de chat.",
        "bullets": [
          "Software MIT gratuito: instaladores de desktop para macOS, Windows e Linux, um instalador de uma linha, pip e Docker.",
          "Painel web multiusuário com agentes chamados especialistas, memória, base de conhecimento, tarefas agendadas e canais de apps de chat.",
          "O Ollama é compatível para modelos locais; a documentação também lista provedores compatíveis com OpenAI, Anthropic, Bedrock e outros na nuvem."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Octop",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Octop",
        "anchor": "setup"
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
        "label": "Modelos e configuração local",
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
            "text": "O Octop é um assistente de IA de código aberto e autohospedado em que cada usuário recebe uma equipe de agentes com memória, ferramentas e canais de apps de chat."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o Octop no seu computador ou servidor, abre o painel web, conecta um provedor de modelos como o Ollama e conversa com seus agentes ali ou em um app de chat."
          }
        ],
        "items": [
          "Opções de instalação: instaladores de desktop (dmg para macOS, exe para Windows, deb e rpm para Linux), um script de instalação de uma linha, pip, Docker Compose e pacotes para NAS.",
          "Origem dos modelos: Ollama para modelos locais, além de provedores compatíveis com OpenAI, Anthropic, AWS Bedrock, DashScope e outros, segundo o guia do usuário.",
          "Recursos: vários agentes por usuário, memória, base de conhecimento, ferramentas de navegador e terminal, conectores MCP, tarefas agendadas e canais de chat como Feishu, DingTalk, WeChat, Telegram, Discord e Slack.",
          "Tratamento de dados: segundo a política de privacidade, uma instância autohospedada mantém seus dados no seu próprio ambiente; a política também diz que a busca web integrada envia palavras-chave a uma API de busca pública, a menos que você a substitua.",
          "A versão 1.0.4b1 foi lançada em 31 de dezembro de 2026, no mesmo dia da última alteração de código lida para esta página."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o Octop na prática. Esta análise se baseia no repositório, nos arquivos de versão, na documentação e nos textos legais."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Octop",
        "content": [
          "**Use o instalador de uma linha ou um instalador de desktop da página de versões do GitHub, ou execute o arquivo Docker Compose do repositório para hospedá-lo em um servidor.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[octop.cloud](https://octop.cloud/)"
          },
          {
            "Item": "Página de download",
            "Link": "[Versões no GitHub](https://github.com/TencentCloud/Octop/releases/latest)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Octop no GitHub](https://github.com/TencentCloud/Octop)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do Octop](https://docs.octop.cloud/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade (em chinês)](https://octop.cloud/legal/privacy)"
          }
        ],
        "note": "A versão 1.0.4b1 traz instaladores de desktop para macOS (`.dmg`, Apple silicon e Intel), Windows (`.exe`, 64 bits e ARM64) e Linux (`.deb` e `.rpm`), além de ZIPs portáteis e pacotes para NAS. O README do desktop diz que os instaladores não são assinados nem notarizados, então espere avisos de segurança adicionais. O README pede uma CPU multinúcleo moderna com alguns GB de RAM; não informa um mínimo fixo."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Octop",
        "content": [
          "**A ordem segue o README e o guia do usuário.**"
        ],
        "numberedItems": [
          "Instale com `curl -fsSL https://download.octop.cloud/octop/scripts/install.sh | bash` no macOS ou Linux, ou com `irm https://download.octop.cloud/octop/scripts/install.ps1 | iex` no Windows PowerShell; um instalador de desktop ou o Docker Compose também servem.",
          "Abra um novo terminal e execute `octop init`. O assistente cria o banco de dados e a primeira conta de administrador; a senha precisa de pelo menos 8 caracteres com letras e números.",
          "Execute `octop run` e abra [http://127.0.0.1:8088](http://127.0.0.1:8088).",
          "Nas configurações de modelos, escolha a predefinição do Ollama; ela dispensa chave de API.",
          "Para deixá-lo sempre ativo, execute `octop service start`."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Octop"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Octop": "1.0.4b1"
          },
          {
            "Atributo": "Última atualização",
            "Octop": "31 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Octop": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Octop": "Windows, macOS, Linux; Docker, pip, NAS"
          },
          {
            "Atributo": "Modelos locais",
            "Octop": "Ollama (local) ou provedores na nuvem"
          },
          {
            "Atributo": "Preço",
            "Octop": "Grátis"
          },
          {
            "Atributo": "Empresa",
            "Octop": "Organização TencentCloud no GitHub (os termos aplicam a lei da China continental)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Octop faz",
        "content": [
          "**O Octop é uma plataforma de assistente autohospedada em que cada usuário pode executar vários agentes especializados, chamados especialistas, em um único painel web.** Segundo o README, um único processo atende o painel, uma ferramenta de linha de comando, canais de chat e tarefas agendadas, com os dados na pasta `~/.octop/`, em SQLite por padrão.",
          "Os especialistas têm memória própria e podem usar uma base de conhecimento sobre seus documentos, sessões de navegador sem interface, um terminal, conectores MCP e plugins. O README também lista controle remoto da área de trabalho, delegação a agentes de programação via ACP e uma biblioteca de especialistas. Os canais incluem Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack e WhatsApp."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos e configuração local",
        "content": [
          "**Depois de instalar, execute o assistente de configuração (`octop init`), abra o painel em http://127.0.0.1:8088 e adicione um provedor nas configurações; para modelos locais, escolha a predefinição do Ollama.**"
        ],
        "columns": [
          "Fonte de modelos",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Fonte de modelos": "Ollama (local)",
            "O que as fontes dizem": "Predefinição com URL base local e sem chave de API; é possível definir uma pasta de download de modelos; o guia a descreve como adequada para uso sensível à privacidade ou offline"
          },
          {
            "Fonte de modelos": "Provedores na nuvem",
            "O que as fontes dizem": "Predefinições compatíveis com OpenAI, Anthropic, AWS Bedrock, DashScope, DeepSeek, Zhipu e Kimi, ou um endpoint personalizado"
          },
          {
            "Fonte de modelos": "Embeddings locais",
            "O que as fontes dizem": "Download opcional de um modelo de embeddings local (`octop[local-embedding]`); o README diz que não é um modelo de chat"
          },
          {
            "Fonte de modelos": "Hardware",
            "O que as fontes dizem": "Uma CPU multinúcleo moderna com alguns GB de RAM, mais espaço para caches de modelos e embeddings; não há requisito de GPU informado"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Conversar com seus especialistas.** Pelo painel web ou um app de chat conectado.",
          "**Consultar seus documentos.** Adicione arquivos ou uma página web pública à base de conhecimento.",
          "**Agendar tarefas.** Os agentes podem executar tarefas recorrentes.",
          "**Usar a partir do editor.** `octop acp --agent main` inicia um servidor ACP para ferramentas como Zed ou OpenCode."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Rodar `octop` no terminal antigo.** O README pede abrir um novo terminal ou recarregar o shell depois de instalar.",
          "**Esperar todos os extras no app de desktop.** Os instaladores trazem apenas o extra de navegador; controle do desktop, OCR e embeddings locais estão na imagem Docker `-full`.",
          "**Tratar o modelo de embeddings local como modelo de chat.** Não é; para conversar use o Ollama ou um provedor na nuvem.",
          "**Manter a busca web padrão em temas sensíveis.** Segundo a política de privacidade, as palavras-chave vão para um serviço público, a menos que você o substitua ou desative."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade, uma instância autohospedada do Octop mantém conversas e arquivos no seu próprio ambiente; a política também lista os casos em que dados saem dele.**"
        ],
        "items": [
          "A política de privacidade (lida em chinês) diz que os dados criados em uma instância autohospedada ficam sob o controle de quem a executa e que o software, por padrão, não envia dados de volta ao projeto.",
          "Ela também diz que, com a busca web ativada e sem uma API de busca privada, as palavras-chave vão para um endpoint de busca público; um administrador pode desativar ou substituir isso.",
          "Prompts e o contexto necessário vão para qualquer provedor de modelos, conector MCP ou plugin externo que você configurar, e valem os termos deles. Um modelo servido localmente pelo Ollama não precisa de provedor externo.",
          "Para o cliente de desktop complementar OctopPet, a política diz que não coleta identificador de dispositivo, estatísticas de uso nem relatórios de falhas. Ela também diz que o site do projeto pode usar um componente de monitoramento de desempenho da Tencent.",
          "O README do desktop diz que os instaladores não são assinados nem notarizados. Na parte do código lida, a exportação de traces para o Tencent Cloud CLS exige ativar uma variável de ambiente."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Octop e as alternativas",
        "content": [
          "Estes também são assistentes pessoais e apps de agentes autohospedados."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Octop",
            "Escolha se": "Você quer vários agentes por usuário, um painel web e muitos canais de chat em um só app autohospedado",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            "Escolha se": "Você quer um assistente pessoal com runtime local integrado e memória de longo prazo",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha se": "Você quer um agente pessoal que se aprimora sozinho, com memória persistente",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Escolha se": "Você quer um agente pessoal de código aberto que se conecta a apps de chat",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[LobsterAI](/pt/power-local-llm/lobsterai-review)",
            "Escolha se": "Você quer um agente de desktop para arquivos e documentos do Office",
            "Preço": "App gratuito; os modelos integrados usam créditos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Octop é gratuito?",
            "a": "O código tem licença MIT e é gratuito. Os provedores de modelos na nuvem cobram à parte se você os usar; os modelos do Ollama rodam no seu próprio hardware."
          },
          {
            "q": "Quais apps de chat ele suporta?",
            "a": "O README lista Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack e WhatsApp, e diz que há mais."
          },
          {
            "q": "Existe um app de desktop?",
            "a": "Sim. A versão traz instaladores para macOS, Windows e Linux, mas o README do desktop diz que não são assinados nem notarizados."
          },
          {
            "q": "Ele suporta MCP?",
            "a": "Sim. O README descreve conectores que usam OAuth e um gateway MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Octop serve para famílias e equipes pequenas que querem um assistente autohospedado com vários agentes por usuário, painel web, canais de apps de chat e um caminho para modelos locais com o Ollama.",
          "As ressalvas: segundo o README do desktop, os instaladores não são assinados; segundo a política de privacidade, a busca web padrão envia palavras-chave a um serviço público; e os textos legais estão em chinês e aplicam a lei da China continental."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/TencentCloud/Octop#readme) — recursos, opções de instalação e portas.",
          "[Guia do usuário](https://github.com/TencentCloud/Octop/blob/main/docs/user-guide.md) — provedores de modelos e a predefinição do Ollama.",
          "[README do desktop](https://github.com/TencentCloud/Octop/blob/main/desktop/README.md) — instaladores e situação da assinatura.",
          "[Política de privacidade](https://octop.cloud/legal/privacy) — limites dos dados (em chinês).",
          "[Termos de serviço](https://octop.cloud/legal/terms) — lei aplicável (em chinês).",
          "[Versões](https://github.com/TencentCloud/Octop/releases) — versão 1.0.4b1 e arquivos de instalação."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do QwenPaw](/pt/power-local-llm/qwenpaw-review) — um assistente pessoal com runtime local integrado.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime que o Octop pode usar para modelos locais.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/octop-review-hero-ar.webp",
    "title": "مراجعة Octop: مساعد ذكاء اصطناعي متعدد الوكلاء مستضاف ذاتياً",
    "seoTitle": "مراجعة Octop: مساعد ذكاء اصطناعي مستضاف ذاتياً مع Ollama",
    "intro": "Octop مساعد ذكاء اصطناعي مفتوح المصدر تستضيفه بنفسك، كتطبيق مكتبي أو عبر Docker أو من سطر الأوامر. يمنح كل مستخدم فريقاً من الوكلاء يسمّون «الخبراء»، مع ذاكرة وقاعدة معرفة وقنوات تطبيقات دردشة. تغطي هذه المراجعة التثبيت ومصادر النماذج ومعالجة البيانات والبدائل.",
    "metaDescription": "Octop مساعد ذكاء اصطناعي مستضاف ذاتياً برخصة MIT، فيه خبراء متعددو المستخدمين وذاكرة وقنوات دردشة. مثبّتات مكتبية وDocker ودعم Ollama للنماذج المحلية.",
    "twitterDescription": "مراجعة Octop: مساعد ذكاء اصطناعي مستضاف ذاتياً يمنح كل مستخدم فريقاً من الوكلاء، مع تطبيقات الدردشة ونماذج محلية عبر Ollama.",
    "audience": "الأسر والفرق الصغيرة التي تريد مساعداً مستضافاً ذاتياً بعدة وكلاء لكل مستخدم وقنوات تطبيقات دردشة ومساراً إلى النماذج المحلية عبر Ollama.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "octop review",
    "targetKeywords": [
      "مراجعة octop",
      "octop مساعد ذكاء اصطناعي",
      "octop مستضاف ذاتياً",
      "مساعد ذكاء اصطناعي متعدد الوكلاء مستضاف ذاتياً",
      "octop ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Octop مساعد ذكاء اصطناعي مستضاف ذاتياً برخصة MIT يمنح كل مستخدم فريقاً من الوكلاء، ويمكنه استخدام نماذج محلية عبر Ollama أو مزوّدين سحابيين تضبطهم بنفسك.** وهو منشور ضمن مؤسسة TencentCloud على GitHub. البرنامج مجاني، ويحاسب كل مزوّد سحابي بشكل منفصل.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Octop تشغيل نماذج محلية؟",
        "answer": "نعم، عبر Ollama. يتضمن دليل المستخدم إعداداً مسبقاً لـ Ollama لا يحتاج مفتاح API، ويصفه بأنه مناسب للاستخدام الحساس للخصوصية أو دون اتصال. يذكر ملف README نموذج تضمين محلياً اختيارياً، وليس نموذج دردشة.",
        "bullets": [
          "برنامج MIT مجاني: مثبّتات مكتبية لأنظمة macOS وWindows وLinux، ومثبّت بسطر واحد، وpip وDocker.",
          "لوحة ويب متعددة المستخدمين فيها وكلاء يسمّون خبراء، وذاكرة وقاعدة معرفة ومهام مجدولة وقنوات تطبيقات دردشة.",
          "يُدعم Ollama للنماذج المحلية؛ كما يذكر التوثيق مزوّدين سحابيين متوافقين مع OpenAI وAnthropic وBedrock وغيرهم."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Octop",
        "anchor": "get-it"
      },
      {
        "label": "كيفية إعداد Octop",
        "anchor": "setup"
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
        "label": "النماذج والإعداد المحلي",
        "anchor": "local-setup"
      },
      {
        "label": "أمثلة على الاستخدام",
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
            "text": "Octop مساعد ذكاء اصطناعي مفتوح المصدر ومستضاف ذاتياً، يحصل فيه كل مستخدم على فريق من الوكلاء مع ذاكرة وأدوات وقنوات تطبيقات دردشة."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت Octop على حاسوبك أو خادمك، وتفتح لوحة الويب، وتربط مزوّد نماذج مثل Ollama، ثم تتحدث إلى وكلائك هناك أو من تطبيق دردشة."
          }
        ],
        "items": [
          "خيارات التثبيت: مثبّتات مكتبية (ملف dmg لنظام macOS، وexe لنظام Windows، وdeb وrpm لنظام Linux)، وسكربت تثبيت بسطر واحد، وpip وDocker Compose وحزم NAS.",
          "مصادر النماذج: Ollama للنماذج المحلية، إضافة إلى مزوّدين متوافقين مع OpenAI وAnthropic وAWS Bedrock وDashScope وغيرهم، بحسب دليل المستخدم.",
          "الميزات: عدة وكلاء لكل مستخدم، وذاكرة، وقاعدة معرفة، وأدوات للمتصفح والطرفية، وموصلات MCP، ومهام مجدولة، وقنوات دردشة مثل Feishu وDingTalk وWeChat وTelegram وDiscord وSlack.",
          "معالجة البيانات: بحسب سياسة الخصوصية، تُبقي النسخة المستضافة ذاتياً بياناتها في بيئتك.",
          "صدر الإصدار 1.0.4b1 في 31 ديسمبر 2026، وهو اليوم نفسه لآخر تغيير في الشيفرة اطلعنا عليه لهذه الصفحة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum برنامج Octop عملياً. تعتمد هذه المراجعة على المستودع وملفات الإصدار والتوثيق والنصوص القانونية."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Octop",
        "content": [
          "**استخدم المثبّت بسطر واحد أو مثبّتاً مكتبياً من صفحة الإصدارات على GitHub، أو شغّل ملف Docker Compose من المستودع لاستضافته على خادم.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[octop.cloud](https://octop.cloud/)"
          },
          {
            "البند": "صفحة التنزيل",
            "الرابط": "[إصدارات GitHub](https://github.com/TencentCloud/Octop/releases/latest)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Octop على GitHub](https://github.com/TencentCloud/Octop)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[توثيق Octop](https://docs.octop.cloud/)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية (بالصينية)](https://octop.cloud/legal/privacy)"
          }
        ],
        "note": "يضم الإصدار 1.0.4b1 مثبّتات مكتبية لأنظمة macOS (بصيغة `.dmg` لمعالجات Apple silicon وIntel) وWindows (بصيغة `.exe` لمعماريتي 64 بت وARM64) وLinux (بصيغتي `.deb` و`.rpm`)، إضافة إلى ملفات ZIP محمولة وحزم NAS. يذكر README الخاص بالنسخة المكتبية أن المثبّتات غير موقّعة وغير موثّقة (notarized)، لذا توقّع تنبيهات أمان إضافية. يطلب README معالجاً حديثاً متعدد الأنوية مع بضعة غيغابايت من الذاكرة؛ ولا يذكر حداً أدنى ثابتاً."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد Octop",
        "content": [
          "**الترتيب يتبع ملف README ودليل المستخدم.**"
        ],
        "numberedItems": [
          "ثبّت على macOS أو Linux بالأمر `curl -fsSL https://download.octop.cloud/octop/scripts/install.sh | bash`، أو في Windows PowerShell بالأمر `irm https://download.octop.cloud/octop/scripts/install.ps1 | iex`؛ ويصلح أيضاً المثبّت المكتبي أو Docker Compose.",
          "افتح طرفية جديدة وشغّل `octop init`. ينشئ المعالج قاعدة البيانات وأول حساب مسؤول؛ وتحتاج كلمة المرور إلى 8 خانات على الأقل بحروف وأرقام.",
          "شغّل `octop run` وافتح [http://127.0.0.1:8088](http://127.0.0.1:8088).",
          "في إعدادات النماذج اختر إعداد Ollama المسبق؛ لا يحتاج مفتاح API.",
          "لتشغيل دائم نفّذ `octop service start`."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Octop"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Octop": "1.0.4b1"
          },
          {
            "البند": "آخر تحديث",
            "Octop": "31 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Octop": "MIT"
          },
          {
            "البند": "المنصة",
            "Octop": "Windows وmacOS وLinux؛ Docker وpip وNAS"
          },
          {
            "البند": "النماذج المحلية",
            "Octop": "Ollama (محلي) أو مزوّدون سحابيون"
          },
          {
            "البند": "السعر",
            "Octop": "مجاني"
          },
          {
            "البند": "الشركة",
            "Octop": "مؤسسة TencentCloud على GitHub (تطبق الشروط قانون البر الرئيسي للصين)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل Octop",
        "content": [
          "**Octop منصة مساعد مستضافة ذاتياً، يستطيع فيها كل مستخدم تشغيل عدة وكلاء متخصصين يسمّون «الخبراء» من لوحة ويب واحدة.** بحسب README، تخدم عملية واحدة اللوحة وأداة سطر الأوامر وقنوات الدردشة والمهام المجدولة، وتُحفظ البيانات في المجلد `~/.octop/` بقاعدة SQLite افتراضياً.",
          "لكل خبير ذاكرته الخاصة، ويمكنه استخدام قاعدة معرفة مبنية على مستنداتك وجلسات متصفح بلا واجهة وطرفية وموصلات MCP وإضافات. كما يذكر README التحكم عن بُعد بسطح المكتب وتفويض وكلاء البرمجة عبر ACP ومكتبة خبراء. وتشمل القنوات Feishu وDingTalk وQQ وWeChat وWeCom وTelegram وDiscord وSlack وWhatsApp."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج والإعداد المحلي",
        "content": [
          "**بعد التثبيت شغّل معالج الإعداد (`octop init`)، وافتح اللوحة على http://127.0.0.1:8088، وأضف مزوّداً من الإعدادات؛ وللنماذج المحلية اختر الإعداد المسبق لـ Ollama.**"
        ],
        "columns": [
          "مصدر النموذج",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "مصدر النموذج": "Ollama (محلي)",
            "ما تقوله المصادر": "إعداد مسبق بعنوان أساسي محلي ودون مفتاح API؛ ويمكن تحديد مجلد لتنزيل النماذج؛ ويصفه الدليل بأنه مناسب للاستخدام الحساس للخصوصية أو دون اتصال"
          },
          {
            "مصدر النموذج": "المزوّدون السحابيون",
            "ما تقوله المصادر": "إعدادات مسبقة متوافقة مع OpenAI وAnthropic وAWS Bedrock وDashScope وDeepSeek وZhipu وKimi، أو نقطة وصول مخصصة"
          },
          {
            "مصدر النموذج": "التضمين المحلي",
            "ما تقوله المصادر": "تنزيل اختياري لنموذج تضمين محلي (`octop[local-embedding]`)؛ ويقول README إنه ليس نموذج دردشة"
          },
          {
            "مصدر النموذج": "العتاد",
            "ما تقوله المصادر": "معالج حديث متعدد الأنوية مع بضعة غيغابايت من الذاكرة، إضافة إلى مساحة لذاكرة النماذج والتضمين المؤقتة؛ ولا يُذكر شرط لبطاقة الرسوميات"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**الدردشة مع خبرائك.** من لوحة الويب أو تطبيق دردشة متصل.",
          "**سؤال مستنداتك.** أضف ملفات أو صفحة ويب عامة إلى قاعدة المعرفة وابحث فيها.",
          "**جدولة المهام.** يمكن للوكلاء تنفيذ مهام متكررة.",
          "**من المحرر.** يشغّل `octop acp --agent main` خادم ACP لأدوات مثل Zed أو OpenCode."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تشغيل `octop` في الطرفية القديمة.** يطلب README فتح طرفية جديدة أو إعادة تحميل الصدفة بعد التثبيت.",
          "**توقع كل الإضافات في تطبيق سطح المكتب.** المثبّتات تتضمن إضافة المتصفح فقط؛ أما التحكم بسطح المكتب وOCR والتضمين المحلي ففي صورة Docker `-full`.",
          "**اعتبار نموذج التضمين المحلي نموذج دردشة.** ليس كذلك؛ استخدم Ollama أو مزوّداً سحابياً للدردشة.",
          "**إبقاء بحث الويب الافتراضي للموضوعات الحساسة.** بحسب سياسة الخصوصية تُرسل الكلمات إلى خدمة بحث عامة ما لم تستبدلها أو تعطّلها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب سياسة الخصوصية، تُبقي نسخة Octop المستضافة ذاتياً المحادثات والملفات في بيئتك؛ وتسرد السياسة أيضاً الحالات التي تخرج فيها البيانات منها.**"
        ],
        "items": [
          "تقول سياسة الخصوصية (قُرئت بالصينية) إن البيانات المنشأة في نسخة مستضافة ذاتياً تبقى تحت سيطرة من يشغّلها، وإن البرنامج لا يرسل بيانات إلى المشروع افتراضياً.",
          "وتقول أيضاً إنه عند تفعيل البحث في الويب دون ضبط واجهة بحث خاصة تُرسل كلمات الاستعلام إلى نقطة بحث عامة؛ ويمكن للمسؤول إيقاف ذلك أو استبداله.",
          "تذهب الأوامر والسياق اللازم إلى أي مزوّد نماذج خارجي أو موصل MCP أو إضافة تضبطها، وتسري شروطهم الخاصة. أما النموذج المشغّل محلياً عبر Ollama فلا يحتاج مزوّداً خارجياً.",
          "بشأن عميل سطح المكتب المرافق OctopPet، تقول السياسة إنه لا يجمع معرّف جهاز ولا إحصاءات استخدام ولا تقارير أعطال. وتقول أيضاً إن موقع المشروع قد يستخدم مكوّناً لمراقبة الأداء من Tencent.",
          "يذكر README الخاص بسطح المكتب أن المثبّتات غير موقّعة وغير موثّقة. تُظهر أجزاء الشيفرة المقروءة أن تصدير الآثار (traces) إلى Tencent Cloud CLS يتطلب تفعيلاً اختيارياً عبر متغير بيئة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Octop مقارنة بالبدائل",
        "content": [
          "هذه أيضاً مساعدات شخصية وتطبيقات وكلاء يمكن استضافتها ذاتياً."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Octop",
            "اخترها إذا": "تريد عدة وكلاء لكل مستخدم ولوحة ويب وقنوات دردشة كثيرة في تطبيق واحد مستضاف ذاتياً",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "اخترها إذا": "تريد مساعداً شخصياً بمحرك محلي مدمج وذاكرة طويلة المدى",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "اخترها إذا": "تريد وكيلاً شخصياً يحسّن نفسه وذاكرة دائمة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "اخترها إذا": "تريد وكيلاً شخصياً مفتوح المصدر يتصل بتطبيقات الدردشة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[LobsterAI](/ar/power-local-llm/lobsterai-review)",
            "اخترها إذا": "تريد وكيلاً مكتبياً للملفات ومستندات Office",
            "السعر": "تطبيق مجاني؛ النماذج المدمجة تستهلك رصيداً"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Octop مجاني؟",
            "a": "الشيفرة برخصة MIT ومجانية. يحاسب مزوّدو النماذج السحابيون بشكل منفصل إن استخدمتهم؛ وتعمل نماذج Ollama على عتادك أنت."
          },
          {
            "q": "ما تطبيقات الدردشة المدعومة؟",
            "a": "يذكر README تطبيقات Feishu وDingTalk وQQ وWeChat وWeCom وTelegram وDiscord وSlack وWhatsApp، ويقول إن هناك المزيد."
          },
          {
            "q": "هل يوجد تطبيق مكتبي؟",
            "a": "نعم. يضم الإصدار مثبّتات لأنظمة macOS وWindows وLinux، لكن README الخاص بسطح المكتب يذكر أنها غير موقّعة وغير موثّقة."
          },
          {
            "q": "هل يدعم MCP؟",
            "a": "نعم. يصف README موصلات تستخدم OAuth وبوابة MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Octop الأسر والفرق الصغيرة التي تريد مساعداً مستضافاً ذاتياً بعدة وكلاء لكل مستخدم ولوحة ويب وقنوات تطبيقات دردشة ومساراً إلى النماذج المحلية عبر Ollama.",
          "التحفظات: بحسب README سطح المكتب المثبّتات غير موقّعة، وبحسب سياسة الخصوصية يرسل البحث الافتراضي في الويب كلمات الاستعلام إلى خدمة عامة، والنصوص القانونية بالصينية وتطبق قانون البر الرئيسي للصين."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/TencentCloud/Octop#readme) — الميزات وخيارات التثبيت والمنافذ.",
          "[دليل المستخدم](https://github.com/TencentCloud/Octop/blob/main/docs/user-guide.md) — مزوّدو النماذج والإعداد المسبق لـ Ollama.",
          "[README سطح المكتب](https://github.com/TencentCloud/Octop/blob/main/desktop/README.md) — المثبّتات وحالة التوقيع.",
          "[سياسة الخصوصية](https://octop.cloud/legal/privacy) — حدود البيانات (بالصينية).",
          "[شروط الخدمة](https://octop.cloud/legal/terms) — القانون المطبق (بالصينية).",
          "[الإصدارات](https://github.com/TencentCloud/Octop/releases) — الإصدار 1.0.4b1 وملفات التثبيت."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة QwenPaw](/ar/power-local-llm/qwenpaw-review) — مساعد شخصي بمحرك محلي مدمج.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — محرك يستطيع Octop استخدامه للنماذج المحلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/octop-review-hero-ko.webp",
    "title": "Octop 리뷰: 자체 호스팅 멀티 에이전트 AI 어시스턴트",
    "seoTitle": "Octop 리뷰: Ollama 지원 자체 호스팅 AI",
    "intro": "Octop은 데스크톱 앱, Docker, 명령줄 중 하나로 직접 운영하는 오픈소스 AI 어시스턴트입니다. 사용자마다 메모리, 지식 베이스, 채팅 앱 채널을 갖춘 \"전문가\"라는 에이전트 팀을 제공합니다. 이 리뷰는 설치 방법, 모델 출처, 데이터 처리, 대안을 다룹니다.",
    "metaDescription": "Octop은 MIT 라이선스의 자체 호스팅 AI 어시스턴트입니다. 다중 사용자 전문가, 메모리, 채팅 채널을 갖췄고 데스크톱 설치 파일, Docker, Ollama를 지원합니다.",
    "twitterDescription": "Octop 리뷰: 사용자마다 에이전트 팀을 제공하는 자체 호스팅 AI 어시스턴트. 채팅 앱 채널과 Ollama 로컬 모델을 지원합니다.",
    "audience": "사용자마다 여러 에이전트, 채팅 앱 채널, Ollama를 통한 로컬 모델 경로를 갖춘 자체 호스팅 어시스턴트를 원하는 가정과 소규모 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "octop review",
    "targetKeywords": [
      "octop 리뷰",
      "octop ai 어시스턴트",
      "octop 자체 호스팅",
      "자체 호스팅 멀티 에이전트 ai",
      "octop ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Octop은 사용자마다 에이전트 팀을 제공하는 MIT 라이선스의 자체 호스팅 AI 어시스턴트로, Ollama를 통한 로컬 모델이나 직접 설정한 클라우드 제공업체를 사용할 수 있습니다.** GitHub의 TencentCloud 조직에서 공개했습니다. 소프트웨어는 무료이며 클라우드 제공업체 요금은 별도입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Octop은 로컬 모델을 실행할 수 있나요?",
        "answer": "네, Ollama를 통해 가능합니다. 사용자 가이드에는 API 키가 필요 없는 Ollama 프리셋이 있으며, 개인정보 보호가 중요하거나 오프라인인 환경에 적합하다고 설명합니다. README가 언급하는 것은 선택 사항인 로컬 임베딩 모델이며 채팅 모델이 아닙니다.",
        "bullets": [
          "무료 MIT 소프트웨어: macOS·Windows·Linux용 데스크톱 설치 파일, 한 줄 설치 스크립트, pip, Docker.",
          "전문가라는 에이전트, 메모리, 지식 베이스, 예약 작업, 채팅 앱 채널을 갖춘 다중 사용자 웹 대시보드.",
          "로컬 모델은 Ollama를 지원하며, 문서에는 OpenAI 호환, Anthropic, Bedrock 등 클라우드 제공업체도 나옵니다."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Octop 받기",
        "anchor": "get-it"
      },
      {
        "label": "Octop 설치 방법",
        "anchor": "setup"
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
        "label": "모델과 로컬 설정",
        "anchor": "local-setup"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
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
            "text": "Octop은 사용자마다 메모리, 도구, 채팅 앱 채널을 갖춘 에이전트 팀을 제공하는 오픈소스 자체 호스팅 AI 어시스턴트입니다."
          },
          {
            "type": "plain-terms",
            "text": "Octop을 컴퓨터나 서버에 설치하고 웹 대시보드를 연 뒤 Ollama 같은 모델 제공업체를 연결하면, 대시보드나 채팅 앱에서 에이전트와 대화할 수 있습니다."
          }
        ],
        "items": [
          "설치 방법: 데스크톱 설치 파일(macOS dmg, Windows exe, Linux deb와 rpm), 한 줄 설치 스크립트, pip, Docker Compose, NAS 패키지.",
          "모델 출처: 사용자 가이드에 따르면 로컬 모델은 Ollama이며, OpenAI 호환, Anthropic, AWS Bedrock, DashScope 등의 제공업체도 쓸 수 있습니다.",
          "기능: 사용자별 여러 에이전트, 메모리, 지식 베이스, 브라우저와 터미널 도구, MCP 커넥터, 예약 작업, Feishu·DingTalk·WeChat·Telegram·Discord·Slack 같은 채팅 채널.",
          "데이터 처리: 개인정보 처리방침에 따르면 자체 호스팅 인스턴스의 데이터는 사용자 환경에 남습니다.",
          "버전 1.0.4b1은 2026년 12월 31일에 릴리스되었으며, 이 페이지에서 확인한 마지막 코드 변경도 같은 날입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Octop을 직접 사용해 보지 않았습니다. 이 리뷰는 저장소, 릴리스 파일, 문서, 법적 문서를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Octop 받기",
        "content": [
          "**한 줄 설치 스크립트나 GitHub 릴리스 페이지의 데스크톱 설치 파일을 쓰거나, 저장소의 Docker Compose 파일로 서버에 호스팅합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[octop.cloud](https://octop.cloud/)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[GitHub 릴리스](https://github.com/TencentCloud/Octop/releases/latest)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Octop](https://github.com/TencentCloud/Octop)"
          },
          {
            "항목": "문서",
            "링크": "[Octop 문서](https://docs.octop.cloud/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침(중국어)](https://octop.cloud/legal/privacy)"
          }
        ],
        "note": "1.0.4b1 릴리스에는 macOS(`.dmg`, Apple silicon과 Intel), Windows(`.exe`, 64비트와 ARM64), Linux(`.deb`와 `.rpm`)용 데스크톱 설치 파일과 휴대용 ZIP, NAS 패키지가 있습니다. 데스크톱 README에 따르면 설치 파일은 서명과 공증이 되어 있지 않으므로 추가 보안 경고가 나올 수 있습니다. README는 최신 멀티코어 CPU와 수 GB의 RAM을 요구하며, 고정된 최소 사양은 밝히지 않습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Octop 설치 방법",
        "content": [
          "**순서는 README와 사용자 가이드를 따릅니다.**"
        ],
        "numberedItems": [
          "macOS나 Linux에서는 `curl -fsSL https://download.octop.cloud/octop/scripts/install.sh | bash`, Windows PowerShell에서는 `irm https://download.octop.cloud/octop/scripts/install.ps1 | iex`로 설치합니다. 데스크톱 설치 파일이나 Docker Compose도 됩니다.",
          "새 터미널을 열고 `octop init`을 실행합니다. 데이터베이스와 첫 관리자 계정이 만들어지며, 비밀번호는 영문과 숫자를 포함해 8자 이상이어야 합니다.",
          "`octop run`을 실행하고 [http://127.0.0.1:8088](http://127.0.0.1:8088)을 엽니다.",
          "모델 설정에서 Ollama 프리셋을 선택합니다. API 키는 필요 없습니다.",
          "상시 실행하려면 `octop service start`를 실행합니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Octop"
        ],
        "rows": [
          {
            "항목": "버전",
            "Octop": "1.0.4b1"
          },
          {
            "항목": "최근 업데이트",
            "Octop": "2026년 12월 31일"
          },
          {
            "항목": "라이선스",
            "Octop": "MIT"
          },
          {
            "항목": "플랫폼",
            "Octop": "Windows, macOS, Linux, Docker, pip, NAS"
          },
          {
            "항목": "로컬 모델",
            "Octop": "Ollama(로컬) 또는 클라우드 제공업체"
          },
          {
            "항목": "가격",
            "Octop": "무료"
          },
          {
            "항목": "회사",
            "Octop": "GitHub의 TencentCloud 조직(이용약관은 중국 본토 법률 적용)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Octop가 하는 일",
        "content": [
          "**Octop은 사용자마다 \"전문가\"라는 전문 에이전트를 여러 개 운영할 수 있는 자체 호스팅 어시스턴트 플랫폼입니다.** README에 따르면 하나의 프로세스가 대시보드, 명령줄 도구, 채팅 채널, 예약 작업을 모두 처리하며, 데이터는 기본적으로 SQLite로 `~/.octop/` 폴더에 저장됩니다.",
          "전문가는 각자 메모리를 갖고, 내 문서를 대상으로 한 지식 베이스, 헤드리스 브라우저 세션, 터미널, MCP 커넥터, 플러그인을 쓸 수 있습니다. README에는 원격 데스크톱 제어, ACP를 통한 코딩 에이전트 위임, 전문가 라이브러리도 나옵니다. 채널에는 Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack, WhatsApp이 있습니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "모델과 로컬 설정",
        "content": [
          "**설치 후 설정 마법사(`octop init`)를 실행하고, http://127.0.0.1:8088 에서 대시보드를 열어 설정에서 제공업체를 추가합니다. 로컬 모델은 Ollama 프리셋을 선택합니다.**"
        ],
        "columns": [
          "모델 출처",
          "자료의 설명"
        ],
        "rows": [
          {
            "모델 출처": "Ollama(로컬)",
            "자료의 설명": "로컬 기본 URL을 쓰고 API 키가 필요 없는 프리셋. 모델 다운로드 폴더를 지정할 수 있으며, 가이드는 개인정보 보호가 중요하거나 오프라인인 환경에 적합하다고 설명"
          },
          {
            "모델 출처": "클라우드 제공업체",
            "자료의 설명": "OpenAI 호환, Anthropic, AWS Bedrock, DashScope, DeepSeek, Zhipu, Kimi 프리셋 또는 사용자 지정 엔드포인트"
          },
          {
            "모델 출처": "로컬 임베딩",
            "자료의 설명": "선택 사항인 로컬 임베딩 모델 다운로드(`octop[local-embedding]`). README에 따르면 채팅 모델이 아님"
          },
          {
            "모델 출처": "하드웨어",
            "자료의 설명": "최신 멀티코어 CPU와 수 GB의 RAM, 모델과 임베딩 캐시용 공간. GPU 요구 사항은 밝히지 않음"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**내 전문가와 대화.** 웹 대시보드나 연결한 채팅 앱에서 사용합니다.",
          "**문서에 질문.** 파일이나 공개 웹 페이지를 지식 베이스에 추가해 검색합니다.",
          "**작업 예약.** 에이전트가 반복 작업을 실행할 수 있습니다.",
          "**편집기에서 사용.** `octop acp --agent main`은 Zed, OpenCode 같은 도구용 ACP 서버를 시작합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**이전 터미널에서 `octop` 실행.** README는 설치 후 새 터미널을 열거나 셸을 다시 불러오라고 안내합니다.",
          "**데스크톱 앱에 모든 확장이 있다고 생각하기.** 설치 파일에는 브라우저 확장만 포함되며, 데스크톱 제어·OCR·로컬 임베딩은 Docker `-full` 이미지에 있습니다.",
          "**로컬 임베딩 모델을 채팅 모델로 여기기.** 채팅 모델이 아니므로 Ollama나 클라우드 제공업체를 사용하세요.",
          "**민감한 주제에 기본 웹 검색 켜 두기.** 개인정보 처리방침에 따르면 교체하거나 끄지 않는 한 키워드가 공개 검색 서비스로 전송됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침에 따르면 자체 호스팅한 Octop 인스턴스는 대화와 파일을 사용자 환경에 보관합니다. 방침은 데이터가 밖으로 나가는 경우도 함께 밝힙니다.**"
        ],
        "items": [
          "개인정보 처리방침(중국어로 확인)은 자체 호스팅 인스턴스에서 생성된 데이터는 운영자가 관리하며, 소프트웨어가 기본적으로 프로젝트 쪽으로 데이터를 되보내지 않는다고 밝힙니다.",
          "같은 방침은 웹 검색을 켜고 별도의 검색 API를 설정하지 않으면 검색 키워드가 공개 검색 엔드포인트로 전송된다고 밝힙니다. 관리자는 이를 끄거나 다른 것으로 교체할 수 있습니다.",
          "프롬프트와 필요한 맥락은 사용자가 설정한 외부 모델 제공업체, MCP 커넥터, 플러그인으로 전달되며 각자의 약관이 적용됩니다. Ollama로 로컬에서 서비스하는 모델에는 외부 제공업체가 필요 없습니다.",
          "보조 데스크톱 클라이언트 OctopPet에 대해 방침은 기기 식별자, 사용 통계, 충돌 보고서를 수집하지 않는다고 밝힙니다. 또한 프로젝트 웹사이트가 Tencent의 성능 모니터링 구성 요소를 쓸 수 있다고 밝힙니다.",
          "데스크톱 README에 따르면 설치 파일은 서명과 공증이 되어 있지 않습니다. 읽어 본 코드 일부에서는 Tencent Cloud CLS로의 트레이스 내보내기를 환경 변수로 직접 켜야 합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Octop와 대안 비교",
        "content": [
          "이들도 직접 호스팅할 수 있는 개인용 어시스턴트와 에이전트 앱입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Octop",
            "이럴 때 선택": "사용자별 여러 에이전트, 웹 대시보드, 많은 채팅 채널을 하나의 자체 호스팅 앱에서 쓰고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "이럴 때 선택": "내장 로컬 런타임과 장기 메모리를 갖춘 개인 어시스턴트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "이럴 때 선택": "영구 메모리를 갖고 스스로 개선하는 개인 에이전트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "이럴 때 선택": "채팅 앱과 연결되는 오픈소스 개인 에이전트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[LobsterAI](/ko/power-local-llm/lobsterai-review)",
            "이럴 때 선택": "파일과 Office 문서를 다루는 데스크톱 에이전트가 필요할 때",
            "가격": "앱은 무료, 내장 모델은 크레딧 사용"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Octop은 무료인가요?",
            "a": "코드는 MIT 라이선스로 무료입니다. 클라우드 모델 제공업체를 쓰면 요금이 별도로 청구되며, Ollama 모델은 내 하드웨어에서 실행됩니다."
          },
          {
            "q": "어떤 채팅 앱을 지원하나요?",
            "a": "README에는 Feishu, DingTalk, QQ, WeChat, WeCom, Telegram, Discord, Slack, WhatsApp 등이 나옵니다. KakaoTalk은 기재되어 있지 않습니다."
          },
          {
            "q": "데스크톱 앱이 있나요?",
            "a": "네. 릴리스에 macOS, Windows, Linux용 설치 파일이 있지만, 데스크톱 README에 따르면 서명과 공증이 되어 있지 않습니다."
          },
          {
            "q": "MCP를 지원하나요?",
            "a": "네. README에는 OAuth와 MCP 게이트웨이를 쓰는 커넥터가 설명되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Octop은 사용자마다 여러 에이전트, 웹 대시보드, 채팅 앱 채널, Ollama를 통한 로컬 모델 경로를 갖춘 자체 호스팅 어시스턴트를 원하는 가정과 소규모 팀에 맞습니다.",
          "유의할 점: 데스크톱 README에 따르면 설치 파일에 서명이 없고, 개인정보 처리방침에 따르면 기본 웹 검색이 검색 키워드를 공개 서비스로 보내며, 법적 문서는 중국어이고 중국 본토 법률을 적용합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/TencentCloud/Octop#readme) — 기능, 설치 방법, 포트.",
          "[사용자 가이드](https://github.com/TencentCloud/Octop/blob/main/docs/user-guide.md) — 모델 제공업체와 Ollama 프리셋.",
          "[데스크톱 README](https://github.com/TencentCloud/Octop/blob/main/desktop/README.md) — 설치 파일과 서명 상태.",
          "[개인정보 처리방침](https://octop.cloud/legal/privacy) — 데이터 경계(중국어).",
          "[이용약관](https://octop.cloud/legal/terms) — 준거법(중국어).",
          "[릴리스](https://github.com/TencentCloud/Octop/releases) — 버전 1.0.4b1와 설치 파일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[QwenPaw 리뷰](/ko/power-local-llm/qwenpaw-review) — 내장 로컬 런타임을 갖춘 개인 어시스턴트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Octop이 로컬 모델에 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
