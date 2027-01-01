// PyGPT Review: free open-source desktop AI assistant for Windows, Linux and macOS that connects to your own provider keys or local Ollama
// Slug: pygpt-review
// Facts read 2026-12-22 from github.com/szczyglis-dev/py-gpt (README, LICENSE, pyproject.toml, privacy-policy.md, release v2.9.1 assets, API, commits) and pygpt.net (home page). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 2.9.1 and last push 2026-10-06 = 77 days, under the 90-day line). HQ flag unset (privacy policy and website name the author and an email address, no company address, governing law or country). Desktop only: no iPhone/Android roundup.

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
    heroImage: "/images/pygpt-review-hero-en.webp",
    title: "PyGPT Review: Desktop AI Agents With Ollama and MCP",
    seoTitle: "PyGPT Review: Desktop AI Agents With Ollama and MCP",
    intro: "PyGPT is a free, open-source desktop AI assistant for Windows, Linux and macOS. You use your own provider API keys or local Ollama models, and it adds agents, MCP connectors, skills, file search, voice and plugins. This review covers the licence, privacy statements and what runs where.",
    metaDescription: "PyGPT review: free MIT desktop app for cloud keys or local Ollama models, with agents, MCP connectors and file search. Setup, requirements, mistakes.",
    twitterDescription: "PyGPT review: free MIT desktop app for cloud keys or local Ollama models, with agents, MCP connectors and file search. Setup, requirements, mistakes.",
    audience: "People who want a free desktop assistant that works with their own API keys or local Ollama models, and who want to read the licence and privacy terms before installing.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pygpt review",
    targetKeywords: [
      "pygpt review",
      "pygpt",
      "pygpt ollama",
      "pygpt mcp",
      "pygpt privacy"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PyGPT is a free, open-source (MIT) desktop app for Windows, Linux and macOS that brings agents, MCP connectors and portable SKILL.md skills to your own API keys or local Ollama models.** It does not ship its own models: you connect your own provider API keys or a local Ollama installation, and according to its privacy policy the app data and configuration are stored locally.",
    quickAnswerTop: {
      en: {
        question: "Does PyGPT run AI models on my computer?",
        answer: "According to the README, it can work with local Ollama installations, which need no external API key, and with cloud providers through your own keys. PyGPT itself is the client. Per the privacy policy, prompts go to the provider you select, and a fully local setup may keep processing on your device. What sets it apart is that MCP connectors, agents and SKILL.md skills work in the same desktop app as local Ollama models.",
        bullets: [
          "Free; MIT; cloud providers bill separately through your own keys.",
          "Version 2.9.1, released on 6 October 2026; last push on 6 October 2026.",
          "Windows and Linux packages from the website; macOS via PyPI or source, according to the README."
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
        label: "Get PyGPT",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-pygpt"
      },
      {
        label: "How to Set Up PyGPT",
        anchor: "setup"
      },
      {
        label: "PyGPT System Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Models in PyGPT",
        anchor: "local-models"
      },
      {
        label: "AI and Limits",
        anchor: "ai-and-limits"
      },
      {
        label: "PyGPT Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes With PyGPT",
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
            text: "PyGPT is a free, open-source desktop assistant for Windows, Linux and macOS that connects to your own cloud provider keys or local Ollama models; it does not ship its own models."
          },
          {
            type: "plain-terms",
            text: "You add a provider key or point it at Ollama, pick a model and chat. Optional extras include agents, MCP connectors, skills, file search with LlamaIndex, voice input and output, vision and plugins that can read files and run commands."
          }
        ],
        items: [
          "Licence: MIT, with the source code on GitHub.",
          "Providers: OpenAI, Google Gemini, Anthropic Claude, xAI Grok, Perplexity, DeepSeek, OpenAI-compatible APIs and local Ollama, according to the README.",
          "Agent features: agents, MCP connectors, Agent Skills and a computer-use mode.",
          "Privacy policy: says the author does not receive your conversations, prompts, files or API keys merely because you use the app; prompts go to the providers you configure.",
          "Latest release: 2.9.1 (6 October 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository, website and privacy policy, read on 1 January 2027. PromptQuorum has not installed or tested PyGPT."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get PyGPT",
        content: [
          "**Get PyGPT from the website for Windows and Linux, or from the Microsoft Store, the Snap Store or PyPI.** The README lists a Windows MSI installer, a Linux archive that needs GLIBC 2.35 or newer, and PyPI or source installation for macOS; the 2.9.1 release on GitHub carries Linux AppImage files."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[pygpt.net](https://pygpt.net)"
          },
          {
            Item: "Downloads",
            Link: "[PyGPT download](https://pygpt.net/#download)"
          },
          {
            Item: "Releases",
            Link: "[PyGPT releases](https://github.com/szczyglis-dev/py-gpt/releases/latest)"
          },
          {
            Item: "Source code",
            Link: "[PyGPT on GitHub](https://github.com/szczyglis-dev/py-gpt)"
          },
          {
            Item: "Licence file",
            Link: "[LICENSE](https://github.com/szczyglis-dev/py-gpt/blob/master/LICENSE)"
          },
          {
            Item: "Privacy policy",
            Link: "[PyGPT privacy policy and terms](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md)"
          }
        ],
        note: "A provider API key is needed for cloud models; local Ollama models need none, according to the README."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "PyGPT"
        ],
        rows: [
          {
            Attribute: "Version",
            PyGPT: "2.9.1"
          },
          {
            Attribute: "Released",
            PyGPT: "6 October 2026"
          },
          {
            Attribute: "Last push",
            PyGPT: "6 October 2026"
          },
          {
            Attribute: "Licence",
            PyGPT: "MIT"
          },
          {
            Attribute: "Platform",
            PyGPT: "Windows, Linux, macOS"
          },
          {
            Attribute: "Price",
            PyGPT: "Free"
          },
          {
            Attribute: "Model source",
            PyGPT: "Your own providers or local Ollama"
          },
          {
            Attribute: "Built with",
            PyGPT: "Python"
          }
        ]
      },
      whatIs: {
        id: "what-is-pygpt",
        title: "What PyGPT Does",
        content: [
          "**PyGPT is a desktop assistant that puts many model providers, agents and tools in one app.** The README describes it as an open-source desktop AI assistant for Linux, Windows and macOS.",
          "Listed features include chat, agents with orchestrator and swarm workflows, MCP connectors, portable SKILL.md skills, retrieval over files with LlamaIndex, web search, vision and camera input, image and video generation, speech input and output, memory, a task scheduler and a node-based builder for custom agents.",
          "The README also lists plugins that can read and write files, run Python and system commands, and control the mouse and keyboard when you enable them."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up PyGPT",
        content: "**Install, then add a provider key or an Ollama model.**",
        numberedItems: [
          "Download the Windows MSI or Linux package from the website, or run `pip install pygpt-net` in a virtual environment.",
          "Open Config, then Settings, then API Keys and enter a key for your provider.",
          "For a local model, run it in Ollama and add it with the `ollama` provider in the models list.",
          "Use the model ID that matches the name Ollama serves.",
          "Pick a work mode, such as Chat, and send a first prompt."
        ],
        note: "Source: [README](https://github.com/szczyglis-dev/py-gpt/blob/master/README.md)."
      },
      hardware: {
        id: "hardware",
        title: "PyGPT System Requirements",
        content: "**Prebuilt 64-bit packages exist for Windows 10 or 11 and Linux; macOS installs from PyPI or source.**",
        items: [
          "Linux builds need GLIBC 2.35 or newer.",
          "PyPI installs need Python 3.10 to 3.13.",
          "On Windows the VC++ Redistributable is required.",
          "Cloud models need a provider key and internet; local models need hardware that can run them in Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Models in PyGPT",
        content: "**Ollama models need no external API key, according to the README.**",
        items: [
          "The README names DeepSeek, Qwen, gpt-oss, Gemma, Mistral and Llama models through Ollama.",
          "Other OpenAI-compatible servers work with their own API base and key per model, set in the model editor.",
          "Custom providers can be added under Settings if they expose an OpenAI-compatible API.",
          "Check web search, plugins and connectors separately, since they can send data out."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI and Limits",
        content: [
          "**PyGPT does not run language models itself; the model runs at the provider or Ollama setup you connect.** The project describes the following pieces."
        ],
        columns: [
          "Item",
          "What the project says",
          "Limit"
        ],
        rows: [
          {
            Item: "Chat models",
            "What the project says": "Your provider API keys, OpenAI-compatible APIs or local Ollama",
            Limit: "Providers bill usage; local models need your own hardware"
          },
          {
            Item: "MCP and skills",
            "What the project says": "MCP connectors with catalog import; SKILL.md skills",
            Limit: "Review third-party skills before use, per the README"
          },
          {
            Item: "Tools and commands",
            "What the project says": "Filesystem, Python and OS plugin with a built-in sandbox or Docker",
            Limit: "Host execution can be enabled; README warns of side effects"
          },
          {
            Item: "Computer use",
            "What the project says": "Model can move the mouse, type and click",
            Limit: "README: can give the model full control of your computer"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "PyGPT Usage Examples",
        content: "**One app covers chat, agents and your own files.**",
        items: [
          "Chat with a cloud or local model.",
          "Index your files with LlamaIndex and ask questions about them.",
          "Run agent workflows with orchestrator or swarm patterns.",
          "Add MCP connectors from the catalog, or SKILL.md skills you have reviewed.",
          "Use voice input and output, vision or image generation."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes With PyGPT",
        content: "**These come from the README troubleshooting notes.**",
        items: [
          "Running the Linux build on a GLIBC older than 2.35.",
          "Qt fails to load on Linux: install `libxcb-cursor0`.",
          "Microphone or camera not working in the Snap: connect the optional Snap interfaces.",
          "Audio problems in the pip version on Windows: install FFmpeg and add it to PATH.",
          "Missing VC++ Redistributable on Windows, which can stop the app from starting."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**The privacy policy says PyGPT stores its data locally and that the author does not receive your conversations, prompts, files or API keys merely because you use the app.** These are the policy’s statements, not an audit."
        ],
        items: [
          "The policy says PyGPT is a desktop application and stores its application data and configuration locally unless a feature, integration or provider requires sending data out.",
          "It says limited technical information may be sent for version checks, updates or explicitly enabled online functions.",
          "If you select an external provider, prompts, context, attachments, images, audio and files needed for the request are sent to it and its own policies apply, according to the policy.",
          "Plugins and integrations may contact third-party services independently of the chosen provider, according to the policy.",
          "With a fully local setup, processing may stay on your device, depending on the model, plugins and tools you choose, according to the policy.",
          "The README warns that computer use, autonomous mode and command-running plugins can take actions with your user permissions and side effects; review enabled tools first."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PyGPT vs. Alternatives",
        content: [
          "These desktop clients are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "PyGPT",
            "Pick it when": "You want a free desktop assistant with agents, MCP and plugins",
            Price: "Free; MIT"
          },
          {
            Tool: "[5ire](/power-local-llm/5ire-review)",
            "Pick it when": "You want a desktop MCP client with a local knowledge base",
            Price: "Free; modified Apache 2.0"
          },
          {
            Tool: "[Cherry Studio](/local-llms/cherry-studio-ai-desktop-client)",
            "Pick it when": "You want a polished desktop chat client",
            Price: "Free; AGPL-3.0"
          },
          {
            Tool: "[Chatbox](/local-llms/chatbox-review)",
            "Pick it when": "You want a simple chat client on phone and desktop",
            Price: "Free; GPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is PyGPT free?",
            a: "Yes. The website and README describe it as free and open source under the MIT licence. Cloud providers bill separately when you use your own API keys; local Ollama models need no external key, according to the README."
          },
          {
            q: "Can I use PyGPT with local models?",
            a: "The README says PyGPT supports local Ollama installations, which need no external API key, and the privacy policy says a fully local setup may keep processing on your device."
          },
          {
            q: "How do I install PyGPT on macOS?",
            a: "The README says prebuilt packages are for Windows and Linux and points macOS users to the PyPI or source installation. It also lists Snap Store and Microsoft Store listings for Linux and Windows."
          },
          {
            q: "What licence does PyGPT use?",
            a: "MIT, according to the LICENSE file and the project metadata. The MIT licence allows use, copying, modification and distribution with the copyright notice."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "PyGPT suits people who want a free desktop assistant that works with their own API keys or local Ollama models, and who like agents, MCP connectors and plugins in the same app.",
          "Before you enable plugins or computer use, note that they can act on your computer; macOS is installed from PyPI or source."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/szczyglis-dev/py-gpt) — README and licence files.",
          "[Releases](https://github.com/szczyglis-dev/py-gpt/releases) — Release history and assets.",
          "[Website](https://pygpt.net) — Features, platforms and providers.",
          "[Privacy policy](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md) — Data handling statements."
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
    originalSource: "https://github.com/szczyglis-dev/py-gpt",
    nugget: {
      angle: "agents, MCP and skills on your own keys or local Ollama",
      fact: "Per the README, PyGPT is a free MIT desktop app that combines MCP connectors, agents and portable SKILL.md skills with provider keys or local Ollama models.",
      sourceUrl: "https://github.com/szczyglis-dev/py-gpt",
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
    heroImage: "/images/pygpt-review-hero-de.webp",
    title: "PyGPT Review: Desktop-KI-Agenten mit Ollama und MCP",
    seoTitle: "PyGPT Review: Desktop-KI-Agenten mit Ollama und MCP",
    intro: "PyGPT ist ein kostenloser, quelloffener Desktop-KI-Assistent für Windows, Linux und macOS. Sie nutzen eigene API-Schlüssel von Anbietern oder lokale Ollama-Modelle, und PyGPT ergänzt Agenten, MCP-Connectoren, Skills, Dateisuche, Sprache und Plugins. Diese Rezension behandelt Lizenz, Datenschutzaussagen und was wo läuft.",
    metaDescription: "PyGPT Review: kostenlose MIT-Desktop-App für Cloud-Schlüssel oder lokale Ollama-Modelle, mit Agenten, MCP-Connectoren und Dateisuche. Setup und Fehler.",
    twitterDescription: "PyGPT Review: kostenlose MIT-Desktop-App für Cloud-Schlüssel oder lokale Ollama-Modelle, mit Agenten, MCP-Connectoren und Dateisuche. Setup und Fehler.",
    audience: "Menschen, die einen kostenlosen Desktop-Assistenten wollen, der mit eigenen API-Schlüsseln oder lokalen Ollama-Modellen arbeitet, und die vor der Installation Lizenz und Datenschutzbedingungen lesen möchten.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pygpt review",
    targetKeywords: [
      "pygpt test",
      "pygpt",
      "pygpt ollama",
      "pygpt mcp",
      "pygpt datenschutz"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PyGPT ist eine kostenlose, quelloffene (MIT) Desktop-App für Windows, Linux und macOS, die Agenten, MCP-Connectoren und portable SKILL.md-Skills mit eigenen API-Schlüsseln oder lokalen Ollama-Modellen verbindet.** Sie bringt keine eigenen Modelle mit: Sie verbinden eigene API-Schlüssel von Anbietern oder eine lokale Ollama-Installation, und laut Datenschutzerklärung werden App-Daten und Konfiguration lokal gespeichert.",
    quickAnswerTop: {
      de: {
        question: "Führt PyGPT KI-Modelle auf meinem Computer aus?",
        answer: "Laut README kann PyGPT mit lokalen Ollama-Installationen arbeiten, die keinen externen API-Schlüssel brauchen, und mit Cloud-Anbietern über Ihre eigenen Schlüssel. PyGPT selbst ist der Client. Laut Datenschutzerklärung gehen Prompts an den gewählten Anbieter, und ein rein lokales Setup kann die Verarbeitung auf Ihrem Gerät halten. Das Besondere: MCP-Connectoren, Agenten und SKILL.md-Skills laufen in derselben Desktop-App wie lokale Ollama-Modelle.",
        bullets: [
          "Kostenlos; MIT; Cloud-Anbieter rechnen über Ihre eigenen Schlüssel separat ab.",
          "Version 2.9.1, veröffentlicht am 6. Oktober 2026; letzter Push am 6. Oktober 2026.",
          "Windows- und Linux-Pakete von der Website; macOS über PyPI oder Quellcode, laut README."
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
        label: "PyGPT holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was die App kann",
        anchor: "what-is-pygpt"
      },
      {
        label: "So richten Sie PyGPT ein",
        anchor: "setup"
      },
      {
        label: "Systemanforderungen von PyGPT",
        anchor: "hardware"
      },
      {
        label: "Lokale Modelle in PyGPT",
        anchor: "local-models"
      },
      {
        label: "KI und Grenzen",
        anchor: "ai-and-limits"
      },
      {
        label: "PyGPT in der Praxis",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler mit PyGPT",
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
            text: "PyGPT ist ein kostenloser, quelloffener Desktop-Assistent für Windows, Linux und macOS, der sich mit Ihren eigenen Cloud-Schlüsseln oder lokalen Ollama-Modellen verbindet; er bringt keine eigenen Modelle mit."
          },
          {
            type: "plain-terms",
            text: "Sie fügen einen Anbieter-Schlüssel hinzu oder verweisen auf Ollama, wählen ein Modell und chatten. Optional gibt es Agenten, MCP-Connectoren, Skills, Dateisuche mit LlamaIndex, Spracheingabe und -ausgabe, Bildverarbeitung und Plugins, die Dateien lesen und Befehle ausführen können."
          }
        ],
        items: [
          "Lizenz: MIT, Quellcode auf GitHub.",
          "Anbieter: OpenAI, Google Gemini, Anthropic Claude, xAI Grok, Perplexity, DeepSeek, OpenAI-kompatible APIs und lokales Ollama, laut README.",
          "Agent-Funktionen: Agenten, MCP-Connectoren, Agent Skills und ein Computer-Use-Modus.",
          "Datenschutzerklärung: sagt, dass der Autor Ihre Unterhaltungen, Prompts, Dateien oder API-Schlüssel nicht allein dadurch erhält, dass Sie die App nutzen; Prompts gehen an die Anbieter, die Sie einrichten.",
          "Aktuelle Version: 2.9.1 (6. Oktober 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Repository, Website und Datenschutzerklärung, gelesen am 1. Januar 2027. PromptQuorum hat PyGPT weder installiert noch getestet."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "PyGPT bekommen",
        content: [
          "**Holen Sie PyGPT von der Website für Windows und Linux oder aus dem Microsoft Store, dem Snap Store oder von PyPI.** Die README nennt einen MSI-Installer für Windows, ein Linux-Archiv mit GLIBC 2.35 oder neuer und PyPI- oder Quellcode-Installation für macOS; das Release 2.9.1 auf GitHub enthält Linux-AppImage-Dateien."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[pygpt.net](https://pygpt.net)"
          },
          {
            Angebot: "Downloads",
            Link: "[PyGPT download](https://pygpt.net/#download)"
          },
          {
            Angebot: "Releases",
            Link: "[PyGPT releases](https://github.com/szczyglis-dev/py-gpt/releases/latest)"
          },
          {
            Angebot: "Quellcode",
            Link: "[PyGPT on GitHub](https://github.com/szczyglis-dev/py-gpt)"
          },
          {
            Angebot: "Lizenzdatei",
            Link: "[LICENSE](https://github.com/szczyglis-dev/py-gpt/blob/master/LICENSE)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[PyGPT privacy policy and terms](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md)"
          }
        ],
        note: "Für Cloud-Modelle wird ein Anbieter-API-Schlüssel benötigt; lokale Ollama-Modelle brauchen laut README keinen."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "PyGPT"
        ],
        rows: [
          {
            Merkmal: "Version",
            PyGPT: "2.9.1"
          },
          {
            Merkmal: "Veröffentlicht",
            PyGPT: "6. Oktober 2026"
          },
          {
            Merkmal: "Letzter Push",
            PyGPT: "6. Oktober 2026"
          },
          {
            Merkmal: "Lizenz",
            PyGPT: "MIT"
          },
          {
            Merkmal: "Plattform",
            PyGPT: "Windows, Linux, macOS"
          },
          {
            Merkmal: "Preis",
            PyGPT: "Gratis"
          },
          {
            Merkmal: "Modellquelle",
            PyGPT: "Eigene Anbieter oder lokales Ollama"
          },
          {
            Merkmal: "Gebaut mit",
            PyGPT: "Python"
          }
        ]
      },
      whatIs: {
        id: "what-is-pygpt",
        title: "Was PyGPT kann",
        content: [
          "**PyGPT ist ein Desktop-Assistent, der viele Modellanbieter, Agenten und Werkzeuge in einer App bündelt.** Die README beschreibt ihn als quelloffenen Desktop-KI-Assistenten für Linux, Windows und macOS.",
          "Genannte Funktionen sind Chat, Agenten mit Orchestrator- und Swarm-Abläufen, MCP-Connectoren, portable SKILL.md-Skills, Dateisuche mit LlamaIndex, Websuche, Bild- und Kameraeingabe, Bild- und Videogenerierung, Sprachein- und -ausgabe, Gedächtnis, ein Aufgabenplaner und ein knotenbasierter Builder für eigene Agenten.",
          "Die README nennt außerdem Plugins, die Dateien lesen und schreiben, Python- und Systembefehle ausführen und Maus und Tastatur steuern können, wenn Sie sie aktivieren."
        ]
      },
      setup: {
        id: "setup",
        title: "So richten Sie PyGPT ein",
        content: "**Installieren, dann einen Anbieterschlüssel oder ein Ollama-Modell hinzufügen.**",
        numberedItems: [
          "Laden Sie das Windows-MSI oder Linux-Paket von der Website oder führen Sie `pip install pygpt-net` in einer virtuellen Umgebung aus.",
          "Öffnen Sie Config, Settings, API Keys und tragen Sie den Schlüssel Ihres Anbieters ein.",
          "Für ein lokales Modell starten Sie es in Ollama und fügen es mit dem Provider `ollama` zur Modellliste hinzu.",
          "Die Modell-ID muss dem Namen entsprechen, den Ollama ausliefert.",
          "Wählen Sie einen Arbeitsmodus wie Chat und senden Sie den ersten Prompt."
        ],
        note: "Quelle: [README](https://github.com/szczyglis-dev/py-gpt/blob/master/README.md)."
      },
      hardware: {
        id: "hardware",
        title: "Systemanforderungen von PyGPT",
        content: "**Fertige 64-Bit-Pakete gibt es für Windows 10 oder 11 und Linux; macOS wird über PyPI oder aus dem Quellcode installiert.**",
        items: [
          "Linux-Builds brauchen GLIBC 2.35 oder neuer.",
          "PyPI-Installationen brauchen Python 3.10 bis 3.13.",
          "Unter Windows wird das VC++ Redistributable benötigt.",
          "Cloud-Modelle brauchen Schlüssel und Internet; lokale Modelle Hardware, die sie in Ollama ausführen kann."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle in PyGPT",
        content: "**Ollama-Modelle brauchen laut README keinen externen API-Schlüssel.**",
        items: [
          "Die README nennt DeepSeek, Qwen, gpt-oss, Gemma, Mistral und Llama über Ollama.",
          "Andere OpenAI-kompatible Server funktionieren mit eigener API-Basis und eigenem Schlüssel pro Modell im Modell-Editor.",
          "Eigene Anbieter lassen sich in den Einstellungen ergänzen, wenn sie eine OpenAI-kompatible API bieten.",
          "Prüfen Sie Websuche, Plugins und Connectoren getrennt, da sie Daten nach außen senden können."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "KI und Grenzen",
        content: [
          "**PyGPT führt Sprachmodelle nicht selbst aus; das Modell läuft beim Anbieter oder in dem Ollama-Setup, das Sie verbinden.** Das Projekt beschreibt die folgenden Bausteine."
        ],
        columns: [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "Chat-Modelle",
            "Laut Projekt": "Eigene API-Schlüssel, OpenAI-kompatible APIs oder lokales Ollama",
            Grenze: "Anbieter rechnen ab; lokale Modelle brauchen eigene Hardware"
          },
          {
            Punkt: "MCP und Skills",
            "Laut Projekt": "MCP-Connectoren mit Katalog-Import; SKILL.md-Skills",
            Grenze: "Skills von Dritten laut README vor Nutzung prüfen"
          },
          {
            Punkt: "Werkzeuge und Befehle",
            "Laut Projekt": "Plugin für Dateisystem, Python und OS mit eingebauter Sandbox oder Docker",
            Grenze: "Ausführung auf dem Host möglich; README warnt vor Nebenwirkungen"
          },
          {
            Punkt: "Computer Use",
            "Laut Projekt": "Modell kann Maus bewegen, tippen und klicken",
            Grenze: "README: kann dem Modell volle Kontrolle über den Computer geben"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "PyGPT in der Praxis",
        content: "**Eine App für Chat, Agenten und eigene Dateien.**",
        items: [
          "Mit einem Cloud- oder lokalen Modell chatten.",
          "Dateien mit LlamaIndex indizieren und Fragen dazu stellen.",
          "Agenten-Workflows mit Orchestrator- oder Swarm-Muster ausführen.",
          "MCP-Connectoren aus dem Katalog oder geprüfte SKILL.md-Skills hinzufügen.",
          "Spracheingabe und -ausgabe, Bildverständnis oder Bilderzeugung nutzen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler mit PyGPT",
        content: "**Sie stammen aus den Hinweisen zur Fehlerbehebung in der README.**",
        items: [
          "Den Linux-Build mit einem GLIBC unter 2.35 starten.",
          "Qt lädt unter Linux nicht: `libxcb-cursor0` installieren.",
          "Mikrofon oder Kamera gehen im Snap nicht: die optionalen Snap-Schnittstellen verbinden.",
          "Audioprobleme in der pip-Version unter Windows: FFmpeg installieren und in den PATH aufnehmen.",
          "Fehlendes VC++ Redistributable unter Windows, wodurch die App nicht startet."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Die Datenschutzerklärung sagt, dass PyGPT seine Daten lokal speichert und der Autor Ihre Unterhaltungen, Prompts, Dateien oder API-Schlüssel nicht allein durch die Nutzung der App erhält.** Das sind Aussagen der Erklärung, kein Prüfergebnis."
        ],
        items: [
          "Laut Erklärung ist PyGPT eine Desktop-Anwendung und speichert Anwendungsdaten und Konfiguration lokal, sofern keine Funktion, Integration oder kein Anbieter ein Senden verlangt.",
          "Begrenzte technische Informationen können laut Erklärung für Versionsprüfungen, Updates oder ausdrücklich aktivierte Online-Funktionen gesendet werden.",
          "Wenn Sie einen externen Anbieter wählen, werden Prompts, Kontext, Anhänge, Bilder, Audio und Dateien, die für die Anfrage nötig sind, an ihn gesendet, und seine eigenen Richtlinien gelten, laut Erklärung.",
          "Plugins und Integrationen können laut Erklärung unabhängig vom gewählten Anbieter Dienste Dritter kontaktieren.",
          "Bei einem rein lokalen Setup kann die Verarbeitung auf Ihrem Gerät bleiben, je nach Modell, Plugins und Werkzeugen, laut Erklärung.",
          "Die README warnt, dass Computer Use, der autonome Modus und Plugins zum Ausführen von Befehlen mit Ihren Benutzerrechten handeln und Nebenwirkungen haben können; prüfen Sie aktivierte Werkzeuge zuerst."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PyGPT im Vergleich",
        content: [
          "Diese Desktop-Clients stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        rows: [
          {
            Tool: "PyGPT",
            "Wählen, wenn": "Sie wollen einen kostenlosen Desktop-Assistenten mit Agenten, MCP und Plugins",
            Preis: "Gratis; MIT"
          },
          {
            Tool: "[5ire](/de/power-local-llm/5ire-review)",
            "Wählen, wenn": "Sie wollen einen Desktop-MCP-Client mit lokaler Wissensbasis",
            Preis: "Gratis; modifizierte Apache 2.0"
          },
          {
            Tool: "[Cherry Studio](/de/local-llms/cherry-studio-ai-desktop-client)",
            "Wählen, wenn": "Sie wollen einen ausgereiften Desktop-Chat-Client",
            Preis: "Gratis; AGPL-3.0"
          },
          {
            Tool: "[Chatbox](/de/local-llms/chatbox-review)",
            "Wählen, wenn": "Sie wollen einen einfachen Chat-Client für Handy und Desktop",
            Preis: "Gratis; GPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist PyGPT kostenlos?",
            a: "Ja. Website und README beschreiben es als kostenlos und quelloffen unter der MIT-Lizenz. Cloud-Anbieter rechnen separat ab, wenn Sie eigene API-Schlüssel nutzen; lokale Ollama-Modelle brauchen laut README keinen externen Schlüssel."
          },
          {
            q: "Kann ich PyGPT mit lokalen Modellen nutzen?",
            a: "Laut README unterstützt PyGPT lokale Ollama-Installationen, die keinen externen API-Schlüssel brauchen, und laut Datenschutzerklärung kann ein rein lokales Setup die Verarbeitung auf Ihrem Gerät halten."
          },
          {
            q: "Wie installiere ich PyGPT unter macOS?",
            a: "Laut README gibt es vorgefertigte Pakete für Windows und Linux; macOS-Nutzer werden auf die PyPI- oder Quellcode-Installation verwiesen. Außerdem nennt sie Einträge im Snap Store und im Microsoft Store für Linux und Windows."
          },
          {
            q: "Welche Lizenz hat PyGPT?",
            a: "MIT, laut LICENSE-Datei und Projektmetadaten. Die MIT-Lizenz erlaubt Nutzung, Kopie, Änderung und Weitergabe unter Beibehaltung des Copyright-Hinweises."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "PyGPT eignet sich für Menschen, die einen kostenlosen Desktop-Assistenten wollen, der mit eigenen API-Schlüsseln oder lokalen Ollama-Modellen arbeitet, und die Agenten, MCP-Connectoren und Plugins in derselben App schätzen.",
          "Bevor Sie Plugins oder Computer Use einschalten: Diese Funktionen können auf Ihrem Computer handeln; macOS wird über PyPI oder aus dem Quellcode installiert."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/szczyglis-dev/py-gpt) — README und Lizenzdateien.",
          "[Releases](https://github.com/szczyglis-dev/py-gpt/releases) — Release-Verlauf und Dateien.",
          "[Website](https://pygpt.net) — Funktionen, Plattformen und Anbieter.",
          "[Datenschutzerklärung](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md) — Aussagen zur Datenverarbeitung."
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
    heroImage: "/images/pygpt-review-hero-es.webp",
    title: "PyGPT Review: agentes de IA con Ollama y MCP en tu PC",
    seoTitle: "PyGPT Review: agentes de IA con Ollama y MCP en tu PC",
    intro: "PyGPT es un asistente de IA de escritorio gratuito y de código abierto para Windows, Linux y macOS. Usas tus propias claves de API de proveedores o modelos locales de Ollama, y añade agentes, conectores MCP, skills, búsqueda en archivos, voz y plugins. Esta reseña cubre la licencia, las declaraciones de privacidad y qué se ejecuta dónde.",
    metaDescription: "PyGPT Review: app de escritorio MIT gratuita para claves en la nube o modelos Ollama, con agentes, MCP y búsqueda en archivos. Instalación y errores.",
    twitterDescription: "PyGPT Review: app de escritorio MIT gratuita para claves en la nube o modelos Ollama, con agentes, MCP y búsqueda en archivos. Instalación y errores.",
    audience: "Personas que quieren un asistente de escritorio gratuito que funcione con sus propias claves de API o modelos locales de Ollama, y que quieren leer la licencia y las condiciones de privacidad antes de instalar.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pygpt review",
    targetKeywords: [
      "reseña pygpt",
      "pygpt",
      "pygpt ollama",
      "pygpt mcp",
      "pygpt privacidad"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PyGPT es una app de escritorio gratuita y de código abierto (MIT) para Windows, Linux y macOS que une agentes, conectores MCP y skills SKILL.md portables con tus propias claves de API o modelos locales de Ollama.** No incluye modelos propios: conectas tus claves de API de proveedores o una instalación local de Ollama, y según su política de privacidad los datos de la aplicación y la configuración se guardan en local.",
    quickAnswerTop: {
      es: {
        question: "¿PyGPT ejecuta modelos de IA en mi ordenador?",
        answer: "Según el README, puede trabajar con instalaciones locales de Ollama, que no necesitan clave de API externa, y con proveedores en la nube mediante tus propias claves. PyGPT es el cliente. Según la política de privacidad, los prompts van al proveedor que elijas, y una configuración totalmente local puede mantener el procesamiento en tu dispositivo. Su rasgo distintivo: conectores MCP, agentes y skills SKILL.md funcionan en la misma app que los modelos locales de Ollama.",
        bullets: [
          "Gratis; MIT; los proveedores en la nube facturan aparte con tus propias claves.",
          "Versión 2.9.1, publicada el 6 de octubre de 2026; último push el 6 de octubre de 2026.",
          "Paquetes para Windows y Linux en el sitio web; macOS mediante PyPI o código fuente, según el README."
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
        label: "Obtener PyGPT",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-pygpt"
      },
      {
        label: "Cómo instalar PyGPT",
        anchor: "setup"
      },
      {
        label: "Requisitos de PyGPT",
        anchor: "hardware"
      },
      {
        label: "Modelos locales en PyGPT",
        anchor: "local-models"
      },
      {
        label: "IA y límites",
        anchor: "ai-and-limits"
      },
      {
        label: "Ejemplos de uso de PyGPT",
        anchor: "usage"
      },
      {
        label: "Errores habituales con PyGPT",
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
            text: "PyGPT es un asistente de escritorio gratuito y de código abierto para Windows, Linux y macOS que se conecta a tus propias claves de proveedores en la nube o a modelos locales de Ollama; no incluye modelos propios."
          },
          {
            type: "plain-terms",
            text: "Añades una clave de proveedor o apuntas a Ollama, eliges un modelo y chateas. Como extras opcionales hay agentes, conectores MCP, skills, búsqueda en archivos con LlamaIndex, entrada y salida de voz, visión y plugins que pueden leer archivos y ejecutar comandos."
          }
        ],
        items: [
          "Licencia: MIT, con el código fuente en GitHub.",
          "Proveedores: OpenAI, Google Gemini, Anthropic Claude, xAI Grok, Perplexity, DeepSeek, APIs compatibles con OpenAI y Ollama local, según el README.",
          "Funciones de agente: agentes, conectores MCP, Agent Skills y un modo de uso del ordenador.",
          "Política de privacidad: dice que el autor no recibe tus conversaciones, prompts, archivos ni claves de API solo por usar la aplicación; los prompts van a los proveedores que configures.",
          "Última versión: 2.9.1 (6 de octubre de 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio, el sitio web y la política de privacidad, leídos el 1 de enero de 2027. PromptQuorum no ha instalado ni probado PyGPT."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir PyGPT",
        content: [
          "**Consigue PyGPT en el sitio web para Windows y Linux, o en Microsoft Store, Snap Store o PyPI.** El README cita un instalador MSI para Windows, un archivo para Linux que requiere GLIBC 2.35 o superior, e instalación por PyPI o código fuente para macOS; la versión 2.9.1 en GitHub incluye archivos AppImage para Linux."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Web",
            Enlace: "[pygpt.net](https://pygpt.net)"
          },
          {
            Elemento: "Descargas",
            Enlace: "[PyGPT download](https://pygpt.net/#download)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[PyGPT releases](https://github.com/szczyglis-dev/py-gpt/releases/latest)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[PyGPT on GitHub](https://github.com/szczyglis-dev/py-gpt)"
          },
          {
            Elemento: "Archivo de licencia",
            Enlace: "[LICENSE](https://github.com/szczyglis-dev/py-gpt/blob/master/LICENSE)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[PyGPT privacy policy and terms](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md)"
          }
        ],
        note: "Para los modelos en la nube hace falta una clave de API del proveedor; los modelos locales de Ollama no la necesitan, según el README."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "PyGPT"
        ],
        rows: [
          {
            Atributo: "Versión",
            PyGPT: "2.9.1"
          },
          {
            Atributo: "Publicada",
            PyGPT: "6 de octubre de 2026"
          },
          {
            Atributo: "Último push",
            PyGPT: "6 de octubre de 2026"
          },
          {
            Atributo: "Licencia",
            PyGPT: "MIT"
          },
          {
            Atributo: "Plataforma",
            PyGPT: "Windows, Linux, macOS"
          },
          {
            Atributo: "Precio",
            PyGPT: "Gratis"
          },
          {
            Atributo: "Origen del modelo",
            PyGPT: "Tus proveedores o Ollama local"
          },
          {
            Atributo: "Creado con",
            PyGPT: "Python"
          }
        ]
      },
      whatIs: {
        id: "what-is-pygpt",
        title: "Qué hace PyGPT",
        content: [
          "**PyGPT es un asistente de escritorio que reúne muchos proveedores de modelos, agentes y herramientas en una sola app.** El README lo describe como un asistente de IA de escritorio de código abierto para Linux, Windows y macOS.",
          "Las funciones citadas incluyen chat, agentes con flujos de orquestador y enjambre, conectores MCP, skills portables SKILL.md, búsqueda en archivos con LlamaIndex, búsqueda web, entrada de visión y cámara, generación de imágenes y vídeo, entrada y salida de voz, memoria, un planificador de tareas y un constructor por nodos para agentes personalizados.",
          "El README también cita plugins que pueden leer y escribir archivos, ejecutar comandos de Python y del sistema, y controlar el ratón y el teclado cuando los activas."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar PyGPT",
        content: "**Instala y añade una clave de proveedor o un modelo de Ollama.**",
        numberedItems: [
          "Descarga el MSI de Windows o el paquete de Linux desde la web, o ejecuta `pip install pygpt-net` en un entorno virtual.",
          "Abre Config, Settings, API Keys e introduce la clave de tu proveedor.",
          "Para un modelo local, ejecútalo en Ollama y añádelo con el proveedor `ollama` en la lista de modelos.",
          "El ID del modelo debe coincidir con el nombre que sirve Ollama.",
          "Elige un modo de trabajo, como Chat, y envía la primera petición."
        ],
        note: "Fuente: [README](https://github.com/szczyglis-dev/py-gpt/blob/master/README.md)."
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de PyGPT",
        content: "**Hay paquetes de 64 bits para Windows 10 u 11 y Linux; en macOS se instala desde PyPI o el código.**",
        items: [
          "Las versiones de Linux necesitan GLIBC 2.35 o posterior.",
          "La instalación con PyPI requiere Python 3.10 a 3.13.",
          "En Windows hace falta el VC++ Redistributable.",
          "Los modelos en la nube necesitan clave e internet; los locales, hardware capaz de ejecutarlos en Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales en PyGPT",
        content: "**Los modelos de Ollama no necesitan clave de API externa, según el README.**",
        items: [
          "El README cita DeepSeek, Qwen, gpt-oss, Gemma, Mistral y Llama mediante Ollama.",
          "Otros servidores compatibles con OpenAI funcionan con su propia base y clave de API por modelo en el editor de modelos.",
          "Se pueden añadir proveedores propios en Ajustes si ofrecen una API compatible con OpenAI.",
          "Revisa por separado la búsqueda web, los plugins y los conectores, que pueden enviar datos."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA y límites",
        content: [
          "**PyGPT no ejecuta modelos de lenguaje por sí mismo; el modelo se ejecuta en el proveedor o en la instalación de Ollama que conectes.** El proyecto describe las siguientes piezas."
        ],
        columns: [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        rows: [
          {
            Elemento: "Modelos de chat",
            "Según el proyecto": "Tus claves de proveedores, APIs compatibles con OpenAI u Ollama local",
            "Límite": "Los proveedores facturan el uso; los modelos locales necesitan tu hardware"
          },
          {
            Elemento: "MCP y skills",
            "Según el proyecto": "Conectores MCP con importación de catálogo; skills SKILL.md",
            "Límite": "Revisar skills de terceros antes de usarlas, según el README"
          },
          {
            Elemento: "Herramientas y comandos",
            "Según el proyecto": "Plugin de sistema de archivos, Python y SO con sandbox integrado o Docker",
            "Límite": "Se puede activar la ejecución en el host; el README avisa de efectos secundarios"
          },
          {
            Elemento: "Uso del ordenador",
            "Según el proyecto": "El modelo puede mover el ratón, escribir y hacer clic",
            "Límite": "README: puede dar al modelo control total del ordenador"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso de PyGPT",
        content: "**Una sola app para chat, agentes y tus archivos.**",
        items: [
          "Conversar con un modelo en la nube o local.",
          "Indexar archivos con LlamaIndex y preguntar sobre ellos.",
          "Ejecutar flujos de agentes con patrones de orquestador o enjambre.",
          "Añadir conectores MCP del catálogo o skills SKILL.md que hayas revisado.",
          "Usar voz, visión o generación de imágenes."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales con PyGPT",
        content: "**Salen de las notas de solución de problemas del README.**",
        items: [
          "Ejecutar la versión de Linux con una GLIBC anterior a 2.35.",
          "Qt no carga en Linux: instala `libxcb-cursor0`.",
          "Micrófono o cámara no funcionan en el Snap: conecta las interfaces opcionales.",
          "Problemas de audio en la versión pip en Windows: instala FFmpeg y añádelo al PATH.",
          "Falta el VC++ Redistributable en Windows, lo que puede impedir el arranque."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**La política de privacidad dice que PyGPT guarda sus datos en local y que el autor no recibe tus conversaciones, prompts, archivos ni claves de API solo por usar la aplicación.** Son afirmaciones de la política, no una auditoría."
        ],
        items: [
          "La política dice que PyGPT es una aplicación de escritorio y guarda sus datos y su configuración en local, salvo que una función, integración o proveedor exija enviar datos fuera.",
          "Según la política, puede enviarse información técnica limitada para comprobar versiones, actualizar o usar funciones en línea activadas de forma explícita.",
          "Si eliges un proveedor externo, los prompts, el contexto, los adjuntos, las imágenes, el audio y los archivos necesarios para la petición se envían a él y se aplican sus propias políticas, según la política.",
          "Los plugins y las integraciones pueden contactar con servicios de terceros de forma independiente del proveedor elegido, según la política.",
          "Con una configuración totalmente local, el procesamiento puede quedarse en tu dispositivo, según el modelo, los plugins y las herramientas que elijas, según la política.",
          "El README advierte de que el uso del ordenador, el modo autónomo y los plugins que ejecutan comandos pueden actuar con tus permisos de usuario y tener efectos secundarios; revisa antes las herramientas activadas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PyGPT frente a alternativas",
        content: [
          "Estos clientes de escritorio también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "PyGPT",
            "Elígela cuando": "Quieres un asistente de escritorio gratuito con agentes, MCP y plugins",
            Precio: "Gratis; MIT"
          },
          {
            Herramienta: "[5ire](/es/power-local-llm/5ire-review)",
            "Elígela cuando": "Quieres un cliente MCP de escritorio con base de conocimiento local",
            Precio: "Gratis; Apache 2.0 modificada"
          },
          {
            Herramienta: "[Cherry Studio](/es/local-llms/cherry-studio-ai-desktop-client)",
            "Elígela cuando": "Quieres un cliente de chat de escritorio pulido",
            Precio: "Gratis; AGPL-3.0"
          },
          {
            Herramienta: "[Chatbox](/es/local-llms/chatbox-review)",
            "Elígela cuando": "Quieres un cliente de chat sencillo para móvil y escritorio",
            Precio: "Gratis; GPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿PyGPT es gratis?",
            a: "Sí. El sitio web y el README lo describen como gratuito y de código abierto con licencia MIT. Los proveedores en la nube facturan aparte si usas tus propias claves de API; los modelos locales de Ollama no necesitan clave externa, según el README."
          },
          {
            q: "¿Puedo usar PyGPT con modelos locales?",
            a: "Según el README, PyGPT admite instalaciones locales de Ollama, que no necesitan clave de API externa, y la política de privacidad dice que una configuración totalmente local puede mantener el procesamiento en tu dispositivo."
          },
          {
            q: "¿Cómo instalo PyGPT en macOS?",
            a: "El README dice que los paquetes precompilados son para Windows y Linux y remite a los usuarios de macOS a la instalación por PyPI o código fuente. También cita fichas en Snap Store y Microsoft Store para Linux y Windows."
          },
          {
            q: "¿Qué licencia usa PyGPT?",
            a: "MIT, según el archivo LICENSE y los metadatos del proyecto. La licencia MIT permite usar, copiar, modificar y distribuir conservando el aviso de copyright."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "PyGPT es adecuado para quien quiere un asistente de escritorio gratuito que funcione con sus propias claves de API o modelos locales de Ollama, y que valora tener agentes, conectores MCP y plugins en la misma app.",
          "Antes de activar plugins o el uso del ordenador, ten en cuenta que pueden actuar sobre tu equipo; en macOS se instala desde PyPI o el código."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/szczyglis-dev/py-gpt) — README y archivos de licencia.",
          "[Versiones](https://github.com/szczyglis-dev/py-gpt/releases) — Historial de versiones y archivos.",
          "[Sitio web](https://pygpt.net) — Funciones, plataformas y proveedores.",
          "[Política de privacidad](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md) — Declaraciones sobre el tratamiento de datos."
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
    heroImage: "/images/pygpt-review-hero-fr.webp",
    title: "PyGPT Review : agents IA de bureau avec Ollama et MCP",
    seoTitle: "PyGPT Review : agents IA de bureau avec Ollama et MCP",
    intro: "PyGPT est un assistant IA de bureau gratuit et open source pour Windows, Linux et macOS. Vous utilisez vos propres clés API de fournisseurs ou des modèles Ollama locaux, et il ajoute des agents, des connecteurs MCP, des skills, la recherche dans les fichiers, la voix et des plugins. Cet article couvre la licence, les déclarations de confidentialité et ce qui s’exécute où.",
    metaDescription: "PyGPT Review : appli de bureau MIT gratuite pour clés cloud ou modèles Ollama locaux, avec agents, MCP et recherche de fichiers. Installation et erreurs.",
    twitterDescription: "PyGPT Review : appli de bureau MIT gratuite pour clés cloud ou modèles Ollama locaux, avec agents, MCP et recherche de fichiers. Installation et erreurs.",
    audience: "Les personnes qui veulent un assistant de bureau gratuit fonctionnant avec leurs propres clés API ou des modèles Ollama locaux, et qui veulent lire la licence et les conditions de confidentialité avant d’installer.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pygpt review",
    targetKeywords: [
      "test pygpt",
      "pygpt",
      "pygpt ollama",
      "pygpt mcp",
      "pygpt confidentialité"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PyGPT est une application de bureau gratuite et open source (MIT) pour Windows, Linux et macOS qui réunit agents, connecteurs MCP et skills SKILL.md portables avec vos propres clés API ou des modèles Ollama locaux.** Elle n’embarque pas de modèles : vous connectez vos propres clés API de fournisseurs ou une installation locale d’Ollama, et selon sa politique de confidentialité, les données de l’application et la configuration sont stockées en local.",
    quickAnswerTop: {
      fr: {
        question: "PyGPT exécute-t-il des modèles d’IA sur mon ordinateur ?",
        answer: "Selon le README, il peut fonctionner avec des installations locales d’Ollama, qui n’exigent aucune clé API externe, et avec des fournisseurs cloud via vos propres clés. PyGPT est le client. Selon la politique de confidentialité, les prompts vont au fournisseur choisi, et une configuration entièrement locale peut garder le traitement sur votre appareil. Son atout : les connecteurs MCP, les agents et les skills SKILL.md fonctionnent dans la même appli que les modèles Ollama locaux.",
        bullets: [
          "Gratuit ; MIT ; les fournisseurs cloud facturent à part via vos propres clés.",
          "Version 2.9.1, publiée le 6 octobre 2026 ; dernier push le 6 octobre 2026.",
          "Paquets Windows et Linux sur le site ; macOS via PyPI ou les sources, selon le README."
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
        label: "Obtenir PyGPT",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait l’appli",
        anchor: "what-is-pygpt"
      },
      {
        label: "Installer PyGPT",
        anchor: "setup"
      },
      {
        label: "Configuration requise pour PyGPT",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux dans PyGPT",
        anchor: "local-models"
      },
      {
        label: "IA et limites",
        anchor: "ai-and-limits"
      },
      {
        label: "Exemples d’utilisation de PyGPT",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes avec PyGPT",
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
            text: "PyGPT est un assistant de bureau gratuit et open source pour Windows, Linux et macOS qui se connecte à vos propres clés cloud ou à des modèles Ollama locaux ; il n’embarque pas de modèles."
          },
          {
            type: "plain-terms",
            text: "Vous ajoutez une clé de fournisseur ou pointez vers Ollama, choisissez un modèle et discutez. En option : agents, connecteurs MCP, skills, recherche dans les fichiers avec LlamaIndex, entrée et sortie vocales, vision et plugins capables de lire des fichiers et d’exécuter des commandes."
          }
        ],
        items: [
          "Licence : MIT, code source sur GitHub.",
          "Fournisseurs : OpenAI, Google Gemini, Anthropic Claude, xAI Grok, Perplexity, DeepSeek, API compatibles OpenAI et Ollama local, selon le README.",
          "Fonctions d’agent : agents, connecteurs MCP, Agent Skills et un mode d’utilisation de l’ordinateur.",
          "Politique de confidentialité : indique que l’auteur ne reçoit pas vos conversations, prompts, fichiers ou clés API du seul fait que vous utilisez l’application ; les prompts vont aux fournisseurs que vous configurez.",
          "Dernière version : 2.9.1 (6 octobre 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le dépôt, le site et la politique de confidentialité, lus le 1er janvier 2027. PromptQuorum n’a ni installé ni testé PyGPT."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir PyGPT",
        content: [
          "**Récupérez PyGPT sur le site pour Windows et Linux, ou sur le Microsoft Store, le Snap Store ou PyPI.** Le README cite un installeur MSI pour Windows, une archive Linux nécessitant GLIBC 2.35 ou plus récent, et une installation via PyPI ou les sources pour macOS ; la version 2.9.1 sur GitHub contient des fichiers AppImage pour Linux."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[pygpt.net](https://pygpt.net)"
          },
          {
            "Élément": "Téléchargements",
            Lien: "[PyGPT download](https://pygpt.net/#download)"
          },
          {
            "Élément": "Versions",
            Lien: "[PyGPT releases](https://github.com/szczyglis-dev/py-gpt/releases/latest)"
          },
          {
            "Élément": "Code source",
            Lien: "[PyGPT on GitHub](https://github.com/szczyglis-dev/py-gpt)"
          },
          {
            "Élément": "Fichier de licence",
            Lien: "[LICENSE](https://github.com/szczyglis-dev/py-gpt/blob/master/LICENSE)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[PyGPT privacy policy and terms](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md)"
          }
        ],
        note: "Une clé API de fournisseur est nécessaire pour les modèles cloud ; les modèles Ollama locaux n’en exigent pas, selon le README."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "PyGPT"
        ],
        rows: [
          {
            "Critère": "Version",
            PyGPT: "2.9.1"
          },
          {
            "Critère": "Publiée le",
            PyGPT: "6 octobre 2026"
          },
          {
            "Critère": "Dernier push",
            PyGPT: "6 octobre 2026"
          },
          {
            "Critère": "Licence",
            PyGPT: "MIT"
          },
          {
            "Critère": "Plateforme",
            PyGPT: "Windows, Linux, macOS"
          },
          {
            "Critère": "Prix",
            PyGPT: "Gratuit"
          },
          {
            "Critère": "Source des modèles",
            PyGPT: "Vos fournisseurs ou Ollama local"
          },
          {
            "Critère": "Développé avec",
            PyGPT: "Python"
          }
        ]
      },
      whatIs: {
        id: "what-is-pygpt",
        title: "Ce que fait PyGPT",
        content: [
          "**PyGPT est un assistant de bureau qui réunit de nombreux fournisseurs de modèles, agents et outils dans une seule appli.** Le README le décrit comme un assistant IA de bureau open source pour Linux, Windows et macOS.",
          "Les fonctions citées incluent le chat, des agents avec flux orchestrateur et essaim, des connecteurs MCP, des skills portables SKILL.md, la recherche dans les fichiers avec LlamaIndex, la recherche web, l’entrée vision et caméra, la génération d’images et de vidéos, l’entrée et la sortie vocales, la mémoire, un planificateur de tâches et un constructeur par nœuds pour agents personnalisés.",
          "Le README cite aussi des plugins qui peuvent lire et écrire des fichiers, exécuter des commandes Python et système, et contrôler la souris et le clavier lorsque vous les activez."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer PyGPT",
        content: "**Installez, puis ajoutez une clé de fournisseur ou un modèle Ollama.**",
        numberedItems: [
          "Téléchargez le MSI Windows ou le paquet Linux sur le site, ou lancez `pip install pygpt-net` dans un environnement virtuel.",
          "Ouvrez Config, Settings, API Keys et saisissez la clé de votre fournisseur.",
          "Pour un modèle local, lancez-le dans Ollama puis ajoutez-le avec le fournisseur `ollama` dans la liste des modèles.",
          "L’identifiant du modèle doit correspondre au nom servi par Ollama.",
          "Choisissez un mode de travail, comme Chat, et envoyez une première demande."
        ],
        note: "Source : [README](https://github.com/szczyglis-dev/py-gpt/blob/master/README.md)."
      },
      hardware: {
        id: "hardware",
        title: "Configuration requise pour PyGPT",
        content: "**Des paquets 64 bits existent pour Windows 10 ou 11 et Linux ; macOS s’installe depuis PyPI ou les sources.**",
        items: [
          "Les versions Linux exigent GLIBC 2.35 ou plus récent.",
          "L’installation PyPI demande Python 3.10 à 3.13.",
          "Sous Windows, le VC++ Redistributable est nécessaire.",
          "Les modèles cloud demandent une clé et internet ; les modèles locaux, un matériel capable de les exécuter dans Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux dans PyGPT",
        content: "**Les modèles Ollama n’exigent aucune clé API externe, selon le README.**",
        items: [
          "Le README cite DeepSeek, Qwen, gpt-oss, Gemma, Mistral et Llama via Ollama.",
          "D’autres serveurs compatibles OpenAI fonctionnent avec leur propre base et clé API par modèle dans l’éditeur de modèles.",
          "Des fournisseurs personnalisés s’ajoutent dans les réglages s’ils exposent une API compatible OpenAI.",
          "Vérifiez à part la recherche web, les plugins et les connecteurs, qui peuvent envoyer des données."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA et limites",
        content: [
          "**PyGPT n’exécute pas lui-même de modèles de langage ; le modèle tourne chez le fournisseur ou dans l’installation Ollama que vous connectez.** Le projet décrit les éléments suivants."
        ],
        columns: [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Modèles de chat",
            "Selon le projet": "Vos clés de fournisseurs, API compatibles OpenAI ou Ollama local",
            Limite: "Les fournisseurs facturent l’usage ; les modèles locaux demandent votre matériel"
          },
          {
            "Élément": "MCP et skills",
            "Selon le projet": "Connecteurs MCP avec import de catalogue ; skills SKILL.md",
            Limite: "Vérifier les skills tiers avant usage, selon le README"
          },
          {
            "Élément": "Outils et commandes",
            "Selon le projet": "Plugin système de fichiers, Python et OS avec bac à sable intégré ou Docker",
            Limite: "Exécution sur l’hôte possible ; le README prévient des effets de bord"
          },
          {
            "Élément": "Utilisation de l’ordinateur",
            "Selon le projet": "Le modèle peut déplacer la souris, saisir du texte et cliquer",
            Limite: "README : peut donner au modèle le contrôle total de l’ordinateur"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation de PyGPT",
        content: "**Une seule appli pour le chat, les agents et vos fichiers.**",
        items: [
          "Discuter avec un modèle cloud ou local.",
          "Indexer des fichiers avec LlamaIndex et poser des questions dessus.",
          "Lancer des workflows d’agents en mode orchestrateur ou essaim.",
          "Ajouter des connecteurs MCP du catalogue ou des skills SKILL.md que vous avez relus.",
          "Utiliser la voix, la vision ou la génération d’images."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes avec PyGPT",
        content: "**Elles viennent des notes de dépannage du README.**",
        items: [
          "Lancer la version Linux avec une GLIBC antérieure à 2.35.",
          "Qt ne se charge pas sous Linux : installez `libxcb-cursor0`.",
          "Micro ou caméra muets dans le Snap : connectez les interfaces Snap facultatives.",
          "Problèmes audio de la version pip sous Windows : installez FFmpeg et ajoutez-le au PATH.",
          "VC++ Redistributable absent sous Windows, ce qui peut empêcher le démarrage."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**La politique de confidentialité indique que PyGPT stocke ses données en local et que l’auteur ne reçoit pas vos conversations, prompts, fichiers ou clés API du seul fait que vous utilisez l’application.** Ce sont les déclarations de la politique, pas un audit."
        ],
        items: [
          "La politique indique que PyGPT est une application de bureau et stocke ses données et sa configuration en local, sauf si une fonction, une intégration ou un fournisseur exige d’envoyer des données.",
          "Selon la politique, des informations techniques limitées peuvent être envoyées pour les vérifications de version, les mises à jour ou les fonctions en ligne explicitement activées.",
          "Si vous choisissez un fournisseur externe, les prompts, le contexte, les pièces jointes, les images, l’audio et les fichiers nécessaires à la requête lui sont envoyés et ses propres politiques s’appliquent, selon la politique.",
          "Les plugins et intégrations peuvent contacter des services tiers indépendamment du fournisseur choisi, selon la politique.",
          "Avec une configuration entièrement locale, le traitement peut rester sur votre appareil, selon le modèle, les plugins et les outils choisis, selon la politique.",
          "Le README avertit que l’utilisation de l’ordinateur, le mode autonome et les plugins d’exécution de commandes peuvent agir avec vos droits d’utilisateur et avoir des effets de bord ; vérifiez d’abord les outils activés."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PyGPT face aux alternatives",
        content: [
          "Ces clients de bureau figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "PyGPT",
            "À choisir si": "Vous voulez un assistant de bureau gratuit avec agents, MCP et plugins",
            Prix: "Gratuit ; MIT"
          },
          {
            Outil: "[5ire](/fr/power-local-llm/5ire-review)",
            "À choisir si": "Vous voulez un client MCP de bureau avec base de connaissances locale",
            Prix: "Gratuit ; Apache 2.0 modifiée"
          },
          {
            Outil: "[Cherry Studio](/fr/local-llms/cherry-studio-ai-desktop-client)",
            "À choisir si": "Vous voulez un client de chat de bureau soigné",
            Prix: "Gratuit ; AGPL-3.0"
          },
          {
            Outil: "[Chatbox](/fr/local-llms/chatbox-review)",
            "À choisir si": "Vous voulez un client de chat simple pour mobile et ordinateur",
            Prix: "Gratuit ; GPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "PyGPT est-il gratuit ?",
            a: "Oui. Le site et le README le décrivent comme gratuit et open source sous licence MIT. Les fournisseurs cloud facturent à part si vous utilisez vos propres clés API ; les modèles Ollama locaux n’exigent pas de clé externe, selon le README."
          },
          {
            q: "Puis-je utiliser PyGPT avec des modèles locaux ?",
            a: "Selon le README, PyGPT prend en charge les installations locales d’Ollama, qui n’exigent aucune clé API externe, et la politique de confidentialité indique qu’une configuration entièrement locale peut garder le traitement sur votre appareil."
          },
          {
            q: "Comment installer PyGPT sur macOS ?",
            a: "Le README indique que les paquets précompilés sont pour Windows et Linux et renvoie les utilisateurs de macOS à l’installation via PyPI ou les sources. Il cite aussi des fiches Snap Store et Microsoft Store pour Linux et Windows."
          },
          {
            q: "Quelle licence PyGPT utilise-t-il ?",
            a: "MIT, selon le fichier LICENSE et les métadonnées du projet. La licence MIT permet d’utiliser, copier, modifier et distribuer en conservant la mention de copyright."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "PyGPT convient aux personnes qui veulent un assistant de bureau gratuit fonctionnant avec leurs propres clés API ou des modèles Ollama locaux, et qui apprécient agents, connecteurs MCP et plugins dans la même appli.",
          "Avant d’activer les plugins ou l’utilisation de l’ordinateur, sachez qu’ils peuvent agir sur votre machine ; sous macOS, l’installation passe par PyPI ou les sources."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/szczyglis-dev/py-gpt) — README et fichiers de licence.",
          "[Versions](https://github.com/szczyglis-dev/py-gpt/releases) — Historique des versions et fichiers.",
          "[Site web](https://pygpt.net) — Fonctionnalités, plateformes et fournisseurs.",
          "[Politique de confidentialité](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md) — Déclarations sur le traitement des données."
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
    heroImage: "/images/pygpt-review-hero-ja.webp",
    title: "PyGPTレビュー：OllamaとMCP対応のデスクトップAI",
    seoTitle: "PyGPTレビュー：OllamaとMCP対応のデスクトップAI",
    intro: "PyGPTは、Windows、Linux、macOS向けの無料のオープンソースのデスクトップAIアシスタントです。自分のプロバイダーAPIキーやローカルのOllamaモデルを使い、エージェント、MCPコネクタ、スキル、ファイル検索、音声、プラグインを追加できます。このレビューでは、ライセンス、プライバシーに関する記述、どこで何が動くかを確認します。",
    metaDescription: "PyGPTレビュー。APIキーやローカルのOllamaで使う無料MITアプリ。エージェント、MCP、ファイル検索に対応。導入手順、要件、よくあるミスを解説。",
    twitterDescription: "PyGPTレビュー。APIキーやローカルのOllamaで使う無料MITアプリ。エージェント、MCP、ファイル検索に対応。導入手順、要件、よくあるミスを解説。",
    audience: "自分のAPIキーやローカルのOllamaモデルで使える無料のデスクトップアシスタントを探していて、インストール前にライセンスとプライバシー条件を読みたい人。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pygpt review",
    targetKeywords: [
      "pygpt レビュー",
      "pygpt",
      "pygpt ollama",
      "pygpt mcp",
      "pygpt プライバシー"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PyGPTはWindows、Linux、macOS向けの無料オープンソース（MIT）デスクトップアプリで、自分のAPIキーやローカルのOllamaモデルでエージェント、MCPコネクタ、SKILL.mdスキルを使えます。** 独自のモデルは同梱せず、自分のプロバイダーAPIキーまたはローカルのOllama環境に接続します。プライバシーポリシーによれば、アプリのデータと設定はローカルに保存されます。",
    quickAnswerTop: {
      ja: {
        question: "PyGPTは自分のパソコンでAIモデルを実行しますか？",
        answer: "READMEによると、外部APIキーが不要なローカルのOllama環境と、自分のキーによるクラウドプロバイダーの両方で使えます。PyGPT自体はクライアントです。プライバシーポリシーによればプロンプトは選んだプロバイダーに送られ、完全にローカルの構成なら処理が端末内にとどまることがあります。特長は、MCPコネクタ、エージェント、SKILL.mdスキルがローカルのOllamaモデルと同じアプリで使えることです。",
        bullets: [
          "無料、MIT。クラウドプロバイダーは自分のキーで別途課金されます。",
          "バージョン2.9.1、2026年10月6日公開。最終プッシュは2026年10月6日。",
          "READMEによると、WindowsとLinuxは公式サイトのパッケージ、macOSはPyPIまたはソースから。"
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
        label: "PyGPTの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-pygpt"
      },
      {
        label: "PyGPTの導入手順",
        anchor: "setup"
      },
      {
        label: "PyGPTの動作要件",
        anchor: "hardware"
      },
      {
        label: "PyGPTのローカルモデル",
        anchor: "local-models"
      },
      {
        label: "AIと制約",
        anchor: "ai-and-limits"
      },
      {
        label: "PyGPTの使い方の例",
        anchor: "usage"
      },
      {
        label: "PyGPTでよくあるミス",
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
            text: "PyGPTは、自分のクラウド用キーやローカルのOllamaモデルに接続する、Windows・Linux・macOS向けの無料のオープンソースのデスクトップアシスタントで、モデルは同梱しません。"
          },
          {
            type: "plain-terms",
            text: "プロバイダーのキーを追加するかOllamaを指定し、モデルを選んでチャットします。エージェント、MCPコネクタ、スキル、LlamaIndexによるファイル検索、音声の入出力、画像入力、ファイルの読み取りやコマンド実行ができるプラグインは任意で使えます。"
          }
        ],
        items: [
          "ライセンス：MIT。ソースコードはGitHubで公開。",
          "プロバイダー：READMEによると、OpenAI、Google Gemini、Anthropic Claude、xAI Grok、Perplexity、DeepSeek、OpenAI互換API、ローカルのOllama。",
          "エージェント機能：エージェント、MCPコネクタ、Agent Skills、コンピューター操作モード。",
          "プライバシーポリシー：アプリを使うだけでは、作者は会話、プロンプト、ファイル、APIキーを受け取らないと記載。プロンプトは設定したプロバイダーに送られる。",
          "最新リリース：2.9.1（2026年10月6日）。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日に確認したリポジトリ、公式サイト、プライバシーポリシーに基づきます。PromptQuorumはPyGPTをインストールもテストもしていません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "PyGPTを入手する",
        content: [
          "**PyGPTはWindowsとLinuxなら公式サイト、またはMicrosoft Store、Snap Store、PyPIから入手できます。** READMEにはWindows用MSIインストーラー、GLIBC 2.35以降が必要なLinux用アーカイブ、macOS向けのPyPIまたはソースからのインストールが記載されています。GitHubの2.9.1リリースにはLinux用AppImageがあります。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[pygpt.net](https://pygpt.net)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[PyGPT download](https://pygpt.net/#download)"
          },
          {
            "項目": "リリース",
            "リンク": "[PyGPT releases](https://github.com/szczyglis-dev/py-gpt/releases/latest)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[PyGPT on GitHub](https://github.com/szczyglis-dev/py-gpt)"
          },
          {
            "項目": "ライセンスファイル",
            "リンク": "[LICENSE](https://github.com/szczyglis-dev/py-gpt/blob/master/LICENSE)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[PyGPT privacy policy and terms](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md)"
          }
        ],
        note: "クラウドモデルにはプロバイダーのAPIキーが必要で、READMEによればローカルのOllamaモデルには不要です。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "PyGPT"
        ],
        rows: [
          {
            "項目": "バージョン",
            PyGPT: "2.9.1"
          },
          {
            "項目": "公開日",
            PyGPT: "2026年10月6日"
          },
          {
            "項目": "最終プッシュ",
            PyGPT: "2026年10月6日"
          },
          {
            "項目": "ライセンス",
            PyGPT: "MIT"
          },
          {
            "項目": "対応環境",
            PyGPT: "Windows、Linux、macOS"
          },
          {
            "項目": "料金",
            PyGPT: "無料"
          },
          {
            "項目": "モデルの入手元",
            PyGPT: "自分のプロバイダーまたはローカルのOllama"
          },
          {
            "項目": "開発言語",
            PyGPT: "Python"
          }
        ]
      },
      whatIs: {
        id: "what-is-pygpt",
        title: "PyGPTでできること",
        content: [
          "**PyGPTは、多数のモデルプロバイダー、エージェント、ツールを1つのアプリにまとめたデスクトップアシスタントです。** READMEは、Linux、Windows、macOS向けのオープンソースのデスクトップAIアシスタントと説明しています。",
          "挙げられている機能は、チャット、オーケストレーターやスウォームのワークフローを持つエージェント、MCPコネクタ、ポータブルなSKILL.mdスキル、LlamaIndexによるファイル検索、Web検索、画像・カメラ入力、画像・動画の生成、音声の入出力、メモリ、タスクスケジューラー、カスタムエージェント用のノードベースのビルダーなどです。",
          "READMEには、有効にするとファイルの読み書き、Pythonやシステムのコマンドの実行、マウスとキーボードの操作ができるプラグインも記載されています。"
        ]
      },
      setup: {
        id: "setup",
        title: "PyGPTの導入手順",
        content: "**インストール後、プロバイダーキーかOllamaモデルを追加します。**",
        numberedItems: [
          "公式サイトからWindows用MSIかLinux用パッケージを入手するか、仮想環境で`pip install pygpt-net`を実行します。",
          "Config、Settings、API Keysを開き、プロバイダーのキーを入力します。",
          "ローカルモデルはOllamaで起動し、モデル一覧で`ollama`プロバイダーとして追加します。",
          "モデルIDはOllamaが提供する名前と一致させます。",
          "Chatなどの作業モードを選び、最初の指示を送ります。"
        ],
        note: "出典：[README](https://github.com/szczyglis-dev/py-gpt/blob/master/README.md)。"
      },
      hardware: {
        id: "hardware",
        title: "PyGPTの動作要件",
        content: "**Windows 10・11とLinux向けに64ビット版があり、macOSはPyPIかソースから導入します。**",
        items: [
          "Linux版はGLIBC 2.35以降が必要です。",
          "PyPIでの導入にはPython 3.10〜3.13が必要です。",
          "WindowsではVC++ 再頒布可能パッケージが必要です。",
          "クラウドモデルはキーと通信が、ローカルモデルはOllamaで動かせる性能が必要です。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "PyGPTのローカルモデル",
        content: "**READMEによると、Ollamaのモデルに外部APIキーは不要です。**",
        items: [
          "READMEはOllama経由のDeepSeek、Qwen、gpt-oss、Gemma、Mistral、Llamaを挙げています。",
          "他のOpenAI互換サーバーは、モデル編集でモデルごとのAPIベースとキーを指定して使えます。",
          "OpenAI互換APIを持つ独自プロバイダーは設定から追加できます。",
          "Web検索、プラグイン、コネクタはデータを外部に送る場合があるので個別に確認してください。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AIと制約",
        content: [
          "**PyGPTは言語モデルを自分では実行せず、接続したプロバイダーまたはOllama環境でモデルが動きます。** プロジェクトは次の要素を説明しています。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        rows: [
          {
            "項目": "チャットモデル",
            "プロジェクトの説明": "自分のプロバイダーAPIキー、OpenAI互換API、ローカルのOllama",
            "制約": "プロバイダーが利用分を課金。ローカルモデルは自分のハードウェアが必要"
          },
          {
            "項目": "MCPとスキル",
            "プロジェクトの説明": "カタログからインポートできるMCPコネクタ、SKILL.mdスキル",
            "制約": "READMEによると、第三者のスキルは使う前に確認"
          },
          {
            "項目": "ツールとコマンド",
            "プロジェクトの説明": "内蔵サンドボックスまたはDockerを使うファイルシステム・Python・OSプラグイン",
            "制約": "ホストでの実行も有効化可能。READMEは副作用を警告"
          },
          {
            "項目": "コンピューター操作",
            "プロジェクトの説明": "モデルがマウスを動かし、入力し、クリックできる",
            "制約": "README：モデルにパソコンの完全な制御を与えうる"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "PyGPTの使い方の例",
        content: "**チャット、エージェント、手元のファイルを1つのアプリで扱えます。**",
        items: [
          "クラウドやローカルのモデルと対話する。",
          "LlamaIndexでファイルを索引化し、内容を質問する。",
          "オーケストレーターやスウォーム型のエージェントワークフローを実行する。",
          "カタログのMCPコネクタや、確認したSKILL.mdスキルを追加する。",
          "音声入出力、画像認識、画像生成を使う。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "PyGPTでよくあるミス",
        content: "**READMEのトラブルシューティングに基づきます。**",
        items: [
          "GLIBC 2.35より古い環境でLinux版を動かす。",
          "LinuxでQtが読み込めない：`libxcb-cursor0`を導入します。",
          "Snap版でマイクやカメラが使えない：任意のSnapインターフェースを接続します。",
          "Windowsのpip版で音声の不具合：FFmpegを導入してPATHに追加します。",
          "WindowsでVC++ 再頒布可能パッケージがなく、起動できない。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**プライバシーポリシーは、PyGPTがデータをローカルに保存し、アプリを使うだけでは作者が会話、プロンプト、ファイル、APIキーを受け取らないと述べています。** これらはポリシーの記述であり、監査結果ではありません。"
        ],
        items: [
          "ポリシーによると、PyGPTはデスクトップアプリで、機能・連携・プロバイダーが外部送信を必要としない限り、アプリのデータと設定をローカルに保存します。",
          "ポリシーによると、バージョン確認、アップデート、明示的に有効にしたオンライン機能のために、限定的な技術情報が送信されることがあります。",
          "外部プロバイダーを選ぶと、リクエストに必要なプロンプト、文脈、添付ファイル、画像、音声、ファイルがそこへ送られ、そのプロバイダー自身のポリシーが適用されるとポリシーは述べています。",
          "ポリシーによると、プラグインや連携は、選んだプロバイダーとは別にサードパーティのサービスと通信することがあります。",
          "ポリシーによると、完全にローカルの構成では、選ぶモデル、プラグイン、ツールによっては処理が端末内にとどまります。",
          "READMEは、コンピューター操作、自律モード、コマンドを実行するプラグインがユーザー権限で動作し副作用を生じうると警告しており、有効なツールを事前に確認するよう求めています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PyGPTと他のツールの比較",
        content: [
          "ディレクトリには次のデスクトップクライアントもあります。"
        ],
        columns: [
          "ツール",
          "こんなときに",
          "価格"
        ],
        rows: [
          {
            "ツール": "PyGPT",
            "こんなときに": "エージェント、MCP、プラグイン付きの無料デスクトップアシスタントが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[5ire](/ja/power-local-llm/5ire-review)",
            "こんなときに": "ローカル知識ベース付きのデスクトップMCPクライアントが欲しい",
            "価格": "無料、改変Apache 2.0"
          },
          {
            "ツール": "[Cherry Studio](/ja/local-llms/cherry-studio-ai-desktop-client)",
            "こんなときに": "洗練されたデスクトップのチャットクライアントが欲しい",
            "価格": "無料、AGPL-3.0"
          },
          {
            "ツール": "[Chatbox](/ja/local-llms/chatbox-review)",
            "こんなときに": "スマホとPCで使えるシンプルなチャットクライアントが欲しい",
            "価格": "無料、GPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "PyGPTは無料ですか？",
            a: "はい。公式サイトとREADMEは、MITライセンスの無料のオープンソースと説明しています。自分のAPIキーを使うクラウドプロバイダーは別途課金され、READMEによればローカルのOllamaモデルに外部キーは不要です。"
          },
          {
            q: "PyGPTでローカルモデルは使えますか？",
            a: "READMEによると、PyGPTは外部APIキー不要のローカルOllama環境に対応し、プライバシーポリシーは完全にローカルの構成なら処理が端末内にとどまりうると述べています。"
          },
          {
            q: "macOSにはどうインストールしますか？",
            a: "READMEは、ビルド済みパッケージはWindowsとLinux向けで、macOSはPyPIまたはソースからのインストールを案内しています。LinuxとWindows向けにはSnap StoreとMicrosoft Storeの掲載も挙げられています。"
          },
          {
            q: "PyGPTのライセンスは何ですか？",
            a: "LICENSEファイルとプロジェクトのメタデータによればMITです。MITライセンスは、著作権表示を保持すれば使用、複製、改変、配布を認めています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "PyGPTは、自分のAPIキーやローカルのOllamaモデルで動く無料のデスクトップアシスタントを探していて、エージェント、MCPコネクタ、プラグインを同じアプリで使いたい人に向いています。",
          "プラグインやコンピューター操作はパソコン上で動作しうるため、有効化の前にご確認ください。macOSはPyPIかソースから導入します。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/szczyglis-dev/py-gpt) — READMEとライセンスファイル。",
          "[リリース](https://github.com/szczyglis-dev/py-gpt/releases) — リリース履歴と配布ファイル。",
          "[公式サイト](https://pygpt.net) — 機能、対応環境、対応プロバイダー。",
          "[プライバシーポリシー](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md) — データの扱いに関する記述。"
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
    heroImage: "/images/pygpt-review-hero-zh.webp",
    title: "PyGPT评测：支持Ollama与MCP的桌面AI助手",
    seoTitle: "PyGPT评测：支持Ollama与MCP的桌面AI助手",
    intro: "PyGPT 是适用于 Windows、Linux 和 macOS 的免费开源桌面 AI 助手。你使用自己的服务商 API 密钥或本地 Ollama 模型，它再加上智能体、MCP 连接器、技能、文件检索、语音和插件。本评测涵盖许可证、隐私说明以及哪些环节在哪里运行。",
    metaDescription: "PyGPT评测：免费 MIT 桌面应用，使用自己的 API 密钥或本地 Ollama 模型，支持智能体、MCP 和文件检索。含部署步骤与常见错误。",
    twitterDescription: "PyGPT评测：免费 MIT 桌面应用，使用自己的 API 密钥或本地 Ollama 模型，支持智能体、MCP 和文件检索。含部署步骤与常见错误。",
    audience: "想要一款可配合自己的 API 密钥或本地 Ollama 模型使用的免费桌面助手，并希望安装前先读许可证和隐私条款的人。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pygpt review",
    targetKeywords: [
      "pygpt 评测",
      "pygpt",
      "pygpt ollama",
      "pygpt mcp",
      "pygpt 隐私"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PyGPT 是适用于 Windows、Linux 和 macOS 的免费开源（MIT）桌面应用，可用自己的 API 密钥或本地 Ollama 模型运行智能体、MCP 连接器和 SKILL.md 技能。** 它不自带模型：你连接自己的服务商 API 密钥或本地 Ollama，据其隐私政策，应用数据和配置保存在本地。",
    quickAnswerTop: {
      zh: {
        question: "PyGPT 会在我的电脑上运行 AI 模型吗？",
        answer: "据 README，它可以配合无需外部 API 密钥的本地 Ollama，也可通过你自己的密钥使用云端服务商。PyGPT 本身是客户端。据隐私政策，提示词会发送给你选择的服务商，完全本地的配置则可能让处理留在你的设备上。它的特点是 MCP 连接器、智能体和 SKILL.md 技能与本地 Ollama 模型在同一个应用中使用。",
        bullets: [
          "免费；MIT；云端服务商通过你自己的密钥另行收费。",
          "版本 2.9.1，发布于 2026年10月6日；最近一次推送为 2026年10月6日。",
          "据 README，Windows 和 Linux 使用官网安装包，macOS 通过 PyPI 或源码安装。"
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
        label: "获取 PyGPT",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能概览",
        anchor: "what-is-pygpt"
      },
      {
        label: "PyGPT 部署步骤",
        anchor: "setup"
      },
      {
        label: "PyGPT 系统要求",
        anchor: "hardware"
      },
      {
        label: "PyGPT 的本地模型",
        anchor: "local-models"
      },
      {
        label: "AI 与限制",
        anchor: "ai-and-limits"
      },
      {
        label: "PyGPT 使用示例",
        anchor: "usage"
      },
      {
        label: "PyGPT 常见错误",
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
            text: "PyGPT 是适用于 Windows、Linux 和 macOS 的免费开源桌面助手，连接你自己的云端密钥或本地 Ollama 模型，不自带模型。"
          },
          {
            type: "plain-terms",
            text: "添加服务商密钥或指向 Ollama，选择模型即可聊天。可选功能包括智能体、MCP 连接器、技能、基于 LlamaIndex 的文件检索、语音输入输出、视觉，以及能读取文件和运行命令的插件。"
          }
        ],
        items: [
          "许可证：MIT，源代码在 GitHub 上。",
          "服务商：据 README，包括 OpenAI、Google Gemini、Anthropic Claude、xAI Grok、Perplexity、DeepSeek、兼容 OpenAI 的 API 和本地 Ollama。",
          "智能体功能：智能体、MCP 连接器、Agent Skills 和电脑操控模式。",
          "隐私政策：称作者不会仅因你使用该应用就收到你的对话、提示词、文件或 API 密钥；提示词会发送给你配置的服务商。",
          "最新版本：2.9.1（2026年10月6日）。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日读取的代码仓库、官网和隐私政策。PromptQuorum 未安装或测试过 PyGPT。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 PyGPT",
        content: [
          "**Windows 和 Linux 可从官网获取 PyGPT，也可通过 Microsoft Store、Snap Store 或 PyPI 安装。** README 列出 Windows 的 MSI 安装程序、需要 GLIBC 2.35 或更高版本的 Linux 压缩包，以及 macOS 的 PyPI 或源码安装；GitHub 上的 2.9.1 版本包含 Linux AppImage 文件。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[pygpt.net](https://pygpt.net)"
          },
          {
            "项目": "下载",
            "链接": "[PyGPT download](https://pygpt.net/#download)"
          },
          {
            "项目": "发布版本",
            "链接": "[PyGPT releases](https://github.com/szczyglis-dev/py-gpt/releases/latest)"
          },
          {
            "项目": "源代码",
            "链接": "[PyGPT on GitHub](https://github.com/szczyglis-dev/py-gpt)"
          },
          {
            "项目": "许可证文件",
            "链接": "[LICENSE](https://github.com/szczyglis-dev/py-gpt/blob/master/LICENSE)"
          },
          {
            "项目": "隐私政策",
            "链接": "[PyGPT privacy policy and terms](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md)"
          }
        ],
        note: "云端模型需要服务商 API 密钥；据 README，本地 Ollama 模型不需要。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "PyGPT"
        ],
        rows: [
          {
            "项目": "版本",
            PyGPT: "2.9.1"
          },
          {
            "项目": "发布日期",
            PyGPT: "2026年10月6日"
          },
          {
            "项目": "最近推送",
            PyGPT: "2026年10月6日"
          },
          {
            "项目": "许可证",
            PyGPT: "MIT"
          },
          {
            "项目": "平台",
            PyGPT: "Windows、Linux、macOS"
          },
          {
            "项目": "价格",
            PyGPT: "免费"
          },
          {
            "项目": "模型来源",
            PyGPT: "你自己的服务商或本地 Ollama"
          },
          {
            "项目": "开发语言",
            PyGPT: "Python"
          }
        ]
      },
      whatIs: {
        id: "what-is-pygpt",
        title: "PyGPT 能做什么",
        content: [
          "**PyGPT 是把众多模型服务商、智能体和工具集中到一个应用里的桌面助手。** README 将其描述为适用于 Linux、Windows 和 macOS 的开源桌面 AI 助手。",
          "列出的功能包括聊天、带协调器和集群工作流的智能体、MCP 连接器、可移植的 SKILL.md 技能、基于 LlamaIndex 的文件检索、网页搜索、视觉和摄像头输入、图像和视频生成、语音输入输出、记忆、任务调度器，以及用于自定义智能体的节点式构建器。",
          "README 还列出了启用后可以读写文件、运行 Python 和系统命令、控制鼠标和键盘的插件。"
        ]
      },
      setup: {
        id: "setup",
        title: "PyGPT 部署步骤",
        content: "**安装后添加服务商密钥或 Ollama 模型。**",
        numberedItems: [
          "从官网下载 Windows MSI 或 Linux 安装包，或在虚拟环境中运行 `pip install pygpt-net`。",
          "打开 Config、Settings、API Keys，填入服务商密钥。",
          "本地模型先在 Ollama 中运行，再在模型列表中用 `ollama` 服务商添加。",
          "模型 ID 需与 Ollama 提供的名称一致。",
          "选择 Chat 等工作模式，发送第一条指令。"
        ],
        note: "来源：[README](https://github.com/szczyglis-dev/py-gpt/blob/master/README.md)。"
      },
      hardware: {
        id: "hardware",
        title: "PyGPT 系统要求",
        content: "**提供 Windows 10/11 和 Linux 的 64 位安装包，macOS 通过 PyPI 或源码安装。**",
        items: [
          "Linux 版本需要 GLIBC 2.35 及以上。",
          "PyPI 安装需要 Python 3.10 至 3.13。",
          "Windows 需要 VC++ 运行库。",
          "云端模型需要密钥和网络；本地模型需要能在 Ollama 中运行它们的硬件。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "PyGPT 的本地模型",
        content: "**据 README，Ollama 模型不需要外部 API 密钥。**",
        items: [
          "README 列出经 Ollama 使用的 DeepSeek、Qwen、gpt-oss、Gemma、Mistral 和 Llama。",
          "其他兼容 OpenAI 的服务器可在模型编辑器中为每个模型设置 API 地址和密钥。",
          "提供兼容 OpenAI API 的自定义服务商可在设置中添加。",
          "网页搜索、插件和连接器可能向外发送数据，请单独确认。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI 与限制",
        content: [
          "**PyGPT 自己不运行语言模型；模型运行在你连接的服务商或 Ollama 环境中。** 项目介绍了以下部分。"
        ],
        columns: [
          "项目",
          "项目方说明",
          "限制"
        ],
        rows: [
          {
            "项目": "聊天模型",
            "项目方说明": "你自己的服务商 API 密钥、兼容 OpenAI 的 API 或本地 Ollama",
            "限制": "服务商按用量计费；本地模型需要自备硬件"
          },
          {
            "项目": "MCP 与技能",
            "项目方说明": "支持目录导入的 MCP 连接器；SKILL.md 技能",
            "限制": "据 README，使用第三方技能前需先审查"
          },
          {
            "项目": "工具与命令",
            "项目方说明": "带内置沙盒或 Docker 的文件系统、Python 与系统插件",
            "限制": "可启用在主机上执行；README 提醒有副作用"
          },
          {
            "项目": "电脑操控",
            "项目方说明": "模型可以移动鼠标、输入和点击",
            "限制": "README：可能让模型完全控制电脑"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "PyGPT 使用示例",
        content: "**一个应用处理对话、智能体和本地文件。**",
        items: [
          "与云端或本地模型对话。",
          "用 LlamaIndex 为文件建索引并提问。",
          "运行编排器或蜂群模式的智能体工作流。",
          "从目录添加 MCP 连接器，或添加你审阅过的 SKILL.md 技能。",
          "使用语音输入输出、视觉或图片生成。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "PyGPT 常见错误",
        content: "**以下来自 README 的故障排除说明。**",
        items: [
          "在 GLIBC 低于 2.35 的系统上运行 Linux 版。",
          "Linux 上 Qt 无法加载：安装 `libxcb-cursor0`。",
          "Snap 版麦克风或摄像头无法使用：连接可选的 Snap 接口。",
          "Windows 上 pip 版音频异常：安装 FFmpeg 并加入 PATH。",
          "Windows 缺少 VC++ 运行库，可能导致无法启动。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**隐私政策称 PyGPT 在本地保存数据，作者不会仅因你使用该应用就收到你的对话、提示词、文件或 API 密钥。** 这些是政策的表述，不是审计结果。"
        ],
        items: [
          "政策称，PyGPT 是桌面应用，除非某项功能、集成或服务商需要发送数据，否则应用数据和配置保存在本地。",
          "政策称，为了版本检查、更新或明确启用的在线功能，可能发送有限的技术信息。",
          "如果你选择外部服务商，请求所需的提示词、上下文、附件、图像、音频和文件会发送给它，并适用其自身政策，据政策所述。",
          "据政策，插件和集成可能独立于所选服务商联系第三方服务。",
          "据政策，在完全本地的配置下，处理可能留在你的设备上，具体取决于你选择的模型、插件和工具。",
          "README 警告，电脑操控、自主模式和运行命令的插件会以你的用户权限行动并可能产生副作用；请先检查已启用的工具。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PyGPT 与其他工具对比",
        content: [
          "目录中还有这些桌面客户端。"
        ],
        columns: [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        rows: [
          {
            "工具": "PyGPT",
            "适合选它的情况": "想要带智能体、MCP 和插件的免费桌面助手",
            "价格": "免费；MIT"
          },
          {
            "工具": "[5ire](/zh/power-local-llm/5ire-review)",
            "适合选它的情况": "想要带本地知识库的桌面 MCP 客户端",
            "价格": "免费；修改版 Apache 2.0"
          },
          {
            "工具": "[Cherry Studio](/zh/local-llms/cherry-studio-ai-desktop-client)",
            "适合选它的情况": "想要打磨精良的桌面聊天客户端",
            "价格": "免费；AGPL-3.0"
          },
          {
            "工具": "[Chatbox](/zh/local-llms/chatbox-review)",
            "适合选它的情况": "想要手机和桌面都能用的简单聊天客户端",
            "价格": "免费；GPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "PyGPT 免费吗？",
            a: "是。官网和 README 都称其在 MIT 许可证下免费开源。使用自己的 API 密钥时，云端服务商另行收费；据 README，本地 Ollama 模型不需要外部密钥。"
          },
          {
            q: "PyGPT 能用本地模型吗？",
            a: "据 README，PyGPT 支持无需外部 API 密钥的本地 Ollama，隐私政策称完全本地的配置可让处理留在你的设备上。"
          },
          {
            q: "如何在 macOS 上安装 PyGPT？",
            a: "README 称预编译安装包适用于 Windows 和 Linux，并引导 macOS 用户使用 PyPI 或源码安装。它还列出了面向 Linux 和 Windows 的 Snap Store 与 Microsoft Store 页面。"
          },
          {
            q: "PyGPT 使用什么许可证？",
            a: "据 LICENSE 文件和项目元数据，是 MIT。MIT 许可证允许在保留版权声明的前提下使用、复制、修改和分发。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "PyGPT 适合想要一款可配合自己的 API 密钥或本地 Ollama 模型使用的免费桌面助手，并希望在同一个应用里使用智能体、MCP 连接器和插件的人。",
          "启用插件或电脑操控前请注意，它们可能在你的电脑上执行操作；macOS 需通过 PyPI 或源码安装。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/szczyglis-dev/py-gpt) — README 与许可证文件。",
          "[发布版本](https://github.com/szczyglis-dev/py-gpt/releases) — 发布历史与安装包。",
          "[官网](https://pygpt.net) — 功能、平台与服务商。",
          "[隐私政策](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md) — 数据处理说明。"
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
    heroImage: "/images/pygpt-review-hero-pt.webp",
    title: "PyGPT Review: agentes de IA no desktop com Ollama e MCP",
    seoTitle: "PyGPT Review: agentes de IA no desktop com Ollama e MCP",
    intro: "O PyGPT é um assistente de IA de desktop gratuito e de código aberto para Windows, Linux e macOS. Você usa suas próprias chaves de API de provedores ou modelos locais do Ollama, e ele adiciona agentes, conectores MCP, skills, busca em arquivos, voz e plugins. Esta análise cobre a licença, as declarações de privacidade e o que roda onde.",
    metaDescription: "PyGPT Review: app de desktop MIT gratuito para chaves na nuvem ou modelos Ollama, com agentes, MCP e busca em arquivos. Instalação e erros comuns.",
    twitterDescription: "PyGPT Review: app de desktop MIT gratuito para chaves na nuvem ou modelos Ollama, com agentes, MCP e busca em arquivos. Instalação e erros comuns.",
    audience: "Pessoas que querem um assistente de desktop gratuito que funcione com suas próprias chaves de API ou modelos locais do Ollama, e que querem ler a licença e os termos de privacidade antes de instalar.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pygpt review",
    targetKeywords: [
      "análise pygpt",
      "pygpt",
      "pygpt ollama",
      "pygpt mcp",
      "pygpt privacidade"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O PyGPT é um app de desktop gratuito e de código aberto (MIT) para Windows, Linux e macOS que reúne agentes, conectores MCP e skills SKILL.md portáteis com suas próprias chaves de API ou modelos locais do Ollama.** Ele não traz modelos próprios: você conecta suas chaves de API de provedores ou uma instalação local do Ollama, e, segundo a política de privacidade, os dados do app e a configuração ficam guardados localmente.",
    quickAnswerTop: {
      pt: {
        question: "O PyGPT executa modelos de IA no meu computador?",
        answer: "Segundo o README, ele pode trabalhar com instalações locais do Ollama, que não exigem chave de API externa, e com provedores na nuvem por meio de suas próprias chaves. O PyGPT em si é o cliente. Segundo a política de privacidade, os prompts vão para o provedor escolhido, e uma configuração totalmente local pode manter o processamento no seu dispositivo. O diferencial: conectores MCP, agentes e skills SKILL.md funcionam no mesmo app que os modelos locais do Ollama.",
        bullets: [
          "Grátis; MIT; provedores na nuvem cobram à parte pelas suas próprias chaves.",
          "Versão 2.9.1, publicada em 6 de outubro de 2026; último push em 6 de outubro de 2026.",
          "Pacotes para Windows e Linux no site; macOS via PyPI ou código-fonte, segundo o README."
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
        label: "Obter o PyGPT",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-pygpt"
      },
      {
        label: "Como instalar o PyGPT",
        anchor: "setup"
      },
      {
        label: "Requisitos do PyGPT",
        anchor: "hardware"
      },
      {
        label: "Modelos locais no PyGPT",
        anchor: "local-models"
      },
      {
        label: "IA e limites",
        anchor: "ai-and-limits"
      },
      {
        label: "Exemplos de uso do PyGPT",
        anchor: "usage"
      },
      {
        label: "Erros comuns com o PyGPT",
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
            text: "O PyGPT é um assistente de desktop gratuito e de código aberto para Windows, Linux e macOS que se conecta às suas próprias chaves de nuvem ou a modelos locais do Ollama; ele não traz modelos próprios."
          },
          {
            type: "plain-terms",
            text: "Você adiciona uma chave de provedor ou aponta para o Ollama, escolhe um modelo e conversa. Como extras opcionais há agentes, conectores MCP, skills, busca em arquivos com LlamaIndex, entrada e saída de voz, visão e plugins que podem ler arquivos e executar comandos."
          }
        ],
        items: [
          "Licença: MIT, com o código-fonte no GitHub.",
          "Provedores: OpenAI, Google Gemini, Anthropic Claude, xAI Grok, Perplexity, DeepSeek, APIs compatíveis com OpenAI e Ollama local, segundo o README.",
          "Recursos de agente: agentes, conectores MCP, Agent Skills e um modo de uso do computador.",
          "Política de privacidade: diz que o autor não recebe suas conversas, prompts, arquivos nem chaves de API apenas porque você usa o app; os prompts vão para os provedores que você configurar.",
          "Versão mais recente: 2.9.1 (6 de outubro de 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no repositório, no site e na política de privacidade, lidos em 1º de janeiro de 2027. O PromptQuorum não instalou nem testou o PyGPT."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Baixar o PyGPT",
        content: [
          "**Baixe o PyGPT no site para Windows e Linux, ou na Microsoft Store, na Snap Store ou no PyPI.** O README cita um instalador MSI para Windows, um arquivo para Linux que exige GLIBC 2.35 ou superior e instalação por PyPI ou código-fonte para macOS; a versão 2.9.1 no GitHub traz arquivos AppImage para Linux."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[pygpt.net](https://pygpt.net)"
          },
          {
            Item: "Downloads",
            Link: "[PyGPT download](https://pygpt.net/#download)"
          },
          {
            Item: "Versões",
            Link: "[PyGPT releases](https://github.com/szczyglis-dev/py-gpt/releases/latest)"
          },
          {
            Item: "Código-fonte",
            Link: "[PyGPT on GitHub](https://github.com/szczyglis-dev/py-gpt)"
          },
          {
            Item: "Arquivo de licença",
            Link: "[LICENSE](https://github.com/szczyglis-dev/py-gpt/blob/master/LICENSE)"
          },
          {
            Item: "Política de privacidade",
            Link: "[PyGPT privacy policy and terms](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md)"
          }
        ],
        note: "Para modelos na nuvem é preciso uma chave de API do provedor; modelos locais do Ollama não exigem, segundo o README."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "PyGPT"
        ],
        rows: [
          {
            Atributo: "Versão",
            PyGPT: "2.9.1"
          },
          {
            Atributo: "Publicada em",
            PyGPT: "6 de outubro de 2026"
          },
          {
            Atributo: "Último push",
            PyGPT: "6 de outubro de 2026"
          },
          {
            Atributo: "Licença",
            PyGPT: "MIT"
          },
          {
            Atributo: "Plataforma",
            PyGPT: "Windows, Linux, macOS"
          },
          {
            Atributo: "Preço",
            PyGPT: "Grátis"
          },
          {
            Atributo: "Origem dos modelos",
            PyGPT: "Seus provedores ou Ollama local"
          },
          {
            Atributo: "Feito com",
            PyGPT: "Python"
          }
        ]
      },
      whatIs: {
        id: "what-is-pygpt",
        title: "O que o PyGPT faz",
        content: [
          "**O PyGPT é um assistente de desktop que reúne muitos provedores de modelos, agentes e ferramentas em um só app.** O README o descreve como um assistente de IA de desktop de código aberto para Linux, Windows e macOS.",
          "Os recursos citados incluem chat, agentes com fluxos de orquestrador e enxame, conectores MCP, skills portáteis SKILL.md, busca em arquivos com LlamaIndex, busca na web, entrada de visão e câmera, geração de imagens e vídeos, entrada e saída de voz, memória, um agendador de tarefas e um construtor baseado em nós para agentes personalizados.",
          "O README também cita plugins que podem ler e gravar arquivos, executar comandos de Python e do sistema e controlar o mouse e o teclado quando você os ativa."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar o PyGPT",
        content: "**Instale e adicione uma chave de provedor ou um modelo do Ollama.**",
        numberedItems: [
          "Baixe o MSI do Windows ou o pacote Linux no site, ou rode `pip install pygpt-net` em um ambiente virtual.",
          "Abra Config, Settings, API Keys e informe a chave do seu provedor.",
          "Para um modelo local, rode-o no Ollama e adicione-o com o provedor `ollama` na lista de modelos.",
          "O ID do modelo precisa ser igual ao nome servido pelo Ollama.",
          "Escolha um modo de trabalho, como Chat, e envie o primeiro pedido."
        ],
        note: "Fonte: [README](https://github.com/szczyglis-dev/py-gpt/blob/master/README.md)."
      },
      hardware: {
        id: "hardware",
        title: "Requisitos do PyGPT",
        content: "**Há pacotes de 64 bits para Windows 10 ou 11 e Linux; no macOS a instalação é via PyPI ou código-fonte.**",
        items: [
          "As versões para Linux exigem GLIBC 2.35 ou mais nova.",
          "A instalação via PyPI pede Python 3.10 a 3.13.",
          "No Windows é necessário o VC++ Redistributable.",
          "Modelos na nuvem pedem chave e internet; os locais, hardware capaz de rodá-los no Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais no PyGPT",
        content: "**Modelos do Ollama não precisam de chave de API externa, segundo o README.**",
        items: [
          "O README cita DeepSeek, Qwen, gpt-oss, Gemma, Mistral e Llama via Ollama.",
          "Outros servidores compatíveis com OpenAI funcionam com base e chave de API próprias por modelo no editor de modelos.",
          "Provedores próprios podem ser adicionados nas configurações se expuserem uma API compatível com OpenAI.",
          "Confira à parte busca na web, plugins e conectores, que podem enviar dados."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA e limites",
        content: [
          "**O PyGPT não executa modelos de linguagem por conta própria; o modelo roda no provedor ou na instalação do Ollama que você conectar.** O projeto descreve as seguintes peças."
        ],
        columns: [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        rows: [
          {
            Item: "Modelos de chat",
            "Segundo o projeto": "Suas chaves de provedores, APIs compatíveis com OpenAI ou Ollama local",
            Limite: "Provedores cobram o uso; modelos locais exigem seu hardware"
          },
          {
            Item: "MCP e skills",
            "Segundo o projeto": "Conectores MCP com importação de catálogo; skills SKILL.md",
            Limite: "Revisar skills de terceiros antes de usar, segundo o README"
          },
          {
            Item: "Ferramentas e comandos",
            "Segundo o projeto": "Plugin de sistema de arquivos, Python e SO com sandbox integrado ou Docker",
            Limite: "Execução no host pode ser ativada; o README alerta para efeitos colaterais"
          },
          {
            Item: "Uso do computador",
            "Segundo o projeto": "O modelo pode mover o mouse, digitar e clicar",
            Limite: "README: pode dar ao modelo controle total do computador"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso do PyGPT",
        content: "**Um só app para chat, agentes e seus arquivos.**",
        items: [
          "Conversar com um modelo na nuvem ou local.",
          "Indexar arquivos com LlamaIndex e perguntar sobre eles.",
          "Rodar fluxos de agentes nos padrões orquestrador ou enxame.",
          "Adicionar conectores MCP do catálogo ou skills SKILL.md que você revisou.",
          "Usar voz, visão ou geração de imagens."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns com o PyGPT",
        content: "**Vêm das notas de solução de problemas do README.**",
        items: [
          "Rodar a versão Linux com GLIBC anterior à 2.35.",
          "O Qt não carrega no Linux: instale `libxcb-cursor0`.",
          "Microfone ou câmera não funcionam no Snap: conecte as interfaces opcionais.",
          "Problemas de áudio na versão pip no Windows: instale o FFmpeg e coloque-o no PATH.",
          "VC++ Redistributable ausente no Windows, o que pode impedir a abertura."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**A política de privacidade diz que o PyGPT guarda seus dados localmente e que o autor não recebe suas conversas, prompts, arquivos nem chaves de API apenas porque você usa o app.** São afirmações da política, não uma auditoria."
        ],
        items: [
          "A política diz que o PyGPT é um aplicativo de desktop e guarda seus dados e sua configuração localmente, a menos que um recurso, integração ou provedor exija o envio de dados.",
          "Segundo a política, informações técnicas limitadas podem ser enviadas para verificação de versão, atualizações ou funções online ativadas explicitamente.",
          "Se você escolher um provedor externo, os prompts, o contexto, os anexos, as imagens, o áudio e os arquivos necessários para a solicitação são enviados a ele e as políticas dele se aplicam, segundo a política.",
          "Plugins e integrações podem contatar serviços de terceiros independentemente do provedor escolhido, segundo a política.",
          "Com uma configuração totalmente local, o processamento pode ficar no seu dispositivo, conforme o modelo, os plugins e as ferramentas escolhidos, segundo a política.",
          "O README alerta que o uso do computador, o modo autônomo e os plugins que executam comandos podem agir com as permissões do seu usuário e ter efeitos colaterais; revise antes as ferramentas ativadas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PyGPT x alternativas",
        content: [
          "Estes clientes de desktop também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "PyGPT",
            "Escolha quando": "Você quer um assistente de desktop gratuito com agentes, MCP e plugins",
            "Preço": "Grátis; MIT"
          },
          {
            Ferramenta: "[5ire](/pt/power-local-llm/5ire-review)",
            "Escolha quando": "Você quer um cliente MCP de desktop com base de conhecimento local",
            "Preço": "Grátis; Apache 2.0 modificada"
          },
          {
            Ferramenta: "[Cherry Studio](/pt/local-llms/cherry-studio-ai-desktop-client)",
            "Escolha quando": "Você quer um cliente de chat de desktop refinado",
            "Preço": "Grátis; AGPL-3.0"
          },
          {
            Ferramenta: "[Chatbox](/pt/local-llms/chatbox-review)",
            "Escolha quando": "Você quer um cliente de chat simples para celular e desktop",
            "Preço": "Grátis; GPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O PyGPT é gratuito?",
            a: "Sim. O site e o README o descrevem como gratuito e de código aberto sob a licença MIT. Provedores na nuvem cobram à parte se você usar suas próprias chaves de API; modelos locais do Ollama não exigem chave externa, segundo o README."
          },
          {
            q: "Posso usar o PyGPT com modelos locais?",
            a: "Segundo o README, o PyGPT oferece suporte a instalações locais do Ollama, que não exigem chave de API externa, e a política de privacidade diz que uma configuração totalmente local pode manter o processamento no seu dispositivo."
          },
          {
            q: "Como instalo o PyGPT no macOS?",
            a: "O README diz que os pacotes prontos são para Windows e Linux e orienta usuários de macOS a instalar por PyPI ou código-fonte. Ele também cita páginas na Snap Store e na Microsoft Store para Linux e Windows."
          },
          {
            q: "Qual licença o PyGPT usa?",
            a: "MIT, segundo o arquivo LICENSE e os metadados do projeto. A licença MIT permite usar, copiar, modificar e distribuir mantendo o aviso de copyright."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O PyGPT serve a quem quer um assistente de desktop gratuito que funcione com suas próprias chaves de API ou modelos locais do Ollama, e que valoriza ter agentes, conectores MCP e plugins no mesmo app.",
          "Antes de ativar plugins ou o uso do computador, saiba que eles podem agir na sua máquina; no macOS a instalação é via PyPI ou código-fonte."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/szczyglis-dev/py-gpt) — README e arquivos de licença.",
          "[Versões](https://github.com/szczyglis-dev/py-gpt/releases) — Histórico de versões e arquivos.",
          "[Site](https://pygpt.net) — Recursos, plataformas e provedores.",
          "[Política de privacidade](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md) — Declarações sobre tratamento de dados."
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
    heroImage: "/images/pygpt-review-hero-ar.webp",
    title: "مراجعة PyGPT: مساعد مكتبي مع Ollama وMCP",
    seoTitle: "مراجعة PyGPT: مساعد مكتبي مع Ollama وMCP",
    intro: "PyGPT مساعد ذكاء اصطناعي مجاني ومفتوح المصدر لسطح المكتب على Windows وLinux وmacOS. تستخدم مفاتيح API الخاصة بك لدى المزودين أو نماذج Ollama المحلية، ويضيف وكلاء وموصّلات MCP ومهارات وبحثًا في الملفات وصوتًا وإضافات. تغطي هذه المراجعة الترخيص وبيانات الخصوصية وما يعمل وأين.",
    metaDescription: "مراجعة PyGPT: تطبيق مكتبي مجاني بترخيص MIT يعمل بمفاتيحك أو بنماذج Ollama المحلية، مع وكلاء وMCP والبحث في الملفات، وخطوات التثبيت والأخطاء الشائعة.",
    twitterDescription: "مراجعة PyGPT: تطبيق مكتبي مجاني بترخيص MIT يعمل بمفاتيحك أو بنماذج Ollama المحلية، مع وكلاء وMCP والبحث في الملفات، وخطوات التثبيت والأخطاء الشائعة.",
    audience: "من يريدون مساعدًا مجانيًا لسطح المكتب يعمل بمفاتيح API الخاصة بهم أو بنماذج Ollama المحلية، ويريدون قراءة الترخيص وشروط الخصوصية قبل التثبيت.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pygpt review",
    targetKeywords: [
      "مراجعة pygpt",
      "pygpt",
      "pygpt ollama",
      "pygpt mcp",
      "pygpt الخصوصية"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PyGPT تطبيق سطح مكتب مجاني ومفتوح المصدر (MIT) لأنظمة Windows وLinux وmacOS يجمع الوكلاء وموصّلات MCP ومهارات SKILL.md المحمولة مع مفاتيح API الخاصة بك أو نماذج Ollama المحلية.** لا يأتي بنماذج خاصة به: تربط مفاتيح API الخاصة بك لدى المزودين أو تثبيتًا محليًا من Ollama، وبحسب سياسة الخصوصية تُخزَّن بيانات التطبيق والإعدادات محليًا.",
    quickAnswerTop: {
      ar: {
        question: "هل يشغّل PyGPT نماذج الذكاء الاصطناعي على حاسوبي؟",
        answer: "وفق README، يمكنه العمل مع تثبيتات Ollama المحلية التي لا تحتاج مفتاح API خارجيًا، ومع المزودين السحابيين عبر مفاتيحك الخاصة. PyGPT نفسه هو العميل. وتقول سياسة الخصوصية إن المطالبات تذهب إلى المزود الذي تختاره، وإن الإعداد المحلي بالكامل قد يُبقي المعالجة على جهازك. ما يميزه أن موصّلات MCP والوكلاء ومهارات SKILL.md تعمل في التطبيق نفسه مع نماذج Ollama المحلية.",
        bullets: [
          "مجاني؛ MIT؛ يحاسب المزودون السحابيون بشكل منفصل عبر مفاتيحك الخاصة.",
          "الإصدار 2.9.1، نُشر في 6 أكتوبر 2026؛ آخر دفع في 6 أكتوبر 2026.",
          "وفق README: حزم Windows وLinux من الموقع، وmacOS عبر PyPI أو الشيفرة المصدرية."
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
        label: "الحصول على PyGPT",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-pygpt"
      },
      {
        label: "طريقة تثبيت PyGPT",
        anchor: "setup"
      },
      {
        label: "متطلبات PyGPT",
        anchor: "hardware"
      },
      {
        label: "النماذج المحلية في PyGPT",
        anchor: "local-models"
      },
      {
        label: "الذكاء الاصطناعي والحدود",
        anchor: "ai-and-limits"
      },
      {
        label: "أمثلة على استخدام PyGPT",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة مع PyGPT",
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
            text: "PyGPT مساعد مجاني ومفتوح المصدر لسطح المكتب على Windows وLinux وmacOS يتصل بمفاتيحك السحابية الخاصة أو بنماذج Ollama المحلية؛ ولا يأتي بنماذج خاصة به."
          },
          {
            type: "plain-terms",
            text: "تضيف مفتاح مزود أو تشير إلى Ollama، ثم تختار نموذجًا وتبدأ الدردشة. تشمل الإضافات الاختيارية وكلاء وموصّلات MCP ومهارات وبحثًا في الملفات عبر LlamaIndex وإدخال الصوت وإخراجه والرؤية وإضافات يمكنها قراءة الملفات وتنفيذ الأوامر."
          }
        ],
        items: [
          "الترخيص: MIT، والشيفرة المصدرية على GitHub.",
          "المزودون: وفق README، OpenAI وGoogle Gemini وAnthropic Claude وxAI Grok وPerplexity وDeepSeek وواجهات متوافقة مع OpenAI وOllama المحلي.",
          "ميزات الوكيل: وكلاء وموصّلات MCP وAgent Skills ووضع التحكم بالحاسوب.",
          "سياسة الخصوصية: تقول إن المؤلف لا يتلقى محادثاتك أو مطالباتك أو ملفاتك أو مفاتيح API لمجرد استخدامك التطبيق؛ وتذهب المطالبات إلى المزودين الذين تضبطهم.",
          "أحدث إصدار: 2.9.1 (6 أكتوبر 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى المستودع والموقع وسياسة الخصوصية كما قُرئت في 1 يناير 2027. لم يثبّت PromptQuorum أداة PyGPT ولم يختبرها."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على PyGPT",
        content: [
          "**احصل على PyGPT من الموقع لنظامي Windows وLinux، أو من Microsoft Store أو Snap Store أو PyPI.** يذكر README مثبّت MSI لنظام Windows وأرشيفًا لنظام Linux يتطلب GLIBC 2.35 أو أحدث، وتثبيتًا عبر PyPI أو الشيفرة المصدرية لنظام macOS؛ ويضم إصدار 2.9.1 على GitHub ملفات AppImage لنظام Linux."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[pygpt.net](https://pygpt.net)"
          },
          {
            "البند": "التنزيلات",
            "الرابط": "[PyGPT download](https://pygpt.net/#download)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[PyGPT releases](https://github.com/szczyglis-dev/py-gpt/releases/latest)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[PyGPT on GitHub](https://github.com/szczyglis-dev/py-gpt)"
          },
          {
            "البند": "ملف الترخيص",
            "الرابط": "[LICENSE](https://github.com/szczyglis-dev/py-gpt/blob/master/LICENSE)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[PyGPT privacy policy and terms](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md)"
          }
        ],
        note: "تحتاج النماذج السحابية إلى مفتاح API من المزود؛ أما نماذج Ollama المحلية فلا تحتاجه وفق README."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "PyGPT"
        ],
        rows: [
          {
            "البند": "الإصدار",
            PyGPT: "2.9.1"
          },
          {
            "البند": "تاريخ النشر",
            PyGPT: "6 أكتوبر 2026"
          },
          {
            "البند": "آخر دفع",
            PyGPT: "6 أكتوبر 2026"
          },
          {
            "البند": "الترخيص",
            PyGPT: "MIT"
          },
          {
            "البند": "المنصة",
            PyGPT: "Windows وLinux وmacOS"
          },
          {
            "البند": "السعر",
            PyGPT: "مجاني"
          },
          {
            "البند": "مصدر النماذج",
            PyGPT: "مزودوك أو Ollama المحلي"
          },
          {
            "البند": "مبني بلغة",
            PyGPT: "Python"
          }
        ]
      },
      whatIs: {
        id: "what-is-pygpt",
        title: "ما الذي يفعله PyGPT",
        content: [
          "**PyGPT مساعد لسطح المكتب يجمع كثيرًا من مزودي النماذج والوكلاء والأدوات في تطبيق واحد.** يصفه README بأنه مساعد ذكاء اصطناعي مفتوح المصدر لأنظمة Linux وWindows وmacOS.",
          "تشمل الميزات المذكورة الدردشة ووكلاء بسير عمل المنسّق والسرب وموصّلات MCP ومهارات SKILL.md المحمولة والبحث في الملفات عبر LlamaIndex والبحث في الويب وإدخال الرؤية والكاميرا وتوليد الصور والفيديو وإدخال الصوت وإخراجه والذاكرة ومجدول مهام ومنشئًا قائمًا على العُقد للوكلاء المخصصين.",
          "ويذكر README أيضًا إضافات يمكنها قراءة الملفات وكتابتها وتنفيذ أوامر Python والنظام والتحكم بالفأرة ولوحة المفاتيح عند تفعيلها."
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت PyGPT",
        content: "**ثبّت، ثم أضف مفتاح مزوّد أو نموذج Ollama.**",
        numberedItems: [
          "نزّل حزمة MSI لـ Windows أو حزمة Linux من الموقع، أو شغّل `pip install pygpt-net` في بيئة افتراضية.",
          "افتح Config ثم Settings ثم API Keys وأدخل مفتاح مزوّدك.",
          "للنموذج المحلي شغّله في Ollama وأضفه بمزوّد `ollama` في قائمة النماذج.",
          "يجب أن يطابق معرّف النموذج الاسم الذي يقدمه Ollama.",
          "اختر وضع عمل مثل Chat وأرسل أول طلب."
        ],
        note: "المصدر: [README](https://github.com/szczyglis-dev/py-gpt/blob/master/README.md)."
      },
      hardware: {
        id: "hardware",
        title: "متطلبات PyGPT",
        content: "**توجد حزم 64 بت لنظامي Windows 10 أو 11 وLinux، ويُثبَّت على macOS من PyPI أو من المصدر.**",
        items: [
          "تحتاج نسخ Linux إلى GLIBC 2.35 أو أحدث.",
          "يتطلب التثبيت من PyPI لغة Python من 3.10 إلى 3.13.",
          "يلزم VC++ Redistributable على Windows.",
          "تحتاج النماذج السحابية إلى مفتاح وإنترنت، والمحلية إلى عتاد يشغّلها في Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية في PyGPT",
        content: "**بحسب README لا تحتاج نماذج Ollama إلى مفتاح API خارجي.**",
        items: [
          "يذكر README نماذج DeepSeek وQwen وgpt-oss وGemma وMistral وLlama عبر Ollama.",
          "تعمل خوادم أخرى متوافقة مع OpenAI بعنوان ومفتاح لكل نموذج في محرر النماذج.",
          "يمكن إضافة مزوّدين مخصصين من الإعدادات إن قدّموا واجهة متوافقة مع OpenAI.",
          "تحقق من البحث على الويب والإضافات والموصّلات على حدة لأنها قد ترسل بيانات."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "الذكاء الاصطناعي والحدود",
        content: [
          "**لا يشغّل PyGPT نماذج اللغة بنفسه؛ يعمل النموذج لدى المزود أو في إعداد Ollama الذي تربطه.** ويصف المشروع العناصر التالية."
        ],
        columns: [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        rows: [
          {
            "البند": "نماذج الدردشة",
            "ما يذكره المشروع": "مفاتيح API الخاصة بك أو واجهات متوافقة مع OpenAI أو Ollama المحلي",
            "الحد": "يحاسب المزودون على الاستخدام؛ والنماذج المحلية تحتاج عتادك"
          },
          {
            "البند": "MCP والمهارات",
            "ما يذكره المشروع": "موصّلات MCP مع استيراد من كتالوج؛ مهارات SKILL.md",
            "الحد": "مراجعة مهارات الأطراف الثالثة قبل الاستخدام وفق README"
          },
          {
            "البند": "الأدوات والأوامر",
            "ما يذكره المشروع": "إضافة نظام الملفات وPython ونظام التشغيل مع عزل مدمج أو Docker",
            "الحد": "يمكن تفعيل التنفيذ على المضيف؛ ويحذّر README من آثار جانبية"
          },
          {
            "البند": "التحكم بالحاسوب",
            "ما يذكره المشروع": "يستطيع النموذج تحريك الفأرة والكتابة والنقر",
            "الحد": "README: قد يمنح النموذج تحكمًا كاملًا بالحاسوب"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على استخدام PyGPT",
        content: "**تطبيق واحد للمحادثة والوكلاء وملفاتك.**",
        items: [
          "محادثة نموذج سحابي أو محلي.",
          "فهرسة الملفات بـ LlamaIndex والسؤال عنها.",
          "تشغيل مسارات وكلاء بنمط المنسّق أو السرب.",
          "إضافة موصّلات MCP من الفهرس أو مهارات SKILL.md راجعتها.",
          "استخدام الصوت أو الرؤية أو توليد الصور."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة مع PyGPT",
        content: "**مصدرها ملاحظات استكشاف الأخطاء في README.**",
        items: [
          "تشغيل نسخة Linux على GLIBC أقدم من 2.35.",
          "تعذّر تحميل Qt على Linux: ثبّت `libxcb-cursor0`.",
          "الميكروفون أو الكاميرا لا يعملان في Snap: صِل واجهات Snap الاختيارية.",
          "مشكلات الصوت في نسخة pip على Windows: ثبّت FFmpeg وأضفه إلى PATH.",
          "غياب VC++ Redistributable على Windows قد يمنع التشغيل."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والحدود",
        content: [
          "**تقول سياسة الخصوصية إن PyGPT يخزّن بياناته محليًا وإن المؤلف لا يتلقى محادثاتك أو مطالباتك أو ملفاتك أو مفاتيح API لمجرد استخدامك التطبيق.** هذه أقوال السياسة لا نتائج تدقيق."
        ],
        items: [
          "تقول السياسة إن PyGPT تطبيق سطح مكتب يخزّن بيانات التطبيق والإعدادات محليًا ما لم تتطلب ميزة أو تكامل أو مزود إرسال البيانات.",
          "وفق السياسة، قد تُرسَل معلومات تقنية محدودة للتحقق من الإصدار أو التحديثات أو الوظائف المتصلة المفعّلة صراحةً.",
          "إذا اخترت مزودًا خارجيًا، فإن المطالبات والسياق والمرفقات والصور والصوت والملفات اللازمة للطلب تُرسَل إليه وتسري سياساته الخاصة، بحسب السياسة.",
          "وفق السياسة، قد تتصل الإضافات والتكاملات بخدمات جهات خارجية بمعزل عن المزود المختار.",
          "وفق السياسة، مع إعداد محلي بالكامل قد تبقى المعالجة على جهازك بحسب النموذج والإضافات والأدوات التي تختارها.",
          "يحذّر README من أن التحكم بالحاسوب والوضع المستقل والإضافات التي تنفذ أوامر قد تعمل بصلاحيات مستخدمك وتترك آثارًا جانبية؛ فراجع الأدوات المفعّلة أولًا."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PyGPT مقابل البدائل",
        content: [
          "تتوفر في الدليل أيضًا هذه العملاء لسطح المكتب."
        ],
        columns: [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "PyGPT",
            "اختَرها عندما": "تريد مساعدًا مجانيًا لسطح المكتب مع وكلاء وMCP وإضافات",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[5ire](/ar/power-local-llm/5ire-review)",
            "اختَرها عندما": "تريد عميل MCP لسطح المكتب مع قاعدة معرفة محلية",
            "السعر": "مجاني؛ Apache 2.0 معدّل"
          },
          {
            "الأداة": "[Cherry Studio](/ar/local-llms/cherry-studio-ai-desktop-client)",
            "اختَرها عندما": "تريد عميل دردشة متقنًا لسطح المكتب",
            "السعر": "مجاني؛ AGPL-3.0"
          },
          {
            "الأداة": "[Chatbox](/ar/local-llms/chatbox-review)",
            "اختَرها عندما": "تريد عميل دردشة بسيطًا للهاتف وسطح المكتب",
            "السعر": "مجاني؛ GPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل PyGPT مجاني؟",
            a: "نعم. يصفه الموقع وREADME بأنه مجاني ومفتوح المصدر بترخيص MIT. ويحاسب المزودون السحابيون بشكل منفصل إذا استخدمت مفاتيح API الخاصة بك؛ أما نماذج Ollama المحلية فلا تحتاج مفتاحًا خارجيًا وفق README."
          },
          {
            q: "هل يمكنني استخدام PyGPT مع نماذج محلية؟",
            a: "وفق README، يدعم PyGPT تثبيتات Ollama المحلية التي لا تحتاج مفتاح API خارجيًا، وتقول سياسة الخصوصية إن الإعداد المحلي بالكامل قد يُبقي المعالجة على جهازك."
          },
          {
            q: "كيف أثبّت PyGPT على macOS؟",
            a: "يقول README إن الحزم الجاهزة لنظامي Windows وLinux، ويوجّه مستخدمي macOS إلى التثبيت عبر PyPI أو الشيفرة المصدرية. كما يذكر صفحتين في Snap Store وMicrosoft Store لنظامي Linux وWindows."
          },
          {
            q: "ما الترخيص الذي يستخدمه PyGPT؟",
            a: "MIT وفق ملف LICENSE وبيانات المشروع. يسمح ترخيص MIT بالاستخدام والنسخ والتعديل والتوزيع مع الإبقاء على إشعار حقوق النشر."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب PyGPT من يريدون مساعدًا مجانيًا لسطح المكتب يعمل بمفاتيح API الخاصة بهم أو بنماذج Ollama المحلية، ويفضّلون وجود الوكلاء وموصّلات MCP والإضافات في التطبيق نفسه.",
          "قبل تفعيل الإضافات أو التحكم بالحاسوب، اعلم أنها قد تعمل على جهازك؛ ويُثبَّت على macOS من PyPI أو من المصدر."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/szczyglis-dev/py-gpt) — README وملفات الترخيص.",
          "[الإصدارات](https://github.com/szczyglis-dev/py-gpt/releases) — سجل الإصدارات والملفات.",
          "[الموقع](https://pygpt.net) — الميزات والمنصات والمزودون.",
          "[سياسة الخصوصية](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md) — بيانات معالجة البيانات."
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
    heroImage: "/images/pygpt-review-hero-ko.webp",
    title: "PyGPT 리뷰: Ollama와 MCP를 갖춘 데스크톱 AI",
    seoTitle: "PyGPT 리뷰: Ollama와 MCP를 갖춘 데스크톱 AI",
    intro: "PyGPT는 Windows, Linux, macOS용 무료 오픈소스 데스크톱 AI 어시스턴트입니다. 본인의 제공업체 API 키나 로컬 Ollama 모델을 사용하며 에이전트, MCP 커넥터, 스킬, 파일 검색, 음성, 플러그인을 더합니다. 이 리뷰는 라이선스, 개인정보 관련 설명, 무엇이 어디서 실행되는지를 다룹니다.",
    metaDescription: "PyGPT 리뷰: API 키나 로컬 Ollama 모델로 쓰는 무료 MIT 데스크톱 앱. 에이전트, MCP, 파일 검색 지원. 설치 단계, 요구 사항, 흔한 실수.",
    twitterDescription: "PyGPT 리뷰: API 키나 로컬 Ollama 모델로 쓰는 무료 MIT 데스크톱 앱. 에이전트, MCP, 파일 검색 지원. 설치 단계, 요구 사항, 흔한 실수.",
    audience: "본인의 API 키나 로컬 Ollama 모델로 쓸 수 있는 무료 데스크톱 어시스턴트를 찾고, 설치 전에 라이선스와 개인정보 조건을 읽고 싶은 사람.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pygpt review",
    targetKeywords: [
      "pygpt 리뷰",
      "pygpt",
      "pygpt ollama",
      "pygpt mcp",
      "pygpt 개인정보"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PyGPT는 Windows, Linux, macOS용 무료 오픈소스(MIT) 데스크톱 앱으로, 본인의 API 키나 로컬 Ollama 모델에서 에이전트, MCP 커넥터, SKILL.md 스킬을 사용합니다.** 자체 모델은 포함하지 않고, 본인의 제공업체 API 키나 로컬 Ollama 설치에 연결합니다. 개인정보 처리방침에 따르면 앱 데이터와 설정은 로컬에 저장됩니다.",
    quickAnswerTop: {
      ko: {
        question: "PyGPT는 내 컴퓨터에서 AI 모델을 실행하나요?",
        answer: "README에 따르면 외부 API 키가 필요 없는 로컬 Ollama 설치와, 본인의 키를 쓰는 클라우드 제공업체 모두와 함께 쓸 수 있습니다. PyGPT 자체는 클라이언트입니다. 개인정보 처리방침에 따르면 프롬프트는 선택한 제공업체로 전송되며, 완전히 로컬인 구성에서는 처리가 기기 안에 머무를 수 있습니다. 특징은 MCP 커넥터, 에이전트, SKILL.md 스킬이 로컬 Ollama 모델과 같은 앱에서 동작한다는 점입니다.",
        bullets: [
          "무료, MIT. 클라우드 제공업체는 본인의 키로 별도 청구됩니다.",
          "버전 2.9.1, 2026년 10월 6일 공개. 마지막 푸시는 2026년 10월 6일.",
          "README에 따르면 Windows와 Linux는 웹사이트 패키지, macOS는 PyPI나 소스로 설치합니다."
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
        label: "PyGPT 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "하는 일",
        anchor: "what-is-pygpt"
      },
      {
        label: "PyGPT 설치 방법",
        anchor: "setup"
      },
      {
        label: "PyGPT 시스템 요구 사항",
        anchor: "hardware"
      },
      {
        label: "PyGPT의 로컬 모델",
        anchor: "local-models"
      },
      {
        label: "AI와 한계",
        anchor: "ai-and-limits"
      },
      {
        label: "PyGPT 사용 예",
        anchor: "usage"
      },
      {
        label: "PyGPT의 흔한 실수",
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
            text: "PyGPT는 본인의 클라우드 키나 로컬 Ollama 모델에 연결하는 Windows·Linux·macOS용 무료 오픈소스 데스크톱 어시스턴트이며, 자체 모델은 포함하지 않습니다."
          },
          {
            type: "plain-terms",
            text: "제공업체 키를 추가하거나 Ollama를 지정하고 모델을 골라 채팅합니다. 에이전트, MCP 커넥터, 스킬, LlamaIndex 기반 파일 검색, 음성 입출력, 비전, 파일을 읽고 명령을 실행할 수 있는 플러그인은 선택 사항입니다."
          }
        ],
        items: [
          "라이선스: MIT. 소스 코드는 GitHub에 공개.",
          "제공업체: README에 따르면 OpenAI, Google Gemini, Anthropic Claude, xAI Grok, Perplexity, DeepSeek, OpenAI 호환 API, 로컬 Ollama.",
          "에이전트 기능: 에이전트, MCP 커넥터, Agent Skills, 컴퓨터 제어 모드.",
          "개인정보 처리방침: 앱을 쓴다는 이유만으로 작성자가 대화, 프롬프트, 파일, API 키를 받지는 않는다고 밝힘. 프롬프트는 설정한 제공업체로 전송됨.",
          "최신 릴리스: 2.9.1(2026년 10월 6일)."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 확인한 저장소, 웹사이트, 개인정보 처리방침 기준입니다. PromptQuorum은 PyGPT를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "PyGPT 받기",
        content: [
          "**PyGPT는 Windows와 Linux용은 웹사이트에서, 또는 Microsoft Store, Snap Store, PyPI에서 받을 수 있습니다.** README에는 Windows용 MSI 설치 프로그램, GLIBC 2.35 이상이 필요한 Linux용 압축 파일, macOS용 PyPI 또는 소스 설치가 나와 있으며, GitHub의 2.9.1 릴리스에는 Linux용 AppImage 파일이 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[pygpt.net](https://pygpt.net)"
          },
          {
            "항목": "다운로드",
            "링크": "[PyGPT download](https://pygpt.net/#download)"
          },
          {
            "항목": "릴리스",
            "링크": "[PyGPT releases](https://github.com/szczyglis-dev/py-gpt/releases/latest)"
          },
          {
            "항목": "소스 코드",
            "링크": "[PyGPT on GitHub](https://github.com/szczyglis-dev/py-gpt)"
          },
          {
            "항목": "라이선스 파일",
            "링크": "[LICENSE](https://github.com/szczyglis-dev/py-gpt/blob/master/LICENSE)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[PyGPT privacy policy and terms](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md)"
          }
        ],
        note: "클라우드 모델에는 제공업체 API 키가 필요하며, README에 따르면 로컬 Ollama 모델에는 필요하지 않습니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "PyGPT"
        ],
        rows: [
          {
            "항목": "버전",
            PyGPT: "2.9.1"
          },
          {
            "항목": "공개일",
            PyGPT: "2026년 10월 6일"
          },
          {
            "항목": "마지막 푸시",
            PyGPT: "2026년 10월 6일"
          },
          {
            "항목": "라이선스",
            PyGPT: "MIT"
          },
          {
            "항목": "플랫폼",
            PyGPT: "Windows, Linux, macOS"
          },
          {
            "항목": "가격",
            PyGPT: "무료"
          },
          {
            "항목": "모델 출처",
            PyGPT: "본인의 제공업체 또는 로컬 Ollama"
          },
          {
            "항목": "개발 언어",
            PyGPT: "Python"
          }
        ]
      },
      whatIs: {
        id: "what-is-pygpt",
        title: "PyGPT가 하는 일",
        content: [
          "**PyGPT는 여러 모델 제공업체, 에이전트, 도구를 한 앱에 모은 데스크톱 어시스턴트입니다.** README는 Linux, Windows, macOS용 오픈소스 데스크톱 AI 어시스턴트라고 설명합니다.",
          "나열된 기능은 채팅, 오케스트레이터와 스웜 워크플로가 있는 에이전트, MCP 커넥터, 이식 가능한 SKILL.md 스킬, LlamaIndex 기반 파일 검색, 웹 검색, 비전·카메라 입력, 이미지·영상 생성, 음성 입출력, 메모리, 작업 스케줄러, 커스텀 에이전트용 노드 기반 빌더 등입니다.",
          "README에는 활성화하면 파일 읽기·쓰기, Python·시스템 명령 실행, 마우스·키보드 제어가 가능한 플러그인도 나와 있습니다."
        ]
      },
      setup: {
        id: "setup",
        title: "PyGPT 설치 방법",
        content: "**설치한 뒤 제공업체 키나 Ollama 모델을 추가합니다.**",
        numberedItems: [
          "웹사이트에서 Windows MSI나 Linux 패키지를 받거나 가상 환경에서 `pip install pygpt-net`을 실행합니다.",
          "Config, Settings, API Keys를 열고 제공업체 키를 입력합니다.",
          "로컬 모델은 Ollama에서 실행한 뒤 모델 목록에 `ollama` 제공업체로 추가합니다.",
          "모델 ID는 Ollama가 제공하는 이름과 같아야 합니다.",
          "Chat 같은 작업 모드를 고르고 첫 요청을 보냅니다."
        ],
        note: "출처: [README](https://github.com/szczyglis-dev/py-gpt/blob/master/README.md)."
      },
      hardware: {
        id: "hardware",
        title: "PyGPT 시스템 요구 사항",
        content: "**Windows 10·11과 Linux용 64비트 패키지가 있고 macOS는 PyPI나 소스로 설치합니다.**",
        items: [
          "Linux 빌드는 GLIBC 2.35 이상이 필요합니다.",
          "PyPI 설치는 Python 3.10~3.13이 필요합니다.",
          "Windows에는 VC++ 재배포 패키지가 필요합니다.",
          "클라우드 모델은 키와 인터넷이, 로컬 모델은 Ollama에서 실행할 수 있는 하드웨어가 필요합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "PyGPT의 로컬 모델",
        content: "**README에 따르면 Ollama 모델에는 외부 API 키가 필요 없습니다.**",
        items: [
          "README는 Ollama를 통한 DeepSeek, Qwen, gpt-oss, Gemma, Mistral, Llama를 언급합니다.",
          "다른 OpenAI 호환 서버는 모델 편집기에서 모델별 API 주소와 키를 설정해 사용합니다.",
          "OpenAI 호환 API를 제공하는 사용자 지정 제공업체는 설정에서 추가할 수 있습니다.",
          "웹 검색, 플러그인, 커넥터는 데이터를 외부로 보낼 수 있으니 따로 확인하십시오."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI와 한계",
        content: [
          "**PyGPT는 언어 모델을 직접 실행하지 않으며, 모델은 연결한 제공업체나 Ollama 환경에서 실행됩니다.** 프로젝트는 다음 요소를 설명합니다."
        ],
        columns: [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "채팅 모델",
            "프로젝트 설명": "본인의 제공업체 API 키, OpenAI 호환 API, 로컬 Ollama",
            "한계": "제공업체가 사용량을 청구. 로컬 모델은 본인의 하드웨어 필요"
          },
          {
            "항목": "MCP와 스킬",
            "프로젝트 설명": "카탈로그 가져오기를 지원하는 MCP 커넥터, SKILL.md 스킬",
            "한계": "README에 따라 서드파티 스킬은 사용 전 검토"
          },
          {
            "항목": "도구와 명령",
            "프로젝트 설명": "내장 샌드박스 또는 Docker를 쓰는 파일시스템·Python·OS 플러그인",
            "한계": "호스트 실행도 켤 수 있음. README는 부작용을 경고"
          },
          {
            "항목": "컴퓨터 제어",
            "프로젝트 설명": "모델이 마우스를 움직이고 입력하고 클릭할 수 있음",
            "한계": "README: 모델에 컴퓨터의 전체 제어권을 줄 수 있음"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "PyGPT 사용 예",
        content: "**대화, 에이전트, 내 파일을 한 앱에서 다룹니다.**",
        items: [
          "클라우드나 로컬 모델과 대화합니다.",
          "LlamaIndex로 파일을 색인하고 내용을 질문합니다.",
          "오케스트레이터나 스웜 방식의 에이전트 워크플로를 실행합니다.",
          "카탈로그의 MCP 커넥터나 검토한 SKILL.md 스킬을 추가합니다.",
          "음성 입출력, 비전, 이미지 생성을 사용합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "PyGPT의 흔한 실수",
        content: "**README의 문제 해결 안내에 근거합니다.**",
        items: [
          "GLIBC 2.35보다 낮은 환경에서 Linux 빌드를 실행합니다.",
          "Linux에서 Qt가 로드되지 않으면 `libxcb-cursor0`을 설치합니다.",
          "Snap에서 마이크나 카메라가 안 되면 선택 Snap 인터페이스를 연결합니다.",
          "Windows pip 버전의 오디오 문제는 FFmpeg를 설치해 PATH에 추가합니다.",
          "Windows에 VC++ 재배포 패키지가 없으면 실행되지 않을 수 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**개인정보 처리방침은 PyGPT가 데이터를 로컬에 저장하며, 앱을 쓴다는 이유만으로 작성자가 대화, 프롬프트, 파일, API 키를 받지는 않는다고 밝힙니다.** 이는 방침의 설명이며 감사 결과가 아닙니다."
        ],
        items: [
          "방침에 따르면 PyGPT는 데스크톱 애플리케이션이며, 기능·연동·제공업체가 외부 전송을 요구하지 않는 한 앱 데이터와 설정을 로컬에 저장합니다.",
          "방침에 따르면 버전 확인, 업데이트, 명시적으로 켠 온라인 기능을 위해 제한된 기술 정보가 전송될 수 있습니다.",
          "외부 제공업체를 선택하면 요청에 필요한 프롬프트, 맥락, 첨부 파일, 이미지, 오디오, 파일이 그곳으로 전송되고 해당 제공업체의 정책이 적용된다고 방침은 밝힙니다.",
          "방침에 따르면 플러그인과 연동은 선택한 제공업체와 별개로 서드파티 서비스에 접속할 수 있습니다.",
          "방침에 따르면 완전히 로컬인 구성에서는 선택한 모델, 플러그인, 도구에 따라 처리가 기기 안에 머물 수 있습니다.",
          "README는 컴퓨터 제어, 자율 모드, 명령을 실행하는 플러그인이 사용자 권한으로 동작하며 부작용이 있을 수 있다고 경고하므로, 켜진 도구를 먼저 확인하세요."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PyGPT와 대안 비교",
        content: [
          "디렉터리에는 다음 데스크톱 클라이언트도 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "PyGPT",
            "이럴 때 선택": "에이전트, MCP, 플러그인이 있는 무료 데스크톱 어시스턴트를 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[5ire](/ko/power-local-llm/5ire-review)",
            "이럴 때 선택": "로컬 지식 베이스가 있는 데스크톱 MCP 클라이언트를 원할 때",
            "가격": "무료, 수정 Apache 2.0"
          },
          {
            "도구": "[Cherry Studio](/ko/local-llms/cherry-studio-ai-desktop-client)",
            "이럴 때 선택": "완성도 높은 데스크톱 채팅 클라이언트를 원할 때",
            "가격": "무료, AGPL-3.0"
          },
          {
            "도구": "[Chatbox](/ko/local-llms/chatbox-review)",
            "이럴 때 선택": "휴대폰과 PC에서 쓰는 간단한 채팅 클라이언트를 원할 때",
            "가격": "무료, GPL-3.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "PyGPT는 무료인가요?",
            a: "네. 웹사이트와 README는 MIT 라이선스의 무료 오픈소스라고 설명합니다. 본인의 API 키를 쓰면 클라우드 제공업체가 별도로 청구하며, README에 따르면 로컬 Ollama 모델에는 외부 키가 필요 없습니다."
          },
          {
            q: "PyGPT를 로컬 모델과 쓸 수 있나요?",
            a: "README에 따르면 PyGPT는 외부 API 키가 필요 없는 로컬 Ollama 설치를 지원하고, 개인정보 처리방침은 완전히 로컬인 구성에서 처리가 기기 안에 머물 수 있다고 밝힙니다."
          },
          {
            q: "macOS에는 어떻게 설치하나요?",
            a: "README는 사전 빌드 패키지가 Windows와 Linux용이라고 밝히고, macOS 사용자는 PyPI나 소스 설치를 안내합니다. Linux와 Windows용으로는 Snap Store와 Microsoft Store 페이지도 나열합니다."
          },
          {
            q: "PyGPT의 라이선스는 무엇인가요?",
            a: "LICENSE 파일과 프로젝트 메타데이터에 따르면 MIT입니다. MIT 라이선스는 저작권 고지를 유지하는 조건으로 사용, 복사, 수정, 배포를 허용합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "PyGPT는 본인의 API 키나 로컬 Ollama 모델로 쓰는 무료 데스크톱 어시스턴트를 원하고, 에이전트, MCP 커넥터, 플러그인을 같은 앱에서 쓰고 싶은 사용자에게 맞습니다.",
          "플러그인이나 컴퓨터 제어를 켜기 전에 컴퓨터에서 동작할 수 있다는 점을 확인하십시오. macOS는 PyPI나 소스로 설치합니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/szczyglis-dev/py-gpt) — README와 라이선스 파일.",
          "[릴리스](https://github.com/szczyglis-dev/py-gpt/releases) — 릴리스 기록과 배포 파일.",
          "[웹사이트](https://pygpt.net) — 기능, 플랫폼, 제공업체.",
          "[개인정보 처리방침](https://github.com/szczyglis-dev/py-gpt/blob/master/privacy-policy.md) — 데이터 처리 관련 설명."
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
