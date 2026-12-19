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
    heroImage: "/images/basalt-review-hero-en.webp",
    title: "Basalt Review: Local AI Engine for Nvidia Blackwell",
    seoTitle: "Basalt Review: Local AI Engine for Nvidia Blackwell",
    intro: "Basalt is a free, open-source inference engine by Jesús Gulfo and contributors for Nvidia Blackwell graphics chips. This review is based on the project documentation; we have not run it ourselves. Reviewed version: 0.9.0, last upstream update December 18, 2026.",
    metaDescription: "Basalt is a free, open-source local AI engine for Nvidia Blackwell GPUs on Linux and Windows. Setup, requirements, supported models and limits.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Basalt review",
    leadAnswerBlock: "**Basalt is for owners of an Nvidia Blackwell GPU who are comfortable in a terminal and want to run supported large models, with what does not fit on the card held in system RAM.**",
    toc: [
      {
        label: "Key Takeaways",
        anchor: "tldr"
      },
      {
        label: "What Basalt Is",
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
        label: "Who Should Use Basalt",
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
            text: "Basalt is an engine written for one Nvidia chip generation, Blackwell."
          },
          {
            type: "plain-terms",
            text: "It is a specialist tool: very targeted, not for older cards."
          }
        ],
        items: [
          "Free, MIT licence",
          "Blackwell GPUs only, including DGX Spark and RTX Spark",
          "Linux and Windows",
          "Terminal setup, with a web console",
          "OpenAI- and Anthropic-compatible API"
        ]
      },
      overview: {
        id: "what-is",
        title: "What Basalt Is",
        content: "[Basalt](https://github.com/jesdga95/basalt) runs mixture-of-experts and dense models on Blackwell GPUs such as the RTX 50 series. The weights of the experts that do not fit into graphics memory stay in system RAM, and additional graphics cards can help. The project started from [Strata](/power-local-llm/strata-review) code in October 2026 and says it has since been almost entirely rewritten."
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
            System: "Windows x64",
            Download: "[basalt-v0.9.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            System: "Linux x64",
            Download: "[basalt-v0.9.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            System: "DGX Spark and RTX Spark (Arm64)",
            Download: "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        note: "Free. These are program archives, not double-click installers: a terminal is required. Version 0.9.0, released December 18, 2026."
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
            What: "Graphics chip",
            Needed: "NVIDIA Blackwell"
          },
          {
            What: "Software",
            Needed: "CUDA 13, driver R580+"
          },
          {
            What: "Operating system",
            Needed: "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            What: "Server environment",
            Needed: "Python 3.12+ (uv)"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "Getting Started",
        items: [
          "Unpack the archive and create the Python environment: `uv sync`",
          "Check driver, GPU and libraries: `bin/basalt doctor`",
          "Download a model pack (example): `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "Start the server with your configuration file: `bin/basalt serve --config basalt_config.json`"
        ],
        note: "The project README shows the configuration file. Windows needs the CUDA 13 cuBLAS files; use `.\\bin\\basalt.exe` there."
      },
      features: {
        id: "features",
        title: "Main Features",
        items: [
          "OpenAI- and Anthropic-compatible API, with API reference at `/docs`",
          "Web console with live figures, request monitor, benchmark and chat",
          "Draft-model speed-up (speculative decoding) on many models",
          "Expert weights in system RAM; optional use of several GPUs",
          "Images and, for some models, video input"
        ]
      },
      models: {
        id: "models",
        title: "Supported Models",
        content: "Basalt runs its own `.basalt` model files. The project lists these models:\n\nQwen3.8-Flash-Next · Qwen3.8-27B · Qwen4-35B-A3B · Qwen3.6-35B-A3B · DeepSeek-V4.1-Flash · Hy4-flash · GLM-5.3-Flash · Gemma 4 · Mistral 5 Nano · Inkling 2 Mini · ERNIE-5.5-Flash"
      },
      speed: {
        id: "speed",
        title: "Speed Claims",
        content: "We publish no speed figures of our own. The project collects [community benchmark runs](https://github.com/jesdga95/basalt/blob/main/docs/community.md); compare only runs with the same model file and hardware."
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Network",
        content: "Inference runs on your hardware; model packs are downloaded from Hugging Face. We found no privacy policy on basaltllm.com. Check the server settings before opening it to a network."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use Basalt",
        items: [
          "You own a Blackwell GPU or a DGX Spark",
          "You are comfortable with a terminal and drivers",
          "Your model is on the supported list"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limits to Know First",
        items: [
          "No RTX 30 or 40 series as the main card, no AMD, no Mac",
          "Version 0.x: expect changes",
          "The Linux archives do not start on Ubuntu 22.04",
          "The project says it is tested mainly on Linux x64"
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
            Engine: "[Strata](/power-local-llm/strata-review)",
            "Runs on": "Mac · Win · Linux",
            "Choose it when": "You want an installer app and broader graphics card support"
          },
          {
            Engine: "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Runs on": "Mac · Win · Linux",
            "Choose it when": "You want almost any GGUF model on almost any computer"
          },
          {
            Engine: "[vLLM](/power-local-llm/vllm-explained)",
            "Runs on": "Linux",
            "Choose it when": "You serve many users at once"
          },
          {
            Engine: "[Splash](/power-local-llm/splash-review)",
            "Runs on": "Apple M3+",
            "Choose it when": "You use a newer Mac"
          }
        ],
        note: "[All eight local AI inference engines compared](/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Basalt free?",
            a: "Yes, it is open source under the MIT licence."
          },
          {
            q: "Does Basalt work on an RTX 3090 or 4090?",
            a: "Not as the main card. It is built for Blackwell; older cards can only assist in certain multi-GPU builds."
          },
          {
            q: "Is Basalt the same as the Mac project called Basalt?",
            a: "No. This is the Nvidia engine by Jesús Gulfo; a separate Mac project uses the same name."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        links: [
          {
            url: "https://github.com/jesdga95/basalt",
            title: "Basalt on GitHub",
            description: "Source code, README and licence."
          },
          {
            url: "https://github.com/jesdga95/basalt/releases/tag/v0.9.0",
            title: "Basalt 0.9.0 release",
            description: "Version number and release date."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            title: "Basalt platforms",
            description: "Supported GPUs, operating systems and setups."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            title: "Basalt models",
            description: "The models the engine runs."
          },
          {
            url: "https://basaltllm.com",
            title: "basaltllm.com",
            description: "The project's own website."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[All eight local AI inference engines compared](/local-llms/local-ai-engines-compared)",
          "[The other new engine review](/power-local-llm/splash-review)",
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
    heroImage: "/images/basalt-review-hero-de.webp",
    title: "Basalt im Test: Lokale KI-Engine für Nvidia Blackwell",
    seoTitle: "Basalt im Test: Lokale KI-Engine für Nvidia Blackwell",
    intro: "Basalt ist eine kostenlose, quelloffene Inferenz-Engine von Jesús Gulfo und Mitwirkenden für Nvidia-Blackwell-Chips. Dieser Test beruht auf der Projektdokumentation; wir haben Basalt nicht selbst ausgeführt. Geprüfte Version: 0.9.0, letztes Projekt-Update am 18. Dezember 2026.",
    metaDescription: "Basalt ist eine kostenlose, quelloffene Engine für lokale KI auf Nvidia-Blackwell-GPUs unter Linux und Windows. Einrichtung, Modelle und Grenzen.",
    readTime: "7 Min. Lesezeit",
    leadAnswerBlock: "**Basalt ist für Besitzer einer Nvidia-Blackwell-GPU, die mit dem Terminal vertraut sind und unterstützte große Modelle ausführen wollen; was nicht auf die Karte passt, liegt im Arbeitsspeicher.**",
    toc: [
      {
        label: "Zusammenfassung",
        anchor: "tldr"
      },
      {
        label: "Was Basalt ist",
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
        label: "Für wen Basalt passt",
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
            text: "Basalt ist eine Engine für eine einzige Nvidia-Chipgeneration: Blackwell."
          },
          {
            type: "plain-terms",
            text: "Ein Spezialwerkzeug: sehr gezielt, nicht für ältere Karten."
          }
        ],
        items: [
          "Kostenlos, MIT-Lizenz",
          "Nur Blackwell-GPUs, auch DGX Spark und RTX Spark",
          "Linux und Windows",
          "Einrichtung im Terminal, mit Web-Konsole",
          "OpenAI- und Anthropic-kompatible API"
        ]
      },
      overview: {
        id: "what-is",
        title: "Was Basalt ist",
        content: "[Basalt](https://github.com/jesdga95/basalt) führt Mixture-of-Experts- und dichte Modelle auf Blackwell-GPUs wie der RTX-50-Serie aus. Gewichte von Experten, die nicht in den Grafikspeicher passen, bleiben im Arbeitsspeicher, weitere Grafikkarten können helfen. Das Projekt begann im Oktober 2026 auf Basis von [Strata](/de/power-local-llm/strata-review)-Code und wurde laut eigener Angabe seither fast vollständig neu geschrieben."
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
            System: "Windows x64",
            Download: "[basalt-v0.9.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            System: "Linux x64",
            Download: "[basalt-v0.9.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            System: "DGX Spark und RTX Spark (Arm64)",
            Download: "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        note: "Kostenlos. Es sind Programmarchive, keine Doppelklick-Installer: Ein Terminal ist nötig. Version 0.9.0, veröffentlicht am 18. Dezember 2026."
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
            Was: "Grafikchip",
            "Benötigt": "NVIDIA Blackwell"
          },
          {
            Was: "Software",
            "Benötigt": "CUDA 13, driver R580+"
          },
          {
            Was: "Betriebssystem",
            "Benötigt": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            Was: "Server-Umgebung",
            "Benötigt": "Python 3.12+ (uv)"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "Erste Schritte",
        items: [
          "Archiv entpacken und Python-Umgebung anlegen: `uv sync`",
          "Treiber, GPU und Bibliotheken prüfen: `bin/basalt doctor`",
          "Modellpaket laden (Beispiel): `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "Server mit Ihrer Konfigurationsdatei starten: `bin/basalt serve --config basalt_config.json`"
        ],
        note: "Die README zeigt die Konfigurationsdatei. Windows braucht die cuBLAS-Dateien von CUDA 13 und nutzt `.\\bin\\basalt.exe`."
      },
      features: {
        id: "features",
        title: "Wichtige Funktionen",
        items: [
          "OpenAI- und Anthropic-kompatible API, Referenz unter `/docs`",
          "Web-Konsole mit Live-Werten, Anfragenmonitor, Benchmark und Chat",
          "Beschleunigung durch Entwurfsmodelle (Speculative Decoding) bei vielen Modellen",
          "Experten-Gewichte im Arbeitsspeicher; optional mehrere GPUs",
          "Bild- und bei manchen Modellen Videoeingabe"
        ]
      },
      models: {
        id: "models",
        title: "Unterstützte Modelle",
        content: "Basalt nutzt eigene `.basalt`-Modelldateien. Das Projekt nennt diese Modelle:\n\nQwen3.8-Flash-Next · Qwen3.8-27B · Qwen4-35B-A3B · Qwen3.6-35B-A3B · DeepSeek-V4.1-Flash · Hy4-flash · GLM-5.3-Flash · Gemma 4 · Mistral 5 Nano · Inkling 2 Mini · ERNIE-5.5-Flash"
      },
      speed: {
        id: "speed",
        title: "Angaben zum Tempo",
        content: "Eigene Tempowerte veröffentlichen wir nicht. Das Projekt sammelt [Benchmarks aus der Community](https://github.com/jesdga95/basalt/blob/main/docs/community.md); vergleichen Sie nur Läufe mit gleicher Modelldatei und Hardware."
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Netzwerk",
        content: "Die Berechnung läuft auf Ihrer Hardware; Modellpakete werden von Hugging Face geladen. Auf basaltllm.com haben wir keine Datenschutzerklärung gefunden. Prüfen Sie die Server-Einstellungen, bevor Sie ihn im Netzwerk öffnen."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen Basalt passt",
        items: [
          "Sie haben eine Blackwell-GPU oder einen DGX Spark",
          "Terminal und Treiber schrecken Sie nicht",
          "Ihr Modell steht auf der Liste"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Grenzen, die Sie kennen sollten",
        items: [
          "RTX 30/40, AMD und Mac nicht als Hauptkarte",
          "Version 0.x: Änderungen sind zu erwarten",
          "Die Linux-Archive starten nicht unter Ubuntu 22.04",
          "Getestet wird laut Projekt vor allem unter Linux x64"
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
            Engine: "[Strata](/de/power-local-llm/strata-review)",
            "Läuft auf": "Mac · Win · Linux",
            "Passt, wenn": "Sie wollen eine App mit Installer und breiter Kartenunterstützung"
          },
          {
            Engine: "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Läuft auf": "Mac · Win · Linux",
            "Passt, wenn": "Fast jedes GGUF-Modell auf fast jedem Rechner"
          },
          {
            Engine: "[vLLM](/de/power-local-llm/vllm-explained)",
            "Läuft auf": "Linux",
            "Passt, wenn": "Viele Nutzer gleichzeitig"
          },
          {
            Engine: "[Splash](/de/power-local-llm/splash-review)",
            "Läuft auf": "Apple M3+",
            "Passt, wenn": "Sie nutzen einen neueren Mac"
          }
        ],
        note: "[Alle acht Inferenz-Engines für lokale KI im Vergleich](/de/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Basalt kostenlos?",
            a: "Ja, quelloffen unter der MIT-Lizenz."
          },
          {
            q: "Läuft Basalt auf einer RTX 3090 oder 4090?",
            a: "Nicht als Hauptkarte. Es ist für Blackwell gebaut; ältere Karten können nur in bestimmten Multi-GPU-Builds mithelfen."
          },
          {
            q: "Ist Basalt das gleichnamige Mac-Projekt?",
            a: "Nein. Dies ist die Nvidia-Engine von Jesús Gulfo; ein separates Mac-Projekt trägt denselben Namen."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        links: [
          {
            url: "https://github.com/jesdga95/basalt",
            title: "Basalt on GitHub",
            description: "Quellcode, README und Lizenz."
          },
          {
            url: "https://github.com/jesdga95/basalt/releases/tag/v0.9.0",
            title: "Basalt 0.9.0 release",
            description: "Versionsnummer und Veröffentlichungsdatum."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            title: "Basalt platforms",
            description: "Unterstützte GPUs, Betriebssysteme und Konfigurationen."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            title: "Basalt models",
            description: "Die Modelle, die die Engine ausführt."
          },
          {
            url: "https://basaltllm.com",
            title: "basaltllm.com",
            description: "Die eigene Website des Projekts."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Alle acht Inferenz-Engines für lokale KI im Vergleich](/de/local-llms/local-ai-engines-compared)",
          "[Der zweite neue Engine-Test](/de/power-local-llm/splash-review)",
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
    heroImage: "/images/basalt-review-hero-es.webp",
    title: "Basalt, reseña: motor de IA local para Nvidia Blackwell",
    seoTitle: "Basalt, reseña: motor de IA local para Nvidia Blackwell",
    intro: "Basalt es un motor de inferencia gratuito y de código abierto de Jesús Gulfo y colaboradores para chips Nvidia Blackwell. Esta reseña se basa en la documentación del proyecto; no lo hemos ejecutado. Versión revisada: 0.9.0, última actualización del proyecto el 18 de diciembre de 2026.",
    metaDescription: "Basalt es un motor de IA local gratuito y de código abierto para GPU Nvidia Blackwell en Linux y Windows. Instalación, modelos y límites.",
    readTime: "7 min de lectura",
    leadAnswerBlock: "**Basalt es para quien tiene una GPU Nvidia Blackwell, maneja la terminal y quiere ejecutar modelos grandes admitidos, dejando en la RAM lo que no cabe en la tarjeta.**",
    toc: [
      {
        label: "Puntos clave",
        anchor: "tldr"
      },
      {
        label: "Qué es Basalt",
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
        label: "Para quién es Basalt",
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
            text: "Basalt es un motor escrito para una sola generación de chips Nvidia: Blackwell."
          },
          {
            type: "plain-terms",
            text: "Es una herramienta especializada: muy concreta, no para tarjetas antiguas."
          }
        ],
        items: [
          "Gratis, licencia MIT",
          "Solo GPU Blackwell, incluidos DGX Spark y RTX Spark",
          "Linux y Windows",
          "Instalación por terminal, con consola web",
          "API compatible con OpenAI y Anthropic"
        ]
      },
      overview: {
        id: "what-is",
        title: "Qué es Basalt",
        content: "[Basalt](https://github.com/jesdga95/basalt) ejecuta modelos mixture-of-experts y densos en GPU Blackwell como la serie RTX 50. Los pesos de los expertos que no caben en la memoria gráfica quedan en la RAM, y otras tarjetas pueden ayudar. El proyecto partió en octubre de 2026 del código de [Strata](/es/power-local-llm/strata-review) y afirma que desde entonces se ha reescrito casi por completo."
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
            Sistema: "Windows x64",
            Descarga: "[basalt-v0.9.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            Sistema: "Linux x64",
            Descarga: "[basalt-v0.9.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            Sistema: "DGX Spark y RTX Spark (Arm64)",
            Descarga: "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        note: "Gratis. Son archivos comprimidos, no instaladores de doble clic: hace falta la terminal. Versión 0.9.0, publicada el 18 de diciembre de 2026."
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
            "Qué": "Chip gráfico",
            Necesario: "NVIDIA Blackwell"
          },
          {
            "Qué": "Software",
            Necesario: "CUDA 13, driver R580+"
          },
          {
            "Qué": "Sistema operativo",
            Necesario: "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "Qué": "Entorno del servidor",
            Necesario: "Python 3.12+ (uv)"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "Primeros pasos",
        items: [
          "Descomprime el archivo y crea el entorno Python: `uv sync`",
          "Comprueba controlador, GPU y bibliotecas: `bin/basalt doctor`",
          "Descarga un paquete de modelo (ejemplo): `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "Inicia el servidor con tu archivo de configuración: `bin/basalt serve --config basalt_config.json`"
        ],
        note: "El README muestra el archivo de configuración. Windows necesita los archivos cuBLAS de CUDA 13 y usa `.\\bin\\basalt.exe`."
      },
      features: {
        id: "features",
        title: "Funciones principales",
        items: [
          "API compatible con OpenAI y Anthropic, con referencia en `/docs`",
          "Consola web con datos en vivo, monitor de peticiones, benchmark y chat",
          "Aceleración con modelos borrador (decodificación especulativa) en muchos modelos",
          "Pesos de expertos en la RAM; uso opcional de varias GPU",
          "Entrada de imágenes y, en algunos modelos, de vídeo"
        ]
      },
      models: {
        id: "models",
        title: "Modelos admitidos",
        content: "Basalt usa sus propios archivos de modelo `.basalt`. El proyecto indica estos modelos:\n\nQwen3.8-Flash-Next · Qwen3.8-27B · Qwen4-35B-A3B · Qwen3.6-35B-A3B · DeepSeek-V4.1-Flash · Hy4-flash · GLM-5.3-Flash · Gemma 4 · Mistral 5 Nano · Inkling 2 Mini · ERNIE-5.5-Flash"
      },
      speed: {
        id: "speed",
        title: "Cifras de velocidad",
        content: "No publicamos cifras propias. El proyecto recopila [benchmarks de la comunidad](https://github.com/jesdga95/basalt/blob/main/docs/community.md); compara solo pruebas con el mismo archivo de modelo y hardware."
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y red",
        content: "La inferencia ocurre en tu hardware; los paquetes de modelo se descargan de Hugging Face. No hemos encontrado política de privacidad en basaltllm.com. Revisa la configuración del servidor antes de abrirlo a una red."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es Basalt",
        items: [
          "Tienes una GPU Blackwell o un DGX Spark",
          "Te manejas con terminal y controladores",
          "Tu modelo está en la lista"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Límites que conviene saber",
        items: [
          "Ni RTX 30/40, AMD ni Mac como tarjeta principal",
          "Versión 0.x: habrá cambios",
          "Los archivos para Linux no arrancan en Ubuntu 22.04",
          "Según el proyecto, se prueba sobre todo en Linux x64"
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
            Motor: "[Strata](/es/power-local-llm/strata-review)",
            "Funciona en": "Mac · Win · Linux",
            "Elígelo si": "Quieres una app con instalador y más tarjetas compatibles"
          },
          {
            Motor: "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Funciona en": "Mac · Win · Linux",
            "Elígelo si": "Casi cualquier modelo GGUF en casi cualquier equipo"
          },
          {
            Motor: "[vLLM](/es/power-local-llm/vllm-explained)",
            "Funciona en": "Linux",
            "Elígelo si": "Muchos usuarios a la vez"
          },
          {
            Motor: "[Splash](/es/power-local-llm/splash-review)",
            "Funciona en": "Apple M3+",
            "Elígelo si": "Usas un Mac reciente"
          }
        ],
        note: "[Los ocho motores de inferencia de IA local comparados](/es/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Basalt es gratis?",
            a: "Sí, es de código abierto con licencia MIT."
          },
          {
            q: "¿Funciona Basalt en una RTX 3090 o 4090?",
            a: "No como tarjeta principal. Está hecho para Blackwell; las tarjetas antiguas solo ayudan en ciertas compilaciones multi-GPU."
          },
          {
            q: "¿Es el mismo Basalt que el proyecto para Mac?",
            a: "No. Este es el motor para Nvidia de Jesús Gulfo; un proyecto para Mac distinto usa el mismo nombre."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        links: [
          {
            url: "https://github.com/jesdga95/basalt",
            title: "Basalt on GitHub",
            description: "Código fuente, README y licencia."
          },
          {
            url: "https://github.com/jesdga95/basalt/releases/tag/v0.9.0",
            title: "Basalt 0.9.0 release",
            description: "Número de versión y fecha de publicación."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            title: "Basalt platforms",
            description: "GPU, sistemas operativos y configuraciones compatibles."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            title: "Basalt models",
            description: "Los modelos que ejecuta el motor."
          },
          {
            url: "https://basaltllm.com",
            title: "basaltllm.com",
            description: "El sitio web propio del proyecto."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Los ocho motores de inferencia de IA local comparados](/es/local-llms/local-ai-engines-compared)",
          "[La otra reseña de motor nueva](/es/power-local-llm/splash-review)",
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
    heroImage: "/images/basalt-review-hero-fr.webp",
    title: "Test de Basalt : IA locale pour Nvidia Blackwell",
    seoTitle: "Test de Basalt : IA locale pour Nvidia Blackwell",
    intro: "Basalt est un moteur d'inférence gratuit et open source de Jesús Gulfo et de contributeurs pour les puces Nvidia Blackwell. Ce test s'appuie sur la documentation du projet ; nous ne l'avons pas exécuté. Version examinée : 0.9.0, dernière mise à jour du projet le 18 décembre 2026.",
    metaDescription: "Basalt est un moteur d'IA locale gratuit et open source pour les GPU Nvidia Blackwell sous Linux et Windows. Installation, modèles et limites.",
    readTime: "7 min de lecture",
    leadAnswerBlock: "**Basalt s'adresse aux propriétaires d'un GPU Nvidia Blackwell, à l'aise en terminal, qui veulent exécuter de grands modèles pris en charge, le surplus restant en RAM.**",
    toc: [
      {
        label: "Points clés",
        anchor: "tldr"
      },
      {
        label: "Qu'est-ce que Basalt",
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
        label: "Pour qui est Basalt",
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
            text: "Basalt est un moteur écrit pour une seule génération de puces Nvidia : Blackwell."
          },
          {
            type: "plain-terms",
            text: "Un outil spécialisé : très ciblé, pas pour les anciennes cartes."
          }
        ],
        items: [
          "Gratuit, licence MIT",
          "GPU Blackwell uniquement, dont DGX Spark et RTX Spark",
          "Linux et Windows",
          "Installation en terminal, avec console web",
          "API compatible OpenAI et Anthropic"
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu'est-ce que Basalt",
        content: "[Basalt](https://github.com/jesdga95/basalt) exécute des modèles mixture-of-experts et denses sur les GPU Blackwell comme la série RTX 50. Les poids des experts qui ne tiennent pas en mémoire graphique restent en RAM, et d'autres cartes peuvent aider. Le projet est parti en octobre 2026 du code de [Strata](/fr/power-local-llm/strata-review) et indique avoir été presque entièrement réécrit depuis."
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
            "Système": "Windows x64",
            "Téléchargement": "[basalt-v0.9.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "Système": "Linux x64",
            "Téléchargement": "[basalt-v0.9.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "Système": "DGX Spark et RTX Spark (Arm64)",
            "Téléchargement": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        note: "Gratuit. Ce sont des archives, pas des installateurs en double-clic : un terminal est nécessaire. Version 0.9.0, publiée le 18 décembre 2026."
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
            "Élément": "Puce graphique",
            Requis: "NVIDIA Blackwell"
          },
          {
            "Élément": "Logiciels",
            Requis: "CUDA 13, driver R580+"
          },
          {
            "Élément": "Système d'exploitation",
            Requis: "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "Élément": "Environnement du serveur",
            Requis: "Python 3.12+ (uv)"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "Prise en main",
        items: [
          "Décompressez l'archive et créez l'environnement Python : `uv sync`",
          "Vérifiez pilote, GPU et bibliothèques : `bin/basalt doctor`",
          "Téléchargez un paquet de modèle (exemple) : `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "Lancez le serveur avec votre fichier de configuration : `bin/basalt serve --config basalt_config.json`"
        ],
        note: "Le README montre le fichier de configuration. Windows exige les fichiers cuBLAS de CUDA 13 et utilise `.\\bin\\basalt.exe`."
      },
      features: {
        id: "features",
        title: "Fonctions principales",
        items: [
          "API compatible OpenAI et Anthropic, référence sous `/docs`",
          "Console web avec mesures en direct, suivi des requêtes, benchmark et chat",
          "Accélération par modèle brouillon (décodage spéculatif) sur de nombreux modèles",
          "Poids des experts en RAM ; plusieurs GPU possibles",
          "Images et, pour certains modèles, vidéo en entrée"
        ]
      },
      models: {
        id: "models",
        title: "Modèles pris en charge",
        content: "Basalt utilise ses propres fichiers de modèle `.basalt`. Le projet cite ces modèles :\n\nQwen3.8-Flash-Next · Qwen3.8-27B · Qwen4-35B-A3B · Qwen3.6-35B-A3B · DeepSeek-V4.1-Flash · Hy4-flash · GLM-5.3-Flash · Gemma 4 · Mistral 5 Nano · Inkling 2 Mini · ERNIE-5.5-Flash"
      },
      speed: {
        id: "speed",
        title: "Chiffres de vitesse",
        content: "Nous ne publions pas de chiffres propres. Le projet rassemble des [benchmarks de la communauté](https://github.com/jesdga95/basalt/blob/main/docs/community.md) ; ne comparez que des essais avec le même fichier de modèle et le même matériel."
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et réseau",
        content: "L'inférence a lieu sur votre matériel ; les paquets viennent de Hugging Face. Nous n'avons pas trouvé de politique de confidentialité sur basaltllm.com. Vérifiez la configuration du serveur avant de l'ouvrir à un réseau."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui est Basalt",
        items: [
          "Vous avez un GPU Blackwell ou un DGX Spark",
          "Terminal et pilotes ne vous rebutent pas",
          "Votre modèle figure sur la liste"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites à connaître",
        items: [
          "Ni RTX 30/40, AMD ou Mac comme carte principale",
          "Version 0.x : attendez-vous à des changements",
          "Les archives Linux ne démarrent pas sous Ubuntu 22.04",
          "Selon le projet, les tests portent surtout sur Linux x64"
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
            Moteur: "[Strata](/fr/power-local-llm/strata-review)",
            "Fonctionne sur": "Mac · Win · Linux",
            "À choisir si": "Vous voulez une application installable et plus de cartes prises en charge"
          },
          {
            Moteur: "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Fonctionne sur": "Mac · Win · Linux",
            "À choisir si": "Presque tout modèle GGUF sur presque toute machine"
          },
          {
            Moteur: "[vLLM](/fr/power-local-llm/vllm-explained)",
            "Fonctionne sur": "Linux",
            "À choisir si": "De nombreux utilisateurs à la fois"
          },
          {
            Moteur: "[Splash](/fr/power-local-llm/splash-review)",
            "Fonctionne sur": "Apple M3+",
            "À choisir si": "Vous utilisez un Mac récent"
          }
        ],
        note: "[Les huit moteurs d'inférence d'IA locale comparés](/fr/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Basalt est-il gratuit ?",
            a: "Oui, open source sous licence MIT."
          },
          {
            q: "Basalt fonctionne-t-il sur une RTX 3090 ou 4090 ?",
            a: "Pas comme carte principale. Il est conçu pour Blackwell ; les anciennes cartes n'aident que dans certaines compilations multi-GPU."
          },
          {
            q: "Est-ce le même Basalt que le projet Mac ?",
            a: "Non. Il s'agit du moteur Nvidia de Jesús Gulfo ; un projet Mac distinct porte le même nom."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        links: [
          {
            url: "https://github.com/jesdga95/basalt",
            title: "Basalt on GitHub",
            description: "Code source, README et licence."
          },
          {
            url: "https://github.com/jesdga95/basalt/releases/tag/v0.9.0",
            title: "Basalt 0.9.0 release",
            description: "Numéro de version et date de publication."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            title: "Basalt platforms",
            description: "GPU, systèmes d'exploitation et configurations pris en charge."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            title: "Basalt models",
            description: "Les modèles exécutés par le moteur."
          },
          {
            url: "https://basaltllm.com",
            title: "basaltllm.com",
            description: "Le site web du projet."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Les huit moteurs d'inférence d'IA locale comparés](/fr/local-llms/local-ai-engines-compared)",
          "[L'autre nouveau test de moteur](/fr/power-local-llm/splash-review)",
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
    heroImage: "/images/basalt-review-hero-ja.webp",
    title: "Basaltレビュー：Blackwell向けエンジン",
    seoTitle: "Basaltレビュー：Blackwell向けエンジン",
    intro: "BasaltはJesús Gulfo氏と協力者が開発する、Nvidia Blackwellチップ向けの無料オープンソース推論エンジンです。本レビューはプロジェクトの資料に基づくもので、当サイトでは実行していません。確認したバージョンは0.9.0、最終更新は2026年12月18日です。",
    metaDescription: "BasaltはNvidia Blackwell GPU向けの無料オープンソースのローカルAIエンジンです。LinuxとWindowsでの導入、要件、対応モデル、制限を解説します。",
    readTime: "6分で読める",
    leadAnswerBlock: "**Basaltは、Nvidia Blackwell GPUを持ち、ターミナル操作に慣れていて、対応する大型モデルを動かしたい人向けです。カードに入らない分はRAMに置きます。**",
    toc: [
      {
        label: "重要ポイント",
        anchor: "tldr"
      },
      {
        label: "Basaltとは",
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
        label: "Basaltが向く人",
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
            text: "BasaltはNvidiaの特定世代、Blackwell向けに作られたエンジンです。"
          },
          {
            type: "plain-terms",
            text: "対象を絞った専門ツールで、古いカード向けではありません。"
          }
        ],
        items: [
          "無料、MITライセンス",
          "Blackwell GPU専用（DGX Spark、RTX Sparkを含む）",
          "LinuxとWindows",
          "ターミナルで導入、Webコンソール付き",
          "OpenAI・Anthropic互換API"
        ]
      },
      overview: {
        id: "what-is",
        title: "Basaltとは",
        content: "[Basalt](https://github.com/jesdga95/basalt)はRTX 50シリーズなどのBlackwell GPUで、MoEモデルと密なモデルを実行します。GPUメモリに入らないエキスパートの重みはRAMに置き、追加のカードも利用できます。2026年10月に[Strata](/ja/power-local-llm/strata-review)のコードから始まり、その後ほぼ全面的に書き直されたと説明されています。"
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
            "システム": "Windows x64",
            "ダウンロード": "[basalt-v0.9.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "システム": "Linux x64",
            "ダウンロード": "[basalt-v0.9.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "システム": "DGX SparkとRTX Spark（Arm64）",
            "ダウンロード": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        note: "無料です。ダブルクリックのインストーラーではなくアーカイブ形式で、ターミナルが必要です。バージョン0.9.0は2026年12月18日に公開されました。"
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
            "項目": "GPU",
            "必要なもの": "NVIDIA Blackwell"
          },
          {
            "項目": "ソフトウェア",
            "必要なもの": "CUDA 13, driver R580+"
          },
          {
            "項目": "OS",
            "必要なもの": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "項目": "サーバー環境",
            "必要なもの": "Python 3.12+ (uv)"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "始め方",
        items: [
          "アーカイブを展開しPython環境を作成： `uv sync`",
          "ドライバー、GPU、ライブラリを確認： `bin/basalt doctor`",
          "モデルパックを取得（例）： `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "設定ファイルを指定してサーバーを起動： `bin/basalt serve --config basalt_config.json`"
        ],
        note: "設定ファイルの例はREADMEにあります。WindowsではCUDA 13のcuBLASファイルが必要で、`.\\bin\\basalt.exe`を使います。"
      },
      features: {
        id: "features",
        title: "主な機能",
        items: [
          "OpenAI・Anthropic互換API（リファレンスは`/docs`）",
          "ライブ指標、リクエスト監視、ベンチマーク、チャットを備えたWebコンソール",
          "多くのモデルで下書きモデルによる高速化（投機的デコード）",
          "エキスパートの重みをRAMに配置、複数GPUも可能",
          "画像、一部モデルでは動画の入力"
        ]
      },
      models: {
        id: "models",
        title: "対応モデル",
        content: "Basaltは独自の`.basalt`モデルファイルを使います。対応モデルは次のとおりです：\n\nQwen3.8-Flash-Next · Qwen3.8-27B · Qwen4-35B-A3B · Qwen3.6-35B-A3B · DeepSeek-V4.1-Flash · Hy4-flash · GLM-5.3-Flash · Gemma 4 · Mistral 5 Nano · Inkling 2 Mini · ERNIE-5.5-Flash"
      },
      speed: {
        id: "speed",
        title: "速度に関する数値",
        content: "当サイト独自の速度値は掲載しません。プロジェクトは[コミュニティのベンチマーク](https://github.com/jesdga95/basalt/blob/main/docs/community.md)を集めています。同じモデルファイルとハードウェアの結果だけを比べてください。"
      },
      privacy: {
        id: "privacy",
        title: "プライバシーとネットワーク",
        content: "推論は手元のハードウェアで行われ、モデルパックはHugging Faceから取得します。basaltllm.comにはプライバシーポリシーが見つかりませんでした。ネットワークに公開する前にサーバー設定を確認してください。"
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Basaltが向く人",
        items: [
          "Blackwell GPUかDGX Sparkがある",
          "ターミナルやドライバー設定に抵抗がない",
          "使うモデルが対応リストにある"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "先に知っておきたい制限",
        items: [
          "RTX 30/40、AMD、Macはメインカードにできない",
          "0.x版のため変更の可能性がある",
          "Linux版アーカイブはUbuntu 22.04で起動しない",
          "主にLinux x64で検証されている"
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
            "エンジン": "[Strata](/ja/power-local-llm/strata-review)",
            "対応環境": "Mac · Win · Linux",
            "選ぶ場面": "インストーラー付きで対応カードが広いものがよい"
          },
          {
            "エンジン": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "対応環境": "Mac · Win · Linux",
            "選ぶ場面": "ほぼどのPCでもほぼどのGGUFモデルを動かしたい"
          },
          {
            "エンジン": "[vLLM](/ja/power-local-llm/vllm-explained)",
            "対応環境": "Linux",
            "選ぶ場面": "多数の利用者に同時提供したい"
          },
          {
            "エンジン": "[Splash](/ja/power-local-llm/splash-review)",
            "対応環境": "Apple M3+",
            "選ぶ場面": "新しいMacを使っている"
          }
        ],
        note: "[ローカルAI推論エンジン8種の比較](/ja/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Basaltは無料ですか？",
            a: "はい、MITライセンスのオープンソースです。"
          },
          {
            q: "RTX 3090や4090で動きますか？",
            a: "メインカードとしては動きません。Blackwell向けで、古いカードは一部のマルチGPUビルドで補助するだけです。"
          },
          {
            q: "Mac向けの同名プロジェクトと同じですか？",
            a: "いいえ。これはJesús Gulfo氏のNvidia向けエンジンで、同名のMacプロジェクトは別物です。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        links: [
          {
            url: "https://github.com/jesdga95/basalt",
            title: "Basalt on GitHub",
            description: "ソースコード、README、ライセンス。"
          },
          {
            url: "https://github.com/jesdga95/basalt/releases/tag/v0.9.0",
            title: "Basalt 0.9.0 release",
            description: "バージョン番号とリリース日。"
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            title: "Basalt platforms",
            description: "対応する GPU、OS、構成。"
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            title: "Basalt models",
            description: "このエンジンで動くモデル。"
          },
          {
            url: "https://basaltllm.com",
            title: "basaltllm.com",
            description: "プロジェクト自身のウェブサイト。"
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルAI推論エンジン8種の比較](/ja/local-llms/local-ai-engines-compared)",
          "[もう一つの新エンジンレビュー](/ja/power-local-llm/splash-review)",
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
    heroImage: "/images/basalt-review-hero-zh.webp",
    title: "Basalt 评测：面向 Blackwell 显卡的引擎",
    seoTitle: "Basalt 评测：面向 Blackwell 显卡的引擎",
    intro: "Basalt 是 Jesús Gulfo 与贡献者开发的免费开源推理引擎，面向 Nvidia Blackwell 芯片。本评测基于项目文档，我们没有亲自运行。评测版本：0.9.0，项目最近更新于 2026年12月18日。",
    metaDescription: "Basalt 是一款免费开源的本地 AI 引擎，专为 Nvidia Blackwell GPU 设计，支持 Linux 和 Windows。本文介绍安装、要求、支持模型和限制。",
    readTime: "6 分钟阅读",
    leadAnswerBlock: "**Basalt 适合拥有 Nvidia Blackwell GPU、熟悉终端、想运行受支持大型模型的人；显卡装不下的部分放在内存中。**",
    toc: [
      {
        label: "核心要点",
        anchor: "tldr"
      },
      {
        label: "Basalt 是什么",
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
        label: "适合谁使用 Basalt",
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
            text: "Basalt 是专为 Nvidia 某一代芯片 Blackwell 编写的引擎。"
          },
          {
            type: "plain-terms",
            text: "这是一款针对性很强的专业工具，不适用于旧显卡。"
          }
        ],
        items: [
          "免费，MIT 许可证",
          "仅支持 Blackwell GPU，包括 DGX Spark 和 RTX Spark",
          "Linux 和 Windows",
          "通过终端安装，带网页控制台",
          "兼容 OpenAI 和 Anthropic 的 API"
        ]
      },
      overview: {
        id: "what-is",
        title: "Basalt 是什么",
        content: "[Basalt](https://github.com/jesdga95/basalt) 在 RTX 50 系列等 Blackwell GPU 上运行 MoE 模型和稠密模型。显存装不下的专家权重保存在内存中，还可利用额外的显卡。项目于 2026 年 10 月基于 [Strata](/zh/power-local-llm/strata-review) 代码起步，项目方称此后几乎完全重写。"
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
            "系统": "Windows x64",
            "下载": "[basalt-v0.9.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "系统": "Linux x64",
            "下载": "[basalt-v0.9.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "系统": "DGX Spark 和 RTX Spark（Arm64）",
            "下载": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        note: "免费。提供的是压缩包而非双击安装程序，需要使用终端。版本 0.9.0 发布于 2026年12月18日。"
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
            "项目": "显卡芯片",
            "需要": "NVIDIA Blackwell"
          },
          {
            "项目": "软件",
            "需要": "CUDA 13, driver R580+"
          },
          {
            "项目": "操作系统",
            "需要": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "项目": "服务器环境",
            "需要": "Python 3.12+ (uv)"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "上手步骤",
        items: [
          "解压后创建 Python 环境： `uv sync`",
          "检查驱动、GPU 和库： `bin/basalt doctor`",
          "下载模型包（示例）： `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "用配置文件启动服务器： `bin/basalt serve --config basalt_config.json`"
        ],
        note: "配置文件示例见项目 README。Windows 需要 CUDA 13 的 cuBLAS 文件，并使用 `.\\bin\\basalt.exe`。"
      },
      features: {
        id: "features",
        title: "主要功能",
        items: [
          "兼容 OpenAI 和 Anthropic 的 API，接口文档位于 `/docs`",
          "网页控制台：实时指标、请求监视、基准测试和聊天",
          "多数模型支持草稿模型加速（推测解码）",
          "专家权重放在内存中，可选多 GPU",
          "支持图像输入，部分模型支持视频"
        ]
      },
      models: {
        id: "models",
        title: "支持的模型",
        content: "Basalt 使用自己的 `.basalt` 模型文件。项目列出的模型如下：\n\nQwen3.8-Flash-Next · Qwen3.8-27B · Qwen4-35B-A3B · Qwen3.6-35B-A3B · DeepSeek-V4.1-Flash · Hy4-flash · GLM-5.3-Flash · Gemma 4 · Mistral 5 Nano · Inkling 2 Mini · ERNIE-5.5-Flash"
      },
      speed: {
        id: "speed",
        title: "速度数据",
        content: "我们不发布自己的速度数据。项目收集了[社区基准测试](https://github.com/jesdga95/basalt/blob/main/docs/community.md)；请只比较模型文件和硬件相同的结果。"
      },
      privacy: {
        id: "privacy",
        title: "隐私与网络",
        content: "推理在你的硬件上进行，模型包从 Hugging Face 下载。我们在 basaltllm.com 上没有找到隐私政策。开放到网络前请检查服务器设置。"
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁使用 Basalt",
        items: [
          "拥有 Blackwell GPU 或 DGX Spark",
          "不介意使用终端和配置驱动",
          "所用模型在支持列表中"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "需要先了解的限制",
        items: [
          "RTX 30/40、AMD、Mac 不能作为主显卡",
          "0.x 版本，可能频繁变化",
          "Linux 压缩包无法在 Ubuntu 22.04 上启动",
          "项目称主要在 Linux x64 上测试"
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
            "引擎": "[Strata](/zh/power-local-llm/strata-review)",
            "运行平台": "Mac · Win · Linux",
            "适合情况": "想要带安装程序、支持更多显卡的应用"
          },
          {
            "引擎": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "运行平台": "Mac · Win · Linux",
            "适合情况": "想在几乎任何电脑上运行几乎任何 GGUF 模型"
          },
          {
            "引擎": "[vLLM](/zh/power-local-llm/vllm-explained)",
            "运行平台": "Linux",
            "适合情况": "同时服务很多用户"
          },
          {
            "引擎": "[Splash](/zh/power-local-llm/splash-review)",
            "运行平台": "Apple M3+",
            "适合情况": "使用新款 Mac"
          }
        ],
        note: "[8 个本地 AI 推理引擎对比](/zh/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Basalt 免费吗？",
            a: "是的，以 MIT 许可证开源。"
          },
          {
            q: "RTX 3090 或 4090 能用吗？",
            a: "不能作为主显卡。它为 Blackwell 设计，旧显卡只能在特定多 GPU 编译版本中辅助。"
          },
          {
            q: "它和 Mac 上的 Basalt 项目是同一个吗？",
            a: "不是。这是 Jesús Gulfo 的 Nvidia 引擎，另有一个同名的 Mac 项目。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        links: [
          {
            url: "https://github.com/jesdga95/basalt",
            title: "Basalt on GitHub",
            description: "源代码、README 和许可证。"
          },
          {
            url: "https://github.com/jesdga95/basalt/releases/tag/v0.9.0",
            title: "Basalt 0.9.0 release",
            description: "版本号与发布日期。"
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            title: "Basalt platforms",
            description: "支持的 GPU、操作系统和配置。"
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            title: "Basalt models",
            description: "该引擎可运行的模型。"
          },
          {
            url: "https://basaltllm.com",
            title: "basaltllm.com",
            description: "项目自己的网站。"
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[8 个本地 AI 推理引擎对比](/zh/local-llms/local-ai-engines-compared)",
          "[另一款新引擎评测](/zh/power-local-llm/splash-review)",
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
    heroImage: "/images/basalt-review-hero-pt.webp",
    title: "Análise do Basalt: IA local para Nvidia Blackwell",
    seoTitle: "Análise do Basalt: IA local para Nvidia Blackwell",
    intro: "O Basalt é um motor de inferência gratuito e de código aberto de Jesús Gulfo e colaboradores para chips Nvidia Blackwell. Esta análise se baseia na documentação do projeto; não o executamos. Versão analisada: 0.9.0, última atualização do projeto em 18 de dezembro de 2026.",
    metaDescription: "O Basalt é um motor de IA local gratuito e de código aberto para GPUs Nvidia Blackwell no Linux e Windows. Instalação, modelos e limites.",
    readTime: "7 min de leitura",
    leadAnswerBlock: "**O Basalt é para quem tem uma GPU Nvidia Blackwell, usa o terminal com segurança e quer rodar modelos grandes aceitos, deixando na RAM o que não cabe na placa.**",
    toc: [
      {
        label: "Pontos principais",
        anchor: "tldr"
      },
      {
        label: "O que é o Basalt",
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
        label: "Para quem é o Basalt",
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
            text: "O Basalt é um motor escrito para uma única geração de chips Nvidia: Blackwell."
          },
          {
            type: "plain-terms",
            text: "Uma ferramenta especializada: bem focada, não para placas antigas."
          }
        ],
        items: [
          "Gratuito, licença MIT",
          "Apenas GPUs Blackwell, incluindo DGX Spark e RTX Spark",
          "Linux e Windows",
          "Instalação pelo terminal, com console web",
          "API compatível com OpenAI e Anthropic"
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o Basalt",
        content: "O [Basalt](https://github.com/jesdga95/basalt) roda modelos mixture-of-experts e densos em GPUs Blackwell, como a série RTX 50. Os pesos dos especialistas que não cabem na memória de vídeo ficam na RAM, e outras placas podem ajudar. O projeto começou em outubro de 2026 a partir do código do [Strata](/pt/power-local-llm/strata-review) e afirma ter sido quase totalmente reescrito desde então."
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
            Sistema: "Windows x64",
            Download: "[basalt-v0.9.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            Sistema: "Linux x64",
            Download: "[basalt-v0.9.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            Sistema: "DGX Spark e RTX Spark (Arm64)",
            Download: "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        note: "Gratuito. São arquivos compactados, não instaladores de duplo clique: é preciso usar o terminal. Versão 0.9.0, publicada em 18 de dezembro de 2026."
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
            Item: "Chip gráfico",
            "Necessário": "NVIDIA Blackwell"
          },
          {
            Item: "Software",
            "Necessário": "CUDA 13, driver R580+"
          },
          {
            Item: "Sistema operacional",
            "Necessário": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            Item: "Ambiente do servidor",
            "Necessário": "Python 3.12+ (uv)"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "Primeiros passos",
        items: [
          "Descompacte o arquivo e crie o ambiente Python: `uv sync`",
          "Verifique driver, GPU e bibliotecas: `bin/basalt doctor`",
          "Baixe um pacote de modelo (exemplo): `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "Inicie o servidor com seu arquivo de configuração: `bin/basalt serve --config basalt_config.json`"
        ],
        note: "O README mostra o arquivo de configuração. No Windows são necessários os arquivos cuBLAS do CUDA 13 e usa-se `.\\bin\\basalt.exe`."
      },
      features: {
        id: "features",
        title: "Principais recursos",
        items: [
          "API compatível com OpenAI e Anthropic, com referência em `/docs`",
          "Console web com dados ao vivo, monitor de requisições, benchmark e chat",
          "Aceleração com modelo rascunho (decodificação especulativa) em muitos modelos",
          "Pesos dos especialistas na RAM; várias GPUs opcionais",
          "Entrada de imagens e, em alguns modelos, de vídeo"
        ]
      },
      models: {
        id: "models",
        title: "Modelos aceitos",
        content: "O Basalt usa arquivos de modelo `.basalt` próprios. O projeto lista estes modelos:\n\nQwen3.8-Flash-Next · Qwen3.8-27B · Qwen4-35B-A3B · Qwen3.6-35B-A3B · DeepSeek-V4.1-Flash · Hy4-flash · GLM-5.3-Flash · Gemma 4 · Mistral 5 Nano · Inkling 2 Mini · ERNIE-5.5-Flash"
      },
      speed: {
        id: "speed",
        title: "Números de velocidade",
        content: "Não publicamos números próprios. O projeto reúne [benchmarks da comunidade](https://github.com/jesdga95/basalt/blob/main/docs/community.md); compare apenas execuções com o mesmo arquivo de modelo e hardware."
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e rede",
        content: "A inferência acontece no seu hardware; os pacotes de modelo vêm do Hugging Face. Não encontramos política de privacidade em basaltllm.com. Revise a configuração do servidor antes de abri-lo na rede."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é o Basalt",
        items: [
          "Você tem uma GPU Blackwell ou um DGX Spark",
          "Terminal e drivers não assustam você",
          "Seu modelo está na lista"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites importantes",
        items: [
          "RTX 30/40, AMD e Mac não servem como placa principal",
          "Versão 0.x: espere mudanças",
          "Os pacotes para Linux não iniciam no Ubuntu 22.04",
          "Segundo o projeto, os testes são feitos sobretudo no Linux x64"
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
            Motor: "[Strata](/pt/power-local-llm/strata-review)",
            "Roda em": "Mac · Win · Linux",
            "Escolha quando": "Você quer um app com instalador e mais placas aceitas"
          },
          {
            Motor: "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Roda em": "Mac · Win · Linux",
            "Escolha quando": "Quase qualquer modelo GGUF em quase qualquer computador"
          },
          {
            Motor: "[vLLM](/pt/power-local-llm/vllm-explained)",
            "Roda em": "Linux",
            "Escolha quando": "Muitos usuários ao mesmo tempo"
          },
          {
            Motor: "[Splash](/pt/power-local-llm/splash-review)",
            "Roda em": "Apple M3+",
            "Escolha quando": "Você usa um Mac recente"
          }
        ],
        note: "[Os oito motores de inferência de IA local comparados](/pt/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Basalt é gratuito?",
            a: "Sim, é de código aberto sob a licença MIT."
          },
          {
            q: "O Basalt roda em uma RTX 3090 ou 4090?",
            a: "Não como placa principal. Ele foi feito para Blackwell; placas antigas só ajudam em certas compilações multi-GPU."
          },
          {
            q: "É o mesmo Basalt do projeto para Mac?",
            a: "Não. Este é o motor para Nvidia de Jesús Gulfo; um projeto separado para Mac usa o mesmo nome."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        links: [
          {
            url: "https://github.com/jesdga95/basalt",
            title: "Basalt on GitHub",
            description: "Código-fonte, README e licença."
          },
          {
            url: "https://github.com/jesdga95/basalt/releases/tag/v0.9.0",
            title: "Basalt 0.9.0 release",
            description: "Número da versão e data de lançamento."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            title: "Basalt platforms",
            description: "GPUs, sistemas operacionais e configurações compatíveis."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            title: "Basalt models",
            description: "Os modelos que o motor executa."
          },
          {
            url: "https://basaltllm.com",
            title: "basaltllm.com",
            description: "O site do próprio projeto."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Os oito motores de inferência de IA local comparados](/pt/local-llms/local-ai-engines-compared)",
          "[A outra análise de motor nova](/pt/power-local-llm/splash-review)",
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
    heroImage: "/images/basalt-review-hero-ar.webp",
    title: "مراجعة Basalt: محرك لبطاقات Nvidia Blackwell",
    seoTitle: "مراجعة Basalt: محرك لبطاقات Nvidia Blackwell",
    intro: "Basalt محرك استدلال مجاني ومفتوح المصدر من Jesús Gulfo ومساهمين لرقاقات Nvidia Blackwell. تستند هذه المراجعة إلى توثيق المشروع ولم نشغّله بأنفسنا. الإصدار المُراجَع 0.9.0، وآخر تحديث للمشروع 18 ديسمبر 2026.",
    metaDescription: "Basalt محرك ذكاء اصطناعي محلي مجاني ومفتوح المصدر لبطاقات Nvidia Blackwell على Linux وWindows. التثبيت والنماذج المدعومة والقيود.",
    readTime: "7 دقائق قراءة",
    leadAnswerBlock: "**Basalt مناسب لمن يملك بطاقة Nvidia Blackwell ويتقن الطرفية ويريد تشغيل نماذج كبيرة مدعومة، مع إبقاء ما لا يتسع في البطاقة داخل RAM.**",
    toc: [
      {
        label: "النقاط الرئيسية",
        anchor: "tldr"
      },
      {
        label: "ما هو Basalt",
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
        label: "لمن يناسب Basalt",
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
            text: "Basalt محرك كُتب لجيل واحد من رقاقات Nvidia هو Blackwell."
          },
          {
            type: "plain-terms",
            text: "أداة متخصصة جدًا، وليست للبطاقات الأقدم."
          }
        ],
        items: [
          "مجاني بترخيص MIT",
          "بطاقات Blackwell فقط، ومنها DGX Spark وRTX Spark",
          "Linux وWindows",
          "إعداد عبر الطرفية مع لوحة تحكم ويب",
          "واجهة متوافقة مع OpenAI وAnthropic"
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو Basalt",
        content: "يشغّل [Basalt](https://github.com/jesdga95/basalt) نماذج MoE والنماذج الكثيفة على بطاقات Blackwell مثل سلسلة RTX 50. تبقى أوزان الخبراء التي لا تتسع في ذاكرة الرسوميات داخل RAM، ويمكن أن تساعد بطاقات إضافية. بدأ المشروع في أكتوبر 2026 من شيفرة [Strata](/ar/power-local-llm/strata-review) ويقول إنه أعيدت كتابته بالكامل تقريبًا منذ ذلك الحين."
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
            "النظام": "Windows x64",
            "التنزيل": "[basalt-v0.9.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "النظام": "Linux x64",
            "التنزيل": "[basalt-v0.9.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "النظام": "DGX Spark وRTX Spark (Arm64)",
            "التنزيل": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        note: "مجاني. هي ملفات مضغوطة لا مثبّتات بنقرة، وتتطلب الطرفية. صدر الإصدار 0.9.0 في 18 ديسمبر 2026."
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
            "البند": "رقاقة الرسوميات",
            "المطلوب": "NVIDIA Blackwell"
          },
          {
            "البند": "البرمجيات",
            "المطلوب": "CUDA 13, driver R580+"
          },
          {
            "البند": "نظام التشغيل",
            "المطلوب": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "البند": "بيئة الخادم",
            "المطلوب": "Python 3.12+ (uv)"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "خطوات البدء",
        items: [
          "فك الضغط وأنشئ بيئة Python: `uv sync`",
          "تحقق من التعريف والبطاقة والمكتبات: `bin/basalt doctor`",
          "نزّل حزمة نموذج (مثال): `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "شغّل الخادم بملف الإعداد: `bin/basalt serve --config basalt_config.json`"
        ],
        note: "يعرض README ملف الإعداد. يحتاج Windows إلى ملفات cuBLAS من CUDA 13 ويستخدم `.\\bin\\basalt.exe`."
      },
      features: {
        id: "features",
        title: "الميزات الرئيسية",
        items: [
          "واجهة متوافقة مع OpenAI وAnthropic ومرجعها في `/docs`",
          "لوحة ويب بأرقام مباشرة ومراقبة الطلبات واختبار أداء ومحادثة",
          "تسريع بنموذج مسودة (فك ترميز تخميني) في نماذج كثيرة",
          "أوزان الخبراء في RAM واستخدام اختياري لعدة بطاقات",
          "إدخال الصور، والفيديو في بعض النماذج"
        ]
      },
      models: {
        id: "models",
        title: "النماذج المدعومة",
        content: "يستخدم Basalt ملفات نماذج خاصة به بصيغة `.basalt`. يذكر المشروع هذه النماذج:\n\nQwen3.8-Flash-Next · Qwen3.8-27B · Qwen4-35B-A3B · Qwen3.6-35B-A3B · DeepSeek-V4.1-Flash · Hy4-flash · GLM-5.3-Flash · Gemma 4 · Mistral 5 Nano · Inkling 2 Mini · ERNIE-5.5-Flash"
      },
      speed: {
        id: "speed",
        title: "أرقام السرعة",
        content: "لا ننشر أرقام سرعة خاصة بنا. يجمع المشروع [اختبارات من المجتمع](https://github.com/jesdga95/basalt/blob/main/docs/community.md)، فلا تقارن إلا التشغيلات بملف النموذج والعتاد نفسه."
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والشبكة",
        content: "يجري الاستدلال على عتادك وتُنزّل الحزم من Hugging Face. لم نجد سياسة خصوصية على basaltllm.com. راجع إعدادات الخادم قبل فتحه على شبكة."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب Basalt",
        items: [
          "لديك بطاقة Blackwell أو جهاز DGX Spark",
          "تتعامل بارتياح مع الطرفية والتعريفات",
          "نموذجك ضمن القائمة"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "قيود ينبغي معرفتها",
        items: [
          "لا تصلح RTX 30/40 ولا AMD ولا Mac بطاقةً رئيسية",
          "إصدار 0.x فتوقّع تغييرات",
          "ملفات Linux لا تعمل على Ubuntu 22.04",
          "يقول المشروع إن اختباره يجري أساسًا على Linux x64"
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
            "المحرك": "[Strata](/ar/power-local-llm/strata-review)",
            "يعمل على": "Mac · Win · Linux",
            "اختره عندما": "تريد تطبيقًا بمثبّت ودعم بطاقات أوسع"
          },
          {
            "المحرك": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "يعمل على": "Mac · Win · Linux",
            "اختره عندما": "تريد تشغيل أي نموذج GGUF تقريبًا على أي جهاز تقريبًا"
          },
          {
            "المحرك": "[vLLM](/ar/power-local-llm/vllm-explained)",
            "يعمل على": "Linux",
            "اختره عندما": "تخدم مستخدمين كثيرين معًا"
          },
          {
            "المحرك": "[Splash](/ar/power-local-llm/splash-review)",
            "يعمل على": "Apple M3+",
            "اختره عندما": "تستخدم Mac حديثًا"
          }
        ],
        note: "[مقارنة محركات استدلال الذكاء الاصطناعي المحلي الثمانية](/ar/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Basalt مجاني؟",
            a: "نعم، مفتوح المصدر بترخيص MIT."
          },
          {
            q: "هل يعمل على RTX 3090 أو 4090؟",
            a: "ليس بطاقةً رئيسية. صُمم لـ Blackwell، والبطاقات الأقدم تساعد فقط في بعض البنى متعددة البطاقات."
          },
          {
            q: "هل هو مشروع Basalt نفسه الخاص بـ Mac؟",
            a: "لا. هذا محرك Nvidia من Jesús Gulfo، وهناك مشروع Mac منفصل بالاسم نفسه."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        links: [
          {
            url: "https://github.com/jesdga95/basalt",
            title: "Basalt on GitHub",
            description: "الشيفرة المصدرية وملف README والترخيص."
          },
          {
            url: "https://github.com/jesdga95/basalt/releases/tag/v0.9.0",
            title: "Basalt 0.9.0 release",
            description: "رقم الإصدار وتاريخ نشره."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            title: "Basalt platforms",
            description: "وحدات GPU وأنظمة التشغيل والإعدادات المدعومة."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            title: "Basalt models",
            description: "النماذج التي يشغّلها المحرك."
          },
          {
            url: "https://basaltllm.com",
            title: "basaltllm.com",
            description: "الموقع الإلكتروني للمشروع."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "اقرأ أيضًا",
        items: [
          "[مقارنة محركات استدلال الذكاء الاصطناعي المحلي الثمانية](/ar/local-llms/local-ai-engines-compared)",
          "[مراجعة المحرك الجديد الآخر](/ar/power-local-llm/splash-review)",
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
    heroImage: "/images/basalt-review-hero-ko.webp",
    title: "Basalt 리뷰: Nvidia Blackwell용 로컬 AI 엔진",
    seoTitle: "Basalt 리뷰: Nvidia Blackwell용 로컬 AI 엔진",
    intro: "Basalt는 Jesús Gulfo와 기여자들이 만드는 Nvidia Blackwell 칩용 무료 오픈 소스 추론 엔진입니다. 이 리뷰는 프로젝트 문서를 바탕으로 하며 직접 실행해 보지는 않았습니다. 검토 버전 0.9.0, 프로젝트 최종 업데이트 2026년 12월 18일.",
    metaDescription: "Basalt는 Nvidia Blackwell GPU용 무료 오픈 소스 로컬 AI 엔진입니다. Linux와 Windows 설치, 요구 사항, 지원 모델, 한계를 정리합니다.",
    readTime: "6분 읽기",
    leadAnswerBlock: "**Basalt는 Nvidia Blackwell GPU가 있고 터미널에 익숙하며 지원되는 대형 모델을 돌리려는 사람에게 맞습니다. 카드에 안 들어가는 부분은 RAM에 둡니다.**",
    toc: [
      {
        label: "핵심 내용",
        anchor: "tldr"
      },
      {
        label: "Basalt란",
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
        label: "Basalt가 맞는 사람",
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
            text: "Basalt는 Nvidia의 한 칩 세대인 Blackwell용으로 만든 엔진입니다."
          },
          {
            type: "plain-terms",
            text: "대상이 뚜렷한 전문 도구로, 이전 세대 카드용이 아닙니다."
          }
        ],
        items: [
          "무료, MIT 라이선스",
          "Blackwell GPU 전용(DGX Spark, RTX Spark 포함)",
          "Linux와 Windows",
          "터미널 설치, 웹 콘솔 제공",
          "OpenAI 및 Anthropic 호환 API"
        ]
      },
      overview: {
        id: "what-is",
        title: "Basalt란",
        content: "[Basalt](https://github.com/jesdga95/basalt)는 RTX 50 시리즈 같은 Blackwell GPU에서 MoE 모델과 밀집 모델을 실행합니다. 그래픽 메모리에 안 들어가는 전문가 가중치는 RAM에 두며 추가 카드도 활용할 수 있습니다. 2026년 10월 [Strata](/ko/power-local-llm/strata-review) 코드에서 출발했고 이후 거의 전부 다시 작성했다고 밝힙니다."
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
            "시스템": "Windows x64",
            "다운로드": "[basalt-v0.9.0-windows-x64.zip](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "시스템": "Linux x64",
            "다운로드": "[basalt-v0.9.0-linux-x64.tar.gz](https://github.com/jesdga95/basalt/releases)"
          },
          {
            "시스템": "DGX Spark와 RTX Spark(Arm64)",
            "다운로드": "[arm64](https://github.com/jesdga95/basalt/releases)"
          }
        ],
        note: "무료입니다. 더블클릭 설치 프로그램이 아닌 압축 파일이며 터미널이 필요합니다. 버전 0.9.0은 2026년 12월 18일에 공개되었습니다."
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
            "항목": "그래픽 칩",
            "필요한 것": "NVIDIA Blackwell"
          },
          {
            "항목": "소프트웨어",
            "필요한 것": "CUDA 13, driver R580+"
          },
          {
            "항목": "운영체제",
            "필요한 것": "Linux x64 (glibc 2.38), Windows 10 1903+"
          },
          {
            "항목": "서버 환경",
            "필요한 것": "Python 3.12+ (uv)"
          }
        ]
      },
      gettingStarted: {
        id: "getting-started",
        title: "시작하기",
        items: [
          "압축을 풀고 Python 환경 만들기: `uv sync`",
          "드라이버, GPU, 라이브러리 확인: `bin/basalt doctor`",
          "모델 팩 내려받기(예시): `uv tool run --from huggingface-hub hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --local-dir models`",
          "설정 파일로 서버 시작: `bin/basalt serve --config basalt_config.json`"
        ],
        note: "설정 파일 예시는 README에 있습니다. Windows는 CUDA 13의 cuBLAS 파일이 필요하며 `.\\bin\\basalt.exe`를 사용합니다."
      },
      features: {
        id: "features",
        title: "주요 기능",
        items: [
          "OpenAI 및 Anthropic 호환 API, `/docs`에 API 문서",
          "실시간 지표, 요청 모니터, 벤치마크, 채팅을 갖춘 웹 콘솔",
          "여러 모델에서 초안 모델 가속(추측 디코딩)",
          "전문가 가중치를 RAM에 배치, 다중 GPU 선택 가능",
          "이미지 입력, 일부 모델은 비디오 입력"
        ]
      },
      models: {
        id: "models",
        title: "지원 모델",
        content: "Basalt는 자체 `.basalt` 모델 파일을 사용합니다. 프로젝트가 안내하는 모델은 다음과 같습니다:\n\nQwen3.8-Flash-Next · Qwen3.8-27B · Qwen4-35B-A3B · Qwen3.6-35B-A3B · DeepSeek-V4.1-Flash · Hy4-flash · GLM-5.3-Flash · Gemma 4 · Mistral 5 Nano · Inkling 2 Mini · ERNIE-5.5-Flash"
      },
      speed: {
        id: "speed",
        title: "속도 수치",
        content: "자체 속도 수치는 싣지 않습니다. 프로젝트는 [커뮤니티 벤치마크](https://github.com/jesdga95/basalt/blob/main/docs/community.md)를 모으고 있으며, 모델 파일과 하드웨어가 같은 결과끼리만 비교하세요."
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 네트워크",
        content: "추론은 내 하드웨어에서 이뤄지고 모델 팩은 Hugging Face에서 받습니다. basaltllm.com에서 개인정보 처리방침은 찾지 못했습니다. 네트워크에 열기 전에 서버 설정을 확인하세요."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Basalt가 맞는 사람",
        items: [
          "Blackwell GPU나 DGX Spark가 있다",
          "터미널과 드라이버 설정이 어렵지 않다",
          "쓰는 모델이 지원 목록에 있다"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "먼저 알아둘 한계",
        items: [
          "RTX 30/40, AMD, Mac은 주 카드로 불가",
          "0.x 버전이라 변경 가능성 있음",
          "Linux 압축 파일은 Ubuntu 22.04에서 실행되지 않음",
          "주로 Linux x64에서 시험한다고 안내"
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
            "엔진": "[Strata](/ko/power-local-llm/strata-review)",
            "실행 환경": "Mac · Win · Linux",
            "선택할 상황": "설치 프로그램이 있고 지원 카드가 넓은 앱을 원한다"
          },
          {
            "엔진": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "실행 환경": "Mac · Win · Linux",
            "선택할 상황": "거의 모든 컴퓨터에서 거의 모든 GGUF 모델을 쓰고 싶다"
          },
          {
            "엔진": "[vLLM](/ko/power-local-llm/vllm-explained)",
            "실행 환경": "Linux",
            "선택할 상황": "많은 사용자를 동시에 상대한다"
          },
          {
            "엔진": "[Splash](/ko/power-local-llm/splash-review)",
            "실행 환경": "Apple M3+",
            "선택할 상황": "최신 Mac을 쓴다"
          }
        ],
        note: "[로컬 AI 추론 엔진 8종 비교](/ko/local-llms/local-ai-engines-compared)"
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Basalt는 무료인가요?",
            a: "네, MIT 라이선스 오픈 소스입니다."
          },
          {
            q: "RTX 3090이나 4090에서 되나요?",
            a: "주 카드로는 안 됩니다. Blackwell용이며 이전 카드는 일부 다중 GPU 빌드에서 보조만 합니다."
          },
          {
            q: "Mac용 Basalt 프로젝트와 같은 것인가요?",
            a: "아니요. 이것은 Jesús Gulfo의 Nvidia 엔진이며 같은 이름의 Mac 프로젝트는 별개입니다."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        links: [
          {
            url: "https://github.com/jesdga95/basalt",
            title: "Basalt on GitHub",
            description: "소스 코드, README, 라이선스."
          },
          {
            url: "https://github.com/jesdga95/basalt/releases/tag/v0.9.0",
            title: "Basalt 0.9.0 release",
            description: "버전 번호와 출시일."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/platforms.md",
            title: "Basalt platforms",
            description: "지원하는 GPU, 운영체제, 구성."
          },
          {
            url: "https://github.com/jesdga95/basalt/blob/main/docs/models/index.md",
            title: "Basalt models",
            description: "이 엔진이 실행하는 모델."
          },
          {
            url: "https://basaltllm.com",
            title: "basaltllm.com",
            description: "프로젝트 자체 웹사이트."
          }
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 AI 추론 엔진 8종 비교](/ko/local-llms/local-ai-engines-compared)",
          "[또 다른 새 엔진 리뷰](/ko/power-local-llm/splash-review)",
          "[로컬 LLM에 필요한 VRAM](/ko/local-llms/how-much-vram-local-llm)"
        ]
      }
    }
  }
}
