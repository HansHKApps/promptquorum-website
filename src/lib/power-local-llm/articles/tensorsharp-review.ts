// TensorSharp Review: .NET inference engine with TensorAgent desktop app (Zhongkai Fu)
// Slug: tensorsharp-review
// Companions: ollama-review, shimmy-review, koboldcpp-review
// Sources (all read 2026-12-25, no hands-on testing): tensorsharp.ai (home, tensoragent.html; /privacy.html 404), GitHub
// zhongkaifu/TensorSharp (README, docs/tensoragent_desktop.md, USAGE.md, release v2026.12.09, commits, issues, InfoPlist language folders).
// Latest release v2026.12.09 (2026-12-09); newest substantive commit 2026-12-23 -> no stale warning.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://tensorsharp.ai",
    "nugget": {
      "angle": "the server has no authentication or TLS",
      "fact": "The README states that the server listens on 0.0.0.0:5000 with no built-in authentication or TLS and should be kept behind a firewall or an authenticated HTTPS reverse proxy.",
      "sourceUrl": "https://github.com/zhongkaifu/TensorSharp#readme",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "TensorSharp Review: No Built-In Server Authentication",
    "seoTitle": "TensorSharp Review: No Built-In Server Authentication",
    "intro": "TensorSharp is a BSD-3-Clause inference engine written for .NET by Zhongkai Fu. It runs GGUF and some Safetensors models on your own computer, and ships a desktop app called TensorAgent for Mac and Windows. This review uses the [official site](https://tensorsharp.ai), the desktop guide and the GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested TensorSharp.",
    "metaDescription": "TensorSharp’s server listens on all network interfaces with no password or TLS. Also: the Windows packages are unsigned and need 12 GB of RAM or more.",
    "twitterDescription": "TensorSharp review: a .NET local inference engine and desktop app. The server has no built-in authentication.",
    "audience": ".NET developers who want to embed local models, and Mac or Windows users looking at the TensorAgent app.",
    "readTime": "6 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "TensorSharp review",
    "targetKeywords": [
      "tensorsharp review",
      "tensorsharp .net inference",
      "tensoragent desktop",
      "c# local llm engine",
      "tensorsharp ollama api",
      "tensorsharp install",
      "gguf .net"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "Qwen3.8",
      "Muse-Glimmer 1.5"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "Intel GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**TensorSharp is a .NET engine that runs models locally through a command line, a browser chat, compatible APIs or your own C# code.** **If you only want a chat app, the TensorAgent desktop package is the part to look at.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does TensorSharp run locally?",
        "answer": "Yes, per the project: inference runs on your hardware with no metered API required, and model files are downloaded separately.",
        "bullets": [
          "CUDA, Metal, Vulkan and CPU backends.",
          "Ollama-, OpenAI- and Anthropic-compatible APIs.",
          "Signed Mac app; unsigned Windows app."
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
        "label": "Before You Install TensorSharp",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is TensorSharp?",
        "anchor": "what-is-tensorsharp"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "TensorSharp is a C# inference engine with a companion desktop app for running models on your own machine."
          },
          {
            "type": "plain-terms",
            "text": "Developers can build it into .NET programs; everyone else can install TensorAgent, pick a model and chat."
          }
        ],
        "items": [
          "Maintenance: release v2026.12.09 is dated 9 December 2026 and the newest substantive commit 23 December 2026; no stale-project warning applies.",
          "Price and licence: free, BSD-3-Clause; models have their own licences.",
          "Desktop memory: the model catalog starts at 12 GB of system RAM; image generation starts at 24 GB.",
          "Source versus release: the README says the source tree runs ahead of the published packages.",
          "Maker: Zhongkai Fu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked TensorSharp. Speed figures on the project pages are not repeated here."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install TensorSharp",
        "content": "**Put the server behind a firewall and check the package you download.**",
        "items": [
          "What the home page does not show: the [README](https://github.com/zhongkaifu/TensorSharp#readme) says the server listens on 0.0.0.0:5000 with no built-in authentication or TLS.",
          "Known limits: the desktop release has no Intel Mac build, needs macOS 14 or later or 64-bit Windows with an AVX2 processor, and iPhone and iPad need a source build.",
          "Be careful: per the [desktop guide](https://tensorsharp.ai/tensoragent.html), Windows packages are unsigned, and program execution on Windows needs a “run without a sandbox” setting that is off by default.",
          "Alternatives: [Ollama](/power-local-llm/ollama-review), [Shimmy](/power-local-llm/shimmy-review) or [KoboldCpp](/power-local-llm/koboldcpp-review).",
          "What this page adds: network exposure, signing and memory facts in one place."
        ],
        "note": "Read on 25 December 2026; no hands-on test."
      },
      "overview": {
        "id": "what-is-tensorsharp",
        "title": "What Is TensorSharp?",
        "content": [
          "**TensorSharp is an inference engine for GGUF and supported Safetensors checkpoints, covering text, multimodal input, embeddings, image and video generation and speech.** Support differs by model and backend, and the project publishes a [status document](https://github.com/zhongkaifu/TensorSharp/blob/main/docs/PROJECT_STATUS.md) on what is validated.",
          "TensorAgent is the app built on it: chat, files, image work, skills and saved conversations. The desktop packages contain the .NET runtime and native engine."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The desktop app and the command-line and server archives are on the release page.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[tensorsharp.ai](https://tensorsharp.ai)"
          },
          {
            "Option": "Mac app",
            "How to get it": "[v2026.12.09 release](https://github.com/zhongkaifu/TensorSharp/releases/latest): .dmg, .pkg or .zip, Apple Silicon"
          },
          {
            "Option": "Windows app",
            "How to get it": ".msi or .zip, CPU or CUDA version"
          },
          {
            "Option": "CLI and server",
            "How to get it": "Archives for Windows x64, Linux x64, macOS arm64 and experimental Linux arm64"
          },
          {
            "Option": "Price",
            "How to get it": "Free (BSD-3-Clause)"
          },
          {
            "Option": "Source code",
            "How to get it": "[zhongkaifu/TensorSharp](https://github.com/zhongkaifu/TensorSharp)"
          }
        ],
        "note": "Building from source needs the .NET 11 SDK, CMake and a GPU toolchain. We found no privacy policy on the site."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These features come from the README and guide; none has been tested.**"
        ],
        "items": [
          "**Serving.** Continuous batching, a shared prefix cache, speculative decoding and multi-GPU placement for supported models.",
          "**Embeddings and media.** Text embeddings, image generation and editing, video with audio and transcription.",
          "**Agent tools.** Skills, file and code tools, sub-agents and MCP servers.",
          "**Knowledge collections.** Import folders and documents and get answers with citations.",
          "**Telemetry.** OpenTelemetry export is opt-in and off by default, per the project."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Inference runs locally according to the project, and model weights come from separate downloads such as Hugging Face.** Skill discovery, MCP servers and code tools with network access enabled can reach the internet.",
          "Anyone who can reach port 5000 of an unprotected server can use it, so bind it to a trusted network or place an authenticating proxy in front."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are project statements. PromptQuorum has not inspected network traffic or audited the code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**.NET developers** who want to embed inference in C#.",
          "**Mac users with Apple Silicon** who want a signed local chat and agent app.",
          "**Self-hosters** who already run a firewall or authenticating proxy."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed and quality.** No benchmark was reproduced.",
          "**Model coverage.** The long model list comes from the project; validation differs per backend.",
          "**Newer features.** Code on the main branch may not be in the release you download."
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
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Simpler model runner with a large library"
          },
          {
            "App": "[Shimmy](/power-local-llm/shimmy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Single-binary OpenAI-compatible server in Rust"
          },
          {
            "App": "[KoboldCpp](/power-local-llm/koboldcpp-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "One-file runner with its own web interface"
          }
        ],
        "note": "None of these was tested against TensorSharp."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need to know C# to use it?",
            "a": "No. TensorAgent installs like a normal app and downloads models from inside it."
          },
          {
            "q": "Is there a Linux desktop app?",
            "a": "No desktop package is listed for Linux; Linux has CLI and server archives."
          },
          {
            "q": "Can it replace an Ollama endpoint?",
            "a": "The project offers Ollama-compatible APIs; check the routes your client uses."
          },
          {
            "q": "Is TensorAgent on the App Store?",
            "a": "Not found. The README says iPhone and iPad use source builds."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TensorSharp fits .NET developers and Apple Silicon users who want one engine for chat, APIs and media models. Treat the server as unprotected by default, expect unsigned Windows packages and check that the release includes the feature you want."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[TensorSharp website](https://tensorsharp.ai) and [desktop guide](https://tensorsharp.ai/tensoragent.html), read 25 December 2026.",
          "[GitHub repository](https://github.com/zhongkaifu/TensorSharp), README and releases."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Ollama Review](/power-local-llm/ollama-review) — the common local model runner.",
          "[Shimmy Review](/power-local-llm/shimmy-review) — a small OpenAI-compatible server.",
          "[KoboldCpp Review](/power-local-llm/koboldcpp-review) — a one-file local runner.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "TensorSharp Review: No Built-In Server Authentication",
      "description": "TensorSharp’s server listens on all network interfaces with no password or TLS. Also: the Windows packages are unsigned and need 12 GB of RAM or more.",
      "url": "https://www.promptquorum.com/power-local-llm/tensorsharp-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced",
      "audience": {
        "@type": "Audience",
        "audienceType": ".NET developers and users evaluating a local inference engine"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "TensorSharp"
        },
        {
          "@type": "Thing",
          "name": "TensorAgent"
        },
        {
          "@type": "Thing",
          "name": ".NET"
        },
        {
          "@type": "Thing",
          "name": "Local AI inference"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/tensorsharp-review"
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
          "name": "TensorSharp Review",
          "item": "https://www.promptquorum.com/power-local-llm/tensorsharp-review"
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
    "title": "TensorSharp Test: Server ohne eingebaute Anmeldung",
    "seoTitle": "TensorSharp Test: Server ohne eingebaute Anmeldung",
    "intro": "TensorSharp ist eine für .NET geschriebene Inferenz-Engine unter BSD-3-Clause von Zhongkai Fu. Sie führt GGUF- und einige Safetensors-Modelle auf dem eigenen Rechner aus und bringt die Desktop-App TensorAgent für Mac und Windows mit. Grundlage sind die [offizielle Website](https://tensorsharp.ai), die Desktop-Anleitung und das GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat TensorSharp weder installiert noch getestet.",
    "metaDescription": "Der TensorSharp-Server lauscht ohne Passwort und TLS auf allen Netzwerkschnittstellen. Die Windows-Pakete sind unsigniert, Modelle ab 12 GB RAM.",
    "twitterDescription": "TensorSharp: lokale Inferenz-Engine für .NET mit Desktop-App. Der Server hat keine eingebaute Anmeldung.",
    "audience": ".NET-Entwickler, die lokale Modelle einbetten wollen, und Mac- oder Windows-Nutzer, die sich TensorAgent ansehen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "TensorSharp Test",
    "targetKeywords": [
      "tensorsharp test",
      "tensorsharp .net inferenz",
      "tensoragent desktop",
      "c# lokales llm",
      "tensorsharp ollama api",
      "tensorsharp installieren",
      "gguf .net"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "Qwen3.8",
      "Muse-Glimmer 1.5"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "Intel GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**TensorSharp ist eine .NET-Engine, die Modelle lokal per Kommandozeile, Browser-Chat, kompatiblen APIs oder eigenem C#-Code ausführt.** **Wer nur chatten will, sieht sich das Desktop-Paket TensorAgent an.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft TensorSharp lokal?",
        "answer": "Laut Projekt ja: Die Inferenz läuft auf Ihrer Hardware ohne kostenpflichtige API; Modelldateien werden separat geladen.",
        "bullets": [
          "Backends für CUDA, Metal, Vulkan und CPU.",
          "APIs im Format von Ollama, OpenAI und Anthropic.",
          "Signierte Mac-App, unsignierte Windows-App."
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
        "label": "Bevor Sie TensorSharp installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist TensorSharp?",
        "anchor": "what-is-tensorsharp"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "TensorSharp ist eine C#-Inferenz-Engine mit Desktop-App, um Modelle auf dem eigenen Rechner auszuführen."
          },
          {
            "type": "plain-terms",
            "text": "Entwickler bauen sie in .NET-Programme ein; alle anderen installieren TensorAgent, wählen ein Modell und chatten."
          }
        ],
        "items": [
          "Pflege: Release v2026.12.09 vom 9. Dezember 2026, neuester inhaltlicher Commit vom 23. Dezember 2026; keine Warnung wegen Inaktivität.",
          "Preis und Lizenz: kostenlos, BSD-3-Clause; Modelle haben eigene Lizenzen.",
          "Speicher für die Desktop-App: Der Modellkatalog beginnt bei 12 GB RAM, Bildgenerierung bei 24 GB.",
          "Quellcode und Release: Laut README ist der Quellstand den veröffentlichten Paketen voraus.",
          "Entwickler: Zhongkai Fu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat TensorSharp nicht installiert oder gemessen. Geschwindigkeitsangaben des Projekts werden hier nicht wiederholt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie TensorSharp installieren",
        "content": "**Setzen Sie den Server hinter eine Firewall und prüfen Sie das Paket vor der Installation.**",
        "items": [
          "Was die Startseite nicht zeigt: Laut [README](https://github.com/zhongkaifu/TensorSharp#readme) lauscht der Server auf 0.0.0.0:5000 ohne eingebaute Authentifizierung oder TLS.",
          "Bekannte Grenzen: Für Intel-Macs gibt es kein Desktop-Release; nötig sind macOS 14 oder neuer beziehungsweise 64-Bit-Windows mit AVX2-Prozessor, iPhone und iPad brauchen einen Build aus dem Quellcode.",
          "Vorsicht: Laut [Desktop-Anleitung](https://tensorsharp.ai/tensoragent.html) sind die Windows-Pakete unsigniert, und das Ausführen von Programmen unter Windows verlangt die standardmäßig ausgeschaltete Option „ohne Sandbox“.",
          "Alternativen: [Ollama](/de/power-local-llm/ollama-review), [Shimmy](/de/power-local-llm/shimmy-review) oder [KoboldCpp](/de/power-local-llm/koboldcpp-review).",
          "Was diese Seite ergänzt: Netzwerkfreigabe, Signatur und Speicherbedarf an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; kein eigener Test."
      },
      "overview": {
        "id": "what-is-tensorsharp",
        "title": "Was ist TensorSharp?",
        "content": [
          "**TensorSharp ist eine Inferenz-Engine für GGUF- und unterstützte Safetensors-Modelle: Text, multimodale Eingaben, Embeddings, Bild- und Videoerzeugung und Sprache.** Die Unterstützung hängt von Modell und Backend ab; ein [Statusdokument](https://github.com/zhongkaifu/TensorSharp/blob/main/docs/PROJECT_STATUS.md) nennt den geprüften Stand.",
          "TensorAgent ist die darauf gebaute App mit Chat, Dateien, Bildbearbeitung, Skills und gespeicherten Gesprächen. Die Desktop-Pakete enthalten .NET-Laufzeit und native Engine."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Desktop-App sowie Archive für Kommandozeile und Server stehen auf der Release-Seite.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[tensorsharp.ai](https://tensorsharp.ai)"
          },
          {
            "Option": "Mac-App",
            "So erhalten Sie es": "[Release v2026.12.09](https://github.com/zhongkaifu/TensorSharp/releases/latest): .dmg, .pkg oder .zip, Apple Silicon"
          },
          {
            "Option": "Windows-App",
            "So erhalten Sie es": ".msi oder .zip, CPU- oder CUDA-Variante"
          },
          {
            "Option": "CLI und Server",
            "So erhalten Sie es": "Archive für Windows x64, Linux x64, macOS arm64 und experimentell Linux arm64"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos (BSD-3-Clause)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[zhongkaifu/TensorSharp](https://github.com/zhongkaifu/TensorSharp)"
          }
        ],
        "note": "Zum Bauen aus dem Quellcode braucht es das .NET-11-SDK, CMake und eine GPU-Toolchain. Eine Datenschutzerklärung fanden wir auf der Website nicht."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Diese Funktionen stammen aus README und Anleitung; keine wurde getestet.**"
        ],
        "items": [
          "**Serving.** Continuous Batching, gemeinsamer Präfix-Cache, Speculative Decoding und Multi-GPU bei unterstützten Modellen.",
          "**Embeddings und Medien.** Text-Embeddings, Bilderzeugung und -bearbeitung, Video mit Ton und Transkription.",
          "**Agentenwerkzeuge.** Skills, Datei- und Codewerkzeuge, Sub-Agenten und MCP-Server.",
          "**Wissenssammlungen.** Ordner und Dokumente importieren und Antworten mit Fundstellen erhalten.",
          "**Telemetrie.** Der OpenTelemetry-Export ist laut Projekt freiwillig und standardmäßig aus."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt läuft die Inferenz lokal; Modellgewichte werden separat geladen, etwa von Hugging Face.** Skill-Suche, MCP-Server und Codewerkzeuge mit freigegebenem Netz können ins Internet gehen.",
          "Wer Port 5000 eines ungeschützten Servers erreicht, kann ihn nutzen. Binden Sie ihn an ein vertrauenswürdiges Netz oder setzen Sie einen Proxy mit Anmeldung davor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts. PromptQuorum hat weder den Netzverkehr geprüft noch den Code auditiert."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**.NET-Entwickler**, die Inferenz in C# einbetten wollen.",
          "**Nutzer von Apple-Silicon-Macs**, die eine signierte lokale Chat- und Agenten-App suchen.",
          "**Selbsthoster**, die bereits Firewall oder Anmelde-Proxy betreiben."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Tempo und Qualität.** Keine Messung wurde nachgestellt.",
          "**Modellabdeckung.** Die lange Modellliste stammt vom Projekt; die Prüfung unterscheidet sich je Backend.",
          "**Neue Funktionen.** Code im Hauptzweig steckt nicht unbedingt im heruntergeladenen Release."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Einfacherer Modellrunner mit großer Bibliothek"
          },
          {
            "App": "[Shimmy](/de/power-local-llm/shimmy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "OpenAI-kompatibler Einzeldatei-Server in Rust"
          },
          {
            "App": "[KoboldCpp](/de/power-local-llm/koboldcpp-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Ein-Datei-Runner mit eigener Weboberfläche"
          }
        ],
        "note": "Keine davon wurde gegen TensorSharp getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Muss ich C# können?",
            "a": "Nein. TensorAgent wird wie eine normale App installiert und lädt Modelle selbst."
          },
          {
            "q": "Gibt es eine Desktop-App für Linux?",
            "a": "Für Linux ist kein Desktop-Paket gelistet, nur CLI- und Server-Archive."
          },
          {
            "q": "Kann es einen Ollama-Endpunkt ersetzen?",
            "a": "Das Projekt bietet Ollama-kompatible APIs; prüfen Sie die Routen Ihres Clients."
          },
          {
            "q": "Gibt es TensorAgent im App Store?",
            "a": "Nicht gefunden. Laut README entstehen iPhone- und iPad-Versionen aus dem Quellcode."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "TensorSharp passt zu .NET-Entwicklern und Apple-Silicon-Nutzern, die eine Engine für Chat, APIs und Medienmodelle wollen. Der Server ist ohne Zusatz ungeschützt, die Windows-Pakete sind unsigniert, und prüfen Sie, ob Ihr Release die gewünschte Funktion enthält."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website](https://tensorsharp.ai) und [Desktop-Anleitung](https://tensorsharp.ai/tensoragent.html), gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/zhongkaifu/TensorSharp): README und Releases."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Ollama Test](/de/power-local-llm/ollama-review) — der verbreitete lokale Modellrunner.",
          "[Shimmy Test](/de/power-local-llm/shimmy-review) — kleiner OpenAI-kompatibler Server.",
          "[KoboldCpp Test](/de/power-local-llm/koboldcpp-review) — lokaler Runner als eine Datei.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — alle erfassten Werkzeuge für lokale KI."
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
    "title": "TensorSharp : serveur sans authentification intégrée",
    "seoTitle": "TensorSharp : serveur sans authentification intégrée",
    "intro": "TensorSharp est un moteur d’inférence écrit pour .NET, sous licence BSD-3-Clause, par Zhongkai Fu. Il exécute des modèles GGUF et certains Safetensors sur votre ordinateur et fournit une application de bureau, TensorAgent, pour Mac et Windows. Cet article s’appuie sur le [site officiel](https://tensorsharp.ai), le guide de l’application et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé TensorSharp.",
    "metaDescription": "Le serveur TensorSharp écoute sur toutes les interfaces sans mot de passe ni TLS. Les paquets Windows ne sont pas signés ; 12 GB de RAM au moins.",
    "twitterDescription": "TensorSharp : moteur d’inférence local pour .NET avec application. Le serveur n’a pas d’authentification intégrée.",
    "audience": "Les développeurs .NET qui veulent intégrer des modèles locaux et les utilisateurs Mac ou Windows intéressés par TensorAgent.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "TensorSharp avis",
    "targetKeywords": [
      "tensorsharp avis",
      "tensorsharp inférence .net",
      "tensoragent bureau",
      "moteur llm local c#",
      "tensorsharp api ollama",
      "installer tensorsharp",
      "gguf .net"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "Qwen3.8",
      "Muse-Glimmer 1.5"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "Intel GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**TensorSharp est un moteur .NET qui exécute des modèles en local via la ligne de commande, un chat dans le navigateur, des API compatibles ou votre code C#.** **Pour discuter simplement, regardez le paquet de bureau TensorAgent.**",
    "quickAnswerTop": {
      "fr": {
        "question": "TensorSharp fonctionne-t-il en local ?",
        "answer": "Oui selon le projet : l’inférence tourne sur votre matériel sans API facturée, et les fichiers de modèles se téléchargent à part.",
        "bullets": [
          "Moteurs CUDA, Metal, Vulkan et CPU.",
          "API compatibles Ollama, OpenAI et Anthropic.",
          "Application Mac signée, application Windows non signée."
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
        "label": "Avant d’installer TensorSharp",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que TensorSharp ?",
        "anchor": "what-is-tensorsharp"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
        "label": "Lectures associées",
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
            "text": "TensorSharp est un moteur d’inférence C# avec une application de bureau pour exécuter des modèles sur votre machine."
          },
          {
            "type": "plain-terms",
            "text": "Les développeurs l’intègrent à des programmes .NET ; les autres installent TensorAgent, choisissent un modèle et discutent."
          }
        ],
        "items": [
          "Entretien : version v2026.12.09 du 9 décembre 2026, dernier commit de fond du 23 décembre 2026 ; aucune alerte d’inactivité.",
          "Prix et licence : gratuit, BSD-3-Clause ; les modèles ont leurs licences.",
          "Mémoire : le catalogue de l’application commence à 12 GB de RAM, la génération d’images à 24 GB.",
          "Code et version : selon le README, le code source est en avance sur les paquets publiés.",
          "Auteur : Zhongkai Fu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé ni mesuré TensorSharp. Les chiffres de vitesse du projet ne sont pas repris ici."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer TensorSharp",
        "content": "**Placez le serveur derrière un pare-feu et vérifiez le paquet téléchargé.**",
        "items": [
          "Ce que la page d’accueil ne montre pas : selon le [README](https://github.com/zhongkaifu/TensorSharp#readme), le serveur écoute sur 0.0.0.0:5000 sans authentification ni TLS intégrés.",
          "Limites connues : pas de version de bureau pour les Mac Intel ; il faut macOS 14 ou plus, ou Windows 64 bits avec un processeur AVX2 ; iPhone et iPad demandent une compilation.",
          "Prudence : d’après le [guide](https://tensorsharp.ai/tensoragent.html), les paquets Windows ne sont pas signés, et l’exécution de programmes sous Windows exige l’option « sans bac à sable », désactivée par défaut.",
          "Alternatives : [Ollama](/fr/power-local-llm/ollama-review), [Shimmy](/fr/power-local-llm/shimmy-review) ou [KoboldCpp](/fr/power-local-llm/koboldcpp-review).",
          "Ce que cette page ajoute : exposition réseau, signature et mémoire réunies."
        ],
        "note": "Lu le 25 décembre 2026 ; pas de test de notre part."
      },
      "overview": {
        "id": "what-is-tensorsharp",
        "title": "Qu’est-ce que TensorSharp ?",
        "content": [
          "**TensorSharp est un moteur pour les modèles GGUF et certains Safetensors : texte, entrées multimodales, embeddings, images, vidéo et parole.** La prise en charge dépend du modèle et du moteur ; un [document d’état](https://github.com/zhongkaifu/TensorSharp/blob/main/docs/PROJECT_STATUS.md) précise ce qui est validé.",
          "TensorAgent est l’application construite dessus : chat, fichiers, images, compétences et conversations enregistrées. Les paquets contiennent l’environnement .NET et le moteur natif."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**L’application et les archives en ligne de commande et serveur sont sur la page des versions.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[tensorsharp.ai](https://tensorsharp.ai)"
          },
          {
            "Option": "Application Mac",
            "Comment l’obtenir": "[Version v2026.12.09](https://github.com/zhongkaifu/TensorSharp/releases/latest) : .dmg, .pkg ou .zip, Apple Silicon"
          },
          {
            "Option": "Application Windows",
            "Comment l’obtenir": ".msi ou .zip, variante CPU ou CUDA"
          },
          {
            "Option": "CLI et serveur",
            "Comment l’obtenir": "Archives Windows x64, Linux x64, macOS arm64 et Linux arm64 expérimental"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit (BSD-3-Clause)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[zhongkaifu/TensorSharp](https://github.com/zhongkaifu/TensorSharp)"
          }
        ],
        "note": "La compilation demande le SDK .NET 11, CMake et une chaîne GPU. Nous n’avons pas trouvé de politique de confidentialité sur le site."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces fonctions viennent du README et du guide ; aucune n’a été testée.**"
        ],
        "items": [
          "**Service.** Traitement par lots continu, cache de préfixes partagé, décodage spéculatif et multi-GPU selon le modèle.",
          "**Embeddings et médias.** Embeddings, génération et retouche d’images, vidéo avec son et transcription.",
          "**Outils d’agent.** Compétences, outils de fichiers et de code, sous-agents et serveurs MCP.",
          "**Collections de connaissances.** Import de dossiers et documents, réponses avec citations.",
          "**Télémétrie.** L’export OpenTelemetry est facultatif et désactivé par défaut selon le projet."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le projet, l’inférence est locale et les poids se téléchargent séparément, par exemple depuis Hugging Face.** La recherche de compétences, les serveurs MCP et les outils avec réseau autorisé peuvent accéder à internet.",
          "Quiconque atteint le port 5000 d’un serveur non protégé peut s’en servir : limitez-le à un réseau de confiance ou placez un proxy authentifiant devant."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. PromptQuorum n’a ni inspecté le trafic ni audité le code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les développeurs .NET** qui veulent intégrer l’inférence en C#.",
          "**Les utilisateurs de Mac Apple Silicon** cherchant une application signée de chat et d’agent.",
          "**Les auto-hébergeurs** qui ont déjà pare-feu ou proxy authentifiant."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse et qualité.** Aucun benchmark n’a été reproduit.",
          "**Modèles couverts.** La longue liste vient du projet ; la validation varie selon le moteur.",
          "**Nouveautés.** Le code de la branche principale n’est pas forcément dans la version téléchargée."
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
            "Application": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Lanceur plus simple avec grande bibliothèque"
          },
          {
            "Application": "[Shimmy](/fr/power-local-llm/shimmy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Serveur compatible OpenAI en un binaire Rust"
          },
          {
            "Application": "[KoboldCpp](/fr/power-local-llm/koboldcpp-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Lanceur en un fichier avec interface web"
          }
        ],
        "note": "Aucun n’a été comparé à TensorSharp par des tests."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il connaître C# ?",
            "a": "Non. TensorAgent s’installe comme une application et télécharge les modèles depuis l’interface."
          },
          {
            "q": "Existe-t-il une application Linux ?",
            "a": "Aucun paquet de bureau n’est listé pour Linux, seulement des archives CLI et serveur."
          },
          {
            "q": "Peut-il remplacer un point d’accès Ollama ?",
            "a": "Le projet propose des API compatibles Ollama ; vérifiez les routes de votre client."
          },
          {
            "q": "TensorAgent est-il sur l’App Store ?",
            "a": "Introuvable. Selon le README, iPhone et iPad passent par la compilation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TensorSharp convient aux développeurs .NET et aux utilisateurs Apple Silicon qui veulent un seul moteur pour le chat, les API et les médias. Considérez le serveur comme ouvert, attendez-vous à des paquets Windows non signés et vérifiez que la version contient la fonction voulue."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site](https://tensorsharp.ai) et [guide de l’application](https://tensorsharp.ai/tensoragent.html), lus le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/zhongkaifu/TensorSharp) : README et versions."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — le lanceur local répandu.",
          "[Test de Shimmy](/fr/power-local-llm/shimmy-review) — petit serveur compatible OpenAI.",
          "[Test de KoboldCpp](/fr/power-local-llm/koboldcpp-review) — lanceur local en un fichier.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "TensorSharp: el servidor no trae autenticación propia",
    "seoTitle": "TensorSharp: el servidor no trae autenticación propia",
    "intro": "TensorSharp es un motor de inferencia escrito para .NET, con licencia BSD-3-Clause, de Zhongkai Fu. Ejecuta modelos GGUF y algunos Safetensors en tu equipo e incluye una app de escritorio, TensorAgent, para Mac y Windows. Este análisis usa el [sitio oficial](https://tensorsharp.ai), la guía de la app y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado TensorSharp.",
    "metaDescription": "El servidor de TensorSharp escucha en todas las interfaces sin contraseña ni TLS. Los paquetes de Windows no están firmados y piden al menos 12 GB de RAM.",
    "twitterDescription": "TensorSharp: motor de inferencia local para .NET con app de escritorio. El servidor no trae autenticación.",
    "audience": "Desarrolladores .NET que quieren integrar modelos locales y usuarios de Mac o Windows que miran TensorAgent.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "TensorSharp análisis",
    "targetKeywords": [
      "tensorsharp análisis",
      "tensorsharp inferencia .net",
      "tensoragent escritorio",
      "motor llm local c#",
      "tensorsharp api ollama",
      "instalar tensorsharp",
      "gguf .net"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "Qwen3.8",
      "Muse-Glimmer 1.5"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "Intel GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**TensorSharp es un motor .NET que ejecuta modelos en local mediante línea de comandos, chat en el navegador, API compatibles o tu código C#.** **Si solo quieres conversar, mira el paquete de escritorio TensorAgent.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona TensorSharp en local?",
        "answer": "Sí, según el proyecto: la inferencia corre en tu hardware sin API de pago por uso, y los modelos se descargan aparte.",
        "bullets": [
          "Motores CUDA, Metal, Vulkan y CPU.",
          "API compatibles con Ollama, OpenAI y Anthropic.",
          "App de Mac firmada; app de Windows sin firma."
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
        "label": "Antes de instalar TensorSharp",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es TensorSharp?",
        "anchor": "what-is-tensorsharp"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones descritas en las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "TensorSharp es un motor de inferencia en C# con una app de escritorio para ejecutar modelos en tu equipo."
          },
          {
            "type": "plain-terms",
            "text": "Los desarrolladores lo integran en programas .NET; los demás instalan TensorAgent, eligen un modelo y conversan."
          }
        ],
        "items": [
          "Mantenimiento: la versión v2026.12.09 es del 9 de diciembre de 2026 y el último commit de fondo del 23 de diciembre de 2026; no hay aviso de inactividad.",
          "Precio y licencia: gratis, BSD-3-Clause; los modelos tienen sus licencias.",
          "Memoria: el catálogo de la app empieza en 12 GB de RAM y la generación de imágenes en 24 GB.",
          "Código frente a versión: según el README, el código va por delante de los paquetes publicados.",
          "Autor: Zhongkai Fu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado ni medido TensorSharp. No repetimos aquí las cifras de velocidad del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar TensorSharp",
        "content": "**Pon el servidor tras un cortafuegos y revisa el paquete que descargas.**",
        "items": [
          "Lo que no muestra la portada: según el [README](https://github.com/zhongkaifu/TensorSharp#readme), el servidor escucha en 0.0.0.0:5000 sin autenticación ni TLS integrados.",
          "Límites conocidos: no hay versión de escritorio para Mac con Intel; hace falta macOS 14 o posterior, o Windows de 64 bits con procesador AVX2; iPhone y iPad requieren compilar.",
          "Cuidado: según la [guía](https://tensorsharp.ai/tensoragent.html), los paquetes de Windows no están firmados y ejecutar programas en Windows exige la opción «sin sandbox», desactivada por defecto.",
          "Alternativas: [Ollama](/es/power-local-llm/ollama-review), [Shimmy](/es/power-local-llm/shimmy-review) o [KoboldCpp](/es/power-local-llm/koboldcpp-review).",
          "Lo que añade esta página: exposición de red, firma y memoria juntas."
        ],
        "note": "Leído el 25 de diciembre de 2026; sin prueba propia."
      },
      "overview": {
        "id": "what-is-tensorsharp",
        "title": "¿Qué es TensorSharp?",
        "content": [
          "**TensorSharp es un motor para modelos GGUF y algunos Safetensors: texto, entradas multimodales, embeddings, imagen, vídeo y voz.** El soporte depende del modelo y del motor; un [documento de estado](https://github.com/zhongkaifu/TensorSharp/blob/main/docs/PROJECT_STATUS.md) indica lo validado.",
          "TensorAgent es la app construida encima: chat, archivos, imágenes, habilidades y conversaciones guardadas. Los paquetes incluyen el entorno .NET y el motor nativo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**La app y los archivos de línea de comandos y servidor están en la página de versiones.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[tensorsharp.ai](https://tensorsharp.ai)"
          },
          {
            "Opción": "App para Mac",
            "Cómo conseguirlo": "[Versión v2026.12.09](https://github.com/zhongkaifu/TensorSharp/releases/latest): .dmg, .pkg o .zip, Apple Silicon"
          },
          {
            "Opción": "App para Windows",
            "Cómo conseguirlo": ".msi o .zip, variante CPU o CUDA"
          },
          {
            "Opción": "CLI y servidor",
            "Cómo conseguirlo": "Archivos para Windows x64, Linux x64, macOS arm64 y Linux arm64 experimental"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis (BSD-3-Clause)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[zhongkaifu/TensorSharp](https://github.com/zhongkaifu/TensorSharp)"
          }
        ],
        "note": "Compilar requiere el SDK de .NET 11, CMake y herramientas de GPU. No encontramos política de privacidad en el sitio."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones descritas en las fuentes",
        "content": [
          "**Estas funciones proceden del README y la guía; ninguna se ha probado.**"
        ],
        "items": [
          "**Servicio.** Batching continuo, caché de prefijos compartida, decodificación especulativa y multi-GPU según el modelo.",
          "**Embeddings y medios.** Embeddings, generación y edición de imágenes, vídeo con audio y transcripción.",
          "**Herramientas de agente.** Habilidades, herramientas de archivos y código, subagentes y servidores MCP.",
          "**Colecciones de conocimiento.** Importa carpetas y documentos y obtén respuestas con citas.",
          "**Telemetría.** Según el proyecto, la exportación OpenTelemetry es opcional y está desactivada."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, la inferencia es local y los pesos se descargan aparte, por ejemplo de Hugging Face.** La búsqueda de habilidades, los servidores MCP y las herramientas con red permitida pueden salir a internet.",
          "Quien alcance el puerto 5000 de un servidor sin proteger puede usarlo: limítalo a una red de confianza o pon delante un proxy con autenticación."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto. PromptQuorum no ha inspeccionado el tráfico ni auditado el código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores .NET** que quieren integrar inferencia en C#.",
          "**Usuarios de Mac con Apple Silicon** que buscan una app firmada de chat y agente.",
          "**Autoalojadores** que ya tienen cortafuegos o proxy con autenticación."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad y calidad.** No se ha reproducido ningún benchmark.",
          "**Modelos cubiertos.** La larga lista es del proyecto; la validación varía según el motor.",
          "**Novedades.** El código de la rama principal no está necesariamente en la versión descargada."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Ejecutor más sencillo con gran biblioteca"
          },
          {
            "App": "[Shimmy](/es/power-local-llm/shimmy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Servidor compatible con OpenAI en un binario de Rust"
          },
          {
            "App": "[KoboldCpp](/es/power-local-llm/koboldcpp-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Ejecutor de un solo archivo con interfaz web"
          }
        ],
        "note": "Ninguno se ha probado frente a TensorSharp."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Hay que saber C#?",
            "a": "No. TensorAgent se instala como una app normal y descarga modelos desde dentro."
          },
          {
            "q": "¿Hay app de escritorio para Linux?",
            "a": "No figura ningún paquete de escritorio para Linux, solo archivos de CLI y servidor."
          },
          {
            "q": "¿Puede sustituir un endpoint de Ollama?",
            "a": "El proyecto ofrece API compatibles con Ollama; comprueba las rutas de tu cliente."
          },
          {
            "q": "¿Está TensorAgent en la App Store?",
            "a": "No la encontramos. Según el README, iPhone y iPad requieren compilar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "TensorSharp encaja con desarrolladores .NET y usuarios de Apple Silicon que quieren un solo motor para chat, API y medios. Da por hecho que el servidor está abierto, cuenta con paquetes de Windows sin firma y comprueba que la versión incluye lo que buscas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio](https://tensorsharp.ai) y [guía de la app](https://tensorsharp.ai/tensoragent.html), leídos el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/zhongkaifu/TensorSharp): README y versiones."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Ollama](/es/power-local-llm/ollama-review) — el ejecutor local habitual.",
          "[Análisis de Shimmy](/es/power-local-llm/shimmy-review) — pequeño servidor compatible con OpenAI.",
          "[Análisis de KoboldCpp](/es/power-local-llm/koboldcpp-review) — ejecutor local de un archivo.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "TensorSharp: o servidor não tem autenticação nativa",
    "seoTitle": "TensorSharp: o servidor não tem autenticação nativa",
    "intro": "O TensorSharp é um motor de inferência escrito para .NET, com licença BSD-3-Clause, de Zhongkai Fu. Ele roda modelos GGUF e alguns Safetensors no seu computador e traz um app de desktop, o TensorAgent, para Mac e Windows. Esta análise usa o [site oficial](https://tensorsharp.ai), o guia do app e o repositório no GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o TensorSharp.",
    "metaDescription": "O servidor do TensorSharp escuta em todas as interfaces sem senha nem TLS. Os pacotes para Windows não são assinados e exigem ao menos 12 GB de RAM.",
    "twitterDescription": "TensorSharp: motor de inferência local para .NET com app de desktop. O servidor não tem autenticação.",
    "audience": "Desenvolvedores .NET que querem embutir modelos locais e usuários de Mac ou Windows de olho no TensorAgent.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "TensorSharp análise",
    "targetKeywords": [
      "tensorsharp análise",
      "tensorsharp inferência .net",
      "tensoragent desktop",
      "motor llm local c#",
      "tensorsharp api ollama",
      "instalar tensorsharp",
      "gguf .net"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "Qwen3.8",
      "Muse-Glimmer 1.5"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "Intel GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**O TensorSharp é um motor .NET que roda modelos localmente por linha de comando, chat no navegador, APIs compatíveis ou seu código C#.** **Se você só quer conversar, veja o pacote de desktop TensorAgent.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O TensorSharp roda localmente?",
        "answer": "Sim, segundo o projeto: a inferência roda no seu hardware sem API cobrada por uso, e os modelos são baixados à parte.",
        "bullets": [
          "Motores CUDA, Metal, Vulkan e CPU.",
          "APIs compatíveis com Ollama, OpenAI e Anthropic.",
          "App para Mac assinado; app para Windows sem assinatura."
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
        "label": "Antes de instalar o TensorSharp",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o TensorSharp?",
        "anchor": "what-is-tensorsharp"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
        "label": "Leituras relacionadas",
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
            "text": "O TensorSharp é um motor de inferência em C# com um app de desktop para rodar modelos na sua máquina."
          },
          {
            "type": "plain-terms",
            "text": "Desenvolvedores o embutem em programas .NET; os demais instalam o TensorAgent, escolhem um modelo e conversam."
          }
        ],
        "items": [
          "Manutenção: a versão v2026.12.09 é de 9 de dezembro de 2026 e o último commit relevante de 23 de dezembro de 2026; sem alerta de projeto parado.",
          "Preço e licença: grátis, BSD-3-Clause; os modelos têm licenças próprias.",
          "Memória: o catálogo do app começa em 12 GB de RAM e a geração de imagens em 24 GB.",
          "Código e versão: segundo o README, o código está à frente dos pacotes publicados.",
          "Autor: Zhongkai Fu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou nem mediu o TensorSharp. Os números de velocidade do projeto não são repetidos aqui."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o TensorSharp",
        "content": "**Coloque o servidor atrás de um firewall e confira o pacote baixado.**",
        "items": [
          "O que a página inicial não mostra: segundo o [README](https://github.com/zhongkaifu/TensorSharp#readme), o servidor escuta em 0.0.0.0:5000 sem autenticação nem TLS próprios.",
          "Limites conhecidos: não há versão de desktop para Mac com Intel; é preciso macOS 14 ou superior, ou Windows de 64 bits com processador AVX2; iPhone e iPad exigem compilação.",
          "Atenção: segundo o [guia](https://tensorsharp.ai/tensoragent.html), os pacotes do Windows não são assinados, e executar programas no Windows exige a opção “sem sandbox”, desativada por padrão.",
          "Alternativas: [Ollama](/pt/power-local-llm/ollama-review), [Shimmy](/pt/power-local-llm/shimmy-review) ou [KoboldCpp](/pt/power-local-llm/koboldcpp-review).",
          "O que esta página acrescenta: exposição na rede, assinatura e memória juntas."
        ],
        "note": "Lido em 25 de dezembro de 2026; sem teste próprio."
      },
      "overview": {
        "id": "what-is-tensorsharp",
        "title": "O que é o TensorSharp?",
        "content": [
          "**O TensorSharp é um motor para modelos GGUF e alguns Safetensors: texto, entradas multimodais, embeddings, imagem, vídeo e voz.** O suporte depende do modelo e do motor; um [documento de status](https://github.com/zhongkaifu/TensorSharp/blob/main/docs/PROJECT_STATUS.md) informa o que foi validado.",
          "O TensorAgent é o app construído sobre ele: chat, arquivos, imagens, skills e conversas salvas. Os pacotes incluem o runtime .NET e o motor nativo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O app e os pacotes de linha de comando e servidor estão na página de versões.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[tensorsharp.ai](https://tensorsharp.ai)"
          },
          {
            "Opção": "App para Mac",
            "Como obter": "[Versão v2026.12.09](https://github.com/zhongkaifu/TensorSharp/releases/latest): .dmg, .pkg ou .zip, Apple Silicon"
          },
          {
            "Opção": "App para Windows",
            "Como obter": ".msi ou .zip, variante CPU ou CUDA"
          },
          {
            "Opção": "CLI e servidor",
            "Como obter": "Pacotes para Windows x64, Linux x64, macOS arm64 e Linux arm64 experimental"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis (BSD-3-Clause)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[zhongkaifu/TensorSharp](https://github.com/zhongkaifu/TensorSharp)"
          }
        ],
        "note": "Compilar exige o SDK .NET 11, CMake e ferramentas de GPU. Não encontramos política de privacidade no site."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Estes recursos vêm do README e do guia; nenhum foi testado.**"
        ],
        "items": [
          "**Serviço.** Batching contínuo, cache de prefixo compartilhado, decodificação especulativa e multi-GPU conforme o modelo.",
          "**Embeddings e mídia.** Embeddings, geração e edição de imagens, vídeo com áudio e transcrição.",
          "**Ferramentas de agente.** Skills, ferramentas de arquivo e código, subagentes e servidores MCP.",
          "**Coleções de conhecimento.** Importe pastas e documentos e receba respostas com citações.",
          "**Telemetria.** Segundo o projeto, a exportação OpenTelemetry é opcional e vem desligada."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, a inferência é local e os pesos são baixados à parte, por exemplo do Hugging Face.** A busca de skills, os servidores MCP e as ferramentas com rede liberada podem acessar a internet.",
          "Quem alcançar a porta 5000 de um servidor sem proteção pode usá-lo: restrinja-o a uma rede confiável ou coloque um proxy com autenticação na frente."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto. A PromptQuorum não inspecionou o tráfego nem auditou o código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores .NET** que querem embutir inferência em C#.",
          "**Usuários de Mac com Apple Silicon** que procuram um app assinado de chat e agente.",
          "**Quem hospeda por conta própria** e já tem firewall ou proxy com autenticação."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade e qualidade.** Nenhum benchmark foi reproduzido.",
          "**Modelos cobertos.** A longa lista é do projeto; a validação varia por motor.",
          "**Novidades.** O código do ramo principal não está necessariamente na versão baixada."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Executor mais simples com grande biblioteca"
          },
          {
            "App": "[Shimmy](/pt/power-local-llm/shimmy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Servidor compatível com OpenAI em um binário Rust"
          },
          {
            "App": "[KoboldCpp](/pt/power-local-llm/koboldcpp-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Executor de um arquivo com interface web"
          }
        ],
        "note": "Nenhum foi testado contra o TensorSharp."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso saber C#?",
            "a": "Não. O TensorAgent é instalado como um app comum e baixa modelos por dentro."
          },
          {
            "q": "Há app de desktop para Linux?",
            "a": "Não há pacote de desktop listado para Linux, só de CLI e servidor."
          },
          {
            "q": "Ele substitui um endpoint do Ollama?",
            "a": "O projeto oferece APIs compatíveis com Ollama; confira as rotas do seu cliente."
          },
          {
            "q": "O TensorAgent está na App Store?",
            "a": "Não encontramos. Segundo o README, iPhone e iPad exigem compilação."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O TensorSharp serve a desenvolvedores .NET e usuários de Apple Silicon que querem um só motor para chat, APIs e mídia. Considere o servidor aberto, conte com pacotes de Windows sem assinatura e confira se a versão traz o recurso desejado."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site](https://tensorsharp.ai) e [guia do app](https://tensorsharp.ai/tensoragent.html), lidos em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/zhongkaifu/TensorSharp): README e versões."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o executor local comum.",
          "[Análise do Shimmy](/pt/power-local-llm/shimmy-review) — pequeno servidor compatível com OpenAI.",
          "[Análise do KoboldCpp](/pt/power-local-llm/koboldcpp-review) — executor local de um arquivo.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "TensorSharpレビュー：サーバーに認証は内蔵なし",
    "seoTitle": "TensorSharpレビュー：サーバーに認証は内蔵なし",
    "intro": "TensorSharpはZhongkai Fu氏が開発した.NET向けの推論エンジン（BSD-3-Clause）です。GGUFと一部のSafetensorsモデルを手元のPCで動かし、MacとWindows向けのデスクトップアプリTensorAgentも提供します。本記事は[公式サイト](https://tensorsharp.ai)、アプリのガイド、GitHubリポジトリを2026年12月25日に読んでまとめたもので、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "TensorSharpのサーバーは全ネットワークで待ち受け、認証もTLSもありません。Windows版は未署名で、モデルには12 GB以上のメモリが必要です。導入前の注意点をまとめます。",
    "twitterDescription": "TensorSharp：.NETのローカル推論エンジンとデスクトップアプリ。サーバーに認証はありません。",
    "audience": "ローカルモデルを組み込みたい.NET開発者と、TensorAgentを検討するMac・Windowsの利用者。",
    "readTime": "6分で読める",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "TensorSharp レビュー",
    "targetKeywords": [
      "tensorsharp レビュー",
      "tensorsharp .net 推論",
      "tensoragent デスクトップ",
      "c# ローカル llm",
      "tensorsharp ollama api",
      "tensorsharp インストール",
      "gguf .net"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "Qwen3.8",
      "Muse-Glimmer 1.5"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "Intel GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**TensorSharpは、コマンドライン、ブラウザチャット、互換API、C#コードからモデルをローカル実行できる.NETのエンジンです。** **チャットだけならデスクトップ版のTensorAgentが入り口です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "TensorSharpはローカルで動きますか？",
        "answer": "開発元によると、従量課金のAPIは不要で、推論は手元のハードウェアで行います。モデルファイルは別途ダウンロードします。",
        "bullets": [
          "CUDA、Metal、Vulkan、CPUに対応。",
          "Ollama、OpenAI、Anthropic互換のAPI。",
          "Mac版は署名済み、Windows版は未署名。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "TensorSharpをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "TensorSharpとは",
        "anchor": "what-is-tensorsharp"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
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
        "label": "情報源",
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
            "text": "TensorSharpは、手元のマシンでモデルを動かすC#の推論エンジンで、デスクトップアプリもあります。"
          },
          {
            "type": "plain-terms",
            "text": "開発者は.NETのプログラムに組み込み、それ以外の方はTensorAgentを入れてモデルを選べばチャットできます。"
          }
        ],
        "items": [
          "更新状況：v2026.12.09は2026年12月9日、最新の実質的なコミットは2026年12月23日で、放置の警告はありません。",
          "価格とライセンス：無料、BSD-3-Clause。モデルは個別のライセンスです。",
          "メモリ：アプリのモデル一覧は12 GBから、画像生成は24 GBからです。",
          "ソースと配布版：READMEによるとソースは配布パッケージより先行しています。",
          "開発者：Zhongkai Fu氏。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはTensorSharpをインストールも計測もしていません。開発元の速度の数値はここでは扱いません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "TensorSharpをインストールする前に",
        "content": "**サーバーはファイアウォールの内側に置き、入手するパッケージを確認してください。**",
        "items": [
          "トップページでは分かりにくい点：[README](https://github.com/zhongkaifu/TensorSharp#readme)によると、サーバーは0.0.0.0:5000で待ち受け、認証とTLSを内蔵していません。",
          "制限：Intel Mac向けのデスクトップ版はなく、macOS 14以降か、AVX2対応CPUの64ビットWindowsが必要です。iPhoneとiPadはソースからのビルドです。",
          "注意：[ガイド](https://tensorsharp.ai/tensoragent.html)によるとWindows版は未署名で、Windowsでプログラムを実行するには初期状態でオフの「サンドボックスなし」設定が必要です。",
          "代替候補：[Ollama](/ja/power-local-llm/ollama-review)、[Shimmy](/ja/power-local-llm/shimmy-review)、[KoboldCpp](/ja/power-local-llm/koboldcpp-review)。",
          "本ページの内容：ネットワーク公開、署名、メモリの要点。"
        ],
        "note": "2026年12月25日に確認。実機テストはしていません。"
      },
      "overview": {
        "id": "what-is-tensorsharp",
        "title": "TensorSharpとは",
        "content": [
          "**TensorSharpはGGUFと対応Safetensorsを扱う推論エンジンで、テキスト、マルチモーダル入力、埋め込み、画像・動画生成、音声に対応します。** 対応状況はモデルとバックエンドで異なり、[状況の文書](https://github.com/zhongkaifu/TensorSharp/blob/main/docs/PROJECT_STATUS.md)が検証範囲を示します。",
          "TensorAgentはその上のアプリで、チャット、ファイル、画像、スキル、会話の保存ができます。デスクトップ版は.NETランタイムとネイティブエンジンを同梱します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**デスクトップアプリとCLI・サーバーの配布ファイルはリリースページにあります。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[tensorsharp.ai](https://tensorsharp.ai)"
          },
          {
            "項目": "Mac版アプリ",
            "入手方法": "[v2026.12.09](https://github.com/zhongkaifu/TensorSharp/releases/latest)：.dmg、.pkg、.zip（Apple Silicon）"
          },
          {
            "項目": "Windows版アプリ",
            "入手方法": ".msiか.zip、CPU版かCUDA版"
          },
          {
            "項目": "CLIとサーバー",
            "入手方法": "Windows x64、Linux x64、macOS arm64、実験的なLinux arm64向け"
          },
          {
            "項目": "価格",
            "入手方法": "無料（BSD-3-Clause）"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[zhongkaifu/TensorSharp](https://github.com/zhongkaifu/TensorSharp)"
          }
        ],
        "note": "ソースからのビルドには.NET 11 SDK、CMake、GPU用ツールが必要です。サイトにプライバシーポリシーは見つかりませんでした。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下はREADMEとガイドの記載で、動作確認はしていません。**"
        ],
        "items": [
          "**配信。** 連続バッチ処理、接頭辞キャッシュの共有、投機的デコード、対応モデルでの複数GPU。",
          "**埋め込みとメディア。** テキスト埋め込み、画像生成と編集、音声付き動画、文字起こし。",
          "**エージェント機能。** スキル、ファイル・コードツール、サブエージェント、MCPサーバー。",
          "**日本語対応。** アプリの画面言語には日本語が用意されています（ソース内の言語リソースで確認）。",
          "**テレメトリ。** OpenTelemetry出力は任意で、初期状態はオフとされています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発元によると推論はローカルで、モデルの重みはHugging Faceなどから別途取得します。** スキル検索、MCPサーバー、通信を許可したコードツールは外部に接続します。",
          "保護していないサーバーは、ポート5000に届く人なら誰でも使えます。信頼できるネットワークに限定するか、認証付きプロキシを前段に置いてください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはプロジェクト側の説明です。PromptQuorumは通信の調査もコードの監査もしていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**.NET開発者**で、C#に推論を組み込みたい方。",
          "**Apple Silicon搭載Macの利用者**で、署名済みのローカルチャット兼エージェントアプリを探す方。",
          "**自前運用する方**で、ファイアウォールや認証プロキシがある方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**速度と品質。** ベンチマークは再現していません。",
          "**対応モデル。** 長い一覧は開発元のもので、検証状況はバックエンドで異なります。",
          "**新機能。** mainブランチの内容が配布版に入っているとは限りません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "大きなモデルライブラリを持つ手軽な実行環境"
          },
          {
            "アプリ": "[Shimmy](/ja/power-local-llm/shimmy-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / Apache-2.0",
            "主な違い": "Rust製の単一バイナリのOpenAI互換サーバー"
          },
          {
            "アプリ": "[KoboldCpp](/ja/power-local-llm/koboldcpp-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / AGPL-3.0",
            "主な違い": "Web画面付きの単一ファイル実行環境"
          }
        ],
        "note": "いずれもTensorSharpとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "C#の知識は必要ですか？",
            "a": "いいえ。TensorAgentは通常のアプリとして導入でき、モデルもアプリ内で取得します。"
          },
          {
            "q": "Linux向けのデスクトップ版はありますか？",
            "a": "Linux向けはCLIとサーバーの配布のみで、デスクトップ版は掲載されていません。"
          },
          {
            "q": "Ollamaの接続先の代わりになりますか？",
            "a": "Ollama互換APIがあります。お使いのクライアントが呼ぶ経路を確認してください。"
          },
          {
            "q": "TensorAgentはApp Storeにありますか？",
            "a": "見つかりませんでした。READMEではiPhoneとiPadはソースビルドです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "TensorSharpは、チャット、API、メディアモデルを1つのエンジンで扱いたい.NET開発者やApple Siliconの利用者に向きます。サーバーは初期状態で無防備と考え、Windows版の未署名と、使いたい機能が配布版にあるかを確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[公式サイト](https://tensorsharp.ai)と[アプリのガイド](https://tensorsharp.ai/tensoragent.html)（2026年12月25日確認）。",
          "[GitHubリポジトリ](https://github.com/zhongkaifu/TensorSharp)のREADMEとリリース。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — 定番のローカル実行環境。",
          "[Shimmyレビュー](/ja/power-local-llm/shimmy-review) — 小型のOpenAI互換サーバー。",
          "[KoboldCppレビュー](/ja/power-local-llm/koboldcpp-review) — 単一ファイルの実行環境。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "TensorSharp 评测：服务器没有内置身份验证",
    "seoTitle": "TensorSharp 评测：服务器没有内置身份验证",
    "intro": "TensorSharp 是 Zhongkai Fu 为 .NET 编写的推理引擎，采用 BSD-3-Clause 许可。它在本机运行 GGUF 和部分 Safetensors 模型，并提供 Mac 和 Windows 桌面应用 TensorAgent。本文依据[官网](https://tensorsharp.ai)、桌面应用指南和 GitHub 仓库（2026年12月25日查阅）；PromptQuorum 未安装或测试过 TensorSharp。",
    "metaDescription": "TensorSharp 服务器监听所有网络接口，没有密码和 TLS。Windows 安装包未签名，桌面应用的模型至少需要 12 GB 内存。安装前请先了解。",
    "twitterDescription": "TensorSharp：面向 .NET 的本地推理引擎与桌面应用，服务器没有内置身份验证。",
    "audience": "想嵌入本地模型的 .NET 开发者，以及考虑 TensorAgent 的 Mac 或 Windows 用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "TensorSharp 评测",
    "targetKeywords": [
      "tensorsharp 评测",
      "tensorsharp .net 推理",
      "tensoragent 桌面版",
      "c# 本地大模型",
      "tensorsharp ollama api",
      "tensorsharp 安装",
      "gguf .net"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "Qwen3.8",
      "Muse-Glimmer 1.5"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "Intel GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**TensorSharp 是一款 .NET 引擎，可通过命令行、浏览器聊天、兼容 API 或你自己的 C# 代码在本地运行模型。** **只想聊天的话，看桌面应用 TensorAgent 即可。**",
    "quickAnswerTop": {
      "zh": {
        "question": "TensorSharp 是在本地运行吗？",
        "answer": "项目方称推理在你的硬件上进行，无需按量计费的 API，模型文件需另行下载。",
        "bullets": [
          "支持 CUDA、Metal、Vulkan 和 CPU。",
          "兼容 Ollama、OpenAI、Anthropic 的 API。",
          "Mac 版已签名，Windows 版未签名。"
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
        "label": "安装 TensorSharp 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "TensorSharp 是什么？",
        "anchor": "what-is-tensorsharp"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中说明的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "竞品与替代方案",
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
        "label": "资料来源",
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
            "text": "TensorSharp 是用 C# 写的推理引擎，配有桌面应用，可在本机运行模型。"
          },
          {
            "type": "plain-terms",
            "text": "开发者可以把它嵌入 .NET 程序；其他人安装 TensorAgent、选个模型就能聊天。"
          }
        ],
        "items": [
          "维护情况：v2026.12.09 发布于2026年12月9日，最近的实质提交为2026年12月23日，无停更警告。",
          "价格与许可：免费，BSD-3-Clause；模型另有许可。",
          "内存：应用的模型目录从 12 GB 起，图像生成从 24 GB 起。",
          "源码与发布版：README 称源码领先于已发布的安装包。",
          "作者：Zhongkai Fu。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装或测量 TensorSharp，本文不转述项目方的速度数据。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 TensorSharp 之前",
        "content": "**把服务器放在防火墙后面，并核对下载的安装包。**",
        "items": [
          "首页没写明的一点：据 [README](https://github.com/zhongkaifu/TensorSharp#readme)，服务器监听 0.0.0.0:5000，没有内置身份验证和 TLS。",
          "已知限制：桌面版不支持 Intel Mac；需要 macOS 14 以上，或带 AVX2 处理器的 64 位 Windows；iPhone 和 iPad 需从源码编译。",
          "注意：据[指南](https://tensorsharp.ai/tensoragent.html)，Windows 安装包未签名；在 Windows 上执行程序需开启默认关闭的“无沙箱运行”选项。",
          "替代方案：[Ollama](/zh/power-local-llm/ollama-review)、[Shimmy](/zh/power-local-llm/shimmy-review)、[KoboldCpp](/zh/power-local-llm/koboldcpp-review)。",
          "本页补充：网络暴露、签名和内存要求。"
        ],
        "note": "2026年12月25日查阅，未做实测。"
      },
      "overview": {
        "id": "what-is-tensorsharp",
        "title": "TensorSharp 是什么？",
        "content": [
          "**TensorSharp 是支持 GGUF 和部分 Safetensors 的推理引擎，涵盖文本、多模态输入、向量嵌入、图像与视频生成和语音。** 支持情况因模型和后端而异，[状态文档](https://github.com/zhongkaifu/TensorSharp/blob/main/docs/PROJECT_STATUS.md)列出已验证范围。",
          "TensorAgent 是基于它的应用：聊天、文件、图像、技能和对话保存。桌面安装包自带 .NET 运行时和原生引擎。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**桌面应用以及命令行和服务器压缩包都在发布页面。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[tensorsharp.ai](https://tensorsharp.ai)"
          },
          {
            "项目": "Mac 应用",
            "获取方式": "[v2026.12.09](https://github.com/zhongkaifu/TensorSharp/releases/latest)：.dmg、.pkg 或 .zip（Apple 芯片）"
          },
          {
            "项目": "Windows 应用",
            "获取方式": ".msi 或 .zip，CPU 版或 CUDA 版"
          },
          {
            "项目": "命令行与服务器",
            "获取方式": "Windows x64、Linux x64、macOS arm64 及实验性 Linux arm64"
          },
          {
            "项目": "价格",
            "获取方式": "免费（BSD-3-Clause）"
          },
          {
            "项目": "源代码",
            "获取方式": "[zhongkaifu/TensorSharp](https://github.com/zhongkaifu/TensorSharp)"
          }
        ],
        "note": "源码编译需要 .NET 11 SDK、CMake 和 GPU 工具链。官网未找到隐私政策。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中说明的功能",
        "content": [
          "**以下功能来自 README 和指南，均未经测试。**"
        ],
        "items": [
          "**服务能力。** 连续批处理、共享前缀缓存、投机解码，支持的模型可用多 GPU。",
          "**嵌入与媒体。** 文本嵌入、图像生成与编辑、带声音的视频、语音转写。",
          "**智能体工具。** 技能、文件与代码工具、子智能体和 MCP 服务器。",
          "**中文界面。** 应用的语言资源包含简体和繁体中文。",
          "**遥测。** 项目方称 OpenTelemetry 导出为可选项，默认关闭。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目方称推理在本地进行，模型权重从 Hugging Face 等处另行下载。** 技能搜索、MCP 服务器和已允许联网的代码工具会访问互联网。",
          "任何能访问未保护服务器 5000 端口的人都可以使用它，应限制在可信网络内或在前面加身份验证代理。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方说明。PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**.NET 开发者**，想在 C# 中嵌入推理。",
          "**Apple 芯片 Mac 用户**，需要签名的本地聊天与智能体应用。",
          "**自托管用户**，已有防火墙或认证代理。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**速度与质量。** 未复现任何基准测试。",
          "**模型覆盖。** 长长的模型清单来自项目方，各后端验证程度不同。",
          "**新功能。** 主分支代码未必包含在下载的发布版中。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "模型库丰富、更简单的运行器"
          },
          {
            "应用": "[Shimmy](/zh/power-local-llm/shimmy-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "Rust 单文件 OpenAI 兼容服务器"
          },
          {
            "应用": "[KoboldCpp](/zh/power-local-llm/koboldcpp-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "自带网页界面的单文件运行器"
          }
        ],
        "note": "以上产品均未与 TensorSharp 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要会 C# 吗？",
            "a": "不需要。TensorAgent 像普通应用一样安装，模型在应用内下载。"
          },
          {
            "q": "有 Linux 桌面版吗？",
            "a": "未列出 Linux 桌面安装包，只有命令行和服务器压缩包。"
          },
          {
            "q": "能替代 Ollama 接口吗？",
            "a": "项目提供 Ollama 兼容 API，请核对你的客户端调用的路径。"
          },
          {
            "q": "TensorAgent 上架 App Store 了吗？",
            "a": "未找到。README 称 iPhone 和 iPad 需从源码编译。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "TensorSharp 适合想用一个引擎完成聊天、API 和媒体模型的 .NET 开发者和 Apple 芯片用户。请默认服务器未受保护，注意 Windows 包未签名，并确认发布版包含所需功能。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[官网](https://tensorsharp.ai)与[桌面应用指南](https://tensorsharp.ai/tensoragent.html)，2026年12月25日查阅。",
          "[GitHub 仓库](https://github.com/zhongkaifu/TensorSharp)：README 与发布版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 常用本地模型运行器。",
          "[Shimmy 评测](/zh/power-local-llm/shimmy-review) — 小型 OpenAI 兼容服务器。",
          "[KoboldCpp 评测](/zh/power-local-llm/koboldcpp-review) — 单文件本地运行器。",
          "[本地 AI 软件目录](/zh/directory) — 完整的本地 AI 工具目录。"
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
    "title": "مراجعة TensorSharp: الخادم يعمل دون أي مصادقة مدمجة",
    "seoTitle": "مراجعة TensorSharp: الخادم يعمل دون أي مصادقة مدمجة",
    "intro": "TensorSharp محرك استدلال مكتوب لمنصة .NET برخصة BSD-3-Clause من تطوير Zhongkai Fu. يشغّل نماذج GGUF وبعض نماذج Safetensors على حاسوبك، ويقدم تطبيق سطح مكتب باسم TensorAgent لأنظمة Mac وWindows. تستند هذه المراجعة إلى [الموقع الرسمي](https://tensorsharp.ai) ودليل التطبيق ومستودع GitHub كما قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum المحرك ولم تختبره.",
    "metaDescription": "خادم TensorSharp يستمع على كل واجهات الشبكة دون كلمة مرور أو TLS. حزم Windows غير موقّعة وتحتاج النماذج إلى 12 GB من الذاكرة.",
    "twitterDescription": "TensorSharp: محرك استدلال محلي لمنصة .NET مع تطبيق. الخادم دون مصادقة مدمجة.",
    "audience": "مطورو .NET الراغبون في تضمين نماذج محلية ومستخدمو Mac أو Windows المهتمون بـ TensorAgent.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة TensorSharp",
    "targetKeywords": [
      "مراجعة tensorsharp",
      "محرك استدلال .net",
      "تطبيق tensoragent",
      "نموذج لغوي محلي c#",
      "tensorsharp ollama api",
      "تثبيت tensorsharp",
      "gguf .net"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "Qwen3.8",
      "Muse-Glimmer 1.5"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "Intel GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**TensorSharp محرك .NET يشغّل النماذج محليًا عبر سطر الأوامر أو دردشة المتصفح أو واجهات متوافقة أو شيفرة C# الخاصة بك.** **وإن أردت الدردشة فقط فانظر إلى حزمة TensorAgent.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل TensorSharp محليًا؟",
        "answer": "بحسب المشروع نعم: يجري الاستدلال على عتادك دون واجهة مدفوعة بالاستهلاك، وتُنزَّل ملفات النماذج بشكل منفصل.",
        "bullets": [
          "محركات CUDA وMetal وVulkan وCPU.",
          "واجهات متوافقة مع Ollama وOpenAI وAnthropic.",
          "تطبيق Mac موقّع وتطبيق Windows غير موقّع."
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
        "label": "قبل تثبيت TensorSharp",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو TensorSharp؟",
        "anchor": "what-is-tensorsharp"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
            "text": "TensorSharp محرك استدلال بلغة C# مع تطبيق سطح مكتب لتشغيل النماذج على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "يدمجه المطورون في برامج .NET، ويثبّت غيرهم TensorAgent ويختارون نموذجًا ويحاورونه."
          }
        ],
        "items": [
          "الصيانة: الإصدار v2026.12.09 بتاريخ 9 ديسمبر 2026 وأحدث تعديل جوهري 23 ديسمبر 2026، فلا تحذير من توقف المشروع.",
          "السعر والترخيص: مجاني برخصة BSD-3-Clause، وللنماذج تراخيصها.",
          "الذاكرة: يبدأ فهرس نماذج التطبيق من 12 GB، وتوليد الصور من 24 GB.",
          "الشيفرة والإصدار: يذكر README أن الشيفرة تسبق الحزم المنشورة.",
          "المطوّر: Zhongkai Fu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum محرك TensorSharp ولم تقس أداءه، ولا تنقل هنا أرقام السرعة الخاصة بالمشروع."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت TensorSharp",
        "content": "**ضع الخادم خلف جدار حماية وتحقق من الحزمة التي تنزّلها.**",
        "items": [
          "ما لا تظهره الصفحة الرئيسية: يذكر [README](https://github.com/zhongkaifu/TensorSharp#readme) أن الخادم يستمع على 0.0.0.0:5000 دون مصادقة أو TLS مدمجين.",
          "قيود معروفة: لا توجد نسخة سطح مكتب لأجهزة Mac بمعالج Intel، ويلزم macOS 14 أو أحدث أو Windows 64 بت بمعالج يدعم AVX2، ويحتاج iPhone وiPad إلى بناء من المصدر.",
          "انتبه: بحسب [الدليل](https://tensorsharp.ai/tensoragent.html) حزم Windows غير موقّعة، وتنفيذ البرامج على Windows يتطلب خيار التشغيل دون عزل المعطّل افتراضيًا.",
          "البدائل: [Ollama](/ar/power-local-llm/ollama-review) أو [Shimmy](/ar/power-local-llm/shimmy-review) أو [KoboldCpp](/ar/power-local-llm/koboldcpp-review).",
          "ما تضيفه هذه الصفحة: التعرض للشبكة والتوقيع والذاكرة في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026 دون اختبار عملي."
      },
      "overview": {
        "id": "what-is-tensorsharp",
        "title": "ما هو TensorSharp؟",
        "content": [
          "**TensorSharp محرك لنماذج GGUF وبعض Safetensors يشمل النص والمدخلات متعددة الوسائط والتضمينات وتوليد الصور والفيديو والصوت.** يختلف الدعم بحسب النموذج والمحرك، و[وثيقة الحالة](https://github.com/zhongkaifu/TensorSharp/blob/main/docs/PROJECT_STATUS.md) تبين ما جرى التحقق منه.",
          "TensorAgent هو التطبيق المبني عليه: دردشة وملفات وصور ومهارات ومحادثات محفوظة. تتضمن الحزم بيئة .NET والمحرك الأصلي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**التطبيق وأرشيفات سطر الأوامر والخادم في صفحة الإصدارات.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[tensorsharp.ai](https://tensorsharp.ai)"
          },
          {
            "الخيار": "تطبيق Mac",
            "كيفية الحصول عليه": "[الإصدار v2026.12.09](https://github.com/zhongkaifu/TensorSharp/releases/latest): ‏.dmg أو .pkg أو .zip لمعالج Apple Silicon"
          },
          {
            "الخيار": "تطبيق Windows",
            "كيفية الحصول عليه": "‏.msi أو .zip بنسخة CPU أو CUDA"
          },
          {
            "الخيار": "سطر الأوامر والخادم",
            "كيفية الحصول عليه": "أرشيفات Windows x64 وLinux x64 وmacOS arm64 وLinux arm64 التجريبي"
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "مجاني (BSD-3-Clause)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[zhongkaifu/TensorSharp](https://github.com/zhongkaifu/TensorSharp)"
          }
        ],
        "note": "البناء من المصدر يحتاج .NET 11 SDK وCMake وأدوات المعالج الرسومي. لم نجد سياسة خصوصية في الموقع."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**هذه الميزات من README والدليل ولم تُختبر.**"
        ],
        "items": [
          "**الخدمة.** معالجة دفعية مستمرة وذاكرة بادئة مشتركة وفك تشفير تخميني وتعدد المعالجات الرسومية للنماذج المدعومة.",
          "**التضمينات والوسائط.** تضمينات نصية وتوليد الصور وتحريرها وفيديو بصوت وتفريغ صوتي.",
          "**أدوات الوكلاء.** مهارات وأدوات ملفات وشيفرة ووكلاء فرعيون وخوادم MCP.",
          "**مجموعات المعرفة.** استيراد المجلدات والمستندات والحصول على إجابات مع الإحالات.",
          "**القياس عن بُعد.** يقول المشروع إن تصدير OpenTelemetry اختياري ومعطّل افتراضيًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب المشروع الاستدلال محلي وتُنزَّل الأوزان منفصلة مثلًا من Hugging Face.** ويمكن لبحث المهارات وخوادم MCP وأدوات الشيفرة المسموح لها بالشبكة الوصول إلى الإنترنت.",
          "كل من يصل إلى المنفذ 5000 في خادم غير محمي يستطيع استخدامه، فاقصره على شبكة موثوقة أو ضع أمامه وكيلًا يتحقق من الهوية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مطورو .NET** الراغبون في تضمين الاستدلال في C#.",
          "**مستخدمو Mac بمعالج Apple Silicon** الباحثون عن تطبيق دردشة ووكيل موقّع.",
          "**من يستضيف بنفسه** ولديه جدار حماية أو وكيل مصادقة."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة والجودة.** لم نكرر أي قياس.",
          "**تغطية النماذج.** القائمة الطويلة من المشروع ويختلف التحقق بين المحركات.",
          "**الميزات الجديدة.** ليست شيفرة الفرع الرئيسي بالضرورة ضمن الإصدار المنزَّل."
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
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "مشغّل أبسط بمكتبة نماذج كبيرة"
          },
          {
            "التطبيق": "[Shimmy](/ar/power-local-llm/shimmy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "خادم متوافق مع OpenAI في ملف واحد بلغة Rust"
          },
          {
            "التطبيق": "[KoboldCpp](/ar/power-local-llm/koboldcpp-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "مشغّل بملف واحد مع واجهة ويب"
          }
        ],
        "note": "لم يُختبر أي منها مقابل TensorSharp."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى معرفة C#؟",
            "a": "لا. يُثبَّت TensorAgent كأي تطبيق وينزّل النماذج من داخله."
          },
          {
            "q": "هل يوجد تطبيق سطح مكتب لـ Linux؟",
            "a": "لا تُدرج حزمة سطح مكتب لـ Linux، بل أرشيفات سطر الأوامر والخادم فقط."
          },
          {
            "q": "هل يحل محل نقطة نهاية Ollama؟",
            "a": "يقدم المشروع واجهات متوافقة مع Ollama، فتحقق من المسارات التي يستدعيها عميلك."
          },
          {
            "q": "هل TensorAgent في App Store؟",
            "a": "لم نجده. يذكر README أن نسخ iPhone وiPad تُبنى من المصدر."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب TensorSharp مطوري .NET ومستخدمي Apple Silicon الراغبين في محرك واحد للدردشة والواجهات ونماذج الوسائط. اعتبر الخادم مكشوفًا افتراضيًا، وتوقع حزم Windows غير موقّعة، وتأكد من وجود الميزة في الإصدار."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع](https://tensorsharp.ai) و[دليل التطبيق](https://tensorsharp.ai/tensoragent.html)، قُرئا في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/zhongkaifu/TensorSharp): README والإصدارات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — المشغّل المحلي الشائع.",
          "[مراجعة Shimmy](/ar/power-local-llm/shimmy-review) — خادم صغير متوافق مع OpenAI.",
          "[مراجعة KoboldCpp](/ar/power-local-llm/koboldcpp-review) — مشغّل محلي بملف واحد.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "TensorSharp 리뷰: 서버에 내장 인증이 없습니다",
    "seoTitle": "TensorSharp 리뷰: 서버에 내장 인증이 없습니다",
    "intro": "TensorSharp는 Zhongkai Fu가 .NET용으로 만든 BSD-3-Clause 라이선스의 추론 엔진입니다. GGUF와 일부 Safetensors 모델을 자신의 컴퓨터에서 실행하며 Mac·Windows용 데스크톱 앱 TensorAgent를 제공합니다. 이 리뷰는 2026년 12월 25일에 읽은 [공식 사이트](https://tensorsharp.ai), 앱 안내서, GitHub 저장소를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "TensorSharp 서버는 모든 네트워크 인터페이스에서 대기하며 비밀번호와 TLS가 없습니다. Windows 패키지는 서명이 없고 모델에는 최소 12 GB 메모리가 필요합니다.",
    "twitterDescription": "TensorSharp: .NET용 로컬 추론 엔진과 데스크톱 앱. 서버에 내장 인증이 없습니다.",
    "audience": "로컬 모델을 내장하려는 .NET 개발자와 TensorAgent를 살펴보는 Mac·Windows 사용자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "TensorSharp 리뷰",
    "targetKeywords": [
      "tensorsharp 리뷰",
      "tensorsharp .net 추론",
      "tensoragent 데스크톱",
      "c# 로컬 llm",
      "tensorsharp ollama api",
      "tensorsharp 설치",
      "gguf .net"
    ],
    "current_models_mentioned": [
      "Gemma 4",
      "Qwen3.8",
      "Muse-Glimmer 1.5"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU",
      "AMD GPU",
      "Intel GPU",
      "CPU"
    ],
    "leadAnswerBlock": "**TensorSharp는 명령줄, 브라우저 채팅, 호환 API 또는 직접 작성한 C# 코드로 모델을 로컬에서 실행하는 .NET 엔진입니다.** **채팅만 원하면 TensorAgent 데스크톱 패키지를 보면 됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "TensorSharp는 로컬에서 실행됩니까?",
        "answer": "프로젝트에 따르면 사용량 과금 API 없이 본인 하드웨어에서 추론하며 모델 파일은 따로 내려받습니다.",
        "bullets": [
          "CUDA, Metal, Vulkan, CPU 백엔드.",
          "Ollama, OpenAI, Anthropic 호환 API.",
          "Mac 앱은 서명됨, Windows 앱은 서명 없음."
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
        "label": "TensorSharp 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "TensorSharp란 무엇입니까?",
        "anchor": "what-is-tensorsharp"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에 설명된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
        "label": "함께 읽기",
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
            "text": "TensorSharp는 본인 PC에서 모델을 실행하는 C# 추론 엔진이며 데스크톱 앱이 함께 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "개발자는 .NET 프로그램에 넣어 쓰고, 그 밖의 사용자는 TensorAgent를 설치해 모델을 고르고 대화합니다."
          }
        ],
        "items": [
          "유지 관리: v2026.12.09는 2026년 12월 9일, 최신 실질 커밋은 2026년 12월 23일이며 방치 경고는 해당되지 않습니다.",
          "가격과 라이선스: 무료, BSD-3-Clause. 모델은 별도 라이선스입니다.",
          "메모리: 앱 모델 목록은 12 GB부터, 이미지 생성은 24 GB부터입니다.",
          "소스와 릴리스: README에 따르면 소스가 배포 패키지보다 앞서 있습니다.",
          "개발자: Zhongkai Fu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 TensorSharp를 설치하거나 측정하지 않았으며 프로젝트의 속도 수치는 옮기지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "TensorSharp 설치 전에 확인할 점",
        "content": "**서버는 방화벽 뒤에 두고 내려받는 패키지를 확인하십시오.**",
        "items": [
          "첫 화면에 드러나지 않는 점: [README](https://github.com/zhongkaifu/TensorSharp#readme)에 따르면 서버는 0.0.0.0:5000에서 대기하며 인증과 TLS가 내장되어 있지 않습니다.",
          "알려진 제한: Intel Mac용 데스크톱 릴리스는 없고 macOS 14 이상 또는 AVX2 프로세서의 64비트 Windows가 필요합니다. iPhone과 iPad는 소스 빌드입니다.",
          "주의: [안내서](https://tensorsharp.ai/tensoragent.html)에 따르면 Windows 패키지는 서명이 없으며, Windows에서 프로그램을 실행하려면 기본으로 꺼진 “샌드박스 없이 실행” 설정이 필요합니다.",
          "대안: [Ollama](/ko/power-local-llm/ollama-review), [Shimmy](/ko/power-local-llm/shimmy-review), [KoboldCpp](/ko/power-local-llm/koboldcpp-review).",
          "이 페이지의 정리: 네트워크 노출, 서명, 메모리 요건."
        ],
        "note": "2026년 12월 25일 확인, 직접 시험 없음."
      },
      "overview": {
        "id": "what-is-tensorsharp",
        "title": "TensorSharp란 무엇입니까?",
        "content": [
          "**TensorSharp는 GGUF와 일부 Safetensors를 지원하는 추론 엔진으로 텍스트, 멀티모달 입력, 임베딩, 이미지·영상 생성, 음성을 다룹니다.** 지원 범위는 모델과 백엔드에 따라 다르며 [상태 문서](https://github.com/zhongkaifu/TensorSharp/blob/main/docs/PROJECT_STATUS.md)가 검증 범위를 밝힙니다.",
          "TensorAgent는 그 위의 앱으로 채팅, 파일, 이미지, 스킬, 대화 저장을 제공합니다. 데스크톱 패키지에는 .NET 런타임과 네이티브 엔진이 들어 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**데스크톱 앱과 명령줄·서버 압축 파일은 릴리스 페이지에 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[tensorsharp.ai](https://tensorsharp.ai)"
          },
          {
            "항목": "Mac 앱",
            "받는 방법": "[v2026.12.09](https://github.com/zhongkaifu/TensorSharp/releases/latest): .dmg, .pkg, .zip (Apple Silicon)"
          },
          {
            "항목": "Windows 앱",
            "받는 방법": ".msi 또는 .zip, CPU판 또는 CUDA판"
          },
          {
            "항목": "CLI와 서버",
            "받는 방법": "Windows x64, Linux x64, macOS arm64, 실험적 Linux arm64"
          },
          {
            "항목": "가격",
            "받는 방법": "무료(BSD-3-Clause)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[zhongkaifu/TensorSharp](https://github.com/zhongkaifu/TensorSharp)"
          }
        ],
        "note": "소스 빌드에는 .NET 11 SDK, CMake, GPU 도구가 필요합니다. 사이트에서 개인정보 처리방침을 찾지 못했습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 설명된 기능",
        "content": [
          "**아래 기능은 README와 안내서 설명이며 시험하지 않았습니다.**"
        ],
        "items": [
          "**서빙.** 연속 배치, 공유 접두사 캐시, 추측 디코딩, 지원 모델의 다중 GPU.",
          "**임베딩과 미디어.** 텍스트 임베딩, 이미지 생성·편집, 소리가 있는 영상, 받아쓰기.",
          "**에이전트 도구.** 스킬, 파일·코드 도구, 하위 에이전트, MCP 서버.",
          "**한국어 화면.** 앱의 언어 리소스에 한국어가 포함되어 있습니다.",
          "**원격 측정.** 프로젝트에 따르면 OpenTelemetry 내보내기는 선택 사항이며 기본은 꺼짐입니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트에 따르면 추론은 로컬이며 모델 가중치는 Hugging Face 등에서 따로 받습니다.** 스킬 검색, MCP 서버, 네트워크를 허용한 코드 도구는 인터넷에 접속할 수 있습니다.",
          "보호되지 않은 서버의 5000 포트에 접근할 수 있으면 누구나 사용할 수 있으므로 신뢰하는 네트워크로 제한하거나 인증 프록시를 앞에 두십시오."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 설명입니다. PromptQuorum은 네트워크 통신을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**C#에 추론을 내장하려는 .NET 개발자.**",
          "**서명된 로컬 채팅·에이전트 앱을 찾는 Apple Silicon Mac 사용자.**",
          "**방화벽이나 인증 프록시를 이미 운영하는 자체 호스팅 사용자.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**속도와 품질.** 벤치마크를 재현하지 않았습니다.",
          "**모델 지원 범위.** 긴 모델 목록은 프로젝트의 것이며 백엔드별 검증이 다릅니다.",
          "**최신 기능.** 메인 브랜치 코드가 내려받은 릴리스에 없을 수 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "모델 라이브러리가 큰 더 간단한 실행기"
          },
          {
            "앱": "[Shimmy](/ko/power-local-llm/shimmy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "Rust 단일 바이너리 OpenAI 호환 서버"
          },
          {
            "앱": "[KoboldCpp](/ko/power-local-llm/koboldcpp-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "웹 화면이 있는 단일 파일 실행기"
          }
        ],
        "note": "TensorSharp와 비교 시험한 제품은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "C#을 알아야 합니까?",
            "a": "아닙니다. TensorAgent는 일반 앱처럼 설치하고 모델도 앱에서 받습니다."
          },
          {
            "q": "Linux 데스크톱 앱이 있습니까?",
            "a": "Linux용 데스크톱 패키지는 없고 CLI와 서버 압축 파일만 있습니다."
          },
          {
            "q": "Ollama 엔드포인트를 대체할 수 있습니까?",
            "a": "Ollama 호환 API를 제공하므로 클라이언트가 호출하는 경로를 확인하십시오."
          },
          {
            "q": "TensorAgent가 App Store에 있습니까?",
            "a": "찾지 못했습니다. README에 따르면 iPhone·iPad는 소스 빌드입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "TensorSharp는 채팅, API, 미디어 모델을 한 엔진으로 다루려는 .NET 개발자와 Apple Silicon 사용자에게 맞습니다. 서버는 기본적으로 보호되지 않는다고 보고, Windows 패키지에 서명이 없다는 점과 원하는 기능이 릴리스에 있는지 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[웹사이트](https://tensorsharp.ai)와 [앱 안내서](https://tensorsharp.ai/tensoragent.html), 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/zhongkaifu/TensorSharp): README와 릴리스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 널리 쓰는 로컬 실행기.",
          "[Shimmy 리뷰](/ko/power-local-llm/shimmy-review) — 작은 OpenAI 호환 서버.",
          "[KoboldCpp 리뷰](/ko/power-local-llm/koboldcpp-review) — 단일 파일 로컬 실행기.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
