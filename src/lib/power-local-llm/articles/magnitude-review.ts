// Magnitude Review: local inference engine that spreads models across GPU, RAM and SSD
// Slug: magnitude-review. Sources read 2026-12-25 (no hands-on testing): magnitude.dev (home, /download, /models, /benchmarks, llms.txt),
// docs.magnitude.dev (macOS, Windows, Linux, CLI only, Docker, hardware, network access, configuration, FAQ), README and releases of
// magnitudedev/magnitude, open issues #355, #383, #460. No privacy policy or terms page found (magnitude.dev/privacy and /terms: 404).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://magnitude.dev",
    "nugget": {
      "angle": "system requirements before you install",
      "fact": "The docs require macOS 15 or later, run Intel Macs on the CPU only and use NVIDIA CUDA only from the RTX 30 series (Ampere) upwards; older NVIDIA cards fall back to Vulkan in Docker.",
      "sourceUrl": "https://docs.magnitude.dev/hardware",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Magnitude Requirements: What to Check Before Install",
    "seoTitle": "Magnitude Requirements: What to Check Before Install",
    "intro": "[Magnitude](https://magnitude.dev) is a free, Apache 2.0 licensed inference engine and desktop app that, according to its maker, spreads open models across GPU memory, system RAM and SSD so that larger models run on ordinary Macs and PCs. This review is based on the official website, the documentation and the GitHub repository; PromptQuorum has not installed or tested Magnitude.",
    "metaDescription": "Magnitude needs macOS 15, Windows 10 or glibc 2.34, and CUDA starts at RTX 30 cards. Open bug reports on speed and model loading are listed too.",
    "twitterDescription": "Magnitude runs open models from GPU, RAM and SSD. Check the OS and GPU limits and the open speed reports before you install.",
    "audience": "People who want to run open models on their own Mac or PC and need to know the system limits, the privacy position and the known problems before they install Magnitude.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude review",
      "magnitude inference engine",
      "magnitude local ai",
      "magnitude requirements",
      "magnitude dev download",
      "run large models from ssd"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude is a free, open-source engine for running open models on your own hardware, with a desktop app for macOS, Windows and Linux.** **The catch to check first: the operating system and GPU limits decide whether your machine gets GPU speed or runs on the CPU.**",
    "quickAnswerTop": {
      "en": {
        "question": "Will Magnitude run on my computer?",
        "answer": "Per the documentation, it runs on Apple Silicon Macs with Metal, on Intel Macs with the CPU only, and on Windows and Linux with a CPU, a supported NVIDIA CUDA GPU or a Vulkan GPU.",
        "bullets": [
          "No fixed minimum memory is given.",
          "Larger models need more memory and disk space.",
          "A fast NVMe SSD matters when a model spills to disk."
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
        "label": "What Is Magnitude?",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features and API",
        "anchor": "key-features"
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
            "text": "Magnitude is a local inference engine and app that keeps part of a model on the SSD so that it can be larger than your graphics memory."
          },
          {
            "type": "plain-terms",
            "text": "You install one app, it measures your computer, suggests models and lets your coding agent talk to them on your own machine."
          }
        ],
        "items": [
          "License: Apache 2.0, free, with no paid plan listed.",
          "Version 0.3.52, released on 24 December 2026; the project had commits on 25 December 2026.",
          "Connects to agents such as Pi, OpenCode, Codex and Claude Code.",
          "Maker speed figures are not independently checked, and users have opened reports about slower results.",
          "No privacy policy page was found on the website."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official website, documentation and repository, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Magnitude."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Magnitude",
        "content": "**Check your operating system and graphics card first, then decide whether the maker's speed figures matter to you.**",
        "items": [
          "System limits: the docs list [macOS 15 or later](https://docs.magnitude.dev/installation/macos), [Windows 10 version 1809 or later](https://docs.magnitude.dev/installation/windows) and [glibc 2.34 or later](https://docs.magnitude.dev/installation/linux) on Linux.",
          "GPU limits: per the [hardware page](https://docs.magnitude.dev/hardware), CUDA is used from NVIDIA Ampere (RTX 30 series) upwards, other GPUs need Vulkan 1.3, and Docker on a Mac runs on the CPU only.",
          "Known problems: open user reports describe [much lower speed than estimated on an M1 Max](https://github.com/magnitudedev/magnitude/issues/383), [low CUDA performance](https://github.com/magnitudedev/magnitude/issues/460) and [a Vulkan model that fails to load](https://github.com/magnitudedev/magnitude/issues/355).",
          "Privacy: the maker says prompts, files and models stay on your machine. We found no privacy policy or terms page, and the website itself uses analytics.",
          "Alternatives: [Strata](/power-local-llm/strata-review) for another engine that uses the SSD, [KoboldCpp](/power-local-llm/koboldcpp-review) for a long-standing single-file runner."
        ],
        "note": "The bug reports are individual user reports on specific versions; we did not reproduce them."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "What Is Magnitude?",
        "content": [
          "**Magnitude is an inference engine that loads an open model in tiers and serves it to your apps and agents.** Per the maker, the shared layers and busiest parts of a sparse mixture-of-experts model sit in GPU memory, the next tier in RAM and the rest on the SSD.",
          "The code is in [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude), and the website names Magnitude AI Inc. as the copyright holder. The app recommends models after measuring your machine, and the [models page](https://magnitude.dev/models) lists download sizes from about 1 GB to more than 250 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the desktop installer from the [official download page](https://magnitude.dev/download), or install the command line only for a server.**"
        ],
        "columns": [
          "System",
          "How to get it"
        ],
        "rows": [
          {
            "System": "macOS (Apple Silicon or Intel)",
            "How to get it": "[.dmg installer](https://magnitude.dev/download)"
          },
          {
            "System": "Windows (x64 or ARM64)",
            "How to get it": "[.exe installer](https://magnitude.dev/download)"
          },
          {
            "System": "Linux (x64 or ARM64)",
            "How to get it": "[.deb, .rpm or .pkg.tar.zst](https://magnitude.dev/download); the Arch package is x64 only"
          },
          {
            "System": "Server or terminal",
            "How to get it": "[CLI only install](https://docs.magnitude.dev/installation/cli-only) or [Docker image](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "System": "Website",
            "How to get it": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "System": "Documentation",
            "How to get it": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "System": "Source code",
            "How to get it": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "System": "Privacy policy",
            "How to get it": "No page found on magnitude.dev"
          }
        ],
        "note": "Version reviewed: 0.3.52, published on 24 December 2026; latest commit seen on 25 December 2026. Magnitude is free; model files carry their own licenses."
      },
      "features": {
        "id": "key-features",
        "title": "Features and API",
        "content": [
          "**These points come from the maker's documentation and have not been tested.**"
        ],
        "items": [
          "**Local API.** OpenAI- and Anthropic-compatible endpoints on port 10100.",
          "**Closed by default.** The API is reachable only from the same computer until you turn on network access, which uses an API key.",
          "**Agent connections.** One-click setup for Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi and Cline.",
          "**Model choice.** Any GGUF model from Hugging Face in a supported family.",
          "**Automatic tuning.** Kernels and speculative decoding are tuned for your hardware when a model is downloaded.",
          "**Speed figures.** The [benchmarks page](https://magnitude.dev/benchmarks) publishes developer-reported results per machine; treat them as the maker's numbers."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "License",
          "When it fits better"
        ],
        "rows": [
          {
            "Tool": "[Strata](/power-local-llm/strata-review)",
            "Platforms": "Windows, Linux, Mac",
            "License": "MIT",
            "When it fits better": "You want another engine that places large models across GPU, RAM and SSD"
          },
          {
            "Tool": "[KoboldCpp](/power-local-llm/koboldcpp-review)",
            "Platforms": "Windows, Linux, Mac",
            "License": "AGPL-3.0",
            "When it fits better": "You want one portable program with many settings"
          },
          {
            "Tool": "[Lemonade](/power-local-llm/lemonade-review)",
            "Platforms": "Windows, Linux, Mac",
            "License": "Apache 2.0",
            "When it fits better": "You want a local server with AMD hardware in focus"
          },
          {
            "Tool": "[Rapid-MLX](/power-local-llm/rapid-mlx-review)",
            "Platforms": "Mac",
            "License": "Apache 2.0",
            "When it fits better": "You only use a Mac and want an MLX-based server"
          }
        ],
        "note": "Check current platforms and licenses on each project page; none of these was compared by testing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Magnitude need Ollama or LM Studio?",
            "a": "No. The maker says it has its own inference engine, so neither program is required."
          },
          {
            "q": "Does it work without internet?",
            "a": "The documentation says no connection is needed once a model is downloaded. Downloads and updates still use the network."
          },
          {
            "q": "Will streaming from the SSD wear the drive out?",
            "a": "The maker says streaming only reads from the SSD and therefore causes no flash wear; this is a developer statement."
          },
          {
            "q": "Can another computer use it?",
            "a": "Yes, after you turn on network access in the settings and use the generated API key."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Magnitude is worth a look if your models are bigger than your graphics memory and you want your coding agent to use them locally. It is a fast-moving project at version 0.3.x with open reports about speed and loading, and no privacy policy page was found, so try it with a model you can easily remove and compare the speed on your own machine."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Magnitude website](https://magnitude.dev), [download page](https://magnitude.dev/download), [models](https://magnitude.dev/models) and [benchmarks](https://magnitude.dev/benchmarks), read 25 December 2026.",
          "[Magnitude documentation](https://docs.magnitude.dev), installation, hardware, network access and FAQ pages, read 25 December 2026.",
          "[GitHub repository](https://github.com/magnitudedev/magnitude), README, releases and issues 355, 383 and 460, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Strata Review](/power-local-llm/strata-review) — large models across GPU, RAM and SSD.",
          "[KoboldCpp Review](/power-local-llm/koboldcpp-review) — a portable runner for local models.",
          "[Lemonade Review](/power-local-llm/lemonade-review) — a local model server.",
          "[Rapid-MLX Review](/power-local-llm/rapid-mlx-review) — a server for Apple Silicon.",
          "[Local AI Software Directory](/directory) — the full list of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Magnitude Requirements: What to Check Before Install",
      "description": "Magnitude needs macOS 15, Windows 10 or glibc 2.34, and CUDA starts at RTX 30 cards. Open bug reports on speed and model loading are listed too.",
      "url": "https://www.promptquorum.com/power-local-llm/magnitude-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who run open models on their own computer"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Magnitude",
          "url": "https://magnitude.dev",
          "operatingSystem": "macOS, Windows, Linux",
          "softwareVersion": "0.3.52",
          "license": "https://www.apache.org/licenses/LICENSE-2.0"
        },
        {
          "@type": "Thing",
          "name": "Local inference engine"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/magnitude-review"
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
          "name": "Magnitude Review",
          "item": "https://www.promptquorum.com/power-local-llm/magnitude-review"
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
    "title": "Magnitude-Anforderungen: Vor der Installation prüfen",
    "seoTitle": "Magnitude-Anforderungen: Vor der Installation prüfen",
    "intro": "[Magnitude](https://magnitude.dev) ist eine kostenlose Inferenz-Engine mit Desktop-App unter Apache 2.0, die laut Hersteller offene Modelle auf Grafikspeicher, Arbeitsspeicher und SSD verteilt, damit größere Modelle auf gewöhnlichen Macs und PCs laufen. Diese Vorstellung beruht auf der offiziellen Website, der Dokumentation und dem GitHub-Repository; PromptQuorum hat Magnitude weder installiert noch getestet.",
    "metaDescription": "Magnitude braucht macOS 15, Windows 10 oder glibc 2.34; CUDA erst ab RTX-30-Karten. Dazu offene Fehlermeldungen zu Tempo und zum Laden von Modellen.",
    "twitterDescription": "Magnitude führt offene Modelle aus GPU, RAM und SSD aus. Prüfen Sie vorher System- und GPU-Grenzen und die offenen Tempo-Meldungen.",
    "audience": "Für Menschen, die offene Modelle als lokale KI auf dem eigenen Mac oder PC betreiben wollen und vor der Installation Systemgrenzen, Datenschutzlage und bekannte Probleme kennen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude erfahrungen",
      "magnitude inferenz engine",
      "magnitude lokale ki",
      "magnitude systemanforderungen",
      "magnitude download",
      "große modelle von ssd ausführen"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude ist eine kostenlose Open-Source-Engine, mit der offene Modelle auf der eigenen Hardware laufen, mit Desktop-App für macOS, Windows und Linux.** **Zuerst prüfen: Betriebssystem und Grafikkarte entscheiden, ob Ihr Rechner GPU-Tempo erreicht oder nur auf der CPU rechnet.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Magnitude auf meinem Rechner?",
        "answer": "Laut Dokumentation läuft es auf Apple-Silicon-Macs mit Metal, auf Intel-Macs nur mit der CPU sowie unter Windows und Linux mit CPU, unterstützter NVIDIA-CUDA-GPU oder Vulkan-GPU.",
        "bullets": [
          "Ein fester Mindestspeicher wird nicht genannt.",
          "Größere Modelle brauchen mehr Speicher und Plattenplatz.",
          "Eine schnelle NVMe-SSD zählt, wenn ein Modell auf die Platte ausweicht."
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
        "label": "Was ist Magnitude?",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen und API",
        "anchor": "key-features"
      },
      {
        "label": "Alternativen",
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
            "text": "Magnitude ist eine lokale Inferenz-Engine samt App, die einen Teil des Modells auf der SSD hält, sodass es größer als der Grafikspeicher sein kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren eine App, sie misst Ihren Rechner, schlägt Modelle vor und lässt Ihren Coding-Agenten auf dem eigenen Gerät damit arbeiten."
          }
        ],
        "items": [
          "Lizenz: Apache 2.0, kostenlos, kein Bezahltarif angegeben.",
          "Version 0.3.52 vom 24. Dezember 2026; am 25. Dezember 2026 gab es neue Commits.",
          "Verbindet sich mit Agenten wie Pi, OpenCode, Codex und Claude Code.",
          "Die Tempoangaben des Herstellers sind nicht unabhängig geprüft; Nutzer haben Meldungen zu niedrigerem Tempo eröffnet.",
          "Auf der Website wurde keine Datenschutzerklärung gefunden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Stand der gelesenen Website, Dokumentation und des Repositorys: 25. Dezember 2026. PromptQuorum hat Magnitude nicht installiert, ausgeführt oder vermessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Magnitude",
        "content": "**Prüfen Sie zuerst Betriebssystem und Grafikkarte und entscheiden Sie dann, wie viel Ihnen die Tempoangaben des Herstellers bedeuten.**",
        "items": [
          "Systemgrenzen: Die Dokumentation nennt [macOS 15 oder neuer](https://docs.magnitude.dev/installation/macos), [Windows 10 Version 1809 oder neuer](https://docs.magnitude.dev/installation/windows) und unter Linux [glibc 2.34 oder neuer](https://docs.magnitude.dev/installation/linux).",
          "GPU-Grenzen: Laut [Hardware-Seite](https://docs.magnitude.dev/hardware) wird CUDA ab NVIDIA Ampere (RTX-30-Serie) genutzt, andere GPUs brauchen Vulkan 1.3, und Docker auf dem Mac rechnet nur auf der CPU.",
          "Bekannte Probleme: Offene Nutzermeldungen beschreiben [deutlich weniger Tempo als geschätzt auf einem M1 Max](https://github.com/magnitudedev/magnitude/issues/383), [schwache CUDA-Leistung](https://github.com/magnitudedev/magnitude/issues/460) und [ein Vulkan-Modell, das nicht lädt](https://github.com/magnitudedev/magnitude/issues/355).",
          "Datenschutz: Laut Hersteller bleiben Eingaben, Dateien und Modelle auf Ihrem Gerät. Eine Datenschutzerklärung oder Nutzungsbedingungen haben wir nicht gefunden, und die Website selbst setzt Analyse-Werkzeuge ein.",
          "Alternativen: [Strata](/de/power-local-llm/strata-review) als weitere Engine, die die SSD nutzt, [KoboldCpp](/de/power-local-llm/koboldcpp-review) als etabliertes Ein-Datei-Programm."
        ],
        "note": "Die Fehlerberichte sind einzelne Nutzermeldungen zu bestimmten Versionen; wir haben sie nicht nachgestellt."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "Was ist Magnitude?",
        "content": [
          "**Magnitude ist eine Inferenz-Engine, die ein offenes Modell stufenweise lädt und Ihren Apps und Agenten bereitstellt.** Laut Hersteller liegen die gemeinsamen Schichten und die meistgenutzten Teile eines dünn besetzten Mixture-of-Experts-Modells im Grafikspeicher, die nächste Stufe im RAM und der Rest auf der SSD.",
          "Der Code liegt unter [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude), als Rechteinhaber nennt die Website die Magnitude AI Inc. Die App empfiehlt Modelle, nachdem sie Ihren Rechner vermessen hat; die [Modellseite](https://magnitude.dev/models) nennt Downloadgrößen von rund 1 GB bis mehr als 250 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": [
          "**Laden Sie das Installationsprogramm von der [offiziellen Downloadseite](https://magnitude.dev/download) oder installieren Sie für einen Server nur die Kommandozeile.**"
        ],
        "columns": [
          "System",
          "Bezugsweg"
        ],
        "rows": [
          {
            "System": "macOS (Apple Silicon oder Intel)",
            "Bezugsweg": "[.dmg-Installer](https://magnitude.dev/download)"
          },
          {
            "System": "Windows (x64 oder ARM64)",
            "Bezugsweg": "[.exe-Installer](https://magnitude.dev/download)"
          },
          {
            "System": "Linux (x64 oder ARM64)",
            "Bezugsweg": "[.deb, .rpm oder .pkg.tar.zst](https://magnitude.dev/download); das Arch-Paket gibt es nur für x64"
          },
          {
            "System": "Server oder Terminal",
            "Bezugsweg": "[Nur-CLI-Installation](https://docs.magnitude.dev/installation/cli-only) oder [Docker-Image](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "System": "Website",
            "Bezugsweg": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "System": "Dokumentation",
            "Bezugsweg": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "System": "Quellcode",
            "Bezugsweg": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "System": "Datenschutz",
            "Bezugsweg": "Keine Seite auf magnitude.dev gefunden"
          }
        ],
        "note": "Geprüfte Version: 0.3.52, veröffentlicht am 24. Dezember 2026; neuester gesehener Commit am 25. Dezember 2026. Magnitude ist kostenlos; Modelldateien haben eigene Lizenzen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen und API",
        "content": [
          "**Diese Punkte stammen aus der Dokumentation des Herstellers und wurden nicht getestet.**"
        ],
        "items": [
          "**Lokale API.** OpenAI- und Anthropic-kompatible Endpunkte auf Port 10100.",
          "**Standardmäßig geschlossen.** Die API ist nur vom selben Rechner erreichbar, bis Sie den Netzwerkzugriff mit API-Schlüssel einschalten.",
          "**Agenten-Anbindung.** Einrichtung per Klick für Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi und Cline.",
          "**Modellwahl.** Jedes GGUF-Modell von Hugging Face aus einer unterstützten Familie.",
          "**Automatisches Tuning.** Kernel und spekulatives Decoding werden beim Modell-Download auf Ihre Hardware abgestimmt.",
          "**Tempoangaben.** Die [Benchmark-Seite](https://magnitude.dev/benchmarks) zeigt Herstellerwerte je Rechner; lesen Sie sie als Angaben des Anbieters."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen",
        "columns": [
          "Werkzeug",
          "Plattformen",
          "Lizenz",
          "Passt besser, wenn"
        ],
        "rows": [
          {
            "Werkzeug": "[Strata](/de/power-local-llm/strata-review)",
            "Plattformen": "Windows, Linux, Mac",
            "Lizenz": "MIT",
            "Passt besser, wenn": "Sie eine weitere Engine suchen, die große Modelle auf GPU, RAM und SSD verteilt"
          },
          {
            "Werkzeug": "[KoboldCpp](/de/power-local-llm/koboldcpp-review)",
            "Plattformen": "Windows, Linux, Mac",
            "Lizenz": "AGPL-3.0",
            "Passt besser, wenn": "Sie ein portables Programm mit vielen Einstellungen wollen"
          },
          {
            "Werkzeug": "[Lemonade](/de/power-local-llm/lemonade-review)",
            "Plattformen": "Windows, Linux, Mac",
            "Lizenz": "Apache 2.0",
            "Passt besser, wenn": "Sie einen lokalen Server mit Schwerpunkt auf AMD-Hardware suchen"
          },
          {
            "Werkzeug": "[Rapid-MLX](/de/power-local-llm/rapid-mlx-review)",
            "Plattformen": "Mac",
            "Lizenz": "Apache 2.0",
            "Passt besser, wenn": "Sie nur den Mac nutzen und einen MLX-Server wollen"
          }
        ],
        "note": "Prüfen Sie Plattformen und Lizenzen auf den Projektseiten; keines dieser Werkzeuge wurde im Test verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Braucht Magnitude Ollama oder LM Studio?",
            "a": "Nein. Laut Hersteller bringt es eine eigene Inferenz-Engine mit, keines der beiden Programme ist nötig."
          },
          {
            "q": "Funktioniert es ohne Internet?",
            "a": "Laut Dokumentation ist nach dem Modell-Download keine Verbindung nötig. Downloads und Updates laufen weiterhin über das Netz."
          },
          {
            "q": "Nutzt das Streaming die SSD ab?",
            "a": "Der Hersteller sagt, beim Streaming werde nur gelesen, deshalb entstehe kein Flash-Verschleiß; das ist eine Herstellerangabe."
          },
          {
            "q": "Kann ein anderer Rechner darauf zugreifen?",
            "a": "Ja, nachdem Sie den Netzwerkzugriff in den Einstellungen aktiviert haben und den erzeugten API-Schlüssel verwenden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Magnitude ist einen Blick wert, wenn Ihre Modelle größer als der Grafikspeicher sind und Ihr Coding-Agent sie lokal nutzen soll. Das Projekt steht bei Version 0.3.x, entwickelt sich schnell, hat offene Meldungen zu Tempo und Laden und zeigt keine Datenschutzerklärung. Testen Sie es mit einem leicht löschbaren Modell und messen Sie das Tempo auf Ihrem Rechner."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Magnitude-Website](https://magnitude.dev), [Downloadseite](https://magnitude.dev/download), [Modelle](https://magnitude.dev/models) und [Benchmarks](https://magnitude.dev/benchmarks), gelesen am 25. Dezember 2026.",
          "[Magnitude-Dokumentation](https://docs.magnitude.dev), Seiten zu Installation, Hardware, Netzwerkzugriff und FAQ, gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/magnitudedev/magnitude), README, Releases und Issues 355, 383 und 460, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Strata im Überblick](/de/power-local-llm/strata-review) — große Modelle auf GPU, RAM und SSD.",
          "[KoboldCpp im Überblick](/de/power-local-llm/koboldcpp-review) — portables Programm für lokale Modelle.",
          "[Lemonade im Überblick](/de/power-local-llm/lemonade-review) — lokaler Modellserver.",
          "[Rapid-MLX im Überblick](/de/power-local-llm/rapid-mlx-review) — Server für Apple Silicon.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — alle Werkzeuge für lokale KI."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Magnitude : prérequis à vérifier avant d’installer",
    "seoTitle": "Magnitude : prérequis à vérifier avant d’installer",
    "intro": "[Magnitude](https://magnitude.dev) est un moteur d’inférence gratuit avec application de bureau, sous licence Apache 2.0, qui selon son éditeur répartit les modèles ouverts entre mémoire graphique, RAM et SSD afin que de grands modèles tournent sur des Mac et PC courants. Cette présentation s’appuie sur le site officiel, la documentation et le dépôt GitHub ; PromptQuorum n’a ni installé ni testé Magnitude.",
    "metaDescription": "Magnitude exige macOS 15, Windows 10 ou glibc 2.34, et CUDA à partir des RTX 30. Les signalements ouverts sur la vitesse sont aussi listés ici.",
    "twitterDescription": "Magnitude exécute des modèles ouverts avec GPU, RAM et SSD. Vérifiez les limites système et les signalements de lenteur avant d’installer.",
    "audience": "Pour les personnes qui veulent faire tourner des modèles ouverts en IA locale sur leur Mac ou PC et connaître avant l’installation les limites système, la confidentialité et les problèmes connus.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude avis",
      "magnitude moteur d’inférence",
      "magnitude ia locale",
      "magnitude configuration requise",
      "magnitude télécharger",
      "modèles sur ssd"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude est un moteur open source gratuit qui exécute des modèles ouverts sur votre propre matériel, avec une application pour macOS, Windows et Linux.** **À vérifier d’abord : le système et la carte graphique décident si votre machine profite du GPU ou calcule sur le CPU.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Magnitude fonctionnera-t-il sur mon ordinateur ?",
        "answer": "D’après la documentation, il fonctionne sur les Mac Apple Silicon avec Metal, sur les Mac Intel avec le CPU seul, et sous Windows et Linux avec un CPU, un GPU NVIDIA CUDA compatible ou un GPU Vulkan.",
        "bullets": [
          "Aucune mémoire minimale fixe n’est indiquée.",
          "Les grands modèles demandent plus de mémoire et de disque.",
          "Un SSD NVMe rapide compte quand le modèle déborde sur le disque."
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
        "label": "Qu’est-ce que Magnitude ?",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions et API",
        "anchor": "key-features"
      },
      {
        "label": "Alternatives",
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
            "text": "Magnitude est un moteur d’inférence local, avec application, qui garde une partie du modèle sur le SSD pour dépasser la mémoire graphique."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez une application, elle mesure votre ordinateur, propose des modèles et laisse votre agent de code les utiliser sur la machine."
          }
        ],
        "items": [
          "Licence Apache 2.0, gratuit, aucune offre payante affichée.",
          "Version 0.3.52 du 24 décembre 2026 ; des commits datent du 25 décembre 2026.",
          "Se connecte à des agents comme Pi, OpenCode, Codex et Claude Code.",
          "Les vitesses annoncées par l’éditeur ne sont pas vérifiées ; des utilisateurs ont signalé des résultats plus lents.",
          "Aucune politique de confidentialité trouvée sur le site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, la documentation et le dépôt consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni mesuré Magnitude."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Magnitude",
        "content": "**Vérifiez d’abord le système et la carte graphique, puis voyez quel poids donner aux vitesses annoncées par l’éditeur.**",
        "items": [
          "Limites système : la documentation indique [macOS 15 ou plus récent](https://docs.magnitude.dev/installation/macos), [Windows 10 version 1809 ou plus récent](https://docs.magnitude.dev/installation/windows) et [glibc 2.34 ou plus](https://docs.magnitude.dev/installation/linux) sous Linux.",
          "Limites GPU : selon la [page matériel](https://docs.magnitude.dev/hardware), CUDA sert à partir de NVIDIA Ampere (série RTX 30), les autres GPU demandent Vulkan 1.3 et Docker sur Mac calcule sur le CPU seul.",
          "Problèmes connus : des signalements ouverts décrivent [une vitesse bien inférieure à l’estimation sur M1 Max](https://github.com/magnitudedev/magnitude/issues/383), [de faibles performances CUDA](https://github.com/magnitudedev/magnitude/issues/460) et [un modèle Vulkan qui ne se charge pas](https://github.com/magnitudedev/magnitude/issues/355).",
          "Confidentialité : l’éditeur affirme que requêtes, fichiers et modèles restent sur votre machine. Nous n’avons trouvé ni politique de confidentialité ni conditions, et le site utilise des outils d’analyse.",
          "Alternatives : [Strata](/fr/power-local-llm/strata-review), autre moteur qui exploite le SSD, ou [KoboldCpp](/fr/power-local-llm/koboldcpp-review), exécutable unique établi."
        ],
        "note": "Ces signalements émanent d’utilisateurs sur des versions précises ; nous ne les avons pas reproduits."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "Qu’est-ce que Magnitude ?",
        "content": [
          "**Magnitude est un moteur d’inférence qui charge un modèle ouvert par paliers et le sert à vos applications et agents.** Selon l’éditeur, les couches communes et les parties les plus sollicitées d’un modèle clairsemé à experts restent en mémoire graphique, le palier suivant en RAM et le reste sur le SSD.",
          "Le code est dans [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) et le site désigne Magnitude AI Inc. comme titulaire des droits. L’application recommande des modèles après avoir mesuré la machine ; la [page des modèles](https://magnitude.dev/models) indique des téléchargements d’environ 1 Go à plus de 250 Go."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Téléchargez l’installateur sur la [page officielle](https://magnitude.dev/download), ou installez seulement la ligne de commande sur un serveur.**"
        ],
        "columns": [
          "Système",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Système": "macOS (Apple Silicon ou Intel)",
            "Comment l’obtenir": "[installateur .dmg](https://magnitude.dev/download)"
          },
          {
            "Système": "Windows (x64 ou ARM64)",
            "Comment l’obtenir": "[installateur .exe](https://magnitude.dev/download)"
          },
          {
            "Système": "Linux (x64 ou ARM64)",
            "Comment l’obtenir": "[.deb, .rpm ou .pkg.tar.zst](https://magnitude.dev/download) ; le paquet Arch n’existe qu’en x64"
          },
          {
            "Système": "Serveur ou terminal",
            "Comment l’obtenir": "[CLI seule](https://docs.magnitude.dev/installation/cli-only) ou [image Docker](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "Système": "Site officiel",
            "Comment l’obtenir": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "Système": "Documentation",
            "Comment l’obtenir": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "Système": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "Système": "Confidentialité",
            "Comment l’obtenir": "Aucune page trouvée sur magnitude.dev"
          }
        ],
        "note": "Version examinée : 0.3.52, publiée le 24 décembre 2026 ; dernier commit vu le 25 décembre 2026. Magnitude est gratuit ; les modèles ont leurs propres licences."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions et API",
        "content": [
          "**Ces points viennent de la documentation de l’éditeur et n’ont pas été testés.**"
        ],
        "items": [
          "**API locale.** Points d’accès compatibles OpenAI et Anthropic sur le port 10100.",
          "**Fermée par défaut.** L’API n’est accessible que depuis la même machine tant que vous n’activez pas l’accès réseau avec clé API.",
          "**Agents.** Configuration en un clic pour Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi et Cline.",
          "**Choix des modèles.** Tout modèle GGUF de Hugging Face d’une famille prise en charge.",
          "**Réglage automatique.** Noyaux et décodage spéculatif sont ajustés à votre matériel au téléchargement du modèle.",
          "**Vitesses.** La [page de benchmarks](https://magnitude.dev/benchmarks) publie des résultats de l’éditeur par machine ; ce sont ses chiffres."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Licence",
          "Préférable si"
        ],
        "rows": [
          {
            "Outil": "[Strata](/fr/power-local-llm/strata-review)",
            "Plateformes": "Windows, Linux, Mac",
            "Licence": "MIT",
            "Préférable si": "Vous voulez un autre moteur qui répartit de grands modèles entre GPU, RAM et SSD"
          },
          {
            "Outil": "[KoboldCpp](/fr/power-local-llm/koboldcpp-review)",
            "Plateformes": "Windows, Linux, Mac",
            "Licence": "AGPL-3.0",
            "Préférable si": "Vous voulez un programme portable aux nombreux réglages"
          },
          {
            "Outil": "[Lemonade](/fr/power-local-llm/lemonade-review)",
            "Plateformes": "Windows, Linux, Mac",
            "Licence": "Apache 2.0",
            "Préférable si": "Vous cherchez un serveur local orienté matériel AMD"
          },
          {
            "Outil": "[Rapid-MLX](/fr/power-local-llm/rapid-mlx-review)",
            "Plateformes": "Mac",
            "Licence": "Apache 2.0",
            "Préférable si": "Vous n’utilisez que le Mac et voulez un serveur MLX"
          }
        ],
        "note": "Vérifiez plateformes et licences sur chaque projet ; aucun n’a été comparé par des tests."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Magnitude a-t-il besoin d’Ollama ou de LM Studio ?",
            "a": "Non. L’éditeur indique qu’il embarque son propre moteur, aucun des deux n’est nécessaire."
          },
          {
            "q": "Fonctionne-t-il sans Internet ?",
            "a": "Selon la documentation, aucune connexion n’est nécessaire une fois le modèle téléchargé. Téléchargements et mises à jour passent toujours par le réseau."
          },
          {
            "q": "La lecture depuis le SSD l’use-t-elle ?",
            "a": "L’éditeur affirme que la diffusion ne fait que lire et n’use donc pas la mémoire flash ; c’est une déclaration de sa part."
          },
          {
            "q": "Un autre ordinateur peut-il l’utiliser ?",
            "a": "Oui, après activation de l’accès réseau dans les réglages et avec la clé API générée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Magnitude mérite un essai si vos modèles dépassent la mémoire graphique et que votre agent de code doit les utiliser en local. Le projet, en version 0.3.x, évolue vite, a des signalements ouverts sur la vitesse et le chargement et n’affiche pas de politique de confidentialité : essayez-le avec un modèle facile à supprimer et mesurez la vitesse sur votre machine."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site Magnitude](https://magnitude.dev), [téléchargement](https://magnitude.dev/download), [modèles](https://magnitude.dev/models) et [benchmarks](https://magnitude.dev/benchmarks), consultés le 25 décembre 2026.",
          "[Documentation Magnitude](https://docs.magnitude.dev), pages installation, matériel, accès réseau et FAQ, consultées le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/magnitudedev/magnitude), README, versions et tickets 355, 383 et 460, consultés le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de Strata](/fr/power-local-llm/strata-review) — grands modèles sur GPU, RAM et SSD.",
          "[Présentation de KoboldCpp](/fr/power-local-llm/koboldcpp-review) — programme portable pour modèles locaux.",
          "[Présentation de Lemonade](/fr/power-local-llm/lemonade-review) — serveur de modèles local.",
          "[Présentation de Rapid-MLX](/fr/power-local-llm/rapid-mlx-review) — serveur pour Apple Silicon.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — tous les outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Requisitos de Magnitude: revisa antes de instalarlo",
    "seoTitle": "Requisitos de Magnitude: revisa antes de instalarlo",
    "intro": "[Magnitude](https://magnitude.dev) es un motor de inferencia gratuito con aplicación de escritorio, bajo licencia Apache 2.0, que según su creador reparte modelos abiertos entre la memoria gráfica, la RAM y el SSD para que modelos grandes funcionen en Mac y PC corrientes. Esta reseña se basa en la web oficial, la documentación y el repositorio de GitHub; PromptQuorum no ha instalado ni probado Magnitude.",
    "metaDescription": "Magnitude pide macOS 15, Windows 10 o glibc 2.34, y CUDA desde las tarjetas RTX 30. También se recogen avisos abiertos sobre velocidad y carga.",
    "twitterDescription": "Magnitude ejecuta modelos abiertos con GPU, RAM y SSD. Revisa los límites del sistema y los avisos de lentitud antes de instalarlo.",
    "audience": "Para quienes quieren ejecutar modelos abiertos como IA local en su Mac o PC y conocer antes de instalar los límites del sistema, la privacidad y los problemas conocidos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude opiniones",
      "magnitude motor de inferencia",
      "magnitude ia local",
      "requisitos de magnitude",
      "descargar magnitude",
      "modelos desde ssd"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude es un motor gratuito y de código abierto para ejecutar modelos abiertos en tu propio equipo, con app para macOS, Windows y Linux.** **Comprueba primero el sistema y la tarjeta gráfica: deciden si tu equipo usa la GPU o calcula solo con la CPU.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funcionará Magnitude en mi equipo?",
        "answer": "Según la documentación, funciona en Mac con Apple Silicon usando Metal, en Mac con Intel solo con CPU, y en Windows y Linux con CPU, una GPU NVIDIA CUDA compatible o una GPU Vulkan.",
        "bullets": [
          "No se indica una memoria mínima fija.",
          "Los modelos grandes necesitan más memoria y disco.",
          "Un SSD NVMe rápido importa cuando el modelo pasa al disco."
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
        "label": "¿Qué es Magnitude?",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones y API",
        "anchor": "key-features"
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
            "text": "Magnitude es un motor de inferencia local con app que guarda parte del modelo en el SSD para que pueda superar la memoria gráfica."
          },
          {
            "type": "plain-terms",
            "text": "Instalas una app, mide tu equipo, sugiere modelos y deja que tu agente de código los use en tu propia máquina."
          }
        ],
        "items": [
          "Licencia Apache 2.0, gratis, sin plan de pago anunciado.",
          "Versión 0.3.52 del 24 de diciembre de 2026; hubo commits el 25 de diciembre de 2026.",
          "Se conecta a agentes como Pi, OpenCode, Codex y Claude Code.",
          "Las cifras de velocidad del creador no están verificadas y hay avisos de usuarios sobre resultados más lentos.",
          "No se encontró política de privacidad en la web."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, la documentación y el repositorio leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni medido Magnitude."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Magnitude",
        "content": "**Revisa primero el sistema y la tarjeta gráfica, y decide después cuánto peso dar a las cifras de velocidad del creador.**",
        "items": [
          "Límites del sistema: la documentación indica [macOS 15 o posterior](https://docs.magnitude.dev/installation/macos), [Windows 10 versión 1809 o posterior](https://docs.magnitude.dev/installation/windows) y [glibc 2.34 o posterior](https://docs.magnitude.dev/installation/linux) en Linux.",
          "Límites de GPU: según la [página de hardware](https://docs.magnitude.dev/hardware), CUDA se usa desde NVIDIA Ampere (serie RTX 30), otras GPU necesitan Vulkan 1.3 y Docker en Mac calcula solo con CPU.",
          "Problemas conocidos: hay avisos abiertos sobre [una velocidad muy inferior a la estimada en un M1 Max](https://github.com/magnitudedev/magnitude/issues/383), [bajo rendimiento con CUDA](https://github.com/magnitudedev/magnitude/issues/460) y [un modelo Vulkan que no carga](https://github.com/magnitudedev/magnitude/issues/355).",
          "Privacidad: el creador afirma que las consultas, los archivos y los modelos se quedan en tu equipo. No encontramos política de privacidad ni condiciones, y la propia web usa analítica.",
          "Alternativas: [Strata](/es/power-local-llm/strata-review), otro motor que aprovecha el SSD, o [KoboldCpp](/es/power-local-llm/koboldcpp-review), un programa consolidado en un solo archivo."
        ],
        "note": "Los avisos son informes de usuarios sobre versiones concretas; no los hemos reproducido."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "¿Qué es Magnitude?",
        "content": [
          "**Magnitude es un motor de inferencia que carga un modelo abierto por niveles y lo sirve a tus apps y agentes.** Según el creador, las capas compartidas y las partes más usadas de un modelo disperso de expertos quedan en la memoria gráfica, el siguiente nivel en la RAM y el resto en el SSD.",
          "El código está en [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) y la web nombra a Magnitude AI Inc. como titular de los derechos. La app recomienda modelos tras medir tu equipo; la [página de modelos](https://magnitude.dev/models) indica descargas de aproximadamente 1 GB a más de 250 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga el instalador en la [página oficial](https://magnitude.dev/download), o instala solo la línea de comandos en un servidor.**"
        ],
        "columns": [
          "Sistema",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Sistema": "macOS (Apple Silicon o Intel)",
            "Cómo obtenerlo": "[instalador .dmg](https://magnitude.dev/download)"
          },
          {
            "Sistema": "Windows (x64 o ARM64)",
            "Cómo obtenerlo": "[instalador .exe](https://magnitude.dev/download)"
          },
          {
            "Sistema": "Linux (x64 o ARM64)",
            "Cómo obtenerlo": "[.deb, .rpm o .pkg.tar.zst](https://magnitude.dev/download); el paquete de Arch es solo x64"
          },
          {
            "Sistema": "Servidor o terminal",
            "Cómo obtenerlo": "[solo CLI](https://docs.magnitude.dev/installation/cli-only) o [imagen Docker](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "Sistema": "Web oficial",
            "Cómo obtenerlo": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "Sistema": "Documentación",
            "Cómo obtenerlo": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "Sistema": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "Sistema": "Privacidad",
            "Cómo obtenerlo": "No se encontró página en magnitude.dev"
          }
        ],
        "note": "Versión revisada: 0.3.52, publicada el 24 de diciembre de 2026; último commit visto el 25 de diciembre de 2026. Magnitude es gratuito; cada modelo tiene su licencia."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones y API",
        "content": [
          "**Estos puntos proceden de la documentación del creador y no se han probado.**"
        ],
        "items": [
          "**API local.** Puntos de acceso compatibles con OpenAI y Anthropic en el puerto 10100.",
          "**Cerrada por defecto.** La API solo es accesible desde el mismo equipo hasta que actives el acceso por red con clave API.",
          "**Agentes.** Configuración con un clic para Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi y Cline.",
          "**Elección de modelos.** Cualquier modelo GGUF de Hugging Face de una familia compatible.",
          "**Ajuste automático.** Los núcleos y la decodificación especulativa se ajustan a tu hardware al descargar el modelo.",
          "**Velocidad.** La [página de benchmarks](https://magnitude.dev/benchmarks) publica resultados del creador por equipo; son sus cifras."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Mejor si"
        ],
        "rows": [
          {
            "Herramienta": "[Strata](/es/power-local-llm/strata-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licencia": "MIT",
            "Mejor si": "Buscas otro motor que reparta modelos grandes entre GPU, RAM y SSD"
          },
          {
            "Herramienta": "[KoboldCpp](/es/power-local-llm/koboldcpp-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licencia": "AGPL-3.0",
            "Mejor si": "Quieres un programa portátil con muchos ajustes"
          },
          {
            "Herramienta": "[Lemonade](/es/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licencia": "Apache 2.0",
            "Mejor si": "Buscas un servidor local centrado en hardware AMD"
          },
          {
            "Herramienta": "[Rapid-MLX](/es/power-local-llm/rapid-mlx-review)",
            "Plataformas": "Mac",
            "Licencia": "Apache 2.0",
            "Mejor si": "Solo usas Mac y quieres un servidor basado en MLX"
          }
        ],
        "note": "Comprueba plataformas y licencias en cada proyecto; ninguno se comparó mediante pruebas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Magnitude necesita Ollama o LM Studio?",
            "a": "No. El creador indica que tiene su propio motor de inferencia, así que no hace falta ninguno."
          },
          {
            "q": "¿Funciona sin Internet?",
            "a": "Según la documentación, no hace falta conexión una vez descargado el modelo. Las descargas y actualizaciones siguen usando la red."
          },
          {
            "q": "¿Leer desde el SSD lo desgasta?",
            "a": "El creador sostiene que la transmisión solo lee y por tanto no desgasta la memoria flash; es una afirmación suya."
          },
          {
            "q": "¿Puede usarlo otro ordenador?",
            "a": "Sí, tras activar el acceso por red en los ajustes y usar la clave API generada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Magnitude merece una prueba si tus modelos superan la memoria gráfica y quieres que tu agente de código los use en local. Está en la versión 0.3.x, cambia deprisa, tiene avisos abiertos sobre velocidad y carga y no muestra política de privacidad: pruébalo con un modelo fácil de borrar y mide la velocidad en tu equipo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Magnitude](https://magnitude.dev), [descarga](https://magnitude.dev/download), [modelos](https://magnitude.dev/models) y [benchmarks](https://magnitude.dev/benchmarks), leídos el 25 de diciembre de 2026.",
          "[Documentación de Magnitude](https://docs.magnitude.dev), páginas de instalación, hardware, acceso por red y FAQ, leídas el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/magnitudedev/magnitude), README, versiones e incidencias 355, 383 y 460, leídos el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Strata](/es/power-local-llm/strata-review) — modelos grandes en GPU, RAM y SSD.",
          "[Reseña de KoboldCpp](/es/power-local-llm/koboldcpp-review) — programa portátil para modelos locales.",
          "[Reseña de Lemonade](/es/power-local-llm/lemonade-review) — servidor local de modelos.",
          "[Reseña de Rapid-MLX](/es/power-local-llm/rapid-mlx-review) — servidor para Apple Silicon.",
          "[Directorio de software de IA local](/es/directory) — todas las herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Requisitos do Magnitude: confira antes de instalar",
    "seoTitle": "Requisitos do Magnitude: confira antes de instalar",
    "intro": "[Magnitude](https://magnitude.dev) é um motor de inferência gratuito com aplicativo de desktop, sob licença Apache 2.0, que segundo o criador distribui modelos abertos entre memória de vídeo, RAM e SSD para que modelos grandes rodem em Macs e PCs comuns. Esta análise usa o site oficial, a documentação e o repositório no GitHub; a PromptQuorum não instalou nem testou o Magnitude.",
    "metaDescription": "Magnitude pede macOS 15, Windows 10 ou glibc 2.34, e CUDA só a partir das placas RTX 30. Veja também relatos abertos sobre velocidade e carga.",
    "twitterDescription": "Magnitude roda modelos abertos com GPU, RAM e SSD. Confira os limites do sistema e os relatos de lentidão antes de instalar.",
    "audience": "Para quem quer rodar modelos abertos como IA local no próprio Mac ou PC e conhecer, antes de instalar, os limites do sistema, a privacidade e os problemas conhecidos.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude análise",
      "magnitude motor de inferência",
      "magnitude ia local",
      "requisitos do magnitude",
      "baixar magnitude",
      "modelos no ssd"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude é um motor gratuito e de código aberto para rodar modelos abertos no seu próprio computador, com aplicativo para macOS, Windows e Linux.** **Confira primeiro o sistema e a placa de vídeo: eles decidem se o computador usa a GPU ou calcula só na CPU.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Magnitude vai rodar no meu computador?",
        "answer": "Segundo a documentação, ele roda em Macs Apple Silicon com Metal, em Macs Intel apenas na CPU e no Windows e Linux com CPU, GPU NVIDIA CUDA compatível ou GPU Vulkan.",
        "bullets": [
          "Não há uma memória mínima fixa indicada.",
          "Modelos maiores pedem mais memória e disco.",
          "Um SSD NVMe rápido pesa quando o modelo vai para o disco."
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
        "label": "O que é o Magnitude?",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos e API",
        "anchor": "key-features"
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
            "text": "Magnitude é um motor de inferência local com aplicativo que guarda parte do modelo no SSD para ultrapassar a memória de vídeo."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um aplicativo, ele mede seu computador, sugere modelos e deixa seu agente de código usá-los na própria máquina."
          }
        ],
        "items": [
          "Licença Apache 2.0, gratuito, sem plano pago anunciado.",
          "Versão 0.3.52 de 24 de dezembro de 2026; houve commits em 25 de dezembro de 2026.",
          "Conecta-se a agentes como Pi, OpenCode, Codex e Claude Code.",
          "Os números de velocidade do criador não foram verificados e há relatos de usuários com resultados mais lentos.",
          "Não encontramos política de privacidade no site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, na documentação e no repositório lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem mediu o Magnitude."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Magnitude",
        "content": "**Confira primeiro o sistema e a placa de vídeo e depois decida quanto pesam os números de velocidade do criador.**",
        "items": [
          "Limites do sistema: a documentação cita [macOS 15 ou mais recente](https://docs.magnitude.dev/installation/macos), [Windows 10 versão 1809 ou mais recente](https://docs.magnitude.dev/installation/windows) e [glibc 2.34 ou mais recente](https://docs.magnitude.dev/installation/linux) no Linux.",
          "Limites de GPU: segundo a [página de hardware](https://docs.magnitude.dev/hardware), CUDA é usado a partir de NVIDIA Ampere (série RTX 30), outras GPUs precisam de Vulkan 1.3 e o Docker no Mac usa só a CPU.",
          "Problemas conhecidos: há relatos abertos de [velocidade muito abaixo da estimada em um M1 Max](https://github.com/magnitudedev/magnitude/issues/383), [desempenho baixo com CUDA](https://github.com/magnitudedev/magnitude/issues/460) e [um modelo Vulkan que não carrega](https://github.com/magnitudedev/magnitude/issues/355).",
          "Privacidade: o criador afirma que prompts, arquivos e modelos ficam na sua máquina. Não achamos política de privacidade nem termos, e o próprio site usa ferramentas de análise.",
          "Alternativas: [Strata](/pt/power-local-llm/strata-review), outro motor que usa o SSD, ou [KoboldCpp](/pt/power-local-llm/koboldcpp-review), um programa consolidado em arquivo único."
        ],
        "note": "Os relatos são de usuários em versões específicas; não os reproduzimos."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "O que é o Magnitude?",
        "content": [
          "**Magnitude é um motor de inferência que carrega um modelo aberto em camadas e o entrega aos seus aplicativos e agentes.** Segundo o criador, as camadas comuns e as partes mais usadas de um modelo esparso de especialistas ficam na memória de vídeo, o nível seguinte na RAM e o resto no SSD.",
          "O código está em [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) e o site indica a Magnitude AI Inc. como titular dos direitos. O aplicativo recomenda modelos depois de medir o computador; a [página de modelos](https://magnitude.dev/models) informa downloads de cerca de 1 GB a mais de 250 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o instalador na [página oficial](https://magnitude.dev/download) ou instale apenas a linha de comando em um servidor.**"
        ],
        "columns": [
          "Sistema",
          "Como obter"
        ],
        "rows": [
          {
            "Sistema": "macOS (Apple Silicon ou Intel)",
            "Como obter": "[instalador .dmg](https://magnitude.dev/download)"
          },
          {
            "Sistema": "Windows (x64 ou ARM64)",
            "Como obter": "[instalador .exe](https://magnitude.dev/download)"
          },
          {
            "Sistema": "Linux (x64 ou ARM64)",
            "Como obter": "[.deb, .rpm ou .pkg.tar.zst](https://magnitude.dev/download); o pacote do Arch é só x64"
          },
          {
            "Sistema": "Servidor ou terminal",
            "Como obter": "[apenas CLI](https://docs.magnitude.dev/installation/cli-only) ou [imagem Docker](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "Sistema": "Site oficial",
            "Como obter": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "Sistema": "Documentação",
            "Como obter": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "Sistema": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "Sistema": "Privacidade",
            "Como obter": "Nenhuma página encontrada em magnitude.dev"
          }
        ],
        "note": "Versão analisada: 0.3.52, publicada em 24 de dezembro de 2026; último commit visto em 25 de dezembro de 2026. O Magnitude é gratuito; cada modelo tem sua licença."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos e API",
        "content": [
          "**Estes pontos vêm da documentação do criador e não foram testados.**"
        ],
        "items": [
          "**API local.** Endpoints compatíveis com OpenAI e Anthropic na porta 10100.",
          "**Fechada por padrão.** A API só é acessível no mesmo computador até você ativar o acesso pela rede com chave de API.",
          "**Agentes.** Configuração em um clique para Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi e Cline.",
          "**Escolha de modelos.** Qualquer modelo GGUF do Hugging Face de uma família compatível.",
          "**Ajuste automático.** Kernels e decodificação especulativa são ajustados ao seu hardware no download do modelo.",
          "**Velocidade.** A [página de benchmarks](https://magnitude.dev/benchmarks) publica resultados do criador por máquina; são números dele."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Melhor se"
        ],
        "rows": [
          {
            "Ferramenta": "[Strata](/pt/power-local-llm/strata-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licença": "MIT",
            "Melhor se": "Você quer outro motor que distribua modelos grandes entre GPU, RAM e SSD"
          },
          {
            "Ferramenta": "[KoboldCpp](/pt/power-local-llm/koboldcpp-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licença": "AGPL-3.0",
            "Melhor se": "Você quer um programa portátil com muitos ajustes"
          },
          {
            "Ferramenta": "[Lemonade](/pt/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Licença": "Apache 2.0",
            "Melhor se": "Você procura um servidor local voltado a hardware AMD"
          },
          {
            "Ferramenta": "[Rapid-MLX](/pt/power-local-llm/rapid-mlx-review)",
            "Plataformas": "Mac",
            "Licença": "Apache 2.0",
            "Melhor se": "Você usa apenas Mac e quer um servidor baseado em MLX"
          }
        ],
        "note": "Confira plataformas e licenças em cada projeto; nenhum foi comparado em testes."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Magnitude precisa de Ollama ou LM Studio?",
            "a": "Não. O criador informa que ele tem motor próprio, então nenhum dos dois é necessário."
          },
          {
            "q": "Funciona sem internet?",
            "a": "Segundo a documentação, não é preciso conexão depois de baixar o modelo. Downloads e atualizações continuam usando a rede."
          },
          {
            "q": "Ler do SSD desgasta o disco?",
            "a": "O criador diz que o streaming só lê e por isso não desgasta a memória flash; é uma declaração dele."
          },
          {
            "q": "Outro computador pode usar?",
            "a": "Sim, depois de ativar o acesso pela rede nas configurações e usar a chave de API gerada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Vale testar o Magnitude se seus modelos não cabem na memória de vídeo e você quer que o agente de código os use localmente. Ele está na versão 0.3.x, muda depressa, tem relatos abertos sobre velocidade e carregamento e não mostra política de privacidade: experimente com um modelo fácil de apagar e meça a velocidade na sua máquina."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Magnitude](https://magnitude.dev), [download](https://magnitude.dev/download), [modelos](https://magnitude.dev/models) e [benchmarks](https://magnitude.dev/benchmarks), lidos em 25 de dezembro de 2026.",
          "[Documentação do Magnitude](https://docs.magnitude.dev), páginas de instalação, hardware, acesso pela rede e FAQ, lidas em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/magnitudedev/magnitude), README, versões e issues 355, 383 e 460, lidos em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Strata](/pt/power-local-llm/strata-review) — modelos grandes em GPU, RAM e SSD.",
          "[Análise do KoboldCpp](/pt/power-local-llm/koboldcpp-review) — programa portátil para modelos locais.",
          "[Análise do Lemonade](/pt/power-local-llm/lemonade-review) — servidor local de modelos.",
          "[Análise do Rapid-MLX](/pt/power-local-llm/rapid-mlx-review) — servidor para Apple Silicon.",
          "[Diretório de software de IA local](/pt/directory) — todas as ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Magnitudeの動作要件：導入前に確認すること",
    "seoTitle": "Magnitudeの動作要件：導入前に確認すること",
    "intro": "[Magnitude](https://magnitude.dev)は、Apache 2.0ライセンスの無料の推論エンジン兼デスクトップアプリです。開発元によると、公開モデルをGPUメモリ、RAM、SSDに分散して配置し、一般的なMacやPCで大きなモデルを動かします。この記事は公式サイト、ドキュメント、GitHubリポジトリに基づくもので、PromptQuorumはMagnitudeをインストールもテストもしていません。",
    "metaDescription": "MagnitudeはmacOS 15、Windows 10、glibc 2.34以上が前提で、CUDAはRTX 30以降。速度と読み込みに関する未解決の報告も紹介します。",
    "twitterDescription": "MagnitudeはGPU・RAM・SSDで公開モデルを動かします。導入前にOSとGPUの条件、速度の報告を確認しましょう。",
    "audience": "自分のMacやPCで公開モデルをローカルAIとして動かしたい人向けに、導入前のシステム条件、プライバシー、既知の問題を整理します。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude レビュー",
      "magnitude 推論エンジン",
      "magnitude ローカルAI",
      "magnitude 動作要件",
      "magnitude ダウンロード",
      "SSD 大規模モデル"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitudeは、公開モデルを手元のハードウェアで動かす無料のオープンソースエンジンで、macOS・Windows・Linux向けアプリがあります。** **最初に確認したいのはOSとグラフィックカードです。GPUで動くかCPUだけになるかが決まります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "自分のパソコンでMagnitudeは動きますか？",
        "answer": "ドキュメントによると、Apple Silicon MacではMetal、Intel MacはCPUのみ、WindowsとLinuxはCPU、対応するNVIDIA CUDA GPU、またはVulkan GPUで動作します。",
        "bullets": [
          "固定の最小メモリは示されていません。",
          "大きいモデルほど多くのメモリとディスクが必要です。",
          "モデルがディスクに及ぶ場合は高速なNVMe SSDが重要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐに分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Magnitudeとは",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能とAPI",
        "anchor": "key-features"
      },
      {
        "label": "代替ツール",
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
            "text": "Magnitudeは、モデルの一部をSSDに置いてGPUメモリを超える大きさにも対応するローカル推論エンジンとアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを入れるとパソコンを測定してモデルを提案し、コーディングエージェントが自分のマシン上のモデルを使えるようになります。"
          }
        ],
        "items": [
          "ライセンスはApache 2.0で無料、有料プランの記載はありません。",
          "バージョン0.3.52は2026年12月24日公開で、12月25日にもコミットがあります。",
          "Pi、OpenCode、Codex、Claude Codeなどのエージェントに接続できます。",
          "開発元の速度値は独立して確認されておらず、遅いという利用者の報告があります。",
          "公式サイトにプライバシーポリシーは見つかりませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に読んだ公式サイト、ドキュメント、リポジトリに基づきます。PromptQuorumはインストールも実行も計測もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Magnitudeをインストールする前に",
        "content": "**まずOSとグラフィックカードを確認し、そのうえで開発元の速度値をどこまで重視するか判断してください。**",
        "items": [
          "システム条件：ドキュメントは[macOS 15以降](https://docs.magnitude.dev/installation/macos)、[Windows 10 バージョン1809以降](https://docs.magnitude.dev/installation/windows)、Linuxは[glibc 2.34以降](https://docs.magnitude.dev/installation/linux)としています。",
          "GPU条件：[ハードウェアのページ](https://docs.magnitude.dev/hardware)によると、CUDAはNVIDIA Ampere（RTX 30シリーズ）以降で使われ、他のGPUはVulkan 1.3が必要で、MacのDockerはCPUのみです。",
          "既知の問題：[M1 Maxで推定よりかなり遅い](https://github.com/magnitudedev/magnitude/issues/383)、[CUDAの性能が低い](https://github.com/magnitudedev/magnitude/issues/460)、[Vulkanでモデルが読み込めない](https://github.com/magnitudedev/magnitude/issues/355)という未解決の利用者報告があります。",
          "プライバシー：開発元は、プロンプト、ファイル、モデルは手元の端末に残ると述べています。プライバシーポリシーや利用規約は見つからず、サイト自体はアクセス解析を使っています。",
          "代替：SSDを活用する別のエンジンの[Strata](/ja/power-local-llm/strata-review)や、実績ある単一ファイル型の[KoboldCpp](/ja/power-local-llm/koboldcpp-review)があります。"
        ],
        "note": "これらは特定のバージョンに対する個別の利用者報告で、当サイトでは再現していません。"
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "Magnitudeとは",
        "content": [
          "**Magnitudeは公開モデルを階層的に読み込み、アプリやエージェントに提供する推論エンジンです。** 開発元によると、疎なMoEモデルの共通層とよく使う部分はGPUメモリに、次の層はRAMに、残りはSSDに置かれます。",
          "コードは[magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)にあり、サイトは権利者としてMagnitude AI Inc.を挙げています。アプリは端末を測定してからモデルを推奨し、[モデル一覧](https://magnitude.dev/models)ではダウンロード容量が約1 GBから250 GB超まで示されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**[公式ダウンロードページ](https://magnitude.dev/download)からインストーラーを取得するか、サーバーにはコマンドラインのみを入れます。**"
        ],
        "columns": [
          "対象",
          "入手方法"
        ],
        "rows": [
          {
            "対象": "macOS（Apple SiliconまたはIntel）",
            "入手方法": "[.dmgインストーラー](https://magnitude.dev/download)"
          },
          {
            "対象": "Windows（x64またはARM64）",
            "入手方法": "[.exeインストーラー](https://magnitude.dev/download)"
          },
          {
            "対象": "Linux（x64またはARM64）",
            "入手方法": "[.deb、.rpm、.pkg.tar.zst](https://magnitude.dev/download)（Arch向けはx64のみ）"
          },
          {
            "対象": "サーバー・端末",
            "入手方法": "[CLIのみ](https://docs.magnitude.dev/installation/cli-only)または[Dockerイメージ](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "対象": "公式サイト",
            "入手方法": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "対象": "ドキュメント",
            "入手方法": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "対象": "ソースコード",
            "入手方法": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "対象": "プライバシー",
            "入手方法": "magnitude.devにページは見つかりません"
          }
        ],
        "note": "確認したバージョンは2026年12月24日公開の0.3.52で、最新のコミットは2026年12月25日です。Magnitudeは無料で、モデルには個別のライセンスがあります。"
      },
      "features": {
        "id": "key-features",
        "title": "機能とAPI",
        "content": [
          "**以下は開発元ドキュメントの内容で、当サイトでは検証していません。**"
        ],
        "items": [
          "**ローカルAPI。** OpenAI互換とAnthropic互換のエンドポイントをポート10100で提供します。",
          "**初期状態は非公開。** APIキー付きのネットワークアクセスを有効にするまで、同じ端末からのみ利用できます。",
          "**エージェント連携。** Pi、OpenCode、Hermes、OpenClaw、Codex、Claude Code、Oh My Pi、Clineをワンクリックで設定できます。",
          "**モデル選択。** 対応ファミリーのHugging FaceのGGUFモデルを使えます。",
          "**自動チューニング。** モデルのダウンロード時にカーネルと投機的デコードをハードウェアに合わせます。",
          "**速度値。** [ベンチマークページ](https://magnitude.dev/benchmarks)は開発元が報告した結果で、当サイトの測定ではありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替ツール",
        "columns": [
          "ツール",
          "対応OS",
          "ライセンス",
          "向いている場合"
        ],
        "rows": [
          {
            "ツール": "[Strata](/ja/power-local-llm/strata-review)",
            "対応OS": "Windows, Linux, Mac",
            "ライセンス": "MIT",
            "向いている場合": "GPU・RAM・SSDに大きなモデルを分散する別のエンジンを使いたい"
          },
          {
            "ツール": "[KoboldCpp](/ja/power-local-llm/koboldcpp-review)",
            "対応OS": "Windows, Linux, Mac",
            "ライセンス": "AGPL-3.0",
            "向いている場合": "設定項目の多いポータブルなプログラムがよい"
          },
          {
            "ツール": "[Lemonade](/ja/power-local-llm/lemonade-review)",
            "対応OS": "Windows, Linux, Mac",
            "ライセンス": "Apache 2.0",
            "向いている場合": "AMDハードウェアを重視したローカルサーバーを探している"
          },
          {
            "ツール": "[Rapid-MLX](/ja/power-local-llm/rapid-mlx-review)",
            "対応OS": "Mac",
            "ライセンス": "Apache 2.0",
            "向いている場合": "Macだけを使い、MLXベースのサーバーがよい"
          }
        ],
        "note": "対応OSとライセンスは各プロジェクトで確認してください。テストによる比較はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OllamaやLM Studioは必要ですか？",
            "a": "不要です。開発元は独自の推論エンジンを持つと説明しています。"
          },
          {
            "q": "インターネットなしで使えますか？",
            "a": "ドキュメントによると、モデルを一度ダウンロードすれば接続は不要です。ダウンロードと更新にはネットワークを使います。"
          },
          {
            "q": "SSDからの読み出しで寿命は縮みますか？",
            "a": "開発元は読み出しのみのためフラッシュの摩耗はないとしています。これは開発元の説明です。"
          },
          {
            "q": "別のパソコンから使えますか？",
            "a": "はい。設定でネットワークアクセスを有効にし、生成されたAPIキーを使います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "モデルがGPUメモリに収まらず、コーディングエージェントからローカルで使いたい場合は試す価値があります。ただしバージョン0.3.x台で変化が速く、速度や読み込みの未解決報告があり、プライバシーポリシーも見当たりません。削除しやすいモデルで試し、自分の端末で速度を確かめてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Magnitude公式サイト](https://magnitude.dev)、[ダウンロード](https://magnitude.dev/download)、[モデル](https://magnitude.dev/models)、[ベンチマーク](https://magnitude.dev/benchmarks)（2026年12月25日閲覧）。",
          "[Magnitudeドキュメント](https://docs.magnitude.dev)のインストール、ハードウェア、ネットワーク、FAQ（2026年12月25日閲覧）。",
          "[GitHubリポジトリ](https://github.com/magnitudedev/magnitude)のREADME、リリース、Issue 355・383・460（2026年12月25日閲覧）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Strataの紹介](/ja/power-local-llm/strata-review) — GPU・RAM・SSDで大きなモデルを動かす。",
          "[KoboldCppの紹介](/ja/power-local-llm/koboldcpp-review) — ポータブルなローカル実行ツール。",
          "[Lemonadeの紹介](/ja/power-local-llm/lemonade-review) — ローカルモデルサーバー。",
          "[Rapid-MLXの紹介](/ja/power-local-llm/rapid-mlx-review) — Apple Silicon向けサーバー。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全体一覧。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Magnitude 系统要求：安装前需要确认什么",
    "seoTitle": "Magnitude 系统要求：安装前需要确认什么",
    "intro": "[Magnitude](https://magnitude.dev) 是一款免费的推理引擎和桌面应用，采用 Apache 2.0 许可证。开发者称它把开放模型分布到显存、内存和 SSD 上，让更大的模型能在普通 Mac 和 PC 上运行。本文依据官方网站、文档和 GitHub 仓库撰写；PromptQuorum 没有安装或测试 Magnitude。",
    "metaDescription": "Magnitude 要求 macOS 15、Windows 10 或 glibc 2.34，CUDA 从 RTX 30 系列起。本文同时列出关于速度和模型加载的未解决反馈。",
    "twitterDescription": "Magnitude 用 GPU、内存和 SSD 运行开放模型。安装前请核对系统与显卡限制以及速度反馈。",
    "audience": "适合想在自己的 Mac 或 PC 上把开放模型作为本地 AI 运行、并在安装前了解系统限制、隐私情况和已知问题的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude 评测",
      "magnitude 推理引擎",
      "magnitude 本地 AI",
      "magnitude 系统要求",
      "magnitude 下载",
      "SSD 运行大模型"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude 是一款免费的开源引擎，用自己的硬件运行开放模型，提供 macOS、Windows 和 Linux 应用。** **先确认操作系统和显卡：它们决定你的电脑能否使用 GPU，还是只能用 CPU。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Magnitude 能在我的电脑上运行吗？",
        "answer": "文档显示：Apple Silicon Mac 使用 Metal，Intel Mac 仅用 CPU，Windows 和 Linux 可用 CPU、受支持的 NVIDIA CUDA 显卡或 Vulkan 显卡。",
        "bullets": [
          "没有给出固定的最低内存。",
          "模型越大，需要的内存和磁盘越多。",
          "模型溢出到磁盘时，快速的 NVMe SSD 很重要。"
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
        "label": "什么是 Magnitude",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能与 API",
        "anchor": "key-features"
      },
      {
        "label": "替代工具",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Magnitude 是一款本地推理引擎和应用，把模型的一部分放在 SSD 上，使模型可以大于显存。"
          },
          {
            "type": "plain-terms",
            "text": "安装一个应用后，它会测量你的电脑、推荐模型，并让你的编程智能体在本机使用这些模型。"
          }
        ],
        "items": [
          "许可证为 Apache 2.0，免费，未列出付费方案。",
          "0.3.52 版于 2026 年 12 月 24 日发布，2026 年 12 月 25 日仍有提交。",
          "可连接 Pi、OpenCode、Codex、Claude Code 等智能体。",
          "开发者公布的速度未经独立核实，已有用户反馈速度更慢。",
          "官网未找到隐私政策页面。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026 年 12 月 25 日读取的官网、文档和仓库。PromptQuorum 未安装、运行或测速 Magnitude。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Magnitude 之前",
        "content": "**先核对操作系统和显卡，再决定开发者公布的速度数据对你有多重要。**",
        "items": [
          "系统限制：文档要求 [macOS 15 或更高](https://docs.magnitude.dev/installation/macos)、[Windows 10 版本 1809 或更高](https://docs.magnitude.dev/installation/windows)，Linux 需 [glibc 2.34 或更高](https://docs.magnitude.dev/installation/linux)。",
          "显卡限制：根据[硬件页面](https://docs.magnitude.dev/hardware)，CUDA 从 NVIDIA Ampere（RTX 30 系列）起使用，其他显卡需要 Vulkan 1.3，Mac 上的 Docker 仅用 CPU。",
          "已知问题：用户提交的未解决反馈包括 [M1 Max 上速度远低于预估](https://github.com/magnitudedev/magnitude/issues/383)、[CUDA 性能偏低](https://github.com/magnitudedev/magnitude/issues/460) 以及 [Vulkan 下模型无法加载](https://github.com/magnitudedev/magnitude/issues/355)。",
          "隐私：开发者称提示词、文件和模型都保留在本机。我们没有找到隐私政策或使用条款，官网本身使用访问分析工具。",
          "替代方案：同样利用 SSD 的 [Strata](/zh/power-local-llm/strata-review)，或成熟的单文件程序 [KoboldCpp](/zh/power-local-llm/koboldcpp-review)。"
        ],
        "note": "以上是针对特定版本的个别用户反馈，本站没有复现。"
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "什么是 Magnitude",
        "content": [
          "**Magnitude 是一款推理引擎，分层加载开放模型，并提供给你的应用和智能体使用。** 开发者称，稀疏 MoE 模型的共享层和最常用部分放在显存中，下一层放在内存中，其余放在 SSD 上。",
          "代码位于 [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)，官网将 Magnitude AI Inc. 列为版权方。应用先测量电脑再推荐模型；[模型页面](https://magnitude.dev/models)列出的下载大小从约 1 GB 到 250 GB 以上。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从[官方下载页](https://magnitude.dev/download)获取安装程序，服务器上可只安装命令行版。**"
        ],
        "columns": [
          "系统",
          "获取方式"
        ],
        "rows": [
          {
            "系统": "macOS（Apple Silicon 或 Intel）",
            "获取方式": "[.dmg 安装程序](https://magnitude.dev/download)"
          },
          {
            "系统": "Windows（x64 或 ARM64）",
            "获取方式": "[.exe 安装程序](https://magnitude.dev/download)"
          },
          {
            "系统": "Linux（x64 或 ARM64）",
            "获取方式": "[.deb、.rpm 或 .pkg.tar.zst](https://magnitude.dev/download)，Arch 包仅支持 x64"
          },
          {
            "系统": "服务器或终端",
            "获取方式": "[仅命令行](https://docs.magnitude.dev/installation/cli-only)或 [Docker 镜像](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "系统": "官方网站",
            "获取方式": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "系统": "文档",
            "获取方式": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "系统": "源代码",
            "获取方式": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "系统": "隐私政策",
            "获取方式": "magnitude.dev 上未找到相关页面"
          }
        ],
        "note": "本文核对的版本为 2026 年 12 月 24 日发布的 0.3.52，最近看到的提交为 2026 年 12 月 25 日。Magnitude 免费，模型文件各有自己的许可证。"
      },
      "features": {
        "id": "key-features",
        "title": "功能与 API",
        "content": [
          "**以下内容来自开发者文档，未经本站测试。**"
        ],
        "items": [
          "**本地 API。** 在 10100 端口提供兼容 OpenAI 和 Anthropic 的接口。",
          "**默认不对外开放。** 启用带 API 密钥的网络访问之前，只能在本机访问。",
          "**智能体连接。** 可一键配置 Pi、OpenCode、Hermes、OpenClaw、Codex、Claude Code、Oh My Pi 和 Cline。",
          "**模型选择。** 支持系列中的任意 Hugging Face GGUF 模型。",
          "**自动调优。** 下载模型时针对你的硬件调整计算内核和推测解码。",
          "**速度数据。** [基准页面](https://magnitude.dev/benchmarks)是开发者公布的各机型结果，并非本站测量。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代工具",
        "columns": [
          "工具",
          "平台",
          "许可证",
          "更适合的情况"
        ],
        "rows": [
          {
            "工具": "[Strata](/zh/power-local-llm/strata-review)",
            "平台": "Windows, Linux, Mac",
            "许可证": "MIT",
            "更适合的情况": "想要另一款在显存、内存和 SSD 间分配大模型的引擎"
          },
          {
            "工具": "[KoboldCpp](/zh/power-local-llm/koboldcpp-review)",
            "平台": "Windows, Linux, Mac",
            "许可证": "AGPL-3.0",
            "更适合的情况": "想要设置丰富的便携程序"
          },
          {
            "工具": "[Lemonade](/zh/power-local-llm/lemonade-review)",
            "平台": "Windows, Linux, Mac",
            "许可证": "Apache 2.0",
            "更适合的情况": "想要侧重 AMD 硬件的本地服务器"
          },
          {
            "工具": "[Rapid-MLX](/zh/power-local-llm/rapid-mlx-review)",
            "平台": "Mac",
            "许可证": "Apache 2.0",
            "更适合的情况": "只用 Mac，想要基于 MLX 的服务器"
          }
        ],
        "note": "请在各项目页面核对平台和许可证；这些工具未经测试对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要 Ollama 或 LM Studio 吗？",
            "a": "不需要。开发者称它自带推理引擎。"
          },
          {
            "q": "不联网能用吗？",
            "a": "文档称模型下载完成后无需联网。下载和更新仍需网络。"
          },
          {
            "q": "从 SSD 读取会磨损硬盘吗？",
            "a": "开发者称流式加载只读取，不会造成闪存磨损；这是开发者的说法。"
          },
          {
            "q": "其他电脑可以使用吗？",
            "a": "可以，在设置中开启网络访问并使用生成的 API 密钥。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果模型超出显存、又想让编程智能体在本地使用，Magnitude 值得一试。它处于 0.3.x 版本，变化很快，有关于速度和加载的未解决反馈，且未见隐私政策；建议先用容易删除的模型尝试，并在自己的电脑上实测速度。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Magnitude 官网](https://magnitude.dev)、[下载页](https://magnitude.dev/download)、[模型](https://magnitude.dev/models)和[基准](https://magnitude.dev/benchmarks)，2026 年 12 月 25 日读取。",
          "[Magnitude 文档](https://docs.magnitude.dev)的安装、硬件、网络访问和常见问题页面，2026 年 12 月 25 日读取。",
          "[GitHub 仓库](https://github.com/magnitudedev/magnitude)的 README、版本发布以及 Issue 355、383、460，2026 年 12 月 25 日读取。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Strata 介绍](/zh/power-local-llm/strata-review) — 在显存、内存和 SSD 上运行大模型。",
          "[KoboldCpp 介绍](/zh/power-local-llm/koboldcpp-review) — 便携的本地模型运行器。",
          "[Lemonade 介绍](/zh/power-local-llm/lemonade-review) — 本地模型服务器。",
          "[Rapid-MLX 介绍](/zh/power-local-llm/rapid-mlx-review) — 面向 Apple Silicon 的服务器。",
          "[本地 AI 软件目录](/zh/directory) — 全部本地 AI 工具。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "متطلبات Magnitude: ما يجب التحقق منه قبل التثبيت",
    "seoTitle": "متطلبات Magnitude: ما يجب التحقق منه قبل التثبيت",
    "intro": "[Magnitude](https://magnitude.dev) محرك استدلال مجاني مع تطبيق سطح مكتب بترخيص Apache 2.0، ويقول مطوره إنه يوزّع النماذج المفتوحة بين ذاكرة الرسوميات وRAM وSSD كي تعمل نماذج أكبر على أجهزة Mac وPC العادية. تستند هذه المراجعة إلى الموقع الرسمي والوثائق ومستودع GitHub، ولم تثبّت PromptQuorum البرنامج أو تختبره.",
    "metaDescription": "يحتاج Magnitude إلى macOS 15 أو Windows 10 أو glibc 2.34، ويعمل CUDA ابتداءً من بطاقات RTX 30. نعرض أيضًا بلاغات مفتوحة عن السرعة والتحميل.",
    "twitterDescription": "يشغّل Magnitude النماذج المفتوحة عبر GPU وRAM وSSD. راجع حدود النظام وبلاغات البطء قبل التثبيت.",
    "audience": "لمن يريد تشغيل النماذج المفتوحة كذكاء اصطناعي محلي على جهازه ومعرفة حدود النظام والخصوصية والمشكلات المعروفة قبل التثبيت.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "مراجعة magnitude",
      "محرك استدلال magnitude",
      "magnitude ذكاء اصطناعي محلي",
      "متطلبات magnitude",
      "تنزيل magnitude",
      "تشغيل النماذج من ssd"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude محرك مجاني مفتوح المصدر لتشغيل النماذج المفتوحة على جهازك، مع تطبيق لأنظمة macOS وWindows وLinux.** **تحقق أولًا من نظام التشغيل وبطاقة الرسوميات، فهما يحددان هل يعمل جهازك على GPU أم على المعالج فقط.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل سيعمل Magnitude على جهازي؟",
        "answer": "تذكر الوثائق أنه يعمل على أجهزة Mac بمعالج Apple Silicon عبر Metal، وعلى أجهزة Intel Mac بالمعالج فقط، وعلى Windows وLinux بالمعالج أو ببطاقة NVIDIA CUDA مدعومة أو بطاقة Vulkan.",
        "bullets": [
          "لا يُذكر حد أدنى ثابت للذاكرة.",
          "النماذج الأكبر تحتاج ذاكرة ومساحة أكبر.",
          "قرص NVMe سريع مهم عندما ينتقل النموذج إلى القرص."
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
        "label": "ما هو Magnitude؟",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات وواجهة API",
        "anchor": "key-features"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "أسئلة شائعة",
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
            "text": "Magnitude محرك استدلال محلي وتطبيق يحتفظ بجزء من النموذج على SSD ليتجاوز حجم ذاكرة الرسوميات."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت تطبيقًا واحدًا فيقيس جهازك ويقترح نماذج ويتيح لوكيل البرمجة استخدامها على جهازك."
          }
        ],
        "items": [
          "الترخيص Apache 2.0 وهو مجاني دون خطة مدفوعة معلنة.",
          "الإصدار 0.3.52 صدر في 24 ديسمبر 2026، وهناك تحديثات للكود في 25 ديسمبر 2026.",
          "يتصل بوكلاء مثل Pi وOpenCode وCodex وClaude Code.",
          "أرقام السرعة من المطور ولم يتحقق منها طرف مستقل، وهناك بلاغات من مستخدمين عن بطء أكبر.",
          "لم نعثر على سياسة خصوصية في الموقع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع والوثائق والمستودع التي قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum البرنامج أو تشغّله أو تقسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Magnitude",
        "content": "**تحقق أولًا من نظام التشغيل وبطاقة الرسوميات، ثم قرر كم تعني لك أرقام السرعة التي ينشرها المطور.**",
        "items": [
          "حدود النظام: تذكر الوثائق [macOS 15 أو أحدث](https://docs.magnitude.dev/installation/macos) و[Windows 10 إصدار 1809 أو أحدث](https://docs.magnitude.dev/installation/windows) وعلى Linux [glibc 2.34 أو أحدث](https://docs.magnitude.dev/installation/linux).",
          "حدود GPU: وفق [صفحة العتاد](https://docs.magnitude.dev/hardware) يُستخدم CUDA ابتداءً من NVIDIA Ampere (سلسلة RTX 30)، وتحتاج البطاقات الأخرى إلى Vulkan 1.3، ويعمل Docker على Mac بالمعالج فقط.",
          "مشكلات معروفة: بلاغات مفتوحة من مستخدمين تصف [سرعة أقل كثيرًا من المقدّرة على M1 Max](https://github.com/magnitudedev/magnitude/issues/383) و[أداء CUDA ضعيفًا](https://github.com/magnitudedev/magnitude/issues/460) و[نموذجًا لا يُحمَّل مع Vulkan](https://github.com/magnitudedev/magnitude/issues/355).",
          "الخصوصية: يقول المطور إن الأوامر والملفات والنماذج تبقى على جهازك. لم نجد سياسة خصوصية أو شروط استخدام، والموقع نفسه يستخدم أدوات تحليل.",
          "بدائل: [Strata](/ar/power-local-llm/strata-review) وهو محرك آخر يستفيد من SSD، أو [KoboldCpp](/ar/power-local-llm/koboldcpp-review) وهو برنامج راسخ في ملف واحد."
        ],
        "note": "هذه بلاغات فردية لمستخدمين على إصدارات محددة ولم نعد إنتاجها."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "ما هو Magnitude؟",
        "content": [
          "**Magnitude محرك استدلال يحمّل النموذج المفتوح على مستويات ويقدمه لتطبيقاتك ووكلائك.** يقول المطور إن الطبقات المشتركة والأجزاء الأكثر استخدامًا من نموذج خبراء متناثر تبقى في ذاكرة الرسوميات، والمستوى التالي في RAM، والباقي على SSD.",
          "الكود في [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)، ويذكر الموقع Magnitude AI Inc. صاحبةً للحقوق. يقترح التطبيق النماذج بعد قياس جهازك، وتعرض [صفحة النماذج](https://magnitude.dev/models) أحجام تنزيل من نحو 1 GB إلى أكثر من 250 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل المثبّت من [صفحة التنزيل الرسمية](https://magnitude.dev/download)، أو ثبّت سطر الأوامر فقط على الخادم.**"
        ],
        "columns": [
          "النظام",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "النظام": "macOS (Apple Silicon أو Intel)",
            "طريقة الحصول": "[مثبّت ‎.dmg](https://magnitude.dev/download)"
          },
          {
            "النظام": "Windows (x64 أو ARM64)",
            "طريقة الحصول": "[مثبّت ‎.exe](https://magnitude.dev/download)"
          },
          {
            "النظام": "Linux (x64 أو ARM64)",
            "طريقة الحصول": "[‎.deb أو ‎.rpm أو ‎.pkg.tar.zst](https://magnitude.dev/download)، وحزمة Arch لمعمارية x64 فقط"
          },
          {
            "النظام": "خادم أو طرفية",
            "طريقة الحصول": "[سطر الأوامر فقط](https://docs.magnitude.dev/installation/cli-only) أو [صورة Docker](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "النظام": "الموقع الرسمي",
            "طريقة الحصول": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "النظام": "الوثائق",
            "طريقة الحصول": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "النظام": "الكود المصدري",
            "طريقة الحصول": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "النظام": "الخصوصية",
            "طريقة الحصول": "لم نجد صفحة على magnitude.dev"
          }
        ],
        "note": "الإصدار الذي راجعناه 0.3.52 المنشور في 24 ديسمبر 2026، وآخر تحديث للكود رأيناه في 25 ديسمبر 2026. البرنامج مجاني، ولكل نموذج ترخيصه."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات وواجهة API",
        "content": [
          "**هذه النقاط مأخوذة من وثائق المطور ولم نختبرها.**"
        ],
        "items": [
          "**واجهة API محلية.** نقاط وصول متوافقة مع OpenAI وAnthropic على المنفذ 10100.",
          "**مغلقة افتراضيًا.** لا يمكن الوصول إليها إلا من الجهاز نفسه حتى تفعّل الوصول عبر الشبكة بمفتاح API.",
          "**ربط الوكلاء.** إعداد بنقرة لكل من Pi وOpenCode وHermes وOpenClaw وCodex وClaude Code وOh My Pi وCline.",
          "**اختيار النماذج.** أي نموذج GGUF من Hugging Face من عائلة مدعومة.",
          "**ضبط تلقائي.** تُضبط النوى وفك الترميز التخميني وفق عتادك عند تنزيل النموذج.",
          "**أرقام السرعة.** [صفحة القياسات](https://magnitude.dev/benchmarks) تنشر نتائج أعلنها المطور لكل جهاز."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الترخيص",
          "تناسبك أكثر إذا"
        ],
        "rows": [
          {
            "الأداة": "[Strata](/ar/power-local-llm/strata-review)",
            "المنصات": "Windows, Linux, Mac",
            "الترخيص": "MIT",
            "تناسبك أكثر إذا": "أردت محركًا آخر يوزّع النماذج الكبيرة بين GPU وRAM وSSD"
          },
          {
            "الأداة": "[KoboldCpp](/ar/power-local-llm/koboldcpp-review)",
            "المنصات": "Windows, Linux, Mac",
            "الترخيص": "AGPL-3.0",
            "تناسبك أكثر إذا": "أردت برنامجًا محمولًا بإعدادات كثيرة"
          },
          {
            "الأداة": "[Lemonade](/ar/power-local-llm/lemonade-review)",
            "المنصات": "Windows, Linux, Mac",
            "الترخيص": "Apache 2.0",
            "تناسبك أكثر إذا": "أردت خادمًا محليًا يركّز على عتاد AMD"
          },
          {
            "الأداة": "[Rapid-MLX](/ar/power-local-llm/rapid-mlx-review)",
            "المنصات": "Mac",
            "الترخيص": "Apache 2.0",
            "تناسبك أكثر إذا": "كنت تستخدم Mac فقط وتريد خادمًا مبنيًا على MLX"
          }
        ],
        "note": "تحقق من المنصات والتراخيص في صفحة كل مشروع، فلم نقارنها باختبارات."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل يحتاج Magnitude إلى Ollama أو LM Studio؟",
            "a": "لا. يقول المطور إن له محرك استدلال خاصًا، فلا يلزم أي منهما."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "تذكر الوثائق أنه لا يلزم اتصال بعد تنزيل النموذج. أما التنزيلات والتحديثات فتستخدم الشبكة."
          },
          {
            "q": "هل تُتلف القراءة من SSD القرص؟",
            "a": "يقول المطور إن البث يقرأ فقط ولذلك لا يسبب اهتراء للذاكرة؛ وهذا تصريح من المطور."
          },
          {
            "q": "هل يمكن لجهاز آخر استخدامه؟",
            "a": "نعم، بعد تفعيل الوصول عبر الشبكة في الإعدادات واستخدام مفتاح API المُولَّد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Magnitude التجربة إن كانت نماذجك أكبر من ذاكرة الرسوميات وتريد لوكيل البرمجة استخدامها محليًا. لكنه في الإصدار 0.3.x ويتغير بسرعة وعليه بلاغات مفتوحة عن السرعة والتحميل ولا تظهر له سياسة خصوصية، فجرّبه بنموذج يسهل حذفه وقِس السرعة على جهازك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Magnitude](https://magnitude.dev) و[التنزيل](https://magnitude.dev/download) و[النماذج](https://magnitude.dev/models) و[القياسات](https://magnitude.dev/benchmarks)، قُرئت في 25 ديسمبر 2026.",
          "[وثائق Magnitude](https://docs.magnitude.dev) عن التثبيت والعتاد والوصول عبر الشبكة والأسئلة الشائعة، قُرئت في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/magnitudedev/magnitude): ملف README والإصدارات والبلاغات 355 و383 و460، قُرئت في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Strata](/ar/power-local-llm/strata-review) — نماذج كبيرة عبر GPU وRAM وSSD.",
          "[مراجعة KoboldCpp](/ar/power-local-llm/koboldcpp-review) — مشغّل محمول للنماذج المحلية.",
          "[مراجعة Lemonade](/ar/power-local-llm/lemonade-review) — خادم نماذج محلي.",
          "[مراجعة Rapid-MLX](/ar/power-local-llm/rapid-mlx-review) — خادم لأجهزة Apple Silicon.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Magnitude 시스템 요구 사항: 설치 전 확인할 점",
    "seoTitle": "Magnitude 시스템 요구 사항: 설치 전 확인할 점",
    "intro": "[Magnitude](https://magnitude.dev)는 Apache 2.0 라이선스의 무료 추론 엔진이자 데스크톱 앱입니다. 개발사에 따르면 공개 모델을 그래픽 메모리, RAM, SSD에 나누어 배치해 일반 Mac과 PC에서 큰 모델을 실행합니다. 이 글은 공식 웹사이트, 문서, GitHub 저장소를 바탕으로 하며 PromptQuorum은 Magnitude를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Magnitude는 macOS 15, Windows 10, glibc 2.34 이상이 필요하고 CUDA는 RTX 30부터입니다. 속도와 로딩 관련 미해결 신고도 정리했습니다.",
    "twitterDescription": "Magnitude는 GPU, RAM, SSD로 공개 모델을 실행합니다. 설치 전에 시스템·GPU 제한과 속도 신고를 확인하십시오.",
    "audience": "자신의 Mac이나 PC에서 공개 모델을 로컬 AI로 실행하려는 분이 설치 전에 시스템 제한, 개인정보 상황, 알려진 문제를 확인할 수 있도록 정리했습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Magnitude review",
    "targetKeywords": [
      "magnitude 리뷰",
      "magnitude 추론 엔진",
      "magnitude 로컬 AI",
      "magnitude 시스템 요구 사항",
      "magnitude 다운로드",
      "SSD 대형 모델"
    ],
    "current_models_mentioned": [
      "Qwen",
      "DeepSeek",
      "Gemma",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**Magnitude는 자신의 하드웨어에서 공개 모델을 실행하는 무료 오픈 소스 엔진으로 macOS, Windows, Linux용 앱이 있습니다.** **먼저 운영체제와 그래픽 카드를 확인하십시오. GPU를 쓰는지 CPU만 쓰는지가 여기서 결정됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "제 컴퓨터에서 Magnitude가 실행됩니까?",
        "answer": "문서에 따르면 Apple Silicon Mac은 Metal을 사용하고 Intel Mac은 CPU만 사용하며, Windows와 Linux는 CPU, 지원되는 NVIDIA CUDA GPU 또는 Vulkan GPU에서 실행됩니다.",
        "bullets": [
          "고정된 최소 메모리는 제시되지 않습니다.",
          "큰 모델일수록 메모리와 디스크가 더 필요합니다.",
          "모델이 디스크로 넘어가면 빠른 NVMe SSD가 중요합니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Magnitude란 무엇입니까",
        "anchor": "what-is-magnitude"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능과 API",
        "anchor": "key-features"
      },
      {
        "label": "대안 도구",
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
            "text": "Magnitude는 모델 일부를 SSD에 두어 그래픽 메모리보다 큰 모델도 다루는 로컬 추론 엔진 겸 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 설치하면 컴퓨터를 측정해 모델을 추천하고 코딩 에이전트가 내 컴퓨터의 모델을 쓰도록 연결합니다."
          }
        ],
        "items": [
          "라이선스는 Apache 2.0이며 무료이고 유료 요금제는 표시되어 있지 않습니다.",
          "0.3.52 버전은 2026년 12월 24일에 나왔고 2026년 12월 25일에도 커밋이 있었습니다.",
          "Pi, OpenCode, Codex, Claude Code 같은 에이전트에 연결됩니다.",
          "개발사의 속도 수치는 독립 검증되지 않았고 더 느리다는 사용자 신고가 있습니다.",
          "웹사이트에서 개인정보 처리방침을 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 웹사이트, 문서, 저장소를 바탕으로 합니다. PromptQuorum은 설치, 실행, 측정을 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Magnitude를 설치하기 전에",
        "content": "**먼저 운영체제와 그래픽 카드를 확인한 뒤 개발사의 속도 수치를 얼마나 믿을지 판단하십시오.**",
        "items": [
          "시스템 제한: 문서는 [macOS 15 이상](https://docs.magnitude.dev/installation/macos), [Windows 10 1809 버전 이상](https://docs.magnitude.dev/installation/windows), Linux는 [glibc 2.34 이상](https://docs.magnitude.dev/installation/linux)을 요구합니다.",
          "GPU 제한: [하드웨어 문서](https://docs.magnitude.dev/hardware)에 따르면 CUDA는 NVIDIA Ampere(RTX 30 시리즈)부터 쓰이고 다른 GPU는 Vulkan 1.3이 필요하며 Mac의 Docker는 CPU만 사용합니다.",
          "알려진 문제: [M1 Max에서 예상보다 훨씬 느림](https://github.com/magnitudedev/magnitude/issues/383), [낮은 CUDA 성능](https://github.com/magnitudedev/magnitude/issues/460), [Vulkan 모델 로딩 실패](https://github.com/magnitudedev/magnitude/issues/355)에 관한 미해결 사용자 신고가 있습니다.",
          "개인정보: 개발사는 프롬프트, 파일, 모델이 기기에 남는다고 밝힙니다. 처리방침이나 약관은 찾지 못했으며 웹사이트 자체는 분석 도구를 사용합니다.",
          "대안: SSD를 활용하는 다른 엔진인 [Strata](/ko/power-local-llm/strata-review)나 오래 쓰인 단일 파일 실행기 [KoboldCpp](/ko/power-local-llm/koboldcpp-review)가 있습니다."
        ],
        "note": "위 신고는 특정 버전에 대한 개별 사용자 보고이며 저희가 재현하지 않았습니다."
      },
      "overview": {
        "id": "what-is-magnitude",
        "title": "Magnitude란 무엇입니까",
        "content": [
          "**Magnitude는 공개 모델을 단계별로 불러와 앱과 에이전트에 제공하는 추론 엔진입니다.** 개발사에 따르면 희소 MoE 모델의 공통 층과 자주 쓰는 부분은 그래픽 메모리에, 다음 단계는 RAM에, 나머지는 SSD에 둡니다.",
          "코드는 [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)에 있고 웹사이트는 저작권자로 Magnitude AI Inc.를 표시합니다. 앱은 컴퓨터를 측정한 뒤 모델을 추천하며 [모델 페이지](https://magnitude.dev/models)의 다운로드 크기는 약 1 GB부터 250 GB 이상까지입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**[공식 다운로드 페이지](https://magnitude.dev/download)에서 설치 파일을 받거나 서버에는 명령줄 도구만 설치합니다.**"
        ],
        "columns": [
          "시스템",
          "받는 방법"
        ],
        "rows": [
          {
            "시스템": "macOS(Apple Silicon 또는 Intel)",
            "받는 방법": "[.dmg 설치 파일](https://magnitude.dev/download)"
          },
          {
            "시스템": "Windows(x64 또는 ARM64)",
            "받는 방법": "[.exe 설치 파일](https://magnitude.dev/download)"
          },
          {
            "시스템": "Linux(x64 또는 ARM64)",
            "받는 방법": "[.deb, .rpm 또는 .pkg.tar.zst](https://magnitude.dev/download), Arch 패키지는 x64만"
          },
          {
            "시스템": "서버 또는 터미널",
            "받는 방법": "[CLI 전용 설치](https://docs.magnitude.dev/installation/cli-only) 또는 [Docker 이미지](https://docs.magnitude.dev/installation/docker)"
          },
          {
            "시스템": "공식 웹사이트",
            "받는 방법": "[magnitude.dev](https://magnitude.dev)"
          },
          {
            "시스템": "문서",
            "받는 방법": "[docs.magnitude.dev](https://docs.magnitude.dev)"
          },
          {
            "시스템": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/magnitudedev/magnitude)"
          },
          {
            "시스템": "개인정보 처리방침",
            "받는 방법": "magnitude.dev에서 페이지를 찾지 못함"
          }
        ],
        "note": "확인한 버전은 2026년 12월 24일에 공개된 0.3.52이며 마지막으로 본 커밋은 2026년 12월 25일입니다. Magnitude는 무료이고 모델 파일에는 별도 라이선스가 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능과 API",
        "content": [
          "**아래 내용은 개발사 문서에서 가져온 것이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**로컬 API.** 10100 포트에서 OpenAI·Anthropic 호환 엔드포인트를 제공합니다.",
          "**기본은 비공개.** API 키를 쓰는 네트워크 접근을 켜기 전까지 같은 컴퓨터에서만 접속됩니다.",
          "**에이전트 연결.** Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi, Cline을 한 번의 클릭으로 설정합니다.",
          "**모델 선택.** 지원 계열의 Hugging Face GGUF 모델을 사용할 수 있습니다.",
          "**자동 튜닝.** 모델을 내려받을 때 커널과 추측 디코딩을 하드웨어에 맞춥니다.",
          "**속도 수치.** [벤치마크 페이지](https://magnitude.dev/benchmarks)는 개발사가 보고한 기기별 결과입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안 도구",
        "columns": [
          "도구",
          "플랫폼",
          "라이선스",
          "더 잘 맞는 경우"
        ],
        "rows": [
          {
            "도구": "[Strata](/ko/power-local-llm/strata-review)",
            "플랫폼": "Windows, Linux, Mac",
            "라이선스": "MIT",
            "더 잘 맞는 경우": "GPU·RAM·SSD에 큰 모델을 나누는 다른 엔진을 원할 때"
          },
          {
            "도구": "[KoboldCpp](/ko/power-local-llm/koboldcpp-review)",
            "플랫폼": "Windows, Linux, Mac",
            "라이선스": "AGPL-3.0",
            "더 잘 맞는 경우": "설정이 많은 휴대용 프로그램을 원할 때"
          },
          {
            "도구": "[Lemonade](/ko/power-local-llm/lemonade-review)",
            "플랫폼": "Windows, Linux, Mac",
            "라이선스": "Apache 2.0",
            "더 잘 맞는 경우": "AMD 하드웨어에 중점을 둔 로컬 서버를 찾을 때"
          },
          {
            "도구": "[Rapid-MLX](/ko/power-local-llm/rapid-mlx-review)",
            "플랫폼": "Mac",
            "라이선스": "Apache 2.0",
            "더 잘 맞는 경우": "Mac만 쓰고 MLX 기반 서버를 원할 때"
          }
        ],
        "note": "플랫폼과 라이선스는 각 프로젝트 페이지에서 확인하십시오. 테스트로 비교하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Ollama나 LM Studio가 필요합니까?",
            "a": "필요하지 않습니다. 개발사는 자체 추론 엔진이 있다고 설명합니다."
          },
          {
            "q": "인터넷 없이 작동합니까?",
            "a": "문서에 따르면 모델을 내려받은 뒤에는 연결이 필요 없습니다. 다운로드와 업데이트에는 네트워크를 씁니다."
          },
          {
            "q": "SSD에서 읽으면 수명이 줄어듭니까?",
            "a": "개발사는 읽기만 하므로 플래시 마모가 없다고 말합니다. 이는 개발사의 설명입니다."
          },
          {
            "q": "다른 컴퓨터에서 사용할 수 있습니까?",
            "a": "가능합니다. 설정에서 네트워크 접근을 켜고 생성된 API 키를 사용합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "모델이 그래픽 메모리보다 크고 코딩 에이전트가 이를 로컬에서 쓰게 하려면 Magnitude를 시험해 볼 만합니다. 다만 0.3.x 버전으로 빠르게 바뀌고 속도와 로딩에 관한 미해결 신고가 있으며 처리방침이 보이지 않으므로, 삭제하기 쉬운 모델로 시험하고 직접 속도를 재 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Magnitude 웹사이트](https://magnitude.dev), [다운로드](https://magnitude.dev/download), [모델](https://magnitude.dev/models), [벤치마크](https://magnitude.dev/benchmarks), 2026년 12월 25일 확인.",
          "[Magnitude 문서](https://docs.magnitude.dev)의 설치, 하드웨어, 네트워크 접근, FAQ, 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/magnitudedev/magnitude)의 README, 릴리스, 이슈 355·383·460, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Strata 소개](/ko/power-local-llm/strata-review) — GPU·RAM·SSD에서 큰 모델 실행.",
          "[KoboldCpp 소개](/ko/power-local-llm/koboldcpp-review) — 휴대용 로컬 모델 실행기.",
          "[Lemonade 소개](/ko/power-local-llm/lemonade-review) — 로컬 모델 서버.",
          "[Rapid-MLX 소개](/ko/power-local-llm/rapid-mlx-review) — Apple Silicon용 서버.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 모든 로컬 AI 도구."
        ]
      }
    }
  },
}
