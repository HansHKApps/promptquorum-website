// Project Maya Review: local inference engine for large MoE models. Slug: project-maya-review. Sources read 2027-01-01 (v2.0.0, then v2.0.1 release notes), no hands-on testing: mayaengine.dev, GitHub README, SECURITY.md, LICENSES.md, releases.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://mayaengine.dev",
    "nugget": {
      "angle": "up to 748B models on your own GPU",
      "fact": "The README says Maya keeps the most used experts on the GPU, the next ones in RAM and the rest on the NVMe SSD, and runs models up to 748B parameters.",
      "sourceUrl": "https://github.com/mw00/MayaEngine",
      "readDate": "2027-01-01"
    },
    "theme": "Overview & Reference",
    "title": "Project Maya Review: Run Up to 748B Models on Your Own GPU",
    "seoTitle": "Project Maya Review (MayaEngine): 748B Models at Home",
    "intro": "Project Maya, now published as MayaEngine, is a free open-source engine that runs large mixture-of-experts models on your own GPU, RAM and SSD. This review covers installation, memory needs, supported models and alternatives.",
    "metaDescription": "Project Maya review: MayaEngine 2.0 runs open models up to 748B on your GPU, RAM and SSD, with installers for Linux and Windows. Setup and memory needs.",
    "twitterDescription": "Project Maya review: MayaEngine 2.0 runs very large open models on your own GPU, RAM and SSD. Setup, memory needs and alternatives.",
    "audience": "People with a gaming or workstation PC who want to run very large open models and need to know the real memory and setup cost.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Project Maya review",
    "targetKeywords": [
      "Project Maya review",
      "MayaEngine",
      "run large MoE models locally",
      "Project Maya RAM requirements",
      "local LLM inference engine"
    ],
    "current_models_mentioned": [
      "GLM",
      "DeepSeek",
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel Arc",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Project Maya runs open models of up to 748 billion parameters on your own GPU: according to the project, it keeps the busiest parts of a model on the graphics card, the next ones in RAM and the rest on an NVMe SSD.** Version 2.0.1 (1 January 2027), published as MayaEngine, is free and comes with installers for Linux and Windows.",
    "quickAnswerTop": {
      "en": {
        "question": "Is an 8 GB graphics card enough for Project Maya?",
        "answer": "Yes for some models: the project lists Mistral 5 Nano Maya-XS for an 8 GB GPU with 24 to 32 GB of RAM, and Hy4.1-Flash for cards from 8 GB with about 56 to 64 GB of RAM and VRAM together.",
        "bullets": [
          "Standalone installers for Linux and Windows since version 2.0.0.",
          "Chat in the browser or connect tools over OpenAI- and Anthropic-compatible APIs.",
          "Six model families from 26B to 748B parameters.",
          "The server listens only on your own PC unless you change the host."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Project Maya?",
        "anchor": "what-is-project-maya"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Set Up MayaEngine",
        "anchor": "setup"
      },
      {
        "label": "Supported Local Models",
        "anchor": "local-models"
      },
      {
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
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
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Project Maya (MayaEngine) is a local server and browser interface for running very large open models on consumer and workstation GPUs."
          },
          {
            "type": "plain-terms",
            "text": "It keeps the most used parts of a big model on the graphics card and the rest in memory or on a fast SSD, so a model that does not fit the card can still run."
          }
        ],
        "items": [
          "Maintenance: version 2.0.1 was published on 1 January 2027.",
          "Hardware: NVIDIA and AMD are the main targets; Intel Arc is a preview.",
          "Licence: engine and model modules Apache-2.0, app MIT; model weights keep their own terms.",
          "Price: free; the maker asks for sponsorship and offers optional paid services."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Project Maya. The facts here come from the project's repository and website, read on 1 January 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Project Maya",
        "content": "**Look up your exact model in the memory table before you download anything, because the files are very large.**",
        "items": [
          "Memory: per the [README](https://github.com/mw00/MayaEngine), GLM-5.3-Flash Maya-XS is a 73.4 GB file for PCs with 64 GB of RAM and a 24 GB card; DeepSeek V4.1 1214 Maya-XS is 283 GB with about 121 GB of memory.",
          "Network: the [security notes](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md) say the server listens on this PC only and sets no API key by default. Set a key before opening it to your network.",
          "Upgrading: version 2.0.0 drops some older models and macOS Metal. Stay on v1.2.48 if you need them."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "What Is Project Maya?",
        "content": [
          "**Project Maya is an inference engine with a browser dashboard for six mixture-of-experts model families from 26B to 748B parameters.** It serves chat, a live monitor, settings and a model page at a local address, port 8080.",
          "Coding agents and other clients connect through OpenAI- and Anthropic-compatible APIs with tool calls. Supported models can read pictures."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the installer for your system from GitHub Releases, or run the setup script from a source checkout.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Download",
            "How to get it": "[Releases](https://github.com/mw00/MayaEngine/releases): maya-engine-2.0.1-linux-x86_64.sh or MayaEngine-Setup-2.0.1-win-x64.exe"
          },
          {
            "Option": "Price",
            "How to get it": "Free"
          },
          {
            "Option": "Website",
            "How to get it": "[mayaengine.dev](https://mayaengine.dev)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "The [security notes](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md) list the network connections"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/mw00/MayaEngine](https://github.com/mw00/MayaEngine)"
          }
        ],
        "note": "The installers verify the signed release index and file hashes, according to the project. Model files are downloaded separately and are large."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The project asks for a supported GPU, a fast NVMe SSD and enough RAM and VRAM together for your model.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "NVIDIA",
            "What the sources say": "V100 or RTX 20 and newer, up to 16 GPUs"
          },
          {
            "Item": "AMD",
            "What the sources say": "RX 7900 XT/XTX, RX 9070, Strix Halo and others; Linux (Windows needs an experimental source build)"
          },
          {
            "Item": "Intel Arc",
            "What the sources say": "Discrete A/B series, 8 GB+, preview"
          },
          {
            "Item": "System RAM",
            "What the sources say": "32 GB runs it; more is faster"
          },
          {
            "Item": "Software",
            "What the sources say": "Linux x86-64 or Windows 10/11, Python 3.10+"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Set Up MayaEngine",
        "content": [
          "**Install, pick a model that fits, then launch the local server.**",
          "Windows: the [v2.0.1 release notes](https://github.com/mw00/MayaEngine/releases/tag/v2.0.1) state that the outer .exe installer wrapper is unsigned; the release bundle inside it is Ed25519-signed and verified during installation."
        ],
        "numberedItems": [
          "Download the Linux or Windows installer from [GitHub Releases](https://github.com/mw00/MayaEngine/releases) and run it; the setup wizard starts.",
          "Pick a model and a Maya quant that fit your RAM and VRAM; the setup downloads it after asking.",
          "Start the server with ./maya.sh launch (Windows: START-MAYA.bat launch).",
          "Open http://127.0.0.1:8080 in your browser, or point a client at the API."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Supported Local Models",
        "content": [
          "**Version 2.0.1 runs six model families on your own hardware.**"
        ],
        "items": [
          "GLM-5.3-Flash (321B) and DeepSeek-V4.1-Flash (748B).",
          "Hy4.1-Flash and Hy4-Flash (220B), Mistral 5 Nano (95B).",
          "Qwen4-35B-A3B and Inkling 2 Mini (26B).",
          "Every model’s weights carry their own licence terms; read them before use."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "items": [
          "**Setup wizard.** It checks the PC and installs nothing system-wide.",
          "**Parallel requests.** Supported setups serve up to eight at once.",
          "**Multiple GPUs.** Several cards can share one model.",
          "**Model files.** Supported local weights can be linked instead of downloaded again.",
          "**Rollback.** A previous v2 release can be restored from the command line."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "items": [
          "**Coding agent backend:** point a tool that speaks the OpenAI or Anthropic API at the local server.",
          "**Several sessions:** supported setups answer up to eight requests at once, according to the project.",
          "**Share at home:** open the server to your network with an API key."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Too little free RAM:** the project says answers are slow with a busy SSD when RAM for the experts runs short; close programs or add RAM.",
          "**Windows answers suddenly slower:** the card is too full and Windows moves GPU memory to RAM; leave more VRAM free in the Models settings.",
          "**Port 8080 in use:** Maya may already be running, or start it with --port 8081.",
          "**Opening the server without a key:** set --api-key before using --host 0.0.0.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the security notes, Maya sends no usage data and prompts and answers stay on the PC.** It contacts Hugging Face for model files, PyPI during setup, GitHub to check for new releases and any address you or your clients name.",
          "The update check can be switched off with MAYA_UPDATE_CHECK=0. Remote clients and optional external tools can send data outside your PC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements about what Maya contacts on the network."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[KoboldCpp](/power-local-llm/koboldcpp-review)",
            "Platforms": "Windows, Linux, macOS",
            "License": "AGPL-3.0",
            "Key difference": "One downloadable file for ordinary GGUF models"
          },
          {
            "App": "[exo](/power-local-llm/exo-review)",
            "Platforms": "macOS, Linux",
            "License": "Apache-2.0",
            "Key difference": "Pools several devices into one cluster"
          },
          {
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT",
            "Key difference": "Simple runtime with a large model library"
          }
        ],
        "note": "Check each project page before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Project Maya run on a Mac?",
            "a": "Not in version 2.0.1: macOS Metal is not included. The legacy experimental build for Apple Silicon is in v1.2.48."
          },
          {
            "q": "Can it run on a CPU alone?",
            "a": "The README lists CPU support for Qwen4-35B-A3B."
          },
          {
            "q": "How do I update it?",
            "a": "Version 2.0.1 updates from the command line with ./maya.sh update --index URL, or from an offline bundle with ./setup.sh --from bundle.zip."
          },
          {
            "q": "How do I report a slow or wrong answer?",
            "a": "Run ./maya.sh --bench-export maya-report.json to capture a hardware and settings snapshot, check it and attach it to a GitHub issue."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Project Maya is a strong pick if you want to run very large open models at home and have the memory and NVMe space for them: one engine, installers for Linux and Windows, and OpenAI- and Anthropic-compatible APIs. Check the memory table first and set an API key before opening the server."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[MayaEngine website](https://mayaengine.dev/)",
          "[Project Maya repository and README](https://github.com/mw00/MayaEngine)",
          "[Security notes and network connections](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)",
          "[Licences](https://github.com/mw00/MayaEngine/blob/main/LICENSES.md)",
          "[Releases](https://github.com/mw00/MayaEngine/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[KoboldCpp Review](/power-local-llm/koboldcpp-review) — a single-file runtime for GGUF models.",
          "[exo Review](/power-local-llm/exo-review) — clustering several devices for one model.",
          "[Ollama Review](/power-local-llm/ollama-review) — the common starting point for local models.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Project Maya Review: Run Up to 748B Models on Your Own GPU",
      "description": "Project Maya review: MayaEngine 2.0 runs open models up to 748B on your GPU, RAM and SSD, with installers for Linux and Windows. Setup and memory needs.",
      "url": "https://www.promptquorum.com/power-local-llm/project-maya-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Project Maya"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/project-maya-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Project Maya",
          "item": "https://www.promptquorum.com/power-local-llm/project-maya-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya Rezension: Modelle bis 748B auf eigener GPU",
    "seoTitle": "Project Maya Rezension (MayaEngine): 748B zuhause",
    "intro": "Project Maya, jetzt als MayaEngine veröffentlicht, ist eine kostenlose Open-Source-Engine, die große Mixture-of-Experts-Modelle auf eigener GPU, RAM und SSD ausführt. Diese Rezension behandelt Installation, Speicherbedarf, Modelle und Alternativen.",
    "metaDescription": "Project Maya Rezension: MayaEngine 2.0 führt Modelle bis 748B auf GPU, RAM und SSD aus, mit Installern für Linux und Windows. Einrichtung und Speicher.",
    "twitterDescription": "Project Maya Rezension: MayaEngine 2.0 führt sehr große offene Modelle auf eigener GPU, RAM und SSD aus. Einrichtung, Speicherbedarf, Alternativen.",
    "audience": "Menschen mit Gaming- oder Workstation-PC, die sehr große offene Modelle ausführen wollen und den echten Speicher- und Einrichtungsaufwand kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Project Maya Review",
    "targetKeywords": [
      "Project Maya Review",
      "MayaEngine",
      "große MoE-Modelle lokal ausführen",
      "Project Maya RAM Anforderungen",
      "lokale KI Inferenz-Engine"
    ],
    "current_models_mentioned": [
      "GLM",
      "DeepSeek",
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel Arc",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Project Maya führt offene Modelle mit bis zu 748 Milliarden Parametern auf Ihrer eigenen GPU aus: Laut Projekt bleiben die meistgenutzten Teile auf der Grafikkarte, die nächsten im RAM und der Rest auf einer NVMe-SSD.** Version 2.0.1 (1. Januar 2027), als MayaEngine veröffentlicht, ist kostenlos und bringt Installer für Linux und Windows mit.",
    "quickAnswerTop": {
      "de": {
        "question": "Reicht eine Grafikkarte mit 8 GB für Project Maya?",
        "answer": "Für einige Modelle ja: Das Projekt nennt Mistral 5 Nano Maya-XS für eine 8-GB-GPU mit 24 bis 32 GB RAM und Hy4.1-Flash für Karten ab 8 GB mit etwa 56 bis 64 GB RAM plus VRAM.",
        "bullets": [
          "Seit Version 2.0.0 eigene Installer für Linux und Windows.",
          "Chat im Browser oder Anbindung über OpenAI- und Anthropic-kompatible APIs.",
          "Sechs Modellfamilien von 26B bis 748B Parametern.",
          "Der Server ist nur auf dem eigenen PC erreichbar, solange Sie den Host nicht ändern."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Project Maya?",
        "anchor": "what-is-project-maya"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "MayaEngine einrichten",
        "anchor": "setup"
      },
      {
        "label": "Unterstützte lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen im Vergleich",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Project Maya (MayaEngine) ist ein lokaler Server mit Browser-Oberfläche für sehr große offene Modelle auf Consumer- und Workstation-GPUs."
          },
          {
            "type": "plain-terms",
            "text": "Die meistgenutzten Teile eines großen Modells bleiben auf der Grafikkarte, der Rest im Arbeitsspeicher oder auf einer schnellen SSD; so läuft auch ein Modell, das nicht auf die Karte passt."
          }
        ],
        "items": [
          "Pflege: Version 2.0.1 erschien am 1. Januar 2027.",
          "Hardware: NVIDIA und AMD sind die Hauptziele; Intel Arc ist eine Vorschau.",
          "Lizenz: Engine und Modellmodule Apache-2.0, App MIT; Modellgewichte behalten eigene Bedingungen.",
          "Preis: kostenlos; der Entwickler bittet um Sponsoring und bietet optionale Bezahldienste."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Project Maya nicht selbst getestet. Die Angaben stammen aus Repository und Website des Projekts, gelesen am 1. Januar 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Project Maya installieren",
        "content": "**Suchen Sie Ihr Modell in der Speichertabelle, bevor Sie etwas laden; die Dateien sind sehr groß.**",
        "items": [
          "Speicher: Laut [README](https://github.com/mw00/MayaEngine) ist GLM-5.3-Flash Maya-XS eine 73,4-GB-Datei für PCs mit 64 GB RAM und einer 24-GB-Karte; DeepSeek V4.1 1214 Maya-XS hat 283 GB bei etwa 121 GB Speicher.",
          "Netzwerk: Laut [Sicherheitshinweisen](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md) lauscht der Server nur auf diesem PC und setzt standardmäßig keinen API-Schlüssel. Setzen Sie einen, bevor Sie ihn fürs Netz öffnen.",
          "Upgrade: Version 2.0.0 entfernt einige ältere Modelle und macOS Metal. Bleiben Sie bei v1.2.48, wenn Sie diese brauchen."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "Was ist Project Maya?",
        "content": [
          "**Project Maya ist eine Inferenz-Engine mit Browser-Dashboard für sechs Mixture-of-Experts-Modellfamilien von 26B bis 748B Parametern.** Chat, Live-Monitor, Einstellungen und Modellseite laufen lokal auf Port 8080.",
          "Coding-Agenten und andere Clients verbinden sich über OpenAI- und Anthropic-kompatible APIs mit Tool-Aufrufen. Unterstützte Modelle lesen auch Bilder."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Laden Sie den Installer für Ihr System von GitHub Releases oder starten Sie das Setup-Skript aus dem Quellcode.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Download",
            "So bekommen Sie es": "[Releases](https://github.com/mw00/MayaEngine/releases): maya-engine-2.0.1-linux-x86_64.sh oder MayaEngine-Setup-2.0.1-win-x64.exe"
          },
          {
            "Option": "Preis",
            "So bekommen Sie es": "Kostenlos"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[mayaengine.dev](https://mayaengine.dev)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "Die [Sicherheitshinweise](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md) listen die Netzwerkverbindungen"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[github.com/mw00/MayaEngine](https://github.com/mw00/MayaEngine)"
          }
        ],
        "note": "Die Installer prüfen laut Projekt den signierten Release-Index und die Datei-Hashes. Modelldateien werden separat geladen und sind groß."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Voraussetzungen",
        "content": [
          "**Das Projekt verlangt eine unterstützte GPU, eine schnelle NVMe-SSD und genug RAM plus VRAM für Ihr Modell.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "NVIDIA",
            "Was die Quellen sagen": "V100 oder RTX 20 und neuer, bis 16 GPUs"
          },
          {
            "Punkt": "AMD",
            "Was die Quellen sagen": "RX 7900 XT/XTX, RX 9070, Strix Halo u. a.; Linux (unter Windows nur per experimentellem Build aus dem Quellcode)"
          },
          {
            "Punkt": "Intel Arc",
            "Was die Quellen sagen": "Dedizierte A/B-Serie, ab 8 GB, Vorschau"
          },
          {
            "Punkt": "Arbeitsspeicher",
            "Was die Quellen sagen": "32 GB reichen; mehr ist schneller"
          },
          {
            "Punkt": "Software",
            "Was die Quellen sagen": "Linux x86-64 oder Windows 10/11, Python 3.10+"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "MayaEngine einrichten",
        "content": [
          "**Installieren, ein passendes Modell wählen und den lokalen Server starten.**",
          "Windows: Laut den [Release Notes zu v2.0.1](https://github.com/mw00/MayaEngine/releases/tag/v2.0.1) ist die äußere .exe-Hülle des Installers nicht signiert; das darin enthaltene Release-Paket ist mit Ed25519 signiert und wird bei der Installation geprüft."
        ],
        "numberedItems": [
          "Linux- oder Windows-Installer von [GitHub Releases](https://github.com/mw00/MayaEngine/releases) laden und ausführen; der Assistent startet.",
          "Modell und Maya-Quant passend zu RAM und VRAM wählen; das Setup lädt es nach Rückfrage.",
          "Server mit ./maya.sh launch starten (Windows: START-MAYA.bat launch).",
          "http://127.0.0.1:8080 im Browser öffnen oder einen Client mit der API verbinden."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützte lokale Modelle",
        "content": [
          "**Version 2.0.1 führt sechs Modellfamilien auf eigener Hardware aus.**"
        ],
        "items": [
          "GLM-5.3-Flash (321B) und DeepSeek-V4.1-Flash (748B).",
          "Hy4.1-Flash und Hy4-Flash (220B), Mistral 5 Nano (95B).",
          "Qwen4-35B-A3B und Inkling 2 Mini (26B).",
          "Die Gewichte haben eigene Lizenzbedingungen; lesen Sie diese vor der Nutzung."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "items": [
          "**Setup-Assistent.** Er prüft den PC und installiert nichts systemweit.",
          "**Parallele Anfragen.** Unterstützte Setups bedienen bis zu acht gleichzeitig.",
          "**Mehrere GPUs.** Mehrere Karten teilen sich ein Modell.",
          "**Modelldateien.** Vorhandene Gewichte lassen sich verknüpfen statt neu laden.",
          "**Rollback.** Eine frühere v2-Version lässt sich per Kommandozeile wiederherstellen."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Backend für Coding-Agenten:** ein Tool mit OpenAI- oder Anthropic-API auf den lokalen Server richten.",
          "**Mehrere Sitzungen:** Unterstützte Setups beantworten laut Projekt bis zu acht Anfragen gleichzeitig.",
          "**Im Heimnetz teilen:** den Server mit API-Schlüssel fürs Netz öffnen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Zu wenig freier RAM:** Laut Projekt wird es langsam und die SSD dauerhaft belastet, wenn RAM für die Experts fehlt; Programme schließen oder RAM ergänzen.",
          "**Windows plötzlich langsamer:** Die Karte ist zu voll und Windows lagert GPU-Speicher ins RAM aus; in den Modell-Einstellungen mehr VRAM frei lassen.",
          "**Port 8080 belegt:** Maya läuft eventuell schon, sonst mit --port 8081 starten.",
          "**Server ohne Schlüssel öffnen:** --api-key setzen, bevor Sie --host 0.0.0.0 nutzen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Sicherheitshinweisen sendet Maya keine Nutzungsdaten; Prompts und Antworten bleiben auf dem PC.** Kontakt besteht zu Hugging Face für Modelldateien, zu PyPI beim Setup, zu GitHub zur Versionsprüfung und zu Adressen, die Sie oder Ihre Clients nennen.",
          "Die Versionsprüfung lässt sich mit MAYA_UPDATE_CHECK=0 abschalten. Entfernte Clients und optionale externe Werkzeuge können Daten aus dem PC senden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind die Angaben des Entwicklers dazu, welche Netzwerkverbindungen Maya aufbaut."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[KoboldCpp](/de/power-local-llm/koboldcpp-review)",
            "Plattformen": "Windows, Linux, macOS",
            "Lizenz": "AGPL-3.0",
            "Wichtigster Unterschied": "Eine einzelne Datei für übliche GGUF-Modelle"
          },
          {
            "App": "[exo](/de/power-local-llm/exo-review)",
            "Plattformen": "macOS, Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Bündelt mehrere Geräte zu einem Cluster"
          },
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Einfache Laufzeit mit großer Modellbibliothek"
          }
        ],
        "note": "Prüfen Sie vor der Wahl die jeweilige Projektseite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft Project Maya auf dem Mac?",
            "a": "Nicht in Version 2.0.1: macOS Metal ist nicht enthalten. Der ältere experimentelle Build für Apple Silicon steckt in v1.2.48."
          },
          {
            "q": "Läuft es nur auf der CPU?",
            "a": "Die README nennt CPU-Unterstützung für Qwen4-35B-A3B."
          },
          {
            "q": "Wie aktualisiere ich es?",
            "a": "Version 2.0.1 wird per Kommandozeile mit ./maya.sh update --index URL oder aus einem Offline-Paket mit ./setup.sh --from bundle.zip aktualisiert."
          },
          {
            "q": "Wie melde ich eine langsame oder falsche Antwort?",
            "a": "Mit ./maya.sh --bench-export maya-report.json einen Hardware- und Einstellungsbericht erzeugen, prüfen und an ein GitHub-Issue hängen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Project Maya ist eine starke Wahl, wenn Sie sehr große offene Modelle zuhause betreiben wollen und genug Speicher und NVMe-Platz haben: eine Engine, Installer für Linux und Windows sowie OpenAI- und Anthropic-kompatible APIs. Prüfen Sie zuerst die Speichertabelle und setzen Sie einen API-Schlüssel, bevor Sie den Server öffnen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[MayaEngine-Website](https://mayaengine.dev/)",
          "[Project-Maya-Repository und README](https://github.com/mw00/MayaEngine)",
          "[Sicherheitshinweise und Netzwerkverbindungen](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)",
          "[Lizenzen](https://github.com/mw00/MayaEngine/blob/main/LICENSES.md)",
          "[Releases](https://github.com/mw00/MayaEngine/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[KoboldCpp Review](/de/power-local-llm/koboldcpp-review) — eine Laufzeit in einer Datei für GGUF-Modelle.",
          "[exo Review](/de/power-local-llm/exo-review) — mehrere Geräte für ein Modell bündeln.",
          "[Ollama Review](/de/power-local-llm/ollama-review) — der übliche Einstieg für lokale Modelle.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog für lokale KI-Werkzeuge."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Project Maya Rezension: Modelle bis 748B auf eigener GPU",
      "description": "Project Maya Rezension: MayaEngine 2.0 führt Modelle bis 748B auf GPU, RAM und SSD aus, mit Installern für Linux und Windows. Einrichtung und Speicher.",
      "url": "https://www.promptquorum.com/de/power-local-llm/project-maya-review",
      "inLanguage": "de",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Project Maya"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/de/power-local-llm/project-maya-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Startseite",
          "item": "https://www.promptquorum.com/de"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/de/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Project Maya",
          "item": "https://www.promptquorum.com/de/power-local-llm/project-maya-review"
        }
      ]
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya : avis, des modèles jusqu’à 748B sur votre GPU",
    "seoTitle": "Project Maya : avis, MayaEngine et modèles 748B",
    "intro": "Project Maya, désormais publié sous le nom MayaEngine, est un moteur gratuit et open source qui exécute de grands modèles mixture-of-experts sur votre GPU, votre RAM et votre SSD. Cet avis couvre l’installation, la mémoire, les modèles et les alternatives.",
    "metaDescription": "Avis Project Maya : MayaEngine 2.0 exécute des modèles ouverts jusqu’à 748B sur GPU, RAM et SSD, avec installateurs Linux et Windows. Mémoire et réglages.",
    "twitterDescription": "Avis Project Maya : MayaEngine 2.0 exécute de très grands modèles ouverts sur votre GPU, RAM et SSD. Installation, mémoire, alternatives.",
    "audience": "Propriétaires d’un PC de jeu ou d’une station de travail qui veulent exécuter de très grands modèles ouverts et connaître le vrai coût en mémoire et en installation.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Project Maya avis",
    "targetKeywords": [
      "Project Maya avis",
      "MayaEngine",
      "exécuter grands modèles MoE en local",
      "Project Maya RAM requise",
      "moteur d’inférence IA locale"
    ],
    "current_models_mentioned": [
      "GLM",
      "DeepSeek",
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel Arc",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Project Maya exécute sur votre propre GPU des modèles ouverts allant jusqu’à 748 milliards de paramètres : selon le projet, les parties les plus sollicitées restent sur la carte graphique, les suivantes en RAM et le reste sur un SSD NVMe.** La version 2.0.1 (1er janvier 2027), publiée sous le nom MayaEngine, est gratuite et fournit des installateurs Linux et Windows.",
    "quickAnswerTop": {
      "fr": {
        "question": "Une carte graphique de 8 Go suffit-elle pour Project Maya ?",
        "answer": "Oui pour certains modèles : le projet cite Mistral 5 Nano Maya-XS pour un GPU de 8 Go avec 24 à 32 Go de RAM, et Hy4.1-Flash à partir de cartes de 8 Go avec environ 56 à 64 Go de RAM et VRAM.",
        "bullets": [
          "Installateurs autonomes Linux et Windows depuis la version 2.0.0.",
          "Chat dans le navigateur ou outils via des API compatibles OpenAI et Anthropic.",
          "Six familles de modèles de 26B à 748B paramètres.",
          "Le serveur n’écoute que votre PC tant que vous ne changez pas l’hôte."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Project Maya ?",
        "anchor": "what-is-project-maya"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Installer MayaEngine",
        "anchor": "setup"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives à comparer",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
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
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Project Maya (MayaEngine) est un serveur local avec interface web pour exécuter de très grands modèles ouverts sur des GPU grand public ou de station de travail."
          },
          {
            "type": "plain-terms",
            "text": "Les parties les plus utilisées d’un grand modèle restent sur la carte graphique, le reste en mémoire ou sur un SSD rapide : un modèle qui ne tient pas sur la carte peut ainsi tourner."
          }
        ],
        "items": [
          "Maintenance : la version 2.0.1 est parue le 1er janvier 2027.",
          "Matériel : NVIDIA et AMD sont les cibles principales ; Intel Arc est en préversion.",
          "Licence : moteur et modules de modèles Apache-2.0, application MIT ; les poids gardent leurs propres conditions.",
          "Prix : gratuit ; l’auteur sollicite du parrainage et propose des services payants facultatifs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Project Maya en pratique. Les informations viennent du dépôt et du site du projet, lus le 1er janvier 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Project Maya",
        "content": "**Cherchez votre modèle dans le tableau mémoire avant de télécharger, car les fichiers sont très volumineux.**",
        "items": [
          "Mémoire : selon le [README](https://github.com/mw00/MayaEngine), GLM-5.3-Flash Maya-XS pèse 73,4 Go et vise des PC avec 64 Go de RAM et une carte de 24 Go ; DeepSeek V4.1 1214 Maya-XS pèse 283 Go pour environ 121 Go de mémoire.",
          "Réseau : selon les [notes de sécurité](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md), le serveur n’écoute que ce PC et ne définit aucune clé API par défaut. Définissez-en une avant de l’ouvrir au réseau.",
          "Mise à niveau : la 2.0.0 retire d’anciens modèles et macOS Metal. Restez en v1.2.48 si vous en avez besoin."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "Qu’est-ce que Project Maya ?",
        "content": [
          "**Project Maya est un moteur d’inférence avec tableau de bord web pour six familles de modèles mixture-of-experts de 26B à 748B paramètres.** Chat, moniteur, réglages et page des modèles sont servis localement sur le port 8080.",
          "Les agents de code et autres clients se connectent via des API compatibles OpenAI et Anthropic avec appels d’outils. Les modèles compatibles lisent les images."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Téléchargez l’installateur de votre système sur GitHub Releases, ou lancez le script d’installation depuis les sources.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Téléchargement",
            "Comment l’obtenir": "[Releases](https://github.com/mw00/MayaEngine/releases) : maya-engine-2.0.1-linux-x86_64.sh ou MayaEngine-Setup-2.0.1-win-x64.exe"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[mayaengine.dev](https://mayaengine.dev)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "Les [notes de sécurité](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md) listent les connexions réseau"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/mw00/MayaEngine](https://github.com/mw00/MayaEngine)"
          }
        ],
        "note": "Selon le projet, les installateurs vérifient l’index signé et les empreintes des fichiers. Les fichiers de modèles se téléchargent à part et sont volumineux."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Le projet demande un GPU pris en charge, un SSD NVMe rapide et assez de RAM et de VRAM pour votre modèle.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "NVIDIA",
            "Ce que disent les sources": "V100 ou RTX 20 et plus, jusqu’à 16 GPU"
          },
          {
            "Élément": "AMD",
            "Ce que disent les sources": "RX 7900 XT/XTX, RX 9070, Strix Halo, etc. ; Linux (sous Windows, compilation expérimentale depuis les sources)"
          },
          {
            "Élément": "Intel Arc",
            "Ce que disent les sources": "Séries A/B dédiées, 8 Go+, préversion"
          },
          {
            "Élément": "RAM système",
            "Ce que disent les sources": "32 Go suffisent ; plus est plus rapide"
          },
          {
            "Élément": "Logiciel",
            "Ce que disent les sources": "Linux x86-64 ou Windows 10/11, Python 3.10+"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer MayaEngine",
        "content": [
          "**Installez, choisissez un modèle adapté, puis lancez le serveur local.**",
          "Windows : selon les [notes de version v2.0.1](https://github.com/mw00/MayaEngine/releases/tag/v2.0.1), l’enveloppe .exe externe de l’installateur n’est pas signée ; le paquet de version qu’elle contient est signé en Ed25519 et vérifié pendant l’installation."
        ],
        "numberedItems": [
          "Téléchargez l’installateur Linux ou Windows sur [GitHub Releases](https://github.com/mw00/MayaEngine/releases) et lancez-le ; l’assistant démarre.",
          "Choisissez un modèle et un quant Maya adaptés à votre RAM et VRAM ; l’installation le télécharge après confirmation.",
          "Démarrez le serveur avec ./maya.sh launch (Windows : START-MAYA.bat launch).",
          "Ouvrez http://127.0.0.1:8080 ou connectez un client à l’API."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "content": [
          "**La version 2.0.1 exécute six familles de modèles sur votre matériel.**"
        ],
        "items": [
          "GLM-5.3-Flash (321B) et DeepSeek-V4.1-Flash (748B).",
          "Hy4.1-Flash et Hy4-Flash (220B), Mistral 5 Nano (95B).",
          "Qwen4-35B-A3B et Inkling 2 Mini (26B).",
          "Les poids ont leurs propres licences : lisez-les avant usage."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "items": [
          "**Assistant d’installation.** Il vérifie le PC et n’installe rien à l’échelle du système.",
          "**Requêtes parallèles.** Jusqu’à huit à la fois sur les configurations compatibles.",
          "**Plusieurs GPU.** Plusieurs cartes se partagent un modèle.",
          "**Fichiers de modèles.** Des poids déjà présents peuvent être liés sans nouveau téléchargement.",
          "**Retour arrière.** Une version v2 précédente se restaure en ligne de commande."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "items": [
          "**Backend d’agent de code :** pointez un outil compatible OpenAI ou Anthropic vers le serveur local.",
          "**Plusieurs sessions :** selon le projet, les configurations compatibles traitent jusqu’à huit requêtes à la fois.",
          "**Partage à la maison :** ouvrez le serveur au réseau avec une clé API."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Trop peu de RAM libre :** selon le projet, tout ralentit avec un SSD très sollicité ; fermez des programmes ou ajoutez de la RAM.",
          "**Windows soudain plus lent :** la carte est trop remplie et Windows déporte la mémoire GPU en RAM ; laissez plus de VRAM libre dans les réglages des modèles.",
          "**Port 8080 occupé :** Maya tourne peut-être déjà, sinon utilisez --port 8081.",
          "**Ouvrir le serveur sans clé :** définissez --api-key avant --host 0.0.0.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon les notes de sécurité, Maya n’envoie aucune donnée d’usage ; consignes et réponses restent sur le PC.** Il contacte Hugging Face pour les modèles, PyPI à l’installation, GitHub pour les nouvelles versions et les adresses désignées par vous ou vos clients.",
          "La vérification de version se coupe avec MAYA_UPDATE_CHECK=0. Des clients distants et des outils externes facultatifs peuvent faire sortir des données."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’auteur sur les connexions réseau de Maya."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives à comparer",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[KoboldCpp](/fr/power-local-llm/koboldcpp-review)",
            "Plateformes": "Windows, Linux, macOS",
            "Licence": "AGPL-3.0",
            "Différence principale": "Un seul fichier pour les modèles GGUF courants"
          },
          {
            "Application": "[exo](/fr/power-local-llm/exo-review)",
            "Plateformes": "macOS, Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Réunit plusieurs appareils en grappe"
          },
          {
            "Application": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT",
            "Différence principale": "Environnement simple avec grand catalogue"
          }
        ],
        "note": "Vérifiez la page de chaque projet avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Project Maya fonctionne-t-il sur Mac ?",
            "a": "Pas en version 2.0.1 : macOS Metal n’est pas inclus. L’ancienne version expérimentale Apple Silicon est dans la v1.2.48."
          },
          {
            "q": "Peut-il tourner sur le seul CPU ?",
            "a": "Le README indique la prise en charge du CPU pour Qwen4-35B-A3B."
          },
          {
            "q": "Comment le mettre à jour ?",
            "a": "La 2.0.1 se met à jour en ligne de commande avec ./maya.sh update --index URL, ou depuis un paquet hors ligne avec ./setup.sh --from bundle.zip."
          },
          {
            "q": "Comment signaler une réponse lente ou fausse ?",
            "a": "Lancez ./maya.sh --bench-export maya-report.json pour capturer matériel et réglages, relisez le fichier et joignez-le à une issue GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Project Maya est un choix solide pour exécuter chez soi de très grands modèles ouverts, si vous avez la mémoire et l’espace NVMe : un seul moteur, des installateurs Linux et Windows et des API compatibles OpenAI et Anthropic. Consultez d’abord le tableau mémoire et définissez une clé API avant d’ouvrir le serveur."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site MayaEngine](https://mayaengine.dev/)",
          "[Dépôt et README de Project Maya](https://github.com/mw00/MayaEngine)",
          "[Notes de sécurité et connexions réseau](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)",
          "[Licences](https://github.com/mw00/MayaEngine/blob/main/LICENSES.md)",
          "[Versions publiées](https://github.com/mw00/MayaEngine/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis KoboldCpp](/fr/power-local-llm/koboldcpp-review) — un environnement en un seul fichier pour modèles GGUF.",
          "[Avis exo](/fr/power-local-llm/exo-review) — réunir plusieurs appareils pour un modèle.",
          "[Avis Ollama](/fr/power-local-llm/ollama-review) — le point de départ habituel en local.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Project Maya : avis, des modèles jusqu’à 748B sur votre GPU",
      "description": "Avis Project Maya : MayaEngine 2.0 exécute des modèles ouverts jusqu’à 748B sur GPU, RAM et SSD, avec installateurs Linux et Windows. Mémoire et réglages.",
      "url": "https://www.promptquorum.com/fr/power-local-llm/project-maya-review",
      "inLanguage": "fr",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Project Maya"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/fr/power-local-llm/project-maya-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Accueil",
          "item": "https://www.promptquorum.com/fr"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/fr/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Project Maya",
          "item": "https://www.promptquorum.com/fr/power-local-llm/project-maya-review"
        }
      ]
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya: reseña, modelos de hasta 748B en tu GPU",
    "seoTitle": "Project Maya: reseña, MayaEngine y modelos 748B",
    "intro": "Project Maya, publicado ahora como MayaEngine, es un motor gratuito y de código abierto que ejecuta grandes modelos mixture-of-experts en tu GPU, RAM y SSD. Esta reseña cubre instalación, memoria, modelos y alternativas.",
    "metaDescription": "Reseña de Project Maya: MayaEngine 2.0 ejecuta modelos abiertos de hasta 748B en GPU, RAM y SSD, con instaladores para Linux y Windows. Memoria y ajustes.",
    "twitterDescription": "Reseña de Project Maya: MayaEngine 2.0 ejecuta modelos abiertos muy grandes en tu GPU, RAM y SSD. Instalación, memoria y alternativas.",
    "audience": "Quien tiene un PC de juegos o estación de trabajo, quiere ejecutar modelos abiertos muy grandes y necesita saber el coste real de memoria e instalación.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Project Maya análisis",
    "targetKeywords": [
      "Project Maya análisis",
      "MayaEngine",
      "ejecutar modelos MoE grandes en local",
      "Project Maya requisitos RAM",
      "motor de inferencia IA local"
    ],
    "current_models_mentioned": [
      "GLM",
      "DeepSeek",
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel Arc",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Project Maya ejecuta en tu propia GPU modelos abiertos de hasta 748.000 millones de parámetros: según el proyecto, las partes más usadas quedan en la tarjeta gráfica, las siguientes en la RAM y el resto en un SSD NVMe.** La versión 2.0.1 (1 de enero de 2027), publicada como MayaEngine, es gratuita e incluye instaladores para Linux y Windows.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Basta una tarjeta de 8 GB para Project Maya?",
        "answer": "Para algunos modelos sí: el proyecto indica Mistral 5 Nano Maya-XS para una GPU de 8 GB con 24 a 32 GB de RAM, y Hy4.1-Flash desde tarjetas de 8 GB con unos 56 a 64 GB de RAM más VRAM.",
        "bullets": [
          "Instaladores propios para Linux y Windows desde la versión 2.0.0.",
          "Chat en el navegador o herramientas por APIs compatibles con OpenAI y Anthropic.",
          "Seis familias de modelos de 26B a 748B parámetros.",
          "El servidor solo escucha en tu PC mientras no cambies el host."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Project Maya?",
        "anchor": "what-is-project-maya"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Configurar MayaEngine",
        "anchor": "setup"
      },
      {
        "label": "Modelos locales compatibles",
        "anchor": "local-models"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Errores habituales",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Project Maya (MayaEngine) es un servidor local con interfaz web para ejecutar modelos abiertos muy grandes en GPU de consumo y de estación de trabajo."
          },
          {
            "type": "plain-terms",
            "text": "Las partes más usadas de un modelo grande quedan en la tarjeta gráfica y el resto en memoria o en un SSD rápido, así que un modelo que no cabe en la tarjeta puede funcionar."
          }
        ],
        "items": [
          "Mantenimiento: la versión 2.0.1 se publicó el 1 de enero de 2027.",
          "Hardware: NVIDIA y AMD son los objetivos principales; Intel Arc está en vista previa.",
          "Licencia: motor y módulos de modelos Apache-2.0, aplicación MIT; los pesos mantienen sus condiciones.",
          "Precio: gratis; el autor pide patrocinio y ofrece servicios de pago opcionales."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Project Maya en la práctica. Los datos salen del repositorio y la web del proyecto, leídos el 1 de enero de 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Project Maya",
        "content": "**Busca tu modelo en la tabla de memoria antes de descargar nada, porque los archivos son muy grandes.**",
        "items": [
          "Memoria: según el [README](https://github.com/mw00/MayaEngine), GLM-5.3-Flash Maya-XS ocupa 73,4 GB y apunta a PC con 64 GB de RAM y una tarjeta de 24 GB; DeepSeek V4.1 1214 Maya-XS ocupa 283 GB con unos 121 GB de memoria.",
          "Red: según las [notas de seguridad](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md), el servidor escucha solo en este PC y no define clave de API por defecto. Define una antes de abrirlo a la red.",
          "Actualizar: la 2.0.0 elimina algunos modelos antiguos y macOS Metal. Sigue en la v1.2.48 si los necesitas."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "¿Qué es Project Maya?",
        "content": [
          "**Project Maya es un motor de inferencia con panel web para seis familias de modelos mixture-of-experts de 26B a 748B parámetros.** Chat, monitor, ajustes y página de modelos se sirven en local en el puerto 8080.",
          "Los agentes de programación y otros clientes se conectan por APIs compatibles con OpenAI y Anthropic con llamadas a herramientas. Los modelos compatibles leen imágenes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Descarga el instalador de tu sistema desde GitHub Releases o ejecuta el script de instalación desde el código.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Descarga",
            "Cómo obtenerlo": "[Releases](https://github.com/mw00/MayaEngine/releases): maya-engine-2.0.1-linux-x86_64.sh o MayaEngine-Setup-2.0.1-win-x64.exe"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[mayaengine.dev](https://mayaengine.dev)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "Las [notas de seguridad](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md) listan las conexiones de red"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/mw00/MayaEngine](https://github.com/mw00/MayaEngine)"
          }
        ],
        "note": "Según el proyecto, los instaladores verifican el índice firmado y los hashes. Los archivos de modelos se descargan aparte y son grandes."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**El proyecto pide una GPU compatible, un SSD NVMe rápido y RAM más VRAM suficientes para tu modelo.**"
        ],
        "columns": [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "NVIDIA",
            "Qué dicen las fuentes": "V100 o RTX 20 y posteriores, hasta 16 GPU"
          },
          {
            "Aspecto": "AMD",
            "Qué dicen las fuentes": "RX 7900 XT/XTX, RX 9070, Strix Halo y otras; Linux (en Windows, compilación experimental desde el código fuente)"
          },
          {
            "Aspecto": "Intel Arc",
            "Qué dicen las fuentes": "Series A/B dedicadas, 8 GB+, vista previa"
          },
          {
            "Aspecto": "RAM del sistema",
            "Qué dicen las fuentes": "Con 32 GB funciona; más es más rápido"
          },
          {
            "Aspecto": "Software",
            "Qué dicen las fuentes": "Linux x86-64 o Windows 10/11, Python 3.10+"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Configurar MayaEngine",
        "content": [
          "**Instala, elige un modelo que quepa y arranca el servidor local.**",
          "Windows: según las [notas de la versión v2.0.1](https://github.com/mw00/MayaEngine/releases/tag/v2.0.1), el envoltorio .exe exterior del instalador no está firmado; el paquete de la versión que contiene está firmado con Ed25519 y se verifica durante la instalación."
        ],
        "numberedItems": [
          "Descarga el instalador de Linux o Windows desde [GitHub Releases](https://github.com/mw00/MayaEngine/releases) y ejecútalo; se abre el asistente.",
          "Elige un modelo y un quant Maya acordes con tu RAM y VRAM; la instalación lo descarga tras preguntar.",
          "Arranca el servidor con ./maya.sh launch (Windows: START-MAYA.bat launch).",
          "Abre http://127.0.0.1:8080 o conecta un cliente a la API."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales compatibles",
        "content": [
          "**La versión 2.0.1 ejecuta seis familias de modelos en tu hardware.**"
        ],
        "items": [
          "GLM-5.3-Flash (321B) y DeepSeek-V4.1-Flash (748B).",
          "Hy4.1-Flash y Hy4-Flash (220B), Mistral 5 Nano (95B).",
          "Qwen4-35B-A3B e Inkling 2 Mini (26B).",
          "Los pesos tienen sus propias licencias: léelas antes de usarlos."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "items": [
          "**Asistente de instalación.** Revisa el PC y no instala nada a nivel de sistema.",
          "**Peticiones en paralelo.** Hasta ocho a la vez en configuraciones compatibles.",
          "**Varias GPU.** Varias tarjetas comparten un modelo.",
          "**Archivos de modelo.** Los pesos locales se pueden enlazar sin descargarlos de nuevo.",
          "**Vuelta atrás.** Se puede restaurar una versión v2 anterior desde la consola."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "items": [
          "**Backend para agentes de código:** apunta una herramienta con API de OpenAI o Anthropic al servidor local.",
          "**Varias sesiones:** según el proyecto, las configuraciones compatibles atienden hasta ocho peticiones a la vez.",
          "**Compartir en casa:** abre el servidor a la red con una clave de API."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Poca RAM libre:** según el proyecto, todo va lento con el SSD ocupado; cierra programas o añade RAM.",
          "**Windows de pronto más lento:** la tarjeta está demasiado llena y Windows pasa memoria de GPU a la RAM; deja más VRAM libre en los ajustes de modelos.",
          "**Puerto 8080 ocupado:** quizá Maya ya está en marcha; si no, usa --port 8081.",
          "**Abrir el servidor sin clave:** define --api-key antes de usar --host 0.0.0.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según las notas de seguridad, Maya no envía datos de uso y las consultas y respuestas quedan en el PC.** Contacta con Hugging Face para los modelos, con PyPI al instalar, con GitHub para buscar versiones y con las direcciones que tú o tus clientes indiquen.",
          "La comprobación de versiones se desactiva con MAYA_UPDATE_CHECK=0. Clientes remotos y herramientas externas opcionales pueden sacar datos del equipo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son las declaraciones del autor sobre las conexiones de red de Maya."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[KoboldCpp](/es/power-local-llm/koboldcpp-review)",
            "Plataformas": "Windows, Linux, macOS",
            "Licencia": "AGPL-3.0",
            "Diferencia principal": "Un solo archivo para modelos GGUF habituales"
          },
          {
            "App": "[exo](/es/power-local-llm/exo-review)",
            "Plataformas": "macOS, Linux",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Une varios dispositivos en un clúster"
          },
          {
            "App": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia principal": "Entorno sencillo con gran catálogo"
          }
        ],
        "note": "Revisa la página de cada proyecto antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona Project Maya en Mac?",
            "a": "No en la versión 2.0.1: no incluye macOS Metal. La compilación experimental antigua para Apple Silicon está en la v1.2.48."
          },
          {
            "q": "¿Puede funcionar solo con CPU?",
            "a": "El README indica soporte de CPU para Qwen4-35B-A3B."
          },
          {
            "q": "¿Cómo se actualiza?",
            "a": "La 2.0.1 se actualiza por consola con ./maya.sh update --index URL, o desde un paquete sin conexión con ./setup.sh --from bundle.zip."
          },
          {
            "q": "¿Cómo informo de una respuesta lenta o errónea?",
            "a": "Ejecuta ./maya.sh --bench-export maya-report.json para capturar hardware y ajustes, revisa el archivo y adjúntalo a un issue de GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Project Maya es una opción fuerte si quieres ejecutar en casa modelos abiertos muy grandes y tienes memoria y espacio NVMe: un solo motor, instaladores para Linux y Windows y APIs compatibles con OpenAI y Anthropic. Revisa antes la tabla de memoria y define una clave de API antes de abrir el servidor."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de MayaEngine](https://mayaengine.dev/)",
          "[Repositorio y README de Project Maya](https://github.com/mw00/MayaEngine)",
          "[Notas de seguridad y conexiones de red](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)",
          "[Licencias](https://github.com/mw00/MayaEngine/blob/main/LICENSES.md)",
          "[Versiones publicadas](https://github.com/mw00/MayaEngine/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de KoboldCpp](/es/power-local-llm/koboldcpp-review) — un entorno en un solo archivo para modelos GGUF.",
          "[Análisis de exo](/es/power-local-llm/exo-review) — unir varios dispositivos para un modelo.",
          "[Análisis de Ollama](/es/power-local-llm/ollama-review) — el punto de partida habitual en local.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Project Maya: reseña, modelos de hasta 748B en tu GPU",
      "description": "Reseña de Project Maya: MayaEngine 2.0 ejecuta modelos abiertos de hasta 748B en GPU, RAM y SSD, con instaladores para Linux y Windows. Memoria y ajustes.",
      "url": "https://www.promptquorum.com/es/power-local-llm/project-maya-review",
      "inLanguage": "es",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Project Maya"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/es/power-local-llm/project-maya-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Inicio",
          "item": "https://www.promptquorum.com/es"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/es/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Project Maya",
          "item": "https://www.promptquorum.com/es/power-local-llm/project-maya-review"
        }
      ]
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya: análise, modelos de até 748B na sua GPU",
    "seoTitle": "Project Maya: análise, MayaEngine e modelos 748B",
    "intro": "O Project Maya, agora publicado como MayaEngine, é um motor gratuito e de código aberto que roda grandes modelos mixture-of-experts na sua GPU, RAM e SSD. Esta análise cobre instalação, memória, modelos e alternativas.",
    "metaDescription": "Análise do Project Maya: o MayaEngine 2.0 roda modelos abertos de até 748B na GPU, RAM e SSD, com instaladores para Linux e Windows. Memória e ajustes.",
    "twitterDescription": "Análise do Project Maya: o MayaEngine 2.0 roda modelos abertos muito grandes na sua GPU, RAM e SSD. Instalação, memória e alternativas.",
    "audience": "Quem tem um PC gamer ou estação de trabalho, quer rodar modelos abertos muito grandes e precisa saber o custo real de memória e instalação.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Project Maya análise",
    "targetKeywords": [
      "Project Maya análise",
      "MayaEngine",
      "rodar modelos MoE grandes localmente",
      "Project Maya requisitos de RAM",
      "motor de inferência IA local"
    ],
    "current_models_mentioned": [
      "GLM",
      "DeepSeek",
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel Arc",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O Project Maya roda na sua própria GPU modelos abertos de até 748 bilhões de parâmetros: segundo o projeto, as partes mais usadas ficam na placa de vídeo, as seguintes na RAM e o restante num SSD NVMe.** A versão 2.0.1 (1 de janeiro de 2027), publicada como MayaEngine, é gratuita e traz instaladores para Linux e Windows.",
    "quickAnswerTop": {
      "pt": {
        "question": "Uma placa de 8 GB é suficiente para o Project Maya?",
        "answer": "Para alguns modelos, sim: o projeto cita o Mistral 5 Nano Maya-XS para uma GPU de 8 GB com 24 a 32 GB de RAM e o Hy4.1-Flash a partir de placas de 8 GB com cerca de 56 a 64 GB de RAM mais VRAM.",
        "bullets": [
          "Instaladores próprios para Linux e Windows desde a versão 2.0.0.",
          "Chat no navegador ou ferramentas por APIs compatíveis com OpenAI e Anthropic.",
          "Seis famílias de modelos de 26B a 748B parâmetros.",
          "O servidor só atende o seu PC enquanto você não mudar o host."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Project Maya?",
        "anchor": "what-is-project-maya"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Configurar o MayaEngine",
        "anchor": "setup"
      },
      {
        "label": "Modelos locais compatíveis",
        "anchor": "local-models"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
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
        "label": "Leia também",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Project Maya (MayaEngine) é um servidor local com interface web para rodar modelos abertos muito grandes em GPUs de consumo e de estação de trabalho."
          },
          {
            "type": "plain-terms",
            "text": "As partes mais usadas de um modelo grande ficam na placa de vídeo e o resto na memória ou num SSD rápido, então um modelo que não cabe na placa ainda pode rodar."
          }
        ],
        "items": [
          "Manutenção: a versão 2.0.1 saiu em 1 de janeiro de 2027.",
          "Hardware: NVIDIA e AMD são os alvos principais; Intel Arc está em prévia.",
          "Licença: motor e módulos de modelo Apache-2.0, aplicativo MIT; os pesos mantêm seus próprios termos.",
          "Preço: gratuito; o autor pede patrocínio e oferece serviços pagos opcionais."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Project Maya na prática. As informações vêm do repositório e do site do projeto, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Project Maya",
        "content": "**Procure seu modelo na tabela de memória antes de baixar, pois os arquivos são muito grandes.**",
        "items": [
          "Memória: segundo o [README](https://github.com/mw00/MayaEngine), o GLM-5.3-Flash Maya-XS tem 73,4 GB e mira PCs com 64 GB de RAM e uma placa de 24 GB; o DeepSeek V4.1 1214 Maya-XS tem 283 GB com cerca de 121 GB de memória.",
          "Rede: segundo as [notas de segurança](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md), o servidor escuta apenas neste PC e não define chave de API por padrão. Defina uma antes de abri-lo à rede.",
          "Atualização: a 2.0.0 remove alguns modelos antigos e o macOS Metal. Fique na v1.2.48 se precisar deles."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "O que é o Project Maya?",
        "content": [
          "**O Project Maya é um motor de inferência com painel web para seis famílias de modelos mixture-of-experts de 26B a 748B parâmetros.** Chat, monitor, ajustes e página de modelos rodam localmente na porta 8080.",
          "Agentes de código e outros clientes se conectam por APIs compatíveis com OpenAI e Anthropic com chamadas de ferramentas. Modelos compatíveis leem imagens."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Baixe o instalador do seu sistema no GitHub Releases ou rode o script de instalação a partir do código.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Download",
            "Como obter": "[Releases](https://github.com/mw00/MayaEngine/releases): maya-engine-2.0.1-linux-x86_64.sh ou MayaEngine-Setup-2.0.1-win-x64.exe"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito"
          },
          {
            "Opção": "Site",
            "Como obter": "[mayaengine.dev](https://mayaengine.dev)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "As [notas de segurança](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md) listam as conexões de rede"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/mw00/MayaEngine](https://github.com/mw00/MayaEngine)"
          }
        ],
        "note": "Segundo o projeto, os instaladores verificam o índice assinado e os hashes. Os arquivos de modelo são baixados à parte e são grandes."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O projeto pede uma GPU compatível, um SSD NVMe rápido e RAM mais VRAM suficientes para o seu modelo.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "NVIDIA",
            "O que dizem as fontes": "V100 ou RTX 20 ou mais novas, até 16 GPUs"
          },
          {
            "Item": "AMD",
            "O que dizem as fontes": "RX 7900 XT/XTX, RX 9070, Strix Halo e outras; Linux (no Windows, compilação experimental a partir do código-fonte)"
          },
          {
            "Item": "Intel Arc",
            "O que dizem as fontes": "Séries A/B dedicadas, 8 GB+, prévia"
          },
          {
            "Item": "RAM do sistema",
            "O que dizem as fontes": "32 GB funcionam; mais é mais rápido"
          },
          {
            "Item": "Software",
            "O que dizem as fontes": "Linux x86-64 ou Windows 10/11, Python 3.10+"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Configurar o MayaEngine",
        "content": [
          "**Instale, escolha um modelo que caiba e inicie o servidor local.**",
          "Windows: segundo as [notas da versão v2.0.1](https://github.com/mw00/MayaEngine/releases/tag/v2.0.1), o invólucro .exe externo do instalador não é assinado; o pacote da versão dentro dele é assinado com Ed25519 e verificado durante a instalação."
        ],
        "numberedItems": [
          "Baixe o instalador para Linux ou Windows no [GitHub Releases](https://github.com/mw00/MayaEngine/releases) e execute; o assistente abre.",
          "Escolha um modelo e um quant Maya compatíveis com sua RAM e VRAM; a instalação baixa após confirmar.",
          "Inicie o servidor com ./maya.sh launch (Windows: START-MAYA.bat launch).",
          "Abra http://127.0.0.1:8080 ou conecte um cliente à API."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais compatíveis",
        "content": [
          "**A versão 2.0.1 roda seis famílias de modelos no seu hardware.**"
        ],
        "items": [
          "GLM-5.3-Flash (321B) e DeepSeek-V4.1-Flash (748B).",
          "Hy4.1-Flash e Hy4-Flash (220B), Mistral 5 Nano (95B).",
          "Qwen4-35B-A3B e Inkling 2 Mini (26B).",
          "Os pesos têm licenças próprias: leia antes de usar."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "items": [
          "**Assistente de instalação.** Verifica o PC e não instala nada no sistema.",
          "**Pedidos em paralelo.** Até oito ao mesmo tempo em configurações compatíveis.",
          "**Várias GPUs.** Várias placas dividem um modelo.",
          "**Arquivos de modelo.** Pesos já existentes podem ser vinculados sem baixar de novo.",
          "**Reverter.** Uma versão v2 anterior pode ser restaurada pela linha de comando."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "items": [
          "**Backend para agentes de código:** aponte uma ferramenta com API da OpenAI ou Anthropic para o servidor local.",
          "**Várias sessões:** segundo o projeto, configurações compatíveis atendem até oito pedidos ao mesmo tempo.",
          "**Compartilhar em casa:** abra o servidor à rede com uma chave de API."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Pouca RAM livre:** segundo o projeto, tudo fica lento com o SSD ocupado; feche programas ou adicione RAM.",
          "**Windows de repente mais lento:** a placa está cheia demais e o Windows move memória da GPU para a RAM; deixe mais VRAM livre nos ajustes de modelos.",
          "**Porta 8080 em uso:** talvez o Maya já esteja rodando; senão, use --port 8081.",
          "**Abrir o servidor sem chave:** defina --api-key antes de usar --host 0.0.0.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo as notas de segurança, o Maya não envia dados de uso e perguntas e respostas ficam no PC.** Ele contata o Hugging Face para os modelos, o PyPI na instalação, o GitHub para ver novas versões e endereços que você ou seus clientes indicarem.",
          "A verificação de versão é desligada com MAYA_UPDATE_CHECK=0. Clientes remotos e ferramentas externas opcionais podem enviar dados para fora."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São as declarações do autor sobre as conexões de rede do Maya."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[KoboldCpp](/pt/power-local-llm/koboldcpp-review)",
            "Plataformas": "Windows, Linux, macOS",
            "Licença": "AGPL-3.0",
            "Principal diferença": "Um só arquivo para modelos GGUF comuns"
          },
          {
            "App": "[exo](/pt/power-local-llm/exo-review)",
            "Plataformas": "macOS, Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Une vários aparelhos em um cluster"
          },
          {
            "App": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Ambiente simples com grande catálogo"
          }
        ],
        "note": "Confira a página de cada projeto antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Project Maya roda no Mac?",
            "a": "Não na versão 2.0.1: o macOS Metal não está incluído. A antiga versão experimental para Apple Silicon está na v1.2.48."
          },
          {
            "q": "Roda só com CPU?",
            "a": "O README indica suporte de CPU para o Qwen4-35B-A3B."
          },
          {
            "q": "Como atualizar?",
            "a": "A 2.0.1 é atualizada pela linha de comando com ./maya.sh update --index URL, ou por um pacote offline com ./setup.sh --from bundle.zip."
          },
          {
            "q": "Como relatar uma resposta lenta ou errada?",
            "a": "Rode ./maya.sh --bench-export maya-report.json para capturar hardware e ajustes, revise o arquivo e anexe a uma issue no GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Project Maya é uma ótima escolha para rodar em casa modelos abertos muito grandes, se você tiver memória e espaço NVMe: um único motor, instaladores para Linux e Windows e APIs compatíveis com OpenAI e Anthropic. Consulte antes a tabela de memória e defina uma chave de API antes de abrir o servidor."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site da MayaEngine](https://mayaengine.dev/)",
          "[Repositório e README do Project Maya](https://github.com/mw00/MayaEngine)",
          "[Notas de segurança e conexões de rede](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)",
          "[Licenças](https://github.com/mw00/MayaEngine/blob/main/LICENSES.md)",
          "[Versões publicadas](https://github.com/mw00/MayaEngine/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do KoboldCpp](/pt/power-local-llm/koboldcpp-review) — um ambiente em um único arquivo para modelos GGUF.",
          "[Análise do exo](/pt/power-local-llm/exo-review) — unir vários aparelhos para um modelo.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o ponto de partida comum em local.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Project Maya: análise, modelos de até 748B na sua GPU",
      "description": "Análise do Project Maya: o MayaEngine 2.0 roda modelos abertos de até 748B na GPU, RAM e SSD, com instaladores para Linux e Windows. Memória e ajustes.",
      "url": "https://www.promptquorum.com/pt/power-local-llm/project-maya-review",
      "inLanguage": "pt-BR",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Project Maya"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/pt/power-local-llm/project-maya-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Início",
          "item": "https://www.promptquorum.com/pt"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/pt/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Project Maya",
          "item": "https://www.promptquorum.com/pt/power-local-llm/project-maya-review"
        }
      ]
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Mayaレビュー：748Bまでのモデルを手元のGPUで",
    "seoTitle": "Project Mayaレビュー：748Bを自宅で実行",
    "intro": "Project Mayaは現在MayaEngineとして公開されている無料のオープンソースエンジンで、大規模なMixture-of-Expertsモデルを手元のGPU、RAM、SSDで動かします。このレビューは導入、必要メモリ、対応モデル、代替を扱います。",
    "metaDescription": "Project Mayaレビュー：MayaEngine 2.0はGPU、RAM、SSDを使い最大748Bのオープンモデルを実行。LinuxとWindows用インストーラー、導入手順と必要メモリ。",
    "twitterDescription": "Project Mayaレビュー：MayaEngine 2.0は巨大なオープンモデルを自分のGPU、RAM、SSDで実行。導入手順と代替ツール。",
    "audience": "ゲーミングPCやワークステーションで超大型のオープンモデルを動かしたく、実際の必要メモリと導入の手間を知りたい人。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Project Maya レビュー",
    "targetKeywords": [
      "Project Maya レビュー",
      "MayaEngine",
      "大型MoEモデル ローカル実行",
      "Project Maya RAM 要件",
      "ローカルAI 推論エンジン"
    ],
    "current_models_mentioned": [
      "GLM",
      "DeepSeek",
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel Arc",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Project Mayaは、最大7480億パラメータのオープンモデルを自分のGPUで動かします。プロジェクトによると、よく使う部分をグラフィックカードに、次をRAMに、残りをNVMe SSDに置きます。** MayaEngineとして公開されたバージョン2.0.1（2027年1月1日）は無料で、LinuxとWindows用のインストーラーがあります。",
    "quickAnswerTop": {
      "ja": {
        "question": "8GBのグラフィックカードでProject Mayaは動きますか？",
        "answer": "一部のモデルなら動きます。プロジェクトはMistral 5 Nano Maya-XSを8GBのGPUとRAM 24～32GB向け、Hy4.1-FlashをVRAM 8GB以上でRAMとVRAM合計約56～64GB向けとしています。",
        "bullets": [
          "バージョン2.0.0からLinuxとWindows用の単体インストーラーがあります。",
          "ブラウザーでチャットするか、OpenAI・Anthropic互換APIで接続します。",
          "26Bから748Bまでの6つのモデルファミリー。",
          "ホストを変更しない限り、サーバーは自分のPCでのみ待ち受けます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Project Mayaとは",
        "anchor": "what-is-project-maya"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "MayaEngineの導入手順",
        "anchor": "setup"
      },
      {
        "label": "対応ローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合ツールとの比較",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Project Maya（MayaEngine）は、民生・ワークステーション向けGPUで巨大なオープンモデルを動かすローカルサーバーとブラウザー画面です。"
          },
          {
            "type": "plain-terms",
            "text": "大きなモデルのよく使う部分をグラフィックカードに、残りをメモリや高速SSDに置くため、カードに収まらないモデルも動かせます。"
          }
        ],
        "items": [
          "メンテナンス：バージョン2.0.1は2027年1月1日に公開されました。",
          "ハードウェア：NVIDIAとAMDが主な対象で、Intel Arcはプレビューです。",
          "ライセンス：エンジンとモデルモジュールはApache-2.0、アプリはMIT。モデルの重みは各自の条件に従います。",
          "価格：無料。作者はスポンサーを募り、任意の有料サービスもあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはProject Mayaを実機で検証していません。情報はプロジェクトのリポジトリとサイトによるもので、2027年1月1日に確認しました。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Project Mayaをインストールする前に",
        "content": "**ファイルが非常に大きいため、ダウンロード前にメモリ表で使うモデルを確認してください。**",
        "items": [
          "メモリ：[README](https://github.com/mw00/MayaEngine)によると、GLM-5.3-Flash Maya-XSは73.4GBでRAM 64GBと24GBカードのPC向け、DeepSeek V4.1 1214 Maya-XSは283GBでメモリ約121GBです。",
          "ネットワーク：[セキュリティ資料](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)によると、サーバーはこのPCだけで待ち受け、既定でAPIキーはありません。ネットワークに公開する前にキーを設定してください。",
          "アップグレード：2.0.0では一部の旧モデルとmacOS Metalがなくなります。必要ならv1.2.48を使い続けてください。"
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "Project Mayaとは",
        "content": [
          "**Project Mayaは、26Bから748Bまでの6つのMixture-of-Expertsモデルファミリーに対応する、ブラウザー画面付きの推論エンジンです。** チャット、ライブモニター、設定、モデル画面はローカルの8080番で提供されます。",
          "コーディングエージェントなどはツール呼び出し対応のOpenAI・Anthropic互換APIで接続します。対応モデルは画像も読めます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**GitHubのリリースから使用環境のインストーラーを入手するか、ソースからセットアップスクリプトを実行します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "ダウンロード",
            "入手方法": "[Releases](https://github.com/mw00/MayaEngine/releases)：maya-engine-2.0.1-linux-x86_64.sh または MayaEngine-Setup-2.0.1-win-x64.exe"
          },
          {
            "項目": "料金",
            "入手方法": "無料"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[mayaengine.dev](https://mayaengine.dev)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[セキュリティ資料](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)に通信先の一覧があります"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/mw00/MayaEngine](https://github.com/mw00/MayaEngine)"
          }
        ],
        "note": "プロジェクトによると、インストーラーは署名付きインデックスとハッシュを検証します。モデルファイルは別途ダウンロードし、サイズは大きめです。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**対応GPU、高速なNVMe SSD、そしてモデルに足りるRAMとVRAMが必要です。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "NVIDIA",
            "出典の記載": "V100またはRTX 20以降、最大16枚"
          },
          {
            "項目": "AMD",
            "出典の記載": "RX 7900 XT/XTX、RX 9070、Strix Haloなど。対応はLinux（Windowsは実験的なソースビルドが必要）"
          },
          {
            "項目": "Intel Arc",
            "出典の記載": "単体のA/Bシリーズ、8GB以上、プレビュー"
          },
          {
            "項目": "システムRAM",
            "出典の記載": "32GBで動作、多いほど高速"
          },
          {
            "項目": "ソフトウェア",
            "出典の記載": "Linux x86-64またはWindows 10/11、Python 3.10以上"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "MayaEngineの導入手順",
        "content": [
          "**インストールし、収まるモデルを選んでローカルサーバーを起動します。**",
          "Windows：[v2.0.1のリリースノート](https://github.com/mw00/MayaEngine/releases/tag/v2.0.1)によると、インストーラー外側の.exeラッパーは署名されていません。内部のリリースバンドルはEd25519で署名され、インストール時に検証されます。"
        ],
        "numberedItems": [
          "[GitHubのリリース](https://github.com/mw00/MayaEngine/releases)からLinuxかWindowsのインストーラーを入手して実行すると、ウィザードが始まります。",
          "RAMとVRAMに合うモデルとMaya量子化を選びます。確認後にダウンロードされます。",
          "./maya.sh launch（Windowsは START-MAYA.bat launch）でサーバーを起動します。",
          "ブラウザーで http://127.0.0.1:8080 を開くか、クライアントをAPIに接続します。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "対応ローカルモデル",
        "content": [
          "**バージョン2.0.1は6つのモデルファミリーを手元のハードウェアで動かします。**"
        ],
        "items": [
          "GLM-5.3-Flash（321B）とDeepSeek-V4.1-Flash（748B）。",
          "Hy4.1-Flash・Hy4-Flash（220B）、Mistral 5 Nano（95B）。",
          "Qwen4-35B-A3BとInkling 2 Mini（26B）。",
          "重みには個別のライセンスがあります。使う前に確認してください。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "items": [
          "**セットアップウィザード。** PCを確認し、システム全体には何も入れません。",
          "**並列リクエスト。** 対応構成で最大8件を同時処理します。",
          "**複数GPU。** 複数枚で1つのモデルを分担します。",
          "**モデルファイル。** 手元の重みをリンクして再ダウンロードを避けられます。",
          "**ロールバック。** 以前のv2リリースをコマンドで復元できます。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "items": [
          "**コーディングエージェントの接続先：** OpenAIかAnthropicのAPIに対応するツールをローカルサーバーに向けます。",
          "**複数セッション：** プロジェクトによると、対応構成は同時に最大8件に応答します。",
          "**家庭内で共有：** APIキーを設定してネットワークに公開します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**空きRAM不足：** プロジェクトによると、SSDが常に動いて遅くなります。他のアプリを閉じるかRAMを増やします。",
          "**Windowsで急に遅くなる：** カードがいっぱいでGPUメモリがRAMに移っています。モデル設定でVRAMの空きを増やします。",
          "**8080番が使用中：** すでに起動している可能性があります。--port 8081で起動できます。",
          "**キーなしで公開：** --host 0.0.0.0の前に--api-keyを設定します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**セキュリティ説明によると利用データは送らず、入力と回答はPC内にとどまります。** 通信先はモデル取得のHugging Face、セットアップ時のPyPI、更新確認のGitHub、利用者や接続ツールが指定する先です。",
          "更新確認はMAYA_UPDATE_CHECK=0で止められます。遠隔の接続元や任意の外部ツールはデータをPC外へ送ることがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Mayaの通信先についての作者による説明です。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合ツールとの比較",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[KoboldCpp](/ja/power-local-llm/koboldcpp-review)",
            "対応環境": "Windows, Linux, macOS",
            "ライセンス": "AGPL-3.0",
            "主な違い": "通常のGGUFモデル向けの単一ファイル"
          },
          {
            "アプリ": "[exo](/ja/power-local-llm/exo-review)",
            "対応環境": "macOS, Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "複数の機器を一つのクラスターに"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "豊富なモデル一覧を持つ手軽な実行環境"
          }
        ],
        "note": "選ぶ前に各プロジェクトのページを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "MacでProject Mayaは動きますか？",
            "a": "バージョン2.0.1ではmacOS Metalは含まれません。Apple Silicon向けの旧実験版はv1.2.48にあります。"
          },
          {
            "q": "CPUだけで動きますか？",
            "a": "READMEはQwen4-35B-A3BのCPU対応を記載しています。"
          },
          {
            "q": "更新方法は？",
            "a": "2.0.1はコマンドの./maya.sh update --index URL、またはオフラインパッケージと./setup.sh --from bundle.zipで更新します。"
          },
          {
            "q": "遅い・誤った回答はどう報告しますか？",
            "a": "./maya.sh --bench-export maya-report.jsonでハードウェアと設定を出力し、確認してGitHubのIssueに添付します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "巨大なオープンモデルを自宅で動かしたく、メモリとNVMeの空きがあるなら、Project Mayaは有力な選択肢です。1つのエンジン、LinuxとWindowsのインストーラー、OpenAI・Anthropic互換APIがそろいます。まずメモリ表を確認し、公開前にAPIキーを設定してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[MayaEngine公式サイト](https://mayaengine.dev/)",
          "[Project MayaのリポジトリとREADME](https://github.com/mw00/MayaEngine)",
          "[セキュリティと通信先](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)",
          "[ライセンス](https://github.com/mw00/MayaEngine/blob/main/LICENSES.md)",
          "[リリース一覧](https://github.com/mw00/MayaEngine/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[KoboldCppレビュー](/ja/power-local-llm/koboldcpp-review) — GGUF向けの単一ファイル実行環境。",
          "[exoレビュー](/ja/power-local-llm/exo-review) — 複数の機器で一つのモデルを動かす。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — ローカルモデルの定番の入り口。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Project Mayaレビュー：748Bまでのモデルを手元のGPUで",
      "description": "Project Mayaレビュー：MayaEngine 2.0はGPU、RAM、SSDを使い最大748Bのオープンモデルを実行。LinuxとWindows用インストーラー、導入手順と必要メモリ。",
      "url": "https://www.promptquorum.com/ja/power-local-llm/project-maya-review",
      "inLanguage": "ja",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Project Maya"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ja/power-local-llm/project-maya-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "ホーム",
          "item": "https://www.promptquorum.com/ja"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ja/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Project Maya",
          "item": "https://www.promptquorum.com/ja/power-local-llm/project-maya-review"
        }
      ]
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya评测：在自己的GPU上运行748B大模型",
    "seoTitle": "Project Maya评测：在家运行748B大模型",
    "intro": "Project Maya现以MayaEngine名义发布，是一款免费开源引擎，用你自己的GPU、内存和SSD运行大型MoE模型。本评测介绍安装、内存需求、支持的模型和替代方案。",
    "metaDescription": "Project Maya评测：MayaEngine 2.0利用GPU、内存和SSD运行最大748B的开源模型，提供Linux与Windows安装包。含安装步骤、内存需求与替代方案。",
    "twitterDescription": "Project Maya评测：MayaEngine 2.0用自己的GPU、内存和SSD运行超大开源模型。安装、内存需求与替代方案。",
    "audience": "想用游戏电脑或工作站运行超大开放模型、需要了解真实内存与安装成本的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Project Maya 评测",
    "targetKeywords": [
      "Project Maya 评测",
      "MayaEngine",
      "本地运行大型 MoE 模型",
      "Project Maya 内存要求",
      "本地 AI 推理引擎"
    ],
    "current_models_mentioned": [
      "GLM",
      "DeepSeek",
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel Arc",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Project Maya可在你自己的GPU上运行最高7480亿参数的开源模型：据项目介绍，最常用的部分放在显卡，其次放在内存，其余放在NVMe固态硬盘。** 以MayaEngine发布的2.0.1版（2027年1月1日）免费，提供Linux和Windows安装包。",
    "quickAnswerTop": {
      "zh": {
        "question": "8GB显存的显卡够用Project Maya吗？",
        "answer": "部分模型可以：项目将Mistral 5 Nano Maya-XS列为适合8GB显卡加24至32GB内存，Hy4.1-Flash适合8GB起的显卡、内存与显存合计约56至64GB。",
        "bullets": [
          "自2.0.0版起提供Linux和Windows独立安装包。",
          "可在浏览器聊天，或通过兼容OpenAI和Anthropic的API接入工具。",
          "六个模型系列，参数规模26B到748B。",
          "除非修改主机地址，服务器只在本机监听。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "Project Maya 是什么",
        "anchor": "what-is-project-maya"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "安装MayaEngine",
        "anchor": "setup"
      },
      {
        "label": "支持的本地模型",
        "anchor": "local-models"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类工具对比",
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
        "label": "延伸阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Project Maya（MayaEngine）是一个本地服务器加浏览器界面，用于在消费级和工作站GPU上运行超大开源模型。"
          },
          {
            "type": "plain-terms",
            "text": "大模型中最常用的部分放在显卡上，其余放在内存或高速SSD，因此装不进显卡的模型也能运行。"
          }
        ],
        "items": [
          "维护：2.0.1版于2027年1月1日发布。",
          "硬件：以NVIDIA和AMD为主，Intel Arc为预览。",
          "许可证：引擎和模型模块为Apache-2.0，应用为MIT；模型权重保留各自条款。",
          "价格：免费；作者接受赞助，并提供可选的付费服务。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum未对Project Maya做实机测试。信息来自项目仓库和官网，读取于2027年1月1日。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Project Maya 之前",
        "content": "**文件很大，下载前请先在内存表中查看你要用的模型。**",
        "items": [
          "内存：据[README](https://github.com/mw00/MayaEngine)，GLM-5.3-Flash Maya-XS为73.4GB，适合64GB内存加24GB显卡；DeepSeek V4.1 1214 Maya-XS为283GB，需约121GB内存。",
          "网络：[安全说明](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)称服务器只在本机监听，默认没有API密钥。向网络开放前请先设置密钥。",
          "升级：2.0.0移除了部分旧模型和macOS Metal。如需使用，请停留在v1.2.48。"
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "Project Maya 是什么",
        "content": [
          "**Project Maya是带浏览器仪表盘的推理引擎，支持26B到748B的六个MoE模型系列。** 聊天、实时监控、设置和模型页面在本机8080端口提供。",
          "编程代理等客户端可通过支持工具调用的OpenAI和Anthropic兼容API连接。支持的模型可读取图片。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从GitHub Releases下载对应系统的安装包，或从源码运行安装脚本。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "下载",
            "获取方式": "[Releases](https://github.com/mw00/MayaEngine/releases)：maya-engine-2.0.1-linux-x86_64.sh或MayaEngine-Setup-2.0.1-win-x64.exe"
          },
          {
            "项目": "价格",
            "获取方式": "免费"
          },
          {
            "项目": "官方网站",
            "获取方式": "[mayaengine.dev](https://mayaengine.dev)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[安全说明](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)列出了网络连接"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/mw00/MayaEngine](https://github.com/mw00/MayaEngine)"
          }
        ],
        "note": "项目称安装包会校验签名索引和文件哈希。模型文件需另行下载，体积很大。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**需要受支持的GPU、高速NVMe固态硬盘，以及足够容纳模型的内存与显存。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "NVIDIA",
            "来源说明": "V100或RTX 20及更新，最多16卡"
          },
          {
            "项目": "AMD",
            "来源说明": "RX 7900 XT/XTX、RX 9070、Strix Halo等；支持Linux（Windows需实验性源码编译）"
          },
          {
            "项目": "Intel Arc",
            "来源说明": "独立A/B系列，8GB以上，预览"
          },
          {
            "项目": "系统内存",
            "来源说明": "32GB可运行，越大越快"
          },
          {
            "项目": "软件",
            "来源说明": "Linux x86-64或Windows 10/11，Python 3.10+"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "安装MayaEngine",
        "content": [
          "**安装、选择装得下的模型，然后启动本地服务器。**",
          "Windows：[v2.0.1 发布说明](https://github.com/mw00/MayaEngine/releases/tag/v2.0.1)指出，安装程序外层的 .exe 封装未签名；其内部的发布包使用 Ed25519 签名，并在安装时校验。"
        ],
        "numberedItems": [
          "从[GitHub Releases](https://github.com/mw00/MayaEngine/releases)下载Linux或Windows安装包并运行，随即进入安装向导。",
          "按内存和显存选择模型与Maya量化版本，确认后下载。",
          "用./maya.sh launch启动服务器（Windows：START-MAYA.bat launch）。",
          "在浏览器打开http://127.0.0.1:8080，或让客户端连接API。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "支持的本地模型",
        "content": [
          "**2.0.1版可在自己的硬件上运行六个模型系列。**"
        ],
        "items": [
          "GLM-5.3-Flash（321B）与DeepSeek-V4.1-Flash（748B）。",
          "Hy4.1-Flash和Hy4-Flash（220B）、Mistral 5 Nano（95B）。",
          "Qwen4-35B-A3B与Inkling 2 Mini（26B）。",
          "权重各有许可条款，使用前请阅读。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "items": [
          "**安装向导。** 检查电脑，不做系统级安装。",
          "**并行请求。** 支持的配置最多同时处理八个。",
          "**多GPU。** 多张显卡共同承载一个模型。",
          "**模型文件。** 可链接现有权重，避免重复下载。",
          "**回滚。** 可通过命令行恢复之前的v2版本。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "items": [
          "**编程代理后端：** 让支持OpenAI或Anthropic API的工具指向本地服务器。",
          "**多个会话：** 项目称支持的配置可同时应答最多八个请求。",
          "**家中共享：** 设置API密钥后向局域网开放。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**空闲内存不足：** 项目称此时SSD持续忙碌、速度变慢；请关闭程序或加内存。",
          "**Windows突然变慢：** 显卡过满，Windows把显存挪到内存；在模型设置中多留显存。",
          "**8080端口被占用：** 可能Maya已在运行，否则用--port 8081。",
          "**无密钥开放服务器：** 使用--host 0.0.0.0前先设置--api-key。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**安全说明称 Maya 不发送使用数据，提示词和回答留在本机。** 它会连接 Hugging Face 下载模型、安装时连接 PyPI、连接 GitHub 检查新版本，以及你或客户端指定的地址。",
          "版本检查可用 MAYA_UPDATE_CHECK=0 关闭。远程客户端和可选的外部工具可能把数据发出本机。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是作者对Maya网络连接的说明。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具对比",
        "columns": [
          "应用",
          "支持平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[KoboldCpp](/zh/power-local-llm/koboldcpp-review)",
            "支持平台": "Windows, Linux, macOS",
            "许可证": "AGPL-3.0",
            "主要区别": "运行常规 GGUF 模型的单文件程序"
          },
          {
            "应用": "[exo](/zh/power-local-llm/exo-review)",
            "支持平台": "macOS, Linux",
            "许可证": "Apache-2.0",
            "主要区别": "把多台设备组成集群"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "支持平台": "macOS, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "上手简单、模型库丰富的运行环境"
          }
        ],
        "note": "选择前请查看各项目页面。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Project Maya能在Mac上运行吗？",
            "a": "2.0.1版不含macOS Metal。旧版Apple芯片实验构建在v1.2.48中。"
          },
          {
            "q": "只用CPU能运行吗？",
            "a": "README列出Qwen4-35B-A3B支持CPU。"
          },
          {
            "q": "如何更新？",
            "a": "2.0.1用命令./maya.sh update --index URL更新，或用离线包配合./setup.sh --from bundle.zip。"
          },
          {
            "q": "回答慢或错误如何反馈？",
            "a": "运行./maya.sh --bench-export maya-report.json导出硬件与设置信息，检查后附到GitHub Issue。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想在家运行超大开源模型，并有足够内存和NVMe空间，Project Maya值得选择：一个引擎、Linux和Windows安装包，以及兼容OpenAI和Anthropic的API。请先查看内存表，开放服务器前设置API密钥。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[MayaEngine 官网](https://mayaengine.dev/)",
          "[Project Maya 仓库与 README](https://github.com/mw00/MayaEngine)",
          "[安全说明与网络连接](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)",
          "[许可证](https://github.com/mw00/MayaEngine/blob/main/LICENSES.md)",
          "[版本发布](https://github.com/mw00/MayaEngine/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[KoboldCpp 评测](/zh/power-local-llm/koboldcpp-review) — 运行 GGUF 模型的单文件环境。",
          "[exo 评测](/zh/power-local-llm/exo-review) — 多台设备合力运行一个模型。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 本地模型的常见起点。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Project Maya评测：在自己的GPU上运行748B大模型",
      "description": "Project Maya评测：MayaEngine 2.0利用GPU、内存和SSD运行最大748B的开源模型，提供Linux与Windows安装包。含安装步骤、内存需求与替代方案。",
      "url": "https://www.promptquorum.com/zh/power-local-llm/project-maya-review",
      "inLanguage": "zh",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Project Maya"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/zh/power-local-llm/project-maya-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "首页",
          "item": "https://www.promptquorum.com/zh"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/zh/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Project Maya",
          "item": "https://www.promptquorum.com/zh/power-local-llm/project-maya-review"
        }
      ]
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "مراجعة Project Maya: نماذج حتى 748B على معالجك الرسومي",
    "seoTitle": "مراجعة Project Maya: نماذج 748B في المنزل",
    "intro": "يُنشر Project Maya الآن باسم MayaEngine، وهو محرك مجاني مفتوح المصدر يشغّل نماذج mixture-of-experts الكبيرة على GPU وRAM وSSD لديك. تغطي هذه المراجعة التثبيت والذاكرة والنماذج والبدائل.",
    "metaDescription": "مراجعة Project Maya: يشغّل MayaEngine 2.0 نماذج مفتوحة حتى 748B على GPU والذاكرة وSSD مع مثبتات لـ Linux وWindows. خطوات الإعداد ومتطلبات الذاكرة.",
    "twitterDescription": "مراجعة Project Maya: يشغّل MayaEngine 2.0 نماذج مفتوحة ضخمة على GPU والذاكرة وSSD. الإعداد والمتطلبات والبدائل.",
    "audience": "أصحاب حواسيب الألعاب أو محطات العمل الراغبون في تشغيل نماذج مفتوحة ضخمة ومعرفة الكلفة الفعلية للذاكرة والإعداد.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Project Maya",
    "targetKeywords": [
      "مراجعة Project Maya",
      "MayaEngine",
      "تشغيل نماذج MoE محلياً",
      "متطلبات RAM لـ Project Maya",
      "محرك استدلال ذكاء اصطناعي محلي"
    ],
    "current_models_mentioned": [
      "GLM",
      "DeepSeek",
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel Arc",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**يشغّل Project Maya نماذج مفتوحة تصل إلى 748 مليار معامل على معالجك الرسومي: وفق المشروع، تبقى الأجزاء الأكثر استخدامًا على بطاقة الرسوم، والتالية في RAM، والباقي على قرص NVMe SSD.** الإصدار 2.0.1 (1 يناير 2027) المنشور باسم MayaEngine مجاني ويأتي بمثبتات لـ Linux وWindows.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تكفي بطاقة رسوم بسعة 8 GB لتشغيل Project Maya؟",
        "answer": "نعم لبعض النماذج: يذكر المشروع Mistral 5 Nano Maya-XS لبطاقة 8 GB مع 24 إلى 32 GB من RAM، وHy4.1-Flash لبطاقات من 8 GB مع نحو 56 إلى 64 GB من RAM وVRAM معًا.",
        "bullets": [
          "مثبتات مستقلة لـ Linux وWindows منذ الإصدار 2.0.0.",
          "دردشة في المتصفح أو ربط الأدوات عبر واجهات متوافقة مع OpenAI وAnthropic.",
          "ست عائلات نماذج من 26B إلى 748B معامل.",
          "يستمع الخادم على حاسوبك فقط ما لم تغيّر المضيف."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Project Maya؟",
        "anchor": "what-is-project-maya"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "إعداد MayaEngine",
        "anchor": "setup"
      },
      {
        "label": "النماذج المحلية المدعومة",
        "anchor": "local-models"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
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
        "label": "مقالات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Project Maya ‏(MayaEngine) خادم محلي بواجهة متصفح لتشغيل نماذج مفتوحة ضخمة على معالجات رسومية للمستهلكين ومحطات العمل."
          },
          {
            "type": "plain-terms",
            "text": "تبقى الأجزاء الأكثر استخدامًا من النموذج الكبير على بطاقة الرسوم والباقي في الذاكرة أو على SSD سريع، فيمكن تشغيل نموذج لا تتسع له البطاقة."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 2.0.1 في 1 يناير 2027.",
          "العتاد: NVIDIA وAMD هما الهدف الرئيسي، وIntel Arc معاينة.",
          "الترخيص: المحرك ووحدات النماذج Apache-2.0 والتطبيق MIT، وأوزان النماذج لها شروطها.",
          "السعر: مجاني؛ يطلب المطور الرعاية ويقدم خدمات مدفوعة اختيارية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum أداة Project Maya عمليًا. المعلومات من مستودع المشروع وموقعه، وقُرئت في 1 يناير 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Project Maya",
        "content": "**ابحث عن نموذجك في جدول الذاكرة قبل تنزيل أي شيء، فالملفات ضخمة جدًا.**",
        "items": [
          "الذاكرة: وفق [README](https://github.com/mw00/MayaEngine) حجم GLM-5.3-Flash Maya-XS يبلغ 73.4 GB لأجهزة بـ 64 GB من RAM وبطاقة 24 GB؛ وDeepSeek V4.1 1214 Maya-XS يبلغ 283 GB مع نحو 121 GB من الذاكرة.",
          "الشبكة: وفق [ملاحظات الأمان](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md) يستمع الخادم على هذا الجهاز فقط ولا يضبط مفتاح API افتراضيًا. اضبط مفتاحًا قبل فتحه للشبكة.",
          "الترقية: يزيل 2.0.0 بعض النماذج القديمة وmacOS Metal. ابقَ على v1.2.48 إن احتجت إليها."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "ما هو Project Maya؟",
        "content": [
          "**Project Maya محرك استدلال بلوحة تحكم في المتصفح لست عائلات نماذج mixture-of-experts من 26B إلى 748B معامل.** تُقدَّم الدردشة والمراقبة والإعدادات وصفحة النماذج محليًا على المنفذ 8080.",
          "تتصل وكلاء البرمجة وغيرها عبر واجهات متوافقة مع OpenAI وAnthropic مع استدعاء الأدوات. وتقرأ النماذج المدعومة الصور."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**نزّل المثبت المناسب لنظامك من GitHub Releases، أو شغّل سكربت الإعداد من المصدر.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "التنزيل",
            "طريقة الحصول عليه": "[Releases](https://github.com/mw00/MayaEngine/releases): ‏maya-engine-2.0.1-linux-x86_64.sh أو MayaEngine-Setup-2.0.1-win-x64.exe"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول عليه": "مجاني"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[mayaengine.dev](https://mayaengine.dev)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "تسرد [ملاحظات الأمان](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md) اتصالات الشبكة"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/mw00/MayaEngine](https://github.com/mw00/MayaEngine)"
          }
        ],
        "note": "وفق المشروع تتحقق المثبتات من الفهرس الموقّع وبصمات الملفات. تُنزَّل ملفات النماذج منفصلة وهي كبيرة."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يلزم معالج رسومي مدعوم وقرص NVMe سريع وذاكرة RAM وVRAM كافية لنموذجك.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "NVIDIA",
            "ما تقوله المصادر": "V100 أو RTX 20 وأحدث، حتى 16 بطاقة"
          },
          {
            "البند": "AMD",
            "ما تقوله المصادر": "RX 7900 XT/XTX وRX 9070 وStrix Halo وغيرها؛ على Linux (على Windows يلزم بناء تجريبي من المصدر)"
          },
          {
            "البند": "Intel Arc",
            "ما تقوله المصادر": "سلسلة A/B المنفصلة، 8 GB فأكثر، معاينة"
          },
          {
            "البند": "ذاكرة النظام",
            "ما تقوله المصادر": "32 GB تكفي، والمزيد أسرع"
          },
          {
            "البند": "البرمجيات",
            "ما تقوله المصادر": "Linux x86-64 أو Windows 10/11، ‏Python 3.10+"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "إعداد MayaEngine",
        "content": [
          "**ثبّت، واختر نموذجًا يتسع له جهازك، ثم شغّل الخادم المحلي.**",
          "على Windows: تذكر [ملاحظات الإصدار v2.0.1](https://github.com/mw00/MayaEngine/releases/tag/v2.0.1) أن غلاف المثبّت الخارجي ‎.exe غير موقّع؛ أما حزمة الإصدار داخله فموقّعة بـ Ed25519 ويجري التحقق منها أثناء التثبيت."
        ],
        "numberedItems": [
          "نزّل مثبت Linux أو Windows من [GitHub Releases](https://github.com/mw00/MayaEngine/releases) وشغّله فيبدأ معالج الإعداد.",
          "اختر نموذجًا وتكميم Maya يناسبان RAM وVRAM؛ ينزّله الإعداد بعد سؤالك.",
          "شغّل الخادم بالأمر ./maya.sh launch ‏(Windows: ‏START-MAYA.bat launch).",
          "افتح http://127.0.0.1:8080 في المتصفح أو اربط عميلًا بالواجهة."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية المدعومة",
        "content": [
          "**يشغّل الإصدار 2.0.1 ست عائلات نماذج على عتادك.**"
        ],
        "items": [
          "GLM-5.3-Flash ‏(321B) وDeepSeek-V4.1-Flash ‏(748B).",
          "Hy4.1-Flash وHy4-Flash ‏(220B) وMistral 5 Nano ‏(95B).",
          "Qwen4-35B-A3B وInkling 2 Mini ‏(26B).",
          "للأوزان تراخيصها الخاصة، فاقرأها قبل الاستخدام."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "items": [
          "**معالج الإعداد.** يفحص الجهاز ولا يثبّت شيئًا على مستوى النظام.",
          "**طلبات متوازية.** حتى ثمانية معًا في الإعدادات المدعومة.",
          "**عدة معالجات رسومية.** تتقاسم البطاقات نموذجًا واحدًا.",
          "**ملفات النماذج.** يمكن ربط الأوزان المحلية دون إعادة تنزيلها.",
          "**الرجوع.** يمكن استعادة إصدار v2 سابق من سطر الأوامر."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**خلفية لوكيل برمجة:** وجّه أداة تدعم واجهة OpenAI أو Anthropic إلى الخادم المحلي.",
          "**عدة جلسات:** وفق المشروع تجيب الإعدادات المدعومة عن ثمانية طلبات في وقت واحد.",
          "**مشاركة منزلية:** افتح الخادم للشبكة مع مفتاح API."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**قلة الذاكرة الحرة:** وفق المشروع يصبح الأداء بطيئًا مع انشغال SSD؛ أغلق البرامج أو زد RAM.",
          "**بطء مفاجئ في Windows:** البطاقة ممتلئة فينقل Windows ذاكرة الرسوم إلى RAM؛ اترك VRAM أكثر في إعدادات النماذج.",
          "**المنفذ 8080 مستخدم:** ربما يعمل Maya بالفعل، وإلا فاستخدم ‎--port 8081.",
          "**فتح الخادم دون مفتاح:** اضبط ‎--api-key قبل استخدام ‎--host 0.0.0.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول ملاحظات الأمان إن Maya لا يرسل بيانات استخدام وإن الأسئلة والإجابات تبقى على الحاسوب.** يتصل بـ Hugging Face لملفات النماذج، وبـ PyPI أثناء الإعداد، وبـ GitHub لفحص الإصدارات، وبالعناوين التي تحددها أنت أو عملاؤك.",
          "يمكن إيقاف فحص الإصدار بـ MAYA_UPDATE_CHECK=0. وقد ترسل العملاء البعيدة والأدوات الخارجية الاختيارية بيانات خارج الحاسوب."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطور بشأن اتصالات Maya بالشبكة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[KoboldCpp](/ar/power-local-llm/koboldcpp-review)",
            "المنصات": "Windows, Linux, macOS",
            "الترخيص": "AGPL-3.0",
            "الفرق الرئيسي": "ملف واحد لنماذج GGUF المعتادة"
          },
          {
            "التطبيق": "[exo](/ar/power-local-llm/exo-review)",
            "المنصات": "macOS, Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "يجمع عدة أجهزة في عنقود"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "بيئة بسيطة بمكتبة نماذج كبيرة"
          }
        ],
        "note": "راجع صفحة كل مشروع قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Project Maya على Mac؟",
            "a": "ليس في الإصدار 2.0.1: لا يتضمن macOS Metal. البناء التجريبي القديم لـ Apple Silicon موجود في v1.2.48."
          },
          {
            "q": "هل يعمل على المعالج المركزي وحده؟",
            "a": "يذكر README دعم CPU لنموذج Qwen4-35B-A3B."
          },
          {
            "q": "كيف أحدّثه؟",
            "a": "يُحدَّث 2.0.1 من سطر الأوامر بـ ./maya.sh update --index URL أو من حزمة دون اتصال مع ./setup.sh --from bundle.zip."
          },
          {
            "q": "كيف أبلّغ عن إجابة بطيئة أو خاطئة؟",
            "a": "شغّل ./maya.sh --bench-export maya-report.json لالتقاط العتاد والإعدادات وراجع الملف وأرفقه بمشكلة على GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Project Maya خيار قوي إذا أردت تشغيل نماذج مفتوحة ضخمة في المنزل ولديك الذاكرة ومساحة NVMe: محرك واحد ومثبتات لـ Linux وWindows وواجهات متوافقة مع OpenAI وAnthropic. راجع جدول الذاكرة أولًا واضبط مفتاح API قبل فتح الخادم."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع MayaEngine](https://mayaengine.dev/)",
          "[مستودع Project Maya وملف README](https://github.com/mw00/MayaEngine)",
          "[ملاحظات الأمان واتصالات الشبكة](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)",
          "[التراخيص](https://github.com/mw00/MayaEngine/blob/main/LICENSES.md)",
          "[الإصدارات](https://github.com/mw00/MayaEngine/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة KoboldCpp](/ar/power-local-llm/koboldcpp-review) — بيئة بملف واحد لنماذج GGUF.",
          "[مراجعة exo](/ar/power-local-llm/exo-review) — جمع عدة أجهزة لنموذج واحد.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — نقطة البداية المعتادة للنماذج المحلية.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "مراجعة Project Maya: نماذج حتى 748B على معالجك الرسومي",
      "description": "مراجعة Project Maya: يشغّل MayaEngine 2.0 نماذج مفتوحة حتى 748B على GPU والذاكرة وSSD مع مثبتات لـ Linux وWindows. خطوات الإعداد ومتطلبات الذاكرة.",
      "url": "https://www.promptquorum.com/ar/power-local-llm/project-maya-review",
      "inLanguage": "ar",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Project Maya"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ar/power-local-llm/project-maya-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "الرئيسية",
          "item": "https://www.promptquorum.com/ar"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ar/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Project Maya",
          "item": "https://www.promptquorum.com/ar/power-local-llm/project-maya-review"
        }
      ]
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya 리뷰: 748B 모델을 내 GPU에서 실행",
    "seoTitle": "Project Maya 리뷰: 748B 모델을 집에서 실행",
    "intro": "Project Maya는 현재 MayaEngine으로 배포되는 무료 오픈소스 엔진으로, 대형 MoE 모델을 사용자의 GPU, RAM, SSD에서 실행합니다. 이 리뷰는 설치, 메모리, 지원 모델, 대안을 다룹니다.",
    "metaDescription": "Project Maya 리뷰: MayaEngine 2.0은 GPU, RAM, SSD로 최대 748B 오픈 모델을 실행하며 Linux와 Windows 설치 파일을 제공합니다. 설정과 메모리 요구.",
    "twitterDescription": "Project Maya 리뷰: MayaEngine 2.0은 초대형 오픈 모델을 내 GPU, RAM, SSD에서 실행합니다. 설치, 메모리, 대안 안내.",
    "audience": "게이밍 PC나 워크스테이션에서 초대형 오픈 모델을 돌리고 싶고 실제 메모리와 설치 부담을 알아야 하는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Project Maya 리뷰",
    "targetKeywords": [
      "Project Maya 리뷰",
      "MayaEngine",
      "대형 MoE 모델 로컬 실행",
      "Project Maya RAM 요구사항",
      "로컬 AI 추론 엔진"
    ],
    "current_models_mentioned": [
      "GLM",
      "DeepSeek",
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel Arc",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Project Maya는 최대 7,480억 파라미터의 오픈 모델을 사용자의 GPU에서 실행합니다. 프로젝트에 따르면 가장 자주 쓰는 부분은 그래픽 카드, 그다음은 RAM, 나머지는 NVMe SSD에 둡니다.** MayaEngine으로 공개된 2.0.1 버전(2027년 1월 1일)은 무료이며 Linux와 Windows 설치 파일을 제공합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "8GB 그래픽 카드로 Project Maya를 쓸 수 있나요?",
        "answer": "일부 모델은 가능합니다. 프로젝트는 Mistral 5 Nano Maya-XS를 8GB GPU와 RAM 24~32GB용으로, Hy4.1-Flash를 8GB 이상 카드와 RAM+VRAM 약 56~64GB용으로 안내합니다.",
        "bullets": [
          "2.0.0 버전부터 Linux와 Windows용 단독 설치 파일을 제공합니다.",
          "브라우저에서 채팅하거나 OpenAI, Anthropic 호환 API로 연결합니다.",
          "26B에서 748B까지 6개 모델 계열.",
          "호스트를 바꾸지 않으면 서버는 내 PC에서만 접속됩니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "핵심 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Project Maya란 무엇입니까",
        "anchor": "what-is-project-maya"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사양",
        "anchor": "requirements"
      },
      {
        "label": "MayaEngine 설치하기",
        "anchor": "setup"
      },
      {
        "label": "지원하는 로컬 모델",
        "anchor": "local-models"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "대안 비교",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Project Maya(MayaEngine)는 소비자용 및 워크스테이션 GPU에서 초대형 오픈 모델을 실행하는 로컬 서버와 브라우저 화면입니다."
          },
          {
            "type": "plain-terms",
            "text": "큰 모델에서 자주 쓰는 부분은 그래픽 카드에, 나머지는 메모리나 빠른 SSD에 두므로 카드에 들어가지 않는 모델도 실행할 수 있습니다."
          }
        ],
        "items": [
          "유지 관리: 2.0.1 버전이 2027년 1월 1일에 공개되었습니다.",
          "하드웨어: NVIDIA와 AMD가 주요 대상이며 Intel Arc는 프리뷰입니다.",
          "라이선스: 엔진과 모델 모듈은 Apache-2.0, 앱은 MIT이며 모델 가중치는 각자의 조건을 따릅니다.",
          "가격: 무료. 제작자는 후원을 요청하며 선택형 유료 서비스가 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Project Maya를 직접 테스트하지 않았습니다. 내용은 프로젝트 저장소와 웹사이트를 2027년 1월 1일에 확인한 것입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Project Maya 설치 전에 확인할 점",
        "content": "**파일이 매우 크므로 내려받기 전에 메모리 표에서 사용할 모델을 확인하세요.**",
        "items": [
          "메모리: [README](https://github.com/mw00/MayaEngine)에 따르면 GLM-5.3-Flash Maya-XS는 73.4GB로 RAM 64GB와 24GB 카드 PC용이며, DeepSeek V4.1 1214 Maya-XS는 283GB에 메모리 약 121GB가 필요합니다.",
          "네트워크: [보안 문서](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)에 따르면 서버는 이 PC에서만 접속을 받으며 기본 API 키가 없습니다. 네트워크에 열기 전에 키를 설정하세요.",
          "업그레이드: 2.0.0은 일부 이전 모델과 macOS Metal을 제외합니다. 필요하면 v1.2.48을 유지하세요."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "Project Maya란 무엇입니까",
        "content": [
          "**Project Maya는 26B에서 748B까지 6개 MoE 모델 계열을 위한 브라우저 대시보드가 있는 추론 엔진입니다.** 채팅, 실시간 모니터, 설정, 모델 화면이 로컬 8080 포트에서 제공됩니다.",
          "코딩 에이전트 등은 도구 호출을 지원하는 OpenAI, Anthropic 호환 API로 연결합니다. 지원 모델은 이미지도 읽습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**GitHub Releases에서 운영체제용 설치 파일을 받거나 소스에서 설치 스크립트를 실행합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "다운로드",
            "받는 방법": "[Releases](https://github.com/mw00/MayaEngine/releases): maya-engine-2.0.1-linux-x86_64.sh 또는 MayaEngine-Setup-2.0.1-win-x64.exe"
          },
          {
            "항목": "가격",
            "받는 방법": "무료"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[mayaengine.dev](https://mayaengine.dev)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[보안 문서](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)에 네트워크 연결이 정리되어 있습니다"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/mw00/MayaEngine](https://github.com/mw00/MayaEngine)"
          }
        ],
        "note": "프로젝트에 따르면 설치 파일은 서명된 릴리스 색인과 파일 해시를 검증합니다. 모델 파일은 별도로 받으며 용량이 큽니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사양",
        "content": [
          "**지원되는 GPU, 빠른 NVMe SSD, 모델에 충분한 RAM과 VRAM이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "NVIDIA",
            "출처의 설명": "V100 또는 RTX 20 이상, 최대 16개"
          },
          {
            "항목": "AMD",
            "출처의 설명": "RX 7900 XT/XTX, RX 9070, Strix Halo 등; Linux 지원(Windows는 실험적 소스 빌드 필요)"
          },
          {
            "항목": "Intel Arc",
            "출처의 설명": "외장 A/B 시리즈, 8GB 이상, 프리뷰"
          },
          {
            "항목": "시스템 RAM",
            "출처의 설명": "32GB로 실행, 많을수록 빠름"
          },
          {
            "항목": "소프트웨어",
            "출처의 설명": "Linux x86-64 또는 Windows 10/11, Python 3.10+"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "MayaEngine 설치하기",
        "content": [
          "**설치하고, 메모리에 맞는 모델을 고른 뒤 로컬 서버를 실행합니다.**",
          "Windows: [v2.0.1 릴리스 노트](https://github.com/mw00/MayaEngine/releases/tag/v2.0.1)에 따르면 설치 프로그램의 바깥쪽 .exe 래퍼는 서명되어 있지 않습니다. 그 안의 릴리스 번들은 Ed25519로 서명되어 설치 중에 검증됩니다."
        ],
        "numberedItems": [
          "[GitHub Releases](https://github.com/mw00/MayaEngine/releases)에서 Linux나 Windows 설치 파일을 받아 실행하면 설정 마법사가 시작됩니다.",
          "RAM과 VRAM에 맞는 모델과 Maya 양자화를 고르면 확인 후 내려받습니다.",
          "./maya.sh launch로 서버를 시작합니다(Windows: START-MAYA.bat launch).",
          "브라우저에서 http://127.0.0.1:8080을 열거나 클라이언트를 API에 연결합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "지원하는 로컬 모델",
        "content": [
          "**2.0.1 버전은 6개 모델 계열을 내 하드웨어에서 실행합니다.**"
        ],
        "items": [
          "GLM-5.3-Flash(321B)와 DeepSeek-V4.1-Flash(748B).",
          "Hy4.1-Flash와 Hy4-Flash(220B), Mistral 5 Nano(95B).",
          "Qwen4-35B-A3B와 Inkling 2 Mini(26B).",
          "가중치마다 라이선스가 있으니 사용 전에 읽으세요."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "items": [
          "**설정 마법사.** PC를 점검하며 시스템 전체에 설치하지 않습니다.",
          "**병렬 요청.** 지원 구성에서 최대 8개를 동시에 처리합니다.",
          "**다중 GPU.** 여러 카드가 하나의 모델을 나눠 맡습니다.",
          "**모델 파일.** 기존 가중치를 연결해 다시 받지 않아도 됩니다.",
          "**롤백.** 이전 v2 릴리스를 명령줄에서 복원할 수 있습니다."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예",
        "items": [
          "**코딩 에이전트 백엔드:** OpenAI나 Anthropic API를 지원하는 도구를 로컬 서버에 연결합니다.",
          "**여러 세션:** 프로젝트에 따르면 지원 구성은 최대 8개 요청에 동시에 답합니다.",
          "**집에서 공유:** API 키를 설정하고 네트워크에 엽니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**여유 RAM 부족:** 프로젝트에 따르면 SSD가 계속 바쁘고 느려집니다. 프로그램을 닫거나 RAM을 늘리세요.",
          "**Windows에서 갑자기 느려짐:** 카드가 가득 차 GPU 메모리가 RAM으로 옮겨집니다. 모델 설정에서 VRAM 여유를 늘리세요.",
          "**8080 포트 사용 중:** Maya가 이미 실행 중일 수 있으며, 아니면 --port 8081을 사용하세요.",
          "**키 없이 서버 열기:** --host 0.0.0.0 전에 --api-key를 설정하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**보안 안내에 따르면 사용 데이터를 보내지 않으며 입력과 답변은 PC에 남습니다.** 모델 파일은 Hugging Face, 설치 시 PyPI, 새 버전 확인은 GitHub, 그 밖에 사용자나 클라이언트가 지정한 주소에 연결합니다.",
          "버전 확인은 MAYA_UPDATE_CHECK=0으로 끌 수 있습니다. 원격 클라이언트와 선택형 외부 도구는 데이터를 PC 밖으로 보낼 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Maya의 네트워크 연결에 대한 제작자의 설명입니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안 비교",
        "columns": [
          "앱",
          "지원 환경",
          "라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[KoboldCpp](/ko/power-local-llm/koboldcpp-review)",
            "지원 환경": "Windows, Linux, macOS",
            "라이선스": "AGPL-3.0",
            "핵심 차이": "일반 GGUF 모델용 단일 파일"
          },
          {
            "앱": "[exo](/ko/power-local-llm/exo-review)",
            "지원 환경": "macOS, Linux",
            "라이선스": "Apache-2.0",
            "핵심 차이": "여러 기기를 하나의 클러스터로"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "지원 환경": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "핵심 차이": "모델 목록이 큰 간편 실행 환경"
          }
        ],
        "note": "선택하기 전에 각 프로젝트 페이지를 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Project Maya는 Mac에서 실행되나요?",
            "a": "2.0.1에는 macOS Metal이 포함되지 않습니다. Apple Silicon용 이전 실험 빌드는 v1.2.48에 있습니다."
          },
          {
            "q": "CPU만으로 실행할 수 있나요?",
            "a": "README는 Qwen4-35B-A3B의 CPU 지원을 안내합니다."
          },
          {
            "q": "업데이트는 어떻게 하나요?",
            "a": "2.0.1은 ./maya.sh update --index URL 명령이나 오프라인 패키지와 ./setup.sh --from bundle.zip으로 업데이트합니다."
          },
          {
            "q": "느리거나 틀린 답은 어떻게 신고하나요?",
            "a": "./maya.sh --bench-export maya-report.json로 하드웨어와 설정 정보를 저장해 확인한 뒤 GitHub 이슈에 첨부합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "초대형 오픈 모델을 집에서 실행하고 싶고 메모리와 NVMe 공간이 있다면 Project Maya는 좋은 선택입니다. 하나의 엔진, Linux와 Windows 설치 파일, OpenAI 및 Anthropic 호환 API를 갖췄습니다. 먼저 메모리 표를 확인하고 서버를 열기 전에 API 키를 설정하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[MayaEngine 웹사이트](https://mayaengine.dev/)",
          "[Project Maya 저장소와 README](https://github.com/mw00/MayaEngine)",
          "[보안 안내와 네트워크 연결](https://github.com/mw00/MayaEngine/blob/main/SECURITY.md)",
          "[라이선스](https://github.com/mw00/MayaEngine/blob/main/LICENSES.md)",
          "[릴리스](https://github.com/mw00/MayaEngine/releases)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[KoboldCpp 리뷰](/ko/power-local-llm/koboldcpp-review) — GGUF 모델용 단일 파일 실행 환경.",
          "[exo 리뷰](/ko/power-local-llm/exo-review) — 여러 기기로 한 모델 실행.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 로컬 모델의 흔한 출발점.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Project Maya 리뷰: 748B 모델을 내 GPU에서 실행",
      "description": "Project Maya 리뷰: MayaEngine 2.0은 GPU, RAM, SSD로 최대 748B 오픈 모델을 실행하며 Linux와 Windows 설치 파일을 제공합니다. 설정과 메모리 요구.",
      "url": "https://www.promptquorum.com/ko/power-local-llm/project-maya-review",
      "inLanguage": "ko",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Project Maya"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ko/power-local-llm/project-maya-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "홈",
          "item": "https://www.promptquorum.com/ko"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ko/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Project Maya",
          "item": "https://www.promptquorum.com/ko/power-local-llm/project-maya-review"
        }
      ]
    }
  }
}
