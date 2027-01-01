// DeepChat Review: desktop chat and agent client for local and cloud AI
// Slug: deepchat-review
// Facts read 2026-12-20 from the GitHub repository (README, API, Releases) and the official site. Not hands-on tested, no network capture.
// Stale-project warning is OFF (repository pushed 2026-12-20).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/deepchat-review-hero-en.webp",
    "title": "DeepChat Review: Desktop Client for Local and Cloud AI",
    "seoTitle": "DeepChat Review: Local AI Desktop Chat Client with MCP",
    "intro": "DeepChat is an open-source desktop app for chatting with local and cloud AI models and for running agents. It connects to Ollama, LM Studio and many cloud providers, and adds MCP tools, Skills and remote control from messaging apps. This review covers installation, local models, what leaves your computer and what to compare.",
    "metaDescription": "DeepChat is a free Apache 2.0 desktop client for local AI through Ollama and LM Studio, plus cloud models, MCP and agents. Installers, privacy, limits.",
    "twitterDescription": "DeepChat review: a free desktop client for local and cloud AI models with MCP and agents.",
    "audience": "Desktop users who want one chat app for local models, cloud APIs and MCP tools.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deepchat review",
    "targetKeywords": [
      "deepchat review",
      "deepchat ollama",
      "deepchat mcp",
      "deepchat desktop client",
      "local ai chat client"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DeepChat lets you download and run Ollama models from inside the same app that also chats with cloud providers, per its README.** It is free and open source, and also lists LM Studio, MCP tools and Skills. Whether your chats stay on your computer depends on the model you pick.",
    "quickAnswerTop": {
      "en": {
        "question": "Does DeepChat run local AI models?",
        "answer": "Yes, by connecting to them. DeepChat manages Ollama downloads and runs from inside the app and lists LM Studio as a provider. Cloud providers can be used instead.",
        "bullets": [
          "Apache 2.0 licence; no paid plan was found.",
          "Installers for Windows, macOS and Linux, no terminal needed.",
          "The README says chat and configuration data are stored locally."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get DeepChat",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-deepchat"
      },
      {
        "label": "Local Models",
        "anchor": "local-models"
      },
      {
        "label": "How to Set Up DeepChat",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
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
            "text": "DeepChat is an open-source desktop client that puts local models, cloud models, tools and agents in one chat app."
          },
          {
            "type": "plain-terms",
            "text": "You pick a model, local or cloud, and chat with it; tools and agents plug in on the side."
          }
        ],
        "items": [
          "Connects to Ollama, LM Studio and cloud providers such as OpenAI, Anthropic, Gemini and DeepSeek.",
          "Supports MCP servers, installable Skills and ACP agents.",
          "Sessions can be controlled remotely from Telegram, Discord, Feishu/Lark, QQBot and WeChat iLink.",
          "The latest stable version is 1.2.1; pre-release builds appear every few days.",
          "A desktop app for Windows, macOS and Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested DeepChat. This review rests on the project’s own published pages."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get DeepChat",
        "content": [
          "**Download the installer for your system from GitHub Releases; no terminal is needed.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[deepchat.thinkinai.xyz](https://deepchat.thinkinai.xyz)"
          },
          {
            "Item": "Windows",
            "Link": "[.exe x64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-x64.exe) / [.exe Arm64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-arm64.exe)"
          },
          {
            "Item": "macOS",
            "Link": "[.dmg Apple silicon](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-arm64.dmg) / [.dmg Intel](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-x64.dmg)"
          },
          {
            "Item": "Linux",
            "Link": "[AppImage](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-x86_64.AppImage) / [.deb](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-amd64.deb)"
          },
          {
            "Item": "Homebrew (macOS)",
            "Link": "`brew install --cask deepchat`"
          },
          {
            "Item": "Source code",
            "Link": "[ThinkInAIXYZ/deepchat](https://github.com/ThinkInAIXYZ/deepchat)"
          },
          {
            "Item": "All releases",
            "Link": "[GitHub Releases](https://github.com/ThinkInAIXYZ/deepchat/releases)"
          },
          {
            "Item": "Download site named in the README",
            "Link": "[deepchatai.cn](https://deepchatai.cn)"
          }
        ],
        "note": "The README asks for macOS 14 or newer; on Linux the bundled OCR needs glibc 2.38. The table links the stable 1.2.1 build; a newer pre-release, 1.2.2-beta.1, is on the releases page. No minimum hardware is stated."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "DeepChat"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "DeepChat": "1.2.1 (stable)"
          },
          {
            "Attribute": "Last updated",
            "DeepChat": "1 January 2027"
          },
          {
            "Attribute": "Licence",
            "DeepChat": "Apache 2.0"
          },
          {
            "Attribute": "Platform",
            "DeepChat": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Local models",
            "DeepChat": "Ollama, LM Studio, custom endpoints"
          },
          {
            "Attribute": "Price",
            "DeepChat": "Free; no paid plan found"
          },
          {
            "Attribute": "Maker",
            "DeepChat": "ThinkInAIXYZ (GitHub organisation)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-deepchat",
        "title": "What DeepChat Does",
        "content": [
          "**DeepChat is a chat window for many models and tools at once.** Built-in providers include DeepSeek, OpenAI, Moonshot, Gemini and Anthropic, and any service that speaks the OpenAI, Gemini or Anthropic API format can be added as a custom provider.",
          "Agent features come from MCP (resources, prompts and tools over StreamableHTTP, SSE or Stdio), installable Skills and ACP agents that appear in the model selector. Chats can be forked, and search works through Brave or Bocha APIs or by reading search pages."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Local Models with Ollama and LM Studio",
        "content": [
          "**DeepChat connects to local engines; it does not replace them.** The README tells you to add API keys or configure local Ollama under Settings, then Model Providers."
        ],
        "columns": [
          "Option",
          "What it does"
        ],
        "rows": [
          {
            "Option": "Ollama",
            "What it does": "Downloads, deploys and runs models from inside DeepChat, per the README"
          },
          {
            "Option": "LM Studio",
            "What it does": "Listed as a provider; version 1.2.0 fixed its connection check"
          },
          {
            "Option": "Custom provider",
            "What it does": "Any OpenAI-, Gemini- or Anthropic-format service"
          },
          {
            "Option": "Hardware",
            "What it does": "No minimum stated; depends on the model you run"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up DeepChat",
        "numberedItems": [
          "Download the installer from GitHub Releases, or run `brew install --cask deepchat` on macOS.",
          "Open DeepChat and click the settings icon.",
          "Open the Model Providers tab and configure local Ollama, or add an API key.",
          "Start a new conversation with the + button and pick a model."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "macOS 14 or newer; Windows and Linux builds for x64 and Arm64.",
          "On Linux, the bundled OCR and S3 backup need glibc 2.38 on the listed builds.",
          "No minimum RAM or GPU is stated; the local model you run decides."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Download a model through the built-in Ollama management and chat with it.",
          "Add an MCP server so the model can call a tool, such as web search.",
          "Send messages to a running session from Telegram or Discord."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "Installing a beta build by accident: pre-releases appear often, so take the file marked as the latest release.",
          "An older Linux distribution: check the glibc version before relying on the bundled OCR.",
          "Expecting new providers to be active: those added in 1.2.1 are disabled by default.",
          "Enabling MCP presets without reading them: the release notes say some consume prepaid credit."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Whether data stays on your computer depends on the model and tools you choose.**"
        ],
        "items": [
          "The README says chat and configuration data are stored locally and that network proxies are supported.",
          "The website says all conversations and processing happen on your device; with a cloud provider configured, your prompts go to that provider.",
          "Remote control, web search and MCP services connect to outside services you set up, such as Telegram or a search API.",
          "Cloud backup to WebDAV is listed in the 1.2.0 release notes.",
          "The pages read include no privacy policy, imprint or terms, so PromptQuorum could not identify the legal entity or its country."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DeepChat vs. Alternatives",
        "content": [
          "These are other desktop chat apps for local and cloud models."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "DeepChat",
            "Pick it when": "You want Ollama, LM Studio, cloud APIs, MCP and agents in one app",
            "Price": "Free"
          },
          {
            "Tool": "[Cherry Studio](/local-llms/cherry-studio-ai-desktop-client)",
            "Pick it when": "You want a desktop client with many providers and MCP tools",
            "Price": "Free"
          },
          {
            "Tool": "[Jan](/power-local-llm/jan-review)",
            "Pick it when": "You want an app that runs models itself, offline",
            "Price": "Free"
          },
          {
            "Tool": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want to chat with your own files",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is DeepChat free?",
            "a": "The code is Apache 2.0 licensed and no paid plan was found. Cloud models you connect have their own costs."
          },
          {
            "q": "Which local engines does it work with?",
            "a": "Ollama, which it can manage, and LM Studio. Other servers work if they use the OpenAI, Gemini or Anthropic API format."
          },
          {
            "q": "Can I control it from my phone?",
            "a": "Through Telegram, Discord, Feishu/Lark, QQBot or WeChat iLink, according to the README; there is no phone app."
          },
          {
            "q": "Does it support MCP?",
            "a": "Yes: resources, prompts and tools, with one-click installation by deep link."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "DeepChat suits people who want one desktop app for local models, cloud APIs, MCP tools and agent integrations.",
          "The reservations: no privacy policy or imprint was found, hardware needs are not stated and the releases page shows frequent pre-release builds."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/ThinkInAIXYZ/deepchat) — repository, README and licence.",
          "[Releases](https://github.com/ThinkInAIXYZ/deepchat/releases) — versions and installers.",
          "[Website](https://deepchat.thinkinai.xyz) — official site.",
          "[README download page](https://deepchatai.cn) — second download site named in the README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — local AI chat apps for desktop, mobile and web compared.",
          "[Ollama Review](/power-local-llm/ollama-review) — the local engine DeepChat connects to.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://deepchat.thinkinai.xyz",
    "nugget": {
      "angle": "manage Ollama models inside the chat app",
      "fact": "The README says DeepChat controls and manages Ollama model downloads, deployments and runs without command-line operations.",
      "sourceUrl": "https://github.com/ThinkInAIXYZ/deepchat#readme",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/deepchat-review-hero-de.webp",
    "title": "DeepChat Rezension: Desktop-Client für lokale und Cloud-KI",
    "seoTitle": "DeepChat Rezension: Chat-Client für lokale KI mit MCP",
    "intro": "DeepChat ist eine Open-Source-Desktop-App zum Chatten mit lokalen und Cloud-KI-Modellen und zum Ausführen von Agenten. Sie verbindet Ollama, LM Studio und viele Cloud-Anbieter und ergänzt MCP-Werkzeuge, Skills und Fernsteuerung über Messenger. Diese Rezension zeigt Installation, lokale Modelle, was Ihren Rechner verlässt und Alternativen.",
    "metaDescription": "DeepChat ist ein kostenloser Apache-2.0-Desktop-Client für lokale KI mit Ollama und LM Studio, plus Cloud-Modelle, MCP, Agenten. Installer, Datenschutz.",
    "twitterDescription": "DeepChat Rezension: kostenloser Desktop-Client für lokale und Cloud-KI-Modelle mit MCP und Agenten.",
    "audience": "Desktop-Nutzer, die eine Chat-App für lokale Modelle, Cloud-APIs und MCP-Werkzeuge wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deepchat review",
    "targetKeywords": [
      "deepchat test",
      "deepchat ollama",
      "deepchat mcp",
      "deepchat desktop client",
      "chat client lokale ki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit DeepChat laden und starten Sie laut README Ollama-Modelle direkt in der App, die auch mit Cloud-Anbietern chattet.** Sie ist kostenlos und quelloffen und nennt außerdem LM Studio, MCP-Werkzeuge und Skills. Ob Ihre Chats auf dem Rechner bleiben, hängt vom gewählten Modell ab.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt DeepChat lokale KI-Modelle aus?",
        "answer": "Ja, indem es sich mit ihnen verbindet. DeepChat verwaltet Ollama-Downloads und -Läufe direkt in der App und führt LM Studio als Anbieter auf. Stattdessen lassen sich Cloud-Anbieter nutzen.",
        "bullets": [
          "Apache-2.0-Lizenz; ein kostenpflichtiger Tarif wurde nicht gefunden.",
          "Installer für Windows, macOS und Linux, kein Terminal nötig.",
          "Laut README werden Chat- und Konfigurationsdaten lokal gespeichert."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "DeepChat holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-deepchat"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "DeepChat einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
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
            "text": "DeepChat ist ein quelloffener Desktop-Client, der lokale Modelle, Cloud-Modelle, Werkzeuge und Agenten in einer Chat-App vereint."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen ein Modell, lokal oder in der Cloud, und chatten damit; Werkzeuge und Agenten werden daneben eingebunden."
          }
        ],
        "items": [
          "Verbindet Ollama, LM Studio und Cloud-Anbieter wie OpenAI, Anthropic, Gemini und DeepSeek.",
          "Unterstützt MCP-Server, installierbare Skills und ACP-Agenten.",
          "Sitzungen lassen sich per Telegram, Discord, Feishu/Lark, QQBot und WeChat iLink aus der Ferne steuern.",
          "Die aktuelle stabile Version ist 1.2.1; Vorabversionen erscheinen alle paar Tage.",
          "Eine Desktop-App für Windows, macOS und Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat DeepChat nicht selbst praktisch getestet. Diese Rezension stützt sich auf die veröffentlichten Seiten des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DeepChat herunterladen",
        "content": [
          "**Laden Sie den Installer für Ihr System von GitHub Releases herunter; ein Terminal ist nicht nötig.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[deepchat.thinkinai.xyz](https://deepchat.thinkinai.xyz)"
          },
          {
            "Angebot": "Windows",
            "Link": "[.exe x64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-x64.exe) / [.exe Arm64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-arm64.exe)"
          },
          {
            "Angebot": "macOS",
            "Link": "[.dmg Apple silicon](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-arm64.dmg) / [.dmg Intel](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-x64.dmg)"
          },
          {
            "Angebot": "Linux",
            "Link": "[AppImage](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-x86_64.AppImage) / [.deb](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-amd64.deb)"
          },
          {
            "Angebot": "Homebrew (macOS)",
            "Link": "`brew install --cask deepchat`"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[ThinkInAIXYZ/deepchat](https://github.com/ThinkInAIXYZ/deepchat)"
          },
          {
            "Angebot": "Alle Releases",
            "Link": "[GitHub Releases](https://github.com/ThinkInAIXYZ/deepchat/releases)"
          },
          {
            "Angebot": "Im README genannte Download-Seite",
            "Link": "[deepchatai.cn](https://deepchatai.cn)"
          }
        ],
        "note": "Laut README braucht es macOS 14 oder neuer; unter Linux benötigt die mitgelieferte OCR glibc 2.38. Die Tabelle verlinkt die stabile Version 1.2.1; eine neuere Vorabversion, 1.2.2-beta.1, steht auf der Releases-Seite. Eine Mindest-Hardware wird nicht genannt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "DeepChat"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "DeepChat": "1.2.1 (stabil)"
          },
          {
            "Merkmal": "Letztes Update",
            "DeepChat": "1. Januar 2027"
          },
          {
            "Merkmal": "Lizenz",
            "DeepChat": "Apache 2.0"
          },
          {
            "Merkmal": "Plattform",
            "DeepChat": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Lokale Modelle",
            "DeepChat": "Ollama, LM Studio, eigene Endpunkte"
          },
          {
            "Merkmal": "Preis",
            "DeepChat": "Kostenlos; kein Bezahltarif gefunden"
          },
          {
            "Merkmal": "Entwickler",
            "DeepChat": "ThinkInAIXYZ (GitHub-Organisation)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-deepchat",
        "title": "Was DeepChat kann",
        "content": [
          "**DeepChat ist ein Chatfenster für viele Modelle und Werkzeuge zugleich.** Zu den eingebauten Anbietern zählen DeepSeek, OpenAI, Moonshot, Gemini und Anthropic; jeder Dienst im OpenAI-, Gemini- oder Anthropic-API-Format lässt sich als eigener Anbieter hinzufügen.",
          "Agentenfunktionen kommen von MCP (Ressourcen, Prompts und Werkzeuge über StreamableHTTP, SSE oder Stdio), installierbaren Skills und ACP-Agenten, die in der Modellauswahl erscheinen. Chats lassen sich verzweigen, und die Suche läuft über Brave- oder Bocha-APIs oder durch das Lesen von Suchseiten."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Lokale Modelle mit Ollama und LM Studio",
        "content": [
          "**DeepChat verbindet sich mit lokalen Engines, es ersetzt sie nicht.** Laut README fügen Sie unter Einstellungen, Modellanbieter API-Schlüssel hinzu oder richten das lokale Ollama ein."
        ],
        "columns": [
          "Option",
          "Funktion"
        ],
        "rows": [
          {
            "Option": "Ollama",
            "Funktion": "Lädt, installiert und startet Modelle laut README direkt in DeepChat"
          },
          {
            "Option": "LM Studio",
            "Funktion": "Als Anbieter aufgeführt; Version 1.2.0 behob die Verbindungsprüfung"
          },
          {
            "Option": "Eigener Anbieter",
            "Funktion": "Jeder Dienst im OpenAI-, Gemini- oder Anthropic-Format"
          },
          {
            "Option": "Hardware",
            "Funktion": "Kein Minimum genannt; hängt vom Modell ab"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "DeepChat einrichten",
        "numberedItems": [
          "Installer aus den GitHub Releases laden oder unter macOS `brew install --cask deepchat` ausführen.",
          "DeepChat öffnen und auf das Einstellungssymbol klicken.",
          "Im Reiter Model Providers lokales Ollama einrichten oder einen API-Schlüssel eintragen.",
          "Mit der +-Taste eine Unterhaltung starten und ein Modell wählen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "macOS 14 oder neuer; Builds für Windows und Linux in x64 und Arm64.",
          "Unter Linux brauchen die mitgelieferte OCR und das S3-Backup bei den genannten Builds glibc 2.38.",
          "Mindestwerte für RAM oder GPU sind nicht genannt; entscheidend ist Ihr lokales Modell."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Ein Modell über die integrierte Ollama-Verwaltung laden und damit chatten.",
          "Einen MCP-Server hinzufügen, damit das Modell ein Werkzeug aufrufen kann, etwa die Websuche.",
          "Aus Telegram oder Discord Nachrichten an eine laufende Sitzung schicken."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "Versehentlich eine Beta installieren: Vorabversionen erscheinen oft, nehmen Sie die als neueste Version markierte Datei.",
          "Ältere Linux-Distribution: Prüfen Sie die glibc-Version, bevor Sie auf die mitgelieferte OCR setzen.",
          "Neue Anbieter für aktiv halten: Die in 1.2.1 ergänzten sind standardmäßig deaktiviert.",
          "MCP-Vorlagen ungelesen aktivieren: Laut Release Notes verbrauchen manche Prepaid-Guthaben."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Ob Daten auf Ihrem Rechner bleiben, hängt von Modell und Werkzeugen ab.**"
        ],
        "items": [
          "Laut README werden Chat- und Konfigurationsdaten lokal gespeichert und Netzwerk-Proxys unterstützt.",
          "Die Website sagt, alle Unterhaltungen und Verarbeitung fänden auf Ihrem Gerät statt; bei einem eingerichteten Cloud-Anbieter gehen Ihre Prompts an diesen Anbieter.",
          "Fernsteuerung, Websuche und MCP-Dienste verbinden sich mit externen Diensten, die Sie einrichten, etwa Telegram oder eine Such-API.",
          "Cloud-Backup per WebDAV steht in den Release Notes zu 1.2.0.",
          "Auf den gelesenen Seiten gibt es weder Datenschutzerklärung noch Impressum oder Nutzungsbedingungen; PromptQuorum konnte daher weder den Rechtsträger noch dessen Land bestimmen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DeepChat im Vergleich mit Alternativen",
        "content": [
          "Das sind weitere Desktop-Chat-Apps für lokale und Cloud-Modelle."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "DeepChat",
            "Sinnvoll, wenn": "Sie Ollama, LM Studio, Cloud-APIs, MCP und Agenten in einer App wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Cherry Studio](/de/local-llms/cherry-studio-ai-desktop-client)",
            "Sinnvoll, wenn": "Sie einen Desktop-Client mit vielen Anbietern und MCP-Werkzeugen wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Jan](/de/power-local-llm/jan-review)",
            "Sinnvoll, wenn": "Sie eine App wollen, die Modelle selbst offline ausführt",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Sinnvoll, wenn": "Sie mit Ihren eigenen Dateien chatten wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist DeepChat kostenlos?",
            "a": "Der Code steht unter der Apache-2.0-Lizenz, ein Bezahltarif wurde nicht gefunden. Angebundene Cloud-Modelle haben eigene Kosten."
          },
          {
            "q": "Mit welchen lokalen Engines funktioniert es?",
            "a": "Mit Ollama, das es verwalten kann, und mit LM Studio. Andere Server funktionieren, wenn sie das OpenAI-, Gemini- oder Anthropic-API-Format nutzen."
          },
          {
            "q": "Kann ich es vom Handy aus steuern?",
            "a": "Laut README über Telegram, Discord, Feishu/Lark, QQBot oder WeChat iLink; eine Handy-App gibt es nicht."
          },
          {
            "q": "Unterstützt es MCP?",
            "a": "Ja: Ressourcen, Prompts und Werkzeuge, mit Ein-Klick-Installation per Deep Link."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "DeepChat eignet sich für alle, die eine Desktop-App für lokale Modelle, Cloud-APIs, MCP-Werkzeuge und Agenten-Anbindungen wollen.",
          "Die Vorbehalte: Es wurde keine Datenschutzerklärung und kein Impressum gefunden, der Hardwarebedarf ist nicht genannt, und die Releases-Seite zeigt häufige Vorabversionen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/ThinkInAIXYZ/deepchat) — Repository, README und Lizenz.",
          "[Releases](https://github.com/ThinkInAIXYZ/deepchat/releases) — Versionen und Installer.",
          "[Website](https://deepchat.thinkinai.xyz) — offizielle Seite.",
          "[Download-Seite im README](https://deepchatai.cn) — zweite im README genannte Download-Seite."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Chat-Assistenten für lokale KI im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Apps für lokale KI-Chats auf Desktop, Handy und Web im Vergleich.",
          "[Ollama Rezension](/de/power-local-llm/ollama-review) — die lokale Engine, mit der sich DeepChat verbindet.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/deepchat-review-hero-es.webp",
    "title": "Análisis de DeepChat: cliente de escritorio para IA local y en la nube",
    "seoTitle": "Análisis de DeepChat: cliente de IA local con MCP",
    "intro": "DeepChat es una app de escritorio de código abierto para chatear con modelos de IA locales y en la nube y ejecutar agentes. Se conecta a Ollama, LM Studio y muchos proveedores en la nube, y añade herramientas MCP, Skills y control remoto desde apps de mensajería. Este análisis cubre la instalación, los modelos locales, lo que sale de tu equipo y las alternativas.",
    "metaDescription": "DeepChat es un cliente de escritorio gratuito (Apache 2.0) para IA local con Ollama y LM Studio, más modelos en la nube y MCP. Instaladores y privacidad.",
    "twitterDescription": "Análisis de DeepChat: cliente de escritorio gratuito para modelos de IA locales y en la nube, con MCP y agentes.",
    "audience": "Usuarios de escritorio que quieren una sola app de chat para modelos locales, APIs en la nube y herramientas MCP.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deepchat review",
    "targetKeywords": [
      "análisis deepchat",
      "deepchat ollama",
      "deepchat mcp",
      "cliente de escritorio deepchat",
      "chat ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Según su README, DeepChat permite descargar y ejecutar modelos de Ollama dentro de la misma app que también chatea con proveedores en la nube.** Es gratuita y de código abierto, y menciona además LM Studio, herramientas MCP y Skills. Que tus chats se queden en tu equipo depende del modelo que elijas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿DeepChat ejecuta modelos de IA locales?",
        "answer": "Sí, conectándose a ellos. DeepChat gestiona las descargas y ejecuciones de Ollama desde la propia app y lista LM Studio como proveedor. También puedes usar proveedores en la nube.",
        "bullets": [
          "Licencia Apache 2.0; no se encontró ningún plan de pago.",
          "Instaladores para Windows, macOS y Linux, sin terminal.",
          "Según el README, los datos de chat y configuración se guardan en local."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener DeepChat",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-deepchat"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Cómo configurar DeepChat",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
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
            "text": "DeepChat es un cliente de escritorio de código abierto que reúne modelos locales, modelos en la nube, herramientas y agentes en una sola app de chat."
          },
          {
            "type": "plain-terms",
            "text": "Eliges un modelo, local o en la nube, y chateas con él; las herramientas y los agentes se conectan aparte."
          }
        ],
        "items": [
          "Se conecta a Ollama, LM Studio y a proveedores en la nube como OpenAI, Anthropic, Gemini y DeepSeek.",
          "Admite servidores MCP, Skills instalables y agentes ACP.",
          "Las sesiones se pueden controlar a distancia desde Telegram, Discord, Feishu/Lark, QQBot y WeChat iLink.",
          "La última versión estable es la 1.2.1; las versiones preliminares salen cada pocos días.",
          "Una app de escritorio para Windows, macOS y Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado DeepChat en la práctica. Este análisis se basa en las páginas publicadas por el proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener DeepChat",
        "content": [
          "**Descarga el instalador de tu sistema desde GitHub Releases; no hace falta terminal.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[deepchat.thinkinai.xyz](https://deepchat.thinkinai.xyz)"
          },
          {
            "Elemento": "Windows",
            "Enlace": "[.exe x64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-x64.exe) / [.exe Arm64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-arm64.exe)"
          },
          {
            "Elemento": "macOS",
            "Enlace": "[.dmg Apple silicon](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-arm64.dmg) / [.dmg Intel](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-x64.dmg)"
          },
          {
            "Elemento": "Linux",
            "Enlace": "[AppImage](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-x86_64.AppImage) / [.deb](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-amd64.deb)"
          },
          {
            "Elemento": "Homebrew (macOS)",
            "Enlace": "`brew install --cask deepchat`"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[ThinkInAIXYZ/deepchat](https://github.com/ThinkInAIXYZ/deepchat)"
          },
          {
            "Elemento": "Todas las versiones",
            "Enlace": "[GitHub Releases](https://github.com/ThinkInAIXYZ/deepchat/releases)"
          },
          {
            "Elemento": "Sitio de descarga citado en el README",
            "Enlace": "[deepchatai.cn](https://deepchatai.cn)"
          }
        ],
        "note": "El README pide macOS 14 o posterior; en Linux, el OCR incluido necesita glibc 2.38. La tabla enlaza la versión estable 1.2.1; una versión preliminar más reciente, 1.2.2-beta.1, está en la página de versiones. No se indica un hardware mínimo."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "DeepChat"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "DeepChat": "1.2.1 (estable)"
          },
          {
            "Atributo": "Última actualización",
            "DeepChat": "1 de enero de 2027"
          },
          {
            "Atributo": "Licencia",
            "DeepChat": "Apache 2.0"
          },
          {
            "Atributo": "Plataforma",
            "DeepChat": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Modelos locales",
            "DeepChat": "Ollama, LM Studio, endpoints propios"
          },
          {
            "Atributo": "Precio",
            "DeepChat": "Gratis; no se encontró plan de pago"
          },
          {
            "Atributo": "Desarrollador",
            "DeepChat": "ThinkInAIXYZ (organización de GitHub)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-deepchat",
        "title": "Qué hace DeepChat",
        "content": [
          "**DeepChat es una ventana de chat para muchos modelos y herramientas a la vez.** Entre los proveedores integrados están DeepSeek, OpenAI, Moonshot, Gemini y Anthropic, y cualquier servicio con formato de API de OpenAI, Gemini o Anthropic se puede añadir como proveedor personalizado.",
          "Las funciones de agente vienen de MCP (recursos, prompts y herramientas por StreamableHTTP, SSE o Stdio), de Skills instalables y de agentes ACP que aparecen en el selector de modelos. Los chats se pueden bifurcar, y la búsqueda funciona con las API de Brave o Bocha o leyendo páginas de resultados."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modelos locales con Ollama y LM Studio",
        "content": [
          "**DeepChat se conecta a motores locales; no los sustituye.** Según el README, añades claves de API o configuras Ollama local en Ajustes, Proveedores de modelos."
        ],
        "columns": [
          "Opción",
          "Función"
        ],
        "rows": [
          {
            "Opción": "Ollama",
            "Función": "Descarga, despliega y ejecuta modelos desde DeepChat, según el README"
          },
          {
            "Opción": "LM Studio",
            "Función": "Listado como proveedor; la versión 1.2.0 corrigió su prueba de conexión"
          },
          {
            "Opción": "Proveedor personalizado",
            "Función": "Cualquier servicio con formato OpenAI, Gemini o Anthropic"
          },
          {
            "Opción": "Hardware",
            "Función": "No se indica mínimo; depende del modelo que uses"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar DeepChat",
        "numberedItems": [
          "Descarga el instalador desde GitHub Releases, o ejecuta `brew install --cask deepchat` en macOS.",
          "Abre DeepChat y pulsa el icono de ajustes.",
          "En la pestaña Model Providers configura Ollama local o añade una clave de API.",
          "Inicia una conversación con el botón + y elige un modelo."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "macOS 14 o posterior; versiones para Windows y Linux en x64 y Arm64.",
          "En Linux, el OCR incluido y la copia S3 necesitan glibc 2.38 en las versiones indicadas.",
          "No se indica RAM ni GPU mínima; decide el modelo local que ejecutes."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Descarga un modelo con la gestión de Ollama integrada y chatea con él.",
          "Añade un servidor MCP para que el modelo use una herramienta, como la búsqueda web.",
          "Envía mensajes a una sesión en marcha desde Telegram o Discord."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "Instalar una beta sin querer: salen a menudo, así que descarga la marcada como última versión.",
          "Distribución Linux antigua: comprueba la versión de glibc antes de contar con el OCR incluido.",
          "Esperar que los proveedores nuevos estén activos: los añadidos en 1.2.1 vienen desactivados.",
          "Activar ajustes MCP sin leerlos: según las notas, algunos consumen crédito prepagado."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Que los datos se queden en tu equipo depende del modelo y de las herramientas que elijas.**"
        ],
        "items": [
          "El README dice que los datos de chat y configuración se guardan en local y que se admiten proxies de red.",
          "El sitio web afirma que todas las conversaciones y el procesamiento ocurren en tu dispositivo; con un proveedor en la nube configurado, tus prompts se envían a ese proveedor.",
          "El control remoto, la búsqueda web y los servicios MCP se conectan a servicios externos que tú configuras, como Telegram o una API de búsqueda.",
          "Las notas de la versión 1.2.0 mencionan la copia de seguridad en la nube con WebDAV.",
          "Las páginas leídas no incluyen política de privacidad, aviso legal ni términos; por eso PromptQuorum no pudo identificar la entidad legal ni su país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DeepChat frente a las alternativas",
        "content": [
          "Son otras apps de chat de escritorio para modelos locales y en la nube."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "DeepChat",
            "Elígela si": "Quieres Ollama, LM Studio, APIs en la nube, MCP y agentes en una sola app",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Cherry Studio](/es/local-llms/cherry-studio-ai-desktop-client)",
            "Elígela si": "Quieres un cliente de escritorio con muchos proveedores y herramientas MCP",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Jan](/es/power-local-llm/jan-review)",
            "Elígela si": "Quieres una app que ejecute los modelos por sí misma, sin conexión",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "Quieres chatear con tus propios archivos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿DeepChat es gratis?",
            "a": "El código tiene licencia Apache 2.0 y no se encontró ningún plan de pago. Los modelos en la nube que conectes tienen sus propios costes."
          },
          {
            "q": "¿Con qué motores locales funciona?",
            "a": "Con Ollama, que puede gestionar, y con LM Studio. Otros servidores funcionan si usan el formato de API de OpenAI, Gemini o Anthropic."
          },
          {
            "q": "¿Puedo controlarlo desde el móvil?",
            "a": "Mediante Telegram, Discord, Feishu/Lark, QQBot o WeChat iLink, según el README; no hay app móvil."
          },
          {
            "q": "¿Admite MCP?",
            "a": "Sí: recursos, prompts y herramientas, con instalación en un clic mediante enlace profundo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "DeepChat sirve a quienes quieren una app de escritorio para modelos locales, APIs en la nube, herramientas MCP e integraciones de agentes.",
          "Las reservas: no se encontró política de privacidad ni aviso legal, no se indican los requisitos de hardware y la página de versiones muestra versiones preliminares frecuentes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/ThinkInAIXYZ/deepchat) — repositorio, README y licencia.",
          "[Releases](https://github.com/ThinkInAIXYZ/deepchat/releases) — versiones e instaladores.",
          "[Sitio web](https://deepchat.thinkinai.xyz) — sitio oficial.",
          "[Página de descarga del README](https://deepchatai.cn) — segundo sitio de descarga citado en el README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Asistentes de chat de IA local comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat de IA local para escritorio, móvil y web, comparadas.",
          "[Análisis de Ollama](/es/power-local-llm/ollama-review) — el motor local al que se conecta DeepChat.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/deepchat-review-hero-fr.webp",
    "title": "Avis sur DeepChat : client de bureau pour l’IA locale et cloud",
    "seoTitle": "Avis DeepChat : client de chat IA locale avec MCP",
    "intro": "DeepChat est une application de bureau open source pour discuter avec des modèles d’IA locaux et cloud et pour exécuter des agents. Elle se connecte à Ollama, LM Studio et à de nombreux fournisseurs cloud, et ajoute des outils MCP, des Skills et un contrôle à distance depuis des messageries. Cet avis couvre l’installation, les modèles locaux, ce qui quitte votre ordinateur et les alternatives.",
    "metaDescription": "DeepChat est un client de bureau gratuit (Apache 2.0) pour l’IA locale via Ollama et LM Studio, avec modèles cloud et MCP. Installeurs, confidentialité.",
    "twitterDescription": "Avis DeepChat : client de bureau gratuit pour modèles d’IA locaux et cloud, avec MCP et agents.",
    "audience": "Utilisateurs de bureau qui veulent une seule application de chat pour modèles locaux, API cloud et outils MCP.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deepchat review",
    "targetKeywords": [
      "avis deepchat",
      "deepchat ollama",
      "deepchat mcp",
      "client de bureau deepchat",
      "client chat ia locale"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Selon son README, DeepChat permet de télécharger et de lancer des modèles Ollama dans l’application même qui discute aussi avec des fournisseurs cloud.** Gratuite et open source, elle cite aussi LM Studio, les outils MCP et les Skills. Que vos discussions restent sur votre ordinateur dépend du modèle choisi.",
    "quickAnswerTop": {
      "fr": {
        "question": "DeepChat exécute-t-il des modèles d’IA locaux ?",
        "answer": "Oui, en s’y connectant. DeepChat gère les téléchargements et les exécutions Ollama depuis l’application et cite LM Studio comme fournisseur. Vous pouvez aussi utiliser des fournisseurs cloud.",
        "bullets": [
          "Licence Apache 2.0 ; aucune offre payante n’a été trouvée.",
          "Installeurs pour Windows, macOS et Linux, sans terminal.",
          "Selon le README, les données de discussion et de configuration sont stockées en local."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir DeepChat",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-deepchat"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Installer et configurer DeepChat",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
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
            "text": "DeepChat est un client de bureau open source qui réunit modèles locaux, modèles cloud, outils et agents dans une seule application de chat."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez un modèle, local ou cloud, et vous discutez avec lui ; les outils et agents s’y ajoutent."
          }
        ],
        "items": [
          "Se connecte à Ollama, LM Studio et à des fournisseurs cloud comme OpenAI, Anthropic, Gemini et DeepSeek.",
          "Prend en charge les serveurs MCP, des Skills installables et des agents ACP.",
          "Les sessions peuvent être pilotées à distance depuis Telegram, Discord, Feishu/Lark, QQBot et WeChat iLink.",
          "La dernière version stable est la 1.2.1 ; des préversions paraissent tous les quelques jours.",
          "Une application de bureau pour Windows, macOS et Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé DeepChat en pratique. Cet article s’appuie sur les pages publiées par le projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir DeepChat",
        "content": [
          "**Téléchargez l’installeur de votre système sur GitHub Releases ; aucun terminal n’est nécessaire.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[deepchat.thinkinai.xyz](https://deepchat.thinkinai.xyz)"
          },
          {
            "Élément": "Windows",
            "Lien": "[.exe x64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-x64.exe) / [.exe Arm64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-arm64.exe)"
          },
          {
            "Élément": "macOS",
            "Lien": "[.dmg Apple silicon](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-arm64.dmg) / [.dmg Intel](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-x64.dmg)"
          },
          {
            "Élément": "Linux",
            "Lien": "[AppImage](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-x86_64.AppImage) / [.deb](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-amd64.deb)"
          },
          {
            "Élément": "Homebrew (macOS)",
            "Lien": "`brew install --cask deepchat`"
          },
          {
            "Élément": "Code source",
            "Lien": "[ThinkInAIXYZ/deepchat](https://github.com/ThinkInAIXYZ/deepchat)"
          },
          {
            "Élément": "Toutes les versions",
            "Lien": "[GitHub Releases](https://github.com/ThinkInAIXYZ/deepchat/releases)"
          },
          {
            "Élément": "Site de téléchargement cité dans le README",
            "Lien": "[deepchatai.cn](https://deepchatai.cn)"
          }
        ],
        "note": "Le README demande macOS 14 ou plus récent ; sous Linux, l’OCR fourni exige glibc 2.38. Le tableau renvoie à la version stable 1.2.1 ; une préversion plus récente, 1.2.2-beta.1, figure sur la page des versions. Aucune configuration matérielle minimale n’est indiquée."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "DeepChat"
        ],
        "rows": [
          {
            "Critère": "Version",
            "DeepChat": "1.2.1 (stable)"
          },
          {
            "Critère": "Dernière mise à jour",
            "DeepChat": "1er janvier 2027"
          },
          {
            "Critère": "Licence",
            "DeepChat": "Apache 2.0"
          },
          {
            "Critère": "Plateforme",
            "DeepChat": "Windows, macOS, Linux"
          },
          {
            "Critère": "Modèles locaux",
            "DeepChat": "Ollama, LM Studio, points d’accès personnalisés"
          },
          {
            "Critère": "Prix",
            "DeepChat": "Gratuit ; aucune offre payante trouvée"
          },
          {
            "Critère": "Éditeur",
            "DeepChat": "ThinkInAIXYZ (organisation GitHub)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-deepchat",
        "title": "Ce que fait DeepChat",
        "content": [
          "**DeepChat est une fenêtre de chat pour de nombreux modèles et outils à la fois.** Les fournisseurs intégrés incluent DeepSeek, OpenAI, Moonshot, Gemini et Anthropic, et tout service au format d’API OpenAI, Gemini ou Anthropic peut être ajouté comme fournisseur personnalisé.",
          "Les fonctions d’agent viennent de MCP (ressources, prompts et outils via StreamableHTTP, SSE ou Stdio), de Skills installables et d’agents ACP qui apparaissent dans le sélecteur de modèle. Les conversations peuvent être bifurquées, et la recherche passe par les API Brave ou Bocha ou par la lecture de pages de recherche."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modèles locaux avec Ollama et LM Studio",
        "content": [
          "**DeepChat se connecte à des moteurs locaux ; il ne les remplace pas.** Selon le README, vous ajoutez des clés d’API ou configurez Ollama en local dans Paramètres, puis Fournisseurs de modèles."
        ],
        "columns": [
          "Option",
          "Fonction"
        ],
        "rows": [
          {
            "Option": "Ollama",
            "Fonction": "Télécharge, déploie et lance les modèles depuis DeepChat, selon le README"
          },
          {
            "Option": "LM Studio",
            "Fonction": "Cité comme fournisseur ; la 1.2.0 a corrigé son test de connexion"
          },
          {
            "Option": "Fournisseur personnalisé",
            "Fonction": "Tout service au format OpenAI, Gemini ou Anthropic"
          },
          {
            "Option": "Matériel",
            "Fonction": "Aucun minimum indiqué ; dépend du modèle utilisé"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer DeepChat",
        "numberedItems": [
          "Téléchargez l’installateur dans les GitHub Releases, ou lancez `brew install --cask deepchat` sous macOS.",
          "Ouvrez DeepChat et cliquez sur l’icône des réglages.",
          "Dans l’onglet Model Providers, configurez Ollama en local ou ajoutez une clé d’API.",
          "Créez une conversation avec le bouton + et choisissez un modèle."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "macOS 14 ou ultérieur ; versions Windows et Linux en x64 et Arm64.",
          "Sous Linux, l’OCR fourni et la sauvegarde S3 exigent glibc 2.38 sur les versions indiquées.",
          "Aucun minimum de RAM ou de GPU n’est indiqué ; c’est le modèle local qui décide."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "Téléchargez un modèle via la gestion Ollama intégrée et discutez avec lui.",
          "Ajoutez un serveur MCP pour que le modèle appelle un outil, par exemple la recherche web.",
          "Envoyez des messages à une session en cours depuis Telegram ou Discord."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "Installer une bêta par erreur : les préversions sont fréquentes, prenez le fichier marqué comme dernière version.",
          "Distribution Linux ancienne : vérifiez la version de glibc avant de compter sur l’OCR fourni.",
          "Croire les nouveaux fournisseurs actifs : ceux ajoutés en 1.2.1 sont désactivés par défaut.",
          "Activer des préréglages MCP sans les lire : selon les notes de version, certains consomment du crédit prépayé."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Que les données restent sur votre ordinateur dépend du modèle et des outils choisis.**"
        ],
        "items": [
          "Le README indique que les données de chat et de configuration sont stockées localement et que les proxys réseau sont pris en charge.",
          "Le site affirme que toutes les conversations et tous les traitements se font sur votre appareil ; avec un fournisseur cloud configuré, vos prompts lui sont envoyés.",
          "Le contrôle à distance, la recherche web et les services MCP se connectent à des services externes que vous configurez, comme Telegram ou une API de recherche.",
          "La sauvegarde cloud via WebDAV figure dans les notes de version de la 1.2.0.",
          "Les pages lues ne contiennent ni politique de confidentialité, ni mentions légales, ni conditions d’utilisation ; PromptQuorum n’a donc pas pu identifier l’entité juridique ni son pays."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DeepChat face aux alternatives",
        "content": [
          "Ce sont d’autres applications de chat de bureau pour modèles locaux et cloud."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "DeepChat",
            "À choisir si": "Vous voulez Ollama, LM Studio, API cloud, MCP et agents dans une seule application",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Cherry Studio](/fr/local-llms/cherry-studio-ai-desktop-client)",
            "À choisir si": "Vous voulez un client de bureau avec de nombreux fournisseurs et des outils MCP",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Jan](/fr/power-local-llm/jan-review)",
            "À choisir si": "Vous voulez une application qui exécute elle-même les modèles, hors ligne",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez discuter avec vos propres fichiers",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "DeepChat est-il gratuit ?",
            "a": "Le code est sous licence Apache 2.0 et aucune offre payante n’a été trouvée. Les modèles cloud que vous connectez ont leurs propres coûts."
          },
          {
            "q": "Avec quels moteurs locaux fonctionne-t-il ?",
            "a": "Avec Ollama, qu’il peut gérer, et avec LM Studio. D’autres serveurs fonctionnent s’ils utilisent le format d’API OpenAI, Gemini ou Anthropic."
          },
          {
            "q": "Puis-je le piloter depuis mon téléphone ?",
            "a": "Via Telegram, Discord, Feishu/Lark, QQBot ou WeChat iLink, selon le README ; il n’existe pas d’application mobile."
          },
          {
            "q": "Prend-il en charge MCP ?",
            "a": "Oui : ressources, prompts et outils, avec installation en un clic par lien profond."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "DeepChat convient à ceux qui veulent une application de bureau pour modèles locaux, API cloud, outils MCP et intégrations d’agents.",
          "Les réserves : aucune politique de confidentialité ni mentions légales trouvées, les besoins matériels ne sont pas indiqués et la page des versions montre de fréquentes préversions."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/ThinkInAIXYZ/deepchat) — dépôt, README et licence.",
          "[Releases](https://github.com/ThinkInAIXYZ/deepchat/releases) — versions et installeurs.",
          "[Site web](https://deepchat.thinkinai.xyz) — site officiel.",
          "[Page de téléchargement du README](https://deepchatai.cn) — second site de téléchargement cité dans le README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Assistants de chat IA locale comparés](/fr/power-local-llm/local-llm-chat-assistants-compared) — comparatif des apps de chat IA locale sur bureau, mobile et web.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — le moteur local auquel DeepChat se connecte.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/deepchat-review-hero-ja.webp",
    "title": "DeepChatレビュー：ローカルAIとクラウドAI対応のデスクトップクライアント",
    "seoTitle": "DeepChatレビュー：MCP対応のローカルAIチャット",
    "intro": "DeepChatは、ローカルAIとクラウドAIのモデルとチャットし、エージェントも動かせるオープンソースのデスクトップアプリです。OllamaやLM Studio、多数のクラウドサービスに接続し、MCPツール、Skills、メッセージアプリからの遠隔操作も備えます。このレビューでは導入、ローカルモデル、外部に出る情報、代替候補を扱います。",
    "metaDescription": "DeepChatはOllamaとLM StudioでローカルAIを使える無料のApache 2.0デスクトップクライアントです。クラウドモデル、MCP、エージェントにも対応。導入と制限を解説します。",
    "twitterDescription": "DeepChatレビュー：ローカルAIとクラウドAIに対応する無料のデスクトップクライアント。MCPとエージェントも利用可。",
    "audience": "ローカルモデル、クラウドAPI、MCPツールを1つのチャットアプリで使いたいデスクトップユーザー向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deepchat review",
    "targetKeywords": [
      "deepchat レビュー",
      "deepchat ollama",
      "deepchat mcp",
      "deepchat デスクトップ",
      "ローカルAI チャットクライアント"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**READMEによれば、DeepChatはクラウドサービスとの会話もできるアプリの中から、Ollamaのモデルをダウンロードして実行できます。** 無料のオープンソースで、LM Studio、MCPツール、Skillsにも対応すると記載されています。会話が手元に残るかは選ぶモデル次第です。",
    "quickAnswerTop": {
      "ja": {
        "question": "DeepChatはローカルAIモデルを動かせますか？",
        "answer": "はい、接続して使います。DeepChatはアプリ内でOllamaのダウンロードと実行を管理し、LM Studioもプロバイダーとして挙げています。クラウドサービスを使うことも可能です。",
        "bullets": [
          "ライセンスはApache 2.0で、有料プランは見つかりませんでした。",
          "Windows、macOS、Linux用のインストーラーがあり、ターミナルは不要です。",
          "READMEによると、チャットと設定のデータはローカルに保存されます。"
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "DeepChatの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-deepchat"
      },
      {
        "label": "ローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "DeepChatのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "使い方の例",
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
            "text": "DeepChatは、ローカルモデル、クラウドモデル、ツール、エージェントを1つのチャットアプリにまとめるオープンソースのデスクトップクライアントです。"
          },
          {
            "type": "plain-terms",
            "text": "ローカルまたはクラウドのモデルを選んでチャットし、ツールやエージェントを横から追加します。"
          }
        ],
        "items": [
          "Ollama、LM Studio、OpenAI、Anthropic、Gemini、DeepSeekなどのクラウドサービスに接続できます。",
          "MCPサーバー、追加できるSkills、ACPエージェントに対応しています。",
          "Telegram、Discord、Feishu/Lark、QQBot、WeChat iLinkからセッションを遠隔操作できます。",
          "最新の安定版は1.2.1で、プレリリース版は数日おきに公開されています。",
          "Windows、macOS、Linux向けのデスクトップアプリです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはDeepChatを実機で検証していません。本レビューはプロジェクトが公開している情報に基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DeepChatの入手方法",
        "content": [
          "**お使いのOS用インストーラーをGitHub Releasesからダウンロードします。ターミナルは不要です。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[deepchat.thinkinai.xyz](https://deepchat.thinkinai.xyz)"
          },
          {
            "項目": "Windows",
            "リンク": "[.exe x64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-x64.exe) / [.exe Arm64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-arm64.exe)"
          },
          {
            "項目": "macOS",
            "リンク": "[.dmg Apple silicon](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-arm64.dmg) / [.dmg Intel](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-x64.dmg)"
          },
          {
            "項目": "Linux",
            "リンク": "[AppImage](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-x86_64.AppImage) / [.deb](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-amd64.deb)"
          },
          {
            "項目": "Homebrew（macOS）",
            "リンク": "`brew install --cask deepchat`"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ThinkInAIXYZ/deepchat](https://github.com/ThinkInAIXYZ/deepchat)"
          },
          {
            "項目": "全リリース",
            "リンク": "[GitHub Releases](https://github.com/ThinkInAIXYZ/deepchat/releases)"
          },
          {
            "項目": "READMEに記載のダウンロードサイト",
            "リンク": "[deepchatai.cn](https://deepchatai.cn)"
          }
        ],
        "note": "READMEではmacOS 14以降が必要とされ、Linuxでは同梱のOCRにglibc 2.38が必要です。表のリンクは安定版1.2.1です。より新しいプレリリース版1.2.2-beta.1もリリースページにあります。最小ハードウェア要件は記載されていません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "DeepChat"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "DeepChat": "1.2.1（安定版）"
          },
          {
            "項目": "最終更新",
            "DeepChat": "2027年1月1日"
          },
          {
            "項目": "ライセンス",
            "DeepChat": "Apache 2.0"
          },
          {
            "項目": "対応環境",
            "DeepChat": "Windows、macOS、Linux"
          },
          {
            "項目": "ローカルモデル",
            "DeepChat": "Ollama、LM Studio、カスタムエンドポイント"
          },
          {
            "項目": "料金",
            "DeepChat": "無料。有料プランは見つからず"
          },
          {
            "項目": "開発元",
            "DeepChat": "ThinkInAIXYZ（GitHub組織）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-deepchat",
        "title": "DeepChatでできること",
        "content": [
          "**DeepChatは、多数のモデルとツールを同時に扱えるチャット画面です。** 組み込みのプロバイダーにはDeepSeek、OpenAI、Moonshot、Gemini、Anthropicなどがあり、OpenAI、Gemini、Anthropic形式のAPIを持つサービスはカスタムプロバイダーとして追加できます。",
          "エージェント機能は、MCP（StreamableHTTP、SSE、Stdio経由のリソース、プロンプト、ツール）、追加可能なSkills、モデル選択に表示されるACPエージェントで実現します。会話は分岐でき、検索はBraveやBochaのAPI、または検索ページの読み取りで行います。"
        ]
      },
      "details": {
        "id": "local-models",
        "title": "OllamaとLM Studioでローカルモデルを使う",
        "content": [
          "**DeepChatはローカルエンジンに接続するもので、エンジンの代わりにはなりません。** READMEでは、設定のモデルプロバイダーでAPIキーを追加するか、ローカルのOllamaを設定します。"
        ],
        "columns": [
          "オプション",
          "役割"
        ],
        "rows": [
          {
            "オプション": "Ollama",
            "役割": "READMEによると、DeepChat内でモデルのダウンロード、展開、実行を行えます"
          },
          {
            "オプション": "LM Studio",
            "役割": "プロバイダーとして記載。1.2.0で接続チェックが修正されました"
          },
          {
            "オプション": "カスタムプロバイダー",
            "役割": "OpenAI、Gemini、Anthropic形式のサービス"
          },
          {
            "オプション": "ハードウェア",
            "役割": "最小要件の記載なし。実行するモデル次第です"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "DeepChatのセットアップ手順",
        "numberedItems": [
          "GitHub Releasesからインストーラーを入手するか、macOSでは`brew install --cask deepchat`を実行します。",
          "DeepChatを開き、設定アイコンをクリックします。",
          "Model Providersタブでローカルの Ollamaを設定するか、APIキーを追加します。",
          "「+」ボタンで会話を始め、モデルを選びます。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "動作要件",
        "items": [
          "macOS 14以降。WindowsとLinuxはx64版とArm64版があります。",
          "Linuxでは、該当ビルドの同梱OCRとS3バックアップにglibc 2.38が必要です。",
          "RAMやGPUの最低要件は記載されていません。使うローカルモデル次第です。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "内蔵のOllama管理でモデルをダウンロードして会話します。",
          "MCPサーバーを追加し、Web検索などのツールをモデルから呼び出します。",
          "TelegramやDiscordから実行中のセッションにメッセージを送ります。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "誤ってベータ版を入れる：プレリリースは頻繁に出るため、最新リリースと表示されたファイルを選びます。",
          "古いLinuxディストリビューション：同梱OCRを使う前にglibcのバージョンを確認します。",
          "新しいプロバイダーが有効だと思い込む：1.2.1で追加されたものは初期状態で無効です。",
          "MCPプリセットを内容確認せず有効にする：リリースノートによると前払いクレジットを消費するものがあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**データが手元に残るかどうかは、選ぶモデルとツール次第です。**"
        ],
        "items": [
          "READMEでは、チャットと設定のデータはローカルに保存され、ネットワークプロキシに対応するとされています。",
          "公式サイトは、すべての会話と処理がお使いの端末上で行われるとしています。クラウドサービスを設定した場合、プロンプトはそのサービスに送られます。",
          "遠隔操作、Web検索、MCPサービスは、Telegramや検索APIなど、利用者が設定した外部サービスに接続します。",
          "WebDAVへのクラウドバックアップは1.2.0のリリースノートに記載があります。",
          "読んだページにはプライバシーポリシー、運営者情報、利用規約がなく、PromptQuorumは運営法人とその国を特定できませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DeepChatと代替候補",
        "content": [
          "次も、ローカルモデルとクラウドモデルに対応するデスクトップのチャットアプリです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "DeepChat",
            "向いている場合": "Ollama、LM Studio、クラウドAPI、MCP、エージェントを1つのアプリで使いたい",
            "料金": "無料"
          },
          {
            "ツール": "[Cherry Studio](/ja/local-llms/cherry-studio-ai-desktop-client)",
            "向いている場合": "多数のプロバイダーとMCPツールを備えたデスクトップクライアントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Jan](/ja/power-local-llm/jan-review)",
            "向いている場合": "アプリ自身がモデルをオフラインで動かすタイプがよい",
            "料金": "無料"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "自分のファイルとチャットしたい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "DeepChatは無料ですか？",
            "a": "コードはApache 2.0ライセンスで、有料プランは見つかりませんでした。接続するクラウドモデルには別途費用がかかります。"
          },
          {
            "q": "どのローカルエンジンに対応していますか？",
            "a": "管理機能のあるOllamaとLM Studioです。ほかのサーバーも、OpenAI、Gemini、Anthropic形式のAPIなら使えます。"
          },
          {
            "q": "スマートフォンから操作できますか？",
            "a": "READMEによると、Telegram、Discord、Feishu/Lark、QQBot、WeChat iLinkから操作できます。スマートフォン用アプリはありません。"
          },
          {
            "q": "MCPに対応していますか？",
            "a": "はい。リソース、プロンプト、ツールに対応し、ディープリンクでワンクリック導入できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "DeepChatは、ローカルモデル、クラウドAPI、MCPツール、エージェント連携を1つのデスクトップアプリで使いたい人に向いています。",
          "留意点は、プライバシーポリシーや運営者情報が見つからないこと、ハードウェア要件の記載がないこと、リリースページにプレリリース版が頻繁に並ぶことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/ThinkInAIXYZ/deepchat) — リポジトリ、README、ライセンス。",
          "[Releases](https://github.com/ThinkInAIXYZ/deepchat/releases) — バージョンとインストーラー。",
          "[公式サイト](https://deepchat.thinkinai.xyz) — 公式ウェブサイト。",
          "[READMEのダウンロードページ](https://deepchatai.cn) — READMEに記載された2つ目のダウンロードサイト。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — デスクトップ、モバイル、WebのローカルAIチャットアプリ比較。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — DeepChatが接続するローカルエンジン。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/deepchat-review-hero-zh.webp",
    "title": "DeepChat 评测：支持本地与云端 AI 的桌面客户端",
    "seoTitle": "DeepChat 评测：支持 MCP 的本地 AI 聊天客户端",
    "intro": "DeepChat 是一款开源桌面应用，可与本地和云端 AI 模型聊天并运行智能体。它连接 Ollama、LM Studio 和众多云服务商，并提供 MCP 工具、Skills 以及通过消息应用远程控制。本文介绍安装方式、本地模型、哪些数据会离开你的电脑以及同类工具。",
    "metaDescription": "DeepChat 是免费的 Apache 2.0 桌面客户端，可通过 Ollama 和 LM Studio 使用本地 AI，也支持云端模型、MCP 与智能体。介绍安装包、隐私与限制。",
    "twitterDescription": "DeepChat 评测：免费的桌面客户端，支持本地与云端 AI 模型、MCP 和智能体。",
    "audience": "想用一个聊天应用同时使用本地模型、云端 API 和 MCP 工具的桌面用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deepchat review",
    "targetKeywords": [
      "deepchat 评测",
      "deepchat ollama",
      "deepchat mcp",
      "deepchat 桌面客户端",
      "本地 ai 聊天客户端"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据 README，DeepChat 可在同一个应用里下载并运行 Ollama 模型，同时也能与云服务商对话。** 它免费开源，还列出支持 LM Studio、MCP 工具和 Skills。聊天内容是否留在本机取决于所选模型。",
    "quickAnswerTop": {
      "zh": {
        "question": "DeepChat 能运行本地 AI 模型吗？",
        "answer": "可以，方式是连接本地引擎。DeepChat 能在应用内管理 Ollama 的模型下载和运行，并把 LM Studio 列为服务商。你也可以改用云服务商。",
        "bullets": [
          "Apache 2.0 许可证；未发现付费方案。",
          "提供 Windows、macOS 和 Linux 安装包，无需终端。",
          "README 称聊天和配置数据保存在本地。"
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 DeepChat",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-deepchat"
      },
      {
        "label": "本地模型",
        "anchor": "local-models"
      },
      {
        "label": "DeepChat 安装与设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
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
            "text": "DeepChat 是一款开源桌面客户端，把本地模型、云端模型、工具和智能体整合在一个聊天应用中。"
          },
          {
            "type": "plain-terms",
            "text": "你选择本地或云端模型并与之聊天，工具和智能体在旁边接入。"
          }
        ],
        "items": [
          "可连接 Ollama、LM Studio，以及 OpenAI、Anthropic、Gemini、DeepSeek 等云服务商。",
          "支持 MCP 服务器、可安装的 Skills 和 ACP 智能体。",
          "可通过 Telegram、Discord、飞书/Lark、QQBot 和 WeChat iLink 远程控制会话。",
          "最新稳定版为 1.2.1，预发布版本每隔几天出现一次。",
          "适用于 Windows、macOS 和 Linux 的桌面应用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 DeepChat 做实机测试。本评测依据项目自己发布的页面。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 DeepChat",
        "content": [
          "**从 GitHub Releases 下载适合你系统的安装包，无需使用终端。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[deepchat.thinkinai.xyz](https://deepchat.thinkinai.xyz)"
          },
          {
            "项目": "Windows",
            "链接": "[.exe x64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-x64.exe) / [.exe Arm64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-arm64.exe)"
          },
          {
            "项目": "macOS",
            "链接": "[.dmg Apple silicon](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-arm64.dmg) / [.dmg Intel](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-x64.dmg)"
          },
          {
            "项目": "Linux",
            "链接": "[AppImage](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-x86_64.AppImage) / [.deb](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-amd64.deb)"
          },
          {
            "项目": "Homebrew（macOS）",
            "链接": "`brew install --cask deepchat`"
          },
          {
            "项目": "源代码",
            "链接": "[ThinkInAIXYZ/deepchat](https://github.com/ThinkInAIXYZ/deepchat)"
          },
          {
            "项目": "全部版本",
            "链接": "[GitHub Releases](https://github.com/ThinkInAIXYZ/deepchat/releases)"
          },
          {
            "项目": "README 中列出的下载站点",
            "链接": "[deepchatai.cn](https://deepchatai.cn)"
          }
        ],
        "note": "README 要求 macOS 14 或更新版本；在 Linux 上，内置 OCR 需要 glibc 2.38。表中链接的是稳定版 1.2.1，更新的预发布版 1.2.2-beta.1 在版本页面。未说明最低硬件要求。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "DeepChat"
        ],
        "rows": [
          {
            "项目": "版本",
            "DeepChat": "1.2.1（稳定版）"
          },
          {
            "项目": "最后更新",
            "DeepChat": "2027年1月1日"
          },
          {
            "项目": "许可证",
            "DeepChat": "Apache 2.0"
          },
          {
            "项目": "平台",
            "DeepChat": "Windows、macOS、Linux"
          },
          {
            "项目": "本地模型",
            "DeepChat": "Ollama、LM Studio、自定义端点"
          },
          {
            "项目": "价格",
            "DeepChat": "免费；未发现付费方案"
          },
          {
            "项目": "开发方",
            "DeepChat": "ThinkInAIXYZ（GitHub 组织）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-deepchat",
        "title": "DeepChat 的功能",
        "content": [
          "**DeepChat 是同时面向多种模型和工具的聊天窗口。** 内置服务商包括 DeepSeek、OpenAI、Moonshot、Gemini 和 Anthropic，任何采用 OpenAI、Gemini 或 Anthropic API 格式的服务都可以添加为自定义服务商。",
          "智能体功能来自 MCP（通过 StreamableHTTP、SSE 或 Stdio 提供资源、提示词和工具）、可安装的 Skills，以及出现在模型选择器里的 ACP 智能体。对话可以分叉，搜索可使用 Brave 或 Bocha API，也可通过读取搜索页面完成。"
        ]
      },
      "details": {
        "id": "local-models",
        "title": "通过 Ollama 和 LM Studio 使用本地模型",
        "content": [
          "**DeepChat 连接本地引擎，而不是取代它们。** 按 README 的说明，在设置的“模型服务商”中添加 API 密钥或配置本地 Ollama。"
        ],
        "columns": [
          "选项",
          "作用"
        ],
        "rows": [
          {
            "选项": "Ollama",
            "作用": "据 README，可在 DeepChat 内下载、部署和运行模型"
          },
          {
            "选项": "LM Studio",
            "作用": "列为服务商；1.2.0 版修复了连接检查"
          },
          {
            "选项": "自定义服务商",
            "作用": "任何 OpenAI、Gemini 或 Anthropic 格式的服务"
          },
          {
            "选项": "硬件",
            "作用": "未说明最低要求；取决于所运行的模型"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "DeepChat 安装与设置步骤",
        "numberedItems": [
          "从 GitHub Releases 下载安装包，macOS 也可运行 `brew install --cask deepchat`。",
          "打开 DeepChat，点击设置图标。",
          "在 Model Providers 标签页配置本地 Ollama，或添加 API 密钥。",
          "点击“+”新建对话并选择模型。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "需要 macOS 14 或更高版本；Windows 和 Linux 提供 x64 与 Arm64 版本。",
          "在 Linux 上，所列版本的内置 OCR 和 S3 备份需要 glibc 2.38。",
          "未给出最低内存或显卡要求，取决于你运行的本地模型。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "通过内置的 Ollama 管理下载模型并对话。",
          "添加 MCP 服务器，让模型调用网页搜索等工具。",
          "从 Telegram 或 Discord 向运行中的会话发消息。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "误装测试版：预发布版本很频繁，请下载标为最新正式版的文件。",
          "旧版 Linux 发行版：依赖内置 OCR 前先确认 glibc 版本。",
          "以为新服务商默认可用：1.2.1 新增的服务商默认关闭。",
          "不看说明就启用 MCP 预设：发布说明称部分预设会消耗预付额度。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**数据是否留在你的电脑上，取决于你选择的模型和工具。**"
        ],
        "items": [
          "README 称聊天和配置数据保存在本地，并支持网络代理。",
          "官网称所有对话和数据处理都在你的设备上进行；若配置了云服务商，你的提示词会发送给该服务商。",
          "远程控制、网页搜索和 MCP 服务会连接你自己设置的外部服务，例如 Telegram 或搜索 API。",
          "1.2.0 的发布说明中提到了通过 WebDAV 进行云备份。",
          "所读页面没有隐私政策、运营者信息或服务条款，因此 PromptQuorum 无法确定运营主体及其所在国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DeepChat 与同类工具",
        "content": [
          "以下也是支持本地和云端模型的桌面聊天应用。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "DeepChat",
            "适合场景": "想在一个应用里使用 Ollama、LM Studio、云端 API、MCP 和智能体",
            "价格": "免费"
          },
          {
            "工具": "[Cherry Studio](/zh/local-llms/cherry-studio-ai-desktop-client)",
            "适合场景": "想要支持众多服务商和 MCP 工具的桌面客户端",
            "价格": "免费"
          },
          {
            "工具": "[Jan](/zh/power-local-llm/jan-review)",
            "适合场景": "想要自己离线运行模型的应用",
            "价格": "免费"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合场景": "想与自己的文件聊天",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "DeepChat 免费吗？",
            "a": "代码采用 Apache 2.0 许可证，未发现付费方案。你连接的云端模型另有费用。"
          },
          {
            "q": "它支持哪些本地引擎？",
            "a": "Ollama（可由它管理）和 LM Studio。其他服务器只要采用 OpenAI、Gemini 或 Anthropic API 格式也可使用。"
          },
          {
            "q": "能用手机控制吗？",
            "a": "据 README，可通过 Telegram、Discord、飞书/Lark、QQBot 或 WeChat iLink 控制；没有手机应用。"
          },
          {
            "q": "支持 MCP 吗？",
            "a": "支持：资源、提示词和工具，可通过深度链接一键安装。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "DeepChat 适合想用一个桌面应用同时使用本地模型、云端 API、MCP 工具和智能体集成的人。",
          "需要注意：未发现隐私政策或运营者信息，未说明硬件需求，版本页面上预发布版本很频繁。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/ThinkInAIXYZ/deepchat) — 代码仓库、README 和许可证。",
          "[Releases](https://github.com/ThinkInAIXYZ/deepchat/releases) — 版本与安装包。",
          "[官网](https://deepchat.thinkinai.xyz) — 官方网站。",
          "[README 中的下载页](https://deepchatai.cn) — README 中列出的第二个下载站点。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 桌面、移动和网页端本地 AI 聊天应用对比。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — DeepChat 所连接的本地引擎。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/deepchat-review-hero-pt.webp",
    "title": "Análise do DeepChat: cliente desktop para IA local e na nuvem",
    "seoTitle": "Análise do DeepChat: cliente desktop de IA local com MCP",
    "intro": "O DeepChat é um app desktop de código aberto para conversar com modelos de IA locais e na nuvem e executar agentes. Ele se conecta ao Ollama, ao LM Studio e a muitos provedores na nuvem, e acrescenta ferramentas MCP, Skills e controle remoto por apps de mensagens. Esta análise cobre a instalação, os modelos locais, o que sai do seu computador e as alternativas.",
    "metaDescription": "O DeepChat é um cliente desktop gratuito (Apache 2.0) para IA local com Ollama e LM Studio, além de modelos na nuvem e MCP. Instaladores e privacidade.",
    "twitterDescription": "Análise do DeepChat: cliente desktop gratuito para modelos de IA locais e na nuvem, com MCP e agentes.",
    "audience": "Usuários de desktop que querem um único app de chat para modelos locais, APIs na nuvem e ferramentas MCP.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deepchat review",
    "targetKeywords": [
      "análise deepchat",
      "deepchat ollama",
      "deepchat mcp",
      "cliente desktop deepchat",
      "chat ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Segundo o README, o DeepChat permite baixar e executar modelos do Ollama no mesmo app que também conversa com provedores na nuvem.** É gratuito e de código aberto, e cita ainda LM Studio, ferramentas MCP e Skills. Se suas conversas ficam no computador depende do modelo escolhido.",
    "quickAnswerTop": {
      "pt": {
        "question": "O DeepChat executa modelos de IA locais?",
        "answer": "Sim, conectando-se a eles. O DeepChat gerencia downloads e execuções do Ollama dentro do app e lista o LM Studio como provedor. Também é possível usar provedores na nuvem.",
        "bullets": [
          "Licença Apache 2.0; nenhum plano pago foi encontrado.",
          "Instaladores para Windows, macOS e Linux, sem terminal.",
          "Segundo o README, os dados de conversas e configuração ficam armazenados localmente."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o DeepChat",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-deepchat"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Como configurar o DeepChat",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
            "text": "O DeepChat é um cliente desktop de código aberto que reúne modelos locais, modelos na nuvem, ferramentas e agentes em um só app de chat."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe um modelo, local ou na nuvem, e conversa com ele; ferramentas e agentes se conectam ao lado."
          }
        ],
        "items": [
          "Conecta-se ao Ollama, ao LM Studio e a provedores na nuvem como OpenAI, Anthropic, Gemini e DeepSeek.",
          "Oferece suporte a servidores MCP, Skills instaláveis e agentes ACP.",
          "As sessões podem ser controladas remotamente pelo Telegram, Discord, Feishu/Lark, QQBot e WeChat iLink.",
          "A versão estável mais recente é a 1.2.1; versões preliminares saem a cada poucos dias.",
          "Um app desktop para Windows, macOS e Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o DeepChat na prática. Esta análise se baseia nas páginas publicadas pelo projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o DeepChat",
        "content": [
          "**Baixe o instalador do seu sistema no GitHub Releases; não é preciso terminal.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[deepchat.thinkinai.xyz](https://deepchat.thinkinai.xyz)"
          },
          {
            "Item": "Windows",
            "Link": "[.exe x64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-x64.exe) / [.exe Arm64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-arm64.exe)"
          },
          {
            "Item": "macOS",
            "Link": "[.dmg Apple silicon](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-arm64.dmg) / [.dmg Intel](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-x64.dmg)"
          },
          {
            "Item": "Linux",
            "Link": "[AppImage](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-x86_64.AppImage) / [.deb](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-amd64.deb)"
          },
          {
            "Item": "Homebrew (macOS)",
            "Link": "`brew install --cask deepchat`"
          },
          {
            "Item": "Código-fonte",
            "Link": "[ThinkInAIXYZ/deepchat](https://github.com/ThinkInAIXYZ/deepchat)"
          },
          {
            "Item": "Todas as versões",
            "Link": "[GitHub Releases](https://github.com/ThinkInAIXYZ/deepchat/releases)"
          },
          {
            "Item": "Site de download citado no README",
            "Link": "[deepchatai.cn](https://deepchatai.cn)"
          }
        ],
        "note": "O README pede macOS 14 ou superior; no Linux, o OCR incluído exige glibc 2.38. A tabela leva à versão estável 1.2.1; uma pré-versão mais nova, a 1.2.2-beta.1, está na página de versões. Nenhum hardware mínimo é informado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "DeepChat"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "DeepChat": "1.2.1 (estável)"
          },
          {
            "Atributo": "Última atualização",
            "DeepChat": "1 de janeiro de 2027"
          },
          {
            "Atributo": "Licença",
            "DeepChat": "Apache 2.0"
          },
          {
            "Atributo": "Plataforma",
            "DeepChat": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Modelos locais",
            "DeepChat": "Ollama, LM Studio, endpoints próprios"
          },
          {
            "Atributo": "Preço",
            "DeepChat": "Grátis; nenhum plano pago encontrado"
          },
          {
            "Atributo": "Desenvolvedor",
            "DeepChat": "ThinkInAIXYZ (organização do GitHub)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-deepchat",
        "title": "O que o DeepChat faz",
        "content": [
          "**O DeepChat é uma janela de chat para vários modelos e ferramentas ao mesmo tempo.** Entre os provedores integrados estão DeepSeek, OpenAI, Moonshot, Gemini e Anthropic, e qualquer serviço no formato de API da OpenAI, do Gemini ou da Anthropic pode ser adicionado como provedor personalizado.",
          "Os recursos de agente vêm do MCP (recursos, prompts e ferramentas via StreamableHTTP, SSE ou Stdio), de Skills instaláveis e de agentes ACP que aparecem no seletor de modelos. As conversas podem ser ramificadas, e a busca funciona pelas APIs do Brave ou do Bocha ou lendo páginas de resultados."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modelos locais com Ollama e LM Studio",
        "content": [
          "**O DeepChat se conecta a motores locais; ele não os substitui.** Segundo o README, você adiciona chaves de API ou configura o Ollama local em Configurações, Provedores de modelos."
        ],
        "columns": [
          "Opção",
          "Função"
        ],
        "rows": [
          {
            "Opção": "Ollama",
            "Função": "Baixa, instala e executa modelos dentro do DeepChat, segundo o README"
          },
          {
            "Opção": "LM Studio",
            "Função": "Listado como provedor; a versão 1.2.0 corrigiu o teste de conexão"
          },
          {
            "Opção": "Provedor personalizado",
            "Função": "Qualquer serviço no formato OpenAI, Gemini ou Anthropic"
          },
          {
            "Opção": "Hardware",
            "Função": "Sem mínimo informado; depende do modelo usado"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o DeepChat",
        "numberedItems": [
          "Baixe o instalador nos GitHub Releases, ou rode `brew install --cask deepchat` no macOS.",
          "Abra o DeepChat e clique no ícone de configurações.",
          "Na aba Model Providers, configure o Ollama local ou adicione uma chave de API.",
          "Inicie uma conversa no botão + e escolha um modelo."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "macOS 14 ou mais recente; versões para Windows e Linux em x64 e Arm64.",
          "No Linux, o OCR incluído e o backup S3 exigem glibc 2.38 nas versões indicadas.",
          "Não há RAM nem GPU mínima informada; quem decide é o modelo local."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Baixe um modelo pela gestão integrada do Ollama e converse com ele.",
          "Adicione um servidor MCP para o modelo chamar uma ferramenta, como busca na web.",
          "Envie mensagens a uma sessão em andamento pelo Telegram ou Discord."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "Instalar uma beta sem querer: elas saem com frequência, então pegue o arquivo marcado como última versão.",
          "Distribuição Linux antiga: confira a versão da glibc antes de contar com o OCR incluído.",
          "Esperar que provedores novos estejam ativos: os adicionados na 1.2.1 vêm desativados.",
          "Ativar predefinições MCP sem ler: segundo as notas, algumas consomem crédito pré-pago."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Se os dados ficam no seu computador depende do modelo e das ferramentas escolhidos.**"
        ],
        "items": [
          "O README diz que os dados de chat e de configuração são armazenados localmente e que proxies de rede são aceitos.",
          "O site afirma que todas as conversas e todo o processamento acontecem no seu dispositivo; com um provedor na nuvem configurado, seus prompts vão para esse provedor.",
          "Controle remoto, busca na web e serviços MCP se conectam a serviços externos que você configura, como o Telegram ou uma API de busca.",
          "O backup na nuvem via WebDAV consta nas notas da versão 1.2.0.",
          "As páginas lidas não trazem política de privacidade, aviso legal nem termos; por isso o PromptQuorum não conseguiu identificar a entidade jurídica nem o país dela."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DeepChat e as alternativas",
        "content": [
          "São outros apps de chat desktop para modelos locais e na nuvem."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "DeepChat",
            "Escolha se": "Você quer Ollama, LM Studio, APIs na nuvem, MCP e agentes em um só app",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Cherry Studio](/pt/local-llms/cherry-studio-ai-desktop-client)",
            "Escolha se": "Você quer um cliente desktop com muitos provedores e ferramentas MCP",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Jan](/pt/power-local-llm/jan-review)",
            "Escolha se": "Você quer um app que execute os modelos sozinho, offline",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha se": "Você quer conversar com seus próprios arquivos",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O DeepChat é gratuito?",
            "a": "O código tem licença Apache 2.0 e nenhum plano pago foi encontrado. Os modelos na nuvem que você conecta têm custos próprios."
          },
          {
            "q": "Com quais motores locais ele funciona?",
            "a": "Com o Ollama, que ele pode gerenciar, e com o LM Studio. Outros servidores funcionam se usarem o formato de API da OpenAI, do Gemini ou da Anthropic."
          },
          {
            "q": "Posso controlá-lo pelo celular?",
            "a": "Pelo Telegram, Discord, Feishu/Lark, QQBot ou WeChat iLink, segundo o README; não há app para celular."
          },
          {
            "q": "Ele aceita MCP?",
            "a": "Sim: recursos, prompts e ferramentas, com instalação em um clique por deep link."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O DeepChat serve a quem quer um app desktop para modelos locais, APIs na nuvem, ferramentas MCP e integrações de agentes.",
          "As ressalvas: nenhuma política de privacidade ou aviso legal foi encontrada, os requisitos de hardware não são informados e a página de versões mostra pré-versões frequentes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/ThinkInAIXYZ/deepchat) — repositório, README e licença.",
          "[Releases](https://github.com/ThinkInAIXYZ/deepchat/releases) — versões e instaladores.",
          "[Site](https://deepchat.thinkinai.xyz) — site oficial.",
          "[Página de download do README](https://deepchatai.cn) — segundo site de download citado no README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Assistentes de chat de IA local comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat de IA local para desktop, celular e web, comparados.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o motor local ao qual o DeepChat se conecta.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/deepchat-review-hero-ar.webp",
    "title": "مراجعة DeepChat: عميل سطح مكتب للذكاء الاصطناعي المحلي والسحابي",
    "seoTitle": "مراجعة DeepChat: دردشة سطح مكتب للذكاء المحلي مع MCP",
    "intro": "DeepChat تطبيق سطح مكتب مفتوح المصدر للدردشة مع نماذج ذكاء اصطناعي محلية وسحابية وتشغيل الوكلاء. يتصل بـ Ollama وLM Studio ومزودين سحابيين كثر، ويضيف أدوات MCP وSkills والتحكم عن بُعد من تطبيقات المراسلة. تغطي هذه المراجعة التثبيت والنماذج المحلية وما يغادر حاسوبك والبدائل.",
    "metaDescription": "DeepChat عميل سطح مكتب مجاني برخصة Apache 2.0 للذكاء الاصطناعي المحلي عبر Ollama وLM Studio، مع نماذج سحابية وMCP ووكلاء. المثبّتات والخصوصية والقيود.",
    "twitterDescription": "مراجعة DeepChat: عميل سطح مكتب مجاني لنماذج الذكاء الاصطناعي المحلية والسحابية مع MCP ووكلاء.",
    "audience": "مستخدمو سطح المكتب الذين يريدون تطبيق دردشة واحداً للنماذج المحلية وواجهات السحابة وأدوات MCP.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deepchat review",
    "targetKeywords": [
      "مراجعة deepchat",
      "deepchat ollama",
      "deepchat mcp",
      "عميل سطح مكتب deepchat",
      "دردشة ذكاء اصطناعي محلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**بحسب ملف README يتيح DeepChat تنزيل نماذج Ollama وتشغيلها داخل التطبيق نفسه الذي يحادث المزوّدين السحابيين أيضًا.** وهو مجاني ومفتوح المصدر، ويذكر كذلك LM Studio وأدوات MCP وSkills. بقاء محادثاتك على حاسوبك يعتمد على النموذج الذي تختاره.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل DeepChat نماذج الذكاء الاصطناعي المحلية؟",
        "answer": "نعم، عن طريق الاتصال بها. يدير DeepChat تنزيلات Ollama وتشغيله من داخل التطبيق، ويدرج LM Studio كمزوّد. ويمكن استخدام مزودين سحابيين بدلاً من ذلك.",
        "bullets": [
          "رخصة Apache 2.0؛ ولم نجد خطة مدفوعة.",
          "مثبّتات لأنظمة Windows وmacOS وLinux دون حاجة إلى طرفية.",
          "يذكر ملف README أن بيانات المحادثات والإعدادات تُخزَّن محليًا."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على DeepChat",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-deepchat"
      },
      {
        "label": "النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "خطوات إعداد DeepChat",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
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
            "text": "DeepChat عميل سطح مكتب مفتوح المصدر يجمع النماذج المحلية والسحابية والأدوات والوكلاء في تطبيق دردشة واحد."
          },
          {
            "type": "plain-terms",
            "text": "تختار نموذجاً محلياً أو سحابياً وتدردش معه، وتُضاف الأدوات والوكلاء إلى جانبه."
          }
        ],
        "items": [
          "يتصل بـ Ollama وLM Studio وبمزودين سحابيين مثل OpenAI وAnthropic وGemini وDeepSeek.",
          "يدعم خوادم MCP وSkills القابلة للتثبيت ووكلاء ACP.",
          "يمكن التحكم في الجلسات عن بُعد عبر Telegram وDiscord وFeishu/Lark وQQBot وWeChat iLink.",
          "أحدث إصدار مستقر هو 1.2.1، وتظهر إصدارات تجريبية كل بضعة أيام.",
          "تطبيق سطح مكتب لأنظمة Windows وmacOS وLinux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum ‏DeepChat اختبارًا عمليًا. تعتمد هذه المراجعة على الصفحات التي ينشرها المشروع."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على DeepChat",
        "content": [
          "**نزّل مثبّت نظامك من GitHub Releases؛ ولا حاجة إلى طرفية.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[deepchat.thinkinai.xyz](https://deepchat.thinkinai.xyz)"
          },
          {
            "البند": "Windows",
            "الرابط": "[.exe x64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-x64.exe) / [.exe Arm64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-arm64.exe)"
          },
          {
            "البند": "macOS",
            "الرابط": "[.dmg Apple silicon](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-arm64.dmg) / [.dmg Intel](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-x64.dmg)"
          },
          {
            "البند": "Linux",
            "الرابط": "[AppImage](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-x86_64.AppImage) / [.deb](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-amd64.deb)"
          },
          {
            "البند": "Homebrew (macOS)",
            "الرابط": "`brew install --cask deepchat`"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[ThinkInAIXYZ/deepchat](https://github.com/ThinkInAIXYZ/deepchat)"
          },
          {
            "البند": "كل الإصدارات",
            "الرابط": "[GitHub Releases](https://github.com/ThinkInAIXYZ/deepchat/releases)"
          },
          {
            "البند": "موقع التنزيل المذكور في README",
            "الرابط": "[deepchatai.cn](https://deepchatai.cn)"
          }
        ],
        "note": "يشترط README نظام macOS 14 أو أحدث؛ وعلى Linux يحتاج التعرف الضوئي المضمّن إلى glibc 2.38. يشير الجدول إلى الإصدار المستقر 1.2.1، وإصدار تجريبي أحدث هو 1.2.2-beta.1 موجود في صفحة الإصدارات. لا يُذكر حد أدنى للعتاد."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "DeepChat"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "DeepChat": "1.2.1 (مستقر)"
          },
          {
            "البند": "آخر تحديث",
            "DeepChat": "1 يناير 2027"
          },
          {
            "البند": "الرخصة",
            "DeepChat": "Apache 2.0"
          },
          {
            "البند": "المنصة",
            "DeepChat": "Windows وmacOS وLinux"
          },
          {
            "البند": "النماذج المحلية",
            "DeepChat": "Ollama وLM Studio ونقاط اتصال مخصصة"
          },
          {
            "البند": "السعر",
            "DeepChat": "مجاني؛ ولم نجد خطة مدفوعة"
          },
          {
            "البند": "المطوّر",
            "DeepChat": "ThinkInAIXYZ (منظمة على GitHub)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-deepchat",
        "title": "ماذا يفعل DeepChat",
        "content": [
          "**DeepChat نافذة دردشة لعدة نماذج وأدوات في وقت واحد.** تشمل المزودين المدمجين DeepSeek وOpenAI وMoonshot وGemini وAnthropic، ويمكن إضافة أي خدمة تستخدم صيغة واجهة OpenAI أو Gemini أو Anthropic كمزوّد مخصص.",
          "تأتي ميزات الوكلاء من MCP (موارد وتعليمات وأدوات عبر StreamableHTTP أو SSE أو Stdio) ومن Skills القابلة للتثبيت ووكلاء ACP الذين يظهرون في محدد النماذج. يمكن تفريع المحادثات، ويعمل البحث عبر واجهات Brave أو Bocha أو بقراءة صفحات البحث."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "النماذج المحلية مع Ollama وLM Studio",
        "content": [
          "**يتصل DeepChat بالمحركات المحلية ولا يحل محلها.** وفق README تضيف مفاتيح API أو تضبط Ollama المحلي من الإعدادات ثم مزودي النماذج."
        ],
        "columns": [
          "الخيار",
          "الوظيفة"
        ],
        "rows": [
          {
            "الخيار": "Ollama",
            "الوظيفة": "ينزّل النماذج وينشرها ويشغّلها من داخل DeepChat، بحسب README"
          },
          {
            "الخيار": "LM Studio",
            "الوظيفة": "مدرج كمزوّد؛ وأصلح الإصدار 1.2.0 فحص الاتصال به"
          },
          {
            "الخيار": "مزوّد مخصص",
            "الوظيفة": "أي خدمة بصيغة OpenAI أو Gemini أو Anthropic"
          },
          {
            "الخيار": "العتاد",
            "الوظيفة": "لا يُذكر حد أدنى؛ يعتمد على النموذج المشغّل"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد DeepChat",
        "numberedItems": [
          "نزّل المثبّت من GitHub Releases، أو نفّذ `brew install --cask deepchat` على macOS.",
          "افتح DeepChat واضغط أيقونة الإعدادات.",
          "في تبويب Model Providers اضبط Ollama المحلي أو أضف مفتاح API.",
          "ابدأ محادثة بزر + واختر نموذجًا."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "macOS 14 أو أحدث، وإصدارات Windows وLinux لمعماريتي x64 وArm64.",
          "على Linux يتطلب التعرف الضوئي المضمّن ونسخ S3 الاحتياطي مكتبة glibc 2.38 في الإصدارات المذكورة.",
          "لا يُذكر حد أدنى للذاكرة أو المعالج الرسومي؛ فالنموذج المحلي هو المحدِّد."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "نزّل نموذجًا عبر إدارة Ollama المدمجة وحادثه.",
          "أضف خادم MCP ليستدعي النموذج أداة مثل البحث في الويب.",
          "أرسل رسائل إلى جلسة عاملة من Telegram أو Discord."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "تثبيت نسخة تجريبية دون قصد: تصدر كثيرًا، فاختر الملف المعلَّم بأنه أحدث إصدار.",
          "توزيعة Linux قديمة: تحقق من إصدار glibc قبل الاعتماد على التعرف الضوئي المضمّن.",
          "افتراض أن المزوّدين الجدد مفعّلون: ما أضيف في 1.2.1 معطّل افتراضيًا.",
          "تفعيل إعدادات MCP الجاهزة دون قراءتها: بعضها يستهلك رصيدًا مدفوعًا مسبقًا بحسب ملاحظات الإصدار."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بقاء البيانات على حاسوبك يعتمد على النموذج والأدوات التي تختارها.**"
        ],
        "items": [
          "يذكر README أن بيانات الدردشة والإعدادات تُخزَّن محلياً وأن وكلاء الشبكة (proxy) مدعومون.",
          "يقول الموقع إن كل المحادثات والمعالجة تجري على جهازك؛ وعند ضبط مزوّد سحابي تُرسل مطالباتك إليه.",
          "يتصل التحكم عن بُعد والبحث على الويب وخدمات MCP بخدمات خارجية تضبطها أنت، مثل Telegram أو واجهة بحث.",
          "يرد النسخ الاحتياطي السحابي عبر WebDAV في ملاحظات الإصدار 1.2.0.",
          "لا تتضمن الصفحات التي قرأناها سياسة خصوصية أو بيانات تعريف بالجهة أو شروطاً، لذلك تعذّر على PromptQuorum تحديد الجهة القانونية وبلدها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DeepChat مقارنة بالبدائل",
        "content": [
          "هذه تطبيقات دردشة أخرى لسطح المكتب للنماذج المحلية والسحابية."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "DeepChat",
            "اخترها إذا": "تريد Ollama وLM Studio وواجهات السحابة وMCP والوكلاء في تطبيق واحد",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Cherry Studio](/ar/local-llms/cherry-studio-ai-desktop-client)",
            "اخترها إذا": "تريد عميل سطح مكتب بمزودين كثر وأدوات MCP",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Jan](/ar/power-local-llm/jan-review)",
            "اخترها إذا": "تريد تطبيقاً يشغّل النماذج بنفسه دون اتصال",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اخترها إذا": "تريد الدردشة مع ملفاتك",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل DeepChat مجاني؟",
            "a": "الشيفرة برخصة Apache 2.0 ولم نجد خطة مدفوعة. أما النماذج السحابية التي تربطها فلها تكاليفها الخاصة."
          },
          {
            "q": "مع أي محركات محلية يعمل؟",
            "a": "مع Ollama الذي يمكنه إدارته، ومع LM Studio. وتعمل خوادم أخرى إذا استخدمت صيغة واجهة OpenAI أو Gemini أو Anthropic."
          },
          {
            "q": "هل يمكنني التحكم فيه من الهاتف؟",
            "a": "عبر Telegram أو Discord أو Feishu/Lark أو QQBot أو WeChat iLink بحسب README؛ ولا يوجد تطبيق للهاتف."
          },
          {
            "q": "هل يدعم MCP؟",
            "a": "نعم: الموارد والتعليمات والأدوات، مع تثبيت بنقرة واحدة عبر رابط عميق."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب DeepChat من يريد تطبيق سطح مكتب واحداً للنماذج المحلية وواجهات السحابة وأدوات MCP وتكاملات الوكلاء.",
          "التحفظات: لم نجد سياسة خصوصية ولا بيانات تعريف بالجهة، ولا تُذكر متطلبات العتاد، وتُظهر صفحة الإصدارات إصدارات تجريبية متكررة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/ThinkInAIXYZ/deepchat) — المستودع وREADME والرخصة.",
          "[Releases](https://github.com/ThinkInAIXYZ/deepchat/releases) — الإصدارات والمثبّتات.",
          "[الموقع](https://deepchat.thinkinai.xyz) — الموقع الرسمي.",
          "[صفحة التنزيل في README](https://deepchatai.cn) — موقع التنزيل الثاني المذكور في README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة مساعدي الدردشة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-chat-assistants-compared) — مقارنة تطبيقات الدردشة بالذكاء الاصطناعي المحلي لسطح المكتب والجوال والويب.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — المحرك المحلي الذي يتصل به DeepChat.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/deepchat-review-hero-ko.webp",
    "title": "DeepChat 리뷰: 로컬·클라우드 AI용 데스크톱 클라이언트",
    "seoTitle": "DeepChat 리뷰: MCP 지원 로컬 AI 채팅 클라이언트",
    "intro": "DeepChat은 로컬·클라우드 AI 모델과 채팅하고 에이전트를 실행하는 오픈소스 데스크톱 앱입니다. Ollama, LM Studio, 여러 클라우드 제공업체에 연결하며 MCP 도구, Skills, 메신저를 통한 원격 제어를 더했습니다. 이 리뷰는 설치, 로컬 모델, 컴퓨터 밖으로 나가는 데이터, 대안을 다룹니다.",
    "metaDescription": "DeepChat은 Ollama와 LM Studio로 로컬 AI를 쓰는 무료 Apache 2.0 데스크톱 클라이언트입니다. 클라우드 모델, MCP, 에이전트도 지원합니다. 설치와 한계를 정리했습니다.",
    "twitterDescription": "DeepChat 리뷰: 로컬·클라우드 AI 모델, MCP, 에이전트를 지원하는 무료 데스크톱 클라이언트.",
    "audience": "로컬 모델, 클라우드 API, MCP 도구를 하나의 채팅 앱으로 쓰고 싶은 데스크톱 사용자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "deepchat review",
    "targetKeywords": [
      "deepchat 리뷰",
      "deepchat ollama",
      "deepchat mcp",
      "deepchat 데스크톱",
      "로컬 ai 채팅 클라이언트"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**README에 따르면 DeepChat은 클라우드 제공업체와도 대화하는 같은 앱 안에서 Ollama 모델을 내려받아 실행할 수 있습니다.** 무료 오픈소스이며 LM Studio, MCP 도구, Skills도 지원한다고 안내합니다. 대화가 내 컴퓨터에 남는지는 선택한 모델에 달려 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "DeepChat은 로컬 AI 모델을 실행하나요?",
        "answer": "네, 연결하는 방식으로 사용합니다. DeepChat은 앱 안에서 Ollama의 다운로드와 실행을 관리하고 LM Studio를 제공업체로 나열합니다. 대신 클라우드 제공업체를 쓸 수도 있습니다.",
        "bullets": [
          "라이선스는 Apache 2.0이며 유료 요금제는 찾지 못했습니다.",
          "Windows, macOS, Linux용 설치 프로그램이 있어 터미널이 필요 없습니다.",
          "README에 따르면 채팅과 설정 데이터는 로컬에 저장됩니다."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "DeepChat 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-deepchat"
      },
      {
        "label": "로컬 모델",
        "anchor": "local-models"
      },
      {
        "label": "DeepChat 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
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
            "text": "DeepChat은 로컬 모델, 클라우드 모델, 도구, 에이전트를 하나의 채팅 앱에 모은 오픈소스 데스크톱 클라이언트입니다."
          },
          {
            "type": "plain-terms",
            "text": "로컬 또는 클라우드 모델을 골라 대화하고, 도구와 에이전트를 옆에 연결합니다."
          }
        ],
        "items": [
          "Ollama, LM Studio, 그리고 OpenAI, Anthropic, Gemini, DeepSeek 같은 클라우드 제공업체에 연결합니다.",
          "MCP 서버, 설치 가능한 Skills, ACP 에이전트를 지원합니다.",
          "Telegram, Discord, Feishu/Lark, QQBot, WeChat iLink에서 세션을 원격 제어할 수 있습니다.",
          "최신 안정 버전은 1.2.1이며 사전 릴리스 빌드는 며칠 간격으로 나옵니다.",
          "Windows, macOS, Linux용 데스크톱 앱입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 DeepChat를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트가 공개한 자료를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DeepChat 받기",
        "content": [
          "**GitHub Releases에서 사용 중인 운영체제용 설치 프로그램을 내려받습니다. 터미널은 필요 없습니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[deepchat.thinkinai.xyz](https://deepchat.thinkinai.xyz)"
          },
          {
            "항목": "Windows",
            "링크": "[.exe x64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-x64.exe) / [.exe Arm64](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-windows-arm64.exe)"
          },
          {
            "항목": "macOS",
            "링크": "[.dmg Apple silicon](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-arm64.dmg) / [.dmg Intel](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-mac-x64.dmg)"
          },
          {
            "항목": "Linux",
            "링크": "[AppImage](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-x86_64.AppImage) / [.deb](https://github.com/ThinkInAIXYZ/deepchat/releases/download/v1.2.1/DeepChat-1.2.1-linux-amd64.deb)"
          },
          {
            "항목": "Homebrew(macOS)",
            "링크": "`brew install --cask deepchat`"
          },
          {
            "항목": "소스 코드",
            "링크": "[ThinkInAIXYZ/deepchat](https://github.com/ThinkInAIXYZ/deepchat)"
          },
          {
            "항목": "전체 릴리스",
            "링크": "[GitHub Releases](https://github.com/ThinkInAIXYZ/deepchat/releases)"
          },
          {
            "항목": "README에 적힌 다운로드 사이트",
            "링크": "[deepchatai.cn](https://deepchatai.cn)"
          }
        ],
        "note": "README는 macOS 14 이상을 요구하며, Linux에서는 내장 OCR에 glibc 2.38이 필요합니다. 표는 안정 버전 1.2.1으로 연결되고, 더 새로운 사전 릴리스 1.2.2-beta.1은 릴리스 페이지에 있습니다. 최소 하드웨어 사양은 밝혀져 있지 않습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "DeepChat"
        ],
        "rows": [
          {
            "항목": "버전",
            "DeepChat": "1.2.1(안정)"
          },
          {
            "항목": "최근 업데이트",
            "DeepChat": "2027년 1월 1일"
          },
          {
            "항목": "라이선스",
            "DeepChat": "Apache 2.0"
          },
          {
            "항목": "플랫폼",
            "DeepChat": "Windows, macOS, Linux"
          },
          {
            "항목": "로컬 모델",
            "DeepChat": "Ollama, LM Studio, 사용자 지정 엔드포인트"
          },
          {
            "항목": "가격",
            "DeepChat": "무료, 유료 요금제는 찾지 못함"
          },
          {
            "항목": "개발 주체",
            "DeepChat": "ThinkInAIXYZ(GitHub 조직)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-deepchat",
        "title": "DeepChat의 주요 기능",
        "content": [
          "**DeepChat은 여러 모델과 도구를 동시에 쓰는 채팅 창입니다.** 기본 제공업체에는 DeepSeek, OpenAI, Moonshot, Gemini, Anthropic 등이 있고, OpenAI·Gemini·Anthropic API 형식을 쓰는 서비스는 사용자 지정 제공업체로 추가할 수 있습니다.",
          "에이전트 기능은 MCP(StreamableHTTP, SSE, Stdio로 제공되는 리소스, 프롬프트, 도구), 설치 가능한 Skills, 모델 선택기에 나타나는 ACP 에이전트로 구현됩니다. 대화는 분기할 수 있고, 검색은 Brave나 Bocha API 또는 검색 페이지 읽기로 이루어집니다."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Ollama와 LM Studio로 로컬 모델 쓰기",
        "content": [
          "**DeepChat은 로컬 엔진에 연결하는 도구이며 엔진을 대체하지 않습니다.** README에 따르면 설정의 모델 제공업체에서 API 키를 추가하거나 로컬 Ollama를 설정합니다."
        ],
        "columns": [
          "옵션",
          "역할"
        ],
        "rows": [
          {
            "옵션": "Ollama",
            "역할": "README에 따르면 DeepChat 안에서 모델을 내려받고 배포하고 실행합니다"
          },
          {
            "옵션": "LM Studio",
            "역할": "제공업체로 나열됨. 1.2.0에서 연결 확인 오류가 수정됨"
          },
          {
            "옵션": "사용자 지정 제공업체",
            "역할": "OpenAI, Gemini, Anthropic 형식의 모든 서비스"
          },
          {
            "옵션": "하드웨어",
            "역할": "최소 사양 없음. 실행하는 모델에 따라 다름"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "DeepChat 설정 방법",
        "numberedItems": [
          "GitHub Releases에서 설치 파일을 받거나 macOS에서 `brew install --cask deepchat`을 실행합니다.",
          "DeepChat을 열고 설정 아이콘을 누릅니다.",
          "Model Providers 탭에서 로컬 Ollama를 설정하거나 API 키를 추가합니다.",
          "+ 버튼으로 대화를 시작하고 모델을 고릅니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "macOS 14 이상. Windows와 Linux는 x64와 Arm64 빌드가 있습니다.",
          "Linux에서는 해당 빌드의 내장 OCR과 S3 백업에 glibc 2.38이 필요합니다.",
          "최소 RAM이나 GPU는 명시되어 있지 않으며 실행하는 로컬 모델이 결정합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "내장 Ollama 관리로 모델을 내려받아 대화합니다.",
          "MCP 서버를 추가해 모델이 웹 검색 같은 도구를 호출하게 합니다.",
          "Telegram이나 Discord에서 실행 중인 세션에 메시지를 보냅니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "실수로 베타 설치: 사전 릴리스가 자주 나오므로 최신 릴리스로 표시된 파일을 받으세요.",
          "오래된 Linux 배포판: 내장 OCR을 쓰기 전에 glibc 버전을 확인하세요.",
          "새 제공업체가 켜져 있다고 생각하기: 1.2.1에서 추가된 항목은 기본적으로 꺼져 있습니다.",
          "MCP 프리셋을 읽지 않고 켜기: 릴리스 노트에 따르면 일부는 선불 크레딧을 사용합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**데이터가 내 컴퓨터에 남는지는 선택한 모델과 도구에 달려 있습니다.**"
        ],
        "items": [
          "README는 채팅과 설정 데이터가 로컬에 저장되며 네트워크 프록시를 지원한다고 설명합니다.",
          "웹사이트는 모든 대화와 처리가 사용자 기기에서 이루어진다고 밝힙니다. 클라우드 제공업체를 설정하면 프롬프트는 그 제공업체로 전송됩니다.",
          "원격 제어, 웹 검색, MCP 서비스는 Telegram이나 검색 API처럼 사용자가 설정한 외부 서비스에 연결됩니다.",
          "WebDAV 클라우드 백업은 1.2.0 릴리스 노트에 나와 있습니다.",
          "읽은 페이지에는 개인정보 처리방침, 운영자 정보, 이용약관이 없어 PromptQuorum은 운영 법인과 소재 국가를 확인하지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DeepChat과 대안 비교",
        "content": [
          "다음도 로컬·클라우드 모델용 데스크톱 채팅 앱입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "DeepChat",
            "이럴 때 선택": "Ollama, LM Studio, 클라우드 API, MCP, 에이전트를 한 앱에서 쓰고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[Cherry Studio](/ko/local-llms/cherry-studio-ai-desktop-client)",
            "이럴 때 선택": "여러 제공업체와 MCP 도구를 갖춘 데스크톱 클라이언트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Jan](/ko/power-local-llm/jan-review)",
            "이럴 때 선택": "앱이 직접 모델을 오프라인으로 실행하길 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "내 파일과 채팅하고 싶을 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "DeepChat은 무료인가요?",
            "a": "코드는 Apache 2.0 라이선스이며 유료 요금제는 찾지 못했습니다. 연결하는 클라우드 모델에는 별도 비용이 듭니다."
          },
          {
            "q": "어떤 로컬 엔진과 쓸 수 있나요?",
            "a": "관리 기능이 있는 Ollama와 LM Studio입니다. 다른 서버도 OpenAI, Gemini, Anthropic API 형식이면 사용할 수 있습니다."
          },
          {
            "q": "휴대폰으로 제어할 수 있나요?",
            "a": "README에 따르면 Telegram, Discord, Feishu/Lark, QQBot, WeChat iLink로 제어할 수 있으며 휴대폰 앱은 없습니다."
          },
          {
            "q": "MCP를 지원하나요?",
            "a": "네. 리소스, 프롬프트, 도구를 지원하며 딥링크로 한 번에 설치할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "DeepChat은 로컬 모델, 클라우드 API, MCP 도구, 에이전트 연동을 하나의 데스크톱 앱에서 쓰고 싶은 사람에게 맞습니다.",
          "유의할 점은 개인정보 처리방침과 운영자 정보를 찾지 못했고, 하드웨어 요구 사양이 없으며, 릴리스 페이지에 사전 릴리스가 자주 올라온다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/ThinkInAIXYZ/deepchat) — 저장소, README, 라이선스.",
          "[Releases](https://github.com/ThinkInAIXYZ/deepchat/releases) — 버전과 설치 프로그램.",
          "[웹사이트](https://deepchat.thinkinai.xyz) — 공식 사이트.",
          "[README의 다운로드 페이지](https://deepchatai.cn) — README에 적힌 두 번째 다운로드 사이트."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 데스크톱, 모바일, 웹용 로컬 AI 채팅 앱 비교.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — DeepChat이 연결하는 로컬 엔진.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
