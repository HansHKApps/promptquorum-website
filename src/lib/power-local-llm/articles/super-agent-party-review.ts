// Super Agent Party Review: open-source AI desktop companion (3D avatar, task agents, computer control, chat-app and stream bots), local models via Ollama or cloud providers
// Slug: super-agent-party-review
// Facts read 2026-12-23 from the heshengtao/super-agent-party README, the GitHub API and releases, agentparty.top and its privacy policy. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest commit 2026-10-27, 57 days before 2026-12-23; latest release v0.4.3 on 2026-08-23).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/super-agent-party-review-hero-en.webp",
    "title": "Super Agent Party Review: Self-Hosted AI Desktop Companion with Local Model Support",
    "seoTitle": "Super Agent Party Review: AI Desktop Companion, Ollama",
    "intro": "Super Agent Party is an open-source AI desktop companion with a customizable 3D avatar, a background task center, computer control, an AI browser and bots for chat apps and live streams. It connects to local engines such as Ollama or to cloud providers. This review covers installation, models, data handling and alternatives.",
    "metaDescription": "Super Agent Party is an AGPL-3.0 AI desktop companion with VRM avatars, task agents, MCP, chat-app and stream bots. Works with Ollama or cloud models.",
    "twitterDescription": "Super Agent Party review: an open-source AI desktop companion with avatars, agents and bots; Ollama or cloud models. Sources checked, not hands-on tested.",
    "audience": "Tinkerers who want a self-hosted AI companion that can also act as an agent and run chat-app or stream bots, and who accept that it can control the computer.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "super agent party review",
    "targetKeywords": [
      "super agent party review",
      "super agent party ollama",
      "ai desktop companion",
      "self-hosted ai vtuber agent",
      "super agent party mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Super Agent Party is a free, AGPL-3.0-licensed AI desktop companion that adds a 3D avatar, background agents, computer control and chat-app bots, and it can connect to local engines such as Ollama as well as cloud providers.** The latest release is v0.4.3 from 23 August 2026. This review is based on the repository, its README and the project website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Super Agent Party work with local models?",
        "answer": "Yes, according to the README, which lists support for local deployment engine interfaces such as Ollama as well as cloud provider interfaces. The project says all models are optional, so you choose where inference runs.",
        "bullets": [
          "Free under AGPL-3.0; closed-source commercial use needs a separate licence from the maintainer, per the README.",
          "Desktop installers for Windows, macOS (Apple silicon only) and Linux, plus a Docker image.",
          "The README warns against using it on banking, payment or highly confidential pages."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Super Agent Party",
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
        "label": "Models and Local Setup",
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
            "text": "Super Agent Party is an open-source AI companion app that combines a 3D desktop avatar with task agents, computer control, chat-app bots and live-stream bots."
          },
          {
            "type": "plain-terms",
            "text": "You install a desktop app or a Docker container, add one or more model providers, and then talk to a customizable character that can also run tasks in the background, browse the web and control your computer."
          }
        ],
        "items": [
          "Install: Windows installer or portable zip, macOS disk image (Apple silicon), Linux AppImage or a Docker image; building from source uses uv and npm.",
          "Models: the README names Ollama, Dify and OpenAI-style interfaces; the website tells you to bring your own keys for cloud providers.",
          "Features: VRM 3D avatars, a 2D talking-head mode, a VTube Studio link, a task center with MCP and Agent Skills, an AI browser and multi-character group chat with tavern character cards.",
          "Channels: bots for QQ, WeChat, Feishu, DingTalk, Telegram, Discord and Slack, and live-stream bots for Bilibili, YouTube and Twitch.",
          "Status: version 0.4.3 was released on 23 August 2026; the repository's latest commit is from 27 October 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Super Agent Party",
        "content": [
          "**Download the Windows installer, macOS disk image or Linux AppImage from the GitHub releases page, or run the Docker image and open the interface in your browser.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[agentparty.top](https://www.agentparty.top)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Super Agent Party: Privacy policy](https://www.agentparty.top/privacy-policy.html)"
          },
          {
            "Item": "Download (Windows, macOS, Linux)",
            "Link": "[Super Agent Party Releases](https://github.com/heshengtao/super-agent-party/releases)"
          },
          {
            "Item": "Docker image",
            "Link": "[ailm32442/super-agent-party](https://hub.docker.com/r/ailm32442/super-agent-party)"
          },
          {
            "Item": "Source code",
            "Link": "[Super Agent Party GitHub](https://github.com/heshengtao/super-agent-party)"
          }
        ],
        "note": "The README names Windows 10 or 11 or newer for the Windows builds, Apple silicon only for the macOS builds and AppImages for Linux x86_64 and arm64. On macOS it tells you to remove the download quarantine flag with a Terminal command (`xattr`) before the app runs; read any command before you run it. The Docker image serves the interface on port 3456. The README gives 2 CPU cores and 2 GB RAM as the minimum because every model is optional; the models you run decide the rest."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Super Agent Party"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Super Agent Party": "0.4.3"
          },
          {
            "Attribute": "Last updated",
            "Super Agent Party": "27 October 2026"
          },
          {
            "Attribute": "Licence",
            "Super Agent Party": "AGPL-3.0 (commercial licence on request)"
          },
          {
            "Attribute": "Platform",
            "Super Agent Party": "Windows, macOS (Apple silicon), Linux, Docker"
          },
          {
            "Attribute": "Local models",
            "Super Agent Party": "Ollama and other local engines (per the README)"
          },
          {
            "Attribute": "Price",
            "Super Agent Party": "Free (model usage billed by your provider)"
          },
          {
            "Attribute": "Company",
            "Super Agent Party": "Not stated (author: GitHub user heshengtao)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Super Agent Party Does",
        "content": [
          "**Super Agent Party is an AI companion platform: a desktop app with an animated character, a chat interface and a task center, connected to the language, vision and speech models you configure.** The README describes it as an AI desktop companion.",
          "The task center lets agents work in the background with MCP servers and Agent Skills. Computer control combines desktop vision with mouse, keyboard and terminal tools, and an AI browser gives agents their own browser. The README also lists code execution in a sandbox, ComfyUI control for image generation, a knowledge base and smart-home control.",
          "The companion side covers VRM 3D avatars with custom animations, a 2D talking-head mode, a link to VTube Studio for Live2D models, group chat with tavern character cards and long-term memory, and bots that deploy to QQ, WeChat, Feishu, DingTalk, Telegram, Discord and Slack or to Bilibili, YouTube and Twitch live streams. An extension system plus OpenAI-style and MCP interfaces let other software connect."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Models and Local Setup",
        "content": [
          "**Add a model provider in the settings: the README lists local engine interfaces such as Ollama and cloud interfaces such as OpenAI-style APIs, and says every model slot is optional.**"
        ],
        "columns": [
          "Provider",
          "What the sources say"
        ],
        "rows": [
          {
            "Provider": "Local engines (Ollama)",
            "What the sources say": "The README lists support for local deployment engine interfaces such as Ollama and Dify"
          },
          {
            "Provider": "Cloud providers",
            "What the sources say": "The website says to bring your own API keys for providers such as OpenAI, Anthropic and Google Gemini"
          },
          {
            "Provider": "Speech and vision",
            "What the sources say": "The README lists speech recognition, speech synthesis, vision and image-generation models as optional parts"
          },
          {
            "Provider": "Hardware",
            "What the sources say": "The README names 2 CPU cores and 2 GB RAM or more, and says the Docker version works on a 2-core, 2 GB cloud server when models are hosted elsewhere"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The README says Docker data is cached in a local folder and \"will not be uploaded anywhere\"; PromptQuorum did not verify this or inspect network traffic.** Prompts still go to whichever model provider you connect."
        ],
        "items": [
          "With Ollama or another local engine, inference can stay on your own machine; with a cloud provider, prompts go to that provider, and bot or stream messages pass through the platform you connect, such as Telegram, Discord or Bilibili.",
          "The software can control the mouse, keyboard, terminal and a browser. The README tells users not to use it on banking, payment or highly confidential pages and puts responsibility for misuse on the user; its shortcut commands include a read-only mode and a full-autonomy \"Yolo\" mode.",
          "The README says the optional Edge TTS engine is off by default and uses a third-party endpoint without a commercial licence, so commercial users should check the terms; it adds that the endpoint may stop working at any time.",
          "The README and the privacy policy read by PromptQuorum contain no statement about telemetry in the app; the policy covers the website only and says the site uses no analytics trackers. PromptQuorum found no company name, address or country."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Super Agent Party vs. Alternatives",
        "content": [
          "These are also AI companions or agents you run yourself."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Super Agent Party",
            "Pick it when": "You want an avatar companion that also runs agents, chat-app bots and stream bots",
            "Price": "Free"
          },
          {
            "Tool": "[AIRI](/power-local-llm/airi-review)",
            "Pick it when": "You want a companion with voice chat and Live2D or VRM characters",
            "Price": "Free"
          },
          {
            "Tool": "[Open-LLM-VTuber](/power-local-llm/open-llm-vtuber-review)",
            "Pick it when": "You want a voice chat companion with a Live2D avatar that you host yourself",
            "Price": "Free"
          },
          {
            "Tool": "[SillyTavern](/local-llms/sillytavern-review)",
            "Pick it when": "You want roleplay and character chat with lorebooks",
            "Price": "Free"
          },
          {
            "Tool": "[QwenPaw](/power-local-llm/qwenpaw-review)",
            "Pick it when": "You want a personal assistant with long-term memory, skills and chat-app channels",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Super Agent Party free?",
            "a": "The software is open source under AGPL-3.0 and free to run. The README says closed-source commercial use needs a commercial licence from the project administrator, and model usage is billed by the provider you connect."
          },
          {
            "q": "Does it run on an Intel Mac?",
            "a": "The README says the macOS builds currently support Apple silicon (M chips) only."
          },
          {
            "q": "Can I use it in a browser?",
            "a": "The Docker image serves the interface on port 3456 for use in a browser; the README notes that in this version the desktop pet can only be viewed through a browser."
          },
          {
            "q": "Does it have an API?",
            "a": "Yes. The README describes an OpenAI-compatible endpoint and an MCP endpoint on the local server, so other tools can call it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Super Agent Party suits tinkerers who want a self-hosted AI companion with a 3D avatar that can also run agents, chat-app bots and live-stream bots on Ollama or cloud models.",
          "The reservations: it can control the computer and a browser, the README warns against using it on sensitive pages, the latest release is from 23 August 2026, PromptQuorum found no company or country on the website, and PromptQuorum did not test it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/heshengtao/super-agent-party#readme) — features, installation, hardware, licence and notices.",
          "[Website](https://www.agentparty.top) — positioning, downloads and platforms.",
          "[Privacy policy](https://www.agentparty.top/privacy-policy.html) — how the website handles data.",
          "[Releases](https://github.com/heshengtao/super-agent-party/releases) — version 0.4.3 and installer files."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AIRI Review](/power-local-llm/airi-review) — a companion with voice chat and character models.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime Super Agent Party can use.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/super-agent-party-review-hero-de.webp",
    "title": "Super Agent Party Test: Selbst gehosteter KI-Desktop-Begleiter mit Unterstützung für lokale Modelle",
    "seoTitle": "Super Agent Party Test: KI-Desktop-Begleiter, Ollama",
    "intro": "Super Agent Party ist ein quelloffener KI-Desktop-Begleiter mit anpassbarem 3D-Avatar, Aufgabenzentrale im Hintergrund, Computersteuerung, KI-Browser und Bots für Chat-Apps und Livestreams. Er lässt sich mit lokalen Engines wie Ollama oder mit Cloud-Anbietern verbinden. Dieser Test zeigt Installation, Modelle, Datenverarbeitung und Alternativen.",
    "metaDescription": "Super Agent Party: KI-Desktop-Begleiter (AGPL-3.0) mit VRM-Avataren, Aufgaben-Agenten, MCP, Chat- und Stream-Bots. Läuft mit Ollama oder Cloud-Modellen.",
    "twitterDescription": "Super Agent Party im Test: quelloffener KI-Desktop-Begleiter mit Avataren, Agenten und Bots; Ollama oder Cloud-Modelle. Quellen geprüft, nicht selbst getestet.",
    "audience": "Tüftler, die einen selbst gehosteten KI-Begleiter wollen, der auch als Agent arbeitet und Chat-App- oder Stream-Bots betreibt, und die akzeptieren, dass er den Computer steuern kann.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "super agent party review",
    "targetKeywords": [
      "super agent party test",
      "super agent party ollama",
      "ki desktop begleiter",
      "selbst gehosteter ki vtuber agent",
      "super agent party mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Super Agent Party ist ein kostenloser KI-Desktop-Begleiter unter AGPL-3.0, der einen 3D-Avatar, Hintergrund-Agenten, Computersteuerung und Chat-App-Bots mitbringt und sich mit lokalen Engines wie Ollama sowie mit Cloud-Anbietern verbinden lässt.** Das jüngste Release ist v0.4.3 vom 23. August 2026. Dieser Test stützt sich auf Repository, README und Projekt-Website, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Super Agent Party mit lokalen Modellen?",
        "answer": "Ja, laut README, das Schnittstellen zu lokalen Engines wie Ollama ebenso nennt wie Schnittstellen zu Cloud-Anbietern. Laut Projekt sind alle Modelle optional, Sie entscheiden also, wo die Inferenz läuft.",
        "bullets": [
          "Kostenlos unter AGPL-3.0; kommerzielle Closed-Source-Nutzung braucht laut README eine eigene Lizenz des Maintainers.",
          "Desktop-Installer für Windows, macOS (nur Apple Silicon) und Linux, dazu ein Docker-Image.",
          "Das README warnt davor, die Software auf Banking-, Zahlungs- oder hochvertraulichen Seiten einzusetzen."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Super Agent Party holen",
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
        "label": "Modelle und lokale Einrichtung",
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
            "text": "Super Agent Party ist eine quelloffene KI-Begleiter-App, die einen 3D-Desktop-Avatar mit Aufgaben-Agenten, Computersteuerung, Chat-App-Bots und Livestream-Bots verbindet."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren eine Desktop-App oder einen Docker-Container, tragen einen oder mehrere Modellanbieter ein und sprechen dann mit einer anpassbaren Figur, die im Hintergrund auch Aufgaben erledigt, im Web surft und Ihren Computer steuert."
          }
        ],
        "items": [
          "Installation: Windows-Installer oder portables Zip, macOS-Disk-Image (Apple Silicon), Linux-AppImage oder Docker-Image; der Build aus dem Quellcode nutzt uv und npm.",
          "Modelle: Das README nennt Ollama, Dify und OpenAI-artige Schnittstellen; laut Website bringen Sie für Cloud-Anbieter eigene Schlüssel mit.",
          "Funktionen: VRM-3D-Avatare, ein 2D-Sprechkopf-Modus, eine Anbindung an VTube Studio, eine Aufgabenzentrale mit MCP und Agent Skills, ein KI-Browser und Gruppenchat mit mehreren Figuren und Tavern-Charakterkarten.",
          "Kanäle: Bots für QQ, WeChat, Feishu, DingTalk, Telegram, Discord und Slack sowie Livestream-Bots für Bilibili, YouTube und Twitch.",
          "Stand: Version 0.4.3 erschien am 23. August 2026; der jüngste Commit im Repository stammt vom 27. Oktober 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Super Agent Party herunterladen",
        "content": [
          "**Laden Sie den Windows-Installer, das macOS-Disk-Image oder das Linux-AppImage von der GitHub-Release-Seite oder starten Sie das Docker-Image und öffnen Sie die Oberfläche im Browser.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[agentparty.top](https://www.agentparty.top)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Super Agent Party: Datenschutzerklärung](https://www.agentparty.top/privacy-policy.html)"
          },
          {
            "Angebot": "Download (Windows, macOS, Linux)",
            "Link": "[Super Agent Party Releases](https://github.com/heshengtao/super-agent-party/releases)"
          },
          {
            "Angebot": "Docker-Image",
            "Link": "[ailm32442/super-agent-party](https://hub.docker.com/r/ailm32442/super-agent-party)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Super Agent Party GitHub](https://github.com/heshengtao/super-agent-party)"
          }
        ],
        "note": "Das README nennt für die Windows-Builds Windows 10 oder 11 oder neuer, für die macOS-Builds nur Apple Silicon und für Linux AppImages für x86_64 und arm64. Unter macOS sollen Sie vor dem Start das Download-Quarantäne-Flag mit einem Terminal-Befehl (`xattr`) entfernen; lesen Sie jeden Befehl, bevor Sie ihn ausführen. Das Docker-Image stellt die Oberfläche auf Port 3456 bereit. Als Minimum nennt das README 2 CPU-Kerne und 2 GB RAM, weil jedes Modell optional ist; die Modelle, die Sie betreiben, bestimmen den Rest."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Super Agent Party"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Super Agent Party": "0.4.3"
          },
          {
            "Merkmal": "Letztes Update",
            "Super Agent Party": "27. Oktober 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Super Agent Party": "AGPL-3.0 (kommerzielle Lizenz auf Anfrage)"
          },
          {
            "Merkmal": "Plattform",
            "Super Agent Party": "Windows, macOS (Apple Silicon), Linux, Docker"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Super Agent Party": "Ollama und andere lokale Engines (laut README)"
          },
          {
            "Merkmal": "Preis",
            "Super Agent Party": "Kostenlos (Modellnutzung beim Anbieter)"
          },
          {
            "Merkmal": "Firma",
            "Super Agent Party": "Nicht genannt (Autor: GitHub-Nutzer heshengtao)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Super Agent Party macht",
        "content": [
          "**Super Agent Party ist eine KI-Begleiter-Plattform: eine Desktop-App mit animierter Figur, Chat-Oberfläche und Aufgabenzentrale, verbunden mit den Sprach-, Bild- und Sprachmodellen, die Sie einrichten.** Das README beschreibt sie als KI-Desktop-Begleiter.",
          "In der Aufgabenzentrale arbeiten Agenten im Hintergrund mit MCP-Servern und Agent Skills. Die Computersteuerung verbindet Desktop-Bilderkennung mit Maus-, Tastatur- und Terminal-Werkzeugen, und ein KI-Browser gibt Agenten einen eigenen Browser. Außerdem nennt das README Codeausführung in einer Sandbox, ComfyUI-Steuerung für die Bilderzeugung, eine Wissensbasis und Smart-Home-Steuerung.",
          "Auf der Begleiter-Seite gibt es VRM-3D-Avatare mit eigenen Animationen, einen 2D-Sprechkopf-Modus, eine Anbindung an VTube Studio für Live2D-Modelle, Gruppenchats mit Tavern-Charakterkarten und Langzeitgedächtnis sowie Bots, die in QQ, WeChat, Feishu, DingTalk, Telegram, Discord und Slack oder in Livestreams auf Bilibili, YouTube und Twitch laufen. Ein Erweiterungssystem sowie OpenAI-artige und MCP-Schnittstellen erlauben die Anbindung anderer Software."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelle und lokale Einrichtung",
        "content": [
          "**Tragen Sie in den Einstellungen einen Modellanbieter ein: Das README nennt Schnittstellen zu lokalen Engines wie Ollama und zu Cloud-Diensten wie OpenAI-artigen APIs und sagt, jeder Modellplatz sei optional.**"
        ],
        "columns": [
          "Anbieter",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Anbieter": "Lokale Engines (Ollama)",
            "Das sagen die Quellen": "Das README nennt Unterstützung für Schnittstellen lokaler Engines wie Ollama und Dify"
          },
          {
            "Anbieter": "Cloud-Anbieter",
            "Das sagen die Quellen": "Laut Website bringen Sie eigene API-Schlüssel für Anbieter wie OpenAI, Anthropic und Google Gemini mit"
          },
          {
            "Anbieter": "Sprache und Bild",
            "Das sagen die Quellen": "Das README führt Modelle für Spracherkennung, Sprachsynthese, Bildverständnis und Bilderzeugung als optionale Bausteine auf"
          },
          {
            "Anbieter": "Hardware",
            "Das sagen die Quellen": "Das README nennt 2 CPU-Kerne und 2 GB RAM oder mehr und sagt, die Docker-Version laufe auf einem Cloud-Server mit 2 Kernen und 2 GB, wenn die Modelle woanders gehostet werden"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut README werden Docker-Daten in einem lokalen Ordner zwischengespeichert und „nirgendwohin hochgeladen“; PromptQuorum hat das nicht überprüft und den Datenverkehr nicht untersucht.** Prompts gehen weiterhin an den Modellanbieter, den Sie anbinden."
        ],
        "items": [
          "Mit Ollama oder einer anderen lokalen Engine kann die Inferenz auf Ihrem eigenen Rechner bleiben; bei einem Cloud-Anbieter gehen Prompts an diesen Anbieter, und Bot- oder Stream-Nachrichten laufen über die angebundene Plattform wie Telegram, Discord oder Bilibili.",
          "Die Software kann Maus, Tastatur, Terminal und einen Browser steuern. Das README rät davon ab, sie auf Banking-, Zahlungs- oder hochvertraulichen Seiten zu nutzen, und legt die Verantwortung für Missbrauch auf die Nutzer; zu den Kurzbefehlen gehören ein Nur-Lesen-Modus und ein Modus mit voller Autonomie („Yolo“).",
          "Laut README ist die optionale Edge-TTS-Engine standardmäßig aus und nutzt einen Drittanbieter-Endpunkt ohne kommerzielle Lizenz, daher sollten gewerbliche Nutzer die Bedingungen prüfen; der Endpunkt könne jederzeit ausfallen.",
          "README und Datenschutzerklärung, die PromptQuorum gelesen hat, enthalten keine Aussage zu Telemetrie in der App; die Erklärung betrifft nur die Website und sagt, die Seite nutze keine Analyse-Tracker. PromptQuorum fand weder Firmenname noch Adresse noch Land."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Super Agent Party im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge sind KI-Begleiter oder Agenten zum Selbstbetrieb."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Super Agent Party",
            "Sinnvoll, wenn": "Sie wollen einen Avatar-Begleiter, der zugleich Agenten, Chat-App-Bots und Stream-Bots betreibt",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[AIRI](/de/power-local-llm/airi-review)",
            "Sinnvoll, wenn": "Sie wollen einen Begleiter mit Sprachchat und Live2D- oder VRM-Figuren",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Open-LLM-VTuber](/de/power-local-llm/open-llm-vtuber-review)",
            "Sinnvoll, wenn": "Sie wollen einen Sprachchat-Begleiter mit Live2D-Avatar, den Sie selbst hosten",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[SillyTavern](/de/local-llms/sillytavern-review)",
            "Sinnvoll, wenn": "Sie wollen Rollenspiel und Figurenchat mit Lorebooks",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            "Sinnvoll, wenn": "Sie wollen einen persönlichen Assistenten mit Langzeitgedächtnis, Skills und Chat-App-Kanälen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Super Agent Party kostenlos?",
            "a": "Die Software ist quelloffen unter AGPL-3.0 und kostenlos zu betreiben. Laut README braucht kommerzielle Closed-Source-Nutzung eine kommerzielle Lizenz des Projektverwalters, und die Modellnutzung rechnet der angebundene Anbieter ab."
          },
          {
            "q": "Läuft es auf einem Intel-Mac?",
            "a": "Laut README unterstützen die macOS-Builds derzeit nur Apple Silicon (M-Chips)."
          },
          {
            "q": "Kann ich es im Browser nutzen?",
            "a": "Das Docker-Image stellt die Oberfläche auf Port 3456 für den Browser bereit; das README merkt an, dass der Desktop-Begleiter in dieser Version nur über einen Browser sichtbar ist."
          },
          {
            "q": "Gibt es eine API?",
            "a": "Ja. Das README beschreibt einen OpenAI-kompatiblen Endpunkt und einen MCP-Endpunkt auf dem lokalen Server, sodass andere Werkzeuge ihn aufrufen können."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Super Agent Party eignet sich für Tüftler, die einen selbst gehosteten KI-Begleiter mit 3D-Avatar wollen, der zugleich Agenten, Chat-App-Bots und Livestream-Bots auf Ollama oder Cloud-Modellen betreibt.",
          "Die Vorbehalte: Er kann den Computer und einen Browser steuern, das README warnt vor dem Einsatz auf sensiblen Seiten, das jüngste Release stammt vom 23. August 2026, PromptQuorum fand auf der Website weder Firma noch Land, und PromptQuorum hat die Software nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/heshengtao/super-agent-party#readme) — Funktionen, Installation, Hardware, Lizenz und Hinweise.",
          "[Website](https://www.agentparty.top) — Positionierung, Downloads und Plattformen.",
          "[Datenschutzerklärung](https://www.agentparty.top/privacy-policy.html) — Datenverarbeitung auf der Website.",
          "[Releases](https://github.com/heshengtao/super-agent-party/releases) — Version 0.4.3 und Installationsdateien."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[AIRI Test](/de/power-local-llm/airi-review) — ein Begleiter mit Sprachchat und Figurenmodellen.",
          "[Ollama Test](/de/power-local-llm/ollama-review) — eine Laufzeit, die Super Agent Party nutzen kann.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/super-agent-party-review-hero-es.webp",
    "title": "Reseña de Super Agent Party: compañero de IA de escritorio autoalojado con modelos locales",
    "seoTitle": "Super Agent Party: reseña del compañero de IA, Ollama",
    "intro": "Super Agent Party es un compañero de IA de escritorio de código abierto con un avatar 3D personalizable, un centro de tareas en segundo plano, control del ordenador, un navegador con IA y bots para apps de chat y directos. Se conecta a motores locales como Ollama o a proveedores en la nube. Esta reseña cubre instalación, modelos, tratamiento de datos y alternativas.",
    "metaDescription": "Super Agent Party: compañero de IA de escritorio (AGPL-3.0) con avatares VRM, agentes, MCP y bots de chat y de directos. Funciona con Ollama o con la nube.",
    "twitterDescription": "Reseña de Super Agent Party: compañero de IA de escritorio de código abierto con avatares, agentes y bots; Ollama o nube. Fuentes revisadas, sin pruebas propias.",
    "audience": "Aficionados que quieren un compañero de IA autoalojado que también actúe como agente y ejecute bots de chat o de directos, y que aceptan que puede controlar el ordenador.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "super agent party review",
    "targetKeywords": [
      "reseña super agent party",
      "super agent party ollama",
      "compañero de ia de escritorio",
      "agente ia vtuber autoalojado",
      "super agent party mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Super Agent Party es un compañero de IA de escritorio gratuito con licencia AGPL-3.0 que añade un avatar 3D, agentes en segundo plano, control del ordenador y bots de chat, y puede conectarse a motores locales como Ollama y a proveedores en la nube.** La última versión es la v0.4.3 del 23 de agosto de 2026. Esta reseña se basa en el repositorio, su README y el sitio del proyecto, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Super Agent Party con modelos locales?",
        "answer": "Sí, según el README, que menciona compatibilidad con interfaces de motores locales como Ollama y con interfaces de proveedores en la nube. El proyecto dice que todos los modelos son opcionales, así que tú eliges dónde se ejecuta la inferencia.",
        "bullets": [
          "Gratis con AGPL-3.0; el uso comercial de código cerrado requiere una licencia aparte del mantenedor, según el README.",
          "Instaladores de escritorio para Windows, macOS (solo Apple silicon) y Linux, además de una imagen de Docker.",
          "El README advierte contra usarlo en páginas bancarias, de pagos o muy confidenciales."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir Super Agent Party",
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
        "label": "Modelos y configuración local",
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
            "text": "Super Agent Party es una app de compañero de IA de código abierto que combina un avatar 3D de escritorio con agentes de tareas, control del ordenador, bots de chat y bots de directos."
          },
          {
            "type": "plain-terms",
            "text": "Instalas una app de escritorio o un contenedor Docker, añades uno o varios proveedores de modelos y hablas con un personaje personalizable que además puede ejecutar tareas en segundo plano, navegar por la web y controlar tu ordenador."
          }
        ],
        "items": [
          "Instalación: instalador o zip portátil para Windows, imagen de disco para macOS (Apple silicon), AppImage para Linux o imagen de Docker; compilar desde el código usa uv y npm.",
          "Modelos: el README cita Ollama, Dify e interfaces al estilo OpenAI; el sitio dice que aportes tus propias claves para los proveedores en la nube.",
          "Funciones: avatares 3D VRM, un modo de cabeza parlante 2D, un enlace con VTube Studio, un centro de tareas con MCP y Agent Skills, un navegador con IA y chat grupal con varios personajes y tarjetas de personaje de taberna.",
          "Canales: bots para QQ, WeChat, Feishu, DingTalk, Telegram, Discord y Slack, y bots de directos para Bilibili, YouTube y Twitch.",
          "Estado: la versión 0.4.3 salió el 23 de agosto de 2026; el último commit del repositorio es del 27 de octubre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Super Agent Party",
        "content": [
          "**Descarga el instalador de Windows, la imagen de disco de macOS o el AppImage de Linux desde la página de releases de GitHub, o ejecuta la imagen de Docker y abre la interfaz en el navegador.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[agentparty.top](https://www.agentparty.top)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Super Agent Party: Política de privacidad](https://www.agentparty.top/privacy-policy.html)"
          },
          {
            "Elemento": "Descarga (Windows, macOS, Linux)",
            "Enlace": "[Super Agent Party Releases](https://github.com/heshengtao/super-agent-party/releases)"
          },
          {
            "Elemento": "Imagen de Docker",
            "Enlace": "[ailm32442/super-agent-party](https://hub.docker.com/r/ailm32442/super-agent-party)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Super Agent Party GitHub](https://github.com/heshengtao/super-agent-party)"
          }
        ],
        "note": "El README indica Windows 10 u 11 o posterior para las versiones de Windows, solo Apple silicon para las de macOS y AppImages para Linux x86_64 y arm64. En macOS pide quitar la marca de cuarentena de la descarga con un comando de Terminal (`xattr`) antes de abrir la app; lee cualquier comando antes de ejecutarlo. La imagen de Docker sirve la interfaz en el puerto 3456. El README da 2 núcleos de CPU y 2 GB de RAM como mínimo porque todos los modelos son opcionales; los modelos que ejecutes deciden el resto."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Super Agent Party"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Super Agent Party": "0.4.3"
          },
          {
            "Atributo": "Última actualización",
            "Super Agent Party": "27 de octubre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Super Agent Party": "AGPL-3.0 (licencia comercial bajo petición)"
          },
          {
            "Atributo": "Plataforma",
            "Super Agent Party": "Windows, macOS (Apple silicon), Linux, Docker"
          },
          {
            "Atributo": "Modelos locales",
            "Super Agent Party": "Ollama y otros motores locales (según el README)"
          },
          {
            "Atributo": "Precio",
            "Super Agent Party": "Gratis (el uso de modelos lo factura tu proveedor)"
          },
          {
            "Atributo": "Empresa",
            "Super Agent Party": "No se indica (autor: usuario de GitHub heshengtao)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Super Agent Party",
        "content": [
          "**Super Agent Party es una plataforma de compañero de IA: una app de escritorio con un personaje animado, una interfaz de chat y un centro de tareas, conectada a los modelos de lenguaje, visión y voz que configures.** El README la describe como un compañero de IA de escritorio.",
          "En el centro de tareas, los agentes trabajan en segundo plano con servidores MCP y Agent Skills. El control del ordenador combina visión del escritorio con herramientas de ratón, teclado y terminal, y un navegador con IA da a los agentes su propio navegador. El README también menciona ejecución de código en un sandbox, control de ComfyUI para generar imágenes, una base de conocimiento y control del hogar inteligente.",
          "En el lado del compañero hay avatares 3D VRM con animaciones propias, un modo de cabeza parlante 2D, un enlace con VTube Studio para modelos Live2D, chat grupal con tarjetas de personaje de taberna y memoria a largo plazo, y bots que se despliegan en QQ, WeChat, Feishu, DingTalk, Telegram, Discord y Slack o en directos de Bilibili, YouTube y Twitch. Un sistema de extensiones y las interfaces al estilo OpenAI y MCP permiten conectar otro software."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos y configuración local",
        "content": [
          "**Añade un proveedor de modelos en los ajustes: el README menciona interfaces de motores locales como Ollama e interfaces en la nube como las API al estilo OpenAI, y dice que cada ranura de modelo es opcional.**"
        ],
        "columns": [
          "Proveedor",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Proveedor": "Motores locales (Ollama)",
            "Lo que dicen las fuentes": "El README menciona compatibilidad con interfaces de motores locales como Ollama y Dify"
          },
          {
            "Proveedor": "Proveedores en la nube",
            "Lo que dicen las fuentes": "El sitio dice que aportes tus propias claves de API para proveedores como OpenAI, Anthropic y Google Gemini"
          },
          {
            "Proveedor": "Voz y visión",
            "Lo que dicen las fuentes": "El README lista modelos de reconocimiento y síntesis de voz, visión y generación de imágenes como piezas opcionales"
          },
          {
            "Proveedor": "Hardware",
            "Lo que dicen las fuentes": "El README indica 2 núcleos de CPU y 2 GB de RAM o más, y dice que la versión Docker funciona en un servidor en la nube de 2 núcleos y 2 GB cuando los modelos se alojan en otro sitio"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El README dice que los datos de Docker se guardan en una carpeta local y «no se subirán a ningún sitio»; PromptQuorum no lo verificó ni inspeccionó el tráfico de red.** Los prompts siguen yendo al proveedor de modelos que conectes."
        ],
        "items": [
          "Con Ollama u otro motor local, la inferencia puede quedarse en tu propio equipo; con un proveedor en la nube, los prompts van a ese proveedor, y los mensajes de bots o directos pasan por la plataforma que conectes, como Telegram, Discord o Bilibili.",
          "El software puede controlar el ratón, el teclado, el terminal y un navegador. El README indica no usarlo en páginas bancarias, de pagos o muy confidenciales y deja la responsabilidad del mal uso en el usuario; sus comandos de atajo incluyen un modo de solo lectura y un modo de plena autonomía («Yolo»).",
          "Según el README, el motor opcional Edge TTS viene desactivado por defecto y usa un endpoint de terceros sin licencia comercial, por lo que los usuarios comerciales deben revisar las condiciones; añade que el endpoint puede dejar de funcionar en cualquier momento.",
          "El README y la política de privacidad que leyó PromptQuorum no contienen ninguna declaración sobre telemetría en la app; la política solo cubre el sitio web y dice que no usa rastreadores de analítica. PromptQuorum no encontró nombre de empresa, dirección ni país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Super Agent Party frente a alternativas",
        "content": [
          "Estas también son herramientas de compañero de IA o agentes que ejecutas tú mismo."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Super Agent Party",
            "Elígela si": "Quieres un compañero con avatar que además ejecute agentes, bots de chat y bots de directos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[AIRI](/es/power-local-llm/airi-review)",
            "Elígela si": "Quieres un compañero con chat de voz y personajes Live2D o VRM",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Open-LLM-VTuber](/es/power-local-llm/open-llm-vtuber-review)",
            "Elígela si": "Quieres un compañero de chat de voz con avatar Live2D que alojas tú mismo",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[SillyTavern](/es/local-llms/sillytavern-review)",
            "Elígela si": "Quieres juego de rol y chat con personajes con lorebooks",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            "Elígela si": "Quieres un asistente personal con memoria a largo plazo, skills y canales de apps de chat",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Super Agent Party?",
            "a": "El software es de código abierto con AGPL-3.0 y gratuito de ejecutar. Según el README, el uso comercial de código cerrado requiere una licencia comercial del administrador del proyecto, y el uso de modelos lo factura el proveedor que conectes."
          },
          {
            "q": "¿Funciona en un Mac con Intel?",
            "a": "Según el README, las versiones de macOS solo admiten por ahora Apple silicon (chips M)."
          },
          {
            "q": "¿Puedo usarlo en el navegador?",
            "a": "La imagen de Docker sirve la interfaz en el puerto 3456 para usarla en el navegador; el README señala que en esta versión la mascota de escritorio solo se puede ver a través de un navegador."
          },
          {
            "q": "¿Tiene API?",
            "a": "Sí. El README describe un endpoint compatible con OpenAI y un endpoint MCP en el servidor local, así que otras herramientas pueden llamarlo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Super Agent Party encaja con aficionados que quieren un compañero de IA autoalojado con avatar 3D que además ejecute agentes, bots de chat y bots de directos con Ollama o modelos en la nube.",
          "Las reservas: puede controlar el ordenador y un navegador, el README advierte contra usarlo en páginas sensibles, la última versión es del 23 de agosto de 2026, PromptQuorum no encontró empresa ni país en el sitio web y PromptQuorum no lo probó."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/heshengtao/super-agent-party#readme) — funciones, instalación, hardware, licencia y avisos.",
          "[Sitio web](https://www.agentparty.top) — posicionamiento, descargas y plataformas.",
          "[Política de privacidad](https://www.agentparty.top/privacy-policy.html) — tratamiento de datos del sitio web.",
          "[Releases](https://github.com/heshengtao/super-agent-party/releases) — versión 0.4.3 y archivos de instalación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de AIRI](/es/power-local-llm/airi-review) — un compañero con chat de voz y modelos de personaje.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime que Super Agent Party puede usar.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/super-agent-party-review-hero-fr.webp",
    "title": "Test de Super Agent Party : compagnon IA de bureau auto-hébergé avec modèles locaux",
    "seoTitle": "Test de Super Agent Party : compagnon IA, Ollama",
    "intro": "Super Agent Party est un compagnon d’IA de bureau open source avec un avatar 3D personnalisable, un centre de tâches en arrière-plan, le contrôle de l’ordinateur, un navigateur IA et des bots pour applis de messagerie et lives. Il se connecte à des moteurs locaux comme Ollama ou à des fournisseurs cloud. Ce test couvre l’installation, les modèles, le traitement des données et les alternatives.",
    "metaDescription": "Super Agent Party : compagnon IA de bureau (AGPL-3.0) avec avatars VRM, agents de tâches, MCP et bots de messagerie et de live. Compatible Ollama ou cloud.",
    "twitterDescription": "Test de Super Agent Party : compagnon IA de bureau open source avec avatars, agents et bots ; Ollama ou cloud. Sources vérifiées, non testé en conditions réelles.",
    "audience": "Bricoleurs qui veulent un compagnon IA auto-hébergé pouvant aussi faire office d’agent et piloter des bots de messagerie ou de live, et qui acceptent qu’il puisse contrôler l’ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "super agent party review",
    "targetKeywords": [
      "test super agent party",
      "super agent party ollama",
      "compagnon ia de bureau",
      "agent ia vtuber auto-hébergé",
      "super agent party mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Super Agent Party est un compagnon d’IA de bureau gratuit, sous licence AGPL-3.0, qui ajoute un avatar 3D, des agents en arrière-plan, le contrôle de l’ordinateur et des bots de messagerie, et qui peut se connecter à des moteurs locaux comme Ollama ainsi qu’à des fournisseurs cloud.** La dernière version est la v0.4.3 du 23 août 2026. Ce test s’appuie sur le dépôt, son README et le site du projet, pas sur des essais personnels.",
    "quickAnswerTop": {
      "fr": {
        "question": "Super Agent Party fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui, d’après le README, qui mentionne la prise en charge d’interfaces de moteurs locaux comme Ollama et d’interfaces de fournisseurs cloud. Le projet indique que tous les modèles sont facultatifs : vous choisissez où l’inférence s’exécute.",
        "bullets": [
          "Gratuit sous AGPL-3.0 ; un usage commercial en code fermé exige une licence distincte du mainteneur, selon le README.",
          "Installateurs de bureau pour Windows, macOS (Apple silicon uniquement) et Linux, plus une image Docker.",
          "Le README déconseille de l’utiliser sur des pages bancaires, de paiement ou très confidentielles."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Super Agent Party",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et installation locale",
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
            "text": "Super Agent Party est une appli de compagnon IA open source qui associe un avatar 3D de bureau à des agents de tâches, au contrôle de l’ordinateur, à des bots de messagerie et à des bots de live."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez une appli de bureau ou un conteneur Docker, ajoutez un ou plusieurs fournisseurs de modèles, puis discutez avec un personnage personnalisable qui peut aussi exécuter des tâches en arrière-plan, naviguer sur le web et contrôler votre ordinateur."
          }
        ],
        "items": [
          "Installation : installateur ou zip portable pour Windows, image disque pour macOS (Apple silicon), AppImage pour Linux ou image Docker ; la compilation depuis les sources utilise uv et npm.",
          "Modèles : le README cite Ollama, Dify et des interfaces de type OpenAI ; le site indique d’apporter vos propres clés pour les fournisseurs cloud.",
          "Fonctions : avatars 3D VRM, un mode tête parlante 2D, un lien avec VTube Studio, un centre de tâches avec MCP et Agent Skills, un navigateur IA et une discussion de groupe multi-personnages avec cartes de personnage de taverne.",
          "Canaux : bots pour QQ, WeChat, Feishu, DingTalk, Telegram, Discord et Slack, et bots de live pour Bilibili, YouTube et Twitch.",
          "État : la version 0.4.3 est sortie le 23 août 2026 ; le dernier commit du dépôt date du 27 octobre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Super Agent Party",
        "content": [
          "**Téléchargez l’installateur Windows, l’image disque macOS ou l’AppImage Linux depuis la page des releases GitHub, ou lancez l’image Docker et ouvrez l’interface dans le navigateur.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[agentparty.top](https://www.agentparty.top)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Super Agent Party: Politique de confidentialité](https://www.agentparty.top/privacy-policy.html)"
          },
          {
            "Élément": "Téléchargement (Windows, macOS, Linux)",
            "Lien": "[Super Agent Party Releases](https://github.com/heshengtao/super-agent-party/releases)"
          },
          {
            "Élément": "Image Docker",
            "Lien": "[ailm32442/super-agent-party](https://hub.docker.com/r/ailm32442/super-agent-party)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Super Agent Party GitHub](https://github.com/heshengtao/super-agent-party)"
          }
        ],
        "note": "Le README indique Windows 10 ou 11 ou plus récent pour les builds Windows, Apple silicon uniquement pour les builds macOS et des AppImages pour Linux x86_64 et arm64. Sous macOS, il demande de retirer l’indicateur de quarantaine du téléchargement avec une commande Terminal (`xattr`) avant de lancer l’appli ; lisez toute commande avant de l’exécuter. L’image Docker sert l’interface sur le port 3456. Le README donne 2 cœurs de CPU et 2 Go de RAM comme minimum, car chaque modèle est facultatif ; les modèles que vous exécutez décident du reste."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Super Agent Party"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Super Agent Party": "0.4.3"
          },
          {
            "Critère": "Dernière mise à jour",
            "Super Agent Party": "27 octobre 2026"
          },
          {
            "Critère": "Licence",
            "Super Agent Party": "AGPL-3.0 (licence commerciale sur demande)"
          },
          {
            "Critère": "Plateforme",
            "Super Agent Party": "Windows, macOS (Apple silicon), Linux, Docker"
          },
          {
            "Critère": "Modèles locaux",
            "Super Agent Party": "Ollama et autres moteurs locaux (d’après le README)"
          },
          {
            "Critère": "Prix",
            "Super Agent Party": "Gratuit (usage des modèles facturé par votre fournisseur)"
          },
          {
            "Critère": "Société",
            "Super Agent Party": "Non indiquée (auteur : utilisateur GitHub heshengtao)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Super Agent Party",
        "content": [
          "**Super Agent Party est une plateforme de compagnon IA : une appli de bureau avec un personnage animé, une interface de discussion et un centre de tâches, reliée aux modèles de langage, de vision et de voix que vous configurez.** Le README la décrit comme un compagnon d’IA de bureau.",
          "Dans le centre de tâches, les agents travaillent en arrière-plan avec des serveurs MCP et des Agent Skills. Le contrôle de l’ordinateur associe la vision du bureau à des outils de souris, de clavier et de terminal, et un navigateur IA donne aux agents leur propre navigateur. Le README cite aussi l’exécution de code dans un bac à sable, le pilotage de ComfyUI pour générer des images, une base de connaissances et le contrôle de la maison connectée.",
          "Côté compagnon, on trouve des avatars 3D VRM avec animations personnalisées, un mode tête parlante 2D, un lien avec VTube Studio pour les modèles Live2D, des discussions de groupe avec cartes de personnage de taverne et mémoire à long terme, ainsi que des bots déployables sur QQ, WeChat, Feishu, DingTalk, Telegram, Discord et Slack ou sur des lives Bilibili, YouTube et Twitch. Un système d’extensions et des interfaces de type OpenAI et MCP permettent de connecter d’autres logiciels."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles et installation locale",
        "content": [
          "**Ajoutez un fournisseur de modèles dans les réglages : le README cite des interfaces de moteurs locaux comme Ollama et des interfaces cloud comme les API de type OpenAI, et précise que chaque emplacement de modèle est facultatif.**"
        ],
        "columns": [
          "Fournisseur",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Fournisseur": "Moteurs locaux (Ollama)",
            "Ce que disent les sources": "Le README cite la prise en charge d’interfaces de moteurs locaux comme Ollama et Dify"
          },
          {
            "Fournisseur": "Fournisseurs cloud",
            "Ce que disent les sources": "Le site indique d’apporter vos propres clés d’API pour des fournisseurs comme OpenAI, Anthropic et Google Gemini"
          },
          {
            "Fournisseur": "Voix et vision",
            "Ce que disent les sources": "Le README liste des modèles de reconnaissance et de synthèse vocales, de vision et de génération d’images comme éléments facultatifs"
          },
          {
            "Fournisseur": "Matériel",
            "Ce que disent les sources": "Le README indique 2 cœurs de CPU et 2 Go de RAM ou plus, et dit que la version Docker fonctionne sur un serveur cloud de 2 cœurs et 2 Go lorsque les modèles sont hébergés ailleurs"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le README, les données Docker sont conservées dans un dossier local et « ne seront téléversées nulle part » ; PromptQuorum ne l’a pas vérifié ni inspecté le trafic réseau.** Les prompts partent toujours vers le fournisseur de modèles que vous connectez."
        ],
        "items": [
          "Avec Ollama ou un autre moteur local, l’inférence peut rester sur votre machine ; avec un fournisseur cloud, les prompts partent chez ce fournisseur, et les messages de bots ou de lives transitent par la plateforme connectée, comme Telegram, Discord ou Bilibili.",
          "Le logiciel peut contrôler la souris, le clavier, le terminal et un navigateur. Le README déconseille de l’utiliser sur des pages bancaires, de paiement ou très confidentielles et reporte sur l’utilisateur la responsabilité d’un mauvais usage ; ses commandes rapides incluent un mode lecture seule et un mode d’autonomie complète (« Yolo »).",
          "Selon le README, le moteur facultatif Edge TTS est désactivé par défaut et utilise un point d’accès tiers sans licence commerciale ; les utilisateurs professionnels doivent donc vérifier les conditions, et le point d’accès peut cesser de fonctionner à tout moment.",
          "Le README et la politique de confidentialité lus par PromptQuorum ne contiennent aucune déclaration sur la télémétrie de l’appli ; la politique ne couvre que le site web et dit qu’il n’utilise pas de traceurs d’analyse. PromptQuorum n’a trouvé ni nom de société, ni adresse, ni pays."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Super Agent Party face aux alternatives",
        "content": [
          "Ces outils sont aussi des compagnons IA ou des agents que vous exécutez vous-même."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Super Agent Party",
            "À choisir si": "Vous voulez un compagnon à avatar qui exécute aussi des agents, des bots de messagerie et des bots de live",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[AIRI](/fr/power-local-llm/airi-review)",
            "À choisir si": "Vous voulez un compagnon avec chat vocal et personnages Live2D ou VRM",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Open-LLM-VTuber](/fr/power-local-llm/open-llm-vtuber-review)",
            "À choisir si": "Vous voulez un compagnon de chat vocal avec avatar Live2D que vous hébergez vous-même",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[SillyTavern](/fr/local-llms/sillytavern-review)",
            "À choisir si": "Vous voulez du jeu de rôle et du chat avec personnages et lorebooks",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "À choisir si": "Vous voulez un assistant personnel avec mémoire à long terme, skills et canaux de messagerie",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Super Agent Party est-il gratuit ?",
            "a": "Le logiciel est open source sous AGPL-3.0 et gratuit à exécuter. Selon le README, un usage commercial en code fermé exige une licence commerciale de l’administrateur du projet, et l’usage des modèles est facturé par le fournisseur que vous connectez."
          },
          {
            "q": "Fonctionne-t-il sur un Mac Intel ?",
            "a": "Selon le README, les builds macOS ne prennent pour l’instant en charge que Apple silicon (puces M)."
          },
          {
            "q": "Puis-je l’utiliser dans un navigateur ?",
            "a": "L’image Docker sert l’interface sur le port 3456 pour un usage dans le navigateur ; le README précise que, dans cette version, la mascotte de bureau ne peut être vue que via un navigateur."
          },
          {
            "q": "Propose-t-il une API ?",
            "a": "Oui. Le README décrit un point d’accès compatible OpenAI et un point d’accès MCP sur le serveur local, que d’autres outils peuvent appeler."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Super Agent Party convient aux bricoleurs qui veulent un compagnon IA auto-hébergé avec avatar 3D, capable aussi d’exécuter des agents, des bots de messagerie et des bots de live avec Ollama ou des modèles cloud.",
          "Les réserves : il peut contrôler l’ordinateur et un navigateur, le README déconseille de l’utiliser sur des pages sensibles, la dernière version date du 23 août 2026, PromptQuorum n’a trouvé ni société ni pays sur le site web, et PromptQuorum ne l’a pas testé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/heshengtao/super-agent-party#readme) — fonctions, installation, matériel, licence et avertissements.",
          "[Site web](https://www.agentparty.top) — positionnement, téléchargements et plateformes.",
          "[Politique de confidentialité](https://www.agentparty.top/privacy-policy.html) — traitement des données du site web.",
          "[Releases](https://github.com/heshengtao/super-agent-party/releases) — version 0.4.3 et fichiers d’installation."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’AIRI](/fr/power-local-llm/airi-review) — un compagnon avec chat vocal et modèles de personnages.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un runtime que Super Agent Party peut utiliser.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/super-agent-party-review-hero-ja.webp",
    "title": "Super Agent Partyレビュー：ローカルモデル対応のセルフホスト型AIデスクトップコンパニオン",
    "seoTitle": "Super Agent Partyレビュー：AIコンパニオンとOllama",
    "intro": "Super Agent Partyは、カスタマイズ可能な3Dアバター、バックグラウンドのタスクセンター、PC操作、AIブラウザ、チャットアプリ用・ライブ配信用のボットを備えたオープンソースのAIデスクトップコンパニオンです。Ollamaなどのローカルエンジンにもクラウドのプロバイダーにも接続できます。このレビューでは、導入、モデル、データの扱い、代替候補を扱います。",
    "metaDescription": "Super Agent PartyはAGPL-3.0のAIデスクトップコンパニオン。VRMアバター、タスクエージェント、MCP、チャット・配信ボットを備え、Ollamaやクラウドのモデルに対応。",
    "twitterDescription": "Super Agent Partyのレビュー：アバター、エージェント、ボットを備えたオープンソースのAIコンパニオン。Ollamaやクラウドに対応。出典を確認済みで、実機テストは未実施。",
    "audience": "エージェントとしても使え、チャットアプリや配信のボットも動かせるセルフホスト型のAIコンパニオンを求め、PCを操作できることを承知のうえで使う方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "super agent party review",
    "targetKeywords": [
      "Super Agent Party レビュー",
      "Super Agent Party Ollama",
      "AIデスクトップコンパニオン",
      "セルフホスト AI VTuber エージェント",
      "Super Agent Party MCP"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Super Agent Partyは、3Dアバター、バックグラウンドのエージェント、PC操作、チャットアプリ用ボットを加える、無料でAGPL-3.0ライセンスのAIデスクトップコンパニオンで、Ollamaなどのローカルエンジンにもクラウドのプロバイダーにも接続できます。** 最新リリースは2026年8月23日のv0.4.3です。このレビューはリポジトリ、README、プロジェクトのサイトに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Super Agent Partyはローカルモデルで使えますか？",
        "answer": "はい、READMEによれば、Ollamaなどのローカルエンジン向けインターフェースとクラウド事業者向けインターフェースの両方に対応します。プロジェクトはすべてのモデルが任意だとしているため、推論をどこで動かすかは利用者が選べます。",
        "bullets": [
          "AGPL-3.0で無料。READMEによると、クローズドソースでの商用利用にはメンテナーとの別ライセンスが必要です。",
          "Windows、macOS（Apple siliconのみ）、Linux向けのデスクトップ用インストーラーとDockerイメージがあります。",
          "READMEは、銀行・決済・機密性の高いページでの使用を避けるよう警告しています。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Super Agent Partyの入手",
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
        "label": "モデルとローカル設定",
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
            "text": "Super Agent Partyは、3Dのデスクトップアバターに、タスクエージェント、PC操作、チャットアプリ用ボット、ライブ配信用ボットを組み合わせたオープンソースのAIコンパニオンアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "デスクトップアプリまたはDockerコンテナを導入し、モデルのプロバイダーを1つ以上追加すると、カスタマイズできるキャラクターと会話でき、バックグラウンドでのタスク実行、Web閲覧、PC操作もさせられます。"
          }
        ],
        "items": [
          "導入：Windowsはインストーラーまたはポータブルzip、macOSはディスクイメージ（Apple silicon）、LinuxはAppImage、またはDockerイメージ。ソースからのビルドにはuvとnpmを使います。",
          "モデル：READMEにはOllama、Dify、OpenAI形式のインターフェースが挙がっており、クラウドのプロバイダーは自分のキーを用意するとサイトに書かれています。",
          "機能：VRMの3Dアバター、2Dのトーキングヘッドモード、VTube Studio連携、MCPとAgent Skillsに対応したタスクセンター、AIブラウザ、タバーンキャラクターカードを使った複数キャラのグループチャット。",
          "チャネル：QQ、WeChat、Feishu、DingTalk、Telegram、Discord、Slack用のボットと、Bilibili、YouTube、Twitch向けの配信ボット。",
          "状況：バージョン0.4.3は2026年8月23日に公開され、リポジトリの最新コミットは2026年10月27日のものです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Super Agent Partyの入手",
        "content": [
          "**GitHubのリリースページからWindowsインストーラー、macOSのディスクイメージ、LinuxのAppImageを入手するか、Dockerイメージを起動してブラウザでインターフェースを開きます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[agentparty.top](https://www.agentparty.top)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Super Agent Party: プライバシーポリシー](https://www.agentparty.top/privacy-policy.html)"
          },
          {
            "項目": "ダウンロード（Windows、macOS、Linux）",
            "リンク": "[Super Agent Party リリース](https://github.com/heshengtao/super-agent-party/releases)"
          },
          {
            "項目": "Dockerイメージ",
            "リンク": "[ailm32442/super-agent-party](https://hub.docker.com/r/ailm32442/super-agent-party)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Super Agent Party GitHub](https://github.com/heshengtao/super-agent-party)"
          }
        ],
        "note": "READMEは、Windows版にWindows 10または11以降、macOS版にApple siliconのみ、Linuxにはx86_64とarm64のAppImageを挙げています。macOSでは、アプリを動かす前にターミナルのコマンド（`xattr`）でダウンロード時の隔離フラグを外すよう案内されています。どのコマンドも実行前に内容を確認してください。Dockerイメージはポート3456でインターフェースを提供します。READMEはすべてのモデルが任意であるため、最小要件としてCPU 2コアとRAM 2 GBを挙げており、残りは動かすモデルで決まります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Super Agent Party"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Super Agent Party": "0.4.3"
          },
          {
            "項目": "最終更新",
            "Super Agent Party": "2026年10月27日"
          },
          {
            "項目": "ライセンス",
            "Super Agent Party": "AGPL-3.0（商用ライセンスは要問い合わせ）"
          },
          {
            "項目": "対応環境",
            "Super Agent Party": "Windows、macOS（Apple silicon）、Linux、Docker"
          },
          {
            "項目": "ローカルモデル",
            "Super Agent Party": "Ollamaなどのローカルエンジン（READMEによる）"
          },
          {
            "項目": "料金",
            "Super Agent Party": "無料（モデルの利用料はプロバイダーが請求）"
          },
          {
            "項目": "運営会社",
            "Super Agent Party": "記載なし（作者：GitHubユーザーheshengtao）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Super Agent Partyができること",
        "content": [
          "**Super Agent Partyは、アニメーションするキャラクター、チャット画面、タスクセンターを備え、設定した言語・画像・音声のモデルにつなぐデスクトップアプリ型のAIコンパニオン基盤です。** READMEはこれをAIデスクトップコンパニオンと説明しています。",
          "タスクセンターでは、エージェントがMCPサーバーとAgent Skillsを使ってバックグラウンドで作業します。PC操作はデスクトップの画面認識とマウス・キーボード・ターミナルのツールを組み合わせ、AIブラウザはエージェントに専用のブラウザを与えます。READMEにはサンドボックス内でのコード実行、画像生成のためのComfyUI操作、ナレッジベース、スマートホーム制御も挙がっています。",
          "コンパニオン側には、独自アニメーションに対応したVRMの3Dアバター、2Dのトーキングヘッドモード、Live2Dモデル用のVTube Studio連携、タバーンキャラクターカードと長期記憶を使ったグループチャットがあり、QQ、WeChat、Feishu、DingTalk、Telegram、Discord、Slack、またはBilibili、YouTube、Twitchのライブ配信にボットを展開できます。拡張システムとOpenAI形式・MCPのインターフェースにより、ほかのソフトからも接続できます。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "モデルとローカル設定",
        "content": [
          "**設定でモデルのプロバイダーを追加します。READMEにはOllamaなどのローカルエンジン用インターフェースとOpenAI形式のAPIなどクラウド用インターフェースが挙がっており、各モデル枠は任意だと書かれています。**"
        ],
        "columns": [
          "プロバイダー",
          "資料の記載"
        ],
        "rows": [
          {
            "プロバイダー": "ローカルエンジン（Ollama）",
            "資料の記載": "READMEには、OllamaやDifyなどのローカルエンジン用インターフェースへの対応が挙がっています"
          },
          {
            "プロバイダー": "クラウドのプロバイダー",
            "資料の記載": "OpenAI、Anthropic、Google Geminiなどは自分のAPIキーを用意するとサイトに書かれています"
          },
          {
            "プロバイダー": "音声と画像",
            "資料の記載": "READMEは、音声認識、音声合成、画像認識、画像生成のモデルを任意の要素として挙げています"
          },
          {
            "プロバイダー": "ハードウェア",
            "資料の記載": "READMEはCPU 2コア、RAM 2 GB以上を挙げ、モデルを別の場所で動かす場合は2コア・2 GBのクラウドサーバーでDocker版が動くと述べています"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**READMEによると、Dockerのデータはローカルフォルダーに保存され「どこにもアップロードされません」。PromptQuorumはこれを検証しておらず、ネットワーク通信も調べていません。** プロンプトは、接続したモデルのプロバイダーには引き続き送られます。"
        ],
        "items": [
          "Ollamaなどのローカルエンジンなら推論を自分のマシンに留められますが、クラウドのプロバイダーではプロンプトがそのプロバイダーに送られ、ボットや配信のメッセージはTelegram、Discord、Bilibiliなど接続したプラットフォームを経由します。",
          "このソフトはマウス、キーボード、ターミナル、ブラウザを操作できます。READMEは銀行・決済・機密性の高いページでの使用を避けるよう述べ、誤用の責任は利用者にあるとしています。ショートカットコマンドには読み取り専用モードと完全自律の「Yolo」モードがあります。",
          "READMEによると、任意のEdge TTSエンジンは既定でオフで、商用ライセンスのない第三者のエンドポイントを使うため、商用利用の場合は規約を自分で確認する必要があります。このエンドポイントはいつ使えなくなってもおかしくないとも書かれています。",
          "PromptQuorumが読んだREADMEとプライバシーポリシーには、アプリのテレメトリに関する記載がありません。ポリシーの対象はサイトのみで、サイトは分析用トラッカーを使わないとしています。会社名、住所、国はPromptQuorumの確認範囲では見つかりませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Super Agent Partyと代替候補",
        "content": [
          "次のツールも、自分で運用するAIコンパニオンやエージェントです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Super Agent Party",
            "向いている場合": "エージェント、チャットアプリ用ボット、配信ボットも動かせるアバター付きコンパニオンがほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[AIRI](/ja/power-local-llm/airi-review)",
            "向いている場合": "音声チャットとLive2D・VRMキャラクターのコンパニオンがほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[Open-LLM-VTuber](/ja/power-local-llm/open-llm-vtuber-review)",
            "向いている場合": "自分でホストするLive2Dアバター付きの音声チャットコンパニオンがほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[SillyTavern](/ja/local-llms/sillytavern-review)",
            "向いている場合": "ロアブック付きのロールプレイとキャラクターチャットがほしい場合",
            "料金": "無料"
          },
          {
            "ツール": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "向いている場合": "長期記憶、スキル、チャットアプリ連携を備えた個人用アシスタントがほしい場合",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Super Agent Partyは無料ですか？",
            "a": "ソフトウェアはAGPL-3.0のオープンソースで、無料で動かせます。READMEによると、クローズドソースでの商用利用にはプロジェクト管理者からの商用ライセンスが必要で、モデルの利用料は接続したプロバイダーが請求します。"
          },
          {
            "q": "Intel Macで動きますか？",
            "a": "READMEによると、macOS版は現時点でApple silicon（Mチップ）のみに対応しています。"
          },
          {
            "q": "ブラウザで使えますか？",
            "a": "Dockerイメージはポート3456でブラウザ向けにインターフェースを提供します。READMEには、このバージョンではデスクトップペットはブラウザ経由でしか表示できないと書かれています。"
          },
          {
            "q": "APIはありますか？",
            "a": "はい。READMEには、ローカルサーバー上のOpenAI互換エンドポイントとMCPエンドポイントが記載されており、ほかのツールから呼び出せます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Super Agent Partyは、3Dアバター付きのセルフホスト型AIコンパニオンに、エージェント、チャットアプリ用ボット、配信ボットをOllamaやクラウドのモデルで動かさせたい人に向いています。",
          "留意点：PCとブラウザを操作できること、READMEが機密性の高いページでの使用を避けるよう警告していること、最新リリースが2026年8月23日であること、サイトに会社や国の記載が見つからなかったこと、そしてPromptQuorumが検証していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/heshengtao/super-agent-party#readme) — 機能、導入、ハードウェア、ライセンス、注意書き。",
          "[公式サイト](https://www.agentparty.top) — 位置づけ、ダウンロード、対応環境。",
          "[プライバシーポリシー](https://www.agentparty.top/privacy-policy.html) — サイトでのデータの扱い。",
          "[リリース](https://github.com/heshengtao/super-agent-party/releases) — バージョン0.4.3とインストールファイル。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AIRIレビュー](/ja/power-local-llm/airi-review) — 音声チャットとキャラクターモデルを備えたコンパニオン。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Super Agent Partyが使えるランタイム。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/super-agent-party-review-hero-zh.webp",
    "title": "Super Agent Party 评测：支持本地模型的自托管 AI 桌面伙伴",
    "seoTitle": "Super Agent Party 评测：AI 桌面伙伴与 Ollama",
    "intro": "Super Agent Party 是一款开源 AI 桌面伙伴，带有可自定义的 3D 形象、后台任务中心、电脑控制、AI 浏览器，以及聊天应用和直播机器人。它可以连接 Ollama 等本地引擎，也可以连接云端提供商。本评测涵盖安装、模型、数据处理和同类工具。",
    "metaDescription": "Super Agent Party 是 AGPL-3.0 的 AI 桌面伙伴，带 VRM 形象、任务智能体、MCP、聊天与直播机器人，可配合 Ollama 或云端模型使用。",
    "twitterDescription": "Super Agent Party 评测：带形象、智能体和机器人的开源 AI 桌面伙伴，可用 Ollama 或云端模型。已核对来源，未做实测。",
    "audience": "想要自托管 AI 伙伴、希望它同时能当智能体并运行聊天应用或直播机器人，且接受它能控制电脑的爱好者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "super agent party review",
    "targetKeywords": [
      "super agent party 评测",
      "super agent party ollama",
      "ai 桌面伙伴",
      "自托管 ai vtuber 智能体",
      "super agent party mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Super Agent Party 是一款免费、采用 AGPL-3.0 许可的 AI 桌面伙伴，提供 3D 形象、后台智能体、电脑控制和聊天机器人，可连接 Ollama 等本地引擎，也可连接云端提供商。** 最新版本是 2026年8月23日发布的 v0.4.3。本评测基于仓库、README 和项目官网，并非实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "Super Agent Party 能配合本地模型使用吗？",
        "answer": "可以，据 README，它支持 Ollama 等本地部署引擎的接口，也支持云端提供商的接口。项目表示所有模型都是可选的，因此由你决定推理在哪里运行。",
        "bullets": [
          "按 AGPL-3.0 免费；README 称闭源商业使用需要向维护者另行获得许可。",
          "提供 Windows、macOS（仅 Apple silicon）和 Linux 桌面安装包，另有 Docker 镜像。",
          "README 警告不要在银行、支付或高度机密的页面上使用。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Super Agent Party",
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
        "label": "模型与本地设置",
        "anchor": "local-setup"
      },
      {
        "label": "隐私与局限",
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
            "text": "Super Agent Party 是一款开源 AI 伙伴应用，把 3D 桌面形象与任务智能体、电脑控制、聊天应用机器人和直播机器人结合在一起。"
          },
          {
            "type": "plain-terms",
            "text": "你安装桌面应用或 Docker 容器，添加一个或多个模型提供商，然后与可自定义的角色对话，它还能在后台执行任务、浏览网页并控制你的电脑。"
          }
        ],
        "items": [
          "安装：Windows 安装程序或便携 zip，macOS 磁盘映像（Apple silicon），Linux AppImage 或 Docker 镜像；从源码构建使用 uv 和 npm。",
          "模型：README 提到 Ollama、Dify 和 OpenAI 风格的接口；官网说云端提供商需自备密钥。",
          "功能：VRM 3D 形象、2D 说话头模式、VTube Studio 连接、支持 MCP 和 Agent Skills 的任务中心、AI 浏览器，以及使用酒馆角色卡的多角色群聊。",
          "渠道：支持 QQ、微信、飞书、钉钉、Telegram、Discord 和 Slack 的机器人，以及面向 Bilibili、YouTube 和 Twitch 的直播机器人。",
          "状态：0.4.3 版本发布于 2026年8月23日；仓库最新提交是 2026年10月27日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Super Agent Party",
        "content": [
          "**从 GitHub 发布页下载 Windows 安装程序、macOS 磁盘映像或 Linux AppImage，或运行 Docker 镜像并在浏览器中打开界面。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[agentparty.top](https://www.agentparty.top)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Super Agent Party: 隐私政策](https://www.agentparty.top/privacy-policy.html)"
          },
          {
            "项目": "下载（Windows、macOS、Linux）",
            "链接": "[Super Agent Party 发布页](https://github.com/heshengtao/super-agent-party/releases)"
          },
          {
            "项目": "Docker 镜像",
            "链接": "[ailm32442/super-agent-party](https://hub.docker.com/r/ailm32442/super-agent-party)"
          },
          {
            "项目": "源代码",
            "链接": "[Super Agent Party GitHub](https://github.com/heshengtao/super-agent-party)"
          }
        ],
        "note": "README 写明 Windows 版需要 Windows 10 或 11 及以上，macOS 版仅支持 Apple silicon，Linux 提供 x86_64 和 arm64 的 AppImage。在 macOS 上，它要求先用终端命令（`xattr`）去掉下载隔离标记再运行；运行任何命令前请先读懂它。Docker 镜像在 3456 端口提供界面。README 给出的最低配置是 2 个 CPU 核心和 2 GB 内存，因为所有模型都是可选的；其余取决于你运行的模型。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Super Agent Party"
        ],
        "rows": [
          {
            "项目": "版本",
            "Super Agent Party": "0.4.3"
          },
          {
            "项目": "最后更新",
            "Super Agent Party": "2026年10月27日"
          },
          {
            "项目": "许可证",
            "Super Agent Party": "AGPL-3.0（商业许可需联系）"
          },
          {
            "项目": "平台",
            "Super Agent Party": "Windows、macOS（Apple silicon）、Linux、Docker"
          },
          {
            "项目": "本地模型",
            "Super Agent Party": "Ollama 等本地引擎（据 README）"
          },
          {
            "项目": "价格",
            "Super Agent Party": "免费（模型用量由提供商计费）"
          },
          {
            "项目": "公司",
            "Super Agent Party": "未说明（作者：GitHub 用户 heshengtao）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Super Agent Party 能做什么",
        "content": [
          "**Super Agent Party 是一个 AI 伙伴平台：带动画角色、聊天界面和任务中心的桌面应用，连接你配置的语言、视觉和语音模型。** README 将其描述为 AI 桌面伙伴。",
          "在任务中心，智能体借助 MCP 服务器和 Agent Skills 在后台工作。电脑控制把桌面视觉与鼠标、键盘和终端工具结合起来，AI 浏览器则给智能体配备自己的浏览器。README 还列出沙箱内的代码执行、用于图像生成的 ComfyUI 控制、知识库和智能家居控制。",
          "伙伴方面包括可自定义动画的 VRM 3D 形象、2D 说话头模式、面向 Live2D 模型的 VTube Studio 连接、使用酒馆角色卡和长期记忆的群聊，以及可部署到 QQ、微信、飞书、钉钉、Telegram、Discord、Slack，或 Bilibili、YouTube、Twitch 直播的机器人。扩展系统以及 OpenAI 风格和 MCP 接口可让其他软件接入。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "模型与本地设置",
        "content": [
          "**在设置中添加模型提供商：README 列出 Ollama 等本地引擎接口和 OpenAI 风格 API 等云端接口，并称每个模型位都是可选的。**"
        ],
        "columns": [
          "提供商",
          "资料中的说法"
        ],
        "rows": [
          {
            "提供商": "本地引擎（Ollama）",
            "资料中的说法": "README 列出对 Ollama、Dify 等本地部署引擎接口的支持"
          },
          {
            "提供商": "云端提供商",
            "资料中的说法": "官网说 OpenAI、Anthropic、Google Gemini 等提供商需自备 API 密钥"
          },
          {
            "提供商": "语音与视觉",
            "资料中的说法": "README 把语音识别、语音合成、视觉和图像生成模型列为可选部分"
          },
          {
            "提供商": "硬件",
            "资料中的说法": "README 给出 2 个 CPU 核心、2 GB 内存或更多，并称模型托管在别处时，Docker 版可在 2 核 2 GB 的云服务器上运行"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与局限",
        "content": [
          "**README 称 Docker 数据缓存在本地文件夹，“不会上传到任何地方”；PromptQuorum 未核实这一点，也未检查网络流量。** 提示词仍会发送给你连接的模型提供商。"
        ],
        "items": [
          "使用 Ollama 或其他本地引擎时，推理可以留在你自己的电脑上；使用云端提供商时，提示词会发送给该提供商，机器人或直播的消息会经过你连接的平台，如 Telegram、Discord 或 Bilibili。",
          "该软件可以控制鼠标、键盘、终端和浏览器。README 提醒用户不要在银行、支付或高度机密的页面上使用，并把误用的责任交给用户；其快捷命令包括只读模式和完全自主的“Yolo”模式。",
          "README 称，可选的 Edge TTS 引擎默认关闭，使用的是没有商业许可的第三方端点，因此商业用户应自行核对条款；它还说该端点可能随时失效。",
          "PromptQuorum 读到的 README 和隐私政策都没有关于应用遥测的说明；政策只涉及网站，并称网站不使用分析追踪器。PromptQuorum 未找到公司名称、地址或国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Super Agent Party 与同类工具",
        "content": [
          "下面这些也是你自己运行的 AI 伙伴或智能体。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Super Agent Party",
            "适合场景": "想要带形象、同时能运行智能体、聊天应用机器人和直播机器人的伙伴",
            "价格": "免费"
          },
          {
            "工具": "[AIRI](/zh/power-local-llm/airi-review)",
            "适合场景": "想要带语音聊天和 Live2D 或 VRM 角色的伙伴",
            "价格": "免费"
          },
          {
            "工具": "[Open-LLM-VTuber](/zh/power-local-llm/open-llm-vtuber-review)",
            "适合场景": "想要自己托管、带 Live2D 形象的语音聊天伙伴",
            "价格": "免费"
          },
          {
            "工具": "[SillyTavern](/zh/local-llms/sillytavern-review)",
            "适合场景": "想要带 lorebook 的角色扮演和角色聊天",
            "价格": "免费"
          },
          {
            "工具": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "适合场景": "想要具备长期记忆、技能和聊天应用渠道的个人助手",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Super Agent Party 免费吗？",
            "a": "软件按 AGPL-3.0 开源，可免费运行。据 README，闭源商业使用需要向项目管理员获得商业许可，模型用量由你连接的提供商计费。"
          },
          {
            "q": "能在 Intel 版 Mac 上运行吗？",
            "a": "据 README，macOS 版目前仅支持 Apple silicon（M 系列芯片）。"
          },
          {
            "q": "能在浏览器里使用吗？",
            "a": "Docker 镜像在 3456 端口提供界面，可在浏览器中使用；README 指出在这个版本中，桌宠只能通过浏览器查看。"
          },
          {
            "q": "有 API 吗？",
            "a": "有。README 描述了本地服务器上的 OpenAI 兼容端点和 MCP 端点，其他工具可以调用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Super Agent Party 适合想要带 3D 形象的自托管 AI 伙伴，并希望它借助 Ollama 或云端模型同时运行智能体、聊天应用机器人和直播机器人的爱好者。",
          "保留意见：它能控制电脑和浏览器，README 警告不要在敏感页面上使用，最新版本发布于 2026年8月23日，PromptQuorum 在官网上未找到公司或国家信息，且 PromptQuorum 未对其进行测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/heshengtao/super-agent-party#readme) — 功能、安装、硬件、许可和声明。",
          "[官网](https://www.agentparty.top) — 定位、下载和平台。",
          "[隐私政策](https://www.agentparty.top/privacy-policy.html) — 网站的数据处理方式。",
          "[发布页](https://github.com/heshengtao/super-agent-party/releases) — 0.4.3 版本和安装文件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AIRI 评测](/zh/power-local-llm/airi-review) — 带语音聊天和角色模型的伙伴。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Super Agent Party 可使用的运行时。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/super-agent-party-review-hero-pt.webp",
    "title": "Análise do Super Agent Party: companheiro de IA de desktop auto-hospedado com modelos locais",
    "seoTitle": "Super Agent Party: análise do companheiro de IA, Ollama",
    "intro": "O Super Agent Party é um companheiro de IA de desktop de código aberto, com avatar 3D personalizável, central de tarefas em segundo plano, controle do computador, navegador com IA e bots para apps de chat e lives. Ele se conecta a motores locais como o Ollama ou a provedores na nuvem. Esta análise cobre instalação, modelos, tratamento de dados e alternativas.",
    "metaDescription": "Super Agent Party: companheiro de IA de desktop (AGPL-3.0) com avatares VRM, agentes de tarefas, MCP e bots de chat e live. Funciona com Ollama ou nuvem.",
    "twitterDescription": "Análise do Super Agent Party: companheiro de IA de desktop de código aberto com avatares, agentes e bots; Ollama ou nuvem. Fontes conferidas, sem testes próprios.",
    "audience": "Entusiastas que querem um companheiro de IA auto-hospedado que também atue como agente e rode bots de chat ou de live, e que aceitam que ele pode controlar o computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "super agent party review",
    "targetKeywords": [
      "análise super agent party",
      "super agent party ollama",
      "companheiro de ia de desktop",
      "agente ia vtuber auto-hospedado",
      "super agent party mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Super Agent Party é um companheiro de IA de desktop gratuito, com licença AGPL-3.0, que traz avatar 3D, agentes em segundo plano, controle do computador e bots de chat, e pode se conectar a motores locais como o Ollama e a provedores na nuvem.** A versão mais recente é a v0.4.3, de 23 de agosto de 2026. Esta análise se baseia no repositório, no README e no site do projeto, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Super Agent Party funciona com modelos locais?",
        "answer": "Sim, segundo o README, que cita suporte a interfaces de motores locais como o Ollama e a interfaces de provedores na nuvem. O projeto diz que todos os modelos são opcionais, então você escolhe onde a inferência roda.",
        "bullets": [
          "Gratuito sob AGPL-3.0; o uso comercial em código fechado exige uma licença à parte do mantenedor, segundo o README.",
          "Instaladores de desktop para Windows, macOS (somente Apple silicon) e Linux, além de uma imagem Docker.",
          "O README alerta contra o uso em páginas bancárias, de pagamento ou altamente confidenciais."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Super Agent Party",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e configuração local",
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
            "text": "O Super Agent Party é um app de companheiro de IA de código aberto que combina um avatar 3D de desktop com agentes de tarefas, controle do computador, bots de chat e bots de live."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um app de desktop ou um contêiner Docker, adiciona um ou mais provedores de modelos e conversa com um personagem personalizável que também pode executar tarefas em segundo plano, navegar na web e controlar o seu computador."
          }
        ],
        "items": [
          "Instalação: instalador ou zip portátil para Windows, imagem de disco para macOS (Apple silicon), AppImage para Linux ou imagem Docker; compilar a partir do código-fonte usa uv e npm.",
          "Modelos: o README cita Ollama, Dify e interfaces no estilo OpenAI; o site diz para você trazer suas próprias chaves para provedores na nuvem.",
          "Recursos: avatares 3D VRM, modo de cabeça falante 2D, ligação com o VTube Studio, central de tarefas com MCP e Agent Skills, navegador com IA e chat em grupo com vários personagens e cartões de personagem de taverna.",
          "Canais: bots para QQ, WeChat, Feishu, DingTalk, Telegram, Discord e Slack, e bots de live para Bilibili, YouTube e Twitch.",
          "Situação: a versão 0.4.3 saiu em 23 de agosto de 2026; o último commit do repositório é de 27 de outubro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Super Agent Party",
        "content": [
          "**Baixe o instalador do Windows, a imagem de disco do macOS ou o AppImage do Linux na página de releases do GitHub, ou rode a imagem Docker e abra a interface no navegador.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[agentparty.top](https://www.agentparty.top)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Super Agent Party: Política de privacidade](https://www.agentparty.top/privacy-policy.html)"
          },
          {
            "Item": "Download (Windows, macOS, Linux)",
            "Link": "[Super Agent Party Releases](https://github.com/heshengtao/super-agent-party/releases)"
          },
          {
            "Item": "Imagem Docker",
            "Link": "[ailm32442/super-agent-party](https://hub.docker.com/r/ailm32442/super-agent-party)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Super Agent Party GitHub](https://github.com/heshengtao/super-agent-party)"
          }
        ],
        "note": "O README indica Windows 10 ou 11 ou mais recente para as versões de Windows, somente Apple silicon para as de macOS e AppImages para Linux x86_64 e arm64. No macOS, ele pede para remover a marca de quarentena do download com um comando do Terminal (`xattr`) antes de abrir o app; leia qualquer comando antes de executá-lo. A imagem Docker serve a interface na porta 3456. O README dá 2 núcleos de CPU e 2 GB de RAM como mínimo porque todos os modelos são opcionais; os modelos que você rodar decidem o resto."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Super Agent Party"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Super Agent Party": "0.4.3"
          },
          {
            "Atributo": "Última atualização",
            "Super Agent Party": "27 de outubro de 2026"
          },
          {
            "Atributo": "Licença",
            "Super Agent Party": "AGPL-3.0 (licença comercial sob consulta)"
          },
          {
            "Atributo": "Plataforma",
            "Super Agent Party": "Windows, macOS (Apple silicon), Linux, Docker"
          },
          {
            "Atributo": "Modelos locais",
            "Super Agent Party": "Ollama e outros motores locais (segundo o README)"
          },
          {
            "Atributo": "Preço",
            "Super Agent Party": "Grátis (uso de modelos cobrado pelo seu provedor)"
          },
          {
            "Atributo": "Empresa",
            "Super Agent Party": "Não informada (autor: usuário do GitHub heshengtao)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Super Agent Party faz",
        "content": [
          "**O Super Agent Party é uma plataforma de companheiro de IA: um app de desktop com um personagem animado, uma interface de chat e uma central de tarefas, ligado aos modelos de linguagem, visão e voz que você configurar.** O README o descreve como um companheiro de IA de desktop.",
          "Na central de tarefas, os agentes trabalham em segundo plano com servidores MCP e Agent Skills. O controle do computador combina visão da área de trabalho com ferramentas de mouse, teclado e terminal, e um navegador com IA dá aos agentes o seu próprio navegador. O README também cita execução de código em sandbox, controle do ComfyUI para gerar imagens, base de conhecimento e controle de casa inteligente.",
          "No lado do companheiro há avatares 3D VRM com animações próprias, modo de cabeça falante 2D, ligação com o VTube Studio para modelos Live2D, chat em grupo com cartões de personagem de taverna e memória de longo prazo, e bots que podem ser implantados em QQ, WeChat, Feishu, DingTalk, Telegram, Discord e Slack ou em lives do Bilibili, YouTube e Twitch. Um sistema de extensões e as interfaces no estilo OpenAI e MCP permitem conectar outros softwares."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos e configuração local",
        "content": [
          "**Adicione um provedor de modelos nas configurações: o README cita interfaces de motores locais como o Ollama e interfaces na nuvem como APIs no estilo OpenAI, e diz que cada espaço de modelo é opcional.**"
        ],
        "columns": [
          "Provedor",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Provedor": "Motores locais (Ollama)",
            "O que dizem as fontes": "O README cita suporte a interfaces de motores locais como Ollama e Dify"
          },
          {
            "Provedor": "Provedores na nuvem",
            "O que dizem as fontes": "O site diz para trazer suas próprias chaves de API para provedores como OpenAI, Anthropic e Google Gemini"
          },
          {
            "Provedor": "Voz e visão",
            "O que dizem as fontes": "O README lista modelos de reconhecimento e síntese de voz, visão e geração de imagens como partes opcionais"
          },
          {
            "Provedor": "Hardware",
            "O que dizem as fontes": "O README indica 2 núcleos de CPU e 2 GB de RAM ou mais, e diz que a versão Docker funciona em um servidor na nuvem de 2 núcleos e 2 GB quando os modelos ficam hospedados em outro lugar"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O README diz que os dados do Docker ficam em uma pasta local e “não serão enviados a lugar nenhum”; o PromptQuorum não verificou isso nem inspecionou o tráfego de rede.** Os prompts continuam indo para o provedor de modelos que você conectar."
        ],
        "items": [
          "Com o Ollama ou outro motor local, a inferência pode ficar na sua própria máquina; com um provedor na nuvem, os prompts vão para esse provedor, e as mensagens de bots ou lives passam pela plataforma conectada, como Telegram, Discord ou Bilibili.",
          "O software pode controlar mouse, teclado, terminal e um navegador. O README orienta a não usá-lo em páginas bancárias, de pagamento ou altamente confidenciais e deixa a responsabilidade pelo mau uso com o usuário; seus comandos de atalho incluem um modo somente leitura e um modo de autonomia total (“Yolo”).",
          "Segundo o README, o motor opcional Edge TTS vem desativado por padrão e usa um endpoint de terceiros sem licença comercial, então usuários comerciais devem conferir os termos; ele acrescenta que o endpoint pode parar de funcionar a qualquer momento.",
          "O README e a política de privacidade lidos pelo PromptQuorum não trazem nenhuma declaração sobre telemetria no app; a política cobre apenas o site e diz que ele não usa rastreadores de análise. O PromptQuorum não encontrou nome de empresa, endereço nem país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Super Agent Party frente às alternativas",
        "content": [
          "Estas ferramentas também são companheiros de IA ou agentes que você mesmo executa."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Super Agent Party",
            "Escolha se": "Você quer um companheiro com avatar que também rode agentes, bots de chat e bots de live",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[AIRI](/pt/power-local-llm/airi-review)",
            "Escolha se": "Você quer um companheiro com chat por voz e personagens Live2D ou VRM",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Open-LLM-VTuber](/pt/power-local-llm/open-llm-vtuber-review)",
            "Escolha se": "Você quer um companheiro de chat por voz com avatar Live2D hospedado por você",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[SillyTavern](/pt/local-llms/sillytavern-review)",
            "Escolha se": "Você quer roleplay e chat com personagens com lorebooks",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            "Escolha se": "Você quer um assistente pessoal com memória de longo prazo, skills e canais de apps de chat",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Super Agent Party é gratuito?",
            "a": "O software é de código aberto sob AGPL-3.0 e gratuito para executar. Segundo o README, o uso comercial em código fechado exige uma licença comercial do administrador do projeto, e o uso de modelos é cobrado pelo provedor que você conectar."
          },
          {
            "q": "Funciona em um Mac com Intel?",
            "a": "Segundo o README, as versões de macOS por enquanto suportam apenas Apple silicon (chips M)."
          },
          {
            "q": "Posso usá-lo no navegador?",
            "a": "A imagem Docker serve a interface na porta 3456 para uso no navegador; o README observa que, nesta versão, o mascote de desktop só pode ser visto por meio de um navegador."
          },
          {
            "q": "Ele tem API?",
            "a": "Sim. O README descreve um endpoint compatível com OpenAI e um endpoint MCP no servidor local, que outras ferramentas podem chamar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Super Agent Party serve para entusiastas que querem um companheiro de IA auto-hospedado com avatar 3D que também rode agentes, bots de chat e bots de live com Ollama ou modelos na nuvem.",
          "As ressalvas: ele pode controlar o computador e um navegador, o README alerta contra o uso em páginas sensíveis, a versão mais recente é de 23 de agosto de 2026, o PromptQuorum não encontrou empresa nem país no site e o PromptQuorum não o testou."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/heshengtao/super-agent-party#readme) — recursos, instalação, hardware, licença e avisos.",
          "[Site](https://www.agentparty.top) — posicionamento, downloads e plataformas.",
          "[Política de privacidade](https://www.agentparty.top/privacy-policy.html) — tratamento de dados do site.",
          "[Releases](https://github.com/heshengtao/super-agent-party/releases) — versão 0.4.3 e arquivos de instalação."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do AIRI](/pt/power-local-llm/airi-review) — um companheiro com chat por voz e modelos de personagem.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime que o Super Agent Party pode usar.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/super-agent-party-review-hero-ar.webp",
    "title": "مراجعة Super Agent Party: رفيق ذكاء اصطناعي لسطح المكتب يُستضاف ذاتياً ويدعم النماذج المحلية",
    "seoTitle": "مراجعة Super Agent Party: رفيق ذكاء اصطناعي مع Ollama",
    "intro": "Super Agent Party رفيق ذكاء اصطناعي مفتوح المصدر لسطح المكتب، بشخصية ثلاثية الأبعاد قابلة للتخصيص ومركز مهام في الخلفية والتحكم بالحاسوب ومتصفح بالذكاء الاصطناعي وروبوتات لتطبيقات الدردشة والبث المباشر. يتصل بمحركات محلية مثل Ollama أو بمزودين سحابيين. تغطي هذه المراجعة التثبيت والنماذج ومعالجة البيانات والبدائل.",
    "metaDescription": "Super Agent Party رفيق ذكاء اصطناعي لسطح المكتب برخصة AGPL-3.0 مع شخصيات VRM ووكلاء مهام وMCP وروبوتات دردشة وبث. يعمل مع Ollama أو النماذج السحابية.",
    "twitterDescription": "مراجعة Super Agent Party: رفيق ذكاء اصطناعي مفتوح المصدر بشخصيات ووكلاء وروبوتات، مع Ollama أو نماذج سحابية. المصادر مفحوصة دون اختبار عملي.",
    "audience": "الهواة الذين يريدون رفيق ذكاء اصطناعي مُستضافاً ذاتياً يعمل أيضاً كوكيل ويشغّل روبوتات دردشة أو بث، ويقبلون أنه قادر على التحكم بالحاسوب.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "super agent party review",
    "targetKeywords": [
      "مراجعة super agent party",
      "super agent party ollama",
      "رفيق ذكاء اصطناعي لسطح المكتب",
      "وكيل ذكاء اصطناعي vtuber مستضاف ذاتياً",
      "super agent party mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Super Agent Party رفيق ذكاء اصطناعي مجاني لسطح المكتب برخصة AGPL-3.0، يضيف شخصية ثلاثية الأبعاد ووكلاء في الخلفية وتحكماً بالحاسوب وروبوتات دردشة، ويمكنه الاتصال بمحركات محلية مثل Ollama وبمزودين سحابيين.** أحدث إصدار هو v0.4.3 بتاريخ 23 أغسطس 2026. تستند هذه المراجعة إلى المستودع وملف README وموقع المشروع، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Super Agent Party مع النماذج المحلية؟",
        "answer": "نعم، وفق ملف README الذي يذكر دعم واجهات المحركات المحلية مثل Ollama وواجهات المزودين السحابيين. ويقول المشروع إن جميع النماذج اختيارية، فأنت تحدد أين يجري الاستدلال.",
        "bullets": [
          "مجاني برخصة AGPL-3.0؛ والاستخدام التجاري مغلق المصدر يتطلب رخصة منفصلة من المشرف وفق README.",
          "مثبّتات لسطح المكتب لأنظمة Windows وmacOS (Apple silicon فقط) وLinux، إضافة إلى صورة Docker.",
          "يحذّر README من استخدامه في صفحات المصارف أو الدفع أو الصفحات شديدة السرية."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Super Agent Party",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والإعداد المحلي",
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
            "text": "Super Agent Party تطبيق رفيق ذكاء اصطناعي مفتوح المصدر يجمع شخصية ثلاثية الأبعاد على سطح المكتب مع وكلاء مهام وتحكم بالحاسوب وروبوتات دردشة وروبوتات بث مباشر."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت تطبيق سطح المكتب أو حاوية Docker، وتضيف مزوّد نماذج واحداً أو أكثر، ثم تتحدث مع شخصية قابلة للتخصيص يمكنها أيضاً تنفيذ مهام في الخلفية وتصفح الويب والتحكم بحاسوبك."
          }
        ],
        "items": [
          "التثبيت: مثبّت Windows أو ملف zip محمول، وصورة قرص لـmacOS (Apple silicon)، وAppImage لنظام Linux أو صورة Docker؛ والبناء من المصدر يستخدم uv وnpm.",
          "النماذج: يذكر README كلاً من Ollama وDify وواجهات بأسلوب OpenAI؛ ويقول الموقع إن عليك إحضار مفاتيحك للمزودين السحابيين.",
          "الميزات: شخصيات VRM ثلاثية الأبعاد ووضع رأس متحدث ثنائي الأبعاد وربط مع VTube Studio ومركز مهام يدعم MCP وAgent Skills ومتصفح بالذكاء الاصطناعي ودردشة جماعية متعددة الشخصيات ببطاقات شخصيات الحانة.",
          "القنوات: روبوتات لـQQ وWeChat وFeishu وDingTalk وTelegram وDiscord وSlack، وروبوتات بث لـBilibili وYouTube وTwitch.",
          "الحالة: صدر الإصدار 0.4.3 بتاريخ 23 أغسطس 2026؛ وآخر commit في المستودع بتاريخ 27 أكتوبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Super Agent Party",
        "content": [
          "**نزّل مثبّت Windows أو صورة قرص macOS أو AppImage لنظام Linux من صفحة الإصدارات على GitHub، أو شغّل صورة Docker وافتح الواجهة في المتصفح.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[agentparty.top](https://www.agentparty.top)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[Super Agent Party: سياسة الخصوصية](https://www.agentparty.top/privacy-policy.html)"
          },
          {
            "البند": "التنزيل (Windows وmacOS وLinux)",
            "الرابط": "[Super Agent Party الإصدارات](https://github.com/heshengtao/super-agent-party/releases)"
          },
          {
            "البند": "صورة Docker",
            "الرابط": "[ailm32442/super-agent-party](https://hub.docker.com/r/ailm32442/super-agent-party)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Super Agent Party GitHub](https://github.com/heshengtao/super-agent-party)"
          }
        ],
        "note": "يذكر README نظام Windows 10 أو 11 أو أحدث لإصدارات Windows، وApple silicon فقط لإصدارات macOS، وملفات AppImage لنظام Linux بمعماريتي x86_64 وarm64. وعلى macOS يطلب إزالة علامة الحجر الصحي للتنزيل بأمر في Terminal (`xattr`) قبل تشغيل التطبيق؛ اقرأ أي أمر قبل تنفيذه. تقدّم صورة Docker الواجهة على المنفذ 3456. ويعطي README نواتَي معالج و2 غيغابايت من الذاكرة كحد أدنى لأن كل نموذج اختياري؛ أما الباقي فيحدده ما تشغّله من نماذج."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Super Agent Party"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Super Agent Party": "0.4.3"
          },
          {
            "البند": "آخر تحديث",
            "Super Agent Party": "27 أكتوبر 2026"
          },
          {
            "البند": "الرخصة",
            "Super Agent Party": "AGPL-3.0 (رخصة تجارية عند الطلب)"
          },
          {
            "البند": "المنصة",
            "Super Agent Party": "Windows وmacOS (Apple silicon) وLinux وDocker"
          },
          {
            "البند": "النماذج المحلية",
            "Super Agent Party": "Ollama ومحركات محلية أخرى (وفق README)"
          },
          {
            "البند": "السعر",
            "Super Agent Party": "مجاني (يحاسبك المزوّد على استخدام النماذج)"
          },
          {
            "البند": "الشركة",
            "Super Agent Party": "غير مذكورة (المؤلف: مستخدم GitHub باسم heshengtao)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله Super Agent Party",
        "content": [
          "**Super Agent Party منصة رفيق ذكاء اصطناعي: تطبيق لسطح المكتب بشخصية متحركة وواجهة دردشة ومركز مهام، متصل بنماذج اللغة والرؤية والصوت التي تضبطها.** ويصفه README بأنه رفيق ذكاء اصطناعي لسطح المكتب.",
          "في مركز المهام يعمل الوكلاء في الخلفية مع خوادم MCP وAgent Skills. ويجمع التحكم بالحاسوب بين رؤية سطح المكتب وأدوات الفأرة ولوحة المفاتيح وTerminal، ويمنح متصفح الذكاء الاصطناعي الوكلاء متصفحاً خاصاً بهم. ويذكر README أيضاً تنفيذ الشيفرة في بيئة معزولة والتحكم في ComfyUI لتوليد الصور وقاعدة معرفة والتحكم بالمنزل الذكي.",
          "أما جانب الرفيق فيشمل شخصيات VRM ثلاثية الأبعاد بحركات مخصصة، ووضع رأس متحدث ثنائي الأبعاد، وربطاً مع VTube Studio لنماذج Live2D، ودردشة جماعية ببطاقات شخصيات الحانة وذاكرة طويلة المدى، وروبوتات يمكن نشرها على QQ وWeChat وFeishu وDingTalk وTelegram وDiscord وSlack أو على بث Bilibili وYouTube وTwitch. ويتيح نظام الإضافات وواجهات بأسلوب OpenAI وMCP ربط برامج أخرى."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج والإعداد المحلي",
        "content": [
          "**أضف مزوّد نماذج من الإعدادات: يذكر README واجهات المحركات المحلية مثل Ollama والواجهات السحابية مثل واجهات API بأسلوب OpenAI، ويقول إن كل خانة نموذج اختيارية.**"
        ],
        "columns": [
          "المزوّد",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "المزوّد": "المحركات المحلية (Ollama)",
            "ما تقوله المصادر": "يذكر README دعم واجهات المحركات المحلية مثل Ollama وDify"
          },
          {
            "المزوّد": "المزودون السحابيون",
            "ما تقوله المصادر": "يقول الموقع إن عليك إحضار مفاتيح API الخاصة بك لمزودين مثل OpenAI وAnthropic وGoogle Gemini"
          },
          {
            "المزوّد": "الصوت والرؤية",
            "ما تقوله المصادر": "يدرج README نماذج التعرف على الكلام وتوليد الكلام والرؤية وتوليد الصور كأجزاء اختيارية"
          },
          {
            "المزوّد": "العتاد",
            "ما تقوله المصادر": "يذكر README نواتَي معالج و2 غيغابايت من الذاكرة أو أكثر، ويقول إن نسخة Docker تعمل على خادم سحابي بنواتين و2 غيغابايت عندما تُستضاف النماذج في مكان آخر"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يقول README إن بيانات Docker تُخزَّن في مجلد محلي و«لن تُرفع إلى أي مكان»؛ ولم يتحقق PromptQuorum من ذلك ولم يفحص حركة الشبكة.** وتظل الأوامر النصية تذهب إلى مزوّد النماذج الذي تربطه."
        ],
        "items": [
          "مع Ollama أو محرك محلي آخر يمكن أن يبقى الاستدلال على جهازك؛ ومع مزوّد سحابي تذهب الأوامر النصية إلى ذلك المزوّد، وتمر رسائل الروبوتات أو البث عبر المنصة التي تربطها مثل Telegram أو Discord أو Bilibili.",
          "يستطيع البرنامج التحكم بالفأرة ولوحة المفاتيح وTerminal ومتصفح. وينصح README بعدم استخدامه في صفحات المصارف أو الدفع أو الصفحات شديدة السرية ويُحمّل المستخدم مسؤولية سوء الاستخدام؛ وتشمل أوامره المختصرة وضع القراءة فقط ووضع الاستقلالية الكاملة «Yolo».",
          "يقول README إن محرك Edge TTS الاختياري معطّل افتراضياً ويستخدم نقطة وصول تابعة لطرف ثالث بلا رخصة تجارية، لذا ينبغي للمستخدمين التجاريين مراجعة الشروط؛ ويضيف أن نقطة الوصول قد تتوقف في أي وقت.",
          "لا يتضمن README ولا سياسة الخصوصية اللذان قرأهما PromptQuorum أي بيان عن التتبع عن بُعد في التطبيق؛ وتغطي السياسة الموقع وحده وتقول إنه لا يستخدم متتبعات تحليلية. ولم يجد PromptQuorum اسم شركة أو عنواناً أو بلداً."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Super Agent Party مقابل البدائل",
        "content": [
          "هذه أيضاً أدوات رفقاء أو وكلاء ذكاء اصطناعي تشغّلها بنفسك."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Super Agent Party",
            "اخترها إذا": "تريد رفيقاً بشخصية مرسومة يشغّل أيضاً وكلاء وروبوتات دردشة وروبوتات بث",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[AIRI](/ar/power-local-llm/airi-review)",
            "اخترها إذا": "تريد رفيقاً بدردشة صوتية وشخصيات Live2D أو VRM",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Open-LLM-VTuber](/ar/power-local-llm/open-llm-vtuber-review)",
            "اخترها إذا": "تريد رفيق دردشة صوتية بشخصية Live2D تستضيفه بنفسك",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[SillyTavern](/ar/local-llms/sillytavern-review)",
            "اخترها إذا": "تريد لعب أدوار ودردشة شخصيات مع lorebooks",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "اخترها إذا": "تريد مساعداً شخصياً بذاكرة طويلة المدى ومهارات وقنوات تطبيقات دردشة",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Super Agent Party مجاني؟",
            "a": "البرنامج مفتوح المصدر برخصة AGPL-3.0 ومجاني التشغيل. وبحسب README يتطلب الاستخدام التجاري مغلق المصدر رخصة تجارية من مشرف المشروع، ويحاسبك المزوّد الذي تربطه على استخدام النماذج."
          },
          {
            "q": "هل يعمل على Mac بمعالج Intel؟",
            "a": "بحسب README تدعم إصدارات macOS حالياً Apple silicon (شرائح M) فقط."
          },
          {
            "q": "هل يمكن استخدامه في المتصفح؟",
            "a": "تقدّم صورة Docker الواجهة على المنفذ 3456 للاستخدام في المتصفح؛ ويشير README إلى أن شخصية سطح المكتب في هذه النسخة لا تُعرض إلا عبر متصفح."
          },
          {
            "q": "هل لديه واجهة API؟",
            "a": "نعم. يصف README نقطة وصول متوافقة مع OpenAI ونقطة وصول MCP على الخادم المحلي، بحيث تستطيع أدوات أخرى استدعاءه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Super Agent Party الهواة الذين يريدون رفيق ذكاء اصطناعي مُستضافاً ذاتياً بشخصية ثلاثية الأبعاد يشغّل أيضاً وكلاء وروبوتات دردشة وروبوتات بث مباشر عبر Ollama أو النماذج السحابية.",
          "التحفظات: يمكنه التحكم بالحاسوب وبمتصفح، ويحذّر README من استخدامه في الصفحات الحساسة، وأحدث إصدار بتاريخ 23 أغسطس 2026، ولم يجد PromptQuorum شركة أو بلداً في الموقع، ولم يختبره PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/heshengtao/super-agent-party#readme) — الميزات والتثبيت والعتاد والرخصة والتنبيهات.",
          "[الموقع](https://www.agentparty.top) — التموضع والتنزيلات والمنصات.",
          "[سياسة الخصوصية](https://www.agentparty.top/privacy-policy.html) — معالجة البيانات في الموقع.",
          "[الإصدارات](https://github.com/heshengtao/super-agent-party/releases) — الإصدار 0.4.3 وملفات التثبيت."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة AIRI](/ar/power-local-llm/airi-review) — رفيق بدردشة صوتية ونماذج شخصيات.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة تشغيل يستطيع Super Agent Party استخدامها.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/super-agent-party-review-hero-ko.webp",
    "title": "Super Agent Party 리뷰: 로컬 모델을 지원하는 셀프 호스팅 AI 데스크톱 컴패니언",
    "seoTitle": "Super Agent Party 리뷰: AI 컴패니언과 Ollama",
    "intro": "Super Agent Party는 맞춤형 3D 아바타, 백그라운드 작업 센터, 컴퓨터 제어, AI 브라우저, 채팅 앱·라이브 방송용 봇을 갖춘 오픈소스 AI 데스크톱 컴패니언입니다. Ollama 같은 로컬 엔진이나 클라우드 제공업체에 연결할 수 있습니다. 이 리뷰는 설치, 모델, 데이터 처리, 대안을 다룹니다.",
    "metaDescription": "Super Agent Party는 AGPL-3.0 AI 데스크톱 컴패니언으로 VRM 아바타, 작업 에이전트, MCP, 채팅·방송 봇을 지원하며 Ollama 또는 클라우드 모델과 쓸 수 있습니다.",
    "twitterDescription": "Super Agent Party 리뷰: 아바타, 에이전트, 봇을 갖춘 오픈소스 AI 컴패니언. Ollama 또는 클라우드 모델 사용. 출처 확인, 직접 테스트 없음.",
    "audience": "에이전트로도 쓰고 채팅 앱이나 방송 봇도 돌릴 수 있는 셀프 호스팅 AI 컴패니언을 원하며, 컴퓨터를 제어할 수 있다는 점을 받아들이는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "super agent party review",
    "targetKeywords": [
      "super agent party 리뷰",
      "super agent party ollama",
      "ai 데스크톱 컴패니언",
      "셀프 호스팅 ai vtuber 에이전트",
      "super agent party mcp"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Super Agent Party는 3D 아바타, 백그라운드 에이전트, 컴퓨터 제어, 채팅 앱 봇을 더하는 무료 AGPL-3.0 라이선스 AI 데스크톱 컴패니언으로, Ollama 같은 로컬 엔진과 클라우드 제공업체에 모두 연결할 수 있습니다.** 최신 릴리스는 2026년 8월 23일의 v0.4.3입니다. 이 리뷰는 저장소, README, 프로젝트 웹사이트를 바탕으로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Super Agent Party는 로컬 모델과 함께 쓸 수 있나요?",
        "answer": "네, README에 따르면 Ollama 같은 로컬 엔진 인터페이스와 클라우드 제공업체 인터페이스를 모두 지원합니다. 프로젝트는 모든 모델이 선택 사항이라고 밝히므로 추론을 어디서 돌릴지 직접 정할 수 있습니다.",
        "bullets": [
          "AGPL-3.0으로 무료이며, README에 따르면 비공개 소스 상업적 사용에는 유지관리자의 별도 라이선스가 필요합니다.",
          "Windows, macOS(Apple silicon만), Linux용 데스크톱 설치 파일과 Docker 이미지가 있습니다.",
          "README는 은행, 결제, 기밀성이 높은 페이지에서 사용하지 말라고 경고합니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Super Agent Party 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 설정",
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
            "text": "Super Agent Party는 3D 데스크톱 아바타에 작업 에이전트, 컴퓨터 제어, 채팅 앱 봇, 라이브 방송 봇을 결합한 오픈소스 AI 컴패니언 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "데스크톱 앱이나 Docker 컨테이너를 설치하고 모델 제공업체를 하나 이상 추가하면, 맞춤형 캐릭터와 대화할 수 있고 캐릭터가 백그라운드 작업, 웹 탐색, 컴퓨터 제어도 수행할 수 있습니다."
          }
        ],
        "items": [
          "설치: Windows 설치 파일 또는 포터블 zip, macOS 디스크 이미지(Apple silicon), Linux AppImage 또는 Docker 이미지가 있으며, 소스 빌드에는 uv와 npm을 씁니다.",
          "모델: README에는 Ollama, Dify, OpenAI 방식 인터페이스가 나오고, 웹사이트는 클라우드 제공업체용 키를 직접 준비하라고 안내합니다.",
          "기능: VRM 3D 아바타, 2D 토킹 헤드 모드, VTube Studio 연동, MCP와 Agent Skills를 지원하는 작업 센터, AI 브라우저, 태번 캐릭터 카드를 쓰는 다중 캐릭터 그룹 채팅.",
          "채널: QQ, WeChat, Feishu, DingTalk, Telegram, Discord, Slack용 봇과 Bilibili, YouTube, Twitch용 라이브 방송 봇.",
          "상태: 0.4.3 버전은 2026년 8월 23일에 공개되었고, 저장소의 마지막 커밋은 2026년 10월 27일입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Super Agent Party 받기",
        "content": [
          "**GitHub 릴리스 페이지에서 Windows 설치 파일, macOS 디스크 이미지, Linux AppImage를 받거나, Docker 이미지를 실행해 브라우저에서 화면을 여세요.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[agentparty.top](https://www.agentparty.top)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Super Agent Party: 개인정보 처리방침](https://www.agentparty.top/privacy-policy.html)"
          },
          {
            "항목": "다운로드(Windows, macOS, Linux)",
            "링크": "[Super Agent Party 릴리스](https://github.com/heshengtao/super-agent-party/releases)"
          },
          {
            "항목": "Docker 이미지",
            "링크": "[ailm32442/super-agent-party](https://hub.docker.com/r/ailm32442/super-agent-party)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Super Agent Party GitHub](https://github.com/heshengtao/super-agent-party)"
          }
        ],
        "note": "README는 Windows 빌드에 Windows 10 또는 11 이상, macOS 빌드에 Apple silicon만, Linux에는 x86_64와 arm64용 AppImage를 안내합니다. macOS에서는 앱을 실행하기 전에 터미널 명령(`xattr`)으로 다운로드 격리 플래그를 제거하라고 안내하니, 어떤 명령이든 실행 전에 내용을 읽어 보세요. Docker 이미지는 3456 포트에서 화면을 제공합니다. README는 모든 모델이 선택 사항이므로 최소 사양으로 CPU 2코어와 RAM 2 GB를 제시하며, 나머지는 실행하는 모델이 결정합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Super Agent Party"
        ],
        "rows": [
          {
            "항목": "버전",
            "Super Agent Party": "0.4.3"
          },
          {
            "항목": "최근 업데이트",
            "Super Agent Party": "2026년 10월 27일"
          },
          {
            "항목": "라이선스",
            "Super Agent Party": "AGPL-3.0(상업용 라이선스는 문의)"
          },
          {
            "항목": "플랫폼",
            "Super Agent Party": "Windows, macOS(Apple silicon), Linux, Docker"
          },
          {
            "항목": "로컬 모델",
            "Super Agent Party": "Ollama 등 로컬 엔진(README 기준)"
          },
          {
            "항목": "가격",
            "Super Agent Party": "무료(모델 사용료는 제공업체가 청구)"
          },
          {
            "항목": "회사",
            "Super Agent Party": "명시 없음(작성자: GitHub 사용자 heshengtao)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Super Agent Party가 하는 일",
        "content": [
          "**Super Agent Party는 움직이는 캐릭터, 채팅 화면, 작업 센터를 갖추고 사용자가 설정한 언어·비전·음성 모델에 연결되는 데스크톱 앱 형태의 AI 컴패니언 플랫폼입니다.** README는 이를 AI 데스크톱 컴패니언이라고 설명합니다.",
          "작업 센터에서는 에이전트가 MCP 서버와 Agent Skills로 백그라운드에서 일합니다. 컴퓨터 제어는 데스크톱 화면 인식과 마우스·키보드·터미널 도구를 결합하고, AI 브라우저는 에이전트에게 전용 브라우저를 줍니다. README에는 샌드박스 코드 실행, 이미지 생성을 위한 ComfyUI 제어, 지식 베이스, 스마트홈 제어도 나옵니다.",
          "컴패니언 쪽에는 맞춤 애니메이션을 지원하는 VRM 3D 아바타, 2D 토킹 헤드 모드, Live2D 모델용 VTube Studio 연동, 태번 캐릭터 카드와 장기 기억을 쓰는 그룹 채팅이 있고, QQ, WeChat, Feishu, DingTalk, Telegram, Discord, Slack 또는 Bilibili, YouTube, Twitch 라이브 방송에 봇을 배포할 수 있습니다. 확장 시스템과 OpenAI 방식·MCP 인터페이스로 다른 소프트웨어를 연결할 수 있습니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "모델과 로컬 설정",
        "content": [
          "**설정에서 모델 제공업체를 추가합니다. README에는 Ollama 같은 로컬 엔진 인터페이스와 OpenAI 방식 API 같은 클라우드 인터페이스가 나오며, 모델 슬롯은 모두 선택 사항이라고 합니다.**"
        ],
        "columns": [
          "제공업체",
          "자료의 설명"
        ],
        "rows": [
          {
            "제공업체": "로컬 엔진(Ollama)",
            "자료의 설명": "README에는 Ollama, Dify 같은 로컬 배포 엔진 인터페이스 지원이 나옵니다"
          },
          {
            "제공업체": "클라우드 제공업체",
            "자료의 설명": "웹사이트는 OpenAI, Anthropic, Google Gemini 같은 제공업체의 API 키를 직접 준비하라고 안내합니다"
          },
          {
            "제공업체": "음성과 비전",
            "자료의 설명": "README는 음성 인식, 음성 합성, 비전, 이미지 생성 모델을 선택 요소로 나열합니다"
          },
          {
            "제공업체": "하드웨어",
            "자료의 설명": "README는 CPU 2코어, RAM 2 GB 이상을 제시하며, 모델을 다른 곳에서 호스팅하면 2코어 2 GB 클라우드 서버에서도 Docker 버전이 동작한다고 합니다"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**README에 따르면 Docker 데이터는 로컬 폴더에 저장되며 “어디에도 업로드되지 않습니다.” PromptQuorum은 이를 검증하지 않았고 네트워크 트래픽도 살펴보지 않았습니다.** 프롬프트는 연결한 모델 제공업체로 계속 전송됩니다."
        ],
        "items": [
          "Ollama 같은 로컬 엔진을 쓰면 추론을 내 컴퓨터에 둘 수 있지만, 클라우드 제공업체를 쓰면 프롬프트가 그 제공업체로 가고, 봇이나 방송 메시지는 Telegram, Discord, Bilibili 같은 연결한 플랫폼을 거칩니다.",
          "이 소프트웨어는 마우스, 키보드, 터미널, 브라우저를 제어할 수 있습니다. README는 은행, 결제, 기밀성이 높은 페이지에서 사용하지 말라고 하며 오용에 대한 책임은 사용자에게 있다고 밝힙니다. 단축 명령에는 읽기 전용 모드와 완전 자율 “Yolo” 모드가 있습니다.",
          "README에 따르면 선택 기능인 Edge TTS 엔진은 기본적으로 꺼져 있고 상업용 라이선스가 없는 제3자 엔드포인트를 사용하므로, 상업적 사용자는 약관을 직접 확인해야 합니다. 이 엔드포인트는 언제든 중단될 수 있다고도 적혀 있습니다.",
          "PromptQuorum이 읽은 README와 개인정보 처리방침에는 앱의 텔레메트리에 관한 언급이 없습니다. 방침은 웹사이트만 다루며 사이트가 분석 추적기를 쓰지 않는다고 밝힙니다. PromptQuorum은 회사명, 주소, 국가를 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Super Agent Party와 대안 비교",
        "content": [
          "다음 도구도 직접 운영하는 AI 컴패니언이나 에이전트입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Super Agent Party",
            "이럴 때 선택": "에이전트, 채팅 앱 봇, 방송 봇까지 돌리는 아바타 컴패니언을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[AIRI](/ko/power-local-llm/airi-review)",
            "이럴 때 선택": "음성 채팅과 Live2D·VRM 캐릭터를 갖춘 컴패니언을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Open-LLM-VTuber](/ko/power-local-llm/open-llm-vtuber-review)",
            "이럴 때 선택": "직접 호스팅하는 Live2D 아바타 음성 채팅 컴패니언을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[SillyTavern](/ko/local-llms/sillytavern-review)",
            "이럴 때 선택": "로어북이 있는 롤플레이와 캐릭터 채팅을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "이럴 때 선택": "장기 기억, 스킬, 채팅 앱 채널을 갖춘 개인 비서를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Super Agent Party는 무료인가요?",
            "a": "소프트웨어는 AGPL-3.0 오픈소스이며 무료로 실행할 수 있습니다. README에 따르면 비공개 소스 상업적 사용에는 프로젝트 관리자의 상업용 라이선스가 필요하고, 모델 사용료는 연결한 제공업체가 청구합니다."
          },
          {
            "q": "Intel Mac에서 실행되나요?",
            "a": "README에 따르면 macOS 빌드는 현재 Apple silicon(M 칩)만 지원합니다."
          },
          {
            "q": "브라우저에서 쓸 수 있나요?",
            "a": "Docker 이미지는 3456 포트에서 브라우저용 화면을 제공합니다. README는 이 버전에서는 데스크톱 펫을 브라우저로만 볼 수 있다고 밝힙니다."
          },
          {
            "q": "API가 있나요?",
            "a": "네. README에는 로컬 서버의 OpenAI 호환 엔드포인트와 MCP 엔드포인트가 나와 있어 다른 도구가 호출할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Super Agent Party는 3D 아바타가 있는 셀프 호스팅 AI 컴패니언에 에이전트, 채팅 앱 봇, 라이브 방송 봇까지 Ollama나 클라우드 모델로 돌리고 싶은 사용자에게 맞습니다.",
          "유의할 점: 컴퓨터와 브라우저를 제어할 수 있고, README가 민감한 페이지에서 쓰지 말라고 경고하며, 최신 릴리스가 2026년 8월 23일이고, PromptQuorum이 웹사이트에서 회사나 국가를 찾지 못했으며, PromptQuorum이 테스트하지 않았다는 점입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/heshengtao/super-agent-party#readme) — 기능, 설치, 하드웨어, 라이선스, 고지 사항.",
          "[웹사이트](https://www.agentparty.top) — 포지셔닝, 다운로드, 플랫폼.",
          "[개인정보 처리방침](https://www.agentparty.top/privacy-policy.html) — 웹사이트의 데이터 처리.",
          "[릴리스](https://github.com/heshengtao/super-agent-party/releases) — 0.4.3 버전과 설치 파일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AIRI 리뷰](/ko/power-local-llm/airi-review) — 음성 채팅과 캐릭터 모델을 갖춘 컴패니언.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Super Agent Party가 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
