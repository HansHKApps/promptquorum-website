// ZINC review: single-binary local LLM engine for AMD Radeon and other GPUs (zolotukhin/zinc)
// Slug: zinc-review. Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/zinc.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://github.com/zolotukhin/zinc",
    "nugget": {
      "angle": "one Zig binary that serves large models on AMD Radeon cards",
      "fact": "ZINC packs a command line, an OpenAI-compatible API and a browser chat into one program written in Zig, with a HIP/ROCm backend for AMD RDNA4 cards.",
      "sourceUrl": "https://github.com/zolotukhin/zinc",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/zinc-review-hero-en.webp",
    "title": "ZINC Review: One Binary to Run Large Local Models on AMD Radeon",
    "seoTitle": "ZINC Review: Local LLM Engine for AMD Radeon GPUs",
    "intro": "ZINC is a free, MIT-licensed engine that runs language models on your own graphics card from a single program: a command line, an OpenAI-compatible API and a browser chat. The latest release is [0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0), dated 27 December 2026, and the repository had commits on 28 December. This review rests on the [repository](https://github.com/zolotukhin/zinc) and [documentation](https://zolotukhin.ai/zinc/docs/getting-started/), read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "ZINC review: free MIT engine with CLI, OpenAI-compatible API and browser chat, built for AMD Radeon on Linux, with GGUF models and a Mac preview.",
    "twitterDescription": "ZINC: one Zig binary with CLI, API and browser chat for local models on AMD Radeon. Free, MIT.",
    "audience": "Linux users with an AMD Radeon card who want a small local model server.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ZINC review",
    "targetKeywords": [
      "ZINC review",
      "ZINC inference engine",
      "AMD Radeon local LLM",
      "ROCm LLM server",
      "Zig LLM engine",
      "ZINC install"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Qwen 3.8 27B",
      "Qwen4 35B-A3B"
    ],
    "current_hardware_mentioned": [
      "AMD Radeon",
      "Linux",
      "Apple Silicon",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**ZINC is a free local model engine aimed first at AMD Radeon cards: one program gives you a terminal chat, an API and a web chat.** **Your prompts are processed on your own GPU.**",
    "quickAnswerTop": {
      "en": {
        "question": "Which hardware does ZINC run on?",
        "answer": "The main target is AMD RDNA4 on Linux with ROCm. The documentation also covers Vulkan for Intel Arc and older Radeon cards, a Metal preview on Apple Silicon and an experimental NVIDIA CUDA backend.",
        "bullets": [
          "Free, MIT-licensed, written in Zig.",
          "Loads GGUF models from a built-in catalog.",
          "OpenAI-compatible API for your other apps.",
          "Runs on Linux; Apple Silicon through a Metal preview."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install ZINC",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is ZINC?",
        "anchor": "what-is-zinc"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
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
            "text": "ZINC is a single-binary engine that serves local language models with a focus on AMD Radeon GPUs."
          },
          {
            "type": "plain-terms",
            "text": "It is the program that loads a model onto your graphics card and lets you chat with it or connect other apps."
          }
        ],
        "items": [
          "Maintenance: release 0.7.0 is dated 27 December 2026, so no stale-project warning applies.",
          "Updates: `zinc upgrade` moves to a newer version and can roll back.",
          "Platforms: ready-made archives for Linux x86_64; macOS runs from source or a preview build.",
          "Interfaces: terminal chat, browser chat on port 9090 and an API."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, documentation and source code at tag v0.7.0, read on 2 January 2027. Nothing was installed or benchmarked here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install ZINC",
        "content": "**Check your card against the hardware list and firewall the port before you start serving.**",
        "items": [
          "In the 0.7.0 source the server binds to every network interface, and we found no host setting or API key option; block the port from networks you do not trust.",
          "The documentation lists no tested catalog entries for RDNA3 and older cards or cards under 16 GB.",
          "The NVIDIA backend is marked experimental and source-only.",
          "Speed figures in the repository are the maker’s own and are not checked here.",
          "The macOS preview build is unsigned; no native Windows build is offered."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-zinc",
        "title": "What Is ZINC?",
        "content": [
          "**ZINC combines the engine, model downloader and chat server in one executable.** The maker publishes a terminal chat, a browser chat on port 9090 and an API under `/v1`.",
          "The maintainer is [Stepan Zolotukhin](https://github.com/zolotukhin), whose profile names Seattle in the United States."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**On Linux with a supported AMD card, download the installer, read it, then run it.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "1. Download the installer",
            "Details": "Command in the code box"
          },
          {
            "Item": "2. Install the ROCm build",
            "Details": "`ZINC_VERSION=v0.7.0 ZINC_BACKEND=rocm bash install.sh`"
          },
          {
            "Item": "Intel, macOS, NVIDIA, source",
            "Details": "[Install guide](https://zolotukhin.ai/zinc/docs/getting-started/)"
          },
          {
            "Item": "Website",
            "Details": "[zolotukhin.ai/zinc](https://zolotukhin.ai/zinc/)"
          },
          {
            "Item": "Source code",
            "Details": "[zolotukhin/zinc](https://github.com/zolotukhin/zinc), MIT"
          }
        ],
        "note": "The installer places the program under your home folder. The Vulkan build is chosen with `ZINC_BACKEND=vulkan`.",
        "codeBlock": "curl -fL https://github.com/zolotukhin/zinc/releases/download/v0.7.0/install.sh -o install.sh"
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the project documentation; none has been tested here.**",
        "items": [
          "**Model catalog:** `zinc model pull` downloads a listed GGUF model.",
          "**Chat:** `zinc chat` opens the browser chat and the API together.",
          "**API server:** `zinc serve` offers an OpenAI-compatible endpoint.",
          "**Upgrades:** `zinc upgrade` with rollback to the previous version.",
          "**Memory:** larger models can keep parts in system memory on some setups."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Inference runs on your own machine.** We found no telemetry statement in the material we read, either way.",
          "Because the server accepts connections from the network by default, other devices on the same network may reach it."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "The network behaviour was read from the source code, not observed on a running system."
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
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Lemonade](/power-local-llm/lemonade-review)",
            "Platforms": "Windows, Linux, macOS",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Open-source local server from AMD’s side, also on Windows"
          },
          {
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Broad platform support and a large model library"
          },
          {
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / Proprietary",
            "Key difference": "Desktop app with a graphical model manager"
          }
        ],
        "note": "Choose ZINC if you run Linux with a recent Radeon card and want one small program. These tools were not benchmarked against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What is the smallest model named?",
            "a": "The hardware page names Qwen 3.5 9B (Q4_K_M), a 5.7 GB download needing about 7 GiB at 4,096 tokens."
          },
          {
            "q": "Can other apps use it?",
            "a": "Yes, apps that speak the OpenAI API can point at the server."
          },
          {
            "q": "Is there a Windows version?",
            "a": "No native one; the NVIDIA notes mention Linux or WSL2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "ZINC suits Linux users with a supported Radeon card who like a compact server. Firewall its port, and choose another tool for Windows."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/zolotukhin/zinc), read 2 January 2027.",
          "[Release 0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0), read 2 January 2027.",
          "[Official site](https://zolotukhin.ai/zinc/), read 2 January 2027.",
          "[Documentation (getting started)](https://zolotukhin.ai/zinc/docs/getting-started/), read 2 January 2027.",
          "[Documentation (hardware requirements)](https://zolotukhin.ai/zinc/docs/hardware-requirements/), read 2 January 2027.",
          "[Documentation (API)](https://zolotukhin.ai/zinc/docs/api/), read 2 January 2027.",
          "[Repository and README (src/server/http.zig (v0.7.0))](https://github.com/zolotukhin/zinc/blob/v0.7.0/src/server/http.zig), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Lemonade Review](/power-local-llm/lemonade-review): local AI server for AMD and more.",
          "[Ollama Review](/power-local-llm/ollama-review): simple local model runner.",
          "[LM Studio Review](/power-local-llm/lm-studio-review): desktop app for local models.",
          "[Local LLM Runtimes and Engines Compared](/power-local-llm/local-llm-run-serve-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "ZINC Review: One Binary to Run Large Local Models on AMD Radeon",
      "description": "ZINC review: free MIT engine with CLI, OpenAI-compatible API and browser chat, built for AMD Radeon on Linux, with GGUF models and a Mac preview.",
      "url": "https://www.promptquorum.com/power-local-llm/zinc-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Linux users with an AMD Radeon card who want a small local model server."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "ZINC"
        },
        {
          "@type": "Thing",
          "name": "Local LLM inference"
        },
        {
          "@type": "Thing",
          "name": "GPU computing"
        },
        {
          "@type": "Thing",
          "name": "GGUF"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/zinc-review"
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
          "name": "ZINC Review",
          "item": "https://www.promptquorum.com/power-local-llm/zinc-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://github.com/zolotukhin/zinc",
    "nugget": {
      "angle": "one Zig binary that serves large models on AMD Radeon cards",
      "fact": "ZINC packs a command line, an OpenAI-compatible API and a browser chat into one program written in Zig, with a HIP/ROCm backend for AMD RDNA4 cards.",
      "sourceUrl": "https://github.com/zolotukhin/zinc",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/zinc-review-hero-de.webp",
    "title": "ZINC im Test: Ein Programm für große lokale Modelle auf AMD Radeon",
    "seoTitle": "ZINC Test: Lokale LLM-Engine für AMD-Radeon-Karten",
    "intro": "ZINC ist eine kostenlose Engine unter MIT-Lizenz, die Sprachmodelle mit einem einzigen Programm auf Ihrer Grafikkarte ausführt: Kommandozeile, OpenAI-kompatible API und Browser-Chat. Die neueste Version ist [0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0) vom 27. Dezember 2026, im Repository gab es noch am 28. Dezember Commits. Grundlage sind [Repository](https://github.com/zolotukhin/zinc) und [Dokumentation](https://zolotukhin.ai/zinc/docs/getting-started/), gelesen am 2. Januar 2027; PromptQuorum hat ZINC weder installiert noch getestet.",
    "metaDescription": "ZINC im Überblick: kostenlose MIT-Engine mit CLI, OpenAI-kompatibler API und Browser-Chat, für AMD Radeon unter Linux, mit GGUF-Modellen und Mac-Vorschau.",
    "twitterDescription": "ZINC: ein Zig-Programm mit CLI, API und Browser-Chat für lokale Modelle auf AMD Radeon. Kostenlos, MIT.",
    "audience": "Linux-Nutzer mit AMD-Radeon-Karte, die einen schlanken lokalen Modellserver wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ZINC Test",
    "targetKeywords": [
      "ZINC Test",
      "ZINC Inference Engine",
      "AMD Radeon lokales LLM",
      "ROCm LLM Server",
      "Zig LLM Engine",
      "ZINC installieren"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Qwen 3.8 27B",
      "Qwen4 35B-A3B"
    ],
    "current_hardware_mentioned": [
      "AMD Radeon",
      "Linux",
      "Apple Silicon",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**ZINC ist eine kostenlose Engine für lokale Modelle, die vor allem auf AMD-Radeon-Karten zielt: ein Programm für Terminal-Chat, API und Web-Chat.** **Ihre Eingaben verarbeitet die eigene Grafikkarte.**",
    "quickAnswerTop": {
      "de": {
        "question": "Auf welcher Hardware läuft ZINC?",
        "answer": "Hauptziel ist AMD RDNA4 unter Linux mit ROCm. Die Dokumentation beschreibt außerdem Vulkan für Intel Arc und ältere Radeon-Karten, eine Metal-Vorschau für Apple Silicon und ein experimentelles CUDA-Backend für NVIDIA.",
        "bullets": [
          "Kostenlos, MIT-Lizenz, in Zig geschrieben.",
          "Lädt GGUF-Modelle aus einem eingebauten Katalog.",
          "OpenAI-kompatible API für andere Programme.",
          "Läuft unter Linux; auf Apple Silicon per Metal-Vorschau."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von ZINC",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist ZINC?",
        "anchor": "what-is-zinc"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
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
        "label": "Konkurrenten und Alternativen",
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
            "text": "ZINC ist eine Engine in einer einzigen Datei, die lokale Sprachmodelle bereitstellt, mit Schwerpunkt auf AMD-Radeon-Karten."
          },
          {
            "type": "plain-terms",
            "text": "Es ist das Programm, das ein Modell auf Ihre Grafikkarte lädt, damit Sie chatten oder andere Apps verbinden können."
          }
        ],
        "items": [
          "Pflege: Version 0.7.0 stammt vom 27. Dezember 2026, ein Hinweis auf ein ruhendes Projekt ist nicht nötig.",
          "Updates: `zinc upgrade` holt neue Versionen und kann zurückrollen.",
          "Plattformen: fertige Archive für Linux x86_64; macOS per Quellcode-Build oder Vorschau.",
          "Oberflächen: Terminal-Chat, Browser-Chat auf Port 9090 und eine API."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Dokumentation und der Quellcode zum Tag v0.7.0, gelesen am 2. Januar 2027. Hier wurde nichts installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von ZINC",
        "content": "**Gleichen Sie Ihre Karte mit der Hardwareliste ab und schirmen Sie den Port ab, bevor Sie den Server starten.**",
        "items": [
          "Im Quellcode von 0.7.0 bindet sich der Server an alle Netzwerkschnittstellen; eine Host-Einstellung oder einen API-Schlüssel fanden wir nicht. Sperren Sie den Port für fremde Netze.",
          "Für RDNA3 und ältere Karten sowie Karten unter 16 GB nennt die Dokumentation keine getesteten Katalogeinträge.",
          "Das NVIDIA-Backend ist als experimentell gekennzeichnet und nur als Quellcode verfügbar.",
          "Die Geschwindigkeitsangaben im Repository stammen vom Entwickler und wurden hier nicht geprüft.",
          "Die macOS-Vorschau ist unsigniert; eine native Windows-Version gibt es nicht."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-zinc",
        "title": "Was ist ZINC?",
        "content": [
          "**ZINC vereint Engine, Modell-Downloader und Chat-Server in einer ausführbaren Datei.** Laut Entwickler gibt es einen Terminal-Chat, einen Browser-Chat auf Port 9090 und eine API unter `/v1`.",
          "Gepflegt wird es von [Stepan Zolotukhin](https://github.com/zolotukhin), dessen Profil Seattle in den USA nennt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Unter Linux mit unterstützter AMD-Karte: Installationsskript laden, lesen, dann ausführen.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "1. Installer laden",
            "Angaben": "Befehl im Codefeld"
          },
          {
            "Punkt": "2. ROCm-Version installieren",
            "Angaben": "`ZINC_VERSION=v0.7.0 ZINC_BACKEND=rocm bash install.sh`"
          },
          {
            "Punkt": "Intel, macOS, NVIDIA, Quellcode",
            "Angaben": "[Installationsanleitung](https://zolotukhin.ai/zinc/docs/getting-started/)"
          },
          {
            "Punkt": "Website",
            "Angaben": "[zolotukhin.ai/zinc](https://zolotukhin.ai/zinc/)"
          },
          {
            "Punkt": "Quelltext",
            "Angaben": "[zolotukhin/zinc](https://github.com/zolotukhin/zinc), MIT"
          }
        ],
        "note": "Der Installer legt das Programm in Ihrem Benutzerordner ab. Die Vulkan-Variante wählen Sie mit `ZINC_BACKEND=vulkan`.",
        "codeBlock": "curl -fL https://github.com/zolotukhin/zinc/releases/download/v0.7.0/install.sh -o install.sh"
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der Projektdokumentation; keine wurde hier getestet.**",
        "items": [
          "**Modellkatalog:** `zinc model pull` lädt ein gelistetes GGUF-Modell.",
          "**Chat:** `zinc chat` startet Browser-Chat und API zusammen.",
          "**API-Server:** `zinc serve` bietet einen OpenAI-kompatiblen Endpunkt.",
          "**Updates:** `zinc upgrade` mit Rückkehr zur Vorversion.",
          "**Speicher:** Größere Modelle können auf manchen Systemen Teile in den Arbeitsspeicher auslagern."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Berechnung läuft auf Ihrem Rechner.** In den gelesenen Unterlagen fanden wir keine Aussage zur Telemetrie, weder so noch so.",
          "Da der Server standardmäßig Verbindungen aus dem Netz annimmt, können andere Geräte im selben Netz ihn erreichen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das Netzwerkverhalten wurde aus dem Quellcode gelesen, nicht am laufenden System beobachtet."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Lemonade](/de/power-local-llm/lemonade-review)",
            "Plattformen": "Windows, Linux, macOS",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Quelloffener lokaler Server aus dem AMD-Umfeld, auch für Windows"
          },
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Breite Plattformunterstützung und große Modellbibliothek"
          },
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Proprietary",
            "Wichtigster Unterschied": "Desktop-App mit grafischer Modellverwaltung"
          }
        ],
        "note": "Wählen Sie ZINC, wenn Sie Linux mit aktueller Radeon-Karte nutzen und ein kleines Programm wollen. Die Werkzeuge wurden nicht gegeneinander gemessen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welches ist das kleinste genannte Modell?",
            "a": "Die Hardwareseite nennt Qwen 3.5 9B (Q4_K_M): 5,7 GB Download, rund 7 GiB Speicher bei 4.096 Tokens."
          },
          {
            "q": "Können andere Programme darauf zugreifen?",
            "a": "Ja, alles, was die OpenAI-API spricht, kann den Server nutzen."
          },
          {
            "q": "Gibt es eine Windows-Version?",
            "a": "Keine native; die NVIDIA-Hinweise nennen Linux oder WSL2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "ZINC passt zu Linux-Nutzern mit unterstützter Radeon-Karte, die einen kompakten Server mögen. Sichern Sie den Port ab; für Windows wählen Sie ein anderes Werkzeug."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/zolotukhin/zinc), gelesen am 2. Januar 2027.",
          "[Version 0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0), gelesen am 2. Januar 2027.",
          "[Offizielle Website](https://zolotukhin.ai/zinc/), gelesen am 2. Januar 2027.",
          "[Dokumentation (getting started)](https://zolotukhin.ai/zinc/docs/getting-started/), gelesen am 2. Januar 2027.",
          "[Dokumentation (hardware requirements)](https://zolotukhin.ai/zinc/docs/hardware-requirements/), gelesen am 2. Januar 2027.",
          "[Dokumentation (API)](https://zolotukhin.ai/zinc/docs/api/), gelesen am 2. Januar 2027.",
          "[Repository und README (src/server/http.zig (v0.7.0))](https://github.com/zolotukhin/zinc/blob/v0.7.0/src/server/http.zig), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lemonade im Test](/de/power-local-llm/lemonade-review): lokaler KI-Server für AMD und mehr.",
          "[Ollama im Test](/de/power-local-llm/ollama-review): einfacher Runner für lokale Modelle.",
          "[LM Studio im Test](/de/power-local-llm/lm-studio-review): Desktop-App für lokale Modelle.",
          "[Lokale LLM-Laufzeiten und Engines im Vergleich](/de/power-local-llm/local-llm-run-serve-compared): die Vergleichstabelle.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der ganze Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://github.com/zolotukhin/zinc",
    "nugget": {
      "angle": "one Zig binary that serves large models on AMD Radeon cards",
      "fact": "ZINC packs a command line, an OpenAI-compatible API and a browser chat into one program written in Zig, with a HIP/ROCm backend for AMD RDNA4 cards.",
      "sourceUrl": "https://github.com/zolotukhin/zinc",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/zinc-review-hero-fr.webp",
    "title": "Test de ZINC : un seul programme pour de gros modèles sur AMD Radeon",
    "seoTitle": "Test ZINC : moteur LLM local pour GPU AMD Radeon",
    "intro": "ZINC est un moteur gratuit sous licence MIT qui fait tourner des modèles de langage sur votre carte graphique avec un seul programme : ligne de commande, API compatible OpenAI et discussion dans le navigateur. La dernière version est la [0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0), du 27 décembre 2026, et le dépôt comptait encore des commits le 28. Cet article repose sur le [dépôt](https://github.com/zolotukhin/zinc) et la [documentation](https://zolotukhin.ai/zinc/docs/getting-started/), lus le 2 janvier 2027 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "ZINC : moteur MIT gratuit avec CLI, API compatible OpenAI et discussion web, pensé pour AMD Radeon sous Linux, avec modèles GGUF et aperçu Mac.",
    "twitterDescription": "ZINC : un binaire Zig avec CLI, API et discussion web pour des modèles locaux sur AMD Radeon. Gratuit, MIT.",
    "audience": "Utilisateurs Linux avec une carte AMD Radeon qui veulent un petit serveur de modèles local.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test ZINC",
    "targetKeywords": [
      "test ZINC",
      "moteur d’inférence ZINC",
      "LLM local AMD Radeon",
      "serveur LLM ROCm",
      "moteur LLM Zig",
      "installer ZINC"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Qwen 3.8 27B",
      "Qwen4 35B-A3B"
    ],
    "current_hardware_mentioned": [
      "AMD Radeon",
      "Linux",
      "Apple Silicon",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**ZINC est un moteur gratuit de modèles locaux destiné d’abord aux cartes AMD Radeon : un programme pour discuter au terminal, via une API ou dans le navigateur.** **Vos demandes sont traitées par votre propre GPU.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Sur quel matériel ZINC fonctionne-t-il ?",
        "answer": "La cible principale est AMD RDNA4 sous Linux avec ROCm. La documentation couvre aussi Vulkan pour Intel Arc et les Radeon plus anciennes, un aperçu Metal sur Apple Silicon et un backend CUDA NVIDIA expérimental.",
        "bullets": [
          "Gratuit, licence MIT, écrit en Zig.",
          "Charge des modèles GGUF depuis un catalogue intégré.",
          "API compatible OpenAI pour vos autres logiciels.",
          "Fonctionne sous Linux ; Apple Silicon via un aperçu Metal."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer ZINC",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que ZINC ?",
        "anchor": "what-is-zinc"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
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
        "label": "Concurrents et alternatives",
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
            "text": "ZINC est un moteur en un seul binaire qui sert des modèles de langage locaux, surtout sur GPU AMD Radeon."
          },
          {
            "type": "plain-terms",
            "text": "C’est le programme qui charge un modèle sur votre carte graphique pour discuter avec lui ou y connecter d’autres applications."
          }
        ],
        "items": [
          "Maintenance : la version 0.7.0 date du 27 décembre 2026, aucun avertissement de projet inactif n’est nécessaire.",
          "Mises à jour : `zinc upgrade` installe la suivante et permet de revenir en arrière.",
          "Plateformes : archives prêtes pour Linux x86_64 ; macOS via les sources ou un aperçu.",
          "Interfaces : terminal, navigateur sur le port 9090 et API."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, la documentation et le code au tag v0.7.0, lus le 2 janvier 2027. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer ZINC",
        "content": "**Vérifiez que votre carte figure dans la liste et filtrez le port avant de lancer le serveur.**",
        "items": [
          "Dans le code de la 0.7.0, le serveur se lie à toutes les interfaces réseau et nous n’avons trouvé ni réglage d’hôte ni clé d’API ; bloquez le port pour les réseaux non fiables.",
          "La documentation ne liste aucune entrée de catalogue testée pour RDNA3 et antérieures ni pour les cartes de moins de 16 Go.",
          "Le backend NVIDIA est qualifié d’expérimental et se compile depuis les sources.",
          "Les chiffres de vitesse du dépôt sont ceux de l’auteur et n’ont pas été vérifiés ici.",
          "L’aperçu macOS n’est pas signé ; aucune version Windows native n’est proposée."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-zinc",
        "title": "Qu’est-ce que ZINC ?",
        "content": [
          "**ZINC réunit le moteur, le téléchargement des modèles et le serveur de discussion dans un seul exécutable.** L’auteur propose une discussion au terminal, une interface web sur le port 9090 et une API sous `/v1`.",
          "Le mainteneur est [Stepan Zolotukhin](https://github.com/zolotukhin), dont le profil indique Seattle, aux États-Unis."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**Sous Linux avec une carte AMD prise en charge : téléchargez l’installateur, lisez-le, puis lancez-le.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "1. Télécharger l’installateur",
            "Détails": "Commande dans le bloc de code"
          },
          {
            "Élément": "2. Installer la version ROCm",
            "Détails": "`ZINC_VERSION=v0.7.0 ZINC_BACKEND=rocm bash install.sh`"
          },
          {
            "Élément": "Intel, macOS, NVIDIA, sources",
            "Détails": "[Guide d’installation](https://zolotukhin.ai/zinc/docs/getting-started/)"
          },
          {
            "Élément": "Site web",
            "Détails": "[zolotukhin.ai/zinc](https://zolotukhin.ai/zinc/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[zolotukhin/zinc](https://github.com/zolotukhin/zinc), MIT"
          }
        ],
        "note": "L’installateur place le programme dans votre dossier personnel. La version Vulkan se choisit avec `ZINC_BACKEND=vulkan`.",
        "codeBlock": "curl -fL https://github.com/zolotukhin/zinc/releases/download/v0.7.0/install.sh -o install.sh"
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent de la documentation du projet ; aucune n’a été testée ici.**",
        "items": [
          "**Catalogue :** `zinc model pull` télécharge un modèle GGUF répertorié.",
          "**Discussion :** `zinc chat` ouvre l’interface web et l’API ensemble.",
          "**Serveur :** `zinc serve` propose un point d’accès compatible OpenAI.",
          "**Mises à jour :** `zinc upgrade` avec retour à la version précédente.",
          "**Mémoire :** de gros modèles peuvent garder une partie en mémoire système sur certaines configurations."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le calcul se fait sur votre machine.** Dans les documents lus, nous n’avons trouvé aucune déclaration sur la télémétrie, dans un sens ou dans l’autre.",
          "Comme le serveur accepte par défaut les connexions du réseau, d’autres appareils peuvent l’atteindre."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce comportement réseau a été lu dans le code source, non observé sur un système en marche."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Lemonade](/fr/power-local-llm/lemonade-review)",
            "Plateformes": "Windows, Linux, macOS",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Serveur local open source lié à AMD, aussi sous Windows"
          },
          {
            "Application": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Large choix de plateformes et grande bibliothèque de modèles"
          },
          {
            "Application": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / Proprietary",
            "Différence principale": "Application de bureau avec gestion graphique des modèles"
          }
        ],
        "note": "Choisissez ZINC avec Linux et une Radeon récente si vous voulez un petit programme. Ces outils n’ont pas été comparés par mesure."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quel est le plus petit modèle cité ?",
            "a": "La page matériel cite Qwen 3.5 9B (Q4_K_M) : 5,7 Go à télécharger, environ 7 Gio à 4 096 tokens."
          },
          {
            "q": "D’autres logiciels peuvent-ils l’utiliser ?",
            "a": "Oui, tout logiciel compatible avec l’API OpenAI peut pointer vers le serveur."
          },
          {
            "q": "Existe-t-il une version Windows ?",
            "a": "Pas de version native ; les notes NVIDIA évoquent Linux ou WSL2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "ZINC convient aux utilisateurs Linux avec une Radeon prise en charge qui aiment les serveurs compacts. Filtrez son port ; sous Windows, prenez un autre outil."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/zolotukhin/zinc), consulté le 2 janvier 2027.",
          "[Version 0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0), consulté le 2 janvier 2027.",
          "[Site officiel](https://zolotukhin.ai/zinc/), consulté le 2 janvier 2027.",
          "[Documentation (getting started)](https://zolotukhin.ai/zinc/docs/getting-started/), consulté le 2 janvier 2027.",
          "[Documentation (hardware requirements)](https://zolotukhin.ai/zinc/docs/hardware-requirements/), consulté le 2 janvier 2027.",
          "[Documentation (API)](https://zolotukhin.ai/zinc/docs/api/), consulté le 2 janvier 2027.",
          "[Dépôt et README (src/server/http.zig (v0.7.0))](https://github.com/zolotukhin/zinc/blob/v0.7.0/src/server/http.zig), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Lemonade](/fr/power-local-llm/lemonade-review): serveur d’IA local pour AMD et au-delà.",
          "[Test de Ollama](/fr/power-local-llm/ollama-review): lanceur simple de modèles locaux.",
          "[Test de LM Studio](/fr/power-local-llm/lm-studio-review): application de bureau pour modèles locaux.",
          "[Moteurs et runtimes LLM locaux comparés](/fr/power-local-llm/local-llm-run-serve-compared): le tableau de la catégorie.",
          "[Annuaire des logiciels d’IA locale](/fr/directory): le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://github.com/zolotukhin/zinc",
    "nugget": {
      "angle": "one Zig binary that serves large models on AMD Radeon cards",
      "fact": "ZINC packs a command line, an OpenAI-compatible API and a browser chat into one program written in Zig, with a HIP/ROCm backend for AMD RDNA4 cards.",
      "sourceUrl": "https://github.com/zolotukhin/zinc",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/zinc-review-hero-es.webp",
    "title": "Análisis de ZINC: un solo programa para modelos grandes en AMD Radeon",
    "seoTitle": "ZINC análisis: motor LLM local para GPU AMD Radeon",
    "intro": "ZINC es un motor gratuito con licencia MIT que ejecuta modelos de lenguaje en tu tarjeta gráfica con un único programa: línea de comandos, API compatible con OpenAI y chat en el navegador. La versión más reciente es la [0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0), del 27 de diciembre de 2026, y el repositorio tenía cambios el 28. Este análisis se basa en el [repositorio](https://github.com/zolotukhin/zinc) y la [documentación](https://zolotukhin.ai/zinc/docs/getting-started/), leídos el 2 de enero de 2027; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "ZINC: motor MIT gratuito con CLI, API compatible con OpenAI y chat web, pensado para AMD Radeon en Linux, con modelos GGUF y vista previa en Mac.",
    "twitterDescription": "ZINC: un binario Zig con CLI, API y chat web para modelos locales en AMD Radeon. Gratis, MIT.",
    "audience": "Usuarios de Linux con tarjeta AMD Radeon que quieren un servidor de modelos local y ligero.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ZINC análisis",
    "targetKeywords": [
      "ZINC análisis",
      "motor de inferencia ZINC",
      "LLM local AMD Radeon",
      "servidor LLM ROCm",
      "motor LLM en Zig",
      "instalar ZINC"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Qwen 3.8 27B",
      "Qwen4 35B-A3B"
    ],
    "current_hardware_mentioned": [
      "AMD Radeon",
      "Linux",
      "Apple Silicon",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**ZINC es un motor gratuito de modelos locales pensado ante todo para tarjetas AMD Radeon: un programa con chat de terminal, API y chat web.** **Tus peticiones se procesan en tu propia GPU.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿En qué hardware funciona ZINC?",
        "answer": "El objetivo principal es AMD RDNA4 en Linux con ROCm. La documentación también cubre Vulkan para Intel Arc y Radeon antiguas, una vista previa Metal en Apple Silicon y un backend CUDA de NVIDIA experimental.",
        "bullets": [
          "Gratuito, licencia MIT, escrito en Zig.",
          "Carga modelos GGUF desde un catálogo integrado.",
          "API compatible con OpenAI para otras apps.",
          "Funciona en Linux; en Apple Silicon con una vista previa Metal."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar ZINC",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es ZINC?",
        "anchor": "what-is-zinc"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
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
        "label": "Competidores y alternativas",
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
            "text": "ZINC es un motor en un solo binario que sirve modelos de lenguaje locales, con el foco en GPU AMD Radeon."
          },
          {
            "type": "plain-terms",
            "text": "Es el programa que carga un modelo en tu tarjeta gráfica para chatear o conectar otras apps."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.7.0 es del 27 de diciembre de 2026, así que no hace falta avisar de proyecto parado.",
          "Actualizaciones: `zinc upgrade` instala la nueva y permite volver atrás.",
          "Plataformas: archivos listos para Linux x86_64; en macOS, desde el código o una vista previa.",
          "Interfaces: chat de terminal, chat web en el puerto 9090 y una API."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, la documentación y el código en la etiqueta v0.7.0, leídos el 2 de enero de 2027. Aquí no se instaló ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar ZINC",
        "content": "**Comprueba tu tarjeta en la lista de hardware y filtra el puerto antes de servir.**",
        "items": [
          "En el código de la 0.7.0 el servidor se enlaza a todas las interfaces de red y no encontramos opción de host ni clave de API; bloquea el puerto en redes que no sean de confianza.",
          "La documentación no lista entradas de catálogo probadas para RDNA3 y anteriores ni tarjetas de menos de 16 GB.",
          "El backend de NVIDIA figura como experimental y solo desde el código fuente.",
          "Las cifras de velocidad del repositorio son del autor y no se han comprobado aquí.",
          "La vista previa para macOS no está firmada; no hay versión nativa para Windows."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-zinc",
        "title": "¿Qué es ZINC?",
        "content": [
          "**ZINC reúne motor, descarga de modelos y servidor de chat en un solo ejecutable.** El autor ofrece chat en terminal, chat web en el puerto 9090 y una API en `/v1`.",
          "Lo mantiene [Stepan Zolotukhin](https://github.com/zolotukhin), cuyo perfil indica Seattle, Estados Unidos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": "**En Linux con una tarjeta AMD compatible: descarga el instalador, léelo y ejecútalo.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "1. Descargar el instalador",
            "Detalles": "Comando en el bloque de código"
          },
          {
            "Elemento": "2. Instalar la versión ROCm",
            "Detalles": "`ZINC_VERSION=v0.7.0 ZINC_BACKEND=rocm bash install.sh`"
          },
          {
            "Elemento": "Intel, macOS, NVIDIA, código",
            "Detalles": "[Guía de instalación](https://zolotukhin.ai/zinc/docs/getting-started/)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[zolotukhin.ai/zinc](https://zolotukhin.ai/zinc/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[zolotukhin/zinc](https://github.com/zolotukhin/zinc), MIT"
          }
        ],
        "note": "El instalador coloca el programa en tu carpeta personal. La variante Vulkan se elige con `ZINC_BACKEND=vulkan`.",
        "codeBlock": "curl -fL https://github.com/zolotukhin/zinc/releases/download/v0.7.0/install.sh -o install.sh"
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de la documentación del proyecto; ninguna se ha probado aquí.**",
        "items": [
          "**Catálogo:** `zinc model pull` descarga un modelo GGUF de la lista.",
          "**Chat:** `zinc chat` abre el chat web y la API a la vez.",
          "**Servidor:** `zinc serve` ofrece un punto de acceso compatible con OpenAI.",
          "**Actualizaciones:** `zinc upgrade` con vuelta a la versión anterior.",
          "**Memoria:** modelos grandes pueden dejar partes en la memoria del sistema en algunos equipos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El cálculo ocurre en tu equipo.** En el material leído no encontramos ninguna declaración sobre telemetría, ni en un sentido ni en otro.",
          "Como el servidor acepta por defecto conexiones de la red, otros equipos de la misma red pueden llegar a él."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este comportamiento de red se leyó en el código fuente, no se observó en un sistema en marcha."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Lemonade](/es/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, Linux, macOS",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Servidor local abierto vinculado a AMD, también en Windows"
          },
          {
            "Aplicación": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Muchas plataformas y gran biblioteca de modelos"
          },
          {
            "Aplicación": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / Proprietary",
            "Diferencia principal": "App de escritorio con gestor gráfico de modelos"
          }
        ],
        "note": "Elige ZINC si usas Linux con una Radeon reciente y quieres un programa pequeño. Estas herramientas no se han comparado con mediciones."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cuál es el modelo más pequeño citado?",
            "a": "La página de hardware cita Qwen 3.5 9B (Q4_K_M): 5,7 GB de descarga y unos 7 GiB con 4096 tokens."
          },
          {
            "q": "¿Pueden usarlo otras apps?",
            "a": "Sí, cualquier app que hable la API de OpenAI puede apuntar al servidor."
          },
          {
            "q": "¿Hay versión para Windows?",
            "a": "No hay nativa; las notas de NVIDIA mencionan Linux o WSL2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "ZINC encaja con usuarios de Linux con Radeon compatible que valoran un servidor compacto. Filtra su puerto; en Windows elige otra herramienta."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/zolotukhin/zinc), consultado el 2 de enero de 2027.",
          "[Versión 0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0), consultado el 2 de enero de 2027.",
          "[Sitio oficial](https://zolotukhin.ai/zinc/), consultado el 2 de enero de 2027.",
          "[Documentación (getting started)](https://zolotukhin.ai/zinc/docs/getting-started/), consultado el 2 de enero de 2027.",
          "[Documentación (hardware requirements)](https://zolotukhin.ai/zinc/docs/hardware-requirements/), consultado el 2 de enero de 2027.",
          "[Documentación (API)](https://zolotukhin.ai/zinc/docs/api/), consultado el 2 de enero de 2027.",
          "[Repositorio y README (src/server/http.zig (v0.7.0))](https://github.com/zolotukhin/zinc/blob/v0.7.0/src/server/http.zig), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Lemonade](/es/power-local-llm/lemonade-review): servidor de IA local para AMD y más.",
          "[Análisis de Ollama](/es/power-local-llm/ollama-review): ejecutor sencillo de modelos locales.",
          "[Análisis de LM Studio](/es/power-local-llm/lm-studio-review): app de escritorio para modelos locales.",
          "[Comparativa de motores y entornos LLM locales](/es/power-local-llm/local-llm-run-serve-compared): la tabla de la categoría.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://github.com/zolotukhin/zinc",
    "nugget": {
      "angle": "one Zig binary that serves large models on AMD Radeon cards",
      "fact": "ZINC packs a command line, an OpenAI-compatible API and a browser chat into one program written in Zig, with a HIP/ROCm backend for AMD RDNA4 cards.",
      "sourceUrl": "https://github.com/zolotukhin/zinc",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/zinc-review-hero-pt.webp",
    "title": "Análise do ZINC: um único programa para modelos grandes em AMD Radeon",
    "seoTitle": "ZINC análise: motor de LLM local para AMD Radeon",
    "intro": "O ZINC é um motor gratuito com licença MIT que executa modelos de linguagem na sua placa de vídeo com um único programa: linha de comando, API compatível com OpenAI e chat no navegador. A versão mais recente é a [0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0), de 27 de dezembro de 2026, e o repositório ainda teve commits no dia 28. Esta análise se baseia no [repositório](https://github.com/zolotukhin/zinc) e na [documentação](https://zolotukhin.ai/zinc/docs/getting-started/), lidos em 2 de janeiro de 2027; o PromptQuorum não o instalou nem testou.",
    "metaDescription": "ZINC: motor MIT gratuito com CLI, API compatível com OpenAI e chat web, feito para AMD Radeon no Linux, com modelos GGUF e uma prévia para Mac.",
    "twitterDescription": "ZINC: um binário em Zig com CLI, API e chat web para modelos locais em AMD Radeon. Grátis, MIT.",
    "audience": "Usuários de Linux com placa AMD Radeon que querem um servidor de modelos local e enxuto.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ZINC análise",
    "targetKeywords": [
      "ZINC análise",
      "motor de inferência ZINC",
      "LLM local AMD Radeon",
      "servidor LLM ROCm",
      "motor LLM em Zig",
      "instalar ZINC"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Qwen 3.8 27B",
      "Qwen4 35B-A3B"
    ],
    "current_hardware_mentioned": [
      "AMD Radeon",
      "Linux",
      "Apple Silicon",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**O ZINC é um motor gratuito de modelos locais voltado antes de tudo para placas AMD Radeon: um programa com chat no terminal, API e chat web.** **Seus pedidos são processados na sua própria GPU.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Em qual hardware o ZINC roda?",
        "answer": "O alvo principal é AMD RDNA4 no Linux com ROCm. A documentação também cobre Vulkan para Intel Arc e Radeons antigas, uma prévia Metal no Apple Silicon e um backend CUDA da NVIDIA experimental.",
        "bullets": [
          "Gratuito, licença MIT, escrito em Zig.",
          "Carrega modelos GGUF de um catálogo embutido.",
          "API compatível com OpenAI para outros apps.",
          "Roda no Linux; no Apple Silicon por uma prévia Metal."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o ZINC",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o ZINC?",
        "anchor": "what-is-zinc"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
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
        "label": "Concorrentes e alternativas",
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
        "label": "Leitura relacionada",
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
            "text": "O ZINC é um motor em um único binário que serve modelos de linguagem locais, com foco em GPUs AMD Radeon."
          },
          {
            "type": "plain-terms",
            "text": "É o programa que carrega um modelo na sua placa de vídeo para conversar ou conectar outros apps."
          }
        ],
        "items": [
          "Manutenção: a versão 0.7.0 é de 27 de dezembro de 2026, então não há aviso de projeto parado.",
          "Atualizações: `zinc upgrade` instala a nova e permite voltar atrás.",
          "Plataformas: pacotes prontos para Linux x86_64; no macOS, pelo código ou uma prévia.",
          "Interfaces: chat no terminal, chat web na porta 9090 e uma API."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório, na documentação e no código da tag v0.7.0, lidos em 2 de janeiro de 2027. Nada foi instalado ou medido aqui."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o ZINC",
        "content": "**Confira sua placa na lista de hardware e filtre a porta antes de servir.**",
        "items": [
          "No código da 0.7.0 o servidor se liga a todas as interfaces de rede e não encontramos opção de host nem chave de API; bloqueie a porta em redes não confiáveis.",
          "A documentação não lista entradas de catálogo testadas para RDNA3 e anteriores nem para placas com menos de 16 GB.",
          "O backend da NVIDIA é marcado como experimental e só a partir do código-fonte.",
          "Os números de velocidade do repositório são do autor e não foram verificados aqui.",
          "A prévia para macOS não é assinada; não há versão nativa para Windows."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-zinc",
        "title": "O que é o ZINC?",
        "content": [
          "**O ZINC junta motor, download de modelos e servidor de chat em um só executável.** O autor oferece chat no terminal, chat web na porta 9090 e uma API em `/v1`.",
          "É mantido por [Stepan Zolotukhin](https://github.com/zolotukhin), cujo perfil indica Seattle, nos Estados Unidos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**No Linux com uma placa AMD compatível: baixe o instalador, leia e depois execute.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "1. Baixar o instalador",
            "Detalhes": "Comando no bloco de código"
          },
          {
            "Item": "2. Instalar a versão ROCm",
            "Detalhes": "`ZINC_VERSION=v0.7.0 ZINC_BACKEND=rocm bash install.sh`"
          },
          {
            "Item": "Intel, macOS, NVIDIA, código",
            "Detalhes": "[Guia de instalação](https://zolotukhin.ai/zinc/docs/getting-started/)"
          },
          {
            "Item": "Site",
            "Detalhes": "[zolotukhin.ai/zinc](https://zolotukhin.ai/zinc/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[zolotukhin/zinc](https://github.com/zolotukhin/zinc), MIT"
          }
        ],
        "note": "O instalador coloca o programa na sua pasta pessoal. A variante Vulkan é escolhida com `ZINC_BACKEND=vulkan`.",
        "codeBlock": "curl -fL https://github.com/zolotukhin/zinc/releases/download/v0.7.0/install.sh -o install.sh"
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm da documentação do projeto; nenhum foi testado aqui.**",
        "items": [
          "**Catálogo:** `zinc model pull` baixa um modelo GGUF listado.",
          "**Chat:** `zinc chat` abre o chat web e a API juntos.",
          "**Servidor:** `zinc serve` oferece um endpoint compatível com OpenAI.",
          "**Atualizações:** `zinc upgrade` com retorno à versão anterior.",
          "**Memória:** modelos maiores podem manter partes na memória do sistema em algumas configurações."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O cálculo acontece na sua máquina.** No material lido não encontramos nenhuma declaração sobre telemetria, nem num sentido nem no outro.",
          "Como o servidor aceita conexões da rede por padrão, outros aparelhos na mesma rede podem alcançá-lo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esse comportamento de rede foi lido no código-fonte, não observado num sistema em execução."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Lemonade](/pt/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, Linux, macOS",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Servidor local aberto ligado à AMD, também no Windows"
          },
          {
            "Aplicativo": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Muitas plataformas e grande biblioteca de modelos"
          },
          {
            "Aplicativo": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / Proprietary",
            "Principal diferença": "App de desktop com gerenciador gráfico de modelos"
          }
        ],
        "note": "Escolha o ZINC se usa Linux com uma Radeon recente e quer um programa pequeno. Essas ferramentas não foram comparadas por medição."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Qual é o menor modelo citado?",
            "a": "A página de hardware cita o Qwen 3.5 9B (Q4_K_M): download de 5,7 GB e cerca de 7 GiB com 4096 tokens."
          },
          {
            "q": "Outros apps podem usá-lo?",
            "a": "Sim, qualquer app que fale a API da OpenAI pode apontar para o servidor."
          },
          {
            "q": "Existe versão para Windows?",
            "a": "Não há nativa; as notas da NVIDIA citam Linux ou WSL2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O ZINC combina com usuários de Linux com Radeon compatível que gostam de um servidor compacto. Filtre a porta; no Windows, escolha outra ferramenta."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/zolotukhin/zinc), consultado em 2 de janeiro de 2027.",
          "[Versão 0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0), consultado em 2 de janeiro de 2027.",
          "[Site oficial](https://zolotukhin.ai/zinc/), consultado em 2 de janeiro de 2027.",
          "[Documentação (getting started)](https://zolotukhin.ai/zinc/docs/getting-started/), consultado em 2 de janeiro de 2027.",
          "[Documentação (hardware requirements)](https://zolotukhin.ai/zinc/docs/hardware-requirements/), consultado em 2 de janeiro de 2027.",
          "[Documentação (API)](https://zolotukhin.ai/zinc/docs/api/), consultado em 2 de janeiro de 2027.",
          "[Repositório e README (src/server/http.zig (v0.7.0))](https://github.com/zolotukhin/zinc/blob/v0.7.0/src/server/http.zig), consultado em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Lemonade](/pt/power-local-llm/lemonade-review): servidor de IA local para AMD e mais.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review): executor simples de modelos locais.",
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review): app de desktop para modelos locais.",
          "[Motores e runtimes de LLM local comparados](/pt/power-local-llm/local-llm-run-serve-compared): a tabela da categoria.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://github.com/zolotukhin/zinc",
    "nugget": {
      "angle": "one Zig binary that serves large models on AMD Radeon cards",
      "fact": "ZINC packs a command line, an OpenAI-compatible API and a browser chat into one program written in Zig, with a HIP/ROCm backend for AMD RDNA4 cards.",
      "sourceUrl": "https://github.com/zolotukhin/zinc",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/zinc-review-hero-ja.webp",
    "title": "ZINCレビュー：AMD Radeonで大型ローカルモデルを動かす",
    "seoTitle": "ZINCレビュー：Radeon向けローカルLLMエンジン",
    "intro": "ZINCは、1つのプログラムでグラフィックボード上の言語モデルを動かせる、MITライセンスの無料エンジンです。コマンドライン、OpenAI互換API、ブラウザチャットを備えます。最新版は2026年12月27日付の[0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0)で、リポジトリは12月28日にも更新されました。本記事は[リポジトリ](https://github.com/zolotukhin/zinc)と[ドキュメント](https://zolotukhin.ai/zinc/docs/getting-started/)を2027年1月2日に確認してまとめたもので、PromptQuorumはインストールも検証もしていません。",
    "metaDescription": "ZINCはCLI、OpenAI互換API、ブラウザチャットを1本にまとめた無料のMITエンジン。Linux上のAMD Radeonが主対象で、GGUFモデルとMacプレビューにも対応します。",
    "twitterDescription": "ZINC：CLI・API・チャットを1本にしたZig製バイナリ。AMD Radeon向け。無料、MIT。",
    "audience": "AMD Radeonを使うLinuxユーザーで、小さなローカルサーバーが欲しい人向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ZINC レビュー",
    "targetKeywords": [
      "ZINC レビュー",
      "ZINC 推論エンジン",
      "AMD Radeon ローカルLLM",
      "ROCm LLMサーバー",
      "Zig LLMエンジン",
      "ZINC インストール"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Qwen 3.8 27B",
      "Qwen4 35B-A3B"
    ],
    "current_hardware_mentioned": [
      "AMD Radeon",
      "Linux",
      "Apple Silicon",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**ZINCはAMD Radeonを主な対象とする無料のローカルモデルエンジンで、1本で端末チャット、API、Webチャットを提供します。** **入力は手元のGPUで処理されます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "ZINCはどんなハードウェアで動きますか？",
        "answer": "主な対象はLinuxとROCmを使うAMD RDNA4です。ドキュメントにはIntel Arcや旧型Radeon向けのVulkan、Apple SiliconのMetalプレビュー、実験的なNVIDIA CUDAも載っています。",
        "bullets": [
          "MITライセンスの無料ソフトで、Zig製。",
          "内蔵カタログからGGUFモデルを読み込みます。",
          "他のアプリ向けのOpenAI互換API。",
          "Linuxで動作。Apple SiliconはMetalプレビュー。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "ZINCを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "ZINCとは",
        "anchor": "what-is-zinc"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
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
        "label": "競合と代替候補",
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
            "text": "ZINCは、AMD Radeonを中心にローカル言語モデルを提供する単一バイナリのエンジンです。"
          },
          {
            "type": "plain-terms",
            "text": "モデルをグラフィックボードに読み込み、会話したり他のアプリから接続したりするためのプログラムです。"
          }
        ],
        "items": [
          "保守状況：0.7.0は2026年12月27日付で、停滞プロジェクトの警告は不要です。",
          "更新：`zinc upgrade`で新版に移行でき、元に戻せます。",
          "対応環境：Linux x86_64向けの配布版。macOSはソースかプレビュー版。",
          "操作方法：端末チャット、ポート9090のブラウザチャット、API。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、ドキュメント、v0.7.0のソースを2027年1月2日に確認した内容です。インストールも計測もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "ZINCを導入する前に",
        "content": "**サーバーを起動する前に、対応ハードウェアを確認し、ポートを遮断してください。**",
        "items": [
          "0.7.0のソースではサーバーが全ネットワークインターフェースにバインドし、ホスト指定やAPIキーの設定は見つかりませんでした。信頼できないネットワークからは遮断してください。",
          "ドキュメントには、RDNA3以前や16GB未満のカード向けの検証済みカタログ項目がありません。",
          "NVIDIA向けは実験的で、ソースからのみ利用できます。",
          "リポジトリの速度の数値は開発者自身のもので、本記事では確認していません。",
          "macOSのプレビュー版は未署名で、Windowsのネイティブ版はありません。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-zinc",
        "title": "ZINCとは",
        "content": [
          "**ZINCはエンジン、モデル取得、チャットサーバーを1つの実行ファイルにまとめています。** 端末チャット、ポート9090のブラウザチャット、`/v1`のAPIを備えます。",
          "保守者は[Stepan Zolotukhin](https://github.com/zolotukhin)氏で、プロフィールには米国シアトルとあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**対応するAMDカードのLinuxでは、インストーラーを取得し、内容を確認してから実行します。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "1. インストーラーを取得",
            "内容": "下のコード欄のコマンド"
          },
          {
            "項目": "2. ROCm版を導入",
            "内容": "`ZINC_VERSION=v0.7.0 ZINC_BACKEND=rocm bash install.sh`"
          },
          {
            "項目": "Intel・macOS・NVIDIA・ソース",
            "内容": "[導入ガイド](https://zolotukhin.ai/zinc/docs/getting-started/)"
          },
          {
            "項目": "公式サイト",
            "内容": "[zolotukhin.ai/zinc](https://zolotukhin.ai/zinc/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[zolotukhin/zinc](https://github.com/zolotukhin/zinc), MIT"
          }
        ],
        "note": "インストーラーはホームフォルダ内に配置します。Vulkan版は`ZINC_BACKEND=vulkan`で選びます。",
        "codeBlock": "curl -fL https://github.com/zolotukhin/zinc/releases/download/v0.7.0/install.sh -o install.sh"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**以下はプロジェクトのドキュメントに基づく機能で、本記事では検証していません。**",
        "items": [
          "**モデルカタログ：** `zinc model pull`で掲載のGGUFモデルを取得。",
          "**チャット：** `zinc chat`でブラウザチャットとAPIを同時に起動。",
          "**APIサーバー：** `zinc serve`でOpenAI互換のエンドポイントを提供。",
          "**更新：** `zinc upgrade`は前の版への復帰も可能。",
          "**メモリ：** 構成によっては大きいモデルの一部をシステムメモリに置けます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**推論は手元のマシンで実行されます。** 確認した資料には、テレメトリの有無に関する記述は見つかりませんでした。",
          "サーバーは初期状態でネットワークからの接続を受け付けるため、同じネットワークの他の端末から届く可能性があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このネットワーク動作はソースコードから読み取ったもので、実行中のシステムでは観察していません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Lemonade](/ja/power-local-llm/lemonade-review)",
            "対応環境": "Windows, Linux, macOS",
            "価格／ライセンス": "無料 / Apache-2.0",
            "主な違い": "AMD系のオープンソースローカルサーバー。Windowsにも対応"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "対応環境が広くモデルライブラリが豊富"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / Proprietary",
            "主な違い": "画面でモデルを管理できるデスクトップアプリ"
          }
        ],
        "note": "Linuxと新しいRadeonで小さなプログラムを使いたいならZINCです。相互のベンチマークはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "名前が挙がる最小モデルは？",
            "a": "ハードウェアページはQwen 3.5 9B（Q4_K_M）を挙げています。ダウンロード5.7GB、4,096トークンで約7GiBです。"
          },
          {
            "q": "他のアプリから使えますか？",
            "a": "はい。OpenAI APIに対応するアプリならサーバーを指定できます。"
          },
          {
            "q": "Windows版はありますか？",
            "a": "ネイティブ版はありません。NVIDIAの説明はLinuxまたはWSL2を挙げています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "ZINCは、対応するRadeonを持つLinuxユーザーで、小型のサーバーを好む人に向いています。ポートは保護し、Windowsなら別のツールを選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/zolotukhin/zinc)（2027年1月2日確認）",
          "[リリース 0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0)（2027年1月2日確認）",
          "[公式サイト](https://zolotukhin.ai/zinc/)（2027年1月2日確認）",
          "[ドキュメント (getting started)](https://zolotukhin.ai/zinc/docs/getting-started/)（2027年1月2日確認）",
          "[ドキュメント (hardware requirements)](https://zolotukhin.ai/zinc/docs/hardware-requirements/)（2027年1月2日確認）",
          "[ドキュメント (API)](https://zolotukhin.ai/zinc/docs/api/)（2027年1月2日確認）",
          "[リポジトリとREADME (src/server/http.zig (v0.7.0))](https://github.com/zolotukhin/zinc/blob/v0.7.0/src/server/http.zig)（2027年1月2日確認）"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Lemonadeレビュー](/ja/power-local-llm/lemonade-review)：AMD向けなどのローカルAIサーバー。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review)：手軽なローカルモデル実行。",
          "[LM Studioレビュー](/ja/power-local-llm/lm-studio-review)：ローカルモデル用デスクトップアプリ。",
          "[ローカルLLMの実行環境とエンジン比較](/ja/power-local-llm/local-llm-run-serve-compared)：分野別の比較表。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：全掲載リスト。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://github.com/zolotukhin/zinc",
    "nugget": {
      "angle": "one Zig binary that serves large models on AMD Radeon cards",
      "fact": "ZINC packs a command line, an OpenAI-compatible API and a browser chat into one program written in Zig, with a HIP/ROCm backend for AMD RDNA4 cards.",
      "sourceUrl": "https://github.com/zolotukhin/zinc",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/zinc-review-hero-zh.webp",
    "title": "ZINC 评测：单个程序在 AMD Radeon 上运行本地大模型",
    "seoTitle": "ZINC 评测：面向 AMD Radeon 的本地推理引擎",
    "intro": "ZINC 是一款 MIT 许可的免费引擎，用一个程序就能在你的显卡上运行语言模型：命令行、OpenAI 兼容 API 和浏览器聊天一应俱全。最新版本是 2026 年 12 月 27 日的 [0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0)，仓库 12 月 28 日仍有提交。本文依据其[代码仓库](https://github.com/zolotukhin/zinc)和[文档](https://zolotukhin.ai/zinc/docs/getting-started/)撰写，查阅日期为 2027 年 1 月 2 日；PromptQuorum 未安装也未测试。",
    "metaDescription": "ZINC 是免费的 MIT 引擎，单个程序包含命令行、OpenAI 兼容 API 和浏览器聊天，主攻 Linux 上的 AMD Radeon，支持 GGUF 模型并提供 Mac 预览版。",
    "twitterDescription": "ZINC：一个 Zig 程序集成 CLI、API 和浏览器聊天，面向 AMD Radeon。免费，MIT。",
    "audience": "使用 AMD Radeon 显卡、想要轻量本地模型服务器的 Linux 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ZINC 评测",
    "targetKeywords": [
      "ZINC 评测",
      "ZINC 推理引擎",
      "AMD Radeon 本地大模型",
      "ROCm 大模型服务器",
      "Zig 大模型引擎",
      "ZINC 安装"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Qwen 3.8 27B",
      "Qwen4 35B-A3B"
    ],
    "current_hardware_mentioned": [
      "AMD Radeon",
      "Linux",
      "Apple Silicon",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**ZINC 是一款以 AMD Radeon 显卡为首要目标的免费本地模型引擎：一个程序提供终端聊天、API 和网页聊天。** **你的提示内容由自己的 GPU 处理。**",
    "quickAnswerTop": {
      "zh": {
        "question": "ZINC 支持哪些硬件？",
        "answer": "主要目标是 Linux 上配合 ROCm 的 AMD RDNA4。文档还介绍了用于 Intel Arc 与旧款 Radeon 的 Vulkan、Apple 芯片上的 Metal 预览版，以及实验性的 NVIDIA CUDA 后端。",
        "bullets": [
          "免费、MIT 许可，用 Zig 编写。",
          "从内置目录加载 GGUF 模型。",
          "提供 OpenAI 兼容 API 供其他软件调用。",
          "支持 Linux；Apple 芯片可用 Metal 预览版。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 ZINC 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "ZINC 是什么？",
        "anchor": "what-is-zinc"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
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
        "label": "同类产品与替代方案",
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
            "text": "ZINC 是单一可执行文件的引擎，用于提供本地语言模型服务，重点面向 AMD Radeon 显卡。"
          },
          {
            "type": "plain-terms",
            "text": "它负责把模型加载到显卡上，让你直接聊天或让其他应用接入。"
          }
        ],
        "items": [
          "维护情况：0.7.0 发布于 2026 年 12 月 27 日，无需提示项目停滞。",
          "升级：`zinc upgrade` 可更新版本，也能回退。",
          "平台：提供 Linux x86_64 发布包；macOS 用源码或预览版。",
          "使用方式：终端聊天、9090 端口网页聊天和 API。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027 年 1 月 2 日查阅的仓库、文档和 v0.7.0 标签源码。本文未安装、未跑分。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 ZINC 之前",
        "content": "**启动服务前，先核对显卡是否在支持列表中，并封好端口。**",
        "items": [
          "0.7.0 源码中服务绑定所有网络接口，我们未找到主机地址设置或 API 密钥选项；请对不可信网络屏蔽该端口。",
          "文档没有为 RDNA3 及更早显卡或 16 GB 以下显卡列出经过测试的目录模型。",
          "NVIDIA 后端标为实验性，且仅能从源码编译。",
          "仓库中的速度数据来自开发者本人，本文未核实。",
          "macOS 预览版未签名；没有原生 Windows 版本。"
        ],
        "note": "阅读日期：2027年1月2日。"
      },
      "overview": {
        "id": "what-is-zinc",
        "title": "ZINC 是什么？",
        "content": [
          "**ZINC 把引擎、模型下载和聊天服务合在一个可执行文件里。** 提供终端聊天、9090 端口的网页聊天以及 `/v1` 下的 API。",
          "维护者是 [Stepan Zolotukhin](https://github.com/zolotukhin)，个人主页标注美国西雅图。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**在配备受支持 AMD 显卡的 Linux 上：先下载安装脚本，阅读后再执行。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "1. 下载安装脚本",
            "说明": "见代码框中的命令"
          },
          {
            "项目": "2. 安装 ROCm 版",
            "说明": "`ZINC_VERSION=v0.7.0 ZINC_BACKEND=rocm bash install.sh`"
          },
          {
            "项目": "Intel、macOS、NVIDIA、源码",
            "说明": "[安装指南](https://zolotukhin.ai/zinc/docs/getting-started/)"
          },
          {
            "项目": "官网",
            "说明": "[zolotukhin.ai/zinc](https://zolotukhin.ai/zinc/)"
          },
          {
            "项目": "源码",
            "说明": "[zolotukhin/zinc](https://github.com/zolotukhin/zinc), MIT"
          }
        ],
        "note": "安装脚本把程序放在你的主目录下。用 `ZINC_BACKEND=vulkan` 可选 Vulkan 版。",
        "codeBlock": "curl -fL https://github.com/zolotukhin/zinc/releases/download/v0.7.0/install.sh -o install.sh"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": "**以下功能来自项目文档，本文未做测试。**",
        "items": [
          "**模型目录：** `zinc model pull` 下载目录中的 GGUF 模型。",
          "**聊天：** `zinc chat` 同时启动网页聊天和 API。",
          "**API 服务：** `zinc serve` 提供 OpenAI 兼容端点。",
          "**升级：** `zinc upgrade` 支持回退到上一版本。",
          "**内存：** 部分配置下，大模型可把部分内容放入系统内存。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**推理在你自己的机器上进行。** 在查阅的资料中，我们没有找到任何关于遥测的说明。",
          "由于服务默认接受来自网络的连接，同一网络内的其他设备可能访问到它。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "该网络行为是从源码中读出的，并未在运行中的系统上观察。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Lemonade](/zh/power-local-llm/lemonade-review)",
            "平台": "Windows, Linux, macOS",
            "价格／许可证": "免费 / Apache-2.0",
            "主要区别": "AMD 背景的开源本地服务器，也支持 Windows"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "平台支持广、模型库丰富"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / Proprietary",
            "主要区别": "带图形化模型管理的桌面应用"
          }
        ],
        "note": "如果你用 Linux 和较新的 Radeon、想要小巧的程序，可选 ZINC。这些工具之间未做跑分对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "文档提到的最小模型是什么？",
            "a": "硬件页面提到 Qwen 3.5 9B（Q4_K_M）：下载 5.7 GB，4096 token 时约需 7 GiB 内存。"
          },
          {
            "q": "其他软件能调用它吗？",
            "a": "可以，支持 OpenAI API 的软件都能指向该服务。"
          },
          {
            "q": "有 Windows 版吗？",
            "a": "没有原生版本；NVIDIA 说明中提到 Linux 或 WSL2。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "ZINC 适合拥有受支持 Radeon 显卡、偏好精简服务器的 Linux 用户。请保护好端口；Windows 用户应选其他工具。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/zolotukhin/zinc)，2027年1月2日查阅。",
          "[版本 0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0)，2027年1月2日查阅。",
          "[官方网站](https://zolotukhin.ai/zinc/)，2027年1月2日查阅。",
          "[文档 (getting started)](https://zolotukhin.ai/zinc/docs/getting-started/)，2027年1月2日查阅。",
          "[文档 (hardware requirements)](https://zolotukhin.ai/zinc/docs/hardware-requirements/)，2027年1月2日查阅。",
          "[文档 (API)](https://zolotukhin.ai/zinc/docs/api/)，2027年1月2日查阅。",
          "[代码仓库与 README (src/server/http.zig (v0.7.0))](https://github.com/zolotukhin/zinc/blob/v0.7.0/src/server/http.zig)，2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Lemonade 评测](/zh/power-local-llm/lemonade-review)：面向 AMD 等的本地 AI 服务器。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review)：简单的本地模型运行工具。",
          "[LM Studio 评测](/zh/power-local-llm/lm-studio-review)：运行本地模型的桌面应用。",
          "[本地大模型运行时与引擎对比](/zh/power-local-llm/local-llm-run-serve-compared)：分类对比表。",
          "[本地 AI 软件目录](/zh/directory)：完整清单。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://github.com/zolotukhin/zinc",
    "nugget": {
      "angle": "one Zig binary that serves large models on AMD Radeon cards",
      "fact": "ZINC packs a command line, an OpenAI-compatible API and a browser chat into one program written in Zig, with a HIP/ROCm backend for AMD RDNA4 cards.",
      "sourceUrl": "https://github.com/zolotukhin/zinc",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/zinc-review-hero-ar.webp",
    "title": "مراجعة ZINC: برنامج واحد لتشغيل نماذج كبيرة على AMD Radeon",
    "seoTitle": "مراجعة ZINC: محرك نماذج لغوية محلي لبطاقات AMD Radeon",
    "intro": "ZINC محرك مجاني برخصة MIT يشغّل نماذج اللغة على بطاقة رسومياتك ببرنامج واحد: سطر أوامر وواجهة برمجية متوافقة مع OpenAI ومحادثة في المتصفح. أحدث إصدار هو [0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0) بتاريخ 27 ديسمبر 2026، وشهد المستودع تعديلات في 28 ديسمبر. تعتمد هذه المراجعة على [المستودع](https://github.com/zolotukhin/zinc) و[التوثيق](https://zolotukhin.ai/zinc/docs/getting-started/) كما قُرئا في 2 يناير 2027؛ ولم يثبّت PromptQuorum البرنامج ولم يختبره.",
    "metaDescription": "مراجعة ZINC: محرك مجاني برخصة MIT بسطر أوامر وواجهة متوافقة مع OpenAI ومحادثة ويب، موجّه لبطاقات AMD Radeon على Linux مع نماذج GGUF.",
    "twitterDescription": "ZINC: ملف Zig واحد يضم الأوامر والواجهة والمحادثة لنماذج محلية على AMD Radeon. مجاني، MIT.",
    "audience": "مستخدمو Linux أصحاب بطاقات AMD Radeon الذين يريدون خادم نماذج محليًا خفيفًا.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة ZINC",
    "targetKeywords": [
      "مراجعة ZINC",
      "محرك استدلال ZINC",
      "نموذج محلي AMD Radeon",
      "خادم نماذج ROCm",
      "محرك Zig",
      "تثبيت ZINC"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Qwen 3.8 27B",
      "Qwen4 35B-A3B"
    ],
    "current_hardware_mentioned": [
      "AMD Radeon",
      "Linux",
      "Apple Silicon",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**ZINC محرك مجاني للنماذج المحلية يستهدف أولًا بطاقات AMD Radeon: برنامج واحد يمنحك محادثة في الطرفية وواجهة برمجية ومحادثة ويب.** **وتُعالَج طلباتك على معالج رسومياتك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "على أي عتاد يعمل ZINC؟",
        "answer": "الهدف الأساسي AMD RDNA4 على Linux مع ROCm. ويغطي التوثيق أيضًا Vulkan لبطاقات Intel Arc وبطاقات Radeon الأقدم، ومعاينة Metal على Apple Silicon، وواجهة CUDA تجريبية لـ NVIDIA.",
        "bullets": [
          "مجاني برخصة MIT ومكتوب بلغة Zig.",
          "يحمّل نماذج GGUF من فهرس مدمج.",
          "واجهة متوافقة مع OpenAI لتطبيقاتك الأخرى.",
          "يعمل على Linux، وعلى Apple Silicon عبر معاينة Metal."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت ZINC",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو ZINC؟",
        "anchor": "what-is-zinc"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "المنافسون والبدائل",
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ZINC محرك في ملف تنفيذي واحد يقدّم نماذج لغة محلية مع التركيز على بطاقات AMD Radeon."
          },
          {
            "type": "plain-terms",
            "text": "هو البرنامج الذي يحمّل النموذج على بطاقتك لتحادثه أو توصل به تطبيقات أخرى."
          }
        ],
        "items": [
          "الصيانة: الإصدار 0.7.0 مؤرَّخ في 27 ديسمبر 2026، فلا حاجة إلى تحذير من مشروع متوقف.",
          "التحديثات: ينقلك `zinc upgrade` إلى الأحدث ويتيح التراجع.",
          "المنصات: حزم جاهزة لنظام Linux x86_64، وعلى macOS من المصدر أو عبر معاينة.",
          "الواجهات: محادثة في الطرفية ومحادثة ويب على المنفذ 9090 وواجهة برمجية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع والتوثيق وشيفرة الوسم v0.7.0 كما قُرئت في 2 يناير 2027. لم يُثبَّت أو يُقَس شيء هنا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت ZINC",
        "content": "**تأكد من وجود بطاقتك في قائمة العتاد واحجب المنفذ قبل تشغيل الخادم.**",
        "items": [
          "في شيفرة 0.7.0 يرتبط الخادم بكل واجهات الشبكة، ولم نجد إعدادًا للمضيف أو مفتاح API؛ فاحجب المنفذ عن الشبكات غير الموثوقة.",
          "لا يذكر التوثيق نماذج مختبَرة لبطاقات RDNA3 وما قبلها أو للبطاقات الأقل من 16 GB.",
          "واجهة NVIDIA موصوفة بأنها تجريبية وتُبنى من المصدر فقط.",
          "أرقام السرعة في المستودع من المطوّر نفسه ولم نتحقق منها.",
          "معاينة macOS غير موقّعة، ولا توجد نسخة Windows أصلية."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-zinc",
        "title": "ما هو ZINC؟",
        "content": [
          "**يجمع ZINC المحرك وتنزيل النماذج وخادم المحادثة في ملف تنفيذي واحد.** يوفّر محادثة في الطرفية ومحادثة ويب على المنفذ 9090 وواجهة تحت `/v1`.",
          "يتولّى صيانته [Stepan Zolotukhin](https://github.com/zolotukhin) الذي يذكر ملفه سياتل في الولايات المتحدة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**على Linux ببطاقة AMD مدعومة: نزّل المثبّت واقرأه ثم شغّله.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "1. تنزيل المثبّت",
            "التفاصيل": "الأمر في مربع الشيفرة"
          },
          {
            "البند": "2. تثبيت نسخة ROCm",
            "التفاصيل": "`ZINC_VERSION=v0.7.0 ZINC_BACKEND=rocm bash install.sh`"
          },
          {
            "البند": "Intel وmacOS وNVIDIA والمصدر",
            "التفاصيل": "[دليل التثبيت](https://zolotukhin.ai/zinc/docs/getting-started/)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[zolotukhin.ai/zinc](https://zolotukhin.ai/zinc/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[zolotukhin/zinc](https://github.com/zolotukhin/zinc), MIT"
          }
        ],
        "note": "يضع المثبّت البرنامج داخل مجلدك الشخصي. وتُختار نسخة Vulkan بالمتغير `ZINC_BACKEND=vulkan`.",
        "codeBlock": "curl -fL https://github.com/zolotukhin/zinc/releases/download/v0.7.0/install.sh -o install.sh"
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الميزات مأخوذة من توثيق المشروع، ولم تُختبر هنا.**",
        "items": [
          "**فهرس النماذج:** ينزّل `zinc model pull` نموذج GGUF مدرجًا.",
          "**المحادثة:** يفتح `zinc chat` محادثة الويب والواجهة معًا.",
          "**الخادم:** يوفّر `zinc serve` نقطة وصول متوافقة مع OpenAI.",
          "**التحديث:** يتيح `zinc upgrade` الرجوع إلى الإصدار السابق.",
          "**الذاكرة:** قد تبقي النماذج الكبيرة أجزاءً في ذاكرة النظام في بعض الإعدادات."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**يجري الاستدلال على جهازك.** ولم نجد في المواد المقروءة أي تصريح عن القياس عن بُعد، سلبًا أو إيجابًا.",
          "ولأن الخادم يقبل اتصالات الشبكة افتراضيًا، فقد تصل إليه أجهزة أخرى على الشبكة نفسها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قُرئ هذا السلوك الشبكي من الشيفرة المصدرية، ولم يُلاحظ على نظام يعمل."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Lemonade](/ar/power-local-llm/lemonade-review)",
            "المنصات": "Windows, Linux, macOS",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "خادم محلي مفتوح المصدر من محيط AMD، ويعمل على Windows أيضًا"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "منصات كثيرة ومكتبة نماذج كبيرة"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / Proprietary",
            "الفرق الأساسي": "تطبيق سطح مكتب بإدارة رسومية للنماذج"
          }
        ],
        "note": "اختر ZINC إن كنت على Linux ببطاقة Radeon حديثة وتريد برنامجًا صغيرًا. لم تُقارن هذه الأدوات بالقياس."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما أصغر نموذج مذكور؟",
            "a": "تذكر صفحة العتاد Qwen 3.5 9B (Q4_K_M): تنزيل 5.7 GB ونحو 7 GiB من الذاكرة عند 4096 رمزًا."
          },
          {
            "q": "هل تستطيع تطبيقات أخرى استخدامه؟",
            "a": "نعم، كل تطبيق يدعم واجهة OpenAI يمكنه الاتصال بالخادم."
          },
          {
            "q": "هل توجد نسخة لـ Windows؟",
            "a": "لا توجد نسخة أصلية؛ وتشير ملاحظات NVIDIA إلى Linux أو WSL2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب ZINC مستخدمي Linux ببطاقة Radeon مدعومة ممن يفضّلون خادمًا صغيرًا. احجب منفذه، واختر أداة أخرى على Windows."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/zolotukhin/zinc)، اطُّلع عليه في 2 يناير 2027.",
          "[الإصدار 0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0)، اطُّلع عليه في 2 يناير 2027.",
          "[الموقع الرسمي](https://zolotukhin.ai/zinc/)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (getting started)](https://zolotukhin.ai/zinc/docs/getting-started/)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (hardware requirements)](https://zolotukhin.ai/zinc/docs/hardware-requirements/)، اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق (API)](https://zolotukhin.ai/zinc/docs/api/)، اطُّلع عليه في 2 يناير 2027.",
          "[المستودع وملف README (src/server/http.zig (v0.7.0))](https://github.com/zolotukhin/zinc/blob/v0.7.0/src/server/http.zig)، اطُّلع عليه في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Lemonade](/ar/power-local-llm/lemonade-review): خادم ذكاء اصطناعي محلي لـ AMD وغيرها.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review): مشغّل بسيط للنماذج المحلية.",
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review): تطبيق سطح مكتب للنماذج المحلية.",
          "[مقارنة محركات وبيئات تشغيل النماذج المحلية](/ar/power-local-llm/local-llm-run-serve-compared): جدول مقارنة الفئة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://github.com/zolotukhin/zinc",
    "nugget": {
      "angle": "one Zig binary that serves large models on AMD Radeon cards",
      "fact": "ZINC packs a command line, an OpenAI-compatible API and a browser chat into one program written in Zig, with a HIP/ROCm backend for AMD RDNA4 cards.",
      "sourceUrl": "https://github.com/zolotukhin/zinc",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/zinc-review-hero-ko.webp",
    "title": "ZINC 리뷰: 프로그램 하나로 AMD Radeon에서 대형 모델 실행",
    "seoTitle": "ZINC 리뷰: AMD Radeon용 로컬 LLM 엔진",
    "intro": "ZINC는 프로그램 하나로 그래픽 카드에서 언어 모델을 실행하는 MIT 라이선스 무료 엔진입니다. 명령줄, OpenAI 호환 API, 브라우저 채팅을 제공합니다. 최신 버전은 2026년 12월 27일의 [0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0)이며, 저장소에는 12월 28일에도 커밋이 있었습니다. 이 글은 [저장소](https://github.com/zolotukhin/zinc)와 [문서](https://zolotukhin.ai/zinc/docs/getting-started/)를 2027년 1월 2일에 확인해 작성했으며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "ZINC 리뷰: CLI, OpenAI 호환 API, 브라우저 채팅을 담은 무료 MIT 엔진. Linux의 AMD Radeon이 주 대상이며 GGUF 모델과 Mac 미리보기를 지원합니다.",
    "twitterDescription": "ZINC: CLI·API·브라우저 채팅을 담은 Zig 바이너리 하나. AMD Radeon용. 무료, MIT.",
    "audience": "AMD Radeon 카드를 쓰며 가벼운 로컬 모델 서버를 원하는 Linux 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ZINC 리뷰",
    "targetKeywords": [
      "ZINC 리뷰",
      "ZINC 추론 엔진",
      "AMD Radeon 로컬 LLM",
      "ROCm LLM 서버",
      "Zig LLM 엔진",
      "ZINC 설치"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Qwen 3.8 27B",
      "Qwen4 35B-A3B"
    ],
    "current_hardware_mentioned": [
      "AMD Radeon",
      "Linux",
      "Apple Silicon",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**ZINC는 AMD Radeon 카드를 우선 대상으로 하는 무료 로컬 모델 엔진으로, 프로그램 하나가 터미널 채팅, API, 웹 채팅을 제공합니다.** **입력은 사용자의 GPU에서 처리됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "ZINC는 어떤 하드웨어에서 동작합니까?",
        "answer": "주 대상은 Linux에서 ROCm을 쓰는 AMD RDNA4입니다. 문서에는 Intel Arc와 구형 Radeon용 Vulkan, Apple Silicon의 Metal 미리보기, 실험적 NVIDIA CUDA 백엔드도 있습니다.",
        "bullets": [
          "MIT 라이선스 무료이며 Zig로 작성되었습니다.",
          "내장 목록에서 GGUF 모델을 불러옵니다.",
          "다른 앱을 위한 OpenAI 호환 API.",
          "Linux에서 실행되며 Apple Silicon은 Metal 미리보기를 씁니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "ZINC 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "ZINC란?",
        "anchor": "what-is-zinc"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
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
        "label": "경쟁 제품과 대안",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ZINC는 AMD Radeon GPU를 중심으로 로컬 언어 모델을 제공하는 단일 바이너리 엔진입니다."
          },
          {
            "type": "plain-terms",
            "text": "모델을 그래픽 카드에 올려 대화하거나 다른 앱을 연결하게 해 주는 프로그램입니다."
          }
        ],
        "items": [
          "유지 관리: 0.7.0은 2026년 12월 27일 자이므로 방치 프로젝트 경고는 필요 없습니다.",
          "업데이트: `zinc upgrade`로 새 버전을 설치하고 되돌릴 수 있습니다.",
          "지원 환경: Linux x86_64용 배포본, macOS는 소스나 미리보기 빌드.",
          "사용 방식: 터미널 채팅, 9090 포트 웹 채팅, API."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 저장소, 문서, v0.7.0 태그 소스를 바탕으로 합니다. 설치하거나 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "ZINC 설치 전에 확인할 점",
        "content": "**서버를 켜기 전에 하드웨어 목록에서 카드를 확인하고 포트를 차단하십시오.**",
        "items": [
          "0.7.0 소스에서 서버는 모든 네트워크 인터페이스에 바인딩하며, 호스트 설정이나 API 키 옵션은 찾지 못했습니다. 신뢰하지 않는 네트워크에서는 포트를 막으십시오.",
          "문서에는 RDNA3 이하 카드나 16 GB 미만 카드에 대한 검증된 목록 항목이 없습니다.",
          "NVIDIA 백엔드는 실험 단계이며 소스에서만 빌드합니다.",
          "저장소의 속도 수치는 개발자의 것이며 여기서 확인하지 않았습니다.",
          "macOS 미리보기 빌드는 서명되지 않았고, Windows 네이티브 버전은 없습니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-zinc",
        "title": "ZINC란?",
        "content": [
          "**ZINC는 엔진, 모델 내려받기, 채팅 서버를 실행 파일 하나에 담았습니다.** 터미널 채팅, 9090 포트의 브라우저 채팅, `/v1` API를 제공합니다.",
          "관리자는 [Stepan Zolotukhin](https://github.com/zolotukhin)으로, 프로필에 미국 시애틀이 적혀 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**지원되는 AMD 카드가 있는 Linux에서는 설치 스크립트를 내려받아 읽은 뒤 실행합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "1. 설치 스크립트 받기",
            "내용": "코드 상자의 명령"
          },
          {
            "항목": "2. ROCm 빌드 설치",
            "내용": "`ZINC_VERSION=v0.7.0 ZINC_BACKEND=rocm bash install.sh`"
          },
          {
            "항목": "Intel·macOS·NVIDIA·소스",
            "내용": "[설치 안내](https://zolotukhin.ai/zinc/docs/getting-started/)"
          },
          {
            "항목": "웹사이트",
            "내용": "[zolotukhin.ai/zinc](https://zolotukhin.ai/zinc/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[zolotukhin/zinc](https://github.com/zolotukhin/zinc), MIT"
          }
        ],
        "note": "설치 스크립트는 홈 폴더 아래에 프로그램을 둡니다. Vulkan 빌드는 `ZINC_BACKEND=vulkan`으로 선택합니다.",
        "codeBlock": "curl -fL https://github.com/zolotukhin/zinc/releases/download/v0.7.0/install.sh -o install.sh"
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": "**다음 기능은 프로젝트 문서에 근거하며, 여기서 시험하지 않았습니다.**",
        "items": [
          "**모델 목록:** `zinc model pull`로 목록의 GGUF 모델을 받습니다.",
          "**채팅:** `zinc chat`은 웹 채팅과 API를 함께 시작합니다.",
          "**API 서버:** `zinc serve`는 OpenAI 호환 엔드포인트를 제공합니다.",
          "**업데이트:** `zinc upgrade`는 이전 버전으로 되돌릴 수 있습니다.",
          "**메모리:** 일부 구성에서는 큰 모델의 일부를 시스템 메모리에 둡니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**추론은 사용자의 컴퓨터에서 실행됩니다.** 읽은 자료에서는 원격 측정에 관한 언급을 어느 쪽으로도 찾지 못했습니다.",
          "서버가 기본적으로 네트워크 연결을 받으므로 같은 네트워크의 다른 기기가 접속할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 네트워크 동작은 소스 코드에서 읽은 것이며 실행 중인 시스템에서 관찰하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Lemonade](/ko/power-local-llm/lemonade-review)",
            "지원 환경": "Windows, Linux, macOS",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "AMD 계열의 오픈 소스 로컬 서버, Windows도 지원"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "지원 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "넓은 플랫폼 지원과 큰 모델 라이브러리"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "지원 환경": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / Proprietary",
            "핵심 차이": "그래픽 모델 관리자가 있는 데스크톱 앱"
          }
        ],
        "note": "Linux와 최신 Radeon에서 작은 프로그램을 원하면 ZINC를 고르십시오. 도구끼리 성능 비교는 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "언급된 가장 작은 모델은?",
            "a": "하드웨어 페이지는 Qwen 3.5 9B(Q4_K_M)를 듭니다. 다운로드 5.7 GB, 4,096토큰에서 약 7 GiB입니다."
          },
          {
            "q": "다른 앱이 사용할 수 있습니까?",
            "a": "예, OpenAI API를 지원하는 앱은 이 서버를 지정할 수 있습니다."
          },
          {
            "q": "Windows 버전이 있습니까?",
            "a": "네이티브 버전은 없으며, NVIDIA 안내는 Linux 또는 WSL2를 언급합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "ZINC는 지원되는 Radeon 카드를 가진 Linux 사용자 중 작은 서버를 선호하는 사람에게 맞습니다. 포트를 보호하고, Windows라면 다른 도구를 고르십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/zolotukhin/zinc), 2027년 1월 2일 확인.",
          "[릴리스 0.7.0](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0), 2027년 1월 2일 확인.",
          "[공식 웹사이트](https://zolotukhin.ai/zinc/), 2027년 1월 2일 확인.",
          "[문서 (getting started)](https://zolotukhin.ai/zinc/docs/getting-started/), 2027년 1월 2일 확인.",
          "[문서 (hardware requirements)](https://zolotukhin.ai/zinc/docs/hardware-requirements/), 2027년 1월 2일 확인.",
          "[문서 (API)](https://zolotukhin.ai/zinc/docs/api/), 2027년 1월 2일 확인.",
          "[저장소와 README (src/server/http.zig (v0.7.0))](https://github.com/zolotukhin/zinc/blob/v0.7.0/src/server/http.zig), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Lemonade 리뷰](/ko/power-local-llm/lemonade-review): AMD 등을 위한 로컬 AI 서버.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review): 간편한 로컬 모델 실행기.",
          "[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review): 로컬 모델용 데스크톱 앱.",
          "[로컬 LLM 런타임·엔진 비교](/ko/power-local-llm/local-llm-run-serve-compared): 분야별 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
