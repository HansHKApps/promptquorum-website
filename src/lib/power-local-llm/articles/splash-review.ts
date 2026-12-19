import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-19",
    theme: "Overview & Reference",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    heroImage: "/images/splash-review-hero-en.webp",
    title: "Splash Review: Fast Local AI Engine for Apple Silicon",
    seoTitle: "Splash Review: Fast Local AI Engine for Apple Silicon",
    intro: "Splash is a free, open-source inference engine from Inco AI that runs selected open models on a Mac. This review is based on the project documentation; we have not run it ourselves. Reviewed version: 1.8.2, last upstream update December 14, 2026.",
    metaDescription: "Splash by Inco is a free, open-source local AI engine for M3 or newer Macs. Install, requirements, supported models, speed claims and limits.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Splash review",
    leadAnswerBlock: "**Splash is for people with an M3 or newer Mac who find local answers too slow and can use one of its supported models.**",
    toc: [
      {
        label: "Key Takeaways",
        anchor: "tldr"
      },
      {
        label: "What Splash Is",
        anchor: "what-is"
      },
      {
        label: "Download and Install",
        anchor: "download-links"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Getting Started",
        anchor: "getting-started"
      },
      {
        label: "Main Features",
        anchor: "features"
      },
      {
        label: "Supported Models",
        anchor: "models"
      },
      {
        label: "Speed Claims",
        anchor: "speed"
      },
      {
        label: "Privacy and Network",
        anchor: "privacy"
      },
      {
        label: "Who Should Use Splash",
        anchor: "who-should-use"
      },
      {
        label: "Limits to Know First",
        anchor: "limits"
      },
      {
        label: "Splash, Basalt and Their Alternatives",
        anchor: "alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Sources",
        anchor: "sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Key Takeaways",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Splash speeds up local AI on Apple Silicon by letting a small draft model guess ahead while the large model checks."
          },
          {
            type: "plain-terms",
            text: "It is a turbo for certain models on newer Macs, not a tool for every model."
          }
        ],
        items: [
          "Free, Apache-2.0 licence",
          "M3 or newer and macOS 26.4 or later",
          "Mac app and command line",
          "OpenAI- and Anthropic-compatible local API",
          "Only listed model families"
        ]
      },
      overview: {
        id: "what-is",
        title: "What Splash Is",
        content: "[Splash](https://github.com/incoai/splash) is built around the model rather than around running everything. Each supported model is paired with a trained draft model (DFlash 2) and with Metal code written for it. The draft proposes several tokens and the large model checks them in one pass. The maker, Inco AI, also sells a cloud inference service; Splash is the part that runs on your own Mac."
      },
      getIt: {
        id: "download-links",
        title: "Download and Install",
        columns: [
          "System",
          "Download"
        ],
        rows: [
          {
            System: "Mac app",
            Download: "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            System: "Command line (Homebrew)",
            Download: "`brew install incoai/tap/splash`"
          },
          {
            System: "All versions",
            Download: "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        note: "Free. There is no Windows or Linux version. Version 1.8.2, released December 14, 2026."
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        columns: [
          "What",
          "Needed"
        ],
        rows: [
          {
            What: "Chip",
            Needed: "Apple M3+"
          },
          {
            What: "Operating system",
            Needed: "macOS 26.4+"
          },
          {
            What: "Memory for Qwen3.8-27B 4-bit (recommended)",
            Needed: "36 GB+ (48 GB)"
          },
          {
            What: "Smaller GGUF variants run on",
            Needed: "24 GB"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "Getting Started",
        items: [
          "Install: `brew install incoai/tap/splash`",
          "Start a model (it downloads the model and draft): `splash serve --model unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_M`",
          "Open the built-in chat page: `http://127.0.0.1:8000`",
          "Or connect a coding agent: `splash opencode` / `splash claude` / `splash codex`"
        ],
        note: "The first start needs the internet to download files. Later starts can run offline with `--offline`."
      },
      features: {
        id: "features",
        title: "Main Features",
        items: [
          "Chat, Responses, Completions and Anthropic Messages endpoints with streaming and tool calls",
          "Reuses cached prompt beginnings and batches concurrent requests",
          "Sizes memory and context automatically; limits can be set",
          "SSD cache, up to 32 GiB by default, not kept across restarts unless you ask",
          "Vision input, JSON Schema output and LoRA adapters"
        ]
      },
      models: {
        id: "models",
        title: "Supported Models",
        content: "Splash does not load any model you like. It selects a draft for these families, from GGUF or MLX files:\n\nQwen4-35B-A3B · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Qwen3.8-Flash-Next · Flint · Inkling-2-Mini"
      },
      speed: {
        id: "speed",
        title: "Speed Claims",
        content: "These are the maker's own measurements from the project README, in generated tokens per second. We have not verified them, and results depend on Mac, model and prompt.",
        columns: [
          "Model and Mac",
          "llama.cpp / llama.cpp with MTP / Splash"
        ],
        rows: [
          {
            "Model and Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp with MTP / Splash": "16 / 27 / 74"
          },
          {
            "Model and Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp with MTP / Splash": "17 / 20 / 92"
          },
          {
            "Model and Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp with MTP / Splash": "69 / – / 175"
          },
          {
            "Model and Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp with MTP / Splash": "66 / – / 209"
          }
        ],
        note: "Speculative decoding does not help every kind of prompt to the same degree."
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Network",
        content: "Inference runs on the Mac. The server listens only on your own computer (`127.0.0.1`) and has no password by default, so add `--api-key` before opening it to your network. Model downloads come from Hugging Face. Inco's published privacy policy describes its website and cloud platform; we found no separate statement for the Splash app."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use Splash",
        items: [
          "You have an M3 or newer Mac with plenty of memory",
          "Coding agents feel slow on your current engine",
          "Your model is on the supported list"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limits to Know First",
        items: [
          "No Intel Macs, M1, M2, Windows or Linux",
          "Other models are not supported",
          "A young project: first published in September 2026",
          "Speed figures come from the maker"
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        title: "Splash, Basalt and Their Alternatives",
        columns: [
          "Engine",
          "Runs on",
          "Choose it when"
        ],
        rows: [
          {
            Engine: "[oMLX](/power-local-llm/omlx-review)",
            "Runs on": "Apple Silicon",
            "Choose it when": "You want long agent contexts cached across restarts"
          },
          {
            Engine: "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Runs on": "Mac · Win · Linux",
            "Choose it when": "You want almost any GGUF model on almost any computer"
          },
          {
            Engine: "[Strata](/power-local-llm/strata-review)",
            "Runs on": "Mac · Win · Linux",
            "Choose it when": "Your MoE model is larger than the graphics memory"
          },
          {
            Engine: "[Basalt](/power-local-llm/basalt-review)",
            "Runs on": "Nvidia Blackwell",
            "Choose it when": "You have an Nvidia Blackwell card"
          }
        ],
        note: "[All eight local AI inference engines compared](/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Splash free?",
            a: "Yes, it is open source under Apache-2.0."
          },
          {
            q: "Does Splash run on an M1 or M2 Mac?",
            a: "No. It requires an M3 or newer and macOS 26.4 or later."
          },
          {
            q: "Does Splash work with Claude Code?",
            a: "Yes, the project documents `splash claude` to start Claude Code against a running Splash server."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        links: [
          {
            url: "https://github.com/incoai/splash",
            title: "Splash on GitHub",
            description: "Source code, README and licence."
          },
          {
            url: "https://github.com/incoai/splash/releases",
            title: "Splash releases",
            description: "Version numbers and release dates."
          },
          {
            url: "https://github.com/incoai/splash/blob/main/docs/server.md",
            title: "Splash server documentation",
            description: "How the local server and its API are set up."
          },
          {
            url: "https://inco.ai/blog/splash/",
            title: "Inco: Splash launch post",
            description: "The maker's announcement, including their speed figures."
          },
          {
            url: "https://inco.ai/legal/privacy/versions/20261207/",
            title: "Inco privacy policy",
            description: "What the policy covers: website and cloud services."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[All eight local AI inference engines compared](/local-llms/local-ai-engines-compared)",
          "[The other new engine review](/power-local-llm/basalt-review)",
          "[How much VRAM a local LLM needs](/local-llms/how-much-vram-local-llm)"
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    theme: "Overview & Reference",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    heroImage: "/images/splash-review-hero-de.webp",
    title: "Splash im Test: Schnelle lokale KI auf Apple Silicon",
    seoTitle: "Splash im Test: Schnelle lokale KI auf Apple Silicon",
    intro: "Splash ist eine kostenlose, quelloffene Inferenz-Engine von Inco AI, die ausgewählte offene Modelle auf dem Mac ausführt. Dieser Test beruht auf der Projektdokumentation; wir haben Splash nicht selbst ausgeführt. Geprüfte Version: 1.8.2, letztes Projekt-Update am 14. Dezember 2026.",
    metaDescription: "Splash von Inco ist eine kostenlose, quelloffene Engine für lokale KI auf Macs ab M3. Installation, Voraussetzungen, Modelle, Tempo und Grenzen.",
    readTime: "7 Min. Lesezeit",
    leadAnswerBlock: "**Splash ist für alle mit einem Mac ab M3, denen lokale Antworten zu langsam sind und die eines der unterstützten Modelle nutzen können.**",
    toc: [
      {
        label: "Zusammenfassung",
        anchor: "tldr"
      },
      {
        label: "Was Splash ist",
        anchor: "what-is"
      },
      {
        label: "Download und Installation",
        anchor: "download-links"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Erste Schritte",
        anchor: "getting-started"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "features"
      },
      {
        label: "Unterstützte Modelle",
        anchor: "models"
      },
      {
        label: "Angaben zum Tempo",
        anchor: "speed"
      },
      {
        label: "Datenschutz und Netzwerk",
        anchor: "privacy"
      },
      {
        label: "Für wen Splash passt",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen, die Sie kennen sollten",
        anchor: "limits"
      },
      {
        label: "Alternativen im Vergleich",
        anchor: "alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Quellen",
        anchor: "sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Splash beschleunigt lokale KI auf Apple Silicon: Ein kleines Entwurfsmodell rät voraus, das große prüft."
          },
          {
            type: "plain-terms",
            text: "Ein Turbo für bestimmte Modelle auf neueren Macs, kein Werkzeug für jedes Modell."
          }
        ],
        items: [
          "Kostenlos, Apache-2.0-Lizenz",
          "Ab M3 und macOS 26.4",
          "Mac-App und Kommandozeile",
          "Lokale OpenAI- und Anthropic-kompatible API",
          "Nur festgelegte Modellfamilien"
        ]
      },
      overview: {
        id: "what-is",
        title: "Was Splash ist",
        content: "[Splash](https://github.com/incoai/splash) ist um das Modell herum gebaut statt darauf, alles auszuführen. Jedes unterstützte Modell wird mit einem trainierten Entwurfsmodell (DFlash 2) und eigenem Metal-Code kombiniert. Der Entwurf schlägt mehrere Tokens vor, das große Modell prüft sie in einem Durchgang. Der Anbieter Inco AI verkauft auch einen Cloud-Dienst; Splash ist der Teil, der auf Ihrem Mac läuft."
      },
      getIt: {
        id: "download-links",
        title: "Download und Installation",
        columns: [
          "System",
          "Download"
        ],
        rows: [
          {
            System: "Mac-App",
            Download: "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            System: "Kommandozeile (Homebrew)",
            Download: "`brew install incoai/tap/splash`"
          },
          {
            System: "Alle Versionen",
            Download: "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        note: "Kostenlos. Für Windows oder Linux gibt es keine Version. Version 1.8.2, veröffentlicht am 14. Dezember 2026."
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen",
        columns: [
          "Was",
          "Benötigt"
        ],
        rows: [
          {
            Was: "Chip",
            "Benötigt": "Apple M3+"
          },
          {
            Was: "Betriebssystem",
            "Benötigt": "macOS 26.4+"
          },
          {
            Was: "Speicher für Qwen3.8-27B 4-Bit (empfohlen)",
            "Benötigt": "36 GB+ (48 GB)"
          },
          {
            Was: "Kleinere GGUF-Varianten laufen ab",
            "Benötigt": "24 GB"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "Erste Schritte",
        items: [
          "Installieren: `brew install incoai/tap/splash`",
          "Modell starten (lädt Modell und Entwurf): `splash serve --model unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_M`",
          "Eingebaute Chat-Seite öffnen: `http://127.0.0.1:8000`",
          "Oder einen Coding-Agenten verbinden: `splash opencode` / `splash claude` / `splash codex`"
        ],
        note: "Der erste Start braucht Internet zum Herunterladen. Spätere Starts gehen mit `--offline` ohne Netz."
      },
      features: {
        id: "features",
        title: "Wichtige Funktionen",
        items: [
          "Chat-, Responses-, Completions- und Anthropic-Messages-Endpunkte mit Streaming und Tool-Aufrufen",
          "Nutzt zwischengespeicherte Prompt-Anfänge und bündelt gleichzeitige Anfragen",
          "Wählt Speicher und Kontext automatisch; Grenzen sind einstellbar",
          "SSD-Cache bis standardmäßig 32 GiB, nach einem Neustart nur auf Wunsch erhalten",
          "Bildeingabe, JSON-Schema-Ausgabe und LoRA-Adapter"
        ]
      },
      models: {
        id: "models",
        title: "Unterstützte Modelle",
        content: "Splash lädt nicht beliebige Modelle. Für diese Familien wählt es ein Entwurfsmodell, aus GGUF- oder MLX-Dateien:\n\nQwen4-35B-A3B · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Qwen3.8-Flash-Next · Flint · Inkling-2-Mini"
      },
      speed: {
        id: "speed",
        title: "Angaben zum Tempo",
        content: "Eigene Messungen des Anbieters aus der README, in erzeugten Tokens pro Sekunde. Wir haben sie nicht überprüft; die Ergebnisse hängen von Mac, Modell und Eingabe ab.",
        columns: [
          "Modell und Mac",
          "llama.cpp / llama.cpp mit MTP / Splash"
        ],
        rows: [
          {
            "Modell und Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp mit MTP / Splash": "16 / 27 / 74"
          },
          {
            "Modell und Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp mit MTP / Splash": "17 / 20 / 92"
          },
          {
            "Modell und Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp mit MTP / Splash": "69 / – / 175"
          },
          {
            "Modell und Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp mit MTP / Splash": "66 / – / 209"
          }
        ],
        note: "Speculative Decoding hilft nicht jeder Art von Eingabe gleich stark."
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Netzwerk",
        content: "Die Berechnung läuft auf dem Mac. Der Server ist standardmäßig nur auf dem eigenen Rechner (`127.0.0.1`) erreichbar und ohne Passwort; setzen Sie `--api-key`, bevor Sie ihn im Netzwerk öffnen. Modelle kommen von Hugging Face. Die Datenschutzerklärung von Inco beschreibt Website und Cloud-Plattform; eine eigene Erklärung für die Splash-App haben wir nicht gefunden."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen Splash passt",
        items: [
          "Sie haben einen Mac ab M3 mit viel Speicher",
          "Coding-Agenten wirken mit Ihrer Engine langsam",
          "Ihr Modell steht auf der Liste"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Grenzen, die Sie kennen sollten",
        items: [
          "Kein Intel-Mac, M1, M2, Windows oder Linux",
          "Andere Modelle werden nicht unterstützt",
          "Junges Projekt: erstmals im September 2026 veröffentlicht",
          "Die Tempowerte stammen vom Anbieter"
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        title: "Alternativen im Vergleich",
        columns: [
          "Engine",
          "Läuft auf",
          "Passt, wenn"
        ],
        rows: [
          {
            Engine: "[oMLX](/de/power-local-llm/omlx-review)",
            "Läuft auf": "Apple Silicon",
            "Passt, wenn": "Lange Agenten-Kontexte sollen Neustarts überstehen"
          },
          {
            Engine: "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Läuft auf": "Mac · Win · Linux",
            "Passt, wenn": "Fast jedes GGUF-Modell auf fast jedem Rechner"
          },
          {
            Engine: "[Strata](/de/power-local-llm/strata-review)",
            "Läuft auf": "Mac · Win · Linux",
            "Passt, wenn": "Ihr MoE-Modell ist größer als der Grafikspeicher"
          },
          {
            Engine: "[Basalt](/de/power-local-llm/basalt-review)",
            "Läuft auf": "Nvidia Blackwell",
            "Passt, wenn": "Sie haben eine Nvidia-Blackwell-Karte"
          }
        ],
        note: "[Alle acht Inferenz-Engines für lokale KI im Vergleich](/de/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Splash kostenlos?",
            a: "Ja, quelloffen unter Apache-2.0."
          },
          {
            q: "Läuft Splash auf einem M1- oder M2-Mac?",
            a: "Nein. Nötig sind ein M3 oder neuer und macOS 26.4 oder neuer."
          },
          {
            q: "Funktioniert Splash mit Claude Code?",
            a: "Ja, das Projekt dokumentiert `splash claude`, um Claude Code mit einem laufenden Splash-Server zu starten."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        links: [
          {
            url: "https://github.com/incoai/splash",
            title: "Splash on GitHub",
            description: "Quellcode, README und Lizenz."
          },
          {
            url: "https://github.com/incoai/splash/releases",
            title: "Splash releases",
            description: "Versionsnummern und Veröffentlichungsdaten."
          },
          {
            url: "https://github.com/incoai/splash/blob/main/docs/server.md",
            title: "Splash server documentation",
            description: "Einrichtung des lokalen Servers und seiner API."
          },
          {
            url: "https://inco.ai/blog/splash/",
            title: "Inco: Splash launch post",
            description: "Ankündigung des Herstellers samt eigenen Geschwindigkeitsangaben."
          },
          {
            url: "https://inco.ai/legal/privacy/versions/20261207/",
            title: "Inco privacy policy",
            description: "Geltungsbereich der Richtlinie: Website und Cloud-Dienste."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Alle acht Inferenz-Engines für lokale KI im Vergleich](/de/local-llms/local-ai-engines-compared)",
          "[Der zweite neue Engine-Test](/de/power-local-llm/basalt-review)",
          "[Wie viel VRAM ein lokales LLM braucht](/de/local-llms/how-much-vram-local-llm)"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    theme: "Overview & Reference",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    heroImage: "/images/splash-review-hero-es.webp",
    title: "Splash, reseña: IA local rápida en Apple Silicon",
    seoTitle: "Splash, reseña: IA local rápida en Apple Silicon",
    intro: "Splash es un motor de inferencia gratuito y de código abierto de Inco AI que ejecuta modelos abiertos concretos en un Mac. Esta reseña se basa en la documentación del proyecto; no lo hemos ejecutado. Versión revisada: 1.8.2, última actualización del proyecto el 14 de diciembre de 2026.",
    metaDescription: "Splash, de Inco, es un motor de IA local gratuito y de código abierto para Mac M3 o posterior. Instalación, requisitos, modelos y límites.",
    readTime: "7 min de lectura",
    leadAnswerBlock: "**Splash es para quien tiene un Mac M3 o posterior, encuentra lentas las respuestas locales y puede usar uno de los modelos admitidos.**",
    toc: [
      {
        label: "Puntos clave",
        anchor: "tldr"
      },
      {
        label: "Qué es Splash",
        anchor: "what-is"
      },
      {
        label: "Descarga e instalación",
        anchor: "download-links"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Primeros pasos",
        anchor: "getting-started"
      },
      {
        label: "Funciones principales",
        anchor: "features"
      },
      {
        label: "Modelos admitidos",
        anchor: "models"
      },
      {
        label: "Cifras de velocidad",
        anchor: "speed"
      },
      {
        label: "Privacidad y red",
        anchor: "privacy"
      },
      {
        label: "Para quién es Splash",
        anchor: "who-should-use"
      },
      {
        label: "Límites que conviene saber",
        anchor: "limits"
      },
      {
        label: "Comparación con alternativas",
        anchor: "alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Splash acelera la IA local en Apple Silicon: un modelo borrador pequeño se adelanta y el grande comprueba."
          },
          {
            type: "plain-terms",
            text: "Es un turbo para ciertos modelos en Mac recientes, no una herramienta para cualquier modelo."
          }
        ],
        items: [
          "Gratis, licencia Apache-2.0",
          "M3 o posterior y macOS 26.4 o superior",
          "App de Mac y línea de comandos",
          "API local compatible con OpenAI y Anthropic",
          "Solo familias de modelos concretas"
        ]
      },
      overview: {
        id: "what-is",
        title: "Qué es Splash",
        content: "[Splash](https://github.com/incoai/splash) se construye alrededor del modelo en lugar de intentar ejecutarlo todo. Cada modelo admitido se combina con un modelo borrador entrenado (DFlash 2) y con código Metal propio. El borrador propone varios tokens y el modelo grande los comprueba de una vez. Inco AI también vende un servicio en la nube; Splash es la parte que corre en tu Mac."
      },
      getIt: {
        id: "download-links",
        title: "Descarga e instalación",
        columns: [
          "Sistema",
          "Descarga"
        ],
        rows: [
          {
            Sistema: "App de Mac",
            Descarga: "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            Sistema: "Línea de comandos (Homebrew)",
            Descarga: "`brew install incoai/tap/splash`"
          },
          {
            Sistema: "Todas las versiones",
            Descarga: "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        note: "Gratis. No hay versión para Windows ni Linux. Versión 1.8.2, publicada el 14 de diciembre de 2026."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        columns: [
          "Qué",
          "Necesario"
        ],
        rows: [
          {
            "Qué": "Chip",
            Necesario: "Apple M3+"
          },
          {
            "Qué": "Sistema operativo",
            Necesario: "macOS 26.4+"
          },
          {
            "Qué": "Memoria para Qwen3.8-27B 4 bits (recomendada)",
            Necesario: "36 GB+ (48 GB)"
          },
          {
            "Qué": "Las variantes GGUF pequeñas funcionan con",
            Necesario: "24 GB"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "Primeros pasos",
        items: [
          "Instalar: `brew install incoai/tap/splash`",
          "Iniciar un modelo (descarga el modelo y el borrador): `splash serve --model unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_M`",
          "Abrir la página de chat integrada: `http://127.0.0.1:8000`",
          "O conectar un agente de programación: `splash opencode` / `splash claude` / `splash codex`"
        ],
        note: "El primer arranque necesita internet para descargar. Después puede funcionar sin red con `--offline`."
      },
      features: {
        id: "features",
        title: "Funciones principales",
        items: [
          "Endpoints Chat, Responses, Completions y Anthropic Messages con streaming y herramientas",
          "Reutiliza el inicio de los prompts en caché y agrupa peticiones simultáneas",
          "Ajusta memoria y contexto automáticamente; se pueden fijar límites",
          "Caché en SSD de hasta 32 GiB por defecto, que solo se conserva al reiniciar si lo pides",
          "Entrada de imágenes, salida JSON Schema y adaptadores LoRA"
        ]
      },
      models: {
        id: "models",
        title: "Modelos admitidos",
        content: "Splash no carga cualquier modelo. Selecciona un borrador para estas familias, desde archivos GGUF o MLX:\n\nQwen4-35B-A3B · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Qwen3.8-Flash-Next · Flint · Inkling-2-Mini"
      },
      speed: {
        id: "speed",
        title: "Cifras de velocidad",
        content: "Mediciones propias del creador tomadas del README, en tokens generados por segundo. No las hemos verificado; dependen del Mac, el modelo y el prompt.",
        columns: [
          "Modelo y Mac",
          "llama.cpp / llama.cpp con MTP / Splash"
        ],
        rows: [
          {
            "Modelo y Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp con MTP / Splash": "16 / 27 / 74"
          },
          {
            "Modelo y Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp con MTP / Splash": "17 / 20 / 92"
          },
          {
            "Modelo y Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp con MTP / Splash": "69 / – / 175"
          },
          {
            "Modelo y Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp con MTP / Splash": "66 / – / 209"
          }
        ],
        note: "La decodificación especulativa no ayuda igual a todos los tipos de prompt."
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y red",
        content: "La inferencia ocurre en el Mac. El servidor solo escucha en tu equipo (`127.0.0.1`) y no tiene contraseña por defecto: añade `--api-key` antes de abrirlo a tu red. Los modelos se descargan de Hugging Face. La política de privacidad de Inco describe su web y su plataforma en la nube; no hemos encontrado una declaración propia para la app Splash."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es Splash",
        items: [
          "Tienes un Mac M3 o posterior con mucha memoria",
          "Los agentes de programación van lentos con tu motor actual",
          "Tu modelo está en la lista"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Límites que conviene saber",
        items: [
          "Sin Mac Intel, M1, M2, Windows ni Linux",
          "Otros modelos no están admitidos",
          "Proyecto joven: publicado por primera vez en septiembre de 2026",
          "Las cifras de velocidad son del creador"
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        title: "Comparación con alternativas",
        columns: [
          "Motor",
          "Funciona en",
          "Elígelo si"
        ],
        rows: [
          {
            Motor: "[oMLX](/es/power-local-llm/omlx-review)",
            "Funciona en": "Apple Silicon",
            "Elígelo si": "Quieres conservar contextos largos de agentes entre reinicios"
          },
          {
            Motor: "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Funciona en": "Mac · Win · Linux",
            "Elígelo si": "Casi cualquier modelo GGUF en casi cualquier equipo"
          },
          {
            Motor: "[Strata](/es/power-local-llm/strata-review)",
            "Funciona en": "Mac · Win · Linux",
            "Elígelo si": "Tu modelo MoE supera la memoria gráfica"
          },
          {
            Motor: "[Basalt](/es/power-local-llm/basalt-review)",
            "Funciona en": "Nvidia Blackwell",
            "Elígelo si": "Tienes una tarjeta Nvidia Blackwell"
          }
        ],
        note: "[Los ocho motores de inferencia de IA local comparados](/es/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Splash es gratis?",
            a: "Sí, es de código abierto con licencia Apache-2.0."
          },
          {
            q: "¿Funciona Splash en un Mac M1 o M2?",
            a: "No. Requiere M3 o posterior y macOS 26.4 o superior."
          },
          {
            q: "¿Funciona Splash con Claude Code?",
            a: "Sí, el proyecto documenta `splash claude` para usar Claude Code con un servidor Splash en marcha."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        links: [
          {
            url: "https://github.com/incoai/splash",
            title: "Splash on GitHub",
            description: "Código fuente, README y licencia."
          },
          {
            url: "https://github.com/incoai/splash/releases",
            title: "Splash releases",
            description: "Números de versión y fechas de publicación."
          },
          {
            url: "https://github.com/incoai/splash/blob/main/docs/server.md",
            title: "Splash server documentation",
            description: "Cómo se configuran el servidor local y su API."
          },
          {
            url: "https://inco.ai/blog/splash/",
            title: "Inco: Splash launch post",
            description: "Anuncio del fabricante, con sus propias cifras de velocidad."
          },
          {
            url: "https://inco.ai/legal/privacy/versions/20261207/",
            title: "Inco privacy policy",
            description: "Qué cubre la política: sitio web y servicios en la nube."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Los ocho motores de inferencia de IA local comparados](/es/local-llms/local-ai-engines-compared)",
          "[La otra reseña de motor nueva](/es/power-local-llm/basalt-review)",
          "[Cuánta VRAM necesita un LLM local](/es/local-llms/how-much-vram-local-llm)"
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    theme: "Overview & Reference",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    heroImage: "/images/splash-review-hero-fr.webp",
    title: "Test de Splash : une IA locale rapide sur Apple Silicon",
    seoTitle: "Test de Splash : une IA locale rapide sur Apple Silicon",
    intro: "Splash est un moteur d'inférence gratuit et open source d'Inco AI qui exécute certains modèles ouverts sur Mac. Ce test s'appuie sur la documentation du projet ; nous ne l'avons pas exécuté. Version examinée : 1.8.2, dernière mise à jour du projet le 14 décembre 2026.",
    metaDescription: "Splash, d'Inco, est un moteur d'IA locale gratuit et open source pour Mac M3 ou plus récent. Installation, prérequis, modèles et limites.",
    readTime: "7 min de lecture",
    leadAnswerBlock: "**Splash s'adresse aux propriétaires d'un Mac M3 ou plus récent qui trouvent les réponses locales trop lentes et peuvent utiliser un des modèles pris en charge.**",
    toc: [
      {
        label: "Points clés",
        anchor: "tldr"
      },
      {
        label: "Qu'est-ce que Splash",
        anchor: "what-is"
      },
      {
        label: "Téléchargement et installation",
        anchor: "download-links"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Prise en main",
        anchor: "getting-started"
      },
      {
        label: "Fonctions principales",
        anchor: "features"
      },
      {
        label: "Modèles pris en charge",
        anchor: "models"
      },
      {
        label: "Chiffres de vitesse",
        anchor: "speed"
      },
      {
        label: "Confidentialité et réseau",
        anchor: "privacy"
      },
      {
        label: "Pour qui est Splash",
        anchor: "who-should-use"
      },
      {
        label: "Limites à connaître",
        anchor: "limits"
      },
      {
        label: "Comparaison avec les alternatives",
        anchor: "alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Sources",
        anchor: "sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Splash accélère l'IA locale sur Apple Silicon : un petit modèle brouillon anticipe, le grand vérifie."
          },
          {
            type: "plain-terms",
            text: "C'est un turbo pour certains modèles sur les Mac récents, pas un outil pour tous les modèles."
          }
        ],
        items: [
          "Gratuit, licence Apache-2.0",
          "M3 ou plus récent et macOS 26.4 minimum",
          "Application Mac et ligne de commande",
          "API locale compatible OpenAI et Anthropic",
          "Seulement certaines familles de modèles"
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu'est-ce que Splash",
        content: "[Splash](https://github.com/incoai/splash) est construit autour du modèle plutôt que pour tout exécuter. Chaque modèle pris en charge est associé à un modèle brouillon entraîné (DFlash 2) et à un code Metal dédié. Le brouillon propose plusieurs tokens et le grand modèle les vérifie en une passe. Inco AI vend aussi un service cloud ; Splash est la partie qui tourne sur votre Mac."
      },
      getIt: {
        id: "download-links",
        title: "Téléchargement et installation",
        columns: [
          "Système",
          "Téléchargement"
        ],
        rows: [
          {
            "Système": "Application Mac",
            "Téléchargement": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "Système": "Ligne de commande (Homebrew)",
            "Téléchargement": "`brew install incoai/tap/splash`"
          },
          {
            "Système": "Toutes les versions",
            "Téléchargement": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        note: "Gratuit. Pas de version Windows ni Linux. Version 1.8.2, publiée le 14 décembre 2026."
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        columns: [
          "Élément",
          "Requis"
        ],
        rows: [
          {
            "Élément": "Puce",
            Requis: "Apple M3+"
          },
          {
            "Élément": "Système d'exploitation",
            Requis: "macOS 26.4+"
          },
          {
            "Élément": "Mémoire pour Qwen3.8-27B 4 bits (conseillée)",
            Requis: "36 GB+ (48 GB)"
          },
          {
            "Élément": "Les petites variantes GGUF tournent avec",
            Requis: "24 GB"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "Prise en main",
        items: [
          "Installer : `brew install incoai/tap/splash`",
          "Lancer un modèle (télécharge le modèle et le brouillon) : `splash serve --model unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_M`",
          "Ouvrir la page de chat intégrée : `http://127.0.0.1:8000`",
          "Ou connecter un agent de code : `splash opencode` / `splash claude` / `splash codex`"
        ],
        note: "Le premier démarrage nécessite Internet pour le téléchargement. Ensuite, `--offline` permet de travailler hors ligne."
      },
      features: {
        id: "features",
        title: "Fonctions principales",
        items: [
          "Points de terminaison Chat, Responses, Completions et Anthropic Messages avec streaming et outils",
          "Réutilise les débuts de prompts en cache et regroupe les requêtes simultanées",
          "Dimensionne mémoire et contexte automatiquement ; limites réglables",
          "Cache SSD jusqu'à 32 Gio par défaut, conservé au redémarrage seulement sur demande",
          "Images en entrée, sortie JSON Schema et adaptateurs LoRA"
        ]
      },
      models: {
        id: "models",
        title: "Modèles pris en charge",
        content: "Splash ne charge pas n'importe quel modèle. Il choisit un brouillon pour ces familles, à partir de fichiers GGUF ou MLX :\n\nQwen4-35B-A3B · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Qwen3.8-Flash-Next · Flint · Inkling-2-Mini"
      },
      speed: {
        id: "speed",
        title: "Chiffres de vitesse",
        content: "Mesures de l'éditeur tirées du README, en tokens générés par seconde. Nous ne les avons pas vérifiées ; elles dépendent du Mac, du modèle et du prompt.",
        columns: [
          "Modèle et Mac",
          "llama.cpp / llama.cpp avec MTP / Splash"
        ],
        rows: [
          {
            "Modèle et Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp avec MTP / Splash": "16 / 27 / 74"
          },
          {
            "Modèle et Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp avec MTP / Splash": "17 / 20 / 92"
          },
          {
            "Modèle et Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp avec MTP / Splash": "69 / – / 175"
          },
          {
            "Modèle et Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp avec MTP / Splash": "66 / – / 209"
          }
        ],
        note: "Le décodage spéculatif n'aide pas autant tous les types de prompts."
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et réseau",
        content: "L'inférence a lieu sur le Mac. Le serveur n'écoute que sur votre ordinateur (`127.0.0.1`) et sans mot de passe par défaut : ajoutez `--api-key` avant de l'ouvrir au réseau. Les modèles viennent de Hugging Face. La politique de confidentialité d'Inco décrit son site et sa plateforme cloud ; nous n'avons pas trouvé de déclaration propre à l'application Splash."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui est Splash",
        items: [
          "Vous avez un Mac M3 ou plus récent avec beaucoup de mémoire",
          "Les agents de code vous paraissent lents",
          "Votre modèle figure sur la liste"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites à connaître",
        items: [
          "Ni Mac Intel, M1, M2, Windows ni Linux",
          "Les autres modèles ne sont pas pris en charge",
          "Projet jeune : première publication en septembre 2026",
          "Les chiffres de vitesse viennent de l'éditeur"
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        title: "Comparaison avec les alternatives",
        columns: [
          "Moteur",
          "Fonctionne sur",
          "À choisir si"
        ],
        rows: [
          {
            Moteur: "[oMLX](/fr/power-local-llm/omlx-review)",
            "Fonctionne sur": "Apple Silicon",
            "À choisir si": "Vous voulez garder de longs contextes d'agents après redémarrage"
          },
          {
            Moteur: "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Fonctionne sur": "Mac · Win · Linux",
            "À choisir si": "Presque tout modèle GGUF sur presque toute machine"
          },
          {
            Moteur: "[Strata](/fr/power-local-llm/strata-review)",
            "Fonctionne sur": "Mac · Win · Linux",
            "À choisir si": "Votre modèle MoE dépasse la mémoire graphique"
          },
          {
            Moteur: "[Basalt](/fr/power-local-llm/basalt-review)",
            "Fonctionne sur": "Nvidia Blackwell",
            "À choisir si": "Vous avez une carte Nvidia Blackwell"
          }
        ],
        note: "[Les huit moteurs d'inférence d'IA locale comparés](/fr/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Splash est-il gratuit ?",
            a: "Oui, open source sous licence Apache-2.0."
          },
          {
            q: "Splash fonctionne-t-il sur un Mac M1 ou M2 ?",
            a: "Non. Il faut un M3 ou plus récent et macOS 26.4 minimum."
          },
          {
            q: "Splash fonctionne-t-il avec Claude Code ?",
            a: "Oui, le projet documente `splash claude` pour utiliser Claude Code avec un serveur Splash lancé."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        links: [
          {
            url: "https://github.com/incoai/splash",
            title: "Splash on GitHub",
            description: "Code source, README et licence."
          },
          {
            url: "https://github.com/incoai/splash/releases",
            title: "Splash releases",
            description: "Numéros de version et dates de publication."
          },
          {
            url: "https://github.com/incoai/splash/blob/main/docs/server.md",
            title: "Splash server documentation",
            description: "Configuration du serveur local et de son API."
          },
          {
            url: "https://inco.ai/blog/splash/",
            title: "Inco: Splash launch post",
            description: "Annonce de l'éditeur, avec ses propres chiffres de vitesse."
          },
          {
            url: "https://inco.ai/legal/privacy/versions/20261207/",
            title: "Inco privacy policy",
            description: "Périmètre de la politique : site web et services cloud."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Les huit moteurs d'inférence d'IA locale comparés](/fr/local-llms/local-ai-engines-compared)",
          "[L'autre nouveau test de moteur](/fr/power-local-llm/basalt-review)",
          "[Combien de VRAM pour un LLM local](/fr/local-llms/how-much-vram-local-llm)"
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    theme: "Overview & Reference",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    heroImage: "/images/splash-review-hero-ja.webp",
    title: "Splashレビュー：Apple Siliconの高速エンジン",
    seoTitle: "Splashレビュー：Apple Siliconの高速エンジン",
    intro: "SplashはInco AIが公開する無料のオープンソース推論エンジンで、特定のオープンモデルをMacで実行します。本レビューはプロジェクトの資料に基づくもので、当サイトでは実行していません。確認したバージョンは1.8.2、最終更新は2026年12月14日です。",
    metaDescription: "IncoのSplashはM3以降のMac向けの無料オープンソースのローカルAIエンジンです。導入方法、要件、対応モデル、速度の公称値、制限を解説します。",
    readTime: "6分で読める",
    leadAnswerBlock: "**Splashは、M3以降のMacでローカルの回答が遅いと感じ、対応モデルを使える人向けです。**",
    toc: [
      {
        label: "重要ポイント",
        anchor: "tldr"
      },
      {
        label: "Splashとは",
        anchor: "what-is"
      },
      {
        label: "ダウンロードと導入",
        anchor: "download-links"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "始め方",
        anchor: "getting-started"
      },
      {
        label: "主な機能",
        anchor: "features"
      },
      {
        label: "対応モデル",
        anchor: "models"
      },
      {
        label: "速度に関する数値",
        anchor: "speed"
      },
      {
        label: "プライバシーとネットワーク",
        anchor: "privacy"
      },
      {
        label: "Splashが向く人",
        anchor: "who-should-use"
      },
      {
        label: "先に知っておきたい制限",
        anchor: "limits"
      },
      {
        label: "他のエンジンとの比較",
        anchor: "alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "出典",
        anchor: "sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Splashは、小さな下書きモデルが先読みし大きなモデルが検証することで、Apple SiliconのローカルAIを速くします。"
          },
          {
            type: "plain-terms",
            text: "新しいMacで特定のモデルを速くするもので、どのモデルにも使えるわけではありません。"
          }
        ],
        items: [
          "無料、Apache-2.0ライセンス",
          "M3以降、macOS 26.4以降",
          "Macアプリとコマンドライン",
          "OpenAI・Anthropic互換のローカルAPI",
          "対応モデルファミリーのみ"
        ]
      },
      overview: {
        id: "what-is",
        title: "Splashとは",
        content: "[Splash](https://github.com/incoai/splash)は何でも実行するのではなく、モデルに合わせて作られています。対応モデルごとに、学習済みの下書きモデル（DFlash 2）と専用のMetalコードを組み合わせます。下書きが複数のトークンを提案し、大きなモデルが一度に検証します。開発元のInco AIはクラウドサービスも販売していますが、Splashは手元のMacで動く部分です。"
      },
      getIt: {
        id: "download-links",
        title: "ダウンロードと導入",
        columns: [
          "システム",
          "ダウンロード"
        ],
        rows: [
          {
            "システム": "Macアプリ",
            "ダウンロード": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "システム": "コマンドライン（Homebrew）",
            "ダウンロード": "`brew install incoai/tap/splash`"
          },
          {
            "システム": "全バージョン",
            "ダウンロード": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        note: "無料です。WindowsとLinux版はありません。バージョン1.8.2は2026年12月14日に公開されました。"
      },
      requirements: {
        id: "requirements",
        title: "動作要件",
        columns: [
          "項目",
          "必要なもの"
        ],
        rows: [
          {
            "項目": "チップ",
            "必要なもの": "Apple M3+"
          },
          {
            "項目": "OS",
            "必要なもの": "macOS 26.4+"
          },
          {
            "項目": "Qwen3.8-27B 4bitのメモリ（推奨）",
            "必要なもの": "36 GB+ (48 GB)"
          },
          {
            "項目": "小さいGGUF版が動くメモリ",
            "必要なもの": "24 GB"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "始め方",
        items: [
          "インストール： `brew install incoai/tap/splash`",
          "モデルを起動（モデルと下書きを取得）： `splash serve --model unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_M`",
          "内蔵チャットページを開く： `http://127.0.0.1:8000`",
          "またはコーディングエージェントを接続： `splash opencode` / `splash claude` / `splash codex`"
        ],
        note: "初回はダウンロードのためネット接続が必要です。以降は`--offline`でオフラインでも起動できます。"
      },
      features: {
        id: "features",
        title: "主な機能",
        items: [
          "Chat、Responses、Completions、Anthropic Messagesの各APIとストリーミング、ツール呼び出し",
          "キャッシュしたプロンプト冒頭を再利用し、同時リクエストをまとめて処理",
          "メモリとコンテキストを自動調整、上限の指定も可能",
          "SSDキャッシュは標準で最大32 GiB、再起動後の保持は指定した場合のみ",
          "画像入力、JSON Schema出力、LoRAアダプター"
        ]
      },
      models: {
        id: "models",
        title: "対応モデル",
        content: "Splashはどんなモデルでも読み込めるわけではありません。次のファミリーにはGGUFまたはMLX形式で下書きモデルが自動選択されます：\n\nQwen4-35B-A3B · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Qwen3.8-Flash-Next · Flint · Inkling-2-Mini"
      },
      speed: {
        id: "speed",
        title: "速度に関する数値",
        content: "READMEに掲載された開発元自身の計測値（1秒あたりの生成トークン）です。当サイトでは検証しておらず、Mac、モデル、プロンプトで変わります。",
        columns: [
          "モデルとMac",
          "llama.cpp / MTP併用 / Splash"
        ],
        rows: [
          {
            "モデルとMac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / MTP併用 / Splash": "16 / 27 / 74"
          },
          {
            "モデルとMac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / MTP併用 / Splash": "17 / 20 / 92"
          },
          {
            "モデルとMac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / MTP併用 / Splash": "69 / – / 175"
          },
          {
            "モデルとMac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / MTP併用 / Splash": "66 / – / 209"
          }
        ],
        note: "投機的デコードの効果はプロンプトの種類で異なります。"
      },
      privacy: {
        id: "privacy",
        title: "プライバシーとネットワーク",
        content: "推論はMac上で行われます。サーバーは標準では自分のコンピュータ（`127.0.0.1`）のみで待ち受け、パスワードがありません。ネットワークに公開する前に`--api-key`を設定してください。モデルはHugging Faceから取得します。Incoのプライバシーポリシーはウェブサイトとクラウド基盤を対象としており、Splashアプリ専用の記載は見つかりませんでした。"
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Splashが向く人",
        items: [
          "メモリに余裕のあるM3以降のMacがある",
          "今のエンジンではコーディングエージェントが遅い",
          "使うモデルが対応リストにある"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "先に知っておきたい制限",
        items: [
          "Intel Mac、M1、M2、Windows、Linuxは非対応",
          "その他のモデルは非対応",
          "新しいプロジェクト（初公開は2026年9月）",
          "速度の数値は開発元によるもの"
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        title: "他のエンジンとの比較",
        columns: [
          "エンジン",
          "対応環境",
          "選ぶ場面"
        ],
        rows: [
          {
            "エンジン": "[oMLX](/ja/power-local-llm/omlx-review)",
            "対応環境": "Apple Silicon",
            "選ぶ場面": "長いエージェント文脈を再起動後も使いたい"
          },
          {
            "エンジン": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "対応環境": "Mac · Win · Linux",
            "選ぶ場面": "ほぼどのPCでもほぼどのGGUFモデルを動かしたい"
          },
          {
            "エンジン": "[Strata](/ja/power-local-llm/strata-review)",
            "対応環境": "Mac · Win · Linux",
            "選ぶ場面": "MoEモデルがGPUメモリより大きい"
          },
          {
            "エンジン": "[Basalt](/ja/power-local-llm/basalt-review)",
            "対応環境": "Nvidia Blackwell",
            "選ぶ場面": "Nvidia Blackwellのカードがある"
          }
        ],
        note: "[ローカルAI推論エンジン8種の比較](/ja/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Splashは無料ですか？",
            a: "はい、Apache-2.0のオープンソースです。"
          },
          {
            q: "M1やM2のMacで動きますか？",
            a: "いいえ。M3以降とmacOS 26.4以降が必要です。"
          },
          {
            q: "Claude Codeで使えますか？",
            a: "はい。起動中のSplashサーバーでClaude Codeを使う`splash claude`が案内されています。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        links: [
          {
            url: "https://github.com/incoai/splash",
            title: "Splash on GitHub",
            description: "ソースコード、README、ライセンス。"
          },
          {
            url: "https://github.com/incoai/splash/releases",
            title: "Splash releases",
            description: "バージョン番号とリリース日。"
          },
          {
            url: "https://github.com/incoai/splash/blob/main/docs/server.md",
            title: "Splash server documentation",
            description: "ローカルサーバーと API の設定方法。"
          },
          {
            url: "https://inco.ai/blog/splash/",
            title: "Inco: Splash launch post",
            description: "開発元の発表(開発元による速度の数値を含む)。"
          },
          {
            url: "https://inco.ai/legal/privacy/versions/20261207/",
            title: "Inco privacy policy",
            description: "ポリシーの対象:ウェブサイトとクラウドサービス。"
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルAI推論エンジン8種の比較](/ja/local-llms/local-ai-engines-compared)",
          "[もう一つの新エンジンレビュー](/ja/power-local-llm/basalt-review)",
          "[ローカルLLMに必要なVRAM](/ja/local-llms/how-much-vram-local-llm)"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    theme: "Overview & Reference",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    heroImage: "/images/splash-review-hero-zh.webp",
    title: "Splash 评测：Apple Silicon 上的快速引擎",
    seoTitle: "Splash 评测：Apple Silicon 上的快速引擎",
    intro: "Splash 是 Inco AI 推出的免费开源推理引擎，可在 Mac 上运行特定的开放模型。本评测基于项目文档，我们没有亲自运行。评测版本：1.8.2，项目最近更新于 2026年12月14日。",
    metaDescription: "Inco 的 Splash 是一款免费开源的本地 AI 引擎，适用于 M3 及以上 Mac。本文介绍安装方法、运行要求、支持模型、速度数据和限制。",
    readTime: "6 分钟阅读",
    leadAnswerBlock: "**Splash 适合拥有 M3 及以上 Mac、觉得本地回答太慢、并且能使用其支持模型的人。**",
    toc: [
      {
        label: "核心要点",
        anchor: "tldr"
      },
      {
        label: "Splash 是什么",
        anchor: "what-is"
      },
      {
        label: "下载与安装",
        anchor: "download-links"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "上手步骤",
        anchor: "getting-started"
      },
      {
        label: "主要功能",
        anchor: "features"
      },
      {
        label: "支持的模型",
        anchor: "models"
      },
      {
        label: "速度数据",
        anchor: "speed"
      },
      {
        label: "隐私与网络",
        anchor: "privacy"
      },
      {
        label: "适合谁使用 Splash",
        anchor: "who-should-use"
      },
      {
        label: "需要先了解的限制",
        anchor: "limits"
      },
      {
        label: "与其他引擎比较",
        anchor: "alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "来源",
        anchor: "sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Splash 让小型草稿模型提前猜测、大模型校验，从而加快 Apple Silicon 上的本地 AI。"
          },
          {
            type: "plain-terms",
            text: "它是新款 Mac 上特定模型的“加速器”，并非适用于所有模型。"
          }
        ],
        items: [
          "免费，Apache-2.0 许可证",
          "M3 及以上、macOS 26.4 及以上",
          "Mac 应用和命令行",
          "兼容 OpenAI 和 Anthropic 的本地 API",
          "仅支持列出的模型系列"
        ]
      },
      overview: {
        id: "what-is",
        title: "Splash 是什么",
        content: "[Splash](https://github.com/incoai/splash) 是围绕模型构建的，而不是为了运行一切。每个受支持的模型都配有训练好的草稿模型（DFlash 2）和专门编写的 Metal 代码。草稿模型提出多个词元，大模型一次性校验。开发方 Inco AI 同时销售云端服务；Splash 是运行在你自己 Mac 上的部分。"
      },
      getIt: {
        id: "download-links",
        title: "下载与安装",
        columns: [
          "系统",
          "下载"
        ],
        rows: [
          {
            "系统": "Mac 应用",
            "下载": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "系统": "命令行（Homebrew）",
            "下载": "`brew install incoai/tap/splash`"
          },
          {
            "系统": "所有版本",
            "下载": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        note: "免费。没有 Windows 或 Linux 版本。版本 1.8.2 发布于 2026年12月14日。"
      },
      requirements: {
        id: "requirements",
        title: "运行要求",
        columns: [
          "项目",
          "需要"
        ],
        rows: [
          {
            "项目": "芯片",
            "需要": "Apple M3+"
          },
          {
            "项目": "操作系统",
            "需要": "macOS 26.4+"
          },
          {
            "项目": "运行 Qwen3.8-27B 4-bit 的内存（推荐）",
            "需要": "36 GB+ (48 GB)"
          },
          {
            "项目": "较小 GGUF 版本可运行的内存",
            "需要": "24 GB"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "上手步骤",
        items: [
          "安装： `brew install incoai/tap/splash`",
          "启动模型（会下载模型和草稿模型）： `splash serve --model unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_M`",
          "打开内置聊天页面： `http://127.0.0.1:8000`",
          "或连接编程智能体： `splash opencode` / `splash claude` / `splash codex`"
        ],
        note: "首次启动需要联网下载。之后可用 `--offline` 离线启动。"
      },
      features: {
        id: "features",
        title: "主要功能",
        items: [
          "Chat、Responses、Completions 和 Anthropic Messages 接口，支持流式输出和工具调用",
          "复用缓存的提示词开头，并对并发请求做批处理",
          "自动分配内存和上下文，也可设置上限",
          "SSD 缓存默认最多 32 GiB，重启后仅在指定时保留",
          "支持图像输入、JSON Schema 输出和 LoRA 适配器"
        ]
      },
      models: {
        id: "models",
        title: "支持的模型",
        content: "Splash 不能加载任意模型。以下系列可使用 GGUF 或 MLX 文件，并自动选择草稿模型：\n\nQwen4-35B-A3B · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Qwen3.8-Flash-Next · Flint · Inkling-2-Mini"
      },
      speed: {
        id: "speed",
        title: "速度数据",
        content: "以下是开发方在 README 中给出的自测数据（每秒生成词元数）。我们未做验证，结果取决于 Mac、模型和提示词。",
        columns: [
          "模型与 Mac",
          "llama.cpp / llama.cpp 加 MTP / Splash"
        ],
        rows: [
          {
            "模型与 Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp 加 MTP / Splash": "16 / 27 / 74"
          },
          {
            "模型与 Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp 加 MTP / Splash": "17 / 20 / 92"
          },
          {
            "模型与 Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp 加 MTP / Splash": "69 / – / 175"
          },
          {
            "模型与 Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp 加 MTP / Splash": "66 / – / 209"
          }
        ],
        note: "推测解码对不同类型提示词的帮助程度不同。"
      },
      privacy: {
        id: "privacy",
        title: "隐私与网络",
        content: "推理在 Mac 上进行。服务器默认只监听本机（`127.0.0.1`）且没有密码，开放到网络前请设置 `--api-key`。模型从 Hugging Face 下载。Inco 公布的隐私政策针对其网站和云平台，我们没有找到专门针对 Splash 应用的说明。"
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁使用 Splash",
        items: [
          "拥有内存充足的 M3 及以上 Mac",
          "觉得当前引擎下编程智能体很慢",
          "所用模型在支持列表中"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "需要先了解的限制",
        items: [
          "不支持 Intel Mac、M1、M2、Windows 和 Linux",
          "不支持列表之外的模型",
          "项目较新：2026 年 9 月首次发布",
          "速度数据来自开发方"
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        title: "与其他引擎比较",
        columns: [
          "引擎",
          "运行平台",
          "适合情况"
        ],
        rows: [
          {
            "引擎": "[oMLX](/zh/power-local-llm/omlx-review)",
            "运行平台": "Apple Silicon",
            "适合情况": "希望长上下文在重启后仍被缓存"
          },
          {
            "引擎": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "运行平台": "Mac · Win · Linux",
            "适合情况": "想在几乎任何电脑上运行几乎任何 GGUF 模型"
          },
          {
            "引擎": "[Strata](/zh/power-local-llm/strata-review)",
            "运行平台": "Mac · Win · Linux",
            "适合情况": "MoE 模型超出显存"
          },
          {
            "引擎": "[Basalt](/zh/power-local-llm/basalt-review)",
            "运行平台": "Nvidia Blackwell",
            "适合情况": "拥有 Nvidia Blackwell 显卡"
          }
        ],
        note: "[8 个本地 AI 推理引擎对比](/zh/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Splash 免费吗？",
            a: "是的，以 Apache-2.0 许可证开源。"
          },
          {
            q: "M1 或 M2 的 Mac 能用吗？",
            a: "不能。需要 M3 及以上和 macOS 26.4 及以上。"
          },
          {
            q: "Splash 支持 Claude Code 吗？",
            a: "支持，项目文档提供 `splash claude`，让 Claude Code 连接正在运行的 Splash 服务器。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        links: [
          {
            url: "https://github.com/incoai/splash",
            title: "Splash on GitHub",
            description: "源代码、README 和许可证。"
          },
          {
            url: "https://github.com/incoai/splash/releases",
            title: "Splash releases",
            description: "版本号与发布日期。"
          },
          {
            url: "https://github.com/incoai/splash/blob/main/docs/server.md",
            title: "Splash server documentation",
            description: "本地服务器及其 API 的设置方法。"
          },
          {
            url: "https://inco.ai/blog/splash/",
            title: "Inco: Splash launch post",
            description: "开发方的发布公告,含其自行给出的速度数据。"
          },
          {
            url: "https://inco.ai/legal/privacy/versions/20261207/",
            title: "Inco privacy policy",
            description: "隐私政策的适用范围:网站与云服务。"
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[8 个本地 AI 推理引擎对比](/zh/local-llms/local-ai-engines-compared)",
          "[另一款新引擎评测](/zh/power-local-llm/basalt-review)",
          "[本地大模型需要多少显存](/zh/local-llms/how-much-vram-local-llm)"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    theme: "Overview & Reference",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    heroImage: "/images/splash-review-hero-pt.webp",
    title: "Análise do Splash: IA local rápida no Apple Silicon",
    seoTitle: "Análise do Splash: IA local rápida no Apple Silicon",
    intro: "O Splash é um motor de inferência gratuito e de código aberto da Inco AI que roda modelos abertos específicos no Mac. Esta análise se baseia na documentação do projeto; não o executamos. Versão analisada: 1.8.2, última atualização do projeto em 14 de dezembro de 2026.",
    metaDescription: "O Splash, da Inco, é um motor de IA local gratuito e de código aberto para Macs M3 ou mais novos. Instalação, requisitos, modelos e limites.",
    readTime: "7 min de leitura",
    leadAnswerBlock: "**O Splash é para quem tem um Mac M3 ou mais novo, acha as respostas locais lentas e pode usar um dos modelos aceitos.**",
    toc: [
      {
        label: "Pontos principais",
        anchor: "tldr"
      },
      {
        label: "O que é o Splash",
        anchor: "what-is"
      },
      {
        label: "Download e instalação",
        anchor: "download-links"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Primeiros passos",
        anchor: "getting-started"
      },
      {
        label: "Principais recursos",
        anchor: "features"
      },
      {
        label: "Modelos aceitos",
        anchor: "models"
      },
      {
        label: "Números de velocidade",
        anchor: "speed"
      },
      {
        label: "Privacidade e rede",
        anchor: "privacy"
      },
      {
        label: "Para quem é o Splash",
        anchor: "who-should-use"
      },
      {
        label: "Limites importantes",
        anchor: "limits"
      },
      {
        label: "Comparação com alternativas",
        anchor: "alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Fontes",
        anchor: "sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Splash acelera a IA local no Apple Silicon: um modelo rascunho pequeno se adianta e o grande confere."
          },
          {
            type: "plain-terms",
            text: "É um turbo para certos modelos em Macs recentes, não uma ferramenta para qualquer modelo."
          }
        ],
        items: [
          "Gratuito, licença Apache-2.0",
          "M3 ou mais novo e macOS 26.4 ou superior",
          "App de Mac e linha de comando",
          "API local compatível com OpenAI e Anthropic",
          "Apenas famílias de modelos específicas"
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o Splash",
        content: "O [Splash](https://github.com/incoai/splash) é construído em torno do modelo em vez de tentar rodar tudo. Cada modelo aceito é combinado com um modelo rascunho treinado (DFlash 2) e com código Metal próprio. O rascunho propõe vários tokens e o modelo grande confere de uma vez. A Inco AI também vende um serviço em nuvem; o Splash é a parte que roda no seu Mac."
      },
      getIt: {
        id: "download-links",
        title: "Download e instalação",
        columns: [
          "Sistema",
          "Download"
        ],
        rows: [
          {
            Sistema: "App de Mac",
            Download: "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            Sistema: "Linha de comando (Homebrew)",
            Download: "`brew install incoai/tap/splash`"
          },
          {
            Sistema: "Todas as versões",
            Download: "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        note: "Gratuito. Não há versão para Windows ou Linux. Versão 1.8.2, publicada em 14 de dezembro de 2026."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        columns: [
          "Item",
          "Necessário"
        ],
        rows: [
          {
            Item: "Chip",
            "Necessário": "Apple M3+"
          },
          {
            Item: "Sistema operacional",
            "Necessário": "macOS 26.4+"
          },
          {
            Item: "Memória para Qwen3.8-27B 4 bits (recomendada)",
            "Necessário": "36 GB+ (48 GB)"
          },
          {
            Item: "Variantes GGUF menores rodam com",
            "Necessário": "24 GB"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "Primeiros passos",
        items: [
          "Instalar: `brew install incoai/tap/splash`",
          "Iniciar um modelo (baixa o modelo e o rascunho): `splash serve --model unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_M`",
          "Abrir a página de chat embutida: `http://127.0.0.1:8000`",
          "Ou conectar um agente de código: `splash opencode` / `splash claude` / `splash codex`"
        ],
        note: "A primeira execução precisa de internet para o download. Depois, `--offline` permite usar sem rede."
      },
      features: {
        id: "features",
        title: "Principais recursos",
        items: [
          "Endpoints Chat, Responses, Completions e Anthropic Messages com streaming e ferramentas",
          "Reaproveita o início de prompts em cache e agrupa requisições simultâneas",
          "Dimensiona memória e contexto automaticamente; limites ajustáveis",
          "Cache em SSD de até 32 GiB por padrão, mantido após reiniciar só se você pedir",
          "Entrada de imagens, saída JSON Schema e adaptadores LoRA"
        ]
      },
      models: {
        id: "models",
        title: "Modelos aceitos",
        content: "O Splash não carrega qualquer modelo. Ele escolhe um rascunho para estas famílias, a partir de arquivos GGUF ou MLX:\n\nQwen4-35B-A3B · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Qwen3.8-Flash-Next · Flint · Inkling-2-Mini"
      },
      speed: {
        id: "speed",
        title: "Números de velocidade",
        content: "Medições do próprio criador, do README, em tokens gerados por segundo. Não as verificamos; dependem do Mac, do modelo e do prompt.",
        columns: [
          "Modelo e Mac",
          "llama.cpp / llama.cpp com MTP / Splash"
        ],
        rows: [
          {
            "Modelo e Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / llama.cpp com MTP / Splash": "16 / 27 / 74"
          },
          {
            "Modelo e Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / llama.cpp com MTP / Splash": "17 / 20 / 92"
          },
          {
            "Modelo e Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / llama.cpp com MTP / Splash": "69 / – / 175"
          },
          {
            "Modelo e Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / llama.cpp com MTP / Splash": "66 / – / 209"
          }
        ],
        note: "A decodificação especulativa não ajuda todos os tipos de prompt na mesma medida."
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e rede",
        content: "A inferência acontece no Mac. O servidor escuta apenas no seu computador (`127.0.0.1`) e não tem senha por padrão: use `--api-key` antes de abri-lo na rede. Os modelos vêm do Hugging Face. A política de privacidade da Inco descreve o site e a plataforma em nuvem; não encontramos uma declaração própria para o app Splash."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é o Splash",
        items: [
          "Você tem um Mac M3 ou mais novo com bastante memória",
          "Agentes de código estão lentos no motor atual",
          "Seu modelo está na lista"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites importantes",
        items: [
          "Sem Mac Intel, M1, M2, Windows ou Linux",
          "Outros modelos não são aceitos",
          "Projeto jovem: publicado pela primeira vez em setembro de 2026",
          "Os números de velocidade são do criador"
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        title: "Comparação com alternativas",
        columns: [
          "Motor",
          "Roda em",
          "Escolha quando"
        ],
        rows: [
          {
            Motor: "[oMLX](/pt/power-local-llm/omlx-review)",
            "Roda em": "Apple Silicon",
            "Escolha quando": "Você quer manter contextos longos de agentes após reiniciar"
          },
          {
            Motor: "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Roda em": "Mac · Win · Linux",
            "Escolha quando": "Quase qualquer modelo GGUF em quase qualquer computador"
          },
          {
            Motor: "[Strata](/pt/power-local-llm/strata-review)",
            "Roda em": "Mac · Win · Linux",
            "Escolha quando": "Seu modelo MoE é maior que a memória de vídeo"
          },
          {
            Motor: "[Basalt](/pt/power-local-llm/basalt-review)",
            "Roda em": "Nvidia Blackwell",
            "Escolha quando": "Você tem uma placa Nvidia Blackwell"
          }
        ],
        note: "[Os oito motores de inferência de IA local comparados](/pt/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Splash é gratuito?",
            a: "Sim, é de código aberto sob Apache-2.0."
          },
          {
            q: "O Splash roda em Mac M1 ou M2?",
            a: "Não. Exige M3 ou mais novo e macOS 26.4 ou superior."
          },
          {
            q: "O Splash funciona com o Claude Code?",
            a: "Sim, o projeto documenta `splash claude` para usar o Claude Code com um servidor Splash em execução."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        links: [
          {
            url: "https://github.com/incoai/splash",
            title: "Splash on GitHub",
            description: "Código-fonte, README e licença."
          },
          {
            url: "https://github.com/incoai/splash/releases",
            title: "Splash releases",
            description: "Números de versão e datas de lançamento."
          },
          {
            url: "https://github.com/incoai/splash/blob/main/docs/server.md",
            title: "Splash server documentation",
            description: "Como configurar o servidor local e sua API."
          },
          {
            url: "https://inco.ai/blog/splash/",
            title: "Inco: Splash launch post",
            description: "Anúncio do fabricante, com os números de velocidade dele."
          },
          {
            url: "https://inco.ai/legal/privacy/versions/20261207/",
            title: "Inco privacy policy",
            description: "O que a política cobre: site e serviços em nuvem."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Os oito motores de inferência de IA local comparados](/pt/local-llms/local-ai-engines-compared)",
          "[A outra análise de motor nova](/pt/power-local-llm/basalt-review)",
          "[Quanta VRAM um LLM local precisa](/pt/local-llms/how-much-vram-local-llm)"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    theme: "Overview & Reference",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    heroImage: "/images/splash-review-hero-ar.webp",
    title: "مراجعة Splash: محرك سريع على Apple Silicon",
    seoTitle: "مراجعة Splash: محرك سريع على Apple Silicon",
    intro: "Splash محرك استدلال مجاني ومفتوح المصدر من Inco AI يشغّل نماذج مفتوحة محددة على Mac. تستند هذه المراجعة إلى توثيق المشروع ولم نشغّله بأنفسنا. الإصدار المُراجَع 1.8.2، وآخر تحديث للمشروع 14 ديسمبر 2026.",
    metaDescription: "Splash من Inco محرك ذكاء اصطناعي محلي مجاني ومفتوح المصدر لأجهزة Mac بمعالج M3 أو أحدث. التثبيت والمتطلبات والنماذج والقيود.",
    readTime: "7 دقائق قراءة",
    leadAnswerBlock: "**Splash مناسب لمن لديه Mac بمعالج M3 أو أحدث ويجد الإجابات المحلية بطيئة ويمكنه استخدام أحد النماذج المدعومة.**",
    toc: [
      {
        label: "النقاط الرئيسية",
        anchor: "tldr"
      },
      {
        label: "ما هو Splash",
        anchor: "what-is"
      },
      {
        label: "التنزيل والتثبيت",
        anchor: "download-links"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "خطوات البدء",
        anchor: "getting-started"
      },
      {
        label: "الميزات الرئيسية",
        anchor: "features"
      },
      {
        label: "النماذج المدعومة",
        anchor: "models"
      },
      {
        label: "أرقام السرعة",
        anchor: "speed"
      },
      {
        label: "الخصوصية والشبكة",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب Splash",
        anchor: "who-should-use"
      },
      {
        label: "قيود ينبغي معرفتها",
        anchor: "limits"
      },
      {
        label: "مقارنة مع البدائل",
        anchor: "alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "المصادر",
        anchor: "sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "يسرّع Splash الذكاء الاصطناعي المحلي على Apple Silicon: نموذج مسودة صغير يسبق ونموذج كبير يتحقق."
          },
          {
            type: "plain-terms",
            text: "هو مسرّع لنماذج معينة على أجهزة Mac الحديثة، وليس أداة لكل النماذج."
          }
        ],
        items: [
          "مجاني بترخيص Apache-2.0",
          "M3 أو أحدث وmacOS 26.4 أو أحدث",
          "تطبيق Mac وسطر أوامر",
          "واجهة محلية متوافقة مع OpenAI وAnthropic",
          "عائلات نماذج محددة فقط"
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو Splash",
        content: "بُني [Splash](https://github.com/incoai/splash) حول النموذج لا لتشغيل كل شيء. يقترن كل نموذج مدعوم بنموذج مسودة مدرَّب (DFlash 2) وبشيفرة Metal خاصة به. تقترح المسودة عدة رموز ويتحقق النموذج الكبير منها دفعة واحدة. تبيع Inco AI أيضًا خدمة سحابية، أما Splash فهو الجزء الذي يعمل على جهازك."
      },
      getIt: {
        id: "download-links",
        title: "التنزيل والتثبيت",
        columns: [
          "النظام",
          "التنزيل"
        ],
        rows: [
          {
            "النظام": "تطبيق Mac",
            "التنزيل": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "النظام": "سطر الأوامر (Homebrew)",
            "التنزيل": "`brew install incoai/tap/splash`"
          },
          {
            "النظام": "كل الإصدارات",
            "التنزيل": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        note: "مجاني. لا يوجد إصدار لـ Windows أو Linux. صدر الإصدار 1.8.2 في 14 ديسمبر 2026."
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        columns: [
          "البند",
          "المطلوب"
        ],
        rows: [
          {
            "البند": "المعالج",
            "المطلوب": "Apple M3+"
          },
          {
            "البند": "نظام التشغيل",
            "المطلوب": "macOS 26.4+"
          },
          {
            "البند": "الذاكرة لـ Qwen3.8-27B بدقة 4 بت (الموصى بها)",
            "المطلوب": "36 GB+ (48 GB)"
          },
          {
            "البند": "إصدارات GGUF الأصغر تعمل مع",
            "المطلوب": "24 GB"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "خطوات البدء",
        items: [
          "التثبيت: `brew install incoai/tap/splash`",
          "تشغيل نموذج (يُنزّل النموذج والمسودة): `splash serve --model unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_M`",
          "فتح صفحة المحادثة المدمجة: `http://127.0.0.1:8000`",
          "أو توصيل وكيل برمجة: `splash opencode` / `splash claude` / `splash codex`"
        ],
        note: "يحتاج التشغيل الأول إلى الإنترنت للتنزيل. ويمكن لاحقًا العمل دون اتصال باستخدام `--offline`."
      },
      features: {
        id: "features",
        title: "الميزات الرئيسية",
        items: [
          "نقاط Chat وResponses وCompletions وAnthropic Messages مع البث واستدعاء الأدوات",
          "يعيد استخدام بدايات الموجّهات المخزنة ويجمّع الطلبات المتزامنة",
          "يضبط الذاكرة والسياق تلقائيًا ويمكن تحديد سقف",
          "ذاكرة SSD مؤقتة حتى 32 GiB افتراضيًا، ولا تبقى بعد إعادة التشغيل إلا بطلبك",
          "إدخال الصور ومخرجات JSON Schema ومحولات LoRA"
        ]
      },
      models: {
        id: "models",
        title: "النماذج المدعومة",
        content: "لا يحمّل Splash أي نموذج تشاء. يختار مسودة لهذه العائلات من ملفات GGUF أو MLX:\n\nQwen4-35B-A3B · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Qwen3.8-Flash-Next · Flint · Inkling-2-Mini"
      },
      speed: {
        id: "speed",
        title: "أرقام السرعة",
        content: "قياسات المطوّر نفسه من ملف README بعدد الرموز المولّدة في الثانية. لم نتحقق منها، وتعتمد على الجهاز والنموذج والموجّه.",
        columns: [
          "النموذج والجهاز",
          "llama.cpp / مع MTP / Splash"
        ],
        rows: [
          {
            "النموذج والجهاز": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / مع MTP / Splash": "16 / 27 / 74"
          },
          {
            "النموذج والجهاز": "Qwen3.8-27B, M3 Max",
            "llama.cpp / مع MTP / Splash": "17 / 20 / 92"
          },
          {
            "النموذج والجهاز": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / مع MTP / Splash": "69 / – / 175"
          },
          {
            "النموذج والجهاز": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / مع MTP / Splash": "66 / – / 209"
          }
        ],
        note: "لا يفيد فك الترميز التخميني كل أنواع الموجّهات بالقدر نفسه."
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والشبكة",
        content: "يجري الاستدلال على الجهاز. يستمع الخادم افتراضيًا على جهازك فقط (`127.0.0.1`) وبلا كلمة مرور، فأضف `--api-key` قبل فتحه على الشبكة. تُنزّل النماذج من Hugging Face. تصف سياسة خصوصية Inco موقعها ومنصتها السحابية، ولم نجد بيانًا خاصًا بتطبيق Splash."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب Splash",
        items: [
          "لديك Mac بمعالج M3 أو أحدث وذاكرة وفيرة",
          "وكلاء البرمجة بطيئون على محركك الحالي",
          "نموذجك ضمن القائمة"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "قيود ينبغي معرفتها",
        items: [
          "لا يدعم أجهزة Intel أو M1 أو M2 أو Windows أو Linux",
          "النماذج الأخرى غير مدعومة",
          "مشروع حديث نُشر أول مرة في سبتمبر 2026",
          "أرقام السرعة من المطوّر"
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        title: "مقارنة مع البدائل",
        columns: [
          "المحرك",
          "يعمل على",
          "اختره عندما"
        ],
        rows: [
          {
            "المحرك": "[oMLX](/ar/power-local-llm/omlx-review)",
            "يعمل على": "Apple Silicon",
            "اختره عندما": "تريد الاحتفاظ بسياقات الوكلاء الطويلة بعد إعادة التشغيل"
          },
          {
            "المحرك": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "يعمل على": "Mac · Win · Linux",
            "اختره عندما": "تريد تشغيل أي نموذج GGUF تقريبًا على أي جهاز تقريبًا"
          },
          {
            "المحرك": "[Strata](/ar/power-local-llm/strata-review)",
            "يعمل على": "Mac · Win · Linux",
            "اختره عندما": "نموذج MoE أكبر من ذاكرة الرسوميات"
          },
          {
            "المحرك": "[Basalt](/ar/power-local-llm/basalt-review)",
            "يعمل على": "Nvidia Blackwell",
            "اختره عندما": "لديك بطاقة Nvidia Blackwell"
          }
        ],
        note: "[مقارنة محركات استدلال الذكاء الاصطناعي المحلي الثمانية](/ar/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Splash مجاني؟",
            a: "نعم، مفتوح المصدر بترخيص Apache-2.0."
          },
          {
            q: "هل يعمل على Mac بمعالج M1 أو M2؟",
            a: "لا. يتطلب M3 أو أحدث وmacOS 26.4 أو أحدث."
          },
          {
            q: "هل يعمل مع Claude Code؟",
            a: "نعم، يوثّق المشروع الأمر `splash claude` لاستخدام Claude Code مع خادم Splash يعمل."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        links: [
          {
            url: "https://github.com/incoai/splash",
            title: "Splash on GitHub",
            description: "الشيفرة المصدرية وملف README والترخيص."
          },
          {
            url: "https://github.com/incoai/splash/releases",
            title: "Splash releases",
            description: "أرقام الإصدارات وتواريخ نشرها."
          },
          {
            url: "https://github.com/incoai/splash/blob/main/docs/server.md",
            title: "Splash server documentation",
            description: "طريقة إعداد الخادم المحلي وواجهته البرمجية."
          },
          {
            url: "https://inco.ai/blog/splash/",
            title: "Inco: Splash launch post",
            description: "إعلان الشركة المطوّرة، بما فيه أرقام السرعة الخاصة بها."
          },
          {
            url: "https://inco.ai/legal/privacy/versions/20261207/",
            title: "Inco privacy policy",
            description: "ما تشمله السياسة: الموقع والخدمات السحابية."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "اقرأ أيضًا",
        items: [
          "[مقارنة محركات استدلال الذكاء الاصطناعي المحلي الثمانية](/ar/local-llms/local-ai-engines-compared)",
          "[مراجعة المحرك الجديد الآخر](/ar/power-local-llm/basalt-review)",
          "[كم من VRAM يحتاج النموذج المحلي](/ar/local-llms/how-much-vram-local-llm)"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    theme: "Overview & Reference",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    heroImage: "/images/splash-review-hero-ko.webp",
    title: "Splash 리뷰: Apple Silicon용 빠른 로컬 AI 엔진",
    seoTitle: "Splash 리뷰: Apple Silicon용 빠른 로컬 AI 엔진",
    intro: "Splash는 Inco AI가 공개한 무료 오픈 소스 추론 엔진으로, 특정 오픈 모델을 Mac에서 실행합니다. 이 리뷰는 프로젝트 문서를 바탕으로 하며 직접 실행해 보지는 않았습니다. 검토 버전 1.8.2, 프로젝트 최종 업데이트 2026년 12월 14일.",
    metaDescription: "Inco의 Splash는 M3 이상 Mac용 무료 오픈 소스 로컬 AI 엔진입니다. 설치, 요구 사항, 지원 모델, 속도 수치와 한계를 정리합니다.",
    readTime: "6분 읽기",
    leadAnswerBlock: "**Splash는 M3 이상 Mac에서 로컬 응답이 느리다고 느끼고 지원 모델을 쓸 수 있는 사람에게 맞습니다.**",
    toc: [
      {
        label: "핵심 내용",
        anchor: "tldr"
      },
      {
        label: "Splash란",
        anchor: "what-is"
      },
      {
        label: "다운로드와 설치",
        anchor: "download-links"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "시작하기",
        anchor: "getting-started"
      },
      {
        label: "주요 기능",
        anchor: "features"
      },
      {
        label: "지원 모델",
        anchor: "models"
      },
      {
        label: "속도 수치",
        anchor: "speed"
      },
      {
        label: "개인정보와 네트워크",
        anchor: "privacy"
      },
      {
        label: "Splash가 맞는 사람",
        anchor: "who-should-use"
      },
      {
        label: "먼저 알아둘 한계",
        anchor: "limits"
      },
      {
        label: "대안 비교",
        anchor: "alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "출처",
        anchor: "sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Splash는 작은 초안 모델이 앞서 추측하고 큰 모델이 검증해 Apple Silicon의 로컬 AI를 빠르게 합니다."
          },
          {
            type: "plain-terms",
            text: "최신 Mac에서 특정 모델을 빠르게 해 주는 도구이며 모든 모델용은 아닙니다."
          }
        ],
        items: [
          "무료, Apache-2.0 라이선스",
          "M3 이상, macOS 26.4 이상",
          "Mac 앱과 명령줄",
          "OpenAI 및 Anthropic 호환 로컬 API",
          "지원 모델 계열만 가능"
        ]
      },
      overview: {
        id: "what-is",
        title: "Splash란",
        content: "[Splash](https://github.com/incoai/splash)는 모든 모델을 돌리기보다 모델에 맞춰 만들었습니다. 지원 모델마다 학습된 초안 모델(DFlash 2)과 전용 Metal 코드를 짝짓습니다. 초안이 여러 토큰을 제안하면 큰 모델이 한 번에 검증합니다. 개발사 Inco AI는 클라우드 서비스도 판매하며, Splash는 내 Mac에서 실행되는 부분입니다."
      },
      getIt: {
        id: "download-links",
        title: "다운로드와 설치",
        columns: [
          "시스템",
          "다운로드"
        ],
        rows: [
          {
            "시스템": "Mac 앱",
            "다운로드": "[Splash.dmg](https://github.com/incoai/splash/releases/latest/download/Splash.dmg)"
          },
          {
            "시스템": "명령줄(Homebrew)",
            "다운로드": "`brew install incoai/tap/splash`"
          },
          {
            "시스템": "모든 버전",
            "다운로드": "[GitHub Releases](https://github.com/incoai/splash/releases)"
          }
        ],
        note: "무료입니다. Windows와 Linux 버전은 없습니다. 버전 1.8.2은 2026년 12월 14일에 공개되었습니다."
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        columns: [
          "항목",
          "필요한 것"
        ],
        rows: [
          {
            "항목": "칩",
            "필요한 것": "Apple M3+"
          },
          {
            "항목": "운영체제",
            "필요한 것": "macOS 26.4+"
          },
          {
            "항목": "Qwen3.8-27B 4비트용 메모리(권장)",
            "필요한 것": "36 GB+ (48 GB)"
          },
          {
            "항목": "작은 GGUF 버전이 도는 메모리",
            "필요한 것": "24 GB"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "시작하기",
        items: [
          "설치: `brew install incoai/tap/splash`",
          "모델 시작(모델과 초안 다운로드): `splash serve --model unsloth/Qwen3.8-27B-GGUF:UD-Q4_K_M`",
          "내장 채팅 페이지 열기: `http://127.0.0.1:8000`",
          "또는 코딩 에이전트 연결: `splash opencode` / `splash claude` / `splash codex`"
        ],
        note: "처음 시작할 때는 다운로드를 위해 인터넷이 필요합니다. 이후에는 `--offline`으로 오프라인 실행이 가능합니다."
      },
      features: {
        id: "features",
        title: "주요 기능",
        items: [
          "Chat, Responses, Completions, Anthropic Messages 엔드포인트와 스트리밍, 도구 호출",
          "캐시한 프롬프트 앞부분 재사용과 동시 요청 묶음 처리",
          "메모리와 컨텍스트 자동 설정, 상한 지정 가능",
          "SSD 캐시는 기본 최대 32 GiB, 재시작 후 유지는 지정할 때만",
          "이미지 입력, JSON Schema 출력, LoRA 어댑터"
        ]
      },
      models: {
        id: "models",
        title: "지원 모델",
        content: "Splash는 아무 모델이나 불러오지 않습니다. 다음 계열은 GGUF 또는 MLX 파일에서 초안 모델이 자동 선택됩니다:\n\nQwen4-35B-A3B · Qwen3.8-27B · Qwen3.6-35B-A3B · Qwen3.5-122B-A10B · Qwen3.8-Flash-Next · Flint · Inkling-2-Mini"
      },
      speed: {
        id: "speed",
        title: "속도 수치",
        content: "README에 실린 개발사 자체 측정값(초당 생성 토큰)입니다. 직접 검증하지 않았으며 Mac, 모델, 프롬프트에 따라 달라집니다.",
        columns: [
          "모델과 Mac",
          "llama.cpp / MTP 사용 llama.cpp / Splash"
        ],
        rows: [
          {
            "모델과 Mac": "Qwen3.8-27B, M5 Pro",
            "llama.cpp / MTP 사용 llama.cpp / Splash": "16 / 27 / 74"
          },
          {
            "모델과 Mac": "Qwen3.8-27B, M3 Max",
            "llama.cpp / MTP 사용 llama.cpp / Splash": "17 / 20 / 92"
          },
          {
            "모델과 Mac": "Qwen3.6-35B-A3B, M5 Pro",
            "llama.cpp / MTP 사용 llama.cpp / Splash": "69 / – / 175"
          },
          {
            "모델과 Mac": "Qwen3.6-35B-A3B, M3 Max",
            "llama.cpp / MTP 사용 llama.cpp / Splash": "66 / – / 209"
          }
        ],
        note: "추측 디코딩의 효과는 프롬프트 유형마다 다릅니다."
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 네트워크",
        content: "추론은 Mac에서 이뤄집니다. 서버는 기본적으로 내 컴퓨터(`127.0.0.1`)에서만 대기하며 비밀번호가 없으므로, 네트워크에 열기 전에 `--api-key`를 설정하세요. 모델은 Hugging Face에서 받습니다. Inco의 개인정보 처리방침은 웹사이트와 클라우드 플랫폼을 다루며, Splash 앱에 대한 별도 안내는 찾지 못했습니다."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Splash가 맞는 사람",
        items: [
          "메모리가 넉넉한 M3 이상 Mac이 있다",
          "지금 엔진에서 코딩 에이전트가 느리다",
          "쓰는 모델이 지원 목록에 있다"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "먼저 알아둘 한계",
        items: [
          "Intel Mac, M1, M2, Windows, Linux 미지원",
          "그 외 모델 미지원",
          "신생 프로젝트(2026년 9월 첫 공개)",
          "속도 수치는 개발사 측정값"
        ]
      },
      vsAlternatives: {
        id: "alternatives",
        title: "대안 비교",
        columns: [
          "엔진",
          "실행 환경",
          "선택할 상황"
        ],
        rows: [
          {
            "엔진": "[oMLX](/ko/power-local-llm/omlx-review)",
            "실행 환경": "Apple Silicon",
            "선택할 상황": "긴 에이전트 컨텍스트를 재시작 후에도 유지하고 싶다"
          },
          {
            "엔진": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "실행 환경": "Mac · Win · Linux",
            "선택할 상황": "거의 모든 컴퓨터에서 거의 모든 GGUF 모델을 쓰고 싶다"
          },
          {
            "엔진": "[Strata](/ko/power-local-llm/strata-review)",
            "실행 환경": "Mac · Win · Linux",
            "선택할 상황": "MoE 모델이 그래픽 메모리보다 크다"
          },
          {
            "엔진": "[Basalt](/ko/power-local-llm/basalt-review)",
            "실행 환경": "Nvidia Blackwell",
            "선택할 상황": "Nvidia Blackwell 카드가 있다"
          }
        ],
        note: "[로컬 AI 추론 엔진 8종 비교](/ko/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Splash는 무료인가요?",
            a: "네, Apache-2.0 오픈 소스입니다."
          },
          {
            q: "M1이나 M2 Mac에서 되나요?",
            a: "아니요. M3 이상과 macOS 26.4 이상이 필요합니다."
          },
          {
            q: "Claude Code와 함께 쓸 수 있나요?",
            a: "네. 실행 중인 Splash 서버에 Claude Code를 연결하는 `splash claude`가 안내되어 있습니다."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        links: [
          {
            url: "https://github.com/incoai/splash",
            title: "Splash on GitHub",
            description: "소스 코드, README, 라이선스."
          },
          {
            url: "https://github.com/incoai/splash/releases",
            title: "Splash releases",
            description: "버전 번호와 출시일."
          },
          {
            url: "https://github.com/incoai/splash/blob/main/docs/server.md",
            title: "Splash server documentation",
            description: "로컬 서버와 API 설정 방법."
          },
          {
            url: "https://inco.ai/blog/splash/",
            title: "Inco: Splash launch post",
            description: "개발사의 발표문(개발사가 제시한 속도 수치 포함)."
          },
          {
            url: "https://inco.ai/legal/privacy/versions/20261207/",
            title: "Inco privacy policy",
            description: "개인정보처리방침의 적용 범위: 웹사이트와 클라우드 서비스."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 AI 추론 엔진 8종 비교](/ko/local-llms/local-ai-engines-compared)",
          "[또 다른 새 엔진 리뷰](/ko/power-local-llm/basalt-review)",
          "[로컬 LLM에 필요한 VRAM](/ko/local-llms/how-much-vram-local-llm)"
        ]
      }
    }
  }
}
