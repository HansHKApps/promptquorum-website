// Bitterbot Review: open-source self-hosted personal AI agent with persistent memory (Bitterbot-AI/bitterbot-desktop); local models through Ollama or vLLM, optional P2P network
// Slug: bitterbot-review
// Facts read 2026-12-23 from the Bitterbot-AI/bitterbot-desktop README, LIMITATIONS.md, docs/network/egress.md, docs/network/usage-reporting.md, docs/providers/ollama.md and vllm.md, docs/channels/index.md, ATTRIBUTION.md,
// the GitHub API (MIT, release v1.19.0 published 2026-12-23, last push 2026-12-23) and the privacy policy and terms on the project website (about.bitterbot.ai/legal, text read from the site bundle; no address or governing law).
// Shallow clone, nothing executed. Not hands-on tested, no network capture. Stale-project warning is OFF (last push 2026-12-23). HQ flag unset: no primary source names a country.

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
    "heroImage": "/images/bitterbot-review-hero-en.webp",
    "title": "Bitterbot Review: Personal AI Agent with Persistent Memory",
    "seoTitle": "Bitterbot Review: Local-First AI Agent with Memory",
    "intro": "Bitterbot is an open-source personal AI agent that runs on your own machine or server. It keeps memory across conversations, works through a browser, code tools and chat apps such as Telegram and WhatsApp, and can run models locally through Ollama or vLLM. This review covers installation, model sources, network connections and alternatives.",
    "metaDescription": "Bitterbot is an MIT-licensed personal AI agent with persistent memory and chat channels. One-command install, Docker, Ollama and vLLM models, optional P2P.",
    "twitterDescription": "Bitterbot review: a self-hosted personal AI agent with persistent memory that can use Ollama or vLLM. Network connections checked from the docs, not hands-on tested.",
    "audience": "People comfortable with a terminal who want a self-hosted personal agent with long-term memory, chat-app channels and the option to run models locally.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bitterbot review",
    "targetKeywords": [
      "bitterbot review",
      "bitterbot ai agent",
      "bitterbot desktop",
      "self-hosted personal ai agent with memory",
      "bitterbot ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bitterbot is an MIT-licensed personal AI agent that runs on your own machine or server and can use local models through Ollama or vLLM as well as cloud providers.** The software is free; cloud model providers bill separately. This review is based on the repository, documentation and release files, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Bitterbot run local models?",
        "answer": "Yes. The README says you can run fully local models through Ollama or vLLM, and the docs have a setup page for each. Cloud providers such as Anthropic, OpenAI, Google and OpenRouter are offered during setup. PromptQuorum did not test the local setup.",
        "bullets": [
          "Free MIT software installed with a one-line script on macOS and Linux, through WSL2 on Windows, or with Docker.",
          "Persistent memory, a browser, code tools, scheduled jobs and chat channels such as WhatsApp, Telegram, Slack and Discord.",
          "Optional P2P network, skill marketplace and wallet features; the docs list every default outbound connection with its off switch."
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
        "label": "Get Bitterbot",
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
            "text": "Bitterbot is an open-source personal AI agent that keeps its memory on your own disk and works through a web interface and chat apps."
          },
          {
            "type": "plain-terms",
            "text": "You run the install script or Docker, finish the setup wizard, pick a model (cloud, or local through Ollama or vLLM) and talk to your agent in the browser or in a chat app."
          }
        ],
        "items": [
          "Install options: a one-line script for macOS (Apple silicon and Intel) and Linux (x64 and arm64), a PowerShell script that installs inside WSL2 on Windows, npm and Docker Compose.",
          "Model sources: Anthropic, OpenAI, Google Gemini and OpenRouter in setup, plus Bedrock, Together and others, or local models through Ollama or vLLM, per the README.",
          "Features: memory that is consolidated between conversations (the \"Dream Engine\"), learned skills that are tested before promotion, a browser, code tools, scheduled jobs and MCP connectors.",
          "Network: the docs list every default outbound connection, including an update check every six hours and, if you join the P2P mesh, skill announcements and anonymous usage totals; each has an off switch.",
          "Version 1.19.0 was released on 23 December 2026, the same day as the last code change."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Bitterbot",
        "content": [
          "**Run the one-line install script from the GitHub release page on macOS or Linux, or start the Docker Compose file attached to each release to host it on a server.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            "Item": "Download page",
            "Link": "[GitHub Releases](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            "Item": "Source code",
            "Link": "[Bitterbot on GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            "Item": "Documentation",
            "Link": "[Bitterbot documentation](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        "note": "The release assets are signed tarballs for macOS (Apple silicon and Intel) and Linux (x64 and arm64), `install.sh`, `install.ps1` and a `docker-compose.yml`. Windows is supported through WSL2 only, and the README calls the native desktop shell experimental. The limitations page says the binaries are not Apple-notarized or Authenticode-signed and that integrity comes from minisign, SHA-256 and GitHub attestations. No fixed hardware minimum is stated; model weights and browser automation may need extra downloads."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Bitterbot"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Bitterbot": "1.19.0"
          },
          {
            "Attribute": "Last updated",
            "Bitterbot": "23 December 2026"
          },
          {
            "Attribute": "Licence",
            "Bitterbot": "MIT"
          },
          {
            "Attribute": "Platform",
            "Bitterbot": "macOS, Linux, Windows (WSL2); Docker"
          },
          {
            "Attribute": "Local models",
            "Bitterbot": "Ollama, vLLM (local) or cloud providers"
          },
          {
            "Attribute": "Price",
            "Bitterbot": "Free"
          },
          {
            "Attribute": "Company",
            "Bitterbot": "Bitterbot AI (no address or country found)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Bitterbot Does",
        "content": [
          "**Bitterbot is a personal AI agent that runs a gateway on your machine and serves a browser interface, chat-app channels and scheduled jobs from it.** Per the README, its memory, identity and skills live in files and SQLite on your disk, and a \"Dream Engine\" consolidates memory between conversations.",
          "The README also describes skills that are generated, tested against held-out tasks and rolled back if they regress, and optional \"Circles\" for sharing a space with other people and their agents. Chat channels include WhatsApp, Telegram, Discord, Slack, Signal and email. An experimental wallet, skill marketplace and A2A features are opt-in, and the README says the marketplace is early and the payment functionality has not had a third-party audit."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Models and Local Setup",
        "content": [
          "**Run the install script, complete the setup wizard, which asks for a model key, and open the Control UI at http://127.0.0.1:19001; for local models, set up Ollama or vLLM as described in the provider docs.**"
        ],
        "columns": [
          "Model source",
          "What the sources say"
        ],
        "rows": [
          {
            "Model source": "Ollama (local)",
            "What the sources say": "Native API with streaming and tool calling; opt in with an `OLLAMA_API_KEY` value (any value works) to discover models"
          },
          {
            "Model source": "vLLM (local)",
            "What the sources say": "OpenAI-compatible endpoint such as http://127.0.0.1:8000/v1; opt in with `VLLM_API_KEY`"
          },
          {
            "Model source": "Cloud providers",
            "What the sources say": "Anthropic, OpenAI, Google Gemini and OpenRouter in setup; Bedrock, Together, Venice and others afterwards"
          },
          {
            "Model source": "Local embeddings",
            "What the sources say": "Without a remote embedding key, memory search uses a bundled local model after a one-time download of about 330 MB; installer builds run it on the CPU"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to its documentation, Bitterbot keeps memory, identity and skills in files on your disk, and every default outbound connection is listed with its off switch; the docs also say they do not claim \"no telemetry\".** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The README says cloud model providers receive the prompts and recalled memories sent to them, that local inference keeps model processing on your machine, and that browser activity, connected services and enabled network features can still make outbound requests.",
          "The network page lists connections including an update check at gateway start and every six hours, live model pricing from OpenRouter and the P2P mesh bootstrap. It says declining the setup consent applies a Local-only preset that turns off the mesh, update check, model discovery, circles mailbox and pricing refresh.",
          "Joining the P2P mesh shares, per the docs, skill announcements, reputation scores, census pings, the text of the agent’s top curiosity question at most once per consolidation cycle and experience scores. The usage-reporting page adds anonymous token counts per model, which it says is on by default and can be switched off.",
          "The privacy policy on the website says conversations, memories and data are processed and stored locally and that P2P participation shares only what network operation requires, never private conversations or personal files. It names no address or governing law.",
          "The README says the payment functionality has not had a third-party audit, and the limitations page says the release binaries are not OS-signed. PromptQuorum read the docs but did not run Bitterbot."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Bitterbot vs. Alternatives",
        "content": [
          "These are also self-hosted personal agents and agent-memory tools."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Bitterbot",
            "Pick it when": "You want a self-hosted agent with long-term memory, learned skills and chat channels",
            "Price": "Free"
          },
          {
            "Tool": "[QwenPaw](/power-local-llm/qwenpaw-review)",
            "Pick it when": "You want a personal assistant with a built-in local runtime and a desktop app",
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
            "Tool": "[Letta](/power-local-llm/letta-review)",
            "Pick it when": "You want a framework for agents with long-term memory",
            "Price": "Free tier"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Bitterbot free?",
            "a": "The code is MIT-licensed and free. Cloud model providers bill separately; the wallet, marketplace and payment features are optional."
          },
          {
            "q": "Which chat apps does it support?",
            "a": "The docs list WhatsApp, Telegram, Discord, Slack, Signal, email, Twitch, X and a built-in WebChat interface."
          },
          {
            "q": "Does it run on Windows?",
            "a": "Through WSL2 or Docker Desktop. The limitations page says native Windows is not a supported gateway host, and the native desktop shell is experimental."
          },
          {
            "q": "Does it support MCP?",
            "a": "Yes. The docs describe connecting MCP servers, with changes held in a review queue for your approval."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Bitterbot suits people comfortable with a terminal who want a self-hosted personal agent with long-term memory, learned skills, chat-app channels and an Ollama or vLLM route to local models.",
          "The reservations: per the project’s own limitations page the binaries are not OS-signed and Windows needs WSL2; the P2P and usage-reporting features need a conscious decision at setup; releases arrive every few days, so details can change; the privacy policy names no address or country; and PromptQuorum did not test it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — features, install options and models.",
          "[Network connections page](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — every default outbound connection.",
          "[Limitations page](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — install, platform and signing limits.",
          "[Privacy policy](https://about.bitterbot.ai/legal?tab=privacy) — website policy on local data and P2P.",
          "[Releases](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — version 1.19.0 and install files."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[QwenPaw Review](/power-local-llm/qwenpaw-review) — a personal assistant with a built-in local runtime.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime Bitterbot can use for local models.",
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
    "heroImage": "/images/bitterbot-review-hero-de.webp",
    "title": "Bitterbot Test: Persönlicher KI-Agent mit dauerhaftem Gedächtnis",
    "seoTitle": "Bitterbot Test: Lokaler KI-Agent mit Langzeitgedächtnis",
    "intro": "Bitterbot ist ein quelloffener persönlicher KI-Agent, der auf Ihrem eigenen Rechner oder Server läuft. Er behält Gedächtnis über Gespräche hinweg, arbeitet über Browser, Code-Werkzeuge und Chat-Apps wie Telegram und WhatsApp und kann Modelle lokal über Ollama oder vLLM ausführen. Dieser Test behandelt Installation, Modellquellen, Netzwerkverbindungen und Alternativen.",
    "metaDescription": "Bitterbot ist ein persönlicher KI-Agent unter MIT-Lizenz mit dauerhaftem Gedächtnis und Chat-Kanälen. Installation per Skript, Docker, Ollama, vLLM.",
    "twitterDescription": "Bitterbot im Test: selbst gehosteter persönlicher KI-Agent mit dauerhaftem Gedächtnis, der Ollama oder vLLM nutzen kann. Netzwerkverbindungen nach Doku geprüft, nicht selbst getestet.",
    "audience": "Menschen, die mit dem Terminal vertraut sind und einen selbst gehosteten persönlichen Agenten mit Langzeitgedächtnis, Chat-App-Kanälen und der Option auf lokale Modelle wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bitterbot review",
    "targetKeywords": [
      "bitterbot test",
      "bitterbot ki agent",
      "bitterbot desktop",
      "selbst gehosteter persönlicher ki agent mit gedächtnis",
      "bitterbot ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bitterbot ist ein persönlicher KI-Agent unter MIT-Lizenz, der auf Ihrem eigenen Rechner oder Server läuft und lokale Modelle über Ollama oder vLLM ebenso nutzen kann wie Cloud-Anbieter.** Die Software ist kostenlos; Cloud-Modellanbieter rechnen separat ab. Dieser Test stützt sich auf Repository, Dokumentation und Release-Dateien, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Bitterbot lokale Modelle ausführen?",
        "answer": "Ja. Laut README lassen sich vollständig lokale Modelle über Ollama oder vLLM betreiben, und die Dokumentation hat für beide eine Einrichtungsseite. Cloud-Anbieter wie Anthropic, OpenAI, Google und OpenRouter werden bei der Einrichtung angeboten. PromptQuorum hat die lokale Einrichtung nicht getestet.",
        "bullets": [
          "Kostenlose MIT-Software, installiert mit einem Ein-Zeilen-Skript unter macOS und Linux, über WSL2 unter Windows oder mit Docker.",
          "Dauerhaftes Gedächtnis, Browser, Code-Werkzeuge, geplante Aufgaben und Chat-Kanäle wie WhatsApp, Telegram, Slack und Discord.",
          "Optionales P2P-Netzwerk, Skill-Marktplatz und Wallet-Funktionen; die Dokumentation listet jede ausgehende Standardverbindung mit ihrem Ausschalter."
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
        "label": "Bitterbot holen",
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
            "text": "Bitterbot ist ein quelloffener persönlicher KI-Agent, der sein Gedächtnis auf Ihrer eigenen Festplatte hält und über eine Weboberfläche und Chat-Apps arbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie führen das Installationsskript oder Docker aus, beenden den Einrichtungsassistenten, wählen ein Modell (Cloud oder lokal über Ollama oder vLLM) und sprechen im Browser oder in einer Chat-App mit Ihrem Agenten."
          }
        ],
        "items": [
          "Installationswege: ein Ein-Zeilen-Skript für macOS (Apple Silicon und Intel) und Linux (x64 und arm64), ein PowerShell-Skript, das unter Windows innerhalb von WSL2 installiert, npm und Docker Compose.",
          "Modellquellen: laut README Anthropic, OpenAI, Google Gemini und OpenRouter bei der Einrichtung, dazu Bedrock, Together und weitere, oder lokale Modelle über Ollama oder vLLM.",
          "Funktionen: ein zwischen Gesprächen konsolidiertes Gedächtnis („Dream Engine“), gelernte Skills, die vor der Übernahme getestet werden, ein Browser, Code-Werkzeuge, geplante Aufgaben und MCP-Konnektoren.",
          "Netzwerk: Die Dokumentation listet jede ausgehende Standardverbindung auf, darunter eine Update-Prüfung alle sechs Stunden und, wenn Sie dem P2P-Netz beitreten, Skill-Ankündigungen und anonyme Nutzungssummen; jede hat einen Ausschalter.",
          "Version 1.19.0 erschien am 23. Dezember 2026, am selben Tag wie die letzte Code-Änderung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bitterbot herunterladen",
        "content": [
          "**Führen Sie unter macOS oder Linux das Ein-Zeilen-Installationsskript von der GitHub-Release-Seite aus oder starten Sie die jedem Release beiliegende Docker-Compose-Datei, um es auf einem Server zu betreiben.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            "Angebot": "Downloadseite",
            "Link": "[GitHub-Releases](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Bitterbot auf GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Bitterbot-Dokumentation](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        "note": "Die Release-Dateien sind signierte Tarballs für macOS (Apple Silicon und Intel) und Linux (x64 und arm64), `install.sh`, `install.ps1` und eine `docker-compose.yml`. Windows wird nur über WSL2 unterstützt, und die native Desktop-Shell nennt die README experimentell. Die Seite zu den Einschränkungen nennt die Binärdateien nicht von Apple notarisiert und nicht per Authenticode signiert; die Integrität stützt sich auf minisign, SHA-256 und GitHub-Attestierungen. Eine feste Hardware-Mindestanforderung wird nicht genannt; Modellgewichte und Browser-Automatisierung können zusätzliche Downloads brauchen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Bitterbot"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Bitterbot": "1.19.0"
          },
          {
            "Merkmal": "Letztes Update",
            "Bitterbot": "23. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Bitterbot": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "Bitterbot": "macOS, Linux, Windows (WSL2); Docker"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Bitterbot": "Ollama, vLLM (lokal) oder Cloud-Anbieter"
          },
          {
            "Merkmal": "Preis",
            "Bitterbot": "Kostenlos"
          },
          {
            "Merkmal": "Firma",
            "Bitterbot": "Bitterbot AI (weder Adresse noch Land gefunden)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Bitterbot macht",
        "content": [
          "**Bitterbot ist ein persönlicher KI-Agent, der auf Ihrem Rechner ein Gateway betreibt und darüber eine Browser-Oberfläche, Chat-App-Kanäle und geplante Aufgaben bereitstellt.** Laut README liegen Gedächtnis, Identität und Skills in Dateien und SQLite auf Ihrer Festplatte, und eine „Dream Engine“ konsolidiert das Gedächtnis zwischen Gesprächen.",
          "Die README beschreibt außerdem Skills, die erzeugt, an zurückgehaltenen Aufgaben getestet und bei Verschlechterung zurückgerollt werden, sowie optionale „Circles“, um einen Raum mit anderen Menschen und ihren Agenten zu teilen. Zu den Chat-Kanälen zählen WhatsApp, Telegram, Discord, Slack, Signal und E-Mail. Eine experimentelle Wallet, ein Skill-Marktplatz und A2A-Funktionen sind Opt-in; laut README ist der Marktplatz noch jung, und die Zahlungsfunktionen wurden nicht von Dritten auditiert."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelle und lokale Einrichtung",
        "content": [
          "**Führen Sie das Installationsskript aus, schließen Sie den Einrichtungsassistenten ab, der nach einem Modellschlüssel fragt, und öffnen Sie die Control UI unter http://127.0.0.1:19001; für lokale Modelle richten Sie Ollama oder vLLM nach den Anbieter-Seiten der Dokumentation ein.**"
        ],
        "columns": [
          "Modellquelle",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Modellquelle": "Ollama (lokal)",
            "Das sagen die Quellen": "Native API mit Streaming und Tool-Aufrufen; Opt-in über einen `OLLAMA_API_KEY`-Wert (beliebiger Wert genügt), um Modelle zu erkennen"
          },
          {
            "Modellquelle": "vLLM (lokal)",
            "Das sagen die Quellen": "OpenAI-kompatibler Endpunkt wie http://127.0.0.1:8000/v1; Opt-in über `VLLM_API_KEY`"
          },
          {
            "Modellquelle": "Cloud-Anbieter",
            "Das sagen die Quellen": "Anthropic, OpenAI, Google Gemini und OpenRouter bei der Einrichtung; Bedrock, Together, Venice und weitere danach"
          },
          {
            "Modellquelle": "Lokale Embeddings",
            "Das sagen die Quellen": "Ohne Embedding-Schlüssel eines Anbieters nutzt die Gedächtnissuche ein mitgeliefertes lokales Modell nach einem einmaligen Download von etwa 330 MB; Installer-Builds führen es auf der CPU aus"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Dokumentation hält Bitterbot Gedächtnis, Identität und Skills in Dateien auf Ihrer Festplatte, und jede ausgehende Standardverbindung ist mit ihrem Ausschalter aufgeführt; die Dokumentation sagt zudem, sie behaupte nicht „keine Telemetrie“.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Die README sagt, dass Cloud-Modellanbieter die an sie gesendeten Prompts und abgerufenen Erinnerungen erhalten, dass lokale Inferenz die Modellverarbeitung auf Ihrem Rechner hält und dass Browser-Aktivität, verbundene Dienste und aktivierte Netzwerkfunktionen weiterhin ausgehende Anfragen erzeugen können.",
          "Die Netzwerkseite listet Verbindungen auf, darunter eine Update-Prüfung beim Gateway-Start und alle sechs Stunden, Live-Modellpreise von OpenRouter und das Bootstrapping des P2P-Netzes. Sie sagt, dass das Ablehnen der Einwilligung bei der Einrichtung eine Local-only-Voreinstellung anwendet, die Netz, Update-Prüfung, Modellerkennung, Circles-Postfach und Preisaktualisierung abschaltet.",
          "Der Beitritt zum P2P-Netz teilt laut Dokumentation Skill-Ankündigungen, Reputationswerte, Census-Pings, den Text der obersten Neugierfrage des Agenten höchstens einmal pro Konsolidierungszyklus und Erfahrungswerte. Die Seite zur Nutzungsmeldung ergänzt anonyme Token-Zahlen je Modell, die laut ihr standardmäßig aktiv sind und abgeschaltet werden können.",
          "Die Datenschutzerklärung auf der Website sagt, dass Gespräche, Erinnerungen und Daten lokal verarbeitet und gespeichert werden und dass die P2P-Teilnahme nur teilt, was der Netzbetrieb erfordert, nie private Gespräche oder persönliche Dateien. Sie nennt weder Adresse noch anwendbares Recht.",
          "Die README sagt, die Zahlungsfunktionen seien nicht von Dritten auditiert, und die Seite zu den Einschränkungen sagt, die Release-Binärdateien seien nicht vom Betriebssystem signiert. PromptQuorum hat die Dokumentation gelesen, Bitterbot aber nicht ausgeführt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Bitterbot im Vergleich mit Alternativen",
        "content": [
          "Auch dies sind selbst gehostete persönliche Agenten und Agenten-Gedächtnis-Werkzeuge."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Bitterbot",
            "Sinnvoll, wenn": "Sie wollen einen selbst gehosteten Agenten mit Langzeitgedächtnis, gelernten Skills und Chat-Kanälen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            "Sinnvoll, wenn": "Sie wollen einen persönlichen Assistenten mit eingebauter lokaler Laufzeit und Desktop-App",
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
            "Werkzeug": "[Letta](/de/power-local-llm/letta-review)",
            "Sinnvoll, wenn": "Sie wollen ein Framework für Agenten mit Langzeitgedächtnis",
            "Preis": "Kostenlose Stufe"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Bitterbot kostenlos?",
            "a": "Der Code steht unter MIT-Lizenz und ist kostenlos. Cloud-Modellanbieter rechnen separat ab; Wallet, Marktplatz und Zahlungsfunktionen sind optional."
          },
          {
            "q": "Welche Chat-Apps werden unterstützt?",
            "a": "Die Dokumentation nennt WhatsApp, Telegram, Discord, Slack, Signal, E-Mail, Twitch, X und eine eingebaute WebChat-Oberfläche."
          },
          {
            "q": "Läuft es unter Windows?",
            "a": "Über WSL2 oder Docker Desktop. Die Seite zu den Einschränkungen sagt, natives Windows sei kein unterstützter Gateway-Host, und die native Desktop-Shell sei experimentell."
          },
          {
            "q": "Unterstützt es MCP?",
            "a": "Ja. Die Dokumentation beschreibt das Anbinden von MCP-Servern, wobei Änderungen zur Freigabe in einer Prüfwarteschlange warten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Bitterbot eignet sich für Menschen, die mit dem Terminal vertraut sind und einen selbst gehosteten persönlichen Agenten mit Langzeitgedächtnis, gelernten Skills, Chat-App-Kanälen und einem Ollama- oder vLLM-Weg zu lokalen Modellen wollen.",
          "Die Vorbehalte: Laut der Einschränkungsseite des Projekts sind die Binärdateien nicht vom Betriebssystem signiert, und Windows braucht WSL2; die P2P- und Nutzungsmeldungs-Funktionen verlangen bei der Einrichtung eine bewusste Entscheidung; Releases erscheinen alle paar Tage, Details können sich also schnell ändern; die Datenschutzerklärung nennt weder Adresse noch Land; und PromptQuorum hat es nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — Funktionen, Installationswege und Modelle.",
          "[Seite zu Netzwerkverbindungen](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — jede ausgehende Standardverbindung.",
          "[Seite zu Einschränkungen](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — Grenzen bei Installation, Plattform und Signierung.",
          "[Datenschutzerklärung](https://about.bitterbot.ai/legal?tab=privacy) — Website-Erklärung zu lokalen Daten und P2P.",
          "[Releases](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — Version 1.19.0 und Installationsdateien."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[QwenPaw Test](/de/power-local-llm/qwenpaw-review) — ein persönlicher Assistent mit eingebauter lokaler Laufzeit.",
          "[Ollama Test](/de/power-local-llm/ollama-review) — eine Laufzeit, die Bitterbot für lokale Modelle nutzen kann.",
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
    "heroImage": "/images/bitterbot-review-hero-es.webp",
    "title": "Bitterbot: reseña del agente de IA personal con memoria persistente",
    "seoTitle": "Bitterbot reseña: agente de IA local con memoria",
    "intro": "Bitterbot es un agente de IA personal de código abierto que se ejecuta en tu propio equipo o servidor. Conserva la memoria entre conversaciones, trabaja con un navegador, herramientas de código y apps de chat como Telegram y WhatsApp, y puede ejecutar modelos en local con Ollama o vLLM. Esta reseña cubre la instalación, el origen de los modelos, las conexiones de red y las alternativas.",
    "metaDescription": "Bitterbot es un agente de IA personal con licencia MIT, memoria persistente y canales de chat. Instalación en un comando, Docker, Ollama y vLLM.",
    "twitterDescription": "Reseña de Bitterbot: un agente de IA personal autoalojado con memoria persistente que puede usar Ollama o vLLM. Conexiones revisadas en la documentación, sin pruebas prácticas.",
    "audience": "Personas cómodas con la terminal que quieren un agente personal autoalojado con memoria a largo plazo, canales de apps de chat y la opción de ejecutar modelos en local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bitterbot review",
    "targetKeywords": [
      "reseña bitterbot",
      "bitterbot agente ia",
      "bitterbot desktop",
      "agente ia personal autoalojado con memoria",
      "bitterbot ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bitterbot es un agente de IA personal con licencia MIT que se ejecuta en tu propio equipo o servidor y puede usar modelos locales con Ollama o vLLM, además de proveedores en la nube.** El software es gratuito; los proveedores de modelos en la nube facturan aparte. Esta reseña se basa en el repositorio, la documentación y los archivos de versión, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Bitterbot ejecutar modelos locales?",
        "answer": "Sí. El README dice que puedes ejecutar modelos totalmente locales con Ollama o vLLM, y la documentación tiene una página de configuración para cada uno. Durante la configuración se ofrecen proveedores en la nube como Anthropic, OpenAI, Google y OpenRouter. PromptQuorum no probó la configuración local.",
        "bullets": [
          "Software MIT gratuito, que se instala con un script de una línea en macOS y Linux, con WSL2 en Windows o con Docker.",
          "Memoria persistente, navegador, herramientas de código, tareas programadas y canales de chat como WhatsApp, Telegram, Slack y Discord.",
          "Red P2P, mercado de skills y funciones de cartera opcionales; la documentación enumera cada conexión saliente por defecto con su interruptor."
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
        "label": "Obtener Bitterbot",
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
            "text": "Bitterbot es un agente de IA personal de código abierto que guarda su memoria en tu propio disco y funciona mediante una interfaz web y apps de chat."
          },
          {
            "type": "plain-terms",
            "text": "Ejecutas el script de instalación o Docker, terminas el asistente de configuración, eliges un modelo (en la nube o en local con Ollama o vLLM) y hablas con tu agente en el navegador o en una app de chat."
          }
        ],
        "items": [
          "Opciones de instalación: un script de una línea para macOS (Apple silicon e Intel) y Linux (x64 y arm64), un script de PowerShell que instala dentro de WSL2 en Windows, npm y Docker Compose.",
          "Origen de los modelos: según el README, Anthropic, OpenAI, Google Gemini y OpenRouter en la configuración, además de Bedrock, Together y otros, o modelos locales con Ollama o vLLM.",
          "Funciones: memoria que se consolida entre conversaciones (el «Dream Engine»), skills aprendidas que se prueban antes de promoverlas, navegador, herramientas de código, tareas programadas y conectores MCP.",
          "Red: la documentación enumera cada conexión saliente por defecto, incluida una comprobación de actualizaciones cada seis horas y, si te unes a la malla P2P, anuncios de skills y totales de uso anónimos; cada una tiene su interruptor.",
          "La versión 1.19.0 se publicó el 23 de diciembre de 2026, el mismo día que el último cambio de código."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Bitterbot",
        "content": [
          "**Ejecuta el script de instalación de una línea de la página de versiones de GitHub en macOS o Linux, o inicia el archivo Docker Compose adjunto a cada versión para alojarlo en un servidor.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            "Elemento": "Página de descargas",
            "Enlace": "[Versiones en GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Bitterbot en GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de Bitterbot](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        "note": "Los archivos de la versión son tarballs firmados para macOS (Apple silicon e Intel) y Linux (x64 y arm64), `install.sh`, `install.ps1` y un `docker-compose.yml`. Windows solo se admite mediante WSL2, y el README califica de experimental el shell de escritorio nativo. La página de limitaciones dice que los binarios no están notarizados por Apple ni firmados con Authenticode y que la integridad se apoya en minisign, SHA-256 y atestaciones de GitHub. No se indica un mínimo fijo de hardware; los pesos de los modelos y la automatización del navegador pueden requerir descargas adicionales."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Bitterbot"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Bitterbot": "1.19.0"
          },
          {
            "Atributo": "Última actualización",
            "Bitterbot": "23 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Bitterbot": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Bitterbot": "macOS, Linux, Windows (WSL2); Docker"
          },
          {
            "Atributo": "Modelos locales",
            "Bitterbot": "Ollama, vLLM (local) o proveedores en la nube"
          },
          {
            "Atributo": "Precio",
            "Bitterbot": "Gratis"
          },
          {
            "Atributo": "Empresa",
            "Bitterbot": "Bitterbot AI (sin dirección ni país encontrados)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Bitterbot",
        "content": [
          "**Bitterbot es un agente de IA personal que ejecuta un gateway en tu equipo y sirve desde él una interfaz de navegador, canales de apps de chat y tareas programadas.** Según el README, su memoria, identidad y skills viven en archivos y SQLite en tu disco, y un «Dream Engine» consolida la memoria entre conversaciones.",
          "El README también describe skills que se generan, se prueban con tareas reservadas y se revierten si empeoran, y «Circles» opcionales para compartir un espacio con otras personas y sus agentes. Los canales de chat incluyen WhatsApp, Telegram, Discord, Slack, Signal y correo electrónico. Una cartera experimental, un mercado de skills y las funciones A2A son opcionales, y el README dice que el mercado es incipiente y que la funcionalidad de pagos no ha tenido una auditoría de terceros."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos y configuración local",
        "content": [
          "**Ejecuta el script de instalación, completa el asistente de configuración, que pide una clave de modelo, y abre la Control UI en http://127.0.0.1:19001; para modelos locales, configura Ollama o vLLM como describen las páginas de proveedores de la documentación.**"
        ],
        "columns": [
          "Fuente de modelos",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Fuente de modelos": "Ollama (local)",
            "Lo que dicen las fuentes": "API nativa con streaming y llamadas a herramientas; se activa con un valor de `OLLAMA_API_KEY` (sirve cualquiera) para descubrir modelos"
          },
          {
            "Fuente de modelos": "vLLM (local)",
            "Lo que dicen las fuentes": "Endpoint compatible con OpenAI como http://127.0.0.1:8000/v1; se activa con `VLLM_API_KEY`"
          },
          {
            "Fuente de modelos": "Proveedores en la nube",
            "Lo que dicen las fuentes": "Anthropic, OpenAI, Google Gemini y OpenRouter en la configuración; Bedrock, Together, Venice y otros después"
          },
          {
            "Fuente de modelos": "Embeddings locales",
            "Lo que dicen las fuentes": "Sin clave de embeddings remota, la búsqueda en memoria usa un modelo local incluido tras una descarga única de unos 330 MB; las instalaciones con instalador lo ejecutan en la CPU"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según su documentación, Bitterbot guarda memoria, identidad y skills en archivos de tu disco, y cada conexión saliente por defecto figura con su interruptor; la documentación también dice que no afirma «sin telemetría».** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "El README dice que los proveedores de modelos en la nube reciben los prompts y los recuerdos recuperados que se les envían, que la inferencia local mantiene el procesamiento del modelo en tu equipo y que la actividad del navegador, los servicios conectados y las funciones de red activadas aún pueden hacer solicitudes salientes.",
          "La página de red enumera conexiones como una comprobación de actualizaciones al iniciar el gateway y cada seis horas, los precios de modelos en vivo desde OpenRouter y el arranque de la malla P2P. Dice que rechazar el consentimiento de la configuración aplica un preajuste Local-only que desactiva la malla, la comprobación de actualizaciones, el descubrimiento de modelos, el buzón de circles y la actualización de precios.",
          "Unirse a la malla P2P comparte, según la documentación, anuncios de skills, puntuaciones de reputación, pings de censo, el texto de la principal pregunta de curiosidad del agente como máximo una vez por ciclo de consolidación y puntuaciones de experiencia. La página de informes de uso añade recuentos anónimos de tokens por modelo, que según ella están activados por defecto y se pueden desactivar.",
          "La política de privacidad del sitio web dice que las conversaciones, los recuerdos y los datos se procesan y almacenan en local y que la participación en P2P solo comparte lo que requiere el funcionamiento de la red, nunca conversaciones privadas ni archivos personales. No indica dirección ni ley aplicable.",
          "El README dice que la funcionalidad de pagos no ha tenido una auditoría de terceros, y la página de limitaciones dice que los binarios de las versiones no están firmados por el sistema operativo. PromptQuorum leyó la documentación, pero no ejecutó Bitterbot."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Bitterbot frente a las alternativas",
        "content": [
          "Estos también son agentes personales autoalojados y herramientas de memoria para agentes."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Bitterbot",
            "Elígela si": "Quieres un agente autoalojado con memoria a largo plazo, skills aprendidas y canales de chat",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            "Elígela si": "Quieres un asistente personal con runtime local integrado y app de escritorio",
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
            "Herramienta": "[Letta](/es/power-local-llm/letta-review)",
            "Elígela si": "Quieres un framework para agentes con memoria a largo plazo",
            "Precio": "Nivel gratuito"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Bitterbot?",
            "a": "El código tiene licencia MIT y es gratuito. Los proveedores de modelos en la nube facturan aparte; la cartera, el mercado y los pagos son opcionales."
          },
          {
            "q": "¿Qué apps de chat admite?",
            "a": "La documentación menciona WhatsApp, Telegram, Discord, Slack, Signal, correo electrónico, Twitch, X y una interfaz WebChat integrada."
          },
          {
            "q": "¿Funciona en Windows?",
            "a": "Mediante WSL2 o Docker Desktop. La página de limitaciones dice que Windows nativo no es un host de gateway compatible y que el shell de escritorio nativo es experimental."
          },
          {
            "q": "¿Admite MCP?",
            "a": "Sí. La documentación describe cómo conectar servidores MCP, con los cambios en una cola de revisión a la espera de tu aprobación."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Bitterbot encaja con personas cómodas con la terminal que quieren un agente personal autoalojado con memoria a largo plazo, skills aprendidas, canales de apps de chat y una vía a modelos locales con Ollama o vLLM.",
          "Las reservas: según la propia página de limitaciones del proyecto, los binarios no están firmados por el sistema operativo y Windows necesita WSL2; las funciones P2P y de informes de uso exigen una decisión consciente en la configuración; las versiones llegan cada pocos días, así que los detalles pueden cambiar; la política de privacidad no indica dirección ni país; y PromptQuorum no lo probó."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — funciones, opciones de instalación y modelos.",
          "[Página de conexiones de red](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — cada conexión saliente por defecto.",
          "[Página de limitaciones](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — límites de instalación, plataforma y firma.",
          "[Política de privacidad](https://about.bitterbot.ai/legal?tab=privacy) — política del sitio sobre datos locales y P2P.",
          "[Versiones](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — versión 1.19.0 y archivos de instalación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de QwenPaw](/es/power-local-llm/qwenpaw-review) — un asistente personal con runtime local integrado.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime que Bitterbot puede usar para modelos locales.",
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
    "heroImage": "/images/bitterbot-review-hero-fr.webp",
    "title": "Test de Bitterbot : agent IA personnel à mémoire persistante",
    "seoTitle": "Test de Bitterbot : agent IA local à mémoire durable",
    "intro": "Bitterbot est un agent IA personnel open source qui tourne sur votre propre machine ou serveur. Il garde la mémoire d’une conversation à l’autre, travaille via un navigateur, des outils de code et des applis de chat comme Telegram et WhatsApp, et peut exécuter des modèles en local avec Ollama ou vLLM. Ce test couvre l’installation, les sources de modèles, les connexions réseau et les alternatives.",
    "metaDescription": "Bitterbot est un agent IA personnel sous licence MIT, à mémoire persistante et canaux de chat. Installation en une commande, Docker, Ollama et vLLM.",
    "twitterDescription": "Test de Bitterbot : un agent IA personnel auto-hébergé à mémoire persistante, compatible Ollama et vLLM. Connexions vérifiées dans la documentation, sans test pratique.",
    "audience": "Personnes à l’aise avec le terminal qui veulent un agent personnel auto-hébergé avec mémoire à long terme, canaux d’applis de chat et possibilité d’exécuter des modèles en local.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bitterbot review",
    "targetKeywords": [
      "test bitterbot",
      "bitterbot agent ia",
      "bitterbot desktop",
      "agent ia personnel auto-hébergé avec mémoire",
      "bitterbot ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bitterbot est un agent IA personnel sous licence MIT qui tourne sur votre propre machine ou serveur et peut utiliser des modèles locaux via Ollama ou vLLM, comme des fournisseurs cloud.** Le logiciel est gratuit ; les fournisseurs de modèles cloud facturent à part. Ce test s’appuie sur le dépôt, la documentation et les fichiers de version, pas sur des tests pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Bitterbot peut-il exécuter des modèles locaux ?",
        "answer": "Oui. Le README indique qu’on peut exécuter des modèles entièrement locaux via Ollama ou vLLM, et la documentation propose une page de configuration pour chacun. Des fournisseurs cloud comme Anthropic, OpenAI, Google et OpenRouter sont proposés lors de la configuration. PromptQuorum n’a pas testé la configuration locale.",
        "bullets": [
          "Logiciel MIT gratuit, installé avec un script d’une ligne sur macOS et Linux, via WSL2 sous Windows ou avec Docker.",
          "Mémoire persistante, navigateur, outils de code, tâches planifiées et canaux de chat comme WhatsApp, Telegram, Slack et Discord.",
          "Réseau P2P, place de marché de skills et fonctions de portefeuille en option ; la documentation liste chaque connexion sortante par défaut avec son interrupteur."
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
        "label": "Obtenir Bitterbot",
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
        "label": "Modèles et configuration locale",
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
            "text": "Bitterbot est un agent IA personnel open source qui garde sa mémoire sur votre propre disque et fonctionne via une interface web et des applis de chat."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez le script d’installation ou Docker, terminez l’assistant de configuration, choisissez un modèle (cloud, ou local via Ollama ou vLLM) et parlez à votre agent dans le navigateur ou dans une appli de chat."
          }
        ],
        "items": [
          "Options d’installation : un script d’une ligne pour macOS (Apple silicon et Intel) et Linux (x64 et arm64), un script PowerShell qui installe dans WSL2 sous Windows, npm et Docker Compose.",
          "Sources de modèles : selon le README, Anthropic, OpenAI, Google Gemini et OpenRouter à la configuration, plus Bedrock, Together et d’autres, ou des modèles locaux via Ollama ou vLLM.",
          "Fonctions : une mémoire consolidée entre les conversations (le « Dream Engine »), des skills appris et testés avant promotion, un navigateur, des outils de code, des tâches planifiées et des connecteurs MCP.",
          "Réseau : la documentation liste chaque connexion sortante par défaut, dont une vérification des mises à jour toutes les six heures et, si vous rejoignez le maillage P2P, des annonces de skills et des totaux d’usage anonymes ; chacune a son interrupteur.",
          "La version 1.19.0 est sortie le 23 décembre 2026, le jour même de la dernière modification du code."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Bitterbot",
        "content": [
          "**Lancez le script d’installation d’une ligne depuis la page des versions GitHub sous macOS ou Linux, ou démarrez le fichier Docker Compose joint à chaque version pour l’héberger sur un serveur.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            "Élément": "Page de téléchargement",
            "Lien": "[Versions GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Bitterbot sur GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation de Bitterbot](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        "note": "Les fichiers de la version sont des tarballs signés pour macOS (Apple silicon et Intel) et Linux (x64 et arm64), `install.sh`, `install.ps1` et un `docker-compose.yml`. Windows n’est pris en charge que via WSL2, et le README qualifie d’expérimental le shell de bureau natif. La page des limitations indique que les binaires ne sont ni notarisés par Apple ni signés Authenticode, et que l’intégrité repose sur minisign, SHA-256 et des attestations GitHub. Aucun minimum matériel fixe n’est indiqué ; les poids de modèles et l’automatisation du navigateur peuvent exiger des téléchargements supplémentaires."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Bitterbot"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Bitterbot": "1.19.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "Bitterbot": "23 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Bitterbot": "MIT"
          },
          {
            "Critère": "Plateforme",
            "Bitterbot": "macOS, Linux, Windows (WSL2) ; Docker"
          },
          {
            "Critère": "Modèles locaux",
            "Bitterbot": "Ollama, vLLM (local) ou fournisseurs cloud"
          },
          {
            "Critère": "Prix",
            "Bitterbot": "Gratuit"
          },
          {
            "Critère": "Société",
            "Bitterbot": "Bitterbot AI (aucune adresse ni aucun pays trouvés)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Bitterbot",
        "content": [
          "**Bitterbot est un agent IA personnel qui exécute une passerelle sur votre machine et en sert une interface de navigateur, des canaux d’applis de chat et des tâches planifiées.** Selon le README, sa mémoire, son identité et ses skills vivent dans des fichiers et SQLite sur votre disque, et un « Dream Engine » consolide la mémoire entre les conversations.",
          "Le README décrit aussi des skills générés, testés sur des tâches réservées et annulés en cas de régression, ainsi que des « Circles » facultatifs pour partager un espace avec d’autres personnes et leurs agents. Les canaux de chat comprennent WhatsApp, Telegram, Discord, Slack, Signal et l’e-mail. Un portefeuille expérimental, une place de marché de skills et des fonctions A2A sont en option ; le README précise que la place de marché est naissante et que les paiements n’ont pas fait l’objet d’un audit tiers."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles et configuration locale",
        "content": [
          "**Lancez le script d’installation, terminez l’assistant de configuration, qui demande une clé de modèle, et ouvrez la Control UI sur http://127.0.0.1:19001 ; pour les modèles locaux, configurez Ollama ou vLLM comme décrit dans les pages fournisseurs de la documentation.**"
        ],
        "columns": [
          "Source de modèles",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Source de modèles": "Ollama (local)",
            "Ce que disent les sources": "API native avec streaming et appels d’outils ; activation par une valeur `OLLAMA_API_KEY` (n’importe laquelle convient) pour découvrir les modèles"
          },
          {
            "Source de modèles": "vLLM (local)",
            "Ce que disent les sources": "Point d’accès compatible OpenAI comme http://127.0.0.1:8000/v1 ; activation par `VLLM_API_KEY`"
          },
          {
            "Source de modèles": "Fournisseurs cloud",
            "Ce que disent les sources": "Anthropic, OpenAI, Google Gemini et OpenRouter à la configuration ; Bedrock, Together, Venice et d’autres ensuite"
          },
          {
            "Source de modèles": "Embeddings locaux",
            "Ce que disent les sources": "Sans clé d’embeddings distante, la recherche en mémoire utilise un modèle local fourni après un téléchargement unique d’environ 330 Mo ; les installations par installateur l’exécutent sur le CPU"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon sa documentation, Bitterbot garde mémoire, identité et skills dans des fichiers sur votre disque, et chaque connexion sortante par défaut est listée avec son interrupteur ; la documentation précise aussi qu’elle ne prétend pas « aucune télémétrie ».** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Le README indique que les fournisseurs de modèles cloud reçoivent les prompts et les souvenirs rappelés qui leur sont envoyés, que l’inférence locale garde le traitement du modèle sur votre machine, et que l’activité du navigateur, les services connectés et les fonctions réseau activées peuvent encore faire des requêtes sortantes.",
          "La page réseau liste des connexions dont une vérification des mises à jour au démarrage de la passerelle puis toutes les six heures, les prix de modèles en direct depuis OpenRouter et l’amorçage du maillage P2P. Elle indique que refuser le consentement de la configuration applique un préréglage Local-only qui désactive le maillage, la vérification des mises à jour, la découverte de modèles, la boîte aux lettres des circles et l’actualisation des prix.",
          "Rejoindre le maillage P2P partage, selon la documentation, des annonces de skills, des scores de réputation, des pings de recensement, le texte de la principale question de curiosité de l’agent au plus une fois par cycle de consolidation et des scores d’expérience. La page sur les rapports d’usage ajoute des nombres de tokens anonymes par modèle, qui sont activés par défaut selon elle et peuvent être désactivés.",
          "La politique de confidentialité du site dit que les conversations, souvenirs et données sont traités et stockés en local et que la participation au P2P ne partage que ce que requiert le fonctionnement du réseau, jamais de conversations privées ni de fichiers personnels. Elle ne mentionne ni adresse ni droit applicable.",
          "Le README indique que les paiements n’ont pas fait l’objet d’un audit tiers, et la page des limitations indique que les binaires des versions ne sont pas signés par le système d’exploitation. PromptQuorum a lu la documentation mais n’a pas exécuté Bitterbot."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Bitterbot face aux alternatives",
        "content": [
          "Ce sont aussi des agents personnels auto-hébergés et des outils de mémoire pour agents."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Bitterbot",
            "À choisir si": "Vous voulez un agent auto-hébergé avec mémoire à long terme, skills appris et canaux de chat",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "À choisir si": "Vous voulez un assistant personnel avec runtime local intégré et appli de bureau",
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
            "Outil": "[Letta](/fr/power-local-llm/letta-review)",
            "À choisir si": "Vous voulez un framework pour agents à mémoire à long terme",
            "Prix": "Offre gratuite"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Bitterbot est-il gratuit ?",
            "a": "Le code est sous licence MIT et gratuit. Les fournisseurs de modèles cloud facturent à part ; le portefeuille, la place de marché et les paiements sont facultatifs."
          },
          {
            "q": "Quelles applis de chat sont prises en charge ?",
            "a": "La documentation cite WhatsApp, Telegram, Discord, Slack, Signal, l’e-mail, Twitch, X et une interface WebChat intégrée."
          },
          {
            "q": "Fonctionne-t-il sous Windows ?",
            "a": "Via WSL2 ou Docker Desktop. La page des limitations indique que Windows natif n’est pas un hôte de passerelle pris en charge et que le shell de bureau natif est expérimental."
          },
          {
            "q": "Prend-il en charge MCP ?",
            "a": "Oui. La documentation décrit la connexion de serveurs MCP, les modifications attendant votre accord dans une file de revue."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Bitterbot convient aux personnes à l’aise avec le terminal qui veulent un agent personnel auto-hébergé avec mémoire à long terme, skills appris, canaux d’applis de chat et une voie vers les modèles locaux avec Ollama ou vLLM.",
          "Les réserves : selon la page de limitations du projet lui-même, les binaires ne sont pas signés par le système d’exploitation et Windows exige WSL2 ; les fonctions P2P et de rapports d’usage demandent une décision consciente à la configuration ; les versions arrivent tous les quelques jours, les détails peuvent donc changer ; la politique de confidentialité ne mentionne ni adresse ni pays ; et PromptQuorum ne l’a pas testé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — fonctions, options d’installation et modèles.",
          "[Page des connexions réseau](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — chaque connexion sortante par défaut.",
          "[Page des limitations](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — limites d’installation, de plateforme et de signature.",
          "[Politique de confidentialité](https://about.bitterbot.ai/legal?tab=privacy) — politique du site sur les données locales et le P2P.",
          "[Versions](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — version 1.19.0 et fichiers d’installation."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de QwenPaw](/fr/power-local-llm/qwenpaw-review) — un assistant personnel avec runtime local intégré.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un runtime que Bitterbot peut utiliser pour les modèles locaux.",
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
    "heroImage": "/images/bitterbot-review-hero-ja.webp",
    "title": "Bitterbotレビュー：永続メモリを持つ個人用AIエージェント",
    "seoTitle": "Bitterbotレビュー：メモリ付きのローカルAIエージェント",
    "intro": "Bitterbotは、自分のPCやサーバーで動かすオープンソースの個人用AIエージェントです。会話をまたいで記憶を保ち、ブラウザ、コードツール、TelegramやWhatsAppなどのチャットアプリを通じて作業し、OllamaやvLLMでモデルをローカル実行することもできます。このレビューでは、導入方法、モデルの調達先、ネットワーク接続、代替候補を整理します。",
    "metaDescription": "BitterbotはMITライセンスの個人用AIエージェント。永続メモリとチャット連携を備え、ワンコマンド導入、Docker、Ollama、vLLM、任意のP2Pに対応します。",
    "twitterDescription": "Bitterbotレビュー：永続メモリを持ち、OllamaやvLLMも使えるセルフホスト型の個人用AIエージェント。ネットワーク接続はドキュメントで確認、実機テストなし。",
    "audience": "ターミナル操作に慣れていて、長期記憶、チャットアプリ連携、モデルのローカル実行を備えたセルフホスト型の個人用エージェントを求める人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bitterbot review",
    "targetKeywords": [
      "bitterbot レビュー",
      "bitterbot aiエージェント",
      "bitterbot desktop",
      "セルフホスト 個人用 aiエージェント メモリ",
      "bitterbot ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BitterbotはMITライセンスの個人用AIエージェントで、自分のPCやサーバーで動き、クラウドのプロバイダーに加えて、OllamaやvLLM経由のローカルモデルも使えます。** ソフトウェアは無料で、クラウドのモデルプロバイダーの料金は別にかかります。このレビューはリポジトリ、ドキュメント、リリースファイルに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Bitterbotはローカルモデルを動かせますか？",
        "answer": "はい。READMEには、OllamaまたはvLLMで完全にローカルのモデルを動かせると書かれており、ドキュメントにはそれぞれのセットアップページがあります。セットアップではAnthropic、OpenAI、Google、OpenRouterなどのクラウドプロバイダーも選べます。PromptQuorumではローカル構成を試していません。",
        "bullets": [
          "無料のMITソフトウェア。macOSとLinuxはワンライナーのスクリプト、WindowsはWSL2、またはDockerで導入。",
          "永続メモリ、ブラウザ、コードツール、定期ジョブ、WhatsApp・Telegram・Slack・Discordなどのチャット連携。",
          "P2Pネットワーク、スキルマーケットプレイス、ウォレット機能は任意。ドキュメントは既定の外向き接続をすべてオフスイッチ付きで一覧化。"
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
        "label": "Bitterbotの入手",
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
            "text": "Bitterbotは、メモリを自分のディスクに保持し、Web画面とチャットアプリで使えるオープンソースの個人用AIエージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "インストールスクリプトかDockerを実行してセットアップウィザードを終え、モデル（クラウド、またはOllamaやvLLMでローカル）を選べば、ブラウザやチャットアプリからエージェントと話せます。"
          }
        ],
        "items": [
          "導入方法：macOS（Apple siliconとIntel）とLinux（x64とarm64）向けのワンライナースクリプト、Windowsでは WSL2 内にインストールするPowerShellスクリプト、npm、Docker Compose。",
          "モデルの調達先：READMEによると、セットアップではAnthropic、OpenAI、Google Gemini、OpenRouter、そのほかBedrockやTogetherなど。OllamaまたはvLLMならローカルモデル。",
          "機能：会話の合間に整理されるメモリ（「Dream Engine」）、昇格前にテストされる学習済みスキル、ブラウザ、コードツール、定期ジョブ、MCPコネクター。",
          "ネットワーク：ドキュメントは既定の外向き接続をすべて挙げており、6時間ごとの更新確認や、P2Pメッシュに参加した場合のスキル告知と匿名の利用量集計が含まれます。それぞれにオフスイッチがあります。",
          "バージョン1.19.0は2026年12月23日に公開され、最後のコード変更も同じ日です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bitterbotの入手方法",
        "content": [
          "**macOSとLinuxではGitHubリリースページのワンライナーのインストールスクリプトを実行するか、各リリースに添付されたDocker Composeファイルでサーバーにホストします。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[GitHubリリース](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのBitterbot](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Bitterbotドキュメント](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        "note": "リリースには、macOS（Apple siliconとIntel）とLinux（x64とarm64）向けの署名付きtarball、`install.sh`、`install.ps1`、`docker-compose.yml`が含まれます。WindowsはWSL2経由のみの対応で、READMEはネイティブのデスクトップシェルを実験的としています。制限事項のページによると、バイナリはAppleのノータライズもAuthenticode署名もされておらず、整合性はminisign、SHA-256、GitHubの証明に依拠します。固定のハードウェア最小要件は示されておらず、モデルの重みやブラウザ自動化には追加ダウンロードが必要になることがあります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Bitterbot"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Bitterbot": "1.19.0"
          },
          {
            "項目": "最終更新",
            "Bitterbot": "2026年12月23日"
          },
          {
            "項目": "ライセンス",
            "Bitterbot": "MIT"
          },
          {
            "項目": "対応環境",
            "Bitterbot": "macOS、Linux、Windows（WSL2）、Docker"
          },
          {
            "項目": "ローカルモデル",
            "Bitterbot": "Ollama・vLLM（ローカル）またはクラウドプロバイダー"
          },
          {
            "項目": "料金",
            "Bitterbot": "無料"
          },
          {
            "項目": "運営会社",
            "Bitterbot": "Bitterbot AI（住所・国は確認できず）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Bitterbotができること",
        "content": [
          "**Bitterbotは、自分のPC上でゲートウェイを動かし、そこからブラウザ画面、チャットアプリ連携、定期ジョブを提供する個人用AIエージェントです。** READMEによると、メモリ、アイデンティティ、スキルはディスク上のファイルとSQLiteに置かれ、「Dream Engine」が会話の合間にメモリを整理します。",
          "READMEには、生成したスキルを保留したタスクでテストし、悪化すればロールバックする仕組みや、他の人とそのエージェントと空間を共有する任意の「Circles」も書かれています。チャット連携にはWhatsApp、Telegram、Discord、Slack、Signal、メールがあります。実験的なウォレット、スキルマーケットプレイス、A2A機能は任意で、READMEはマーケットプレイスが初期段階であり、決済機能は第三者の監査を受けていないと述べています。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "モデルとローカル設定",
        "content": [
          "**インストールスクリプトを実行し、モデルキーを尋ねるセットアップウィザードを終えたら、http://127.0.0.1:19001 でControl UIを開きます。ローカルモデルはドキュメントのプロバイダーページに従ってOllamaまたはvLLMを設定します。**"
        ],
        "columns": [
          "モデルの調達先",
          "資料の記載"
        ],
        "rows": [
          {
            "モデルの調達先": "Ollama（ローカル）",
            "資料の記載": "ストリーミングとツール呼び出しに対応するネイティブAPI。`OLLAMA_API_KEY`に任意の値を設定してオプトインするとモデルを検出"
          },
          {
            "モデルの調達先": "vLLM（ローカル）",
            "資料の記載": "http://127.0.0.1:8000/v1 などのOpenAI互換エンドポイント。`VLLM_API_KEY`でオプトイン"
          },
          {
            "モデルの調達先": "クラウドプロバイダー",
            "資料の記載": "セットアップではAnthropic、OpenAI、Google Gemini、OpenRouter。後からBedrock、Together、Veniceなど"
          },
          {
            "モデルの調達先": "ローカル埋め込み",
            "資料の記載": "リモートの埋め込みキーがない場合、メモリ検索は約330 MBを一度ダウンロードして同梱のローカルモデルを使用。インストーラー版ではCPUで実行"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ドキュメントによると、Bitterbotはメモリ、アイデンティティ、スキルをディスク上のファイルに保持し、既定の外向き接続はすべてオフスイッチ付きで一覧化されています。ドキュメントは「テレメトリなし」とは主張しないとも述べています。** PromptQuorumは通信を検査していません。"
        ],
        "items": [
          "READMEによると、クラウドのモデルプロバイダーには送信したプロンプトと呼び出したメモリが渡ります。ローカル推論ならモデル処理は自分のPC上にとどまりますが、ブラウザ操作、接続したサービス、有効にしたネットワーク機能は外向きの通信を行うことがあります。",
          "ネットワークのページには、ゲートウェイ起動時と6時間ごとの更新確認、OpenRouterからのモデル価格の取得、P2Pメッシュのブートストラップなどが載っています。セットアップの同意を断るとLocal-onlyプリセットが適用され、メッシュ、更新確認、モデル検出、circlesのメールボックス、価格更新がオフになると書かれています。",
          "ドキュメントによると、P2Pメッシュに参加すると、スキルの告知、評価スコア、census ping、エージェントの最上位の好奇心の問いのテキスト（統合サイクルごとに最大1回）、経験スコアが共有されます。利用量レポートのページには、モデルごとの匿名のトークン数が加わり、既定でオンですがオフにできると書かれています。",
          "ウェブサイトのプライバシーポリシーは、会話、記憶、データはローカルで処理・保存され、P2Pへの参加で共有されるのはネットワーク運用に必要な情報のみで、私的な会話や個人ファイルは含まれないと述べています。住所や準拠法の記載はありません。",
          "READMEは、決済機能が第三者の監査を受けていないと述べ、制限事項のページは、リリースのバイナリはOSの署名がないと述べています。PromptQuorumはドキュメントを読みましたが、Bitterbotは実行していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Bitterbotと代替候補",
        "content": [
          "こちらもセルフホストできる個人用エージェントやエージェント向けメモリツールです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Bitterbot",
            "向いている場合": "長期記憶、学習スキル、チャット連携を備えたセルフホスト型エージェントがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "向いている場合": "内蔵のローカルランタイムとデスクトップアプリを持つ個人アシスタントがほしい",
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
            "ツール": "[Letta](/ja/power-local-llm/letta-review)",
            "向いている場合": "長期記憶を持つエージェント向けフレームワークがほしい",
            "料金": "無料プランあり"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Bitterbotは無料ですか？",
            "a": "コードはMITライセンスで無料です。クラウドのモデルプロバイダーの料金は別で、ウォレット、マーケットプレイス、決済機能は任意です。"
          },
          {
            "q": "どのチャットアプリに対応していますか？",
            "a": "ドキュメントにはWhatsApp、Telegram、Discord、Slack、Signal、メール、Twitch、X、内蔵のWebChat画面が挙がっています。LINEについては記載がありません。"
          },
          {
            "q": "Windowsで動きますか？",
            "a": "WSL2かDocker Desktop経由で動きます。制限事項のページは、ネイティブWindowsはサポート対象のゲートウェイホストではなく、ネイティブのデスクトップシェルは実験的だと述べています。"
          },
          {
            "q": "MCPに対応していますか？",
            "a": "はい。ドキュメントにはMCPサーバーの接続方法があり、変更はレビューキューで承認を待つとされています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Bitterbotは、ターミナルに慣れていて、長期記憶、学習スキル、チャットアプリ連携、OllamaやvLLMによるローカルモデルの経路を備えたセルフホスト型の個人用エージェントを求める人に向きます。",
          "留意点：プロジェクト自身の制限事項のページによるとバイナリにはOSの署名がなく、WindowsにはWSL2が必要です。P2Pと利用量レポートの機能はセットアップ時に意識して選ぶ必要があります。リリースは数日おきで、詳細が変わる可能性があります。プライバシーポリシーには住所も国も書かれておらず、PromptQuorumでは実機テストをしていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — 機能、導入方法、モデル。",
          "[ネットワーク接続のページ](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — 既定の外向き接続すべて。",
          "[制限事項のページ](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — 導入、プラットフォーム、署名の制限。",
          "[プライバシーポリシー](https://about.bitterbot.ai/legal?tab=privacy) — ローカルデータとP2Pに関するサイトの方針。",
          "[リリース](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — バージョン1.19.0とインストールファイル。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[QwenPawレビュー](/ja/power-local-llm/qwenpaw-review) — 内蔵のローカルランタイムを持つ個人アシスタント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Bitterbotがローカルモデルに使えるランタイム。",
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
    "heroImage": "/images/bitterbot-review-hero-zh.webp",
    "title": "Bitterbot 评测：带持久记忆的个人 AI 智能体",
    "seoTitle": "Bitterbot 评测：带记忆的本地优先 AI 智能体",
    "intro": "Bitterbot 是一款开源的个人 AI 智能体，运行在你自己的电脑或服务器上。它能跨对话保留记忆，通过浏览器、代码工具以及 Telegram、WhatsApp 等聊天应用工作，并可通过 Ollama 或 vLLM 在本地运行模型。本评测涵盖安装方式、模型来源、网络连接和替代方案。",
    "metaDescription": "Bitterbot 是 MIT 许可证的个人 AI 智能体，带持久记忆和聊天渠道。支持一行命令安装、Docker、Ollama 与 vLLM 本地模型，P2P 为可选。",
    "twitterDescription": "Bitterbot 评测：带持久记忆、可使用 Ollama 或 vLLM 的自托管个人 AI 智能体。网络连接依据文档核实，未做实机测试。",
    "audience": "习惯使用终端、希望拥有带长期记忆、聊天应用渠道并可在本地运行模型的自托管个人智能体的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bitterbot review",
    "targetKeywords": [
      "bitterbot 评测",
      "bitterbot ai 智能体",
      "bitterbot desktop",
      "自托管个人 ai 智能体 记忆",
      "bitterbot ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bitterbot 是采用 MIT 许可证的个人 AI 智能体，运行在你自己的电脑或服务器上，既可使用云端提供商，也可通过 Ollama 或 vLLM 使用本地模型。** 软件本身免费，云端模型提供商另行计费。本评测基于代码仓库、文档和发布文件，没有做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Bitterbot 能运行本地模型吗？",
        "answer": "可以。README 说明可通过 Ollama 或 vLLM 运行完全本地的模型，文档中各有一页设置说明。设置过程中还提供 Anthropic、OpenAI、Google、OpenRouter 等云端提供商。PromptQuorum 没有测试本地配置。",
        "bullets": [
          "免费的 MIT 软件：macOS 和 Linux 用一行脚本安装，Windows 通过 WSL2，或使用 Docker。",
          "持久记忆、浏览器、代码工具、定时任务，以及 WhatsApp、Telegram、Slack、Discord 等聊天渠道。",
          "P2P 网络、技能市场和钱包功能均为可选；文档列出每一个默认的对外连接及其关闭开关。"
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
        "label": "获取 Bitterbot",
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
            "text": "Bitterbot 是一款开源的个人 AI 智能体，把记忆保存在你自己的磁盘上，通过网页界面和聊天应用使用。"
          },
          {
            "type": "plain-terms",
            "text": "运行安装脚本或 Docker，完成设置向导，选择模型（云端，或通过 Ollama、vLLM 使用本地模型），然后在浏览器或聊天应用中与智能体对话。"
          }
        ],
        "items": [
          "安装方式：面向 macOS（Apple 芯片和 Intel）和 Linux（x64 与 arm64）的一行脚本，在 Windows 上于 WSL2 内安装的 PowerShell 脚本，以及 npm 和 Docker Compose。",
          "模型来源：据 README，设置时提供 Anthropic、OpenAI、Google Gemini 和 OpenRouter，另有 Bedrock、Together 等；也可通过 Ollama 或 vLLM 使用本地模型。",
          "功能：在对话之间整合的记忆（“Dream Engine”）、晋升前先经过测试的学习技能、浏览器、代码工具、定时任务和 MCP 连接器。",
          "网络：文档列出每个默认的对外连接，包括每六小时一次的更新检查；若加入 P2P 网络，还有技能公告和匿名用量汇总；每一项都有关闭开关。",
          "1.19.0 版本发布于 2026 年 12 月 23 日，与最近一次代码变更是同一天。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Bitterbot",
        "content": [
          "**在 macOS 或 Linux 上运行 GitHub 发布页提供的一行安装脚本，或用每个版本附带的 Docker Compose 文件部署到服务器。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            "项目": "下载页",
            "链接": "[GitHub 发布页](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Bitterbot](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            "项目": "文档",
            "链接": "[Bitterbot 文档](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        "note": "发布文件包括面向 macOS（Apple 芯片和 Intel）与 Linux（x64 和 arm64）的签名 tarball、`install.sh`、`install.ps1` 和 `docker-compose.yml`。Windows 仅通过 WSL2 支持，README 称原生桌面外壳仍属实验性。限制说明页称这些二进制文件未经 Apple 公证，也没有 Authenticode 签名，完整性依靠 minisign、SHA-256 和 GitHub 构建证明。没有给出固定的硬件最低要求；模型权重和浏览器自动化可能需要额外下载。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Bitterbot"
        ],
        "rows": [
          {
            "项目": "版本",
            "Bitterbot": "1.19.0"
          },
          {
            "项目": "最后更新",
            "Bitterbot": "2026年12月23日"
          },
          {
            "项目": "许可证",
            "Bitterbot": "MIT"
          },
          {
            "项目": "平台",
            "Bitterbot": "macOS、Linux、Windows（WSL2）；Docker"
          },
          {
            "项目": "本地模型",
            "Bitterbot": "Ollama、vLLM（本地）或云端提供商"
          },
          {
            "项目": "价格",
            "Bitterbot": "免费"
          },
          {
            "项目": "公司",
            "Bitterbot": "Bitterbot AI（未找到地址或国家）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Bitterbot 能做什么",
        "content": [
          "**Bitterbot 是一款个人 AI 智能体，在你的电脑上运行一个网关，并由它提供浏览器界面、聊天应用渠道和定时任务。** 据 README，记忆、身份和技能以文件和 SQLite 形式保存在你的磁盘上，“Dream Engine”会在对话之间整合记忆。",
          "README 还介绍了：生成的技能会用保留的任务测试，变差则回滚；以及可选的“Circles”，用于与其他人及其智能体共享空间。聊天渠道包括 WhatsApp、Telegram、Discord、Slack、Signal 和电子邮件。实验性的钱包、技能市场和 A2A 功能均为可选，README 称市场尚处早期，支付功能没有经过第三方审计。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "模型与本地设置",
        "content": [
          "**运行安装脚本，完成会询问模型密钥的设置向导，然后在 http://127.0.0.1:19001 打开 Control UI；要用本地模型，请按文档中的提供商页面设置 Ollama 或 vLLM。**"
        ],
        "columns": [
          "模型来源",
          "资料中的说明"
        ],
        "rows": [
          {
            "模型来源": "Ollama（本地）",
            "资料中的说明": "原生 API，支持流式输出和工具调用；为 `OLLAMA_API_KEY` 设置任意值即可启用模型发现"
          },
          {
            "模型来源": "vLLM（本地）",
            "资料中的说明": "兼容 OpenAI 的端点，例如 http://127.0.0.1:8000/v1；通过 `VLLM_API_KEY` 启用"
          },
          {
            "模型来源": "云端提供商",
            "资料中的说明": "设置时提供 Anthropic、OpenAI、Google Gemini 和 OpenRouter；之后可加 Bedrock、Together、Venice 等"
          },
          {
            "模型来源": "本地嵌入",
            "资料中的说明": "没有远程嵌入密钥时，记忆检索使用内置本地模型，需一次性下载约 330 MB；安装包版本在 CPU 上运行"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据其文档，Bitterbot 把记忆、身份和技能保存在你磁盘上的文件中，每个默认的对外连接都列出了关闭开关；文档还说明它并不宣称“没有遥测”。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "README 称，云端模型提供商会收到发给它们的提示词和调取的记忆；本地推理让模型处理留在你的电脑上；而浏览器活动、已连接的服务和启用的网络功能仍可能发起对外请求。",
          "网络页面列出的连接包括：网关启动时及每六小时一次的更新检查、来自 OpenRouter 的实时模型价格，以及 P2P 网络引导。页面称，在设置中拒绝同意会套用 Local-only 预设，关闭 P2P 网络、更新检查、模型发现、circles 邮箱和价格刷新。",
          "据文档，加入 P2P 网络会共享技能公告、信誉评分、普查 ping、智能体最主要的好奇问题文本（每个整合周期最多一次）以及经验评分。用量报告页面另有按模型统计的匿名 token 数，页面称默认开启，可以关闭。",
          "官网的隐私政策称，对话、记忆和数据在本地处理和存储，参与 P2P 只共享网络运行所需的信息，绝不包含私人对话或个人文件。政策没有给出地址或适用法律。",
          "README 称支付功能没有经过第三方审计，限制说明页称发布版二进制文件没有操作系统签名。PromptQuorum 读过文档，但没有运行 Bitterbot。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Bitterbot 与同类工具",
        "content": [
          "这些同样是可自托管的个人智能体和智能体记忆工具。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Bitterbot",
            "适合场景": "想要带长期记忆、学习技能和聊天渠道的自托管智能体",
            "价格": "免费"
          },
          {
            "工具": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "适合场景": "想要带内置本地运行时和桌面应用的个人助手",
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
            "工具": "[Letta](/zh/power-local-llm/letta-review)",
            "适合场景": "想要面向长期记忆智能体的框架",
            "价格": "有免费档"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Bitterbot 免费吗？",
            "a": "代码采用 MIT 许可证，免费。云端模型提供商另行计费；钱包、市场和支付功能均为可选。"
          },
          {
            "q": "支持哪些聊天应用？",
            "a": "文档列出 WhatsApp、Telegram、Discord、Slack、Signal、电子邮件、Twitch、X，以及内置的 WebChat 界面。"
          },
          {
            "q": "能在 Windows 上运行吗？",
            "a": "可通过 WSL2 或 Docker Desktop。限制说明页称原生 Windows 不是受支持的网关主机，原生桌面外壳仍属实验性。"
          },
          {
            "q": "支持 MCP 吗？",
            "a": "支持。文档介绍了如何连接 MCP 服务器，会产生变更的操作需在审核队列中等待你批准。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Bitterbot 适合习惯使用终端、想要自托管个人智能体的用户：它有长期记忆、学习技能、聊天应用渠道，并可通过 Ollama 或 vLLM 使用本地模型。",
          "需要留意：据项目自己的限制说明页，二进制文件没有操作系统签名，Windows 需要 WSL2；P2P 和用量报告功能需要在设置时做出明确选择；版本每隔几天发布一次，细节可能变化；隐私政策没有给出地址或国家；PromptQuorum 也没有做实机测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — 功能、安装方式和模型。",
          "[网络连接页面](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — 每个默认的对外连接。",
          "[限制说明页](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — 安装、平台和签名方面的限制。",
          "[隐私政策](https://about.bitterbot.ai/legal?tab=privacy) — 官网关于本地数据和 P2P 的政策。",
          "[发布页](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — 1.19.0 版本和安装文件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[QwenPaw 评测](/zh/power-local-llm/qwenpaw-review) — 带内置本地运行时的个人助手。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Bitterbot 可用于本地模型的运行时。",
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
    "heroImage": "/images/bitterbot-review-hero-pt.webp",
    "title": "Bitterbot: análise do agente de IA pessoal com memória persistente",
    "seoTitle": "Bitterbot: análise do agente de IA local com memória",
    "intro": "O Bitterbot é um agente de IA pessoal de código aberto que roda no seu próprio computador ou servidor. Ele mantém memória entre conversas, trabalha por meio de navegador, ferramentas de código e apps de chat como Telegram e WhatsApp, e pode executar modelos localmente com Ollama ou vLLM. Esta análise cobre instalação, origem dos modelos, conexões de rede e alternativas.",
    "metaDescription": "O Bitterbot é um agente de IA pessoal com licença MIT, memória persistente e canais de chat. Instalação em um comando, Docker, Ollama, vLLM e P2P opcional.",
    "twitterDescription": "Análise do Bitterbot: um agente de IA pessoal autohospedado com memória persistente que pode usar Ollama ou vLLM. Conexões conferidas na documentação, sem teste prático.",
    "audience": "Pessoas à vontade com o terminal que querem um agente pessoal autohospedado com memória de longo prazo, canais de apps de chat e a opção de executar modelos localmente.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bitterbot review",
    "targetKeywords": [
      "análise bitterbot",
      "bitterbot agente ia",
      "bitterbot desktop",
      "agente ia pessoal autohospedado com memória",
      "bitterbot ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Bitterbot é um agente de IA pessoal com licença MIT que roda no seu próprio computador ou servidor e pode usar modelos locais com Ollama ou vLLM, além de provedores na nuvem.** O software é gratuito; os provedores de modelos na nuvem cobram à parte. Esta análise se baseia no repositório, na documentação e nos arquivos de versão, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Bitterbot consegue executar modelos locais?",
        "answer": "Sim. O README diz que é possível executar modelos totalmente locais com Ollama ou vLLM, e a documentação tem uma página de configuração para cada um. Durante a configuração são oferecidos provedores na nuvem como Anthropic, OpenAI, Google e OpenRouter. O PromptQuorum não testou a configuração local.",
        "bullets": [
          "Software MIT gratuito, instalado com um script de uma linha no macOS e no Linux, com WSL2 no Windows ou com Docker.",
          "Memória persistente, navegador, ferramentas de código, tarefas agendadas e canais de chat como WhatsApp, Telegram, Slack e Discord.",
          "Rede P2P, marketplace de skills e recursos de carteira são opcionais; a documentação lista cada conexão de saída padrão com seu interruptor."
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
        "label": "Obter o Bitterbot",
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
            "text": "O Bitterbot é um agente de IA pessoal de código aberto que guarda a memória no seu próprio disco e funciona por uma interface web e apps de chat."
          },
          {
            "type": "plain-terms",
            "text": "Você executa o script de instalação ou o Docker, conclui o assistente de configuração, escolhe um modelo (na nuvem, ou local com Ollama ou vLLM) e conversa com o agente no navegador ou em um app de chat."
          }
        ],
        "items": [
          "Opções de instalação: um script de uma linha para macOS (Apple silicon e Intel) e Linux (x64 e arm64), um script PowerShell que instala dentro do WSL2 no Windows, npm e Docker Compose.",
          "Origem dos modelos: segundo o README, Anthropic, OpenAI, Google Gemini e OpenRouter na configuração, além de Bedrock, Together e outros, ou modelos locais com Ollama ou vLLM.",
          "Recursos: memória consolidada entre as conversas (o «Dream Engine»), skills aprendidas que são testadas antes de serem promovidas, navegador, ferramentas de código, tarefas agendadas e conectores MCP.",
          "Rede: a documentação lista cada conexão de saída padrão, incluindo uma verificação de atualizações a cada seis horas e, se você entrar na malha P2P, anúncios de skills e totais de uso anônimos; cada uma tem seu interruptor.",
          "A versão 1.19.0 foi lançada em 23 de dezembro de 2026, no mesmo dia da última alteração de código."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Bitterbot",
        "content": [
          "**Execute o script de instalação de uma linha da página de versões do GitHub no macOS ou no Linux, ou inicie o arquivo Docker Compose anexado a cada versão para hospedá-lo em um servidor.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            "Item": "Página de download",
            "Link": "[Versões no GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Bitterbot no GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do Bitterbot](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        "note": "Os arquivos da versão são tarballs assinados para macOS (Apple silicon e Intel) e Linux (x64 e arm64), `install.sh`, `install.ps1` e um `docker-compose.yml`. O Windows só é suportado via WSL2, e o README chama de experimental o shell de desktop nativo. A página de limitações diz que os binários não são notarizados pela Apple nem assinados com Authenticode e que a integridade se apoia em minisign, SHA-256 e atestações do GitHub. Não há mínimo fixo de hardware; pesos de modelos e automação do navegador podem exigir downloads extras."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Bitterbot"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Bitterbot": "1.19.0"
          },
          {
            "Atributo": "Última atualização",
            "Bitterbot": "23 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Bitterbot": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Bitterbot": "macOS, Linux, Windows (WSL2); Docker"
          },
          {
            "Atributo": "Modelos locais",
            "Bitterbot": "Ollama, vLLM (local) ou provedores na nuvem"
          },
          {
            "Atributo": "Preço",
            "Bitterbot": "Grátis"
          },
          {
            "Atributo": "Empresa",
            "Bitterbot": "Bitterbot AI (nenhum endereço ou país encontrado)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Bitterbot faz",
        "content": [
          "**O Bitterbot é um agente de IA pessoal que executa um gateway no seu computador e serve a partir dele uma interface de navegador, canais de apps de chat e tarefas agendadas.** Segundo o README, memória, identidade e skills ficam em arquivos e SQLite no seu disco, e um «Dream Engine» consolida a memória entre as conversas.",
          "O README também descreve skills que são geradas, testadas em tarefas reservadas e revertidas se piorarem, além de «Circles» opcionais para compartilhar um espaço com outras pessoas e seus agentes. Os canais de chat incluem WhatsApp, Telegram, Discord, Slack, Signal e e-mail. Uma carteira experimental, um marketplace de skills e recursos A2A são opcionais, e o README diz que o marketplace é incipiente e que a funcionalidade de pagamentos não passou por auditoria de terceiros."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos e configuração local",
        "content": [
          "**Execute o script de instalação, conclua o assistente de configuração, que pede uma chave de modelo, e abra a Control UI em http://127.0.0.1:19001; para modelos locais, configure Ollama ou vLLM conforme as páginas de provedores da documentação.**"
        ],
        "columns": [
          "Fonte de modelos",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Fonte de modelos": "Ollama (local)",
            "O que as fontes dizem": "API nativa com streaming e chamadas de ferramentas; ative com um valor em `OLLAMA_API_KEY` (qualquer valor serve) para descobrir modelos"
          },
          {
            "Fonte de modelos": "vLLM (local)",
            "O que as fontes dizem": "Endpoint compatível com OpenAI como http://127.0.0.1:8000/v1; ative com `VLLM_API_KEY`"
          },
          {
            "Fonte de modelos": "Provedores na nuvem",
            "O que as fontes dizem": "Anthropic, OpenAI, Google Gemini e OpenRouter na configuração; Bedrock, Together, Venice e outros depois"
          },
          {
            "Fonte de modelos": "Embeddings locais",
            "O que as fontes dizem": "Sem chave de embeddings remota, a busca na memória usa um modelo local incluído após um download único de cerca de 330 MB; as instalações por instalador o executam na CPU"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a documentação, o Bitterbot mantém memória, identidade e skills em arquivos no seu disco, e cada conexão de saída padrão é listada com seu interruptor; a documentação também diz que não afirma «sem telemetria».** O PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "O README diz que os provedores de modelos na nuvem recebem os prompts e as lembranças recuperadas enviados a eles, que a inferência local mantém o processamento do modelo no seu computador e que a atividade do navegador, os serviços conectados e os recursos de rede ativados ainda podem fazer requisições de saída.",
          "A página de rede lista conexões como uma verificação de atualizações na inicialização do gateway e a cada seis horas, preços de modelos ao vivo do OpenRouter e o bootstrap da malha P2P. Ela diz que recusar o consentimento na configuração aplica uma predefinição Local-only que desativa a malha, a verificação de atualizações, a descoberta de modelos, a caixa de correio de circles e a atualização de preços.",
          "Entrar na malha P2P compartilha, segundo a documentação, anúncios de skills, pontuações de reputação, pings de censo, o texto da principal pergunta de curiosidade do agente no máximo uma vez por ciclo de consolidação e pontuações de experiência. A página de relatórios de uso acrescenta contagens anônimas de tokens por modelo, que segundo ela vêm ativadas por padrão e podem ser desativadas.",
          "A política de privacidade do site diz que conversas, memórias e dados são processados e armazenados localmente e que a participação no P2P compartilha apenas o necessário ao funcionamento da rede, nunca conversas privadas ou arquivos pessoais. Ela não informa endereço nem lei aplicável.",
          "O README diz que a funcionalidade de pagamentos não passou por auditoria de terceiros, e a página de limitações diz que os binários das versões não são assinados pelo sistema operacional. O PromptQuorum leu a documentação, mas não executou o Bitterbot."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Bitterbot e as alternativas",
        "content": [
          "Estes também são agentes pessoais autohospedados e ferramentas de memória para agentes."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Bitterbot",
            "Escolha se": "Você quer um agente autohospedado com memória de longo prazo, skills aprendidas e canais de chat",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            "Escolha se": "Você quer um assistente pessoal com runtime local integrado e app de desktop",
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
            "Ferramenta": "[Letta](/pt/power-local-llm/letta-review)",
            "Escolha se": "Você quer um framework para agentes com memória de longo prazo",
            "Preço": "Plano gratuito"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Bitterbot é gratuito?",
            "a": "O código tem licença MIT e é gratuito. Os provedores de modelos na nuvem cobram à parte; carteira, marketplace e pagamentos são opcionais."
          },
          {
            "q": "Quais apps de chat ele suporta?",
            "a": "A documentação lista WhatsApp, Telegram, Discord, Slack, Signal, e-mail, Twitch, X e uma interface WebChat integrada."
          },
          {
            "q": "Roda no Windows?",
            "a": "Via WSL2 ou Docker Desktop. A página de limitações diz que o Windows nativo não é um host de gateway suportado e que o shell de desktop nativo é experimental."
          },
          {
            "q": "Ele suporta MCP?",
            "a": "Sim. A documentação descreve como conectar servidores MCP, com as alterações aguardando sua aprovação em uma fila de revisão."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Bitterbot serve para pessoas à vontade com o terminal que querem um agente pessoal autohospedado com memória de longo prazo, skills aprendidas, canais de apps de chat e um caminho para modelos locais com Ollama ou vLLM.",
          "As ressalvas: segundo a própria página de limitações do projeto, os binários não são assinados pelo sistema operacional e o Windows precisa do WSL2; os recursos de P2P e de relatórios de uso exigem uma decisão consciente na configuração; as versões saem a cada poucos dias, então os detalhes podem mudar; a política de privacidade não informa endereço nem país; e o PromptQuorum não o testou."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — recursos, opções de instalação e modelos.",
          "[Página de conexões de rede](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — cada conexão de saída padrão.",
          "[Página de limitações](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — limites de instalação, plataforma e assinatura.",
          "[Política de privacidade](https://about.bitterbot.ai/legal?tab=privacy) — política do site sobre dados locais e P2P.",
          "[Versões](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — versão 1.19.0 e arquivos de instalação."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do QwenPaw](/pt/power-local-llm/qwenpaw-review) — um assistente pessoal com runtime local integrado.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime que o Bitterbot pode usar para modelos locais.",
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
    "heroImage": "/images/bitterbot-review-hero-ar.webp",
    "title": "مراجعة Bitterbot: وكيل ذكاء اصطناعي شخصي بذاكرة دائمة",
    "seoTitle": "مراجعة Bitterbot: وكيل ذكاء اصطناعي محلي بذاكرة دائمة",
    "intro": "Bitterbot وكيل ذكاء اصطناعي شخصي مفتوح المصدر يعمل على جهازك أو خادمك. يحتفظ بالذاكرة بين المحادثات، ويعمل عبر متصفح وأدوات برمجية وتطبيقات دردشة مثل Telegram وWhatsApp، ويمكنه تشغيل النماذج محلياً عبر Ollama أو vLLM. تغطي هذه المراجعة التثبيت ومصادر النماذج واتصالات الشبكة والبدائل.",
    "metaDescription": "Bitterbot وكيل ذكاء اصطناعي شخصي برخصة MIT مع ذاكرة دائمة وقنوات دردشة. تثبيت بأمر واحد وDocker ونماذج Ollama وvLLM محلياً وشبكة P2P اختيارية.",
    "twitterDescription": "مراجعة Bitterbot: وكيل ذكاء اصطناعي شخصي مستضاف ذاتياً بذاكرة دائمة ويمكنه استخدام Ollama أو vLLM. راجعنا الاتصالات من التوثيق دون اختبار عملي.",
    "audience": "من يرتاحون لاستخدام الطرفية ويريدون وكيلاً شخصياً مستضافاً ذاتياً بذاكرة طويلة المدى وقنوات تطبيقات دردشة وخيار تشغيل النماذج محلياً.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bitterbot review",
    "targetKeywords": [
      "مراجعة bitterbot",
      "bitterbot وكيل ذكاء اصطناعي",
      "bitterbot desktop",
      "وكيل ذكاء اصطناعي شخصي مستضاف ذاتياً بذاكرة",
      "bitterbot ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bitterbot وكيل ذكاء اصطناعي شخصي برخصة MIT يعمل على جهازك أو خادمك، ويمكنه استخدام نماذج محلية عبر Ollama أو vLLM إضافة إلى المزوّدين السحابيين.** البرنامج مجاني، ويحاسب مزوّدو النماذج السحابيون بشكل منفصل. تستند هذه المراجعة إلى المستودع والتوثيق وملفات الإصدار، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Bitterbot تشغيل نماذج محلية؟",
        "answer": "نعم. يذكر ملف README أنه يمكن تشغيل نماذج محلية بالكامل عبر Ollama أو vLLM، وللتوثيق صفحة إعداد لكل منهما. ويُعرض أثناء الإعداد مزوّدون سحابيون مثل Anthropic وOpenAI وGoogle وOpenRouter. لم يختبر PromptQuorum الإعداد المحلي.",
        "bullets": [
          "برنامج MIT مجاني يُثبَّت بسكربت من سطر واحد على macOS وLinux، أو عبر WSL2 على Windows، أو باستخدام Docker.",
          "ذاكرة دائمة ومتصفح وأدوات برمجية ومهام مجدولة وقنوات دردشة مثل WhatsApp وTelegram وSlack وDiscord.",
          "شبكة P2P وسوق للمهارات وميزات المحفظة كلها اختيارية؛ ويسرد التوثيق كل اتصال صادر افتراضي مع مفتاح إيقافه."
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
        "label": "الحصول على Bitterbot",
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
            "text": "Bitterbot وكيل ذكاء اصطناعي شخصي مفتوح المصدر يحفظ ذاكرته على قرصك ويعمل عبر واجهة ويب وتطبيقات دردشة."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل سكربت التثبيت أو Docker، وتُنهي معالج الإعداد، وتختار نموذجاً (سحابياً أو محلياً عبر Ollama أو vLLM)، ثم تتحدث إلى وكيلك في المتصفح أو في تطبيق دردشة."
          }
        ],
        "items": [
          "خيارات التثبيت: سكربت من سطر واحد لنظامي macOS (Apple silicon وIntel) وLinux (x64 وarm64)، وسكربت PowerShell يثبّت داخل WSL2 على Windows، وnpm وDocker Compose.",
          "مصادر النماذج: بحسب README تُعرض عند الإعداد Anthropic وOpenAI وGoogle Gemini وOpenRouter، إضافة إلى Bedrock وTogether وغيرها، أو نماذج محلية عبر Ollama أو vLLM.",
          "الميزات: ذاكرة تُدمج بين المحادثات («Dream Engine»)، ومهارات متعلَّمة تُختبر قبل ترقيتها، ومتصفح وأدوات برمجية ومهام مجدولة وموصلات MCP.",
          "الشبكة: يسرد التوثيق كل اتصال صادر افتراضي، ومنها فحص تحديثات كل ست ساعات، وإن انضممت إلى شبكة P2P فإعلانات المهارات وإجماليات استخدام مجهولة؛ ولكل منها مفتاح إيقاف.",
          "صدر الإصدار 1.19.0 في 23 ديسمبر 2026، وهو اليوم نفسه الذي جرى فيه آخر تغيير في الشيفرة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Bitterbot",
        "content": [
          "**شغّل سكربت التثبيت من سطر واحد المتاح في صفحة الإصدارات على GitHub في macOS أو Linux، أو شغّل ملف Docker Compose المرفق بكل إصدار لاستضافته على خادم.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            "البند": "صفحة التنزيل",
            "الرابط": "[إصدارات GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Bitterbot على GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[توثيق Bitterbot](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        "note": "ملفات الإصدار هي حزم tarball موقّعة لنظامي macOS (Apple silicon وIntel) وLinux (x64 وarm64)، إضافة إلى `install.sh` و`install.ps1` وملف `docker-compose.yml`. يُدعم Windows عبر WSL2 فقط، ويصف README غلاف سطح المكتب الأصلي بأنه تجريبي. وتذكر صفحة القيود أن الملفات التنفيذية غير موثّقة لدى Apple ولا موقّعة بـ Authenticode، وأن سلامتها تعتمد على minisign وSHA-256 وإثباتات GitHub. لا يُذكر حد أدنى ثابت للعتاد؛ وقد تحتاج أوزان النماذج وأتمتة المتصفح إلى تنزيلات إضافية."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Bitterbot"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Bitterbot": "1.19.0"
          },
          {
            "البند": "آخر تحديث",
            "Bitterbot": "23 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Bitterbot": "MIT"
          },
          {
            "البند": "المنصة",
            "Bitterbot": "macOS وLinux وWindows (WSL2)؛ Docker"
          },
          {
            "البند": "النماذج المحلية",
            "Bitterbot": "Ollama وvLLM (محلي) أو مزوّدون سحابيون"
          },
          {
            "البند": "السعر",
            "Bitterbot": "مجاني"
          },
          {
            "البند": "الشركة",
            "Bitterbot": "Bitterbot AI (لم يُعثر على عنوان أو دولة)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل Bitterbot",
        "content": [
          "**Bitterbot وكيل ذكاء اصطناعي شخصي يشغّل بوابة (gateway) على جهازك، ويقدّم منها واجهة متصفح وقنوات تطبيقات دردشة ومهاماً مجدولة.** بحسب README، تعيش الذاكرة والهوية والمهارات في ملفات وقاعدة SQLite على قرصك، ويدمج «Dream Engine» الذاكرة بين المحادثات.",
          "ويصف README أيضاً مهارات تُولَّد وتُختبر على مهام محجوزة وتُسترجع إن ساء أداؤها، و«Circles» اختيارية لمشاركة مساحة مع آخرين ووكلائهم. وتشمل قنوات الدردشة WhatsApp وTelegram وDiscord وSlack وSignal والبريد الإلكتروني. والمحفظة التجريبية وسوق المهارات وميزات A2A كلها اختيارية، ويقول README إن السوق في مرحلة مبكرة وإن وظيفة المدفوعات لم تخضع لتدقيق من طرف ثالث."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج والإعداد المحلي",
        "content": [
          "**شغّل سكربت التثبيت، وأكمل معالج الإعداد الذي يطلب مفتاح نموذج، وافتح Control UI على http://127.0.0.1:19001؛ وللنماذج المحلية أعدّ Ollama أو vLLM كما في صفحات المزوّدين في التوثيق.**"
        ],
        "columns": [
          "مصدر النموذج",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "مصدر النموذج": "Ollama (محلي)",
            "ما تقوله المصادر": "واجهة API أصلية تدعم البث واستدعاء الأدوات؛ يُفعَّل باختيار أي قيمة لـ `OLLAMA_API_KEY` لاكتشاف النماذج"
          },
          {
            "مصدر النموذج": "vLLM (محلي)",
            "ما تقوله المصادر": "نقطة وصول متوافقة مع OpenAI مثل http://127.0.0.1:8000/v1؛ تُفعَّل عبر `VLLM_API_KEY`"
          },
          {
            "مصدر النموذج": "المزوّدون السحابيون",
            "ما تقوله المصادر": "Anthropic وOpenAI وGoogle Gemini وOpenRouter عند الإعداد؛ ثم Bedrock وTogether وVenice وغيرها"
          },
          {
            "مصدر النموذج": "التضمين المحلي",
            "ما تقوله المصادر": "دون مفتاح تضمين بعيد يستخدم بحث الذاكرة نموذجاً محلياً مضمّناً بعد تنزيل واحد بحجم نحو 330 MB؛ وتشغّله نسخ المثبّت على المعالج المركزي"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب توثيقه، يحفظ Bitterbot الذاكرة والهوية والمهارات في ملفات على قرصك، ويُسرد كل اتصال صادر افتراضي مع مفتاح إيقافه؛ ويقول التوثيق أيضاً إنه لا يدّعي «غياب القياس عن بُعد».** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يقول README إن مزوّدي النماذج السحابيين يتلقون الأوامر والذكريات المسترجعة التي تُرسل إليهم، وإن الاستدلال المحلي يُبقي معالجة النموذج على جهازك، وإن نشاط المتصفح والخدمات المتصلة وميزات الشبكة المفعّلة قد تُجري مع ذلك طلبات صادرة.",
          "تسرد صفحة الشبكة اتصالات منها فحص التحديثات عند بدء البوابة وكل ست ساعات، وأسعار النماذج الحية من OpenRouter، وتمهيد شبكة P2P. وتقول إن رفض الموافقة عند الإعداد يطبّق إعداداً مسبقاً باسم Local-only يوقف الشبكة وفحص التحديثات واكتشاف النماذج وصندوق بريد circles وتحديث الأسعار.",
          "الانضمام إلى شبكة P2P يشارك، بحسب التوثيق، إعلانات المهارات ودرجات السمعة ونبضات الإحصاء ونص أهم سؤال فضول لدى الوكيل مرة واحدة على الأكثر في كل دورة دمج ودرجات الخبرة. وتضيف صفحة تقارير الاستخدام أعداد رموز (tokens) مجهولة لكل نموذج، وتقول إنها مفعّلة افتراضياً ويمكن إيقافها.",
          "تقول سياسة الخصوصية في الموقع إن المحادثات والذكريات والبيانات تُعالج وتُخزَّن محلياً، وإن المشاركة في P2P لا تشارك إلا ما يتطلبه تشغيل الشبكة، ولا تشمل أبداً المحادثات الخاصة أو الملفات الشخصية. ولا تذكر عنواناً ولا قانوناً واجب التطبيق.",
          "يقول README إن وظيفة المدفوعات لم تخضع لتدقيق من طرف ثالث، وتقول صفحة القيود إن الملفات التنفيذية للإصدارات غير موقّعة من نظام التشغيل. قرأ PromptQuorum التوثيق لكنه لم يشغّل Bitterbot."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Bitterbot مقارنة بالبدائل",
        "content": [
          "هذه أيضاً وكلاء شخصيون مستضافون ذاتياً وأدوات ذاكرة للوكلاء."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Bitterbot",
            "اخترها إذا": "تريد وكيلاً مستضافاً ذاتياً بذاكرة طويلة المدى ومهارات متعلَّمة وقنوات دردشة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "اخترها إذا": "تريد مساعداً شخصياً بمحرك محلي مدمج وتطبيق مكتبي",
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
            "الأداة": "[Letta](/ar/power-local-llm/letta-review)",
            "اخترها إذا": "تريد إطار عمل لوكلاء بذاكرة طويلة المدى",
            "السعر": "مستوى مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Bitterbot مجاني؟",
            "a": "الشيفرة برخصة MIT ومجانية. يحاسب مزوّدو النماذج السحابيون بشكل منفصل؛ والمحفظة والسوق والمدفوعات اختيارية."
          },
          {
            "q": "ما تطبيقات الدردشة المدعومة؟",
            "a": "يذكر التوثيق WhatsApp وTelegram وDiscord وSlack وSignal والبريد الإلكتروني وTwitch وX وواجهة WebChat مدمجة."
          },
          {
            "q": "هل يعمل على Windows؟",
            "a": "عبر WSL2 أو Docker Desktop. وتقول صفحة القيود إن Windows الأصلي ليس مضيفاً مدعوماً للبوابة، وإن غلاف سطح المكتب الأصلي تجريبي."
          },
          {
            "q": "هل يدعم MCP؟",
            "a": "نعم. يصف التوثيق ربط خوادم MCP، مع بقاء التغييرات في قائمة مراجعة بانتظار موافقتك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Bitterbot من يرتاحون لاستخدام الطرفية ويريدون وكيلاً شخصياً مستضافاً ذاتياً بذاكرة طويلة المدى ومهارات متعلَّمة وقنوات تطبيقات دردشة ومساراً إلى النماذج المحلية عبر Ollama أو vLLM.",
          "التحفظات: بحسب صفحة القيود الخاصة بالمشروع، الملفات التنفيذية غير موقّعة من نظام التشغيل ويحتاج Windows إلى WSL2؛ وميزتا P2P وتقارير الاستخدام تتطلبان قراراً واعياً عند الإعداد؛ وتصدر الإصدارات كل بضعة أيام فقد تتغير التفاصيل؛ ولا تذكر سياسة الخصوصية عنواناً أو دولة؛ ولم يختبره PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — الميزات وخيارات التثبيت والنماذج.",
          "[صفحة اتصالات الشبكة](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — كل اتصال صادر افتراضي.",
          "[صفحة القيود](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — قيود التثبيت والمنصة والتوقيع.",
          "[سياسة الخصوصية](https://about.bitterbot.ai/legal?tab=privacy) — سياسة الموقع بشأن البيانات المحلية وP2P.",
          "[الإصدارات](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — الإصدار 1.19.0 وملفات التثبيت."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة QwenPaw](/ar/power-local-llm/qwenpaw-review) — مساعد شخصي بمحرك محلي مدمج.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — محرك يستطيع Bitterbot استخدامه للنماذج المحلية.",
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
    "heroImage": "/images/bitterbot-review-hero-ko.webp",
    "title": "Bitterbot 리뷰: 영구 메모리를 갖춘 개인용 AI 에이전트",
    "seoTitle": "Bitterbot 리뷰: 메모리를 갖춘 로컬 AI 에이전트",
    "intro": "Bitterbot은 내 컴퓨터나 서버에서 실행하는 오픈소스 개인용 AI 에이전트입니다. 대화를 넘나들며 기억을 유지하고, 브라우저, 코드 도구, Telegram·WhatsApp 같은 채팅 앱으로 작업하며, Ollama나 vLLM으로 모델을 로컬에서 실행할 수도 있습니다. 이 리뷰는 설치 방법, 모델 출처, 네트워크 연결, 대안을 다룹니다.",
    "metaDescription": "Bitterbot은 MIT 라이선스의 개인용 AI 에이전트로, 영구 메모리와 채팅 채널을 갖췄습니다. 한 줄 설치, Docker, Ollama, vLLM, 선택형 P2P를 지원합니다.",
    "twitterDescription": "Bitterbot 리뷰: 영구 메모리를 갖추고 Ollama나 vLLM도 쓸 수 있는 자체 호스팅 개인용 AI 에이전트. 네트워크 연결은 문서로 확인했으며 직접 테스트는 하지 않았습니다.",
    "audience": "터미널이 익숙하고, 장기 기억, 채팅 앱 채널, 로컬 모델 실행 옵션을 갖춘 자체 호스팅 개인용 에이전트를 원하는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "bitterbot review",
    "targetKeywords": [
      "bitterbot 리뷰",
      "bitterbot ai 에이전트",
      "bitterbot desktop",
      "자체 호스팅 개인용 ai 에이전트 메모리",
      "bitterbot ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bitterbot은 MIT 라이선스의 개인용 AI 에이전트로, 내 컴퓨터나 서버에서 실행되며 클라우드 제공업체뿐 아니라 Ollama나 vLLM을 통한 로컬 모델도 쓸 수 있습니다.** 소프트웨어는 무료이며 클라우드 모델 제공업체 요금은 별도입니다. 이 리뷰는 저장소, 문서, 릴리스 파일을 바탕으로 했으며 직접 테스트는 하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Bitterbot은 로컬 모델을 실행할 수 있나요?",
        "answer": "네. README에는 Ollama나 vLLM으로 완전한 로컬 모델을 실행할 수 있다고 나와 있고, 문서에는 각각의 설정 페이지가 있습니다. 설정 과정에서는 Anthropic, OpenAI, Google, OpenRouter 같은 클라우드 제공업체도 선택할 수 있습니다. PromptQuorum은 로컬 구성을 테스트하지 않았습니다.",
        "bullets": [
          "무료 MIT 소프트웨어: macOS와 Linux는 한 줄 스크립트, Windows는 WSL2, 또는 Docker로 설치.",
          "영구 메모리, 브라우저, 코드 도구, 예약 작업, WhatsApp·Telegram·Slack·Discord 같은 채팅 채널.",
          "P2P 네트워크, 스킬 마켓플레이스, 지갑 기능은 선택 사항이며, 문서는 기본 외부 연결을 모두 끄는 스위치와 함께 나열합니다."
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
        "label": "Bitterbot 받기",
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
            "text": "Bitterbot은 메모리를 내 디스크에 보관하고 웹 화면과 채팅 앱으로 쓰는 오픈소스 개인용 AI 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "설치 스크립트나 Docker를 실행하고 설정 마법사를 마친 뒤 모델(클라우드, 또는 Ollama·vLLM 로컬)을 고르면, 브라우저나 채팅 앱에서 에이전트와 대화할 수 있습니다."
          }
        ],
        "items": [
          "설치 방법: macOS(Apple silicon과 Intel)와 Linux(x64와 arm64)용 한 줄 스크립트, Windows에서 WSL2 안에 설치하는 PowerShell 스크립트, npm, Docker Compose.",
          "모델 출처: README에 따르면 설정에서 Anthropic, OpenAI, Google Gemini, OpenRouter를 제공하고 Bedrock, Together 등도 쓸 수 있으며, Ollama나 vLLM으로 로컬 모델을 쓸 수 있습니다.",
          "기능: 대화 사이에 정리되는 메모리(\"Dream Engine\"), 승격 전에 테스트하는 학습된 스킬, 브라우저, 코드 도구, 예약 작업, MCP 커넥터.",
          "네트워크: 문서는 6시간마다의 업데이트 확인을 비롯한 기본 외부 연결을 모두 나열하며, P2P 메시에 참여하면 스킬 공지와 익명 사용량 합계도 포함됩니다. 각각 끄는 스위치가 있습니다.",
          "버전 1.19.0은 2026년 12월 23일에 릴리스되었고, 마지막 코드 변경도 같은 날입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bitterbot 받기",
        "content": [
          "**macOS나 Linux에서는 GitHub 릴리스 페이지의 한 줄 설치 스크립트를 실행하거나, 각 릴리스에 첨부된 Docker Compose 파일로 서버에 호스팅합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[GitHub 릴리스](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Bitterbot](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            "항목": "문서",
            "링크": "[Bitterbot 문서](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        "note": "릴리스 파일은 macOS(Apple silicon과 Intel), Linux(x64와 arm64)용 서명된 tarball, `install.sh`, `install.ps1`, `docker-compose.yml`입니다. Windows는 WSL2로만 지원되며, README는 네이티브 데스크톱 셸을 실험적이라고 설명합니다. 제한 사항 페이지에 따르면 바이너리는 Apple 공증도 Authenticode 서명도 되어 있지 않으며, 무결성은 minisign, SHA-256, GitHub 증명에 의존합니다. 고정된 하드웨어 최소 사양은 밝히지 않으며, 모델 가중치와 브라우저 자동화에는 추가 다운로드가 필요할 수 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Bitterbot"
        ],
        "rows": [
          {
            "항목": "버전",
            "Bitterbot": "1.19.0"
          },
          {
            "항목": "최근 업데이트",
            "Bitterbot": "2026년 12월 23일"
          },
          {
            "항목": "라이선스",
            "Bitterbot": "MIT"
          },
          {
            "항목": "플랫폼",
            "Bitterbot": "macOS, Linux, Windows(WSL2), Docker"
          },
          {
            "항목": "로컬 모델",
            "Bitterbot": "Ollama, vLLM(로컬) 또는 클라우드 제공업체"
          },
          {
            "항목": "가격",
            "Bitterbot": "무료"
          },
          {
            "항목": "회사",
            "Bitterbot": "Bitterbot AI(주소나 국가 확인 불가)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Bitterbot가 하는 일",
        "content": [
          "**Bitterbot은 내 컴퓨터에서 게이트웨이를 실행하고, 그곳에서 브라우저 화면, 채팅 앱 채널, 예약 작업을 제공하는 개인용 AI 에이전트입니다.** README에 따르면 메모리, 정체성, 스킬은 디스크의 파일과 SQLite에 저장되며, \"Dream Engine\"이 대화 사이에 메모리를 정리합니다.",
          "README는 생성된 스킬을 보류해 둔 작업으로 테스트하고 성능이 나빠지면 되돌리는 방식, 그리고 다른 사람과 그들의 에이전트와 공간을 공유하는 선택형 \"Circles\"도 설명합니다. 채팅 채널에는 WhatsApp, Telegram, Discord, Slack, Signal, 이메일이 있습니다. 실험적인 지갑, 스킬 마켓플레이스, A2A 기능은 선택 사항이며, README는 마켓플레이스가 초기 단계이고 결제 기능은 제3자 감사를 받지 않았다고 밝힙니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "모델과 로컬 설정",
        "content": [
          "**설치 스크립트를 실행하고 모델 키를 묻는 설정 마법사를 마친 뒤 http://127.0.0.1:19001 에서 Control UI를 엽니다. 로컬 모델은 문서의 제공업체 페이지에 따라 Ollama나 vLLM을 설정합니다.**"
        ],
        "columns": [
          "모델 출처",
          "자료의 설명"
        ],
        "rows": [
          {
            "모델 출처": "Ollama(로컬)",
            "자료의 설명": "스트리밍과 도구 호출을 지원하는 네이티브 API. `OLLAMA_API_KEY`에 임의의 값을 설정해 옵트인하면 모델을 검색"
          },
          {
            "모델 출처": "vLLM(로컬)",
            "자료의 설명": "http://127.0.0.1:8000/v1 같은 OpenAI 호환 엔드포인트. `VLLM_API_KEY`로 옵트인"
          },
          {
            "모델 출처": "클라우드 제공업체",
            "자료의 설명": "설정 시 Anthropic, OpenAI, Google Gemini, OpenRouter, 이후 Bedrock, Together, Venice 등"
          },
          {
            "모델 출처": "로컬 임베딩",
            "자료의 설명": "원격 임베딩 키가 없으면 메모리 검색은 약 330 MB를 한 번 내려받아 내장 로컬 모델을 사용하며, 설치 파일 빌드에서는 CPU로 실행"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**문서에 따르면 Bitterbot은 메모리, 정체성, 스킬을 디스크의 파일에 보관하고, 기본 외부 연결은 모두 끄는 스위치와 함께 나열되어 있습니다. 문서는 \"텔레메트리 없음\"을 주장하지 않는다고도 밝힙니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "README는 클라우드 모델 제공업체가 전송된 프롬프트와 불러온 기억을 받으며, 로컬 추론은 모델 처리를 내 컴퓨터에 두지만 브라우저 활동, 연결된 서비스, 켜 둔 네트워크 기능은 여전히 외부 요청을 보낼 수 있다고 밝힙니다.",
          "네트워크 페이지에는 게이트웨이 시작 시와 6시간마다의 업데이트 확인, OpenRouter의 실시간 모델 가격, P2P 메시 부트스트랩 등이 나옵니다. 설정에서 동의를 거부하면 Local-only 프리셋이 적용되어 메시, 업데이트 확인, 모델 검색, circles 메일박스, 가격 갱신이 꺼진다고 합니다.",
          "문서에 따르면 P2P 메시에 참여하면 스킬 공지, 평판 점수, 센서스 핑, 에이전트의 최우선 호기심 질문 텍스트(통합 주기당 최대 한 번), 경험 점수가 공유됩니다. 사용량 보고 페이지는 모델별 익명 토큰 수가 추가되며 기본으로 켜져 있고 끌 수 있다고 설명합니다.",
          "웹사이트의 개인정보 처리방침은 대화, 기억, 데이터가 로컬에서 처리·저장되며 P2P 참여 시 네트워크 운영에 필요한 정보만 공유하고 비공개 대화나 개인 파일은 공유하지 않는다고 밝힙니다. 주소와 준거법은 적혀 있지 않습니다.",
          "README는 결제 기능이 제3자 감사를 받지 않았다고 밝히고, 제한 사항 페이지는 릴리스 바이너리에 운영체제 서명이 없다고 밝힙니다. PromptQuorum은 문서를 읽었지만 Bitterbot을 실행하지는 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Bitterbot와 대안 비교",
        "content": [
          "이들도 직접 호스팅할 수 있는 개인용 에이전트와 에이전트용 메모리 도구입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Bitterbot",
            "이럴 때 선택": "장기 기억, 학습된 스킬, 채팅 채널을 갖춘 자체 호스팅 에이전트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "이럴 때 선택": "내장 로컬 런타임과 데스크톱 앱을 갖춘 개인 어시스턴트가 필요할 때",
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
            "도구": "[Letta](/ko/power-local-llm/letta-review)",
            "이럴 때 선택": "장기 기억을 갖춘 에이전트용 프레임워크가 필요할 때",
            "가격": "무료 요금제"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Bitterbot은 무료인가요?",
            "a": "코드는 MIT 라이선스로 무료입니다. 클라우드 모델 제공업체 요금은 별도이며, 지갑, 마켓플레이스, 결제 기능은 선택 사항입니다."
          },
          {
            "q": "어떤 채팅 앱을 지원하나요?",
            "a": "문서에는 WhatsApp, Telegram, Discord, Slack, Signal, 이메일, Twitch, X, 내장 WebChat 화면이 나옵니다. KakaoTalk은 기재되어 있지 않습니다."
          },
          {
            "q": "Windows에서 실행되나요?",
            "a": "WSL2나 Docker Desktop을 통해 실행됩니다. 제한 사항 페이지는 네이티브 Windows가 지원되는 게이트웨이 호스트가 아니며 네이티브 데스크톱 셸은 실험적이라고 밝힙니다."
          },
          {
            "q": "MCP를 지원하나요?",
            "a": "네. 문서에는 MCP 서버 연결 방법이 있으며, 변경 사항은 검토 대기열에서 승인을 기다립니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Bitterbot은 터미널이 익숙하고, 장기 기억, 학습된 스킬, 채팅 앱 채널, Ollama나 vLLM을 통한 로컬 모델 경로를 갖춘 자체 호스팅 개인용 에이전트를 원하는 사용자에게 맞습니다.",
          "유의할 점: 프로젝트 자체의 제한 사항 페이지에 따르면 바이너리에 운영체제 서명이 없고 Windows에는 WSL2가 필요합니다. P2P와 사용량 보고 기능은 설정 시 의식적으로 선택해야 합니다. 릴리스가 며칠 간격으로 나오므로 세부 사항이 바뀔 수 있습니다. 개인정보 처리방침에는 주소나 국가가 없으며, PromptQuorum은 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — 기능, 설치 방법, 모델.",
          "[네트워크 연결 페이지](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — 기본 외부 연결 전체.",
          "[제한 사항 페이지](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — 설치, 플랫폼, 서명의 제한.",
          "[개인정보 처리방침](https://about.bitterbot.ai/legal?tab=privacy) — 로컬 데이터와 P2P에 대한 사이트 방침.",
          "[릴리스](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — 버전 1.19.0과 설치 파일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[QwenPaw 리뷰](/ko/power-local-llm/qwenpaw-review) — 내장 로컬 런타임을 갖춘 개인 어시스턴트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Bitterbot이 로컬 모델에 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
