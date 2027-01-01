// Bitterbot Review: open-source self-hosted personal AI agent with persistent memory (Bitterbot-AI/bitterbot-desktop); local models through Ollama or vLLM, optional P2P network
// Slug: bitterbot-review
// Facts read 2026-12-23 from the Bitterbot-AI/bitterbot-desktop README, LIMITATIONS.md, docs/network/egress.md, docs/network/usage-reporting.md, docs/providers/ollama.md and vllm.md, docs/channels/index.md, ATTRIBUTION.md,
// the GitHub API (MIT, release v1.19.0 published 2026-12-23, last push 2026-12-23) and the privacy policy and terms on the project website (about.bitterbot.ai/legal, text read from the site bundle; no address or governing law).
// Shallow clone, nothing executed. Not hands-on tested, no network capture. Stale-project warning is OFF (last push 2026-12-23). HQ flag unset: no primary source names a country.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/bitterbot-review-hero-en.webp",
    title: "Bitterbot Review: Agent Memory That Updates When Facts Change",
    seoTitle: "Bitterbot Review: Memory That Updates When Facts Change",
    intro: "Bitterbot is an open-source personal AI agent that runs on your own machine or server. It keeps memory across conversations, works through a browser, code tools and chat apps such as Telegram and WhatsApp, and can run models locally through Ollama or vLLM. This review covers installation, model sources, network connections and alternatives.",
    metaDescription: "Bitterbot is a free MIT personal agent whose memory strengthens repeated facts and replaces outdated ones. Ollama setup, network use and alternatives.",
    twitterDescription: "A free MIT agent on your own machine whose memory keeps facts current. Setup with Ollama or vLLM, network connections and alternatives.",
    audience: "People comfortable with a terminal who want a self-hosted personal agent with long-term memory, chat-app channels and the option to run models locally.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "bitterbot review",
    targetKeywords: [
      "bitterbot review",
      "bitterbot ai agent",
      "bitterbot desktop",
      "self-hosted personal ai agent with memory",
      "bitterbot ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Per its README, Bitterbot keeps a ledger of key facts that grows stronger when you repeat one and replaces a belief you contradict, while keeping its history.** It is an MIT-licensed personal AI agent that runs on your own machine or server and can use local models through Ollama or vLLM as well as cloud providers. The software is free; cloud model providers bill separately.",
    quickAnswerTop: {
      en: {
        question: "Can Bitterbot run local models?",
        answer: "Yes. The README says you can run fully local models through Ollama or vLLM, and the docs have a setup page for each. Cloud providers such as Anthropic, OpenAI, Google and OpenRouter are offered during setup. Its guided setup offers a \"Run a local model\" option. Per the README, its memory also strengthens repeated facts and supersedes contradicted ones.",
        bullets: [
          "Free MIT software installed with a one-line script on macOS and Linux, through WSL2 on Windows, or with Docker.",
          "Persistent memory, a browser, code tools, scheduled jobs and chat channels such as WhatsApp, Telegram, Slack and Discord.",
          "Optional P2P network, skill marketplace and wallet features; the docs list every default outbound connection with its off switch."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Bitterbot",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Bitterbot",
        anchor: "setup"
      },
      {
        label: "Bitterbot Usage Examples",
        anchor: "usage"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is"
      },
      {
        label: "Models and Local Setup",
        anchor: "local-setup"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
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
            text: "Bitterbot is an open-source personal AI agent that keeps its memory on your own disk and works through a web interface and chat apps."
          },
          {
            type: "plain-terms",
            text: "You run the install script or Docker, finish the setup wizard, pick a model (cloud, or local through Ollama or vLLM) and talk to your agent in the browser or in a chat app."
          }
        ],
        items: [
          "Install options: a one-line script for macOS (Apple silicon and Intel) and Linux (x64 and arm64), a PowerShell script that installs inside WSL2 on Windows, npm and Docker Compose.",
          "Model sources: Anthropic, OpenAI, Google Gemini and OpenRouter in setup, plus Bedrock, Together and others, or local models through Ollama or vLLM, per the README.",
          "Features: memory that is consolidated between conversations (the \"Dream Engine\"), learned skills that are tested before promotion, a browser, code tools, scheduled jobs and MCP connectors.",
          "Network: the docs list every default outbound connection, including an update check every six hours and, if you join the P2P mesh, skill announcements and anonymous usage totals; each has an off switch.",
          "Version 1.19.0 was released on 23 December 2026, and code changes continued to 1 January 2027."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested. This review rests on the repository, documentation and release files, read on 1 January 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Bitterbot",
        content: [
          "**Run the one-line install script from the GitHub release page on macOS or Linux, or start the Docker Compose file attached to each release to host it on a server.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            Item: "Download page",
            Link: "[GitHub Releases](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            Item: "Source code",
            Link: "[Bitterbot on GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            Item: "Documentation",
            Link: "[Bitterbot documentation](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            Item: "Privacy policy",
            Link: "[Privacy policy](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        note: "The release assets are signed tarballs for macOS (Apple silicon and Intel) and Linux (x64 and arm64), `install.sh`, `install.ps1` and a `docker-compose.yml`. Windows is supported through WSL2 only, and the README calls the native desktop shell experimental. The limitations page says the binaries are not Apple-notarized or Authenticode-signed and that integrity comes from minisign, SHA-256 and GitHub attestations. No fixed hardware minimum is stated; model weights and browser automation may need extra downloads."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Bitterbot",
        content: [
          "**The order follows the [README](https://github.com/Bitterbot-AI/bitterbot-desktop) and the project docs.**"
        ],
        numberedItems: [
          "On macOS or Linux, run `curl -fsSL https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest/download/install.sh | bash`. On Windows, use the PowerShell installer, which installs inside WSL2.",
          "For a local model, install Ollama and pull a model with room for 16,384 context tokens, for example `ollama pull qwen3:4b`.",
          "In the setup wizard choose \"Run a local model\", or enter a key for a cloud provider.",
          "Decide on the P2P network when asked. Declining applies the Local-only preset.",
          "Open the Control UI at http://127.0.0.1:19001 and send a first message."
        ]
      },
      usage: {
        id: "usage",
        title: "Bitterbot Usage Examples",
        items: [
          "**Pick up a project.** From the README: \"What did we decide last time, what’s still open, and what should I work on next?\"",
          "**Check a file.** \"Read this CSV, check the totals, and write a report explaining the discrepancies.\"",
          "**Recurring work.** Ask for a summary of open tasks every Friday, sent to you on Telegram."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Bitterbot"
        ],
        rows: [
          {
            Attribute: "Version",
            Bitterbot: "1.19.0"
          },
          {
            Attribute: "Last updated",
            Bitterbot: "1 January 2027"
          },
          {
            Attribute: "Licence",
            Bitterbot: "MIT"
          },
          {
            Attribute: "Platform",
            Bitterbot: "macOS, Linux, Windows (WSL2); Docker"
          },
          {
            Attribute: "Local models",
            Bitterbot: "Ollama, vLLM (local) or cloud providers"
          },
          {
            Attribute: "Price",
            Bitterbot: "Free"
          },
          {
            Attribute: "Company",
            Bitterbot: "Bitterbot AI (no address or country found)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "What Bitterbot Does",
        content: [
          "**Bitterbot is a personal AI agent that runs a gateway on your machine and serves a browser interface, chat-app channels and scheduled jobs from it.** Per the README, its memory, identity and skills live in files and SQLite on your disk, and a \"Dream Engine\" consolidates memory between conversations.",
          "The README also describes skills that are generated, tested against held-out tasks and rolled back if they regress, and optional \"Circles\" for sharing a space with other people and their agents. Chat channels include WhatsApp, Telegram, Discord, Slack, Signal and email. An experimental wallet, skill marketplace and A2A features are opt-in, and the README says the marketplace is early and the payment functionality has not had a third-party audit."
        ]
      },
      details: {
        id: "local-setup",
        title: "Models and Local Setup",
        content: [
          "**Run the install script, then in the setup wizard pick \"Run a local model\" or enter a cloud provider key, and open the Control UI at http://127.0.0.1:19001.**"
        ],
        columns: [
          "Model source",
          "What the sources say"
        ],
        rows: [
          {
            "Model source": "Ollama (local)",
            "What the sources say": "Guided setup offers \"Run a local model\" with a model you pulled (room for 16,384 context tokens), no key needed"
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
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**According to its documentation, Bitterbot keeps memory, identity and skills in files on your disk, and every default outbound connection is listed with its off switch; the docs also say they do not claim \"no telemetry\".**"
        ],
        items: [
          "The README says cloud model providers receive the prompts and recalled memories sent to them, that local inference keeps model processing on your machine, and that browser activity, connected services and enabled network features can still make outbound requests.",
          "The network page lists connections including an update check at gateway start and every six hours, live model pricing from OpenRouter and the P2P mesh bootstrap. It says declining the setup consent applies a Local-only preset that turns off the mesh, update check, model discovery, circles mailbox and pricing refresh.",
          "Joining the P2P mesh shares, per the docs, skill announcements, reputation scores, census pings, the text of the agent’s top curiosity question at most once per consolidation cycle and experience scores. The usage-reporting page adds anonymous token counts per model, which it says is on by default and can be switched off.",
          "The privacy policy on the website says conversations, memories and data are processed and stored locally and that P2P participation shares only what network operation requires, never private conversations or personal files. It names no address or governing law.",
          "The README says the payment functionality has not had a third-party audit, and the limitations page says the release binaries are not OS-signed."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Running the npm install with sudo.** The README says never to; use the install script if npm fails with `EACCES`.",
          "**A model with too little context.** The Ollama guide asks for room for 16,384 context tokens.",
          "**Joining the P2P network without reading what is shared.** It includes the text of your agent’s top curiosity question.",
          "**Treating removal from a Circle as revocation.** Per the limitations page, others can still be read until each member applies it.",
          "**Funding the wallet like a finished product.** It is experimental, uses real money and has had no third-party audit."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Bitterbot vs. Alternatives",
        content: [
          "These are also self-hosted personal agents and agent-memory tools."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Bitterbot",
            "Pick it when": "You want a self-hosted agent with long-term memory, learned skills and chat channels",
            Price: "Free"
          },
          {
            Tool: "[QwenPaw](/power-local-llm/qwenpaw-review)",
            "Pick it when": "You want a personal assistant with a built-in local runtime and a desktop app",
            Price: "Free"
          },
          {
            Tool: "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            "Pick it when": "You want a self-improving personal agent with persistent memory",
            Price: "Free"
          },
          {
            Tool: "[OpenClaw](/power-local-llm/openclaw-review)",
            "Pick it when": "You want an open-source personal agent that connects to chat apps",
            Price: "Free"
          },
          {
            Tool: "[Letta](/power-local-llm/letta-review)",
            "Pick it when": "You want a framework for agents with long-term memory",
            Price: "Free tier"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Bitterbot free?",
            a: "The code is MIT-licensed and free. Cloud model providers bill separately; the wallet, marketplace and payment features are optional."
          },
          {
            q: "Which chat apps does it support?",
            a: "The docs list WhatsApp, Telegram, Discord, Slack, Signal, email, Twitch, X and a built-in WebChat interface."
          },
          {
            q: "Does it run on Windows?",
            a: "Through WSL2 or Docker Desktop. The limitations page says native Windows is not a supported gateway host, and the native desktop shell is experimental."
          },
          {
            q: "Does it support MCP?",
            a: "Yes. The docs describe connecting MCP servers, with changes held in a review queue for your approval."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Bitterbot suits people comfortable with a terminal who want a self-hosted personal agent with long-term memory, learned skills, chat-app channels and an Ollama or vLLM route to local models.",
          "Worth knowing before you install: per the project’s own limitations page the binaries are not OS-signed and Windows needs WSL2; the P2P and usage-reporting features need a conscious decision at setup; releases arrive every few days, so details can change; and the privacy policy names no address or country."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — features, install options and models.",
          "[Network connections page](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — every default outbound connection.",
          "[Limitations page](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — install, platform and signing limits.",
          "[Privacy policy](https://about.bitterbot.ai/legal?tab=privacy) — website policy on local data and P2P.",
          "[Releases](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — version 1.19.0 and install files."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[QwenPaw Review](/power-local-llm/qwenpaw-review) — a personal assistant with a built-in local runtime.",
          "[Ollama Review](/power-local-llm/ollama-review) — a runtime Bitterbot can use for local models.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://github.com/Bitterbot-AI/bitterbot-desktop",
    nugget: {
      angle: "memory that supersedes outdated facts",
      fact: "The README says a canonical-facts ledger strengthens a re-stated fact and supersedes a contradicted belief while keeping its history.",
      sourceUrl: "https://github.com/Bitterbot-AI/bitterbot-desktop#memory-that-builds-on-your-history",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/bitterbot-review-hero-de.webp",
    title: "Bitterbot im Überblick: Agentengedächtnis, das Fakten aktualisiert",
    seoTitle: "Bitterbot Rezension: Gedächtnis, das Fakten aktualisiert",
    intro: "Bitterbot ist ein quelloffener persönlicher KI-Agent, der auf Ihrem eigenen Rechner oder Server läuft. Er behält Gedächtnis über Gespräche hinweg, arbeitet über Browser, Code-Werkzeuge und Chat-Apps wie Telegram und WhatsApp und kann Modelle lokal über Ollama oder vLLM ausführen. Diese Rezension behandelt Installation, Modellquellen, Netzwerkverbindungen und Alternativen.",
    metaDescription: "Bitterbot ist ein kostenloser MIT-Agent, dessen Gedächtnis wiederholte Fakten stärkt und veraltete ersetzt. Ollama-Einrichtung, Netzwerk, Alternativen.",
    twitterDescription: "Ein kostenloser MIT-Agent auf dem eigenen Rechner, dessen Gedächtnis aktuell bleibt. Einrichtung mit Ollama oder vLLM und Alternativen.",
    audience: "Menschen, die mit dem Terminal vertraut sind und einen selbst gehosteten persönlichen Agenten mit Langzeitgedächtnis, Chat-App-Kanälen und der Option auf lokale Modelle wollen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "bitterbot review",
    targetKeywords: [
      "bitterbot test",
      "bitterbot ki agent",
      "bitterbot desktop",
      "selbst gehosteter persönlicher ki agent mit gedächtnis",
      "bitterbot ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Laut README führt Bitterbot ein Faktenverzeichnis, in dem wiederholte Angaben stärker werden und widersprochene ersetzt werden, während die Historie erhalten bleibt.** Der persönliche KI-Agent unter MIT-Lizenz läuft auf Ihrem Rechner oder Server und nutzt lokale Modelle über Ollama oder vLLM ebenso wie Cloud-Anbieter. Die Software ist kostenlos; Cloud-Modelle werden gesondert abgerechnet.",
    quickAnswerTop: {
      de: {
        question: "Kann Bitterbot lokale Modelle ausführen?",
        answer: "Ja. Laut README lassen sich vollständig lokale Modelle über Ollama oder vLLM betreiben, und die Dokumentation hat für beide eine Einrichtungsseite. Cloud-Anbieter wie Anthropic, OpenAI, Google und OpenRouter werden bei der Einrichtung angeboten. Die geführte Einrichtung bietet die Option „Run a local model“. Laut README stärkt sein Gedächtnis außerdem wiederholte Fakten und ersetzt widersprochene.",
        bullets: [
          "Kostenlose MIT-Software, installiert mit einem Ein-Zeilen-Skript unter macOS und Linux, über WSL2 unter Windows oder mit Docker.",
          "Dauerhaftes Gedächtnis, Browser, Code-Werkzeuge, geplante Aufgaben und Chat-Kanäle wie WhatsApp, Telegram, Slack und Discord.",
          "Optionales P2P-Netzwerk, Skill-Marktplatz und Wallet-Funktionen; die Dokumentation listet jede ausgehende Standardverbindung mit ihrem Ausschalter."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bitterbot holen",
        anchor: "get-it"
      },
      {
        label: "Bitterbot einrichten",
        anchor: "setup"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is"
      },
      {
        label: "Modelle und lokale Einrichtung",
        anchor: "local-setup"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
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
            text: "Bitterbot ist ein quelloffener persönlicher KI-Agent, der sein Gedächtnis auf Ihrer eigenen Festplatte hält und über eine Weboberfläche und Chat-Apps arbeitet."
          },
          {
            type: "plain-terms",
            text: "Sie führen das Installationsskript oder Docker aus, beenden den Einrichtungsassistenten, wählen ein Modell (Cloud oder lokal über Ollama oder vLLM) und sprechen im Browser oder in einer Chat-App mit Ihrem Agenten."
          }
        ],
        items: [
          "Installationswege: ein Ein-Zeilen-Skript für macOS (Apple Silicon und Intel) und Linux (x64 und arm64), ein PowerShell-Skript, das unter Windows innerhalb von WSL2 installiert, npm und Docker Compose.",
          "Modellquellen: laut README Anthropic, OpenAI, Google Gemini und OpenRouter bei der Einrichtung, dazu Bedrock, Together und weitere, oder lokale Modelle über Ollama oder vLLM.",
          "Funktionen: ein zwischen Gesprächen konsolidiertes Gedächtnis („Dream Engine“), gelernte Skills, die vor der Übernahme getestet werden, ein Browser, Code-Werkzeuge, geplante Aufgaben und MCP-Konnektoren.",
          "Netzwerk: Die Dokumentation listet jede ausgehende Standardverbindung auf, darunter eine Update-Prüfung alle sechs Stunden und, wenn Sie dem P2P-Netz beitreten, Skill-Ankündigungen und anonyme Nutzungssummen; jede hat einen Ausschalter.",
          "Version 1.19.0 erschien am 23. Dezember 2026, und der Code wurde noch bis zum 1. Januar 2027 geändert."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst ausprobiert. Die Rezension stützt sich auf Repository, Dokumentation und Release-Dateien, gelesen am 1. Januar 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bitterbot herunterladen",
        content: [
          "**Führen Sie unter macOS oder Linux das Ein-Zeilen-Installationsskript von der GitHub-Release-Seite aus oder starten Sie die jedem Release beiliegende Docker-Compose-Datei, um es auf einem Server zu betreiben.**"
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            Angebot: "Downloadseite",
            Link: "[GitHub-Releases](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Bitterbot auf GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Bitterbot-Dokumentation](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[Datenschutzerklärung](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        note: "Die Release-Dateien sind signierte Tarballs für macOS (Apple Silicon und Intel) und Linux (x64 und arm64), `install.sh`, `install.ps1` und eine `docker-compose.yml`. Windows wird nur über WSL2 unterstützt, und die native Desktop-Shell nennt die README experimentell. Die Seite zu den Einschränkungen nennt die Binärdateien nicht von Apple notarisiert und nicht per Authenticode signiert; die Integrität stützt sich auf minisign, SHA-256 und GitHub-Attestierungen. Eine feste Hardware-Mindestanforderung wird nicht genannt; Modellgewichte und Browser-Automatisierung können zusätzliche Downloads brauchen."
      },
      setup: {
        id: "setup",
        title: "Bitterbot einrichten",
        content: [
          "**Die Reihenfolge folgt der [README](https://github.com/Bitterbot-AI/bitterbot-desktop) und der Projektdokumentation.**"
        ],
        numberedItems: [
          "Führen Sie unter macOS oder Linux `curl -fsSL https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest/download/install.sh | bash` aus. Unter Windows nutzen Sie den PowerShell-Installer, der in WSL2 installiert.",
          "Für ein lokales Modell installieren Sie Ollama und laden ein Modell mit Platz für 16.384 Kontext-Tokens, etwa `ollama pull qwen3:4b`.",
          "Wählen Sie im Assistenten „Run a local model“ oder geben Sie den Schlüssel eines Cloud-Anbieters ein.",
          "Entscheiden Sie auf Nachfrage über das P2P-Netz. Ablehnen aktiviert die Voreinstellung „Local-only“.",
          "Öffnen Sie die Control UI unter http://127.0.0.1:19001 und senden Sie eine erste Nachricht."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Projekt wieder aufnehmen.** Aus der README: „What did we decide last time, what’s still open, and what should I work on next?“",
          "**Datei prüfen.** „Read this CSV, check the totals, and write a report explaining the discrepancies.“",
          "**Wiederkehrende Arbeit.** Jeden Freitag eine Zusammenfassung offener Aufgaben per Telegram anfordern."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Bitterbot"
        ],
        rows: [
          {
            Merkmal: "Version",
            Bitterbot: "1.19.0"
          },
          {
            Merkmal: "Letztes Update",
            Bitterbot: "1. Januar 2027"
          },
          {
            Merkmal: "Lizenz",
            Bitterbot: "MIT"
          },
          {
            Merkmal: "Plattform",
            Bitterbot: "macOS, Linux, Windows (WSL2); Docker"
          },
          {
            Merkmal: "Lokale Modelle",
            Bitterbot: "Ollama, vLLM (lokal) oder Cloud-Anbieter"
          },
          {
            Merkmal: "Preis",
            Bitterbot: "Kostenlos"
          },
          {
            Merkmal: "Firma",
            Bitterbot: "Bitterbot AI (weder Adresse noch Land gefunden)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Was Bitterbot macht",
        content: [
          "**Bitterbot ist ein persönlicher KI-Agent, der auf Ihrem Rechner ein Gateway betreibt und darüber eine Browser-Oberfläche, Chat-App-Kanäle und geplante Aufgaben bereitstellt.** Laut README liegen Gedächtnis, Identität und Skills in Dateien und SQLite auf Ihrer Festplatte, und eine „Dream Engine“ konsolidiert das Gedächtnis zwischen Gesprächen.",
          "Die README beschreibt außerdem Skills, die erzeugt, an zurückgehaltenen Aufgaben getestet und bei Verschlechterung zurückgerollt werden, sowie optionale „Circles“, um einen Raum mit anderen Menschen und ihren Agenten zu teilen. Zu den Chat-Kanälen zählen WhatsApp, Telegram, Discord, Slack, Signal und E-Mail. Eine experimentelle Wallet, ein Skill-Marktplatz und A2A-Funktionen sind Opt-in; laut README ist der Marktplatz noch jung, und die Zahlungsfunktionen wurden nicht von Dritten auditiert."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelle und lokale Einrichtung",
        content: [
          "**Führen Sie das Installationsskript aus, wählen Sie im Assistenten „Run a local model“ oder geben Sie einen Cloud-Schlüssel ein und öffnen Sie die Control UI unter http://127.0.0.1:19001.**"
        ],
        columns: [
          "Modellquelle",
          "Das sagen die Quellen"
        ],
        rows: [
          {
            Modellquelle: "Ollama (lokal)",
            "Das sagen die Quellen": "Geführte Einrichtung: „Run a local model“ mit geladenem Modell (Platz für 16.384 Kontext-Tokens), ohne Schlüssel"
          },
          {
            Modellquelle: "vLLM (lokal)",
            "Das sagen die Quellen": "OpenAI-kompatibler Endpunkt wie http://127.0.0.1:8000/v1; Opt-in über `VLLM_API_KEY`"
          },
          {
            Modellquelle: "Cloud-Anbieter",
            "Das sagen die Quellen": "Anthropic, OpenAI, Google Gemini und OpenRouter bei der Einrichtung; Bedrock, Together, Venice und weitere danach"
          },
          {
            Modellquelle: "Lokale Embeddings",
            "Das sagen die Quellen": "Ohne Embedding-Schlüssel eines Anbieters nutzt die Gedächtnissuche ein mitgeliefertes lokales Modell nach einem einmaligen Download von etwa 330 MB; Installer-Builds führen es auf der CPU aus"
          }
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Dokumentation hält Bitterbot Gedächtnis, Identität und Skills in Dateien auf Ihrer Festplatte, und jede ausgehende Standardverbindung ist mit ihrem Ausschalter aufgeführt; die Dokumentation sagt zudem, sie behaupte nicht „keine Telemetrie“.**"
        ],
        items: [
          "Die README sagt, dass Cloud-Modellanbieter die an sie gesendeten Prompts und abgerufenen Erinnerungen erhalten, dass lokale Inferenz die Modellverarbeitung auf Ihrem Rechner hält und dass Browser-Aktivität, verbundene Dienste und aktivierte Netzwerkfunktionen weiterhin ausgehende Anfragen erzeugen können.",
          "Die Netzwerkseite listet Verbindungen auf, darunter eine Update-Prüfung beim Gateway-Start und alle sechs Stunden, Live-Modellpreise von OpenRouter und das Bootstrapping des P2P-Netzes. Sie sagt, dass das Ablehnen der Einwilligung bei der Einrichtung eine Local-only-Voreinstellung anwendet, die Netz, Update-Prüfung, Modellerkennung, Circles-Postfach und Preisaktualisierung abschaltet.",
          "Der Beitritt zum P2P-Netz teilt laut Dokumentation Skill-Ankündigungen, Reputationswerte, Census-Pings, den Text der obersten Neugierfrage des Agenten höchstens einmal pro Konsolidierungszyklus und Erfahrungswerte. Die Seite zur Nutzungsmeldung ergänzt anonyme Token-Zahlen je Modell, die laut ihr standardmäßig aktiv sind und abgeschaltet werden können.",
          "Die Datenschutzerklärung auf der Website sagt, dass Gespräche, Erinnerungen und Daten lokal verarbeitet und gespeichert werden und dass die P2P-Teilnahme nur teilt, was der Netzbetrieb erfordert, nie private Gespräche oder persönliche Dateien. Sie nennt weder Adresse noch anwendbares Recht.",
          "Die README sagt, die Zahlungsfunktionen seien nicht von Dritten auditiert, und die Seite zu den Einschränkungen sagt, die Release-Binärdateien seien nicht vom Betriebssystem signiert."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**npm-Installation mit sudo.** Laut README nie; bei `EACCES` das Installationsskript verwenden.",
          "**Modell mit zu wenig Kontext.** Die Ollama-Anleitung verlangt Platz für 16.384 Kontext-Tokens.",
          "**P2P beitreten, ohne zu lesen, was geteilt wird.** Dazu gehört der Text der wichtigsten Neugierfrage Ihres Agenten.",
          "**Das Entfernen aus einem Circle für Widerruf halten.** Laut Einschränkungsseite können andere weiter gelesen werden, bis jedes Mitglied es übernimmt.",
          "**Die Wallet wie ein fertiges Produkt befüllen.** Sie ist experimentell, nutzt echtes Geld und hatte kein externes Audit."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Bitterbot im Vergleich mit Alternativen",
        content: [
          "Auch dies sind selbst gehostete persönliche Agenten und Agenten-Gedächtnis-Werkzeuge."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Bitterbot",
            "Sinnvoll, wenn": "Sie wollen einen selbst gehosteten Agenten mit Langzeitgedächtnis, gelernten Skills und Chat-Kanälen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            "Sinnvoll, wenn": "Sie wollen einen persönlichen Assistenten mit eingebauter lokaler Laufzeit und Desktop-App",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            "Sinnvoll, wenn": "Sie wollen einen sich selbst verbessernden persönlichen Agenten mit dauerhaftem Gedächtnis",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Sinnvoll, wenn": "Sie wollen einen quelloffenen persönlichen Agenten, der sich mit Chat-Apps verbindet",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[Letta](/de/power-local-llm/letta-review)",
            "Sinnvoll, wenn": "Sie wollen ein Framework für Agenten mit Langzeitgedächtnis",
            Preis: "Kostenlose Stufe"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Bitterbot kostenlos?",
            a: "Der Code steht unter MIT-Lizenz und ist kostenlos. Cloud-Modellanbieter rechnen separat ab; Wallet, Marktplatz und Zahlungsfunktionen sind optional."
          },
          {
            q: "Welche Chat-Apps werden unterstützt?",
            a: "Die Dokumentation nennt WhatsApp, Telegram, Discord, Slack, Signal, E-Mail, Twitch, X und eine eingebaute WebChat-Oberfläche."
          },
          {
            q: "Läuft es unter Windows?",
            a: "Über WSL2 oder Docker Desktop. Die Seite zu den Einschränkungen sagt, natives Windows sei kein unterstützter Gateway-Host, und die native Desktop-Shell sei experimentell."
          },
          {
            q: "Unterstützt es MCP?",
            a: "Ja. Die Dokumentation beschreibt das Anbinden von MCP-Servern, wobei Änderungen zur Freigabe in einer Prüfwarteschlange warten."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Bitterbot eignet sich für Menschen, die mit dem Terminal vertraut sind und einen selbst gehosteten persönlichen Agenten mit Langzeitgedächtnis, gelernten Skills, Chat-App-Kanälen und einem Ollama- oder vLLM-Weg zu lokalen Modellen wollen.",
          "Vor der Installation gut zu wissen: Laut der eigenen Einschränkungsseite des Projekts sind die Programme nicht vom Betriebssystem her signiert, und Windows braucht WSL2; P2P und Nutzungsmeldung verlangen bei der Einrichtung eine bewusste Entscheidung; Releases erscheinen alle paar Tage; die Datenschutzerklärung nennt weder Adresse noch Land."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — Funktionen, Installationswege und Modelle.",
          "[Seite zu Netzwerkverbindungen](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — jede ausgehende Standardverbindung.",
          "[Seite zu Einschränkungen](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — Grenzen bei Installation, Plattform und Signierung.",
          "[Datenschutzerklärung](https://about.bitterbot.ai/legal?tab=privacy) — Website-Erklärung zu lokalen Daten und P2P.",
          "[Releases](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — Version 1.19.0 und Installationsdateien."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[QwenPaw im Überblick](/de/power-local-llm/qwenpaw-review) — ein persönlicher Assistent mit eingebauter lokaler Laufzeit.",
          "[Ollama im Überblick](/de/power-local-llm/ollama-review) — eine Laufzeit, die Bitterbot für lokale Modelle nutzen kann.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    },
    originalSource: "https://github.com/Bitterbot-AI/bitterbot-desktop"
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/bitterbot-review-hero-es.webp",
    title: "Reseña de Bitterbot: una memoria de agente que se actualiza",
    seoTitle: "Reseña de Bitterbot: memoria que actualiza los datos",
    intro: "Bitterbot es un agente de IA personal de código abierto que se ejecuta en tu propio equipo o servidor. Conserva la memoria entre conversaciones, trabaja con un navegador, herramientas de código y apps de chat como Telegram y WhatsApp, y puede ejecutar modelos en local con Ollama o vLLM. Esta reseña cubre la instalación, el origen de los modelos, las conexiones de red y las alternativas.",
    metaDescription: "Bitterbot es un agente MIT gratuito cuya memoria refuerza los datos repetidos y sustituye los obsoletos. Ollama, red y alternativas.",
    twitterDescription: "Un agente MIT gratuito en tu equipo con una memoria que se mantiene al día. Instalación con Ollama o vLLM, conexiones y alternativas.",
    audience: "Personas cómodas con la terminal que quieren un agente personal autoalojado con memoria a largo plazo, canales de apps de chat y la opción de ejecutar modelos en local.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "bitterbot review",
    targetKeywords: [
      "reseña bitterbot",
      "bitterbot agente ia",
      "bitterbot desktop",
      "agente ia personal autoalojado con memoria",
      "bitterbot ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Según su README, Bitterbot lleva un registro de datos clave: el que repites se refuerza y la creencia que contradices se sustituye, conservando el historial.** Es un agente de IA personal con licencia MIT que se ejecuta en tu equipo o servidor y usa modelos locales mediante Ollama o vLLM, además de proveedores en la nube. El software es gratuito; los proveedores en la nube cobran aparte.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Bitterbot ejecutar modelos locales?",
        answer: "Sí. El README dice que puedes ejecutar modelos totalmente locales con Ollama o vLLM, y la documentación tiene una página de configuración para cada uno. Durante la configuración se ofrecen proveedores en la nube como Anthropic, OpenAI, Google y OpenRouter. El asistente de instalación ofrece la opción «Run a local model». Según el README, su memoria también refuerza los datos repetidos y sustituye los contradichos.",
        bullets: [
          "Software MIT gratuito, que se instala con un script de una línea en macOS y Linux, con WSL2 en Windows o con Docker.",
          "Memoria persistente, navegador, herramientas de código, tareas programadas y canales de chat como WhatsApp, Telegram, Slack y Discord.",
          "Red P2P, mercado de skills y funciones de cartera opcionales; la documentación enumera cada conexión saliente por defecto con su interruptor."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Bitterbot",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Bitterbot",
        anchor: "setup"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is"
      },
      {
        label: "Modelos y configuración local",
        anchor: "local-setup"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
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
            text: "Bitterbot es un agente de IA personal de código abierto que guarda su memoria en tu propio disco y funciona mediante una interfaz web y apps de chat."
          },
          {
            type: "plain-terms",
            text: "Ejecutas el script de instalación o Docker, terminas el asistente de configuración, eliges un modelo (en la nube o en local con Ollama o vLLM) y hablas con tu agente en el navegador o en una app de chat."
          }
        ],
        items: [
          "Opciones de instalación: un script de una línea para macOS (Apple silicon e Intel) y Linux (x64 y arm64), un script de PowerShell que instala dentro de WSL2 en Windows, npm y Docker Compose.",
          "Origen de los modelos: según el README, Anthropic, OpenAI, Google Gemini y OpenRouter en la configuración, además de Bedrock, Together y otros, o modelos locales con Ollama o vLLM.",
          "Funciones: memoria que se consolida entre conversaciones (el «Dream Engine»), skills aprendidas que se prueban antes de promoverlas, navegador, herramientas de código, tareas programadas y conectores MCP.",
          "Red: la documentación enumera cada conexión saliente por defecto, incluida una comprobación de actualizaciones cada seis horas y, si te unes a la malla P2P, anuncios de skills y totales de uso anónimos; cada una tiene su interruptor.",
          "La versión 1.19.0 se publicó el 23 de diciembre de 2026, y los cambios de código siguieron hasta el 1 de enero de 2027."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin pruebas prácticas propias. La reseña se basa en el repositorio, la documentación y los archivos de versión, leídos el 1 de enero de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Bitterbot",
        content: [
          "**Ejecuta el script de instalación de una línea de la página de versiones de GitHub en macOS o Linux, o inicia el archivo Docker Compose adjunto a cada versión para alojarlo en un servidor.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            Elemento: "Página de descargas",
            Enlace: "[Versiones en GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Bitterbot en GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Documentación de Bitterbot](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        note: "Los archivos de la versión son tarballs firmados para macOS (Apple silicon e Intel) y Linux (x64 y arm64), `install.sh`, `install.ps1` y un `docker-compose.yml`. Windows solo se admite mediante WSL2, y el README califica de experimental el shell de escritorio nativo. La página de limitaciones dice que los binarios no están notarizados por Apple ni firmados con Authenticode y que la integridad se apoya en minisign, SHA-256 y atestaciones de GitHub. No se indica un mínimo fijo de hardware; los pesos de los modelos y la automatización del navegador pueden requerir descargas adicionales."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Bitterbot",
        content: [
          "**El orden sigue el [README](https://github.com/Bitterbot-AI/bitterbot-desktop) y la documentación del proyecto.**"
        ],
        numberedItems: [
          "En macOS o Linux ejecuta `curl -fsSL https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest/download/install.sh | bash`. En Windows usa el instalador de PowerShell, que instala dentro de WSL2.",
          "Para un modelo local, instala Ollama y descarga un modelo con espacio para 16.384 tokens de contexto, por ejemplo `ollama pull qwen3:4b`.",
          "En el asistente elige «Run a local model» o introduce la clave de un proveedor en la nube.",
          "Decide sobre la red P2P cuando te lo pregunte. Rechazarla aplica el ajuste solo local.",
          "Abre la Control UI en http://127.0.0.1:19001 y envía un primer mensaje."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Retomar un proyecto.** Del README: «What did we decide last time, what’s still open, and what should I work on next?».",
          "**Revisar un archivo.** «Read this CSV, check the totals, and write a report explaining the discrepancies».",
          "**Trabajo recurrente.** Pide cada viernes un resumen de tareas pendientes por Telegram."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Bitterbot"
        ],
        rows: [
          {
            Atributo: "Versión",
            Bitterbot: "1.19.0"
          },
          {
            Atributo: "Última actualización",
            Bitterbot: "1 de enero de 2027"
          },
          {
            Atributo: "Licencia",
            Bitterbot: "MIT"
          },
          {
            Atributo: "Plataforma",
            Bitterbot: "macOS, Linux, Windows (WSL2); Docker"
          },
          {
            Atributo: "Modelos locales",
            Bitterbot: "Ollama, vLLM (local) o proveedores en la nube"
          },
          {
            Atributo: "Precio",
            Bitterbot: "Gratis"
          },
          {
            Atributo: "Empresa",
            Bitterbot: "Bitterbot AI (sin dirección ni país encontrados)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Qué hace Bitterbot",
        content: [
          "**Bitterbot es un agente de IA personal que ejecuta un gateway en tu equipo y sirve desde él una interfaz de navegador, canales de apps de chat y tareas programadas.** Según el README, su memoria, identidad y skills viven en archivos y SQLite en tu disco, y un «Dream Engine» consolida la memoria entre conversaciones.",
          "El README también describe skills que se generan, se prueban con tareas reservadas y se revierten si empeoran, y «Circles» opcionales para compartir un espacio con otras personas y sus agentes. Los canales de chat incluyen WhatsApp, Telegram, Discord, Slack, Signal y correo electrónico. Una cartera experimental, un mercado de skills y las funciones A2A son opcionales, y el README dice que el mercado es incipiente y que la funcionalidad de pagos no ha tenido una auditoría de terceros."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelos y configuración local",
        content: [
          "**Ejecuta el script de instalación, elige «Run a local model» en el asistente o introduce una clave de nube y abre la Control UI en http://127.0.0.1:19001.**"
        ],
        columns: [
          "Fuente de modelos",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            "Fuente de modelos": "Ollama (local)",
            "Lo que dicen las fuentes": "Asistente: «Run a local model» con un modelo descargado (16.384 tokens de contexto), sin clave"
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
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según su documentación, Bitterbot guarda memoria, identidad y skills en archivos de tu disco, y cada conexión saliente por defecto figura con su interruptor; la documentación también dice que no afirma «sin telemetría».**"
        ],
        items: [
          "El README dice que los proveedores de modelos en la nube reciben los prompts y los recuerdos recuperados que se les envían, que la inferencia local mantiene el procesamiento del modelo en tu equipo y que la actividad del navegador, los servicios conectados y las funciones de red activadas aún pueden hacer solicitudes salientes.",
          "La página de red enumera conexiones como una comprobación de actualizaciones al iniciar el gateway y cada seis horas, los precios de modelos en vivo desde OpenRouter y el arranque de la malla P2P. Dice que rechazar el consentimiento de la configuración aplica un preajuste Local-only que desactiva la malla, la comprobación de actualizaciones, el descubrimiento de modelos, el buzón de circles y la actualización de precios.",
          "Unirse a la malla P2P comparte, según la documentación, anuncios de skills, puntuaciones de reputación, pings de censo, el texto de la principal pregunta de curiosidad del agente como máximo una vez por ciclo de consolidación y puntuaciones de experiencia. La página de informes de uso añade recuentos anónimos de tokens por modelo, que según ella están activados por defecto y se pueden desactivar.",
          "La política de privacidad del sitio web dice que las conversaciones, los recuerdos y los datos se procesan y almacenan en local y que la participación en P2P solo comparte lo que requiere el funcionamiento de la red, nunca conversaciones privadas ni archivos personales. No indica dirección ni ley aplicable.",
          "El README dice que la funcionalidad de pagos no ha tenido una auditoría de terceros, y la página de limitaciones dice que los binarios de las versiones no están firmados por el sistema operativo."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Instalar con npm usando sudo.** El README dice que nunca; si aparece `EACCES`, usa el script de instalación.",
          "**Un modelo con poco contexto.** La guía de Ollama pide espacio para 16.384 tokens.",
          "**Unirse al P2P sin leer qué se comparte.** Incluye el texto de la principal pregunta de curiosidad de tu agente.",
          "**Creer que salir de un Circle revoca el acceso.** Según las limitaciones, los demás siguen siendo legibles hasta que cada miembro lo aplique.",
          "**Cargar la cartera como un producto terminado.** Es experimental, usa dinero real y no ha tenido auditoría externa."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Bitterbot frente a las alternativas",
        content: [
          "Estos también son agentes personales autoalojados y herramientas de memoria para agentes."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Bitterbot",
            "Elígela si": "Quieres un agente autoalojado con memoria a largo plazo, skills aprendidas y canales de chat",
            Precio: "Gratis"
          },
          {
            Herramienta: "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            "Elígela si": "Quieres un asistente personal con runtime local integrado y app de escritorio",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            "Elígela si": "Quieres un agente personal que se mejora solo y tiene memoria persistente",
            Precio: "Gratis"
          },
          {
            Herramienta: "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Elígela si": "Quieres un agente personal de código abierto que se conecte a apps de chat",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Letta](/es/power-local-llm/letta-review)",
            "Elígela si": "Quieres un framework para agentes con memoria a largo plazo",
            Precio: "Nivel gratuito"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es gratis Bitterbot?",
            a: "El código tiene licencia MIT y es gratuito. Los proveedores de modelos en la nube facturan aparte; la cartera, el mercado y los pagos son opcionales."
          },
          {
            q: "¿Qué apps de chat admite?",
            a: "La documentación menciona WhatsApp, Telegram, Discord, Slack, Signal, correo electrónico, Twitch, X y una interfaz WebChat integrada."
          },
          {
            q: "¿Funciona en Windows?",
            a: "Mediante WSL2 o Docker Desktop. La página de limitaciones dice que Windows nativo no es un host de gateway compatible y que el shell de escritorio nativo es experimental."
          },
          {
            q: "¿Admite MCP?",
            a: "Sí. La documentación describe cómo conectar servidores MCP, con los cambios en una cola de revisión a la espera de tu aprobación."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Bitterbot encaja con personas cómodas con la terminal que quieren un agente personal autoalojado con memoria a largo plazo, skills aprendidas, canales de apps de chat y una vía a modelos locales con Ollama o vLLM.",
          "Conviene saber antes de instalarlo: según la propia página de limitaciones del proyecto, los binarios no están firmados por el sistema operativo y Windows necesita WSL2; el P2P y el envío de estadísticas exigen una decisión consciente al configurar; hay versiones cada pocos días; y la política de privacidad no indica dirección ni país."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — funciones, opciones de instalación y modelos.",
          "[Página de conexiones de red](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — cada conexión saliente por defecto.",
          "[Página de limitaciones](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — límites de instalación, plataforma y firma.",
          "[Política de privacidad](https://about.bitterbot.ai/legal?tab=privacy) — política del sitio sobre datos locales y P2P.",
          "[Versiones](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — versión 1.19.0 y archivos de instalación."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de QwenPaw](/es/power-local-llm/qwenpaw-review) — un asistente personal con runtime local integrado.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un runtime que Bitterbot puede usar para modelos locales.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    },
    originalSource: "https://github.com/Bitterbot-AI/bitterbot-desktop"
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/bitterbot-review-hero-fr.webp",
    title: "Avis Bitterbot : une mémoire d’agent qui actualise les faits",
    seoTitle: "Avis Bitterbot : une mémoire qui actualise les faits",
    intro: "Bitterbot est un agent IA personnel open source qui tourne sur votre propre machine ou serveur. Il garde la mémoire d’une conversation à l’autre, travaille via un navigateur, des outils de code et des applis de chat comme Telegram et WhatsApp, et peut exécuter des modèles en local avec Ollama ou vLLM. Cet avis couvre l’installation, les sources de modèles, les connexions réseau et les alternatives.",
    metaDescription: "Bitterbot est un agent MIT gratuit dont la mémoire renforce les faits répétés et remplace les périmés. Installation Ollama, réseau et alternatives.",
    twitterDescription: "Un agent MIT gratuit sur votre machine, à la mémoire tenue à jour. Installation avec Ollama ou vLLM, connexions réseau et alternatives.",
    audience: "Personnes à l’aise avec le terminal qui veulent un agent personnel auto-hébergé avec mémoire à long terme, canaux d’applis de chat et possibilité d’exécuter des modèles en local.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "bitterbot review",
    targetKeywords: [
      "test bitterbot",
      "bitterbot agent ia",
      "bitterbot desktop",
      "agent ia personnel auto-hébergé avec mémoire",
      "bitterbot ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selon son README, Bitterbot tient un registre de faits clés : une information répétée se renforce, une croyance contredite est remplacée, et l’historique est conservé.** Cet agent IA personnel sous licence MIT tourne sur votre machine ou votre serveur et utilise des modèles locaux via Ollama ou vLLM comme des fournisseurs cloud. Le logiciel est gratuit ; les fournisseurs cloud facturent à part.",
    quickAnswerTop: {
      fr: {
        question: "Bitterbot peut-il exécuter des modèles locaux ?",
        answer: "Oui. Le README indique qu’on peut exécuter des modèles entièrement locaux via Ollama ou vLLM, et la documentation propose une page de configuration pour chacun. Des fournisseurs cloud comme Anthropic, OpenAI, Google et OpenRouter sont proposés lors de la configuration. L’assistant d’installation propose l’option « Run a local model ». Selon le README, sa mémoire renforce aussi les faits répétés et remplace ceux qui sont contredits.",
        bullets: [
          "Logiciel MIT gratuit, installé avec un script d’une ligne sur macOS et Linux, via WSL2 sous Windows ou avec Docker.",
          "Mémoire persistante, navigateur, outils de code, tâches planifiées et canaux de chat comme WhatsApp, Telegram, Slack et Discord.",
          "Réseau P2P, place de marché de skills et fonctions de portefeuille en option ; la documentation liste chaque connexion sortante par défaut avec son interrupteur."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Bitterbot",
        anchor: "get-it"
      },
      {
        label: "Installer Bitterbot",
        anchor: "setup"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Fonctions",
        anchor: "what-is"
      },
      {
        label: "Modèles et configuration locale",
        anchor: "local-setup"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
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
            text: "Bitterbot est un agent IA personnel open source qui garde sa mémoire sur votre propre disque et fonctionne via une interface web et des applis de chat."
          },
          {
            type: "plain-terms",
            text: "Vous lancez le script d’installation ou Docker, terminez l’assistant de configuration, choisissez un modèle (cloud, ou local via Ollama ou vLLM) et parlez à votre agent dans le navigateur ou dans une appli de chat."
          }
        ],
        items: [
          "Options d’installation : un script d’une ligne pour macOS (Apple silicon et Intel) et Linux (x64 et arm64), un script PowerShell qui installe dans WSL2 sous Windows, npm et Docker Compose.",
          "Sources de modèles : selon le README, Anthropic, OpenAI, Google Gemini et OpenRouter à la configuration, plus Bedrock, Together et d’autres, ou des modèles locaux via Ollama ou vLLM.",
          "Fonctions : une mémoire consolidée entre les conversations (le « Dream Engine »), des skills appris et testés avant promotion, un navigateur, des outils de code, des tâches planifiées et des connecteurs MCP.",
          "Réseau : la documentation liste chaque connexion sortante par défaut, dont une vérification des mises à jour toutes les six heures et, si vous rejoignez le maillage P2P, des annonces de skills et des totaux d’usage anonymes ; chacune a son interrupteur.",
          "La version 1.19.0 est sortie le 23 décembre 2026, et le code a encore été modifié jusqu’au 1er janvier 2027."
        ],
        callouts: [
          {
            type: "note",
            text: "Pas d’essai pratique de notre part. Cet avis repose sur le dépôt, la documentation et les fichiers de version, lus le 1er janvier 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Bitterbot",
        content: [
          "**Lancez le script d’installation d’une ligne depuis la page des versions GitHub sous macOS ou Linux, ou démarrez le fichier Docker Compose joint à chaque version pour l’héberger sur un serveur.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            "Élément": "Page de téléchargement",
            Lien: "[Versions GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            "Élément": "Code source",
            Lien: "[Bitterbot sur GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Documentation de Bitterbot](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        note: "Les fichiers de la version sont des tarballs signés pour macOS (Apple silicon et Intel) et Linux (x64 et arm64), `install.sh`, `install.ps1` et un `docker-compose.yml`. Windows n’est pris en charge que via WSL2, et le README qualifie d’expérimental le shell de bureau natif. La page des limitations indique que les binaires ne sont ni notarisés par Apple ni signés Authenticode, et que l’intégrité repose sur minisign, SHA-256 et des attestations GitHub. Aucun minimum matériel fixe n’est indiqué ; les poids de modèles et l’automatisation du navigateur peuvent exiger des téléchargements supplémentaires."
      },
      setup: {
        id: "setup",
        title: "Installer Bitterbot",
        content: [
          "**L’ordre suit le [README](https://github.com/Bitterbot-AI/bitterbot-desktop) et la documentation du projet.**"
        ],
        numberedItems: [
          "Sur macOS ou Linux, exécutez `curl -fsSL https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest/download/install.sh | bash`. Sous Windows, utilisez l’installeur PowerShell, qui installe dans WSL2.",
          "Pour un modèle local, installez Ollama et téléchargez un modèle acceptant 16 384 jetons de contexte, par exemple `ollama pull qwen3:4b`.",
          "Dans l’assistant, choisissez « Run a local model » ou saisissez la clé d’un fournisseur cloud.",
          "Décidez pour le réseau P2P quand on vous le demande. Refuser applique le préréglage local uniquement.",
          "Ouvrez la Control UI sur http://127.0.0.1:19001 et envoyez un premier message."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Reprendre un projet.** Extrait du README : « What did we decide last time, what’s still open, and what should I work on next? »",
          "**Vérifier un fichier.** « Read this CSV, check the totals, and write a report explaining the discrepancies. »",
          "**Travail récurrent.** Demandez chaque vendredi un résumé des tâches ouvertes sur Telegram."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Bitterbot"
        ],
        rows: [
          {
            "Critère": "Version",
            Bitterbot: "1.19.0"
          },
          {
            "Critère": "Dernière mise à jour",
            Bitterbot: "1er janvier 2027"
          },
          {
            "Critère": "Licence",
            Bitterbot: "MIT"
          },
          {
            "Critère": "Plateforme",
            Bitterbot: "macOS, Linux, Windows (WSL2) ; Docker"
          },
          {
            "Critère": "Modèles locaux",
            Bitterbot: "Ollama, vLLM (local) ou fournisseurs cloud"
          },
          {
            "Critère": "Prix",
            Bitterbot: "Gratuit"
          },
          {
            "Critère": "Société",
            Bitterbot: "Bitterbot AI (aucune adresse ni aucun pays trouvés)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Ce que fait Bitterbot",
        content: [
          "**Bitterbot est un agent IA personnel qui exécute une passerelle sur votre machine et en sert une interface de navigateur, des canaux d’applis de chat et des tâches planifiées.** Selon le README, sa mémoire, son identité et ses skills vivent dans des fichiers et SQLite sur votre disque, et un « Dream Engine » consolide la mémoire entre les conversations.",
          "Le README décrit aussi des skills générés, testés sur des tâches réservées et annulés en cas de régression, ainsi que des « Circles » facultatifs pour partager un espace avec d’autres personnes et leurs agents. Les canaux de chat comprennent WhatsApp, Telegram, Discord, Slack, Signal et l’e-mail. Un portefeuille expérimental, une place de marché de skills et des fonctions A2A sont en option ; le README précise que la place de marché est naissante et que les paiements n’ont pas fait l’objet d’un audit tiers."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modèles et configuration locale",
        content: [
          "**Lancez le script d’installation, choisissez « Run a local model » dans l’assistant ou saisissez une clé cloud, puis ouvrez la Control UI sur http://127.0.0.1:19001.**"
        ],
        columns: [
          "Source de modèles",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Source de modèles": "Ollama (local)",
            "Ce que disent les sources": "Assistant : « Run a local model » avec un modèle téléchargé (16 384 jetons de contexte), sans clé"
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
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon sa documentation, Bitterbot garde mémoire, identité et skills dans des fichiers sur votre disque, et chaque connexion sortante par défaut est listée avec son interrupteur ; la documentation précise aussi qu’elle ne prétend pas « aucune télémétrie ».**"
        ],
        items: [
          "Le README indique que les fournisseurs de modèles cloud reçoivent les prompts et les souvenirs rappelés qui leur sont envoyés, que l’inférence locale garde le traitement du modèle sur votre machine, et que l’activité du navigateur, les services connectés et les fonctions réseau activées peuvent encore faire des requêtes sortantes.",
          "La page réseau liste des connexions dont une vérification des mises à jour au démarrage de la passerelle puis toutes les six heures, les prix de modèles en direct depuis OpenRouter et l’amorçage du maillage P2P. Elle indique que refuser le consentement de la configuration applique un préréglage Local-only qui désactive le maillage, la vérification des mises à jour, la découverte de modèles, la boîte aux lettres des circles et l’actualisation des prix.",
          "Rejoindre le maillage P2P partage, selon la documentation, des annonces de skills, des scores de réputation, des pings de recensement, le texte de la principale question de curiosité de l’agent au plus une fois par cycle de consolidation et des scores d’expérience. La page sur les rapports d’usage ajoute des nombres de tokens anonymes par modèle, qui sont activés par défaut selon elle et peuvent être désactivés.",
          "La politique de confidentialité du site dit que les conversations, souvenirs et données sont traités et stockés en local et que la participation au P2P ne partage que ce que requiert le fonctionnement du réseau, jamais de conversations privées ni de fichiers personnels. Elle ne mentionne ni adresse ni droit applicable.",
          "Le README indique que les paiements n’ont pas fait l’objet d’un audit tiers, et la page des limitations indique que les binaires des versions ne sont pas signés par le système d’exploitation."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Installer avec npm en sudo.** Le README dit de ne jamais le faire ; en cas d’`EACCES`, utilisez le script d’installation.",
          "**Un modèle avec trop peu de contexte.** Le guide Ollama demande la place pour 16 384 jetons.",
          "**Rejoindre le réseau P2P sans lire ce qui est partagé.** Cela inclut le texte de la principale question de curiosité de votre agent.",
          "**Croire qu’un retrait d’un Circle révoque l’accès.** Selon la page des limites, les autres restent lisibles tant que chaque membre ne l’a pas appliqué.",
          "**Alimenter le portefeuille comme un produit fini.** Il est expérimental, utilise de l’argent réel et n’a pas été audité."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Bitterbot face aux alternatives",
        content: [
          "Ce sont aussi des agents personnels auto-hébergés et des outils de mémoire pour agents."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Bitterbot",
            "À choisir si": "Vous voulez un agent auto-hébergé avec mémoire à long terme, skills appris et canaux de chat",
            Prix: "Gratuit"
          },
          {
            Outil: "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            "À choisir si": "Vous voulez un assistant personnel avec runtime local intégré et appli de bureau",
            Prix: "Gratuit"
          },
          {
            Outil: "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            "À choisir si": "Vous voulez un agent personnel qui s’améliore seul, avec mémoire persistante",
            Prix: "Gratuit"
          },
          {
            Outil: "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "À choisir si": "Vous voulez un agent personnel open source qui se connecte aux applis de chat",
            Prix: "Gratuit"
          },
          {
            Outil: "[Letta](/fr/power-local-llm/letta-review)",
            "À choisir si": "Vous voulez un framework pour agents à mémoire à long terme",
            Prix: "Offre gratuite"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Bitterbot est-il gratuit ?",
            a: "Le code est sous licence MIT et gratuit. Les fournisseurs de modèles cloud facturent à part ; le portefeuille, la place de marché et les paiements sont facultatifs."
          },
          {
            q: "Quelles applis de chat sont prises en charge ?",
            a: "La documentation cite WhatsApp, Telegram, Discord, Slack, Signal, l’e-mail, Twitch, X et une interface WebChat intégrée."
          },
          {
            q: "Fonctionne-t-il sous Windows ?",
            a: "Via WSL2 ou Docker Desktop. La page des limitations indique que Windows natif n’est pas un hôte de passerelle pris en charge et que le shell de bureau natif est expérimental."
          },
          {
            q: "Prend-il en charge MCP ?",
            a: "Oui. La documentation décrit la connexion de serveurs MCP, les modifications attendant votre accord dans une file de revue."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Bitterbot convient aux personnes à l’aise avec le terminal qui veulent un agent personnel auto-hébergé avec mémoire à long terme, skills appris, canaux d’applis de chat et une voie vers les modèles locaux avec Ollama ou vLLM.",
          "À savoir avant d’installer : d’après la page des limites du projet, les binaires ne sont pas signés au niveau du système et Windows exige WSL2 ; le P2P et le rapport d’usage demandent un choix conscient à l’installation ; des versions sortent tous les quelques jours ; la politique de confidentialité ne donne ni adresse ni pays."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — fonctions, options d’installation et modèles.",
          "[Page des connexions réseau](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — chaque connexion sortante par défaut.",
          "[Page des limitations](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — limites d’installation, de plateforme et de signature.",
          "[Politique de confidentialité](https://about.bitterbot.ai/legal?tab=privacy) — politique du site sur les données locales et le P2P.",
          "[Versions](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — version 1.19.0 et fichiers d’installation."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur QwenPaw](/fr/power-local-llm/qwenpaw-review) — un assistant personnel avec runtime local intégré.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — un runtime que Bitterbot peut utiliser pour les modèles locaux.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    },
    originalSource: "https://github.com/Bitterbot-AI/bitterbot-desktop"
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/bitterbot-review-hero-ja.webp",
    title: "Bitterbotレビュー：事実が変われば更新されるエージェントの記憶",
    seoTitle: "Bitterbotレビュー：事実を更新するエージェント記憶",
    intro: "Bitterbotは、自分のPCやサーバーで動かすオープンソースの個人用AIエージェントです。会話をまたいで記憶を保ち、ブラウザ、コードツール、TelegramやWhatsAppなどのチャットアプリを通じて作業し、OllamaやvLLMでモデルをローカル実行することもできます。このレビューでは、導入方法、モデルの調達先、ネットワーク接続、代替候補を整理します。",
    metaDescription: "Bitterbotは、繰り返した事実を強め、古い事実を置き換える記憶を持つ無料のMITライセンスのエージェントです。Ollama導入、通信、代替候補を解説します。",
    twitterDescription: "手元で動く無料のMITエージェントで、記憶が最新に保たれます。Ollama・vLLMでの導入、通信、代替候補を紹介します。",
    audience: "ターミナル操作に慣れていて、長期記憶、チャットアプリ連携、モデルのローカル実行を備えたセルフホスト型の個人用エージェントを求める人。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "bitterbot review",
    targetKeywords: [
      "bitterbot レビュー",
      "bitterbot aiエージェント",
      "bitterbot desktop",
      "セルフホスト 個人用 aiエージェント メモリ",
      "bitterbot ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**READMEによると、Bitterbotは重要な事実の台帳を持ち、繰り返した内容は強まり、矛盾する内容を伝えると古い認識が置き換わり、履歴は残ります。** MITライセンスの個人向けAIエージェントで、手元のマシンやサーバーで動き、OllamaやvLLM経由のローカルモデルもクラウド提供元も使えます。ソフトウェアは無料で、クラウドモデルの料金は別途です。",
    quickAnswerTop: {
      ja: {
        question: "Bitterbotはローカルモデルを動かせますか？",
        answer: "はい。READMEには、OllamaまたはvLLMで完全にローカルのモデルを動かせると書かれており、ドキュメントにはそれぞれのセットアップページがあります。セットアップではAnthropic、OpenAI、Google、OpenRouterなどのクラウドプロバイダーも選べます。セットアップには「Run a local model」という選択肢があります。READMEによると、記憶は繰り返した事実を強め、矛盾する事実で置き換えます。",
        bullets: [
          "無料のMITソフトウェア。macOSとLinuxはワンライナーのスクリプト、WindowsはWSL2、またはDockerで導入。",
          "永続メモリ、ブラウザ、コードツール、定期ジョブ、WhatsApp・Telegram・Slack・Discordなどのチャット連携。",
          "P2Pネットワーク、スキルマーケットプレイス、ウォレット機能は任意。ドキュメントは既定の外向き接続をすべてオフスイッチ付きで一覧化。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Bitterbotの入手",
        anchor: "get-it"
      },
      {
        label: "Bitterbotの導入手順",
        anchor: "setup"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is"
      },
      {
        label: "モデルとローカル設定",
        anchor: "local-setup"
      },
      {
        label: "プライバシーと制限",
        anchor: "privacy"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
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
            text: "Bitterbotは、メモリを自分のディスクに保持し、Web画面とチャットアプリで使えるオープンソースの個人用AIエージェントです。"
          },
          {
            type: "plain-terms",
            text: "インストールスクリプトかDockerを実行してセットアップウィザードを終え、モデル（クラウド、またはOllamaやvLLMでローカル）を選べば、ブラウザやチャットアプリからエージェントと話せます。"
          }
        ],
        items: [
          "導入方法：macOS（Apple siliconとIntel）とLinux（x64とarm64）向けのワンライナースクリプト、Windowsでは WSL2 内にインストールするPowerShellスクリプト、npm、Docker Compose。",
          "モデルの調達先：READMEによると、セットアップではAnthropic、OpenAI、Google Gemini、OpenRouter、そのほかBedrockやTogetherなど。OllamaまたはvLLMならローカルモデル。",
          "機能：会話の合間に整理されるメモリ（「Dream Engine」）、昇格前にテストされる学習済みスキル、ブラウザ、コードツール、定期ジョブ、MCPコネクター。",
          "ネットワーク：ドキュメントは既定の外向き接続をすべて挙げており、6時間ごとの更新確認や、P2Pメッシュに参加した場合のスキル告知と匿名の利用量集計が含まれます。それぞれにオフスイッチがあります。",
          "バージョン1.19.0は2026年12月23日に公開され、コードの変更は2027年1月1日まで続いています。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では使用していません。リポジトリ、ドキュメント、リリースファイルを2027年1月1日に確認してまとめています。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bitterbotの入手方法",
        content: [
          "**macOSとLinuxではGitHubリリースページのワンライナーのインストールスクリプトを実行するか、各リリースに添付されたDocker Composeファイルでサーバーにホストします。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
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
        note: "リリースには、macOS（Apple siliconとIntel）とLinux（x64とarm64）向けの署名付きtarball、`install.sh`、`install.ps1`、`docker-compose.yml`が含まれます。WindowsはWSL2経由のみの対応で、READMEはネイティブのデスクトップシェルを実験的としています。制限事項のページによると、バイナリはAppleのノータライズもAuthenticode署名もされておらず、整合性はminisign、SHA-256、GitHubの証明に依拠します。固定のハードウェア最小要件は示されておらず、モデルの重みやブラウザ自動化には追加ダウンロードが必要になることがあります。"
      },
      setup: {
        id: "setup",
        title: "Bitterbotの導入手順",
        content: [
          "**順序は[README](https://github.com/Bitterbot-AI/bitterbot-desktop)とプロジェクトのドキュメントに沿っています。**"
        ],
        numberedItems: [
          "macOSかLinuxでは`curl -fsSL https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest/download/install.sh | bash`を実行します。WindowsではWSL2内に導入するPowerShellインストーラーを使います。",
          "ローカルモデルを使う場合はOllamaを入れ、コンテキスト16,384トークンに対応するモデルを取得します（例：`ollama pull qwen3:4b`）。",
          "ウィザードで「Run a local model」を選ぶか、クラウド提供元のキーを入力します。",
          "P2Pネットワークの確認が出たら判断します。拒否するとLocal-only設定になります。",
          "http://127.0.0.1:19001 でControl UIを開き、最初のメッセージを送ります。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**プロジェクトの再開。** READMEの例：「What did we decide last time, what’s still open, and what should I work on next?」",
          "**ファイルの確認。** 「Read this CSV, check the totals, and write a report explaining the discrepancies.」",
          "**定期作業。** 毎週金曜に未完了タスクの要約をTelegramに送るよう依頼します。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Bitterbot"
        ],
        rows: [
          {
            "項目": "バージョン",
            Bitterbot: "1.19.0"
          },
          {
            "項目": "最終更新",
            Bitterbot: "2027年1月1日"
          },
          {
            "項目": "ライセンス",
            Bitterbot: "MIT"
          },
          {
            "項目": "対応環境",
            Bitterbot: "macOS、Linux、Windows（WSL2）、Docker"
          },
          {
            "項目": "ローカルモデル",
            Bitterbot: "Ollama・vLLM（ローカル）またはクラウドプロバイダー"
          },
          {
            "項目": "料金",
            Bitterbot: "無料"
          },
          {
            "項目": "運営会社",
            Bitterbot: "Bitterbot AI（住所・国は確認できず）"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Bitterbotができること",
        content: [
          "**Bitterbotは、自分のPC上でゲートウェイを動かし、そこからブラウザ画面、チャットアプリ連携、定期ジョブを提供する個人用AIエージェントです。** READMEによると、メモリ、アイデンティティ、スキルはディスク上のファイルとSQLiteに置かれ、「Dream Engine」が会話の合間にメモリを整理します。",
          "READMEには、生成したスキルを保留したタスクでテストし、悪化すればロールバックする仕組みや、他の人とそのエージェントと空間を共有する任意の「Circles」も書かれています。チャット連携にはWhatsApp、Telegram、Discord、Slack、Signal、メールがあります。実験的なウォレット、スキルマーケットプレイス、A2A機能は任意で、READMEはマーケットプレイスが初期段階であり、決済機能は第三者の監査を受けていないと述べています。"
        ]
      },
      details: {
        id: "local-setup",
        title: "モデルとローカル設定",
        content: [
          "**インストールスクリプトを実行し、ウィザードで「Run a local model」を選ぶかクラウドのキーを入力して、http://127.0.0.1:19001 のControl UIを開きます。**"
        ],
        columns: [
          "モデルの調達先",
          "資料の記載"
        ],
        rows: [
          {
            "モデルの調達先": "Ollama（ローカル）",
            "資料の記載": "セットアップで「Run a local model」を選択。取得済みモデル（コンテキスト16,384トークン分）、キー不要"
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
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**ドキュメントによると、Bitterbotはメモリ、アイデンティティ、スキルをディスク上のファイルに保持し、既定の外向き接続はすべてオフスイッチ付きで一覧化されています。ドキュメントは「テレメトリなし」とは主張しないとも述べています。**"
        ],
        items: [
          "READMEによると、クラウドのモデルプロバイダーには送信したプロンプトと呼び出したメモリが渡ります。ローカル推論ならモデル処理は自分のPC上にとどまりますが、ブラウザ操作、接続したサービス、有効にしたネットワーク機能は外向きの通信を行うことがあります。",
          "ネットワークのページには、ゲートウェイ起動時と6時間ごとの更新確認、OpenRouterからのモデル価格の取得、P2Pメッシュのブートストラップなどが載っています。セットアップの同意を断るとLocal-onlyプリセットが適用され、メッシュ、更新確認、モデル検出、circlesのメールボックス、価格更新がオフになると書かれています。",
          "ドキュメントによると、P2Pメッシュに参加すると、スキルの告知、評価スコア、census ping、エージェントの最上位の好奇心の問いのテキスト（統合サイクルごとに最大1回）、経験スコアが共有されます。利用量レポートのページには、モデルごとの匿名のトークン数が加わり、既定でオンですがオフにできると書かれています。",
          "ウェブサイトのプライバシーポリシーは、会話、記憶、データはローカルで処理・保存され、P2Pへの参加で共有されるのはネットワーク運用に必要な情報のみで、私的な会話や個人ファイルは含まれないと述べています。住所や準拠法の記載はありません。",
          "READMEは、決済機能が第三者の監査を受けていないと述べ、制限事項のページは、リリースのバイナリはOSの署名がないと述べています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**sudoでnpmインストールする。** READMEは使わないよう明記しています。`EACCES`が出たらインストールスクリプトを使います。",
          "**コンテキストが小さいモデルを使う。** Ollamaのガイドは16,384トークン分を求めています。",
          "**共有内容を読まずにP2Pに参加する。** エージェントの最上位の好奇心の質問文も含まれます。",
          "**Circleからの削除を失効と考える。** 制限事項によると、各メンバーが適用するまで他の人の投稿は読まれ得ます。",
          "**ウォレットを完成品のように入金する。** 実験段階で実際のお金を扱い、第三者監査は受けていません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Bitterbotと代替候補",
        content: [
          "こちらもセルフホストできる個人用エージェントやエージェント向けメモリツールです。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "料金"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Bitterbotは無料ですか？",
            a: "コードはMITライセンスで無料です。クラウドのモデルプロバイダーの料金は別で、ウォレット、マーケットプレイス、決済機能は任意です。"
          },
          {
            q: "どのチャットアプリに対応していますか？",
            a: "ドキュメントにはWhatsApp、Telegram、Discord、Slack、Signal、メール、Twitch、X、内蔵のWebChat画面が挙がっています。LINEについては記載がありません。"
          },
          {
            q: "Windowsで動きますか？",
            a: "WSL2かDocker Desktop経由で動きます。制限事項のページは、ネイティブWindowsはサポート対象のゲートウェイホストではなく、ネイティブのデスクトップシェルは実験的だと述べています。"
          },
          {
            q: "MCPに対応していますか？",
            a: "はい。ドキュメントにはMCPサーバーの接続方法があり、変更はレビューキューで承認を待つとされています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Bitterbotは、ターミナルに慣れていて、長期記憶、学習スキル、チャットアプリ連携、OllamaやvLLMによるローカルモデルの経路を備えたセルフホスト型の個人用エージェントを求める人に向きます。",
          "導入前に知っておきたい点：プロジェクト自身の制限事項ページによると、バイナリはOSの署名がなく、WindowsではWSL2が必要です。P2Pと利用状況の報告は設定時に明確な判断が必要で、数日おきにリリースがあり、プライバシーポリシーには住所や国の記載がありません。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — 機能、導入方法、モデル。",
          "[ネットワーク接続のページ](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — 既定の外向き接続すべて。",
          "[制限事項のページ](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — 導入、プラットフォーム、署名の制限。",
          "[プライバシーポリシー](https://about.bitterbot.ai/legal?tab=privacy) — ローカルデータとP2Pに関するサイトの方針。",
          "[リリース](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — バージョン1.19.0とインストールファイル。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[QwenPawレビュー](/ja/power-local-llm/qwenpaw-review) — 内蔵のローカルランタイムを持つ個人アシスタント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Bitterbotがローカルモデルに使えるランタイム。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    },
    originalSource: "https://github.com/Bitterbot-AI/bitterbot-desktop"
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/bitterbot-review-hero-zh.webp",
    title: "Bitterbot 评测：事实变化时会更新的代理记忆",
    seoTitle: "Bitterbot 评测：会更新事实的代理记忆",
    intro: "Bitterbot 是一款开源的个人 AI 智能体，运行在你自己的电脑或服务器上。它能跨对话保留记忆，通过浏览器、代码工具以及 Telegram、WhatsApp 等聊天应用工作，并可通过 Ollama 或 vLLM 在本地运行模型。本评测涵盖安装方式、模型来源、网络连接和替代方案。",
    metaDescription: "Bitterbot 是免费的 MIT 许可个人代理，记忆会强化反复提到的事实并替换过时内容。本文介绍 Ollama 安装、联网情况和替代方案。",
    twitterDescription: "在自己机器上运行的免费 MIT 代理，记忆保持最新。Ollama 或 vLLM 安装、网络连接与替代方案。",
    audience: "习惯使用终端、希望拥有带长期记忆、聊天应用渠道并可在本地运行模型的自托管个人智能体的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "bitterbot review",
    targetKeywords: [
      "bitterbot 评测",
      "bitterbot ai 智能体",
      "bitterbot desktop",
      "自托管个人 ai 智能体 记忆",
      "bitterbot ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据其 README，Bitterbot 维护一份关键事实台账：重复提到的信息会加强，被你否定的认知会被替换，同时保留历史。** 它是 MIT 许可的个人 AI 代理，运行在你自己的电脑或服务器上，可通过 Ollama 或 vLLM 使用本地模型，也支持云端提供商。软件免费，云端模型费用另计。",
    quickAnswerTop: {
      zh: {
        question: "Bitterbot 能运行本地模型吗？",
        answer: "可以。README 说明可通过 Ollama 或 vLLM 运行完全本地的模型，文档中各有一页设置说明。设置过程中还提供 Anthropic、OpenAI、Google、OpenRouter 等云端提供商。引导式安装提供 \"Run a local model\" 选项。据 README，它的记忆还会强化重复提到的事实，并替换被否定的内容。",
        bullets: [
          "免费的 MIT 软件：macOS 和 Linux 用一行脚本安装，Windows 通过 WSL2，或使用 Docker。",
          "持久记忆、浏览器、代码工具、定时任务，以及 WhatsApp、Telegram、Slack、Discord 等聊天渠道。",
          "P2P 网络、技能市场和钱包功能均为可选；文档列出每一个默认的对外连接及其关闭开关。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Bitterbot",
        anchor: "get-it"
      },
      {
        label: "如何安装和设置 Bitterbot",
        anchor: "setup"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is"
      },
      {
        label: "模型与本地设置",
        anchor: "local-setup"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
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
            text: "Bitterbot 是一款开源的个人 AI 智能体，把记忆保存在你自己的磁盘上，通过网页界面和聊天应用使用。"
          },
          {
            type: "plain-terms",
            text: "运行安装脚本或 Docker，完成设置向导，选择模型（云端，或通过 Ollama、vLLM 使用本地模型），然后在浏览器或聊天应用中与智能体对话。"
          }
        ],
        items: [
          "安装方式：面向 macOS（Apple 芯片和 Intel）和 Linux（x64 与 arm64）的一行脚本，在 Windows 上于 WSL2 内安装的 PowerShell 脚本，以及 npm 和 Docker Compose。",
          "模型来源：据 README，设置时提供 Anthropic、OpenAI、Google Gemini 和 OpenRouter，另有 Bedrock、Together 等；也可通过 Ollama 或 vLLM 使用本地模型。",
          "功能：在对话之间整合的记忆（“Dream Engine”）、晋升前先经过测试的学习技能、浏览器、代码工具、定时任务和 MCP 连接器。",
          "网络：文档列出每个默认的对外连接，包括每六小时一次的更新检查；若加入 P2P 网络，还有技能公告和匿名用量汇总；每一项都有关闭开关。",
          "1.19.0 版本发布于 2026 年 12 月 23 日，代码变更持续到 2027 年 1 月 1 日。"
        ],
        callouts: [
          {
            type: "note",
            text: "我们未实际上手使用。本文依据代码库、文档和发布文件（2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "如何获取 Bitterbot",
        content: [
          "**在 macOS 或 Linux 上运行 GitHub 发布页提供的一行安装脚本，或用每个版本附带的 Docker Compose 文件部署到服务器。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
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
        note: "发布文件包括面向 macOS（Apple 芯片和 Intel）与 Linux（x64 和 arm64）的签名 tarball、`install.sh`、`install.ps1` 和 `docker-compose.yml`。Windows 仅通过 WSL2 支持，README 称原生桌面外壳仍属实验性。限制说明页称这些二进制文件未经 Apple 公证，也没有 Authenticode 签名，完整性依靠 minisign、SHA-256 和 GitHub 构建证明。没有给出固定的硬件最低要求；模型权重和浏览器自动化可能需要额外下载。"
      },
      setup: {
        id: "setup",
        title: "如何安装和设置 Bitterbot",
        content: [
          "**步骤依据 [README](https://github.com/Bitterbot-AI/bitterbot-desktop) 和项目文档。**"
        ],
        numberedItems: [
          "在 macOS 或 Linux 上运行 `curl -fsSL https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest/download/install.sh | bash`。Windows 使用 PowerShell 安装脚本，安装到 WSL2 中。",
          "使用本地模型时安装 Ollama，并下载支持 16,384 上下文 token 的模型，例如 `ollama pull qwen3:4b`。",
          "在向导中选择 \"Run a local model\"，或填写云端提供商的密钥。",
          "被询问时决定是否加入 P2P 网络。拒绝即启用仅本地预设。",
          "打开 http://127.0.0.1:19001 的 Control UI，发送第一条消息。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**接着做项目。** README 示例：\"What did we decide last time, what’s still open, and what should I work on next?\"",
          "**核对文件。** \"Read this CSV, check the totals, and write a report explaining the discrepancies.\"",
          "**周期性工作。** 让它每周五把未完成任务摘要发到 Telegram。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Bitterbot"
        ],
        rows: [
          {
            "项目": "版本",
            Bitterbot: "1.19.0"
          },
          {
            "项目": "最后更新",
            Bitterbot: "2027年1月1日"
          },
          {
            "项目": "许可证",
            Bitterbot: "MIT"
          },
          {
            "项目": "平台",
            Bitterbot: "macOS、Linux、Windows（WSL2）；Docker"
          },
          {
            "项目": "本地模型",
            Bitterbot: "Ollama、vLLM（本地）或云端提供商"
          },
          {
            "项目": "价格",
            Bitterbot: "免费"
          },
          {
            "项目": "公司",
            Bitterbot: "Bitterbot AI（未找到地址或国家）"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Bitterbot 能做什么",
        content: [
          "**Bitterbot 是一款个人 AI 智能体，在你的电脑上运行一个网关，并由它提供浏览器界面、聊天应用渠道和定时任务。** 据 README，记忆、身份和技能以文件和 SQLite 形式保存在你的磁盘上，“Dream Engine”会在对话之间整合记忆。",
          "README 还介绍了：生成的技能会用保留的任务测试，变差则回滚；以及可选的“Circles”，用于与其他人及其智能体共享空间。聊天渠道包括 WhatsApp、Telegram、Discord、Slack、Signal 和电子邮件。实验性的钱包、技能市场和 A2A 功能均为可选，README 称市场尚处早期，支付功能没有经过第三方审计。"
        ]
      },
      details: {
        id: "local-setup",
        title: "模型与本地设置",
        content: [
          "**运行安装脚本，在向导中选择 \"Run a local model\" 或填写云端密钥，然后打开 http://127.0.0.1:19001 的 Control UI。**"
        ],
        columns: [
          "模型来源",
          "资料中的说明"
        ],
        rows: [
          {
            "模型来源": "Ollama（本地）",
            "资料中的说明": "引导安装选 \"Run a local model\"，使用已下载模型（支持 16,384 上下文 token），无需密钥"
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
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**据其文档，Bitterbot 把记忆、身份和技能保存在你磁盘上的文件中，每个默认的对外连接都列出了关闭开关；文档还说明它并不宣称“没有遥测”。**"
        ],
        items: [
          "README 称，云端模型提供商会收到发给它们的提示词和调取的记忆；本地推理让模型处理留在你的电脑上；而浏览器活动、已连接的服务和启用的网络功能仍可能发起对外请求。",
          "网络页面列出的连接包括：网关启动时及每六小时一次的更新检查、来自 OpenRouter 的实时模型价格，以及 P2P 网络引导。页面称，在设置中拒绝同意会套用 Local-only 预设，关闭 P2P 网络、更新检查、模型发现、circles 邮箱和价格刷新。",
          "据文档，加入 P2P 网络会共享技能公告、信誉评分、普查 ping、智能体最主要的好奇问题文本（每个整合周期最多一次）以及经验评分。用量报告页面另有按模型统计的匿名 token 数，页面称默认开启，可以关闭。",
          "官网的隐私政策称，对话、记忆和数据在本地处理和存储，参与 P2P 只共享网络运行所需的信息，绝不包含私人对话或个人文件。政策没有给出地址或适用法律。",
          "README 称支付功能没有经过第三方审计，限制说明页称发布版二进制文件没有操作系统签名。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**用 sudo 做 npm 安装。** README 明确要求不要这样做；出现 `EACCES` 时用安装脚本。",
          "**模型上下文太小。** Ollama 指南要求支持 16,384 token。",
          "**未看清共享内容就加入 P2P。** 其中包括代理首要好奇问题的文本。",
          "**把移出 Circle 当作撤销权限。** 限制说明称，在每位成员应用之前，他们发的内容仍可能被读到。",
          "**像对成熟产品一样给钱包充值。** 它是实验性功能，涉及真实资金，未经第三方审计。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Bitterbot 与同类工具",
        content: [
          "这些同样是可自托管的个人智能体和智能体记忆工具。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Bitterbot 免费吗？",
            a: "代码采用 MIT 许可证，免费。云端模型提供商另行计费；钱包、市场和支付功能均为可选。"
          },
          {
            q: "支持哪些聊天应用？",
            a: "文档列出 WhatsApp、Telegram、Discord、Slack、Signal、电子邮件、Twitch、X，以及内置的 WebChat 界面。"
          },
          {
            q: "能在 Windows 上运行吗？",
            a: "可通过 WSL2 或 Docker Desktop。限制说明页称原生 Windows 不是受支持的网关主机，原生桌面外壳仍属实验性。"
          },
          {
            q: "支持 MCP 吗？",
            a: "支持。文档介绍了如何连接 MCP 服务器，会产生变更的操作需在审核队列中等待你批准。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Bitterbot 适合习惯使用终端、想要自托管个人智能体的用户：它有长期记忆、学习技能、聊天应用渠道，并可通过 Ollama 或 vLLM 使用本地模型。",
          "安装前值得了解：据项目自己的限制说明页，二进制文件没有操作系统签名，Windows 需要 WSL2；P2P 和使用情况上报需要在安装时明确决定；几天就有新版本；隐私政策未写明地址或国家。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — 功能、安装方式和模型。",
          "[网络连接页面](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — 每个默认的对外连接。",
          "[限制说明页](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — 安装、平台和签名方面的限制。",
          "[隐私政策](https://about.bitterbot.ai/legal?tab=privacy) — 官网关于本地数据和 P2P 的政策。",
          "[发布页](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — 1.19.0 版本和安装文件。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[QwenPaw 评测](/zh/power-local-llm/qwenpaw-review) — 带内置本地运行时的个人助手。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Bitterbot 可用于本地模型的运行时。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    },
    originalSource: "https://github.com/Bitterbot-AI/bitterbot-desktop"
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/bitterbot-review-hero-pt.webp",
    title: "Análise do Bitterbot: memória de agente que se atualiza",
    seoTitle: "Análise do Bitterbot: memória que atualiza os fatos",
    intro: "O Bitterbot é um agente de IA pessoal de código aberto que roda no seu próprio computador ou servidor. Ele mantém memória entre conversas, trabalha por meio de navegador, ferramentas de código e apps de chat como Telegram e WhatsApp, e pode executar modelos localmente com Ollama ou vLLM. Esta análise cobre instalação, origem dos modelos, conexões de rede e alternativas.",
    metaDescription: "O Bitterbot é um agente MIT gratuito cuja memória reforça fatos repetidos e substitui os desatualizados. Ollama, rede e alternativas.",
    twitterDescription: "Um agente MIT gratuito na sua máquina com memória sempre em dia. Instalação com Ollama ou vLLM, conexões de rede e alternativas.",
    audience: "Pessoas à vontade com o terminal que querem um agente pessoal autohospedado com memória de longo prazo, canais de apps de chat e a opção de executar modelos localmente.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "bitterbot review",
    targetKeywords: [
      "análise bitterbot",
      "bitterbot agente ia",
      "bitterbot desktop",
      "agente ia pessoal autohospedado com memória",
      "bitterbot ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Segundo o README, o Bitterbot mantém um registro de fatos principais: o que você repete se fortalece e a crença contradita é substituída, com o histórico preservado.** É um agente de IA pessoal sob licença MIT que roda na sua máquina ou servidor e usa modelos locais via Ollama ou vLLM, além de provedores na nuvem. O software é gratuito; provedores na nuvem cobram à parte.",
    quickAnswerTop: {
      pt: {
        question: "O Bitterbot consegue executar modelos locais?",
        answer: "Sim. O README diz que é possível executar modelos totalmente locais com Ollama ou vLLM, e a documentação tem uma página de configuração para cada um. Durante a configuração são oferecidos provedores na nuvem como Anthropic, OpenAI, Google e OpenRouter. O assistente de instalação oferece a opção \"Run a local model\". Segundo o README, a memória também reforça fatos repetidos e substitui os contraditos.",
        bullets: [
          "Software MIT gratuito, instalado com um script de uma linha no macOS e no Linux, com WSL2 no Windows ou com Docker.",
          "Memória persistente, navegador, ferramentas de código, tarefas agendadas e canais de chat como WhatsApp, Telegram, Slack e Discord.",
          "Rede P2P, marketplace de skills e recursos de carteira são opcionais; a documentação lista cada conexão de saída padrão com seu interruptor."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Bitterbot",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Bitterbot",
        anchor: "setup"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is"
      },
      {
        label: "Modelos e configuração local",
        anchor: "local-setup"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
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
            text: "O Bitterbot é um agente de IA pessoal de código aberto que guarda a memória no seu próprio disco e funciona por uma interface web e apps de chat."
          },
          {
            type: "plain-terms",
            text: "Você executa o script de instalação ou o Docker, conclui o assistente de configuração, escolhe um modelo (na nuvem, ou local com Ollama ou vLLM) e conversa com o agente no navegador ou em um app de chat."
          }
        ],
        items: [
          "Opções de instalação: um script de uma linha para macOS (Apple silicon e Intel) e Linux (x64 e arm64), um script PowerShell que instala dentro do WSL2 no Windows, npm e Docker Compose.",
          "Origem dos modelos: segundo o README, Anthropic, OpenAI, Google Gemini e OpenRouter na configuração, além de Bedrock, Together e outros, ou modelos locais com Ollama ou vLLM.",
          "Recursos: memória consolidada entre as conversas (o «Dream Engine»), skills aprendidas que são testadas antes de serem promovidas, navegador, ferramentas de código, tarefas agendadas e conectores MCP.",
          "Rede: a documentação lista cada conexão de saída padrão, incluindo uma verificação de atualizações a cada seis horas e, se você entrar na malha P2P, anúncios de skills e totais de uso anônimos; cada uma tem seu interruptor.",
          "A versão 1.19.0 foi lançada em 23 de dezembro de 2026, e as alterações de código seguiram até 1º de janeiro de 2027."
        ],
        callouts: [
          {
            type: "note",
            text: "Não foi usado na prática por nós. A análise se baseia no repositório, na documentação e nos arquivos de versão, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Bitterbot",
        content: [
          "**Execute o script de instalação de uma linha da página de versões do GitHub no macOS ou no Linux, ou inicie o arquivo Docker Compose anexado a cada versão para hospedá-lo em um servidor.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[bitterbot.ai](https://bitterbot.ai/)"
          },
          {
            Item: "Página de download",
            Link: "[Versões no GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest)"
          },
          {
            Item: "Código-fonte",
            Link: "[Bitterbot no GitHub](https://github.com/Bitterbot-AI/bitterbot-desktop)"
          },
          {
            Item: "Documentação",
            Link: "[Documentação do Bitterbot](https://github.com/Bitterbot-AI/bitterbot-desktop/tree/main/docs)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade](https://about.bitterbot.ai/legal?tab=privacy)"
          }
        ],
        note: "Os arquivos da versão são tarballs assinados para macOS (Apple silicon e Intel) e Linux (x64 e arm64), `install.sh`, `install.ps1` e um `docker-compose.yml`. O Windows só é suportado via WSL2, e o README chama de experimental o shell de desktop nativo. A página de limitações diz que os binários não são notarizados pela Apple nem assinados com Authenticode e que a integridade se apoia em minisign, SHA-256 e atestações do GitHub. Não há mínimo fixo de hardware; pesos de modelos e automação do navegador podem exigir downloads extras."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Bitterbot",
        content: [
          "**A ordem segue o [README](https://github.com/Bitterbot-AI/bitterbot-desktop) e a documentação do projeto.**"
        ],
        numberedItems: [
          "No macOS ou Linux, execute `curl -fsSL https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest/download/install.sh | bash`. No Windows, use o instalador do PowerShell, que instala dentro do WSL2.",
          "Para um modelo local, instale o Ollama e baixe um modelo com espaço para 16.384 tokens de contexto, por exemplo `ollama pull qwen3:4b`.",
          "No assistente, escolha \"Run a local model\" ou informe a chave de um provedor na nuvem.",
          "Decida sobre a rede P2P quando perguntado. Recusar aplica o modo somente local.",
          "Abra a Control UI em http://127.0.0.1:19001 e envie a primeira mensagem."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Retomar um projeto.** Do README: \"What did we decide last time, what’s still open, and what should I work on next?\"",
          "**Conferir um arquivo.** \"Read this CSV, check the totals, and write a report explaining the discrepancies.\"",
          "**Trabalho recorrente.** Peça toda sexta um resumo das tarefas abertas pelo Telegram."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Bitterbot"
        ],
        rows: [
          {
            Atributo: "Versão",
            Bitterbot: "1.19.0"
          },
          {
            Atributo: "Última atualização",
            Bitterbot: "1º de janeiro de 2027"
          },
          {
            Atributo: "Licença",
            Bitterbot: "MIT"
          },
          {
            Atributo: "Plataforma",
            Bitterbot: "macOS, Linux, Windows (WSL2); Docker"
          },
          {
            Atributo: "Modelos locais",
            Bitterbot: "Ollama, vLLM (local) ou provedores na nuvem"
          },
          {
            Atributo: "Preço",
            Bitterbot: "Grátis"
          },
          {
            Atributo: "Empresa",
            Bitterbot: "Bitterbot AI (nenhum endereço ou país encontrado)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "O que o Bitterbot faz",
        content: [
          "**O Bitterbot é um agente de IA pessoal que executa um gateway no seu computador e serve a partir dele uma interface de navegador, canais de apps de chat e tarefas agendadas.** Segundo o README, memória, identidade e skills ficam em arquivos e SQLite no seu disco, e um «Dream Engine» consolida a memória entre as conversas.",
          "O README também descreve skills que são geradas, testadas em tarefas reservadas e revertidas se piorarem, além de «Circles» opcionais para compartilhar um espaço com outras pessoas e seus agentes. Os canais de chat incluem WhatsApp, Telegram, Discord, Slack, Signal e e-mail. Uma carteira experimental, um marketplace de skills e recursos A2A são opcionais, e o README diz que o marketplace é incipiente e que a funcionalidade de pagamentos não passou por auditoria de terceiros."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelos e configuração local",
        content: [
          "**Execute o script de instalação, escolha \"Run a local model\" no assistente ou informe uma chave de nuvem e abra a Control UI em http://127.0.0.1:19001.**"
        ],
        columns: [
          "Fonte de modelos",
          "O que as fontes dizem"
        ],
        rows: [
          {
            "Fonte de modelos": "Ollama (local)",
            "O que as fontes dizem": "Assistente: \"Run a local model\" com modelo baixado (16.384 tokens de contexto), sem chave"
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
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo a documentação, o Bitterbot mantém memória, identidade e skills em arquivos no seu disco, e cada conexão de saída padrão é listada com seu interruptor; a documentação também diz que não afirma «sem telemetria».**"
        ],
        items: [
          "O README diz que os provedores de modelos na nuvem recebem os prompts e as lembranças recuperadas enviados a eles, que a inferência local mantém o processamento do modelo no seu computador e que a atividade do navegador, os serviços conectados e os recursos de rede ativados ainda podem fazer requisições de saída.",
          "A página de rede lista conexões como uma verificação de atualizações na inicialização do gateway e a cada seis horas, preços de modelos ao vivo do OpenRouter e o bootstrap da malha P2P. Ela diz que recusar o consentimento na configuração aplica uma predefinição Local-only que desativa a malha, a verificação de atualizações, a descoberta de modelos, a caixa de correio de circles e a atualização de preços.",
          "Entrar na malha P2P compartilha, segundo a documentação, anúncios de skills, pontuações de reputação, pings de censo, o texto da principal pergunta de curiosidade do agente no máximo uma vez por ciclo de consolidação e pontuações de experiência. A página de relatórios de uso acrescenta contagens anônimas de tokens por modelo, que segundo ela vêm ativadas por padrão e podem ser desativadas.",
          "A política de privacidade do site diz que conversas, memórias e dados são processados e armazenados localmente e que a participação no P2P compartilha apenas o necessário ao funcionamento da rede, nunca conversas privadas ou arquivos pessoais. Ela não informa endereço nem lei aplicável.",
          "O README diz que a funcionalidade de pagamentos não passou por auditoria de terceiros, e a página de limitações diz que os binários das versões não são assinados pelo sistema operacional."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Instalar pelo npm com sudo.** O README diz para nunca fazer isso; em caso de `EACCES`, use o script de instalação.",
          "**Modelo com pouco contexto.** O guia do Ollama pede espaço para 16.384 tokens.",
          "**Entrar no P2P sem ler o que é compartilhado.** Inclui o texto da principal pergunta de curiosidade do seu agente.",
          "**Achar que remover de um Circle revoga o acesso.** Segundo as limitações, os outros continuam legíveis até cada membro aplicar a remoção.",
          "**Colocar dinheiro na carteira como em um produto pronto.** Ela é experimental, usa dinheiro real e não passou por auditoria externa."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Bitterbot e as alternativas",
        content: [
          "Estes também são agentes pessoais autohospedados e ferramentas de memória para agentes."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Bitterbot",
            "Escolha se": "Você quer um agente autohospedado com memória de longo prazo, skills aprendidas e canais de chat",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            "Escolha se": "Você quer um assistente pessoal com runtime local integrado e app de desktop",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            "Escolha se": "Você quer um agente pessoal que se aprimora sozinho, com memória persistente",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Escolha se": "Você quer um agente pessoal de código aberto que se conecta a apps de chat",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Letta](/pt/power-local-llm/letta-review)",
            "Escolha se": "Você quer um framework para agentes com memória de longo prazo",
            "Preço": "Plano gratuito"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Bitterbot é gratuito?",
            a: "O código tem licença MIT e é gratuito. Os provedores de modelos na nuvem cobram à parte; carteira, marketplace e pagamentos são opcionais."
          },
          {
            q: "Quais apps de chat ele suporta?",
            a: "A documentação lista WhatsApp, Telegram, Discord, Slack, Signal, e-mail, Twitch, X e uma interface WebChat integrada."
          },
          {
            q: "Roda no Windows?",
            a: "Via WSL2 ou Docker Desktop. A página de limitações diz que o Windows nativo não é um host de gateway suportado e que o shell de desktop nativo é experimental."
          },
          {
            q: "Ele suporta MCP?",
            a: "Sim. A documentação descreve como conectar servidores MCP, com as alterações aguardando sua aprovação em uma fila de revisão."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Bitterbot serve para pessoas à vontade com o terminal que querem um agente pessoal autohospedado com memória de longo prazo, skills aprendidas, canais de apps de chat e um caminho para modelos locais com Ollama ou vLLM.",
          "Vale saber antes de instalar: segundo a própria página de limitações do projeto, os binários não são assinados no nível do sistema e o Windows precisa do WSL2; o P2P e o relatório de uso exigem uma decisão consciente na instalação; saem versões a cada poucos dias; e a política de privacidade não informa endereço nem país."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — recursos, opções de instalação e modelos.",
          "[Página de conexões de rede](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — cada conexão de saída padrão.",
          "[Página de limitações](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — limites de instalação, plataforma e assinatura.",
          "[Política de privacidade](https://about.bitterbot.ai/legal?tab=privacy) — política do site sobre dados locais e P2P.",
          "[Versões](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — versão 1.19.0 e arquivos de instalação."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do QwenPaw](/pt/power-local-llm/qwenpaw-review) — um assistente pessoal com runtime local integrado.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um runtime que o Bitterbot pode usar para modelos locais.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    },
    originalSource: "https://github.com/Bitterbot-AI/bitterbot-desktop"
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/bitterbot-review-hero-ar.webp",
    title: "مراجعة Bitterbot: ذاكرة وكيل تتحدّث عند تغيّر الحقائق",
    seoTitle: "مراجعة Bitterbot: ذاكرة تحدّث الحقائق",
    intro: "Bitterbot وكيل ذكاء اصطناعي شخصي مفتوح المصدر يعمل على جهازك أو خادمك. يحتفظ بالذاكرة بين المحادثات، ويعمل عبر متصفح وأدوات برمجية وتطبيقات دردشة مثل Telegram وWhatsApp، ويمكنه تشغيل النماذج محلياً عبر Ollama أو vLLM. تغطي هذه المراجعة التثبيت ومصادر النماذج واتصالات الشبكة والبدائل.",
    metaDescription: "Bitterbot وكيل شخصي مجاني برخصة MIT تعزّز ذاكرته الحقائق المتكررة وتستبدل القديمة. إعداد Ollama والاتصالات والبدائل.",
    twitterDescription: "وكيل مجاني برخصة MIT على جهازك بذاكرة تبقى محدّثة. الإعداد مع Ollama أو vLLM والاتصالات والبدائل.",
    audience: "من يرتاحون لاستخدام الطرفية ويريدون وكيلاً شخصياً مستضافاً ذاتياً بذاكرة طويلة المدى وقنوات تطبيقات دردشة وخيار تشغيل النماذج محلياً.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "bitterbot review",
    targetKeywords: [
      "مراجعة bitterbot",
      "bitterbot وكيل ذكاء اصطناعي",
      "bitterbot desktop",
      "وكيل ذكاء اصطناعي شخصي مستضاف ذاتياً بذاكرة",
      "bitterbot ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**بحسب README، يحتفظ Bitterbot بسجل للحقائق الأساسية: ما تكرره يقوى، وما تناقضه يُستبدل مع الاحتفاظ بتاريخه.** وهو وكيل ذكاء اصطناعي شخصي برخصة MIT يعمل على جهازك أو خادمك ويستخدم نماذج محلية عبر Ollama أو vLLM إلى جانب المزوّدين السحابيين. البرنامج مجاني، ومزوّدو السحابة يحاسبون بشكل منفصل.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع Bitterbot تشغيل نماذج محلية؟",
        answer: "نعم. يذكر ملف README أنه يمكن تشغيل نماذج محلية بالكامل عبر Ollama أو vLLM، وللتوثيق صفحة إعداد لكل منهما. ويُعرض أثناء الإعداد مزوّدون سحابيون مثل Anthropic وOpenAI وGoogle وOpenRouter. ويعرض الإعداد الموجَّه خيار \"Run a local model\". وبحسب README، تعزّز ذاكرته أيضًا الحقائق المتكررة وتستبدل ما تناقضه.",
        bullets: [
          "برنامج MIT مجاني يُثبَّت بسكربت من سطر واحد على macOS وLinux، أو عبر WSL2 على Windows، أو باستخدام Docker.",
          "ذاكرة دائمة ومتصفح وأدوات برمجية ومهام مجدولة وقنوات دردشة مثل WhatsApp وTelegram وSlack وDiscord.",
          "شبكة P2P وسوق للمهارات وميزات المحفظة كلها اختيارية؛ ويسرد التوثيق كل اتصال صادر افتراضي مع مفتاح إيقافه."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Bitterbot",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Bitterbot",
        anchor: "setup"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل",
        anchor: "what-is"
      },
      {
        label: "النماذج والإعداد المحلي",
        anchor: "local-setup"
      },
      {
        label: "الخصوصية والقيود",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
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
            text: "Bitterbot وكيل ذكاء اصطناعي شخصي مفتوح المصدر يحفظ ذاكرته على قرصك ويعمل عبر واجهة ويب وتطبيقات دردشة."
          },
          {
            type: "plain-terms",
            text: "تشغّل سكربت التثبيت أو Docker، وتُنهي معالج الإعداد، وتختار نموذجاً (سحابياً أو محلياً عبر Ollama أو vLLM)، ثم تتحدث إلى وكيلك في المتصفح أو في تطبيق دردشة."
          }
        ],
        items: [
          "خيارات التثبيت: سكربت من سطر واحد لنظامي macOS (Apple silicon وIntel) وLinux (x64 وarm64)، وسكربت PowerShell يثبّت داخل WSL2 على Windows، وnpm وDocker Compose.",
          "مصادر النماذج: بحسب README تُعرض عند الإعداد Anthropic وOpenAI وGoogle Gemini وOpenRouter، إضافة إلى Bedrock وTogether وغيرها، أو نماذج محلية عبر Ollama أو vLLM.",
          "الميزات: ذاكرة تُدمج بين المحادثات («Dream Engine»)، ومهارات متعلَّمة تُختبر قبل ترقيتها، ومتصفح وأدوات برمجية ومهام مجدولة وموصلات MCP.",
          "الشبكة: يسرد التوثيق كل اتصال صادر افتراضي، ومنها فحص تحديثات كل ست ساعات، وإن انضممت إلى شبكة P2P فإعلانات المهارات وإجماليات استخدام مجهولة؛ ولكل منها مفتاح إيقاف.",
          "صدر الإصدار 1.19.0 في 23 ديسمبر 2026، واستمرت تغييرات الشيفرة حتى 1 يناير 2027."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عمليًا. تستند المراجعة إلى المستودع والوثائق وملفات الإصدار، وقد قُرئت في 1 يناير 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Bitterbot",
        content: [
          "**شغّل سكربت التثبيت من سطر واحد المتاح في صفحة الإصدارات على GitHub في macOS أو Linux، أو شغّل ملف Docker Compose المرفق بكل إصدار لاستضافته على خادم.**"
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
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
        note: "ملفات الإصدار هي حزم tarball موقّعة لنظامي macOS (Apple silicon وIntel) وLinux (x64 وarm64)، إضافة إلى `install.sh` و`install.ps1` وملف `docker-compose.yml`. يُدعم Windows عبر WSL2 فقط، ويصف README غلاف سطح المكتب الأصلي بأنه تجريبي. وتذكر صفحة القيود أن الملفات التنفيذية غير موثّقة لدى Apple ولا موقّعة بـ Authenticode، وأن سلامتها تعتمد على minisign وSHA-256 وإثباتات GitHub. لا يُذكر حد أدنى ثابت للعتاد؛ وقد تحتاج أوزان النماذج وأتمتة المتصفح إلى تنزيلات إضافية."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Bitterbot",
        content: [
          "**يتبع الترتيب ملف [README](https://github.com/Bitterbot-AI/bitterbot-desktop) ووثائق المشروع.**"
        ],
        numberedItems: [
          "على macOS أو Linux نفّذ `curl -fsSL https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest/download/install.sh | bash`. وعلى Windows استخدم مثبّت PowerShell الذي يثبّت داخل WSL2.",
          "لنموذج محلي ثبّت Ollama ونزّل نموذجًا يتسع لـ 16,384 رمز سياق، مثل `ollama pull qwen3:4b`.",
          "اختر في المعالج \"Run a local model\" أو أدخل مفتاح مزوّد سحابي.",
          "قرّر بشأن شبكة P2P عند سؤالك. الرفض يطبّق الإعداد المحلي فقط.",
          "افتح Control UI على http://127.0.0.1:19001 وأرسل رسالة أولى."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**متابعة مشروع.** من README: ‏\"What did we decide last time, what’s still open, and what should I work on next?\"",
          "**فحص ملف.** ‏\"Read this CSV, check the totals, and write a report explaining the discrepancies.\"",
          "**عمل دوري.** اطلب كل جمعة ملخصًا بالمهام المفتوحة على Telegram."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Bitterbot"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Bitterbot: "1.19.0"
          },
          {
            "البند": "آخر تحديث",
            Bitterbot: "1 يناير 2027"
          },
          {
            "البند": "الرخصة",
            Bitterbot: "MIT"
          },
          {
            "البند": "المنصة",
            Bitterbot: "macOS وLinux وWindows (WSL2)؛ Docker"
          },
          {
            "البند": "النماذج المحلية",
            Bitterbot: "Ollama وvLLM (محلي) أو مزوّدون سحابيون"
          },
          {
            "البند": "السعر",
            Bitterbot: "مجاني"
          },
          {
            "البند": "الشركة",
            Bitterbot: "Bitterbot AI (لم يُعثر على عنوان أو دولة)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "ماذا يفعل Bitterbot",
        content: [
          "**Bitterbot وكيل ذكاء اصطناعي شخصي يشغّل بوابة (gateway) على جهازك، ويقدّم منها واجهة متصفح وقنوات تطبيقات دردشة ومهاماً مجدولة.** بحسب README، تعيش الذاكرة والهوية والمهارات في ملفات وقاعدة SQLite على قرصك، ويدمج «Dream Engine» الذاكرة بين المحادثات.",
          "ويصف README أيضاً مهارات تُولَّد وتُختبر على مهام محجوزة وتُسترجع إن ساء أداؤها، و«Circles» اختيارية لمشاركة مساحة مع آخرين ووكلائهم. وتشمل قنوات الدردشة WhatsApp وTelegram وDiscord وSlack وSignal والبريد الإلكتروني. والمحفظة التجريبية وسوق المهارات وميزات A2A كلها اختيارية، ويقول README إن السوق في مرحلة مبكرة وإن وظيفة المدفوعات لم تخضع لتدقيق من طرف ثالث."
        ]
      },
      details: {
        id: "local-setup",
        title: "النماذج والإعداد المحلي",
        content: [
          "**شغّل سكربت التثبيت، ثم اختر \"Run a local model\" في المعالج أو أدخل مفتاحًا سحابيًا، وافتح Control UI على http://127.0.0.1:19001.**"
        ],
        columns: [
          "مصدر النموذج",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "مصدر النموذج": "Ollama (محلي)",
            "ما تقوله المصادر": "في الإعداد: \"Run a local model\" بنموذج منزَّل (يتسع لـ 16,384 رمز سياق) دون مفتاح"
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
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**بحسب توثيقه، يحفظ Bitterbot الذاكرة والهوية والمهارات في ملفات على قرصك، ويُسرد كل اتصال صادر افتراضي مع مفتاح إيقافه؛ ويقول التوثيق أيضاً إنه لا يدّعي «غياب القياس عن بُعد».**"
        ],
        items: [
          "يقول README إن مزوّدي النماذج السحابيين يتلقون الأوامر والذكريات المسترجعة التي تُرسل إليهم، وإن الاستدلال المحلي يُبقي معالجة النموذج على جهازك، وإن نشاط المتصفح والخدمات المتصلة وميزات الشبكة المفعّلة قد تُجري مع ذلك طلبات صادرة.",
          "تسرد صفحة الشبكة اتصالات منها فحص التحديثات عند بدء البوابة وكل ست ساعات، وأسعار النماذج الحية من OpenRouter، وتمهيد شبكة P2P. وتقول إن رفض الموافقة عند الإعداد يطبّق إعداداً مسبقاً باسم Local-only يوقف الشبكة وفحص التحديثات واكتشاف النماذج وصندوق بريد circles وتحديث الأسعار.",
          "الانضمام إلى شبكة P2P يشارك، بحسب التوثيق، إعلانات المهارات ودرجات السمعة ونبضات الإحصاء ونص أهم سؤال فضول لدى الوكيل مرة واحدة على الأكثر في كل دورة دمج ودرجات الخبرة. وتضيف صفحة تقارير الاستخدام أعداد رموز (tokens) مجهولة لكل نموذج، وتقول إنها مفعّلة افتراضياً ويمكن إيقافها.",
          "تقول سياسة الخصوصية في الموقع إن المحادثات والذكريات والبيانات تُعالج وتُخزَّن محلياً، وإن المشاركة في P2P لا تشارك إلا ما يتطلبه تشغيل الشبكة، ولا تشمل أبداً المحادثات الخاصة أو الملفات الشخصية. ولا تذكر عنواناً ولا قانوناً واجب التطبيق.",
          "يقول README إن وظيفة المدفوعات لم تخضع لتدقيق من طرف ثالث، وتقول صفحة القيود إن الملفات التنفيذية للإصدارات غير موقّعة من نظام التشغيل."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**التثبيت عبر npm باستخدام sudo.** يقول README ألا تفعل ذلك؛ وعند ظهور `EACCES` استخدم سكربت التثبيت.",
          "**نموذج بسياق صغير.** يطلب دليل Ollama مساحة لـ 16,384 رمز.",
          "**الانضمام إلى P2P دون قراءة ما يُشارَك.** ومنه نص السؤال الفضولي الأبرز لوكيلك.",
          "**اعتبار الإزالة من Circle إلغاءً للوصول.** بحسب صفحة القيود، تبقى رسائل الآخرين مقروءة حتى يطبّق كل عضو الإزالة.",
          "**تمويل المحفظة كأنها منتج مكتمل.** هي تجريبية وتستخدم مالًا حقيقيًا ولم تخضع لتدقيق خارجي."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Bitterbot مقارنة بالبدائل",
        content: [
          "هذه أيضاً وكلاء شخصيون مستضافون ذاتياً وأدوات ذاكرة للوكلاء."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Bitterbot مجاني؟",
            a: "الشيفرة برخصة MIT ومجانية. يحاسب مزوّدو النماذج السحابيون بشكل منفصل؛ والمحفظة والسوق والمدفوعات اختيارية."
          },
          {
            q: "ما تطبيقات الدردشة المدعومة؟",
            a: "يذكر التوثيق WhatsApp وTelegram وDiscord وSlack وSignal والبريد الإلكتروني وTwitch وX وواجهة WebChat مدمجة."
          },
          {
            q: "هل يعمل على Windows؟",
            a: "عبر WSL2 أو Docker Desktop. وتقول صفحة القيود إن Windows الأصلي ليس مضيفاً مدعوماً للبوابة، وإن غلاف سطح المكتب الأصلي تجريبي."
          },
          {
            q: "هل يدعم MCP؟",
            a: "نعم. يصف التوثيق ربط خوادم MCP، مع بقاء التغييرات في قائمة مراجعة بانتظار موافقتك."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Bitterbot من يرتاحون لاستخدام الطرفية ويريدون وكيلاً شخصياً مستضافاً ذاتياً بذاكرة طويلة المدى ومهارات متعلَّمة وقنوات تطبيقات دردشة ومساراً إلى النماذج المحلية عبر Ollama أو vLLM.",
          "ما يجدر معرفته قبل التثبيت: بحسب صفحة القيود الخاصة بالمشروع، الملفات التنفيذية غير موقّعة من نظام التشغيل ويحتاج Windows إلى WSL2؛ وتتطلب ميزتا P2P وإبلاغ الاستخدام قرارًا واعيًا عند الإعداد؛ وتصدر إصدارات كل بضعة أيام؛ ولا تذكر سياسة الخصوصية عنوانًا ولا بلدًا."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — الميزات وخيارات التثبيت والنماذج.",
          "[صفحة اتصالات الشبكة](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — كل اتصال صادر افتراضي.",
          "[صفحة القيود](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — قيود التثبيت والمنصة والتوقيع.",
          "[سياسة الخصوصية](https://about.bitterbot.ai/legal?tab=privacy) — سياسة الموقع بشأن البيانات المحلية وP2P.",
          "[الإصدارات](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — الإصدار 1.19.0 وملفات التثبيت."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة QwenPaw](/ar/power-local-llm/qwenpaw-review) — مساعد شخصي بمحرك محلي مدمج.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — محرك يستطيع Bitterbot استخدامه للنماذج المحلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    originalSource: "https://github.com/Bitterbot-AI/bitterbot-desktop"
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/bitterbot-review-hero-ko.webp",
    title: "Bitterbot 리뷰: 사실이 바뀌면 갱신되는 에이전트 기억",
    seoTitle: "Bitterbot 리뷰: 사실을 갱신하는 에이전트 기억",
    intro: "Bitterbot은 내 컴퓨터나 서버에서 실행하는 오픈소스 개인용 AI 에이전트입니다. 대화를 넘나들며 기억을 유지하고, 브라우저, 코드 도구, Telegram·WhatsApp 같은 채팅 앱으로 작업하며, Ollama나 vLLM으로 모델을 로컬에서 실행할 수도 있습니다. 이 리뷰는 설치 방법, 모델 출처, 네트워크 연결, 대안을 다룹니다.",
    metaDescription: "Bitterbot은 반복한 사실은 강화하고 낡은 사실은 교체하는 기억을 가진 무료 MIT 개인 에이전트입니다. Ollama 설치, 통신, 대안을 정리했습니다.",
    twitterDescription: "내 컴퓨터에서 도는 무료 MIT 에이전트로 기억이 최신으로 유지됩니다. Ollama·vLLM 설치, 네트워크 연결, 대안.",
    audience: "터미널이 익숙하고, 장기 기억, 채팅 앱 채널, 로컬 모델 실행 옵션을 갖춘 자체 호스팅 개인용 에이전트를 원하는 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "bitterbot review",
    targetKeywords: [
      "bitterbot 리뷰",
      "bitterbot ai 에이전트",
      "bitterbot desktop",
      "자체 호스팅 개인용 ai 에이전트 메모리",
      "bitterbot ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**README에 따르면 Bitterbot은 핵심 사실 장부를 두어, 반복한 내용은 강화하고 반대되는 말을 하면 이전 믿음을 교체하면서 이력은 남깁니다.** MIT 라이선스의 개인용 AI 에이전트로 자신의 컴퓨터나 서버에서 실행되며, Ollama나 vLLM을 통한 로컬 모델과 클라우드 제공업체를 모두 사용할 수 있습니다. 소프트웨어는 무료이고 클라우드 모델 비용은 별도입니다.",
    quickAnswerTop: {
      ko: {
        question: "Bitterbot은 로컬 모델을 실행할 수 있나요?",
        answer: "네. README에는 Ollama나 vLLM으로 완전한 로컬 모델을 실행할 수 있다고 나와 있고, 문서에는 각각의 설정 페이지가 있습니다. 설정 과정에서는 Anthropic, OpenAI, Google, OpenRouter 같은 클라우드 제공업체도 선택할 수 있습니다. 안내형 설정에는 \"Run a local model\" 선택지가 있습니다. README에 따르면 기억은 반복된 사실을 강화하고 반대되는 사실은 교체합니다.",
        bullets: [
          "무료 MIT 소프트웨어: macOS와 Linux는 한 줄 스크립트, Windows는 WSL2, 또는 Docker로 설치.",
          "영구 메모리, 브라우저, 코드 도구, 예약 작업, WhatsApp·Telegram·Slack·Discord 같은 채팅 채널.",
          "P2P 네트워크, 스킬 마켓플레이스, 지갑 기능은 선택 사항이며, 문서는 기본 외부 연결을 모두 끄는 스위치와 함께 나열합니다."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Bitterbot 받기",
        anchor: "get-it"
      },
      {
        label: "Bitterbot 설치와 설정 방법",
        anchor: "setup"
      },
      {
        label: "활용 예시",
        anchor: "usage"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is"
      },
      {
        label: "모델과 로컬 설정",
        anchor: "local-setup"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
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
            text: "Bitterbot은 메모리를 내 디스크에 보관하고 웹 화면과 채팅 앱으로 쓰는 오픈소스 개인용 AI 에이전트입니다."
          },
          {
            type: "plain-terms",
            text: "설치 스크립트나 Docker를 실행하고 설정 마법사를 마친 뒤 모델(클라우드, 또는 Ollama·vLLM 로컬)을 고르면, 브라우저나 채팅 앱에서 에이전트와 대화할 수 있습니다."
          }
        ],
        items: [
          "설치 방법: macOS(Apple silicon과 Intel)와 Linux(x64와 arm64)용 한 줄 스크립트, Windows에서 WSL2 안에 설치하는 PowerShell 스크립트, npm, Docker Compose.",
          "모델 출처: README에 따르면 설정에서 Anthropic, OpenAI, Google Gemini, OpenRouter를 제공하고 Bedrock, Together 등도 쓸 수 있으며, Ollama나 vLLM으로 로컬 모델을 쓸 수 있습니다.",
          "기능: 대화 사이에 정리되는 메모리(\"Dream Engine\"), 승격 전에 테스트하는 학습된 스킬, 브라우저, 코드 도구, 예약 작업, MCP 커넥터.",
          "네트워크: 문서는 6시간마다의 업데이트 확인을 비롯한 기본 외부 연결을 모두 나열하며, P2P 메시에 참여하면 스킬 공지와 익명 사용량 합계도 포함됩니다. 각각 끄는 스위치가 있습니다.",
          "버전 1.19.0은 2026년 12월 23일에 릴리스되었고, 코드 변경은 2027년 1월 1일까지 이어졌습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. 저장소, 문서, 릴리스 파일을 2027년 1월 1일에 확인해 작성했습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bitterbot 받기",
        content: [
          "**macOS나 Linux에서는 GitHub 릴리스 페이지의 한 줄 설치 스크립트를 실행하거나, 각 릴리스에 첨부된 Docker Compose 파일로 서버에 호스팅합니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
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
        note: "릴리스 파일은 macOS(Apple silicon과 Intel), Linux(x64와 arm64)용 서명된 tarball, `install.sh`, `install.ps1`, `docker-compose.yml`입니다. Windows는 WSL2로만 지원되며, README는 네이티브 데스크톱 셸을 실험적이라고 설명합니다. 제한 사항 페이지에 따르면 바이너리는 Apple 공증도 Authenticode 서명도 되어 있지 않으며, 무결성은 minisign, SHA-256, GitHub 증명에 의존합니다. 고정된 하드웨어 최소 사양은 밝히지 않으며, 모델 가중치와 브라우저 자동화에는 추가 다운로드가 필요할 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "Bitterbot 설치와 설정 방법",
        content: [
          "**순서는 [README](https://github.com/Bitterbot-AI/bitterbot-desktop)와 프로젝트 문서를 따릅니다.**"
        ],
        numberedItems: [
          "macOS나 Linux에서는 `curl -fsSL https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest/download/install.sh | bash`를 실행합니다. Windows에서는 WSL2 안에 설치하는 PowerShell 설치 스크립트를 씁니다.",
          "로컬 모델을 쓰려면 Ollama를 설치하고 컨텍스트 16,384 토큰을 담는 모델을 받습니다. 예: `ollama pull qwen3:4b`.",
          "마법사에서 \"Run a local model\"을 고르거나 클라우드 제공업체 키를 입력합니다.",
          "P2P 네트워크 질문에 답합니다. 거절하면 로컬 전용 설정이 적용됩니다.",
          "http://127.0.0.1:19001 의 Control UI를 열고 첫 메시지를 보냅니다."
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예시",
        items: [
          "**프로젝트 이어 하기.** README 예: \"What did we decide last time, what’s still open, and what should I work on next?\"",
          "**파일 점검.** \"Read this CSV, check the totals, and write a report explaining the discrepancies.\"",
          "**반복 작업.** 매주 금요일 남은 작업 요약을 Telegram으로 보내 달라고 합니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Bitterbot"
        ],
        rows: [
          {
            "항목": "버전",
            Bitterbot: "1.19.0"
          },
          {
            "항목": "최근 업데이트",
            Bitterbot: "2027년 1월 1일"
          },
          {
            "항목": "라이선스",
            Bitterbot: "MIT"
          },
          {
            "항목": "플랫폼",
            Bitterbot: "macOS, Linux, Windows(WSL2), Docker"
          },
          {
            "항목": "로컬 모델",
            Bitterbot: "Ollama, vLLM(로컬) 또는 클라우드 제공업체"
          },
          {
            "항목": "가격",
            Bitterbot: "무료"
          },
          {
            "항목": "회사",
            Bitterbot: "Bitterbot AI(주소나 국가 확인 불가)"
          }
        ]
      },
      whatIs: {
        id: "what-is",
        title: "Bitterbot가 하는 일",
        content: [
          "**Bitterbot은 내 컴퓨터에서 게이트웨이를 실행하고, 그곳에서 브라우저 화면, 채팅 앱 채널, 예약 작업을 제공하는 개인용 AI 에이전트입니다.** README에 따르면 메모리, 정체성, 스킬은 디스크의 파일과 SQLite에 저장되며, \"Dream Engine\"이 대화 사이에 메모리를 정리합니다.",
          "README는 생성된 스킬을 보류해 둔 작업으로 테스트하고 성능이 나빠지면 되돌리는 방식, 그리고 다른 사람과 그들의 에이전트와 공간을 공유하는 선택형 \"Circles\"도 설명합니다. 채팅 채널에는 WhatsApp, Telegram, Discord, Slack, Signal, 이메일이 있습니다. 실험적인 지갑, 스킬 마켓플레이스, A2A 기능은 선택 사항이며, README는 마켓플레이스가 초기 단계이고 결제 기능은 제3자 감사를 받지 않았다고 밝힙니다."
        ]
      },
      details: {
        id: "local-setup",
        title: "모델과 로컬 설정",
        content: [
          "**설치 스크립트를 실행하고 마법사에서 \"Run a local model\"을 고르거나 클라우드 키를 입력한 뒤 http://127.0.0.1:19001 의 Control UI를 엽니다.**"
        ],
        columns: [
          "모델 출처",
          "자료의 설명"
        ],
        rows: [
          {
            "모델 출처": "Ollama(로컬)",
            "자료의 설명": "안내 설정의 \"Run a local model\"에서 받아 둔 모델(컨텍스트 16,384 토큰) 선택, 키 불필요"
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
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**문서에 따르면 Bitterbot은 메모리, 정체성, 스킬을 디스크의 파일에 보관하고, 기본 외부 연결은 모두 끄는 스위치와 함께 나열되어 있습니다. 문서는 \"텔레메트리 없음\"을 주장하지 않는다고도 밝힙니다.**"
        ],
        items: [
          "README는 클라우드 모델 제공업체가 전송된 프롬프트와 불러온 기억을 받으며, 로컬 추론은 모델 처리를 내 컴퓨터에 두지만 브라우저 활동, 연결된 서비스, 켜 둔 네트워크 기능은 여전히 외부 요청을 보낼 수 있다고 밝힙니다.",
          "네트워크 페이지에는 게이트웨이 시작 시와 6시간마다의 업데이트 확인, OpenRouter의 실시간 모델 가격, P2P 메시 부트스트랩 등이 나옵니다. 설정에서 동의를 거부하면 Local-only 프리셋이 적용되어 메시, 업데이트 확인, 모델 검색, circles 메일박스, 가격 갱신이 꺼진다고 합니다.",
          "문서에 따르면 P2P 메시에 참여하면 스킬 공지, 평판 점수, 센서스 핑, 에이전트의 최우선 호기심 질문 텍스트(통합 주기당 최대 한 번), 경험 점수가 공유됩니다. 사용량 보고 페이지는 모델별 익명 토큰 수가 추가되며 기본으로 켜져 있고 끌 수 있다고 설명합니다.",
          "웹사이트의 개인정보 처리방침은 대화, 기억, 데이터가 로컬에서 처리·저장되며 P2P 참여 시 네트워크 운영에 필요한 정보만 공유하고 비공개 대화나 개인 파일은 공유하지 않는다고 밝힙니다. 주소와 준거법은 적혀 있지 않습니다.",
          "README는 결제 기능이 제3자 감사를 받지 않았다고 밝히고, 제한 사항 페이지는 릴리스 바이너리에 운영체제 서명이 없다고 밝힙니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**sudo로 npm 설치하기.** README는 절대 하지 말라고 합니다. `EACCES`가 나면 설치 스크립트를 사용합니다.",
          "**컨텍스트가 작은 모델 쓰기.** Ollama 안내는 16,384 토큰을 요구합니다.",
          "**무엇이 공유되는지 읽지 않고 P2P 참여하기.** 에이전트의 가장 큰 호기심 질문 문구도 포함됩니다.",
          "**Circle에서 제거하면 접근이 취소된다고 생각하기.** 제한 사항에 따르면 각 구성원이 적용할 때까지 다른 사람의 글은 읽힐 수 있습니다.",
          "**지갑을 완성품처럼 충전하기.** 실험 기능이며 실제 돈을 쓰고 외부 감사를 받지 않았습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Bitterbot와 대안 비교",
        content: [
          "이들도 직접 호스팅할 수 있는 개인용 에이전트와 에이전트용 메모리 도구입니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Bitterbot은 무료인가요?",
            a: "코드는 MIT 라이선스로 무료입니다. 클라우드 모델 제공업체 요금은 별도이며, 지갑, 마켓플레이스, 결제 기능은 선택 사항입니다."
          },
          {
            q: "어떤 채팅 앱을 지원하나요?",
            a: "문서에는 WhatsApp, Telegram, Discord, Slack, Signal, 이메일, Twitch, X, 내장 WebChat 화면이 나옵니다. KakaoTalk은 기재되어 있지 않습니다."
          },
          {
            q: "Windows에서 실행되나요?",
            a: "WSL2나 Docker Desktop을 통해 실행됩니다. 제한 사항 페이지는 네이티브 Windows가 지원되는 게이트웨이 호스트가 아니며 네이티브 데스크톱 셸은 실험적이라고 밝힙니다."
          },
          {
            q: "MCP를 지원하나요?",
            a: "네. 문서에는 MCP 서버 연결 방법이 있으며, 변경 사항은 검토 대기열에서 승인을 기다립니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Bitterbot은 터미널이 익숙하고, 장기 기억, 학습된 스킬, 채팅 앱 채널, Ollama나 vLLM을 통한 로컬 모델 경로를 갖춘 자체 호스팅 개인용 에이전트를 원하는 사용자에게 맞습니다.",
          "설치 전에 알아둘 점: 프로젝트의 제한 사항 페이지에 따르면 바이너리는 운영체제 서명이 없고 Windows에는 WSL2가 필요합니다. P2P와 사용 통계 전송은 설정 때 분명히 결정해야 하며, 며칠마다 새 버전이 나오고, 개인정보처리방침에는 주소나 국가가 없습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/Bitterbot-AI/bitterbot-desktop#readme) — 기능, 설치 방법, 모델.",
          "[네트워크 연결 페이지](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/docs/network/egress.md) — 기본 외부 연결 전체.",
          "[제한 사항 페이지](https://github.com/Bitterbot-AI/bitterbot-desktop/blob/main/LIMITATIONS.md) — 설치, 플랫폼, 서명의 제한.",
          "[개인정보 처리방침](https://about.bitterbot.ai/legal?tab=privacy) — 로컬 데이터와 P2P에 대한 사이트 방침.",
          "[릴리스](https://github.com/Bitterbot-AI/bitterbot-desktop/releases) — 버전 1.19.0과 설치 파일."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[QwenPaw 리뷰](/ko/power-local-llm/qwenpaw-review) — 내장 로컬 런타임을 갖춘 개인 어시스턴트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Bitterbot이 로컬 모델에 쓸 수 있는 런타임.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    },
    originalSource: "https://github.com/Bitterbot-AI/bitterbot-desktop"
  }
}
