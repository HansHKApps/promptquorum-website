// Project Maya Review: local inference engine for large MoE models. Slug: project-maya-review. Sources read 2026-12-25, no hands-on testing: mayaengine.dev, GitHub README, SECURITY.md, LICENSES.md, releases.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://mayaengine.dev",
    "nugget": {
      "angle": "needs RAM, not just VRAM",
      "fact": "The 8 GB VRAM entry point is only the GPU part: the model tables list combined RAM and VRAM from about 48 GB to 224 GB for many files.",
      "sourceUrl": "https://github.com/mw00/project-maya/blob/main/README.md",
      "readDate": "2026-12-25"
    },
    "theme": "Overview & Reference",
    "title": "Project Maya Needs RAM, Not Just VRAM: Check First",
    "seoTitle": "Project Maya Needs RAM, Not Just VRAM: Check First",
    "intro": "Project Maya (MayaEngine) is a free engine that runs large mixture-of-experts models on your own GPU, RAM and SSD. PromptQuorum has not installed or tested it; this review uses the maker's own pages.",
    "metaDescription": "Project Maya is a free engine for running 26B to 748B models at home. An 8 GB card is only part of it: check RAM, disk, API key and licence first.",
    "twitterDescription": "Project Maya runs very large open models on home hardware. The 8 GB VRAM figure is only part of the bill. Check this first.",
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
    "leadAnswerBlock": "**Project Maya (version 1.2.41, released 25 December 2026) is a free, mostly MIT-licensed engine that splits large open models across graphics memory, system RAM and an NVMe SSD.** **Entry starts at 8 GB of VRAM, but the model decides how much RAM you also need.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is an 8 GB graphics card enough for Project Maya?",
        "answer": "Only for some setups. The project says it runs from 8 GB of VRAM, while its model tables list combined RAM and VRAM from tens of gigabytes to more than 200 GB.",
        "bullets": [
          "You build it from source with a setup script; there is no installer to download.",
          "Chat in the browser or connect tools over OpenAI- and Anthropic-compatible APIs.",
          "Model files run from tens to hundreds of gigabytes.",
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
        "label": "Features",
        "anchor": "key-features"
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
            "text": "Project Maya is a local server and browser interface for running very large open models on consumer and workstation GPUs."
          },
          {
            "type": "plain-terms",
            "text": "It keeps the most used parts of a big model on the graphics card and the rest in memory or on a fast SSD, so a model that does not fit the card can still run."
          }
        ],
        "items": [
          "Maintenance: version 1.2.41 was published on 25 December 2026, so no stale-project warning applies.",
          "Hardware: NVIDIA and AMD are the main targets; Intel Arc is a preview and Apple Silicon is experimental.",
          "Licence: MIT, except the Qwen4 and Mistral 5 Nano engines, which use the Project Maya Attribution License 1.0.",
          "Price: free; the maker asks for sponsorship but lists no paid plan."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sources read on 25 December 2026; PromptQuorum has not installed or tested Project Maya."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Project Maya",
        "content": "**Look up your exact model in the memory tables before you download anything, because the files are very large.**",
        "items": [
          "Memory: per the [README](https://github.com/mw00/project-maya/blob/main/README.md), GLM-5.3-Flash Maya-XS needs a 73.4 GB file and 64 GB of RAM plus a 24 GB card; the recommended DeepSeek V4.1 file is 283 GB with about 128 GB of RAM and VRAM.",
          "Network: the [security notes](https://github.com/mw00/project-maya/blob/main/SECURITY.md) say the server listens on this PC only and sets no API key by default. Set a key before opening it to your network.",
          "Modified weights: the README offers opt-in refusal ablation for some models and one GLM file edited by a third party. Leave both alone unless you want that behaviour.",
          "Alternatives: [KoboldCpp](/power-local-llm/koboldcpp-review) or [Ollama](/power-local-llm/ollama-review) for ordinary-sized models, [exo](/power-local-llm/exo-review) to pool several machines.",
          "What this page adds: memory examples, platform maturity, network defaults and licence exceptions together."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "What Is Project Maya?",
        "content": [
          "**Project Maya is an inference engine with a browser dashboard for mixture-of-experts models from 26B to 748B parameters.** It serves chat, a live monitor, settings and a model download page at a local address, port 8080.",
          "Coding agents and other clients can connect through OpenAI, Anthropic and Responses APIs or an Ollama-style model API. It also takes images, PDFs and documents on supported models and can connect MCP servers."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**You clone the repository and run the setup script on your own machine.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Download",
            "How to get it": "[Repository and quick start](https://github.com/mw00/project-maya#quick-start); Linux: ./setup.sh, Windows: START-MAYA.bat"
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
            "How to get it": "No separate page found; the [security notes](https://github.com/mw00/project-maya/blob/main/SECURITY.md) list every network connection"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/mw00/project-maya](https://github.com/mw00/project-maya)"
          }
        ],
        "note": "A terminal is required to install it. Releases carry no installer files. Setup asks before it downloads model files, and the first build time depends on the hardware and model."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The project asks for a supported GPU, a fast SSD and more system RAM than a typical PC has for the larger models.**"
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
            "What the sources say": "RX 7900 XT/XTX, RX 9070 and listed others"
          },
          {
            "Item": "Intel Arc",
            "What the sources say": "Discrete A/B series, 8 GB+, preview"
          },
          {
            "Item": "System RAM",
            "What the sources say": "Start with 32 GB, more for big models"
          },
          {
            "Item": "Software",
            "What the sources say": "Linux x86-64 or Windows 10/11, Python 3.10+"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "items": [
          "**Setup picker.** The script suggests a model file that fits the PC.",
          "**Turbo and loop guard.** One switch trades some quality for speed; a guard stops repetition on supported models.",
          "**Parallel requests.** Supported setups serve up to eight at once.",
          "**Multiple GPUs.** Layers can be split across cards, within engine limits.",
          "**Importing files.** Existing model files can be imported instead of downloaded again."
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
            "text": "These are the maker's statements. PromptQuorum has not inspected the engine's network traffic."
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
        "note": "None of these was tested against Project Maya; check each project page before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Project Maya run on a Mac?",
            "a": "Only experimentally on Apple Silicon. The maker says Macs are so far tested only on virtual Macs on GitHub."
          },
          {
            "q": "Can it run on a CPU alone?",
            "a": "The README names a CPU fallback for Qwen4-35B-A3B only."
          },
          {
            "q": "Is there a Docker image?",
            "a": "The README says there is no official image; a build recipe is in its documentation."
          },
          {
            "q": "How do I report a slow or wrong answer?",
            "a": "Run the report option right after the problem, review the text file and attach it to a GitHub issue."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Project Maya is a fast-moving project for people who already have serious memory and are comfortable building software. Check the memory table first, keep the server local or set an API key, and read the licence if you plan to reuse the Qwen4 or Mistral engines. PromptQuorum has not tested its speed or output quality."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[MayaEngine website](https://mayaengine.dev/)",
          "[Project Maya repository and README](https://github.com/mw00/project-maya)",
          "[Security notes and network connections](https://github.com/mw00/project-maya/blob/main/SECURITY.md)",
          "[Licences](https://github.com/mw00/project-maya/blob/main/LICENSES.md)",
          "[Releases](https://github.com/mw00/project-maya/releases)"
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
      "headline": "Project Maya Needs RAM, Not Just VRAM: Check First",
      "description": "Project Maya is a free engine for running 26B to 748B models at home. An 8 GB card is only part of it: check RAM, disk, API key and licence first.",
      "url": "https://www.promptquorum.com/power-local-llm/project-maya-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya braucht RAM, nicht nur VRAM: erst prüfen",
    "seoTitle": "Project Maya braucht RAM, nicht nur VRAM: erst prüfen",
    "intro": "Project Maya (MayaEngine) ist eine kostenlose Engine, die große Mixture-of-Experts-Modelle auf eigener GPU, RAM und SSD ausführt. PromptQuorum hat sie nicht installiert oder getestet; das Review stützt sich auf die Angaben des Anbieters.",
    "metaDescription": "Project Maya ist eine kostenlose Engine für Modelle von 26B bis 748B zu Hause. Eine 8-GB-Karte reicht nicht allein: RAM, Platz und Lizenz prüfen.",
    "twitterDescription": "Project Maya führt sehr große offene Modelle auf Heimhardware aus. Die 8 GB VRAM sind nur ein Teil der Rechnung.",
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
    "leadAnswerBlock": "**Project Maya (Version 1.2.41, veröffentlicht am 25. Dezember 2026) ist eine kostenlose, überwiegend MIT-lizenzierte Engine, die große offene Modelle auf Grafikspeicher, Arbeitsspeicher und NVMe-SSD verteilt.** **Der Einstieg beginnt bei 8 GB VRAM, doch das Modell bestimmt, wie viel RAM Sie zusätzlich brauchen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Reicht eine 8-GB-Grafikkarte für Project Maya?",
        "answer": "Nur für manche Konfigurationen. Das Projekt nennt 8 GB VRAM als Untergrenze, die Modelltabellen führen aber RAM plus VRAM von einigen Dutzend bis über 200 GB.",
        "bullets": [
          "Sie bauen die Software mit einem Setup-Skript aus dem Quellcode; einen Installer gibt es nicht.",
          "Chat im Browser oder Anbindung über OpenAI- und Anthropic-kompatible APIs.",
          "Modelldateien umfassen Dutzende bis Hunderte Gigabyte.",
          "Der Server lauscht nur auf Ihrem PC, solange Sie den Host nicht ändern."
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
        "label": "Funktionen",
        "anchor": "key-features"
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
            "text": "Project Maya ist ein lokaler Server mit Browseroberfläche, um sehr große offene Modelle auf Consumer- und Workstation-GPUs auszuführen."
          },
          {
            "type": "plain-terms",
            "text": "Die am häufigsten genutzten Teile eines großen Modells liegen auf der Grafikkarte, der Rest im Speicher oder auf einer schnellen SSD. So läuft auch ein Modell, das nicht auf die Karte passt."
          }
        ],
        "items": [
          "Pflege: Version 1.2.41 erschien am 25. Dezember 2026, daher gilt keine Warnung vor einem stillstehenden Projekt.",
          "Hardware: NVIDIA und AMD stehen im Mittelpunkt; Intel Arc ist eine Vorschau, Apple Silicon experimentell.",
          "Lizenz: MIT, ausgenommen die Qwen4- und Mistral-5-Nano-Engines unter der Project Maya Attribution License 1.0.",
          "Preis: kostenlos; der Entwickler bittet um Sponsoring, nennt aber keinen Bezahltarif."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Quellen gelesen am 25. Dezember 2026; PromptQuorum hat Project Maya weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Project Maya installieren",
        "content": "**Prüfen Sie Ihr Modell in den Speichertabellen, bevor Sie etwas herunterladen, denn die Dateien sind sehr groß.**",
        "items": [
          "Speicher: Laut [README](https://github.com/mw00/project-maya/blob/main/README.md) braucht GLM-5.3-Flash Maya-XS eine 73,4-GB-Datei sowie 64 GB RAM plus eine 24-GB-Karte; die empfohlene DeepSeek-V4.1-Datei ist 283 GB groß und braucht etwa 128 GB RAM und VRAM.",
          "Netzwerk: Laut [Sicherheitshinweisen](https://github.com/mw00/project-maya/blob/main/SECURITY.md) lauscht der Server nur auf diesem PC und setzt standardmäßig keinen API-Schlüssel. Vergeben Sie einen, bevor Sie ihn im Netzwerk öffnen.",
          "Veränderte Gewichte: Das README bietet für manche Modelle eine optionale Refusal Ablation und eine von Dritten bearbeitete GLM-Datei. Lassen Sie beides, wenn Sie dieses Verhalten nicht wollen.",
          "Alternativen: [KoboldCpp](/de/power-local-llm/koboldcpp-review) oder [Ollama](/de/power-local-llm/ollama-review) für Modelle normaler Größe, [exo](/de/power-local-llm/exo-review), um mehrere Rechner zu bündeln.",
          "Was diese Seite ergänzt: Speicherbeispiele, Reifegrad der Plattformen, Netzwerk-Voreinstellungen und Lizenzausnahmen an einer Stelle."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "Was ist Project Maya?",
        "content": [
          "**Project Maya ist eine Inferenz-Engine mit Browser-Dashboard für Mixture-of-Experts-Modelle von 26B bis 748B Parametern.** Sie bietet Chat, einen Live-Monitor, Einstellungen und eine Seite zum Modell-Download unter einer lokalen Adresse, Port 8080.",
          "Coding-Agenten und andere Clients verbinden sich über OpenAI-, Anthropic- und Responses-APIs oder eine Modell-API im Ollama-Stil. Bei unterstützten Modellen nimmt sie auch Bilder, PDFs und Dokumente an und kann MCP-Server einbinden."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Sie klonen das Repository und starten das Setup-Skript auf Ihrem Rechner.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Download",
            "So bekommen Sie es": "[Repository und Schnellstart](https://github.com/mw00/project-maya#quick-start); Linux: ./setup.sh, Windows: START-MAYA.bat"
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
            "So bekommen Sie es": "Keine eigene Seite gefunden; die [Sicherheitshinweise](https://github.com/mw00/project-maya/blob/main/SECURITY.md) nennen alle Netzwerkverbindungen"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[github.com/mw00/project-maya](https://github.com/mw00/project-maya)"
          }
        ],
        "note": "Zur Installation ist ein Terminal nötig. Die Releases enthalten keine Installationsdateien. Das Setup fragt vor dem Modell-Download nach; die Dauer des ersten Builds hängt von Hardware und Modell ab."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Voraussetzungen",
        "content": [
          "**Verlangt werden eine unterstützte GPU, eine schnelle SSD und für große Modelle mehr RAM, als ein üblicher PC hat.**"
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
            "Was die Quellen sagen": "RX 7900 XT/XTX, RX 9070 und weitere"
          },
          {
            "Punkt": "Intel Arc",
            "Was die Quellen sagen": "Dedizierte A/B-Serie, ab 8 GB, Vorschau"
          },
          {
            "Punkt": "Arbeitsspeicher",
            "Was die Quellen sagen": "Ab 32 GB, für große Modelle mehr"
          },
          {
            "Punkt": "Software",
            "Was die Quellen sagen": "Linux x86-64 oder Windows 10/11, Python 3.10+"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "items": [
          "**Modellauswahl.** Das Skript schlägt eine passende Modelldatei für den PC vor.",
          "**Turbo und Schleifenschutz.** Ein Schalter tauscht etwas Qualität gegen Tempo; ein Schutz stoppt Wiederholungen bei unterstützten Modellen.",
          "**Parallele Anfragen.** Unterstützte Konfigurationen bedienen bis zu acht gleichzeitig.",
          "**Mehrere GPUs.** Layer lassen sich im Rahmen der Engine auf Karten verteilen.",
          "**Import.** Vorhandene Modelldateien können übernommen statt neu geladen werden."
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
            "text": "Das sind Angaben des Anbieters. PromptQuorum hat den Netzwerkverkehr der Engine nicht untersucht."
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
        "note": "Keine dieser Lösungen wurde gegen Project Maya getestet; prüfen Sie vor der Wahl die jeweilige Projektseite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft Project Maya auf einem Mac?",
            "a": "Auf Apple Silicon nur experimentell. Der Entwickler sagt, Macs seien bislang nur auf virtuellen Macs bei GitHub getestet."
          },
          {
            "q": "Läuft es nur mit der CPU?",
            "a": "Das README nennt einen CPU-Ausweichweg nur für Qwen4-35B-A3B."
          },
          {
            "q": "Gibt es ein Docker-Image?",
            "a": "Laut README gibt es kein offizielles Image; eine Bauanleitung steht in der Dokumentation."
          },
          {
            "q": "Wie melde ich eine langsame oder falsche Antwort?",
            "a": "Starten Sie direkt danach die Berichtsoption, prüfen Sie die Textdatei und hängen Sie sie an ein GitHub-Issue an."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Project Maya ist ein schnell wachsendes Projekt für Menschen, die bereits viel Speicher haben und Software selbst bauen. Prüfen Sie zuerst die Speichertabelle, lassen Sie den Server lokal oder setzen Sie einen API-Schlüssel und lesen Sie die Lizenz, wenn Sie die Qwen4- oder Mistral-Engines weiterverwenden wollen. Tempo und Ausgabequalität hat PromptQuorum nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[MayaEngine-Website](https://mayaengine.dev/)",
          "[Project-Maya-Repository und README](https://github.com/mw00/project-maya)",
          "[Sicherheitshinweise und Netzwerkverbindungen](https://github.com/mw00/project-maya/blob/main/SECURITY.md)",
          "[Lizenzen](https://github.com/mw00/project-maya/blob/main/LICENSES.md)",
          "[Releases](https://github.com/mw00/project-maya/releases)"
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
      "headline": "Project Maya braucht RAM, nicht nur VRAM: erst prüfen",
      "description": "Project Maya ist eine kostenlose Engine für Modelle von 26B bis 748B zu Hause. Eine 8-GB-Karte reicht nicht allein: RAM, Platz und Lizenz prüfen.",
      "url": "https://www.promptquorum.com/de/power-local-llm/project-maya-review",
      "inLanguage": "de",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya exige de la RAM, pas seulement de la VRAM",
    "seoTitle": "Project Maya exige de la RAM, pas seulement de la VRAM",
    "intro": "Project Maya (MayaEngine) est un moteur gratuit qui exécute de grands modèles à mélange d’experts sur votre GPU, votre RAM et votre SSD. PromptQuorum ne l’a ni installé ni testé ; cet avis repose sur les pages de l’éditeur.",
    "metaDescription": "Project Maya est un moteur gratuit pour les modèles de 26B à 748B chez soi. Une carte de 8 Go ne suffit pas seule : vérifiez RAM, disque et licence.",
    "twitterDescription": "Project Maya exécute de très grands modèles ouverts chez vous. Les 8 Go de VRAM ne sont qu’une partie de la facture.",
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
    "leadAnswerBlock": "**Project Maya (version 1.2.41, publiée le 25 décembre 2026) est un moteur gratuit, en grande partie sous licence MIT, qui répartit de grands modèles ouverts entre mémoire graphique, RAM et SSD NVMe.** **L’entrée commence à 8 Go de VRAM, mais c’est le modèle qui fixe la RAM nécessaire en plus.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Une carte graphique de 8 Go suffit-elle ?",
        "answer": "Seulement pour certaines configurations. Le projet annonce un minimum de 8 Go de VRAM, mais ses tableaux indiquent RAM plus VRAM de quelques dizaines à plus de 200 Go.",
        "bullets": [
          "Vous compilez depuis le code source avec un script ; aucun installateur n’est proposé.",
          "Discussion dans le navigateur ou outils reliés par des API compatibles OpenAI et Anthropic.",
          "Les fichiers de modèles pèsent de dizaines à des centaines de gigaoctets.",
          "Le serveur n’écoute que sur votre PC tant que vous ne changez pas l’hôte."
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
        "label": "Fonctions",
        "anchor": "key-features"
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
            "text": "Project Maya est un serveur local avec interface web pour exécuter de très grands modèles ouverts sur des GPU grand public ou professionnels."
          },
          {
            "type": "plain-terms",
            "text": "Les parties les plus sollicitées du modèle restent sur la carte graphique, le reste en mémoire ou sur un SSD rapide : un modèle trop gros pour la carte peut ainsi tourner."
          }
        ],
        "items": [
          "Maintenance : la version 1.2.41 date du 25 décembre 2026, aucune alerte de projet à l’abandon ne s’applique.",
          "Matériel : NVIDIA et AMD en priorité ; Intel Arc en préversion et Apple Silicon expérimental.",
          "Licence : MIT, sauf les moteurs Qwen4 et Mistral 5 Nano sous Project Maya Attribution License 1.0.",
          "Prix : gratuit ; l’auteur demande un parrainage mais n’affiche aucune offre payante."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sources consultées le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Project Maya."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Project Maya",
        "content": "**Cherchez votre modèle dans les tableaux de mémoire avant tout téléchargement : les fichiers sont énormes.**",
        "items": [
          "Mémoire : selon le [README](https://github.com/mw00/project-maya/blob/main/README.md), GLM-5.3-Flash Maya-XS demande un fichier de 73,4 Go, 64 Go de RAM et une carte de 24 Go ; le fichier DeepSeek V4.1 conseillé pèse 283 Go avec environ 128 Go de RAM et de VRAM.",
          "Réseau : selon les [notes de sécurité](https://github.com/mw00/project-maya/blob/main/SECURITY.md), le serveur n’écoute que sur ce PC et ne définit aucune clé API par défaut. Définissez-en une avant de l’ouvrir au réseau.",
          "Poids modifiés : le README propose pour certains modèles une ablation des refus en option et un fichier GLM retouché par un tiers. N’y touchez pas sans vouloir ce comportement.",
          "Alternatives : [KoboldCpp](/fr/power-local-llm/koboldcpp-review) ou [Ollama](/fr/power-local-llm/ollama-review) pour des modèles de taille courante, [exo](/fr/power-local-llm/exo-review) pour réunir plusieurs machines.",
          "Ce que cette page apporte : exemples de mémoire, maturité par plateforme, réglages réseau et exceptions de licence réunis."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "Qu’est-ce que Project Maya ?",
        "content": [
          "**Project Maya est un moteur d’inférence avec tableau de bord web pour des modèles à mélange d’experts de 26B à 748B paramètres.** Il propose discussion, moniteur en direct, réglages et page de téléchargement des modèles à une adresse locale, port 8080.",
          "Les agents de code et autres clients se connectent par les API OpenAI, Anthropic et Responses ou une API de modèles façon Ollama. Sur les modèles compatibles, il accepte images, PDF et documents et peut relier des serveurs MCP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Vous clonez le dépôt et lancez le script d’installation sur votre machine.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Téléchargement",
            "Comment l’obtenir": "[Dépôt et démarrage rapide](https://github.com/mw00/project-maya#quick-start) ; Linux : ./setup.sh, Windows : START-MAYA.bat"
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
            "Comment l’obtenir": "Pas de page dédiée trouvée ; les [notes de sécurité](https://github.com/mw00/project-maya/blob/main/SECURITY.md) listent les connexions réseau"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/mw00/project-maya](https://github.com/mw00/project-maya)"
          }
        ],
        "note": "Un terminal est nécessaire pour l’installer. Les releases ne contiennent aucun installateur. Le script demande confirmation avant de télécharger un modèle ; la première compilation dépend du matériel et du modèle."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Il faut un GPU pris en charge, un SSD rapide et, pour les grands modèles, plus de RAM qu’un PC courant.**"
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
            "Ce que disent les sources": "RX 7900 XT/XTX, RX 9070 et autres listés"
          },
          {
            "Élément": "Intel Arc",
            "Ce que disent les sources": "Séries A/B dédiées, 8 Go+, préversion"
          },
          {
            "Élément": "RAM système",
            "Ce que disent les sources": "32 Go au départ, plus pour les gros"
          },
          {
            "Élément": "Logiciel",
            "Ce que disent les sources": "Linux x86-64 ou Windows 10/11, Python 3.10+"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "items": [
          "**Choix du modèle.** Le script propose un fichier adapté au PC.",
          "**Turbo et garde anti-boucle.** Un bouton échange un peu de qualité contre de la vitesse ; une garde stoppe les répétitions.",
          "**Requêtes parallèles.** Certaines configurations en servent jusqu’à huit.",
          "**Plusieurs GPU.** Les couches peuvent être réparties entre cartes, dans les limites du moteur.",
          "**Import.** Des fichiers déjà présents peuvent être importés au lieu d’être retéléchargés."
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
            "text": "Il s’agit des déclarations de l’éditeur. PromptQuorum n’a pas inspecté le trafic réseau du moteur."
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
        "note": "Aucune de ces solutions n’a été comparée en test à Project Maya ; consultez chaque page de projet avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Project Maya fonctionne-t-il sur Mac ?",
            "a": "Uniquement de façon expérimentale sur Apple Silicon. L’auteur indique que les Mac ne sont testés que sur des machines virtuelles GitHub."
          },
          {
            "q": "Peut-il tourner sur le seul processeur ?",
            "a": "Le README ne cite un repli sur CPU que pour Qwen4-35B-A3B."
          },
          {
            "q": "Existe-t-il une image Docker ?",
            "a": "Selon le README, il n’y a pas d’image officielle ; la documentation donne une recette."
          },
          {
            "q": "Comment signaler une réponse lente ou fausse ?",
            "a": "Lancez aussitôt l’option de rapport, relisez le fichier texte et joignez-le à une issue GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Project Maya évolue vite et vise ceux qui disposent déjà de beaucoup de mémoire et savent compiler un logiciel. Vérifiez d’abord le tableau mémoire, gardez le serveur local ou fixez une clé API, et lisez la licence si vous comptez réutiliser les moteurs Qwen4 ou Mistral. PromptQuorum n’a testé ni la vitesse ni la qualité."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site MayaEngine](https://mayaengine.dev/)",
          "[Dépôt et README de Project Maya](https://github.com/mw00/project-maya)",
          "[Notes de sécurité et connexions réseau](https://github.com/mw00/project-maya/blob/main/SECURITY.md)",
          "[Licences](https://github.com/mw00/project-maya/blob/main/LICENSES.md)",
          "[Versions publiées](https://github.com/mw00/project-maya/releases)"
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
      "headline": "Project Maya exige de la RAM, pas seulement de la VRAM",
      "description": "Project Maya est un moteur gratuit pour les modèles de 26B à 748B chez soi. Une carte de 8 Go ne suffit pas seule : vérifiez RAM, disque et licence.",
      "url": "https://www.promptquorum.com/fr/power-local-llm/project-maya-review",
      "inLanguage": "fr",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya pide RAM, no solo VRAM: compruébalo antes",
    "seoTitle": "Project Maya pide RAM, no solo VRAM: compruébalo antes",
    "intro": "Project Maya (MayaEngine) es un motor gratuito que ejecuta grandes modelos de mezcla de expertos en tu GPU, RAM y SSD. PromptQuorum no lo ha instalado ni probado; este análisis usa las páginas del creador.",
    "metaDescription": "Project Maya es un motor gratuito para modelos de 26B a 748B en casa. Una tarjeta de 8 GB no basta por sí sola: revisa RAM, disco, clave y licencia.",
    "twitterDescription": "Project Maya ejecuta modelos abiertos muy grandes en casa. Los 8 GB de VRAM son solo parte de la cuenta.",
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
    "leadAnswerBlock": "**Project Maya (versión 1.2.41, publicada el 25 de diciembre de 2026) es un motor gratuito, mayormente con licencia MIT, que reparte modelos abiertos grandes entre memoria gráfica, RAM y SSD NVMe.** **Se entra desde 8 GB de VRAM, pero el modelo decide cuánta RAM necesitas además.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Basta una tarjeta de 8 GB para Project Maya?",
        "answer": "Solo en algunas configuraciones. El proyecto dice que funciona desde 8 GB de VRAM, pero sus tablas indican RAM más VRAM desde decenas hasta más de 200 GB.",
        "bullets": [
          "Se compila desde el código con un script; no hay instalador para descargar.",
          "Chat en el navegador o herramientas conectadas por API compatibles con OpenAI y Anthropic.",
          "Los archivos de modelos ocupan de decenas a cientos de gigabytes.",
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
        "label": "Funciones",
        "anchor": "key-features"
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
            "text": "Project Maya es un servidor local con interfaz web para ejecutar modelos abiertos muy grandes en GPU de consumo o de trabajo."
          },
          {
            "type": "plain-terms",
            "text": "Deja en la tarjeta gráfica las partes más usadas del modelo y el resto en memoria o en un SSD rápido, así puede funcionar uno que no cabe en la tarjeta."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.2.41 es del 25 de diciembre de 2026, así que no aplica ningún aviso de proyecto abandonado.",
          "Hardware: NVIDIA y AMD son lo principal; Intel Arc está en vista previa y Apple Silicon es experimental.",
          "Licencia: MIT, salvo los motores Qwen4 y Mistral 5 Nano, con Project Maya Attribution License 1.0.",
          "Precio: gratis; el autor pide patrocinio pero no anuncia planes de pago."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fuentes consultadas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Project Maya."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Project Maya",
        "content": "**Busca tu modelo en las tablas de memoria antes de descargar nada, porque los archivos son enormes.**",
        "items": [
          "Memoria: según el [README](https://github.com/mw00/project-maya/blob/main/README.md), GLM-5.3-Flash Maya-XS requiere un archivo de 73,4 GB y 64 GB de RAM más una tarjeta de 24 GB; el archivo DeepSeek V4.1 recomendado ocupa 283 GB con unos 128 GB de RAM y VRAM.",
          "Red: las [notas de seguridad](https://github.com/mw00/project-maya/blob/main/SECURITY.md) dicen que el servidor solo escucha en este PC y no fija clave API por defecto. Pon una antes de abrirlo a tu red.",
          "Pesos modificados: el README ofrece en algunos modelos una eliminación opcional de rechazos y un archivo GLM editado por un tercero. No los uses si no quieres ese comportamiento.",
          "Alternativas: [KoboldCpp](/es/power-local-llm/koboldcpp-review) u [Ollama](/es/power-local-llm/ollama-review) para modelos de tamaño normal, [exo](/es/power-local-llm/exo-review) para unir varios equipos.",
          "Lo que añade esta página: ejemplos de memoria, madurez por plataforma, ajustes de red y excepciones de licencia juntos."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "¿Qué es Project Maya?",
        "content": [
          "**Project Maya es un motor de inferencia con panel web para modelos de mezcla de expertos de 26B a 748B parámetros.** Ofrece chat, monitor en vivo, ajustes y una página de descarga de modelos en una dirección local, puerto 8080.",
          "Los agentes de programación y otros clientes se conectan por las API de OpenAI, Anthropic y Responses o una API de modelos al estilo Ollama. En modelos compatibles admite imágenes, PDF y documentos y puede conectar servidores MCP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Clonas el repositorio y ejecutas el script de instalación en tu equipo.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Descarga",
            "Cómo obtenerlo": "[Repositorio e inicio rápido](https://github.com/mw00/project-maya#quick-start); Linux: ./setup.sh, Windows: START-MAYA.bat"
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
            "Cómo obtenerlo": "No se encontró página propia; las [notas de seguridad](https://github.com/mw00/project-maya/blob/main/SECURITY.md) listan las conexiones de red"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/mw00/project-maya](https://github.com/mw00/project-maya)"
          }
        ],
        "note": "Para instalarlo hace falta una terminal. Las releases no incluyen instaladores. El script pregunta antes de descargar un modelo; la primera compilación depende del hardware y del modelo."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Hace falta una GPU compatible, un SSD rápido y, para modelos grandes, más RAM que un PC corriente.**"
        ],
        "columns": [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "NVIDIA",
            "Qué dicen las fuentes": "V100 o RTX 20 en adelante, hasta 16 GPU"
          },
          {
            "Aspecto": "AMD",
            "Qué dicen las fuentes": "RX 7900 XT/XTX, RX 9070 y otras listadas"
          },
          {
            "Aspecto": "Intel Arc",
            "Qué dicen las fuentes": "Series A/B dedicadas, 8 GB+, vista previa"
          },
          {
            "Aspecto": "RAM del sistema",
            "Qué dicen las fuentes": "32 GB para empezar, más si es grande"
          },
          {
            "Aspecto": "Software",
            "Qué dicen las fuentes": "Linux x86-64 o Windows 10/11, Python 3.10+"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "items": [
          "**Selector de modelo.** El script sugiere un archivo que quepa en el PC.",
          "**Turbo y control de bucles.** Un botón cambia algo de calidad por velocidad; un control frena las repeticiones.",
          "**Peticiones en paralelo.** Algunas configuraciones atienden hasta ocho a la vez.",
          "**Varias GPU.** Las capas se pueden repartir entre tarjetas, con los límites del motor.",
          "**Importación.** Se pueden importar archivos que ya tienes en vez de descargarlos otra vez."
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
            "text": "Son declaraciones del creador. PromptQuorum no ha inspeccionado el tráfico de red del motor."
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
        "note": "Ninguna de estas opciones se probó frente a Project Maya; revisa cada proyecto antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona Project Maya en Mac?",
            "a": "Solo de forma experimental en Apple Silicon. El autor dice que los Mac solo se han probado en máquinas virtuales de GitHub."
          },
          {
            "q": "¿Puede funcionar solo con CPU?",
            "a": "El README menciona una alternativa en CPU únicamente para Qwen4-35B-A3B."
          },
          {
            "q": "¿Hay imagen de Docker?",
            "a": "Según el README no hay imagen oficial; la documentación incluye una receta."
          },
          {
            "q": "¿Cómo informo de una respuesta lenta o errónea?",
            "a": "Ejecuta la opción de informe justo después, revisa el archivo de texto y adjúntalo a una incidencia en GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Project Maya es un proyecto muy activo para quien ya tiene mucha memoria y se maneja compilando software. Mira primero la tabla de memoria, mantén el servidor local o pon una clave API y lee la licencia si piensas reutilizar los motores Qwen4 o Mistral. PromptQuorum no ha probado su velocidad ni su calidad."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de MayaEngine](https://mayaengine.dev/)",
          "[Repositorio y README de Project Maya](https://github.com/mw00/project-maya)",
          "[Notas de seguridad y conexiones de red](https://github.com/mw00/project-maya/blob/main/SECURITY.md)",
          "[Licencias](https://github.com/mw00/project-maya/blob/main/LICENSES.md)",
          "[Versiones publicadas](https://github.com/mw00/project-maya/releases)"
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
      "headline": "Project Maya pide RAM, no solo VRAM: compruébalo antes",
      "description": "Project Maya es un motor gratuito para modelos de 26B a 748B en casa. Una tarjeta de 8 GB no basta por sí sola: revisa RAM, disco, clave y licencia.",
      "url": "https://www.promptquorum.com/es/power-local-llm/project-maya-review",
      "inLanguage": "es",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya exige RAM, não só VRAM: confira antes",
    "seoTitle": "Project Maya exige RAM, não só VRAM: confira antes",
    "intro": "O Project Maya (MayaEngine) é um motor gratuito que roda grandes modelos de mistura de especialistas na sua GPU, RAM e SSD. O PromptQuorum não o instalou nem testou; esta análise usa as páginas do desenvolvedor.",
    "metaDescription": "Project Maya é um motor gratuito para modelos de 26B a 748B em casa. Uma placa de 8 GB não basta sozinha: confira RAM, disco, chave de API e licença.",
    "twitterDescription": "Project Maya roda modelos abertos enormes em casa. Os 8 GB de VRAM são só parte da conta.",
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
    "leadAnswerBlock": "**O Project Maya (versão 1.2.41, publicada em 25 de dezembro de 2026) é um motor gratuito, em grande parte sob licença MIT, que divide modelos abertos grandes entre memória de vídeo, RAM e SSD NVMe.** **A entrada começa em 8 GB de VRAM, mas o modelo define quanta RAM você precisa além disso.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Uma placa de 8 GB basta para o Project Maya?",
        "answer": "Só em algumas configurações. O projeto diz rodar a partir de 8 GB de VRAM, mas as tabelas indicam RAM mais VRAM de dezenas até mais de 200 GB.",
        "bullets": [
          "Você compila a partir do código com um script; não há instalador para baixar.",
          "Chat no navegador ou ferramentas ligadas por APIs compatíveis com OpenAI e Anthropic.",
          "Os arquivos de modelo têm de dezenas a centenas de gigabytes.",
          "O servidor só escuta no seu PC enquanto você não mudar o host."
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
        "label": "Recursos",
        "anchor": "key-features"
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
            "text": "O Project Maya é um servidor local com interface web para rodar modelos abertos muito grandes em GPUs domésticas ou de trabalho."
          },
          {
            "type": "plain-terms",
            "text": "Ele mantém as partes mais usadas do modelo na placa de vídeo e o resto na memória ou em um SSD rápido, para rodar um modelo que não cabe na placa."
          }
        ],
        "items": [
          "Manutenção: a versão 1.2.41 é de 25 de dezembro de 2026, então não há aviso de projeto parado.",
          "Hardware: NVIDIA e AMD são o foco; Intel Arc está em prévia e Apple Silicon é experimental.",
          "Licença: MIT, exceto os motores Qwen4 e Mistral 5 Nano, sob a Project Maya Attribution License 1.0.",
          "Preço: gratuito; o autor pede patrocínio, mas não lista plano pago."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fontes lidas em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Project Maya."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Project Maya",
        "content": "**Procure seu modelo nas tabelas de memória antes de baixar qualquer coisa, porque os arquivos são enormes.**",
        "items": [
          "Memória: segundo o [README](https://github.com/mw00/project-maya/blob/main/README.md), o GLM-5.3-Flash Maya-XS pede um arquivo de 73,4 GB e 64 GB de RAM mais uma placa de 24 GB; o arquivo DeepSeek V4.1 recomendado tem 283 GB, com cerca de 128 GB de RAM e VRAM.",
          "Rede: as [notas de segurança](https://github.com/mw00/project-maya/blob/main/SECURITY.md) dizem que o servidor só escuta neste PC e não define chave de API por padrão. Defina uma antes de abri-lo à rede.",
          "Pesos modificados: o README oferece em alguns modelos a remoção opcional de recusas e um arquivo GLM editado por terceiros. Deixe de lado se não quiser esse comportamento.",
          "Alternativas: [KoboldCpp](/pt/power-local-llm/koboldcpp-review) ou [Ollama](/pt/power-local-llm/ollama-review) para modelos de tamanho comum, [exo](/pt/power-local-llm/exo-review) para unir várias máquinas.",
          "O que esta página acrescenta: exemplos de memória, maturidade por plataforma, padrões de rede e exceções de licença juntos."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "O que é o Project Maya?",
        "content": [
          "**O Project Maya é um motor de inferência com painel web para modelos de mistura de especialistas de 26B a 748B parâmetros.** Oferece chat, monitor ao vivo, configurações e uma página de download de modelos em um endereço local, porta 8080.",
          "Agentes de código e outros clientes conectam pelas APIs OpenAI, Anthropic e Responses ou uma API de modelos no estilo Ollama. Em modelos compatíveis aceita imagens, PDFs e documentos e pode ligar servidores MCP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Você clona o repositório e roda o script de instalação na sua máquina.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Download",
            "Como obter": "[Repositório e início rápido](https://github.com/mw00/project-maya#quick-start); Linux: ./setup.sh, Windows: START-MAYA.bat"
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
            "Como obter": "Nenhuma página própria encontrada; as [notas de segurança](https://github.com/mw00/project-maya/blob/main/SECURITY.md) listam as conexões de rede"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/mw00/project-maya](https://github.com/mw00/project-maya)"
          }
        ],
        "note": "É preciso usar um terminal para instalar. As releases não trazem instaladores. O script pergunta antes de baixar um modelo; a primeira compilação depende do hardware e do modelo."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**É preciso uma GPU compatível, um SSD rápido e, para modelos grandes, mais RAM que um PC comum.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "NVIDIA",
            "O que dizem as fontes": "V100 ou RTX 20 em diante, até 16 GPUs"
          },
          {
            "Item": "AMD",
            "O que dizem as fontes": "RX 7900 XT/XTX, RX 9070 e outras listadas"
          },
          {
            "Item": "Intel Arc",
            "O que dizem as fontes": "Séries A/B dedicadas, 8 GB+, prévia"
          },
          {
            "Item": "RAM do sistema",
            "O que dizem as fontes": "32 GB para começar, mais se for grande"
          },
          {
            "Item": "Software",
            "O que dizem as fontes": "Linux x86-64 ou Windows 10/11, Python 3.10+"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "items": [
          "**Seletor de modelo.** O script sugere um arquivo que caiba no PC.",
          "**Turbo e proteção contra loops.** Um botão troca um pouco de qualidade por velocidade; uma proteção interrompe repetições.",
          "**Pedidos paralelos.** Algumas configurações atendem até oito de uma vez.",
          "**Várias GPUs.** As camadas podem ser divididas entre placas, dentro dos limites do motor.",
          "**Importação.** Arquivos que você já tem podem ser importados em vez de baixados de novo."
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
            "text": "São declarações do desenvolvedor. O PromptQuorum não inspecionou o tráfego de rede do motor."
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
        "note": "Nenhuma dessas opções foi testada contra o Project Maya; confira cada projeto antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Project Maya roda em Mac?",
            "a": "Só de forma experimental em Apple Silicon. O autor diz que Macs foram testados apenas em máquinas virtuais do GitHub."
          },
          {
            "q": "Roda só com a CPU?",
            "a": "O README cita uma alternativa em CPU apenas para o Qwen4-35B-A3B."
          },
          {
            "q": "Existe imagem Docker?",
            "a": "Segundo o README não há imagem oficial; a documentação traz uma receita."
          },
          {
            "q": "Como relato uma resposta lenta ou errada?",
            "a": "Rode a opção de relatório logo depois, revise o arquivo de texto e anexe-o a uma issue no GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Project Maya é um projeto muito ativo para quem já tem bastante memória e sabe compilar software. Veja primeiro a tabela de memória, deixe o servidor local ou defina uma chave de API e leia a licença se pretende reutilizar os motores Qwen4 ou Mistral. O PromptQuorum não testou velocidade nem qualidade."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site da MayaEngine](https://mayaengine.dev/)",
          "[Repositório e README do Project Maya](https://github.com/mw00/project-maya)",
          "[Notas de segurança e conexões de rede](https://github.com/mw00/project-maya/blob/main/SECURITY.md)",
          "[Licenças](https://github.com/mw00/project-maya/blob/main/LICENSES.md)",
          "[Versões publicadas](https://github.com/mw00/project-maya/releases)"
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
      "headline": "Project Maya exige RAM, não só VRAM: confira antes",
      "description": "Project Maya é um motor gratuito para modelos de 26B a 748B em casa. Uma placa de 8 GB não basta sozinha: confira RAM, disco, chave de API e licença.",
      "url": "https://www.promptquorum.com/pt/power-local-llm/project-maya-review",
      "inLanguage": "pt-BR",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Mayaは VRAM だけでなくRAMも必要",
    "seoTitle": "Project Mayaは VRAM だけでなくRAMも必要",
    "intro": "Project Maya（MayaEngine）は、大型のMixture-of-ExpertsモデルをGPU・RAM・SSDで動かす無料エンジンです。PromptQuorumはインストールもテストもしておらず、開発者の公開情報に基づいています。",
    "metaDescription": "Project Mayaは26B〜748Bの大型モデルを自宅で動かす無料エンジンです。8GBのGPUだけでは足りません。RAM、容量、APIキー、ライセンスを先に確認しましょう。",
    "twitterDescription": "Project Mayaは大型のオープンモデルを自宅で動かします。VRAM 8GBは必要条件の一部にすぎません。",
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
    "leadAnswerBlock": "**Project Maya（バージョン1.2.41、2026年12月25日公開）は大部分がMITライセンスの無料エンジンで、大型のオープンモデルをグラフィックメモリ、システムRAM、NVMe SSDに分散します。** **下限はVRAM 8GBですが、追加で必要なRAM量はモデル次第です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "VRAM 8GBのグラフィックカードで足りますか？",
        "answer": "一部の構成に限られます。下限は8GBとされていますが、モデル表のRAMとVRAMの合計は数十GBから200GB超まであります。",
        "bullets": [
          "セットアップスクリプトでソースから構築します。インストーラーはありません。",
          "ブラウザーで会話するか、OpenAI・Anthropic互換APIでツールを接続します。",
          "モデルファイルは数十〜数百GBあります。",
          "ホストを変えない限り、サーバーは自分のPCだけで待ち受けます。"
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
        "label": "主な機能",
        "anchor": "key-features"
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
            "text": "Project Mayaは、超大型のオープンモデルを民生用やワークステーション用GPUで動かすローカルサーバーとブラウザー画面です。"
          },
          {
            "type": "plain-terms",
            "text": "よく使う部分をグラフィックカードに、残りをメモリや高速SSDに置くので、カードに収まらないモデルも動かせます。"
          }
        ],
        "items": [
          "更新状況：バージョン1.2.41は2026年12月25日公開で、更新停止の警告は不要です。",
          "対応：主対象はNVIDIAとAMD。Intel Arcはプレビュー、Apple Siliconは実験段階です。",
          "ライセンス：MIT。ただしQwen4とMistral 5 NanoのエンジンはProject Maya Attribution License 1.0です。",
          "料金：無料。開発者はスポンサーを募っていますが有料プランは示していません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "出典は2026年12月25日に確認しました。PromptQuorumはProject Mayaをインストール・テストしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Project Mayaをインストールする前に",
        "content": "**ファイルは非常に大きいので、ダウンロード前に使いたいモデルをメモリ表で確認してください。**",
        "items": [
          "メモリ：[README](https://github.com/mw00/project-maya/blob/main/README.md)によると、GLM-5.3-Flash Maya-XSは73.4GBのファイルとRAM 64GB＋24GBカードが必要です。推奨のDeepSeek V4.1は283GBで、RAMとVRAMを合わせて約128GBです。",
          "ネットワーク：[セキュリティ説明](https://github.com/mw00/project-maya/blob/main/SECURITY.md)では、既定でこのPCのみ待ち受け、APIキーは未設定です。ネットワークに公開する前に設定してください。",
          "改変された重み：一部モデルには任意の拒否応答除去、GLMには第三者が編集したファイルがあります。その挙動が必要でなければ使わないでください。",
          "代替候補：通常サイズなら[KoboldCpp](/ja/power-local-llm/koboldcpp-review)や[Ollama](/ja/power-local-llm/ollama-review)、複数台をまとめるなら[exo](/ja/power-local-llm/exo-review)。",
          "このページで分かること：必要メモリの例、対応状況、通信の初期設定、ライセンスの例外をまとめています。"
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "Project Mayaとは",
        "content": [
          "**Project Mayaは、26B〜748BのMixture-of-Expertsモデル向けの、ブラウザー管理画面を持つ推論エンジンです。** ローカルアドレスのポート8080で、チャット、ライブモニター、設定、モデルのダウンロード画面を提供します。",
          "コーディングエージェントなどはOpenAI・Anthropic・ResponsesのAPIやOllama風のモデルAPIで接続できます。対応モデルでは画像・PDF・文書を扱え、MCPサーバーも接続できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**リポジトリを複製し、手元のマシンでセットアップスクリプトを実行します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "ダウンロード",
            "入手方法": "[リポジトリとクイックスタート](https://github.com/mw00/project-maya#quick-start)。Linux：./setup.sh、Windows：START-MAYA.bat"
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
            "入手方法": "専用ページは見つかりません。[セキュリティ説明](https://github.com/mw00/project-maya/blob/main/SECURITY.md)に通信先が列挙されています"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/mw00/project-maya](https://github.com/mw00/project-maya)"
          }
        ],
        "note": "インストールにはターミナル操作が必要です。リリースにインストーラーは含まれません。モデルのダウンロード前に確認があり、初回の構築時間は構成で変わります。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**対応GPUと高速SSDに加え、大型モデルでは一般的なPCを超えるRAMが必要です。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "NVIDIA",
            "出典の記載": "V100またはRTX 20以降、最大16基"
          },
          {
            "項目": "AMD",
            "出典の記載": "RX 7900 XT/XTX、RX 9070など"
          },
          {
            "項目": "Intel Arc",
            "出典の記載": "単体のA/Bシリーズ、8GB以上（プレビュー）"
          },
          {
            "項目": "システムRAM",
            "出典の記載": "まず32GB、大型モデルはそれ以上"
          },
          {
            "項目": "ソフトウェア",
            "出典の記載": "Linux x86-64かWindows 10/11、Python 3.10以上"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "items": [
          "**モデル提案。** スクリプトがPCに収まるファイルを提案します。",
          "**Turboとループ防止。** 品質を少し下げて速度を上げる切り替えと、繰り返しを止める機能があります。",
          "**同時リクエスト。** 対応構成では最大8件を処理します。",
          "**複数GPU。** エンジンの範囲内でレイヤーを分割できます。",
          "**取り込み。** 手元のモデルファイルを再取得せず利用できます。"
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
            "text": "以上は開発者の説明です。PromptQuorumは通信内容を確認していません。"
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
        "note": "いずれもProject Mayaと比較テストはしていません。選ぶ前に各プロジェクトを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Macで動きますか？",
            "a": "Apple Siliconで実験的に対応します。開発者によると、MacはGitHubの仮想環境でのみ確認されています。"
          },
          {
            "q": "CPUだけで動きますか？",
            "a": "READMEがCPUでの代替を挙げるのはQwen4-35B-A3Bのみです。"
          },
          {
            "q": "日本語の説明はありますか？",
            "a": "リポジトリに日本語版README（README.ja.md）があります。"
          },
          {
            "q": "回答が遅い・おかしい場合はどう報告しますか？",
            "a": "直後にレポート機能を実行し、テキストを確認してGitHubのIssueに添付します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Project Mayaは、十分なメモリがあり自分でビルドできる人向けの、更新が非常に速いプロジェクトです。まずメモリ表を確認し、サーバーはローカルのままかAPIキーを設定し、Qwen4やMistralのエンジンを再利用するならライセンスを読んでください。速度や出力品質はPromptQuorumでは確認していません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[MayaEngine公式サイト](https://mayaengine.dev/)",
          "[Project MayaのリポジトリとREADME](https://github.com/mw00/project-maya)",
          "[セキュリティと通信先](https://github.com/mw00/project-maya/blob/main/SECURITY.md)",
          "[ライセンス](https://github.com/mw00/project-maya/blob/main/LICENSES.md)",
          "[リリース一覧](https://github.com/mw00/project-maya/releases)"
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
      "headline": "Project Mayaは VRAM だけでなくRAMも必要",
      "description": "Project Mayaは26B〜748Bの大型モデルを自宅で動かす無料エンジンです。8GBのGPUだけでは足りません。RAM、容量、APIキー、ライセンスを先に確認しましょう。",
      "url": "https://www.promptquorum.com/ja/power-local-llm/project-maya-review",
      "inLanguage": "ja",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya 评测：不只看显存，还要看内存",
    "seoTitle": "Project Maya 评测：不只看显存，还要看内存",
    "intro": "Project Maya（MayaEngine）是免费引擎，用显卡、内存和固态硬盘运行大型专家混合模型。PromptQuorum 未安装或测试过它，本文依据开发者公开资料。",
    "metaDescription": "Project Maya 是在家运行 26B 到 748B 大模型的免费引擎。只有 8 GB 显卡并不够，下载前请先核对内存、硬盘空间、API 密钥和许可证。",
    "twitterDescription": "Project Maya 能在家用硬件上跑超大开放模型，8 GB 显存只是账单的一部分。",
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
    "leadAnswerBlock": "**Project Maya（版本 1.2.41，2026年12月25日发布）是主要采用 MIT 许可证的免费引擎，把大型开放模型分配到显存、系统内存和 NVMe 固态硬盘上。** **门槛从 8 GB 显存起，但还需要多少内存由模型决定。**",
    "quickAnswerTop": {
      "zh": {
        "question": "8 GB 显卡够用吗？",
        "answer": "只适用于部分配置。项目称最低 8 GB 显存，但模型表中内存加显存从几十 GB 到 200 GB 以上。",
        "bullets": [
          "用安装脚本从源码构建，没有可直接下载的安装包。",
          "可在浏览器中聊天，或通过兼容 OpenAI、Anthropic 的 API 接入工具。",
          "模型文件从几十到数百 GB。",
          "不改主机设置时，服务只监听本机。"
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
        "label": "主要功能",
        "anchor": "key-features"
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
            "text": "Project Maya 是在消费级和工作站显卡上运行超大开放模型的本地服务与浏览器界面。"
          },
          {
            "type": "plain-terms",
            "text": "它把模型最常用的部分放在显卡上，其余放在内存或高速固态硬盘上，让放不进显卡的模型也能运行。"
          }
        ],
        "items": [
          "维护情况：1.2.41 于 2026年12月25日发布，不适用停更警告。",
          "硬件：以 NVIDIA 和 AMD 为主，Intel Arc 为预览，Apple Silicon 为实验性支持。",
          "许可证：MIT，但 Qwen4 与 Mistral 5 Nano 引擎采用 Project Maya Attribution License 1.0。",
          "价格：免费；作者征集赞助，未列出付费方案。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "来源查阅日期为2026年12月25日；PromptQuorum 未安装或测试过 Project Maya。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Project Maya 之前",
        "content": "**模型文件非常大，下载前请先在内存表中查到你要用的模型。**",
        "items": [
          "内存：据 [README](https://github.com/mw00/project-maya/blob/main/README.md)，GLM-5.3-Flash Maya-XS 文件为 73.4 GB，需 64 GB 内存加 24 GB 显卡；推荐的 DeepSeek V4.1 文件为 283 GB，内存加显存约 128 GB。",
          "网络：[安全说明](https://github.com/mw00/project-maya/blob/main/SECURITY.md)称服务默认只监听本机且未设置 API 密钥，向局域网开放前请先设置。",
          "修改过的权重：部分模型提供可选的拒答消除，GLM 还有一个由第三方改动的文件，不需要这种行为就不要用。",
          "替代选择：常规大小模型可看 [KoboldCpp](/zh/power-local-llm/koboldcpp-review) 或 [Ollama](/zh/power-local-llm/ollama-review)，多机组合可看 [exo](/zh/power-local-llm/exo-review)。",
          "本页补充：内存示例、各平台成熟度、网络默认值和许可证例外汇总。"
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "Project Maya 是什么",
        "content": [
          "**Project Maya 是面向 26B 到 748B 参数专家混合模型的推理引擎，带浏览器控制台。** 在本机 8080 端口提供聊天、实时监控、设置和模型下载页面。",
          "编程智能体等客户端可通过 OpenAI、Anthropic、Responses API 或 Ollama 风格的模型 API 连接。支持的模型还能处理图片、PDF 和文档，并可接入 MCP 服务器。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**克隆仓库后在自己的机器上运行安装脚本。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "下载",
            "获取方式": "[仓库与快速开始](https://github.com/mw00/project-maya#quick-start)；Linux：./setup.sh，Windows：START-MAYA.bat"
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
            "获取方式": "未找到单独页面；[安全说明](https://github.com/mw00/project-maya/blob/main/SECURITY.md)列出了全部网络连接"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/mw00/project-maya](https://github.com/mw00/project-maya)"
          }
        ],
        "note": "安装需要使用终端。发布版本不含安装包。脚本在下载模型前会询问，首次构建时间取决于硬件和模型。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**需要受支持的显卡和高速固态硬盘，大模型还需要远超普通电脑的内存。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "NVIDIA",
            "来源说明": "V100 或 RTX 20 及以上，最多 16 卡"
          },
          {
            "项目": "AMD",
            "来源说明": "RX 7900 XT/XTX、RX 9070 等"
          },
          {
            "项目": "Intel Arc",
            "来源说明": "独立 A/B 系列，8 GB+，预览版"
          },
          {
            "项目": "系统内存",
            "来源说明": "从 32 GB 起，大模型更多"
          },
          {
            "项目": "软件",
            "来源说明": "Linux x86-64 或 Windows 10/11，Python 3.10+"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "items": [
          "**模型推荐。** 脚本推荐能装下的模型文件。",
          "**Turbo 与防循环。** 一键以少量质量换速度，并可阻止重复输出。",
          "**并发请求。** 支持的配置最多同时处理八个。",
          "**多显卡。** 在引擎限制内把层分到多张卡。",
          "**导入文件。** 已有模型文件可直接导入，不必重新下载。"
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
            "text": "以上为开发者的说法。PromptQuorum 未检查该引擎的网络流量。"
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
        "note": "以上工具均未与 Project Maya 做过对比测试，选择前请查看各项目页面。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能在 Mac 上运行吗？",
            "a": "仅在 Apple Silicon 上实验性支持。作者称目前只在 GitHub 的虚拟 Mac 上测试过。"
          },
          {
            "q": "只用 CPU 能运行吗？",
            "a": "README 仅为 Qwen4-35B-A3B 提到 CPU 后备方案。"
          },
          {
            "q": "有中文文档吗？",
            "a": "仓库提供中文版 README（README.zh-CN.md）。"
          },
          {
            "q": "回答慢或出错怎么反馈？",
            "a": "问题出现后立即运行报告选项，检查生成的文本文件并附到 GitHub Issue。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Project Maya 更新很快，适合内存充足、能自行构建软件的用户。先看内存表，让服务保持本机访问或设置 API 密钥；若要复用 Qwen4 或 Mistral 引擎请阅读许可证。速度与输出质量 PromptQuorum 未做测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[MayaEngine 官网](https://mayaengine.dev/)",
          "[Project Maya 仓库与 README](https://github.com/mw00/project-maya)",
          "[安全说明与网络连接](https://github.com/mw00/project-maya/blob/main/SECURITY.md)",
          "[许可证](https://github.com/mw00/project-maya/blob/main/LICENSES.md)",
          "[版本发布](https://github.com/mw00/project-maya/releases)"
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
      "headline": "Project Maya 评测：不只看显存，还要看内存",
      "description": "Project Maya 是在家运行 26B 到 748B 大模型的免费引擎。只有 8 GB 显卡并不够，下载前请先核对内存、硬盘空间、API 密钥和许可证。",
      "url": "https://www.promptquorum.com/zh/power-local-llm/project-maya-review",
      "inLanguage": "zh",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya يحتاج إلى RAM وليس VRAM فقط: تحقّق أولاً",
    "seoTitle": "Project Maya يحتاج إلى RAM وليس VRAM فقط: تحقّق أولاً",
    "intro": "Project Maya (MayaEngine) محرك مجاني يشغّل نماذج خليط الخبراء الكبيرة على GPU وRAM وSSD. لم تثبّته PromptQuorum ولم تختبره؛ تعتمد المراجعة على صفحات المطوّر.",
    "metaDescription": "Project Maya محرك مجاني لتشغيل نماذج من 26B إلى 748B في المنزل. بطاقة 8 GB وحدها لا تكفي: تحقّق من RAM والقرص ومفتاح API والترخيص.",
    "twitterDescription": "يشغّل Project Maya نماذج مفتوحة ضخمة على عتاد منزلي، وذاكرة 8 GB ليست سوى جزء من المطلوب.",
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
    "leadAnswerBlock": "**Project Maya (الإصدار 1.2.41، صدر في 25 ديسمبر 2026) محرك مجاني بترخيص MIT في معظمه، يوزّع النماذج المفتوحة الكبيرة بين ذاكرة البطاقة وذاكرة النظام وقرص NVMe.** **يبدأ من 8 GB من VRAM، لكن النموذج هو ما يحدد مقدار RAM الإضافي.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تكفي بطاقة رسوميات بسعة 8 GB؟",
        "answer": "لبعض الإعدادات فقط. يقول المشروع إنه يعمل من 8 GB، لكن جداول النماذج تذكر مجموع RAM وVRAM من عشرات إلى أكثر من 200 GB.",
        "bullets": [
          "تبنيه من الشيفرة المصدرية بنص إعداد؛ لا يوجد مثبّت للتنزيل.",
          "تحادثه في المتصفح أو تربط أدوات عبر واجهات متوافقة مع OpenAI وAnthropic.",
          "تتراوح ملفات النماذج بين عشرات ومئات الغيغابايت.",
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
        "label": "الميزات",
        "anchor": "key-features"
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
            "text": "Project Maya خادم محلي بواجهة متصفح لتشغيل نماذج مفتوحة ضخمة على بطاقات المستهلك ومحطات العمل."
          },
          {
            "type": "plain-terms",
            "text": "يُبقي أكثر أجزاء النموذج استخداماً في البطاقة والباقي في الذاكرة أو على SSD سريع، فيعمل نموذج لا تتسع له البطاقة."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.2.41 في 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "العتاد: NVIDIA وAMD أساساً؛ Intel Arc في مرحلة معاينة وApple Silicon تجريبي.",
          "الترخيص: MIT، باستثناء محرّكي Qwen4 وMistral 5 Nano برخصة Project Maya Attribution License 1.0.",
          "السعر: مجاني؛ يطلب المطوّر الرعاية ولا يعرض خطة مدفوعة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Project Maya ولم تختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Project Maya",
        "content": "**ابحث عن نموذجك في جداول الذاكرة قبل أي تنزيل، فالملفات ضخمة.**",
        "items": [
          "الذاكرة: وفق [README](https://github.com/mw00/project-maya/blob/main/README.md)، يحتاج GLM-5.3-Flash Maya-XS إلى ملف بحجم 73.4 GB و64 GB من RAM مع بطاقة 24 GB؛ وملف DeepSeek V4.1 الموصى به 283 GB مع نحو 128 GB من RAM وVRAM.",
          "الشبكة: تقول [ملاحظات الأمان](https://github.com/mw00/project-maya/blob/main/SECURITY.md) إن الخادم يستمع على هذا الحاسوب فقط ولا يضبط مفتاح API افتراضياً. اضبط مفتاحاً قبل فتحه للشبكة.",
          "الأوزان المعدّلة: يعرض README لبعض النماذج إزالة اختيارية لحالات الرفض وملف GLM عدّله طرف ثالث. لا تستخدمهما ما لم ترد هذا السلوك.",
          "البدائل: [KoboldCpp](/ar/power-local-llm/koboldcpp-review) أو [Ollama](/ar/power-local-llm/ollama-review) للنماذج المعتادة، و[exo](/ar/power-local-llm/exo-review) لجمع عدة أجهزة.",
          "ما تضيفه هذه الصفحة: أمثلة الذاكرة ونضج كل منصة وإعدادات الشبكة واستثناءات الترخيص معاً."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "ما هو Project Maya؟",
        "content": [
          "**Project Maya محرك استدلال بلوحة تحكم في المتصفح لنماذج خليط الخبراء من 26B إلى 748B معامل.** يوفر المحادثة ومراقباً حياً والإعدادات وصفحة تنزيل النماذج على عنوان محلي، المنفذ 8080.",
          "تتصل وكلاء البرمجة وغيرها عبر واجهات OpenAI وAnthropic وResponses أو واجهة نماذج بأسلوب Ollama. وفي النماذج المدعومة يقبل الصور وملفات PDF والمستندات ويربط خوادم MCP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**تنسخ المستودع وتشغّل نص الإعداد على جهازك.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "التنزيل",
            "طريقة الحصول عليه": "[المستودع والبدء السريع](https://github.com/mw00/project-maya#quick-start)؛ Linux: ./setup.sh، وWindows: START-MAYA.bat"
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
            "طريقة الحصول عليه": "لم نجد صفحة مستقلة؛ [ملاحظات الأمان](https://github.com/mw00/project-maya/blob/main/SECURITY.md) تسرد اتصالات الشبكة"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/mw00/project-maya](https://github.com/mw00/project-maya)"
          }
        ],
        "note": "يتطلب التثبيت استخدام الطرفية. لا تحتوي الإصدارات على مثبّتات. يسأل النص قبل تنزيل أي نموذج، ومدة البناء الأول تعتمد على العتاد والنموذج."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تحتاج إلى GPU مدعوم وSSD سريع، وللنماذج الكبيرة إلى RAM أكثر من حاسوب عادي.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "NVIDIA",
            "ما تقوله المصادر": "V100 أو RTX 20 فأحدث، حتى 16 بطاقة"
          },
          {
            "البند": "AMD",
            "ما تقوله المصادر": "RX 7900 XT/XTX وRX 9070 وغيرها"
          },
          {
            "البند": "Intel Arc",
            "ما تقوله المصادر": "فئتا A/B المنفصلتان، 8 GB+، معاينة"
          },
          {
            "البند": "ذاكرة النظام",
            "ما تقوله المصادر": "ابدأ بـ 32 GB وأكثر للنماذج الكبيرة"
          },
          {
            "البند": "البرمجيات",
            "ما تقوله المصادر": "Linux x86-64 أو Windows 10/11 وPython 3.10+"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "items": [
          "**اختيار النموذج.** يقترح النص ملفاً يناسب الحاسوب.",
          "**Turbo وحماية التكرار.** زر يبادل بعض الجودة بالسرعة، وحماية توقف التكرار.",
          "**طلبات متوازية.** تخدم بعض الإعدادات حتى ثمانية معاً.",
          "**عدة بطاقات.** يمكن توزيع الطبقات بينها ضمن حدود المحرك.",
          "**استيراد الملفات.** يمكن استيراد ملفات موجودة بدلاً من تنزيلها مجدداً."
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
            "text": "هذه تصريحات المطوّر، ولم تفحص PromptQuorum حركة بيانات المحرك."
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
        "note": "لم تُقارَن هذه الأدوات بـ Project Maya بالاختبار؛ راجع صفحة كل مشروع قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل على Mac؟",
            "a": "بشكل تجريبي فقط على Apple Silicon. يقول المطوّر إن أجهزة Mac اختُبرت حتى الآن على أجهزة GitHub الافتراضية فقط."
          },
          {
            "q": "هل يعمل على المعالج وحده؟",
            "a": "يذكر README بديلاً على CPU لنموذج Qwen4-35B-A3B فقط."
          },
          {
            "q": "هل توجد صورة Docker؟",
            "a": "يقول README إنه لا توجد صورة رسمية، وتتضمن الوثائق طريقة البناء."
          },
          {
            "q": "كيف أبلّغ عن إجابة بطيئة أو خاطئة؟",
            "a": "شغّل خيار التقرير بعد المشكلة مباشرةً، وراجع الملف النصي وأرفقه ببلاغ على GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Project Maya مشروع سريع التطور لمن يملك ذاكرة كبيرة ويجيد بناء البرامج. راجع جدول الذاكرة أولاً، وأبقِ الخادم محلياً أو اضبط مفتاح API، واقرأ الترخيص إن أردت إعادة استخدام محرّكي Qwen4 أو Mistral. لم تختبر PromptQuorum سرعته أو جودة إجاباته."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع MayaEngine](https://mayaengine.dev/)",
          "[مستودع Project Maya وملف README](https://github.com/mw00/project-maya)",
          "[ملاحظات الأمان واتصالات الشبكة](https://github.com/mw00/project-maya/blob/main/SECURITY.md)",
          "[التراخيص](https://github.com/mw00/project-maya/blob/main/LICENSES.md)",
          "[الإصدارات](https://github.com/mw00/project-maya/releases)"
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
      "headline": "Project Maya يحتاج إلى RAM وليس VRAM فقط: تحقّق أولاً",
      "description": "Project Maya محرك مجاني لتشغيل نماذج من 26B إلى 748B في المنزل. بطاقة 8 GB وحدها لا تكفي: تحقّق من RAM والقرص ومفتاح API والترخيص.",
      "url": "https://www.promptquorum.com/ar/power-local-llm/project-maya-review",
      "inLanguage": "ar",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Project Maya는 VRAM뿐 아니라 RAM도 필요",
    "seoTitle": "Project Maya는 VRAM뿐 아니라 RAM도 필요",
    "intro": "Project Maya(MayaEngine)는 대형 Mixture-of-Experts 모델을 GPU, RAM, SSD로 실행하는 무료 엔진입니다. PromptQuorum은 설치하거나 테스트하지 않았으며 개발자의 공개 자료를 바탕으로 합니다.",
    "metaDescription": "Project Maya는 26B~748B 대형 모델을 집에서 돌리는 무료 엔진입니다. 8GB 그래픽카드만으로는 부족하니 RAM, 저장 공간, API 키, 라이선스를 먼저 확인하십시오.",
    "twitterDescription": "Project Maya는 초대형 오픈 모델을 가정용 하드웨어에서 실행합니다. VRAM 8GB는 요구 조건의 일부일 뿐입니다.",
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
    "leadAnswerBlock": "**Project Maya(버전 1.2.41, 2026년 12월 25일 출시)는 대부분 MIT 라이선스인 무료 엔진으로, 대형 오픈 모델을 그래픽 메모리, 시스템 RAM, NVMe SSD에 나눠 올립니다.** **최소 VRAM은 8GB지만 추가로 필요한 RAM은 모델이 결정합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "8GB 그래픽카드로 충분합니까?",
        "answer": "일부 구성에서만 그렇습니다. 최소 8GB라고 하지만 모델 표의 RAM과 VRAM 합계는 수십 GB에서 200GB 이상까지입니다.",
        "bullets": [
          "설치 스크립트로 소스에서 빌드하며 내려받는 설치 프로그램은 없습니다.",
          "브라우저에서 대화하거나 OpenAI·Anthropic 호환 API로 도구를 연결합니다.",
          "모델 파일은 수십에서 수백 GB입니다.",
          "호스트를 바꾸지 않으면 서버는 내 PC에서만 접속을 받습니다."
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
        "label": "주요 기능",
        "anchor": "key-features"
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
            "text": "Project Maya는 초대형 오픈 모델을 일반용·워크스테이션 GPU에서 실행하는 로컬 서버와 브라우저 화면입니다."
          },
          {
            "type": "plain-terms",
            "text": "자주 쓰는 부분은 그래픽카드에, 나머지는 메모리나 빠른 SSD에 두어 카드에 다 들어가지 않는 모델도 실행합니다."
          }
        ],
        "items": [
          "유지 관리: 1.2.41은 2026년 12월 25일에 출시되어 업데이트 중단 경고가 적용되지 않습니다.",
          "하드웨어: NVIDIA와 AMD가 중심이며 Intel Arc는 프리뷰, Apple Silicon은 실험 단계입니다.",
          "라이선스: MIT이며 Qwen4와 Mistral 5 Nano 엔진은 Project Maya Attribution License 1.0입니다.",
          "가격: 무료이며 개발자는 후원을 요청하지만 유료 요금제는 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "출처는 2026년 12월 25일에 확인했습니다. PromptQuorum은 Project Maya를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Project Maya 설치 전에 확인할 점",
        "content": "**파일이 매우 크므로 내려받기 전에 사용할 모델을 메모리 표에서 확인하십시오.**",
        "items": [
          "메모리: [README](https://github.com/mw00/project-maya/blob/main/README.md)에 따르면 GLM-5.3-Flash Maya-XS는 73.4GB 파일에 RAM 64GB와 24GB 카드가 필요하며, 권장 DeepSeek V4.1 파일은 283GB로 RAM과 VRAM 합계 약 128GB입니다.",
          "네트워크: [보안 안내](https://github.com/mw00/project-maya/blob/main/SECURITY.md)는 서버가 기본적으로 이 PC에서만 접속을 받고 API 키가 설정되지 않는다고 밝힙니다. 네트워크에 열기 전에 설정하십시오.",
          "수정된 가중치: 일부 모델에는 선택형 거부 제거 기능이, GLM에는 제3자가 편집한 파일이 있습니다. 그런 동작을 원하지 않으면 쓰지 마십시오.",
          "대안: 일반 크기 모델은 [KoboldCpp](/ko/power-local-llm/koboldcpp-review)나 [Ollama](/ko/power-local-llm/ollama-review), 여러 대를 묶으려면 [exo](/ko/power-local-llm/exo-review)를 보십시오.",
          "이 페이지가 더하는 것: 메모리 예시, 플랫폼별 성숙도, 네트워크 기본값, 라이선스 예외를 한곳에 정리했습니다."
        ]
      },
      "overview": {
        "id": "what-is-project-maya",
        "title": "Project Maya란 무엇입니까",
        "content": [
          "**Project Maya는 26B~748B 파라미터의 Mixture-of-Experts 모델을 위한 추론 엔진이며 브라우저 대시보드를 제공합니다.** 로컬 주소 8080 포트에서 채팅, 실시간 모니터, 설정, 모델 다운로드 화면을 씁니다.",
          "코딩 에이전트 등은 OpenAI, Anthropic, Responses API나 Ollama 방식 모델 API로 연결합니다. 지원 모델은 이미지, PDF, 문서를 받고 MCP 서버도 연결합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**저장소를 복제한 뒤 자신의 컴퓨터에서 설치 스크립트를 실행합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "다운로드",
            "받는 방법": "[저장소와 빠른 시작](https://github.com/mw00/project-maya#quick-start). Linux: ./setup.sh, Windows: START-MAYA.bat"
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
            "받는 방법": "별도 페이지는 확인되지 않았습니다. [보안 안내](https://github.com/mw00/project-maya/blob/main/SECURITY.md)에 네트워크 연결이 정리되어 있습니다"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/mw00/project-maya](https://github.com/mw00/project-maya)"
          }
        ],
        "note": "설치에는 터미널 사용이 필요합니다. 릴리스에는 설치 파일이 없습니다. 모델을 내려받기 전에 확인을 요청하며 첫 빌드 시간은 하드웨어와 모델에 따라 다릅니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사양",
        "content": [
          "**지원 GPU와 빠른 SSD가 필요하고 큰 모델은 일반 PC보다 많은 RAM을 요구합니다.**"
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
            "출처의 설명": "RX 7900 XT/XTX, RX 9070 등"
          },
          {
            "항목": "Intel Arc",
            "출처의 설명": "외장 A/B 시리즈 8GB 이상, 프리뷰"
          },
          {
            "항목": "시스템 RAM",
            "출처의 설명": "32GB부터, 큰 모델은 더 필요"
          },
          {
            "항목": "소프트웨어",
            "출처의 설명": "Linux x86-64 또는 Windows 10/11, Python 3.10+"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "items": [
          "**모델 추천.** 스크립트가 PC에 맞는 파일을 제안합니다.",
          "**Turbo와 반복 방지.** 품질을 약간 낮추고 속도를 높이는 스위치와 반복 차단이 있습니다.",
          "**동시 요청.** 지원 구성은 최대 8건을 처리합니다.",
          "**다중 GPU.** 엔진 한도 안에서 레이어를 여러 카드에 나눕니다.",
          "**파일 가져오기.** 이미 있는 모델 파일을 다시 받지 않고 씁니다."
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
            "text": "이는 개발자의 설명입니다. PromptQuorum은 엔진의 네트워크 트래픽을 검사하지 않았습니다."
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
        "note": "어느 것도 Project Maya와 비교 테스트하지 않았습니다. 고르기 전에 각 프로젝트를 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Mac에서 실행됩니까?",
            "a": "Apple Silicon에서 실험적으로만 지원합니다. 개발자는 Mac을 지금까지 GitHub 가상 환경에서만 시험했다고 밝힙니다."
          },
          {
            "q": "CPU만으로 실행됩니까?",
            "a": "README는 Qwen4-35B-A3B에 한해 CPU 대체 경로를 언급합니다."
          },
          {
            "q": "Docker 이미지가 있습니까?",
            "a": "README에 따르면 공식 이미지는 없고 문서에 빌드 방법이 있습니다."
          },
          {
            "q": "답변이 느리거나 틀리면 어떻게 알립니까?",
            "a": "문제 직후 보고 옵션을 실행하고 텍스트 파일을 확인한 뒤 GitHub 이슈에 첨부합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Project Maya는 메모리가 충분하고 직접 빌드할 수 있는 사람을 위한, 발전이 빠른 프로젝트입니다. 먼저 메모리 표를 확인하고 서버는 로컬로 두거나 API 키를 설정하며, Qwen4나 Mistral 엔진을 재사용하려면 라이선스를 읽으십시오. 속도와 출력 품질은 PromptQuorum이 확인하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[MayaEngine 웹사이트](https://mayaengine.dev/)",
          "[Project Maya 저장소와 README](https://github.com/mw00/project-maya)",
          "[보안 안내와 네트워크 연결](https://github.com/mw00/project-maya/blob/main/SECURITY.md)",
          "[라이선스](https://github.com/mw00/project-maya/blob/main/LICENSES.md)",
          "[릴리스](https://github.com/mw00/project-maya/releases)"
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
      "headline": "Project Maya는 VRAM뿐 아니라 RAM도 필요",
      "description": "Project Maya는 26B~748B 대형 모델을 집에서 돌리는 무료 엔진입니다. 8GB 그래픽카드만으로는 부족하니 RAM, 저장 공간, API 키, 라이선스를 먼저 확인하십시오.",
      "url": "https://www.promptquorum.com/ko/power-local-llm/project-maya-review",
      "inLanguage": "ko",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
  },
}
