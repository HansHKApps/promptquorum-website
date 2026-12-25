// FastFlowLM Review (AMD / ROCm)
// Slug: fastflowlm-review. Sources read 2026-12-25 (no hands-on testing): fastflowlm.com (home, docs/install_win, docs/install_lin, CLI and server
// instructions, models), github.com/ROCm/FastFlowLM (README, THIRD_PARTY_NOTICES.txt, release v1.0.17, commits, issue 567).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://fastflowlm.com",
    "nugget": {
      "angle": "NPU models need XDNA2; XDNA1 Ryzen AI chips are not supported",
      "fact": "The Linux guide says Ryzen AI 7000, 8000 and 200 series chips have XDNA1, which is not supported for NPU models.",
      "sourceUrl": "https://fastflowlm.com/docs/install_lin/",
      "readDate": "2026-12-25"
    },
    "theme": "Overview & Reference",
    "title": "FastFlowLM Review: Its NPU Models Need XDNA2 Chips",
    "seoTitle": "FastFlowLM Review: Its NPU Models Need XDNA2 Chips",
    "intro": "FastFlowLM (FLM) is a free runtime that runs language, vision, speech and embedding models on the NPU and integrated GPU of AMD Ryzen AI computers. It is used from a command line and offers a local server. This review is based on the official website, documentation and repository, read on 25 December 2026; PromptQuorum has not installed or tested FastFlowLM.",
    "metaDescription": "FastFlowLM review: run local AI on AMD Ryzen AI NPUs. XDNA1 chips are not supported for NPU models. Setup needs, server security and alternatives.",
    "twitterDescription": "FastFlowLM runs local models on AMD Ryzen AI NPUs, but not on every Ryzen AI chip. Check which NPU you have first.",
    "audience": "Owners of AMD Ryzen AI laptops and mini PCs who want to use the NPU for local AI and need to know whether their chip is supported.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FastFlowLM review",
    "targetKeywords": [
      "fastflowlm review",
      "fastflowlm",
      "flm ryzen ai",
      "fastflowlm xdna2",
      "amd npu llm",
      "fastflowlm linux",
      "fastflowlm server"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "Gemma",
      "gpt-oss",
      "Phi",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "AMD Ryzen AI",
      "XDNA2 NPU",
      "AMD iGPU"
    ],
    "leadAnswerBlock": "**FastFlowLM runs models locally on the NPU of AMD Ryzen AI computers.** **Its NPU models need an XDNA2 chip; Ryzen AI 7000, 8000 and 200 series chips have XDNA1 and are not supported for them.**",
    "quickAnswerTop": {
      "en": {
        "question": "Will FastFlowLM run on your AMD PC?",
        "answer": "Check the NPU generation first. The project names Strix, Strix Halo, Kraken and Gorgon Point as supported XDNA2 chips.",
        "bullets": [
          "Windows 11 or a supported Linux distribution.",
          "A recent AMD NPU driver is required on Windows.",
          "Models are downloaded on first use."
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
        "label": "What Is FastFlowLM?",
        "anchor": "what-is-fastflowlm"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and Open Points",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternatives",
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
            "text": "FastFlowLM is a command-line program that downloads a model and runs it on the AI processor built into newer AMD chips."
          },
          {
            "type": "plain-terms",
            "text": "You type a short command in a terminal to chat, or start a local server that other apps can talk to."
          }
        ],
        "items": [
          "Version: release [1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17) dates from December 21, 2026 and the repository had code changes on December 25, 2026; no stale-project warning applies.",
          "Models: chat, vision, speech-to-text and embeddings.",
          "Server: an OpenAI-compatible API on port 52625.",
          "Price: free; the project states the MIT license."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not run FastFlowLM. Speed and power figures published by the project are not repeated as our findings."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install FastFlowLM",
        "content": "**Three things decide whether it fits: the NPU generation, the driver and how you expose the server.**",
        "items": [
          "Chip: the [Linux guide](https://fastflowlm.com/docs/install_lin/) says XDNA1 (Ryzen AI 7000, 8000, 200) is not supported for NPU models; [support is requested](https://github.com/ROCm/FastFlowLM/issues/567).",
          "Driver: the [Windows guide](https://fastflowlm.com/docs/install_win/) requires NPU driver 32.0.203.311 or newer and names Windows 11.",
          "Warning screen: the same guide says Windows may show \"Windows protected your PC\" during installation.",
          "Memory: 32 GB of RAM or more is recommended; 16 GB can run some models.",
          "Server: the [server documentation](https://fastflowlm.com/docs/instructions/server/) says no route has authentication. It listens on 127.0.0.1 by default; keep it there."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-fastflowlm",
        "title": "What Is FastFlowLM?",
        "content": [
          "**FastFlowLM is a local model runtime built for AMD Ryzen AI hardware.** The project joined AMD in 2026 and its repository is part of the ROCm organization.",
          "It runs models in a chat mode in the terminal or as a server. Its own NPU models come in the `flm` family; separate GPU models use the integrated graphics, and GPU support in the Linux packages is labeled a preview. [Lemonade](/power-local-llm/lemonade-review) can use FastFlowLM for NPU work."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Windows has an MSI installer; Linux has .deb packages and a build from source.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[flm-setup.msi](https://github.com/ROCm/FastFlowLM/releases/latest/download/flm-setup.msi)"
          },
          {
            "Option": "Linux",
            "How to get it": "[.deb packages on the release page](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)"
          },
          {
            "Option": "Website",
            "How to get it": "[fastflowlm.com](https://fastflowlm.com)"
          },
          {
            "Option": "Source code",
            "How to get it": "[ROCm/FastFlowLM](https://github.com/ROCm/FastFlowLM)"
          },
          {
            "Option": "License",
            "How to get it": "[MIT, with third-party notices](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "The site links to [AMD's privacy policy](https://www.amd.com/en/legal/privacy.html)"
          },
          {
            "Option": "Price",
            "How to get it": "Free"
          }
        ],
        "note": "On Linux the NPU also needs a kernel driver and the XRT stack."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "itemHeadings": true,
        "content": [
          "**The requirements depend on the operating system.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "NPU",
            "What the sources say": "XDNA2: Ryzen AI 300, Max 300, 400 series, Z2 Extreme"
          },
          {
            "Item": "Windows",
            "What the sources say": "Windows 11, NPU driver 32.0.203.311+"
          },
          {
            "Item": "Linux",
            "What the sources say": "Kernel 7.0+ with amdxdna, or the DKMS driver"
          },
          {
            "Item": "Linux firmware",
            "What the sources say": "NPU firmware 1.1.0.0 or later"
          },
          {
            "Item": "Memory",
            "What the sources say": "32 GB recommended"
          }
        ],
        "note": "See the [Linux guide](https://fastflowlm.com/docs/install_lin/) for distribution-specific steps."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**The project documents these functions.**"
        ],
        "items": [
          "Commands to pull, run and serve models, similar in style to other local runtimes.",
          "A compatibility check with `flm validate`.",
          "OpenAI-compatible endpoints, including chat and embeddings.",
          "Speech-to-text, text-to-speech and reranking models in recent releases.",
          "Model downloads from Hugging Face or ModelScope."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "The project describes FastFlowLM as private and offline once models are on disk. Downloading a model needs internet access, and the program checks for a newer version at startup; set `FLM_DISABLE_UPDATE_CHECK=1` to turn that off.",
          "By default, browser pages from other origins are refused. You can widen that with `--cors-origins`; allowing every origin lets any website call your server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "We did not inspect network traffic. The offline claim is the maker's statement."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "Owners of an XDNA2 Ryzen AI PC who want to use the NPU rather than a graphics card.",
          "Developers who want a local OpenAI-compatible endpoint on such a machine.",
          "Users who are comfortable with a terminal."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and Open Points",
        "items": [
          "Your PC has an XDNA1 NPU, an Intel chip or no Ryzen AI processor and you want NPU models.",
          "You want a graphical app: FastFlowLM is command-line and server software.",
          "You plan to open the server to a network: there is no login.",
          "You need the GPU models on Linux as a finished feature: the release notes call that backend a preview."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Focus",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Lemonade](/power-local-llm/lemonade-review)",
            "Focus": "AMD GPU, NPU and CPU server",
            "License": "Apache-2.0",
            "Key difference": "Bundles several engines, including FastFlowLM"
          },
          {
            "App": "[OpenVINO](/power-local-llm/openvino-review)",
            "Focus": "Intel CPU, GPU and NPU",
            "License": "Apache-2.0",
            "Key difference": "Developer toolkit"
          },
          {
            "App": "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Focus": "CPU, Apple silicon, many GPUs",
            "License": "MIT",
            "Key difference": "Runs GGUF files on a wide range of hardware"
          }
        ],
        "note": "Without an XDNA2 NPU, start with llama.cpp or Lemonade."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need a discrete graphics card?",
            "a": "No. The project states that the NPU and integrated graphics are used."
          },
          {
            "q": "Which port does the server use?",
            "a": "52625 by default; you can change it."
          },
          {
            "q": "Is the NPU part open source?",
            "a": "The project says NPU kernels, engines and the converter are now published under the MIT license."
          },
          {
            "q": "Where are models stored?",
            "a": "On Windows under your user folder in .flm, on Linux under ~/.config/flm."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "FastFlowLM is worth a look if you own an XDNA2 Ryzen AI computer and want a small command-line runtime that uses the NPU. Check the chip and driver first, and leave the server on its local address. For other hardware, choose a different runtime."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[FastFlowLM website](https://fastflowlm.com)",
          "[Windows installation guide](https://fastflowlm.com/docs/install_win/)",
          "[Linux installation guide](https://fastflowlm.com/docs/install_lin/)",
          "[Command-line instructions](https://fastflowlm.com/docs/instructions/cli/)",
          "[Server documentation](https://fastflowlm.com/docs/instructions/server/)",
          "[README on GitHub](https://github.com/ROCm/FastFlowLM#readme)",
          "[Release 1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)",
          "[Third-party notices and license](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)",
          "[XDNA1 support request](https://github.com/ROCm/FastFlowLM/issues/567)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Lemonade Review](/power-local-llm/lemonade-review) — AMD-sponsored local server.",
          "[OpenVINO Review](/power-local-llm/openvino-review) — Intel NPU and GPU toolkit.",
          "[llama.cpp Explained](/power-local-llm/llama-cpp-explained) — the widely used engine.",
          "[Local AI app directory](/directory) — all tools in one place."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "FastFlowLM Review: Its NPU Models Need XDNA2 Chips",
      "description": "FastFlowLM review: run local AI on AMD Ryzen AI NPUs. XDNA1 chips are not supported for NPU models. Setup needs, server security and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/fastflowlm-review",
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
        "audienceType": "Owners of AMD Ryzen AI laptops and mini PCs who want to use the NPU for local AI and need to know whether their chip is supported."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "FastFlowLM"
        },
        {
          "@type": "Thing",
          "name": "AMD Ryzen AI NPU"
        },
        {
          "@type": "Thing",
          "name": "Local LLM runtime"
        },
        {
          "@type": "Thing",
          "name": "OpenAI-compatible server"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/fastflowlm-review"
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
          "name": "FastFlowLM Review",
          "item": "https://www.promptquorum.com/power-local-llm/fastflowlm-review"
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
    "title": "FastFlowLM Review: Die NPU-Modelle brauchen XDNA2",
    "seoTitle": "FastFlowLM Review: Die NPU-Modelle brauchen XDNA2",
    "intro": "FastFlowLM (FLM) ist eine kostenlose Laufzeit, die Sprach-, Bild-, Spracherkennungs- und Embedding-Modelle auf der NPU und der integrierten GPU von AMD-Ryzen-AI-Rechnern ausführt. Bedient wird sie über die Kommandozeile, außerdem bietet sie einen lokalen Server. Grundlage sind die offizielle Website, Dokumentation und das Repository, gelesen am 25. Dezember 2026; PromptQuorum hat FastFlowLM nicht installiert oder getestet.",
    "metaDescription": "FastFlowLM Review: lokale KI auf AMD-Ryzen-AI-NPUs. XDNA1-Chips werden für NPU-Modelle nicht unterstützt. Voraussetzungen, Server-Schutz, Alternativen.",
    "twitterDescription": "FastFlowLM führt lokale Modelle auf AMD-Ryzen-AI-NPUs aus, aber nicht auf jedem Ryzen-AI-Chip. Prüfen Sie zuerst Ihre NPU.",
    "audience": "Besitzer von AMD-Ryzen-AI-Laptops und Mini-PCs, die die NPU für lokale KI nutzen wollen und wissen müssen, ob ihr Chip unterstützt wird.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FastFlowLM review",
    "targetKeywords": [
      "fastflowlm review",
      "fastflowlm",
      "flm ryzen ai",
      "fastflowlm xdna2",
      "amd npu llm",
      "fastflowlm linux",
      "fastflowlm server"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "Gemma",
      "gpt-oss",
      "Phi",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "AMD Ryzen AI",
      "XDNA2 NPU",
      "AMD iGPU"
    ],
    "leadAnswerBlock": "**FastFlowLM führt Modelle als lokale KI auf der NPU von AMD-Ryzen-AI-Rechnern aus.** **Die NPU-Modelle brauchen einen XDNA2-Chip; Ryzen AI der Serien 7000, 8000 und 200 haben XDNA1 und werden dafür nicht unterstützt.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft FastFlowLM auf Ihrem AMD-PC?",
        "answer": "Prüfen Sie zuerst die NPU-Generation. Als unterstützte XDNA2-Chips nennt das Projekt Strix, Strix Halo, Kraken und Gorgon Point.",
        "bullets": [
          "Windows 11 oder eine unterstützte Linux-Distribution.",
          "Unter Windows ist ein aktueller AMD-NPU-Treiber nötig.",
          "Modelle werden beim ersten Gebrauch heruntergeladen."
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
        "label": "Was ist FastFlowLM?",
        "anchor": "what-is-fastflowlm"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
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
        "label": "Für wen es passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und offene Punkte",
        "anchor": "who-should-not-use"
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
            "text": "FastFlowLM ist ein Kommandozeilenprogramm, das ein Modell herunterlädt und auf dem KI-Prozessor neuerer AMD-Chips ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Sie chatten mit einem kurzen Befehl im Terminal oder starten einen lokalen Server, den andere Apps ansprechen."
          }
        ],
        "items": [
          "Version: Release [1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17) vom 21. Dezember 2026, mit Codeänderungen im Repository am 25. Dezember 2026; kein Hinweis auf ein veraltetes Projekt.",
          "Modelle: Chat, Bildverstehen, Spracherkennung und Embeddings.",
          "Server: eine OpenAI-kompatible API auf Port 52625.",
          "Preis: kostenlos; das Projekt nennt die MIT-Lizenz."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat FastFlowLM nicht ausgeführt. Tempo- und Verbrauchsangaben des Projekts geben wir nicht als eigene Ergebnisse wieder."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von FastFlowLM",
        "content": "**Drei Dinge entscheiden: die NPU-Generation, der Treiber und wie Sie den Server freigeben.**",
        "items": [
          "Chip: Laut [Linux-Anleitung](https://fastflowlm.com/docs/install_lin/) wird XDNA1 (Ryzen AI 7000, 8000, 200) für NPU-Modelle nicht unterstützt; die [Unterstützung ist angefragt](https://github.com/ROCm/FastFlowLM/issues/567).",
          "Treiber: Die [Windows-Anleitung](https://fastflowlm.com/docs/install_win/) verlangt den NPU-Treiber 32.0.203.311 oder neuer und nennt Windows 11.",
          "Warnfenster: Laut derselben Anleitung kann Windows bei der Installation „Windows protected your PC“ anzeigen.",
          "Speicher: Empfohlen sind 32 GB RAM oder mehr; mit 16 GB laufen manche Modelle.",
          "Server: Laut [Server-Dokumentation](https://fastflowlm.com/docs/instructions/server/) hat keine Route eine Anmeldung. Standard ist 127.0.0.1; lassen Sie es dabei."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-fastflowlm",
        "title": "Was ist FastFlowLM?",
        "content": [
          "**FastFlowLM ist eine lokale Modell-Laufzeit für AMD-Ryzen-AI-Hardware.** Das Projekt gehört seit 2026 zu AMD, das Repository liegt in der ROCm-Organisation.",
          "Modelle laufen im Chat-Modus im Terminal oder als Server. Die eigenen NPU-Modelle bilden die Familie `flm`; separate GPU-Modelle nutzen die integrierte Grafik, deren Unterstützung in den Linux-Paketen als Vorschau gilt. [Lemonade](/de/power-local-llm/lemonade-review) kann FastFlowLM für die NPU einsetzen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Für Windows gibt es einen MSI-Installer, für Linux .deb-Pakete und den Bau aus dem Quellcode.**"
        ],
        "columns": [
          "Option",
          "So geht es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So geht es": "[flm-setup.msi](https://github.com/ROCm/FastFlowLM/releases/latest/download/flm-setup.msi)"
          },
          {
            "Option": "Linux",
            "So geht es": "[.deb-Pakete auf der Release-Seite](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)"
          },
          {
            "Option": "Website",
            "So geht es": "[fastflowlm.com](https://fastflowlm.com)"
          },
          {
            "Option": "Quellcode",
            "So geht es": "[ROCm/FastFlowLM](https://github.com/ROCm/FastFlowLM)"
          },
          {
            "Option": "Lizenz",
            "So geht es": "[MIT, mit Drittanbieter-Hinweisen](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)"
          },
          {
            "Option": "Datenschutz",
            "So geht es": "Die Website verlinkt die [Datenschutzerklärung von AMD](https://www.amd.com/en/legal/privacy.html)"
          },
          {
            "Option": "Preis",
            "So geht es": "Kostenlos"
          }
        ],
        "note": "Unter Linux braucht die NPU zusätzlich einen Kernel-Treiber und den XRT-Stack."
      },
      "requirements": {
        "id": "requirements",
        "title": "Anforderungen",
        "itemHeadings": true,
        "content": [
          "**Die Anforderungen hängen vom Betriebssystem ab.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "NPU",
            "Laut Quellen": "XDNA2: Ryzen AI 300, Max 300, 400, Z2 Extreme"
          },
          {
            "Punkt": "Windows",
            "Laut Quellen": "Windows 11, NPU-Treiber ab 32.0.203.311"
          },
          {
            "Punkt": "Linux",
            "Laut Quellen": "Kernel 7.0+ mit amdxdna oder DKMS-Treiber"
          },
          {
            "Punkt": "Linux-Firmware",
            "Laut Quellen": "NPU-Firmware 1.1.0.0 oder neuer"
          },
          {
            "Punkt": "Speicher",
            "Laut Quellen": "32 GB empfohlen"
          }
        ],
        "note": "Schritte je Distribution stehen in der [Linux-Anleitung](https://fastflowlm.com/docs/install_lin/)."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Diese Funktionen sind dokumentiert.**"
        ],
        "items": [
          "Befehle zum Laden, Ausführen und Bereitstellen von Modellen, ähnlich anderen lokalen Laufzeiten.",
          "Eine Kompatibilitätsprüfung mit `flm validate`.",
          "OpenAI-kompatible Endpunkte, darunter Chat und Embeddings.",
          "Modelle für Spracherkennung, Sprachausgabe und Reranking in neueren Releases.",
          "Modell-Downloads von Hugging Face oder ModelScope."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "Laut Projekt arbeitet FastFlowLM privat und offline, sobald die Modelle auf der Festplatte sind. Zum Herunterladen ist Internet nötig, und beim Start prüft das Programm auf neue Versionen; `FLM_DISABLE_UPDATE_CHECK=1` schaltet das ab.",
          "Standardmäßig werden Browserseiten fremder Herkunft abgewiesen. Mit `--cors-origins` lässt sich das lockern; alle Herkünfte zu erlauben, gestattet jeder Website Anfragen an Ihren Server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Den Netzwerkverkehr haben wir nicht untersucht. Die Offline-Aussage stammt vom Hersteller."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "Besitzer eines XDNA2-Ryzen-AI-PCs, die die NPU statt einer Grafikkarte nutzen wollen.",
          "Entwickler, die auf so einem Gerät einen lokalen OpenAI-kompatiblen Endpunkt brauchen.",
          "Nutzer, die mit dem Terminal zurechtkommen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und offene Punkte",
        "items": [
          "Ihr PC hat eine XDNA1-NPU, einen Intel-Chip oder keinen Ryzen-AI-Prozessor und Sie wollen NPU-Modelle.",
          "Sie suchen eine grafische App: FastFlowLM ist Kommandozeilen- und Serversoftware.",
          "Sie wollen den Server ins Netzwerk öffnen: Es gibt keine Anmeldung.",
          "Sie brauchen die GPU-Modelle unter Linux als fertige Funktion: Die Release-Notizen nennen das Backend eine Vorschau."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Schwerpunkt",
          "Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Lemonade](/de/power-local-llm/lemonade-review)",
            "Schwerpunkt": "Server für AMD-GPU, NPU und CPU",
            "Lizenz": "Apache-2.0",
            "Hauptunterschied": "Bündelt mehrere Engines, auch FastFlowLM"
          },
          {
            "App": "[OpenVINO](/de/power-local-llm/openvino-review)",
            "Schwerpunkt": "Intel-CPU, GPU und NPU",
            "Lizenz": "Apache-2.0",
            "Hauptunterschied": "Entwickler-Toolkit"
          },
          {
            "App": "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Schwerpunkt": "CPU, Apple Silicon, viele GPUs",
            "Lizenz": "MIT",
            "Hauptunterschied": "Führt GGUF-Dateien auf vielerlei Hardware aus"
          }
        ],
        "note": "Ohne XDNA2-NPU beginnen Sie mit llama.cpp oder Lemonade."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich eine separate Grafikkarte?",
            "a": "Nein. Laut Projekt werden NPU und integrierte Grafik genutzt."
          },
          {
            "q": "Welchen Port nutzt der Server?",
            "a": "Standardmäßig 52625, änderbar."
          },
          {
            "q": "Ist der NPU-Teil quelloffen?",
            "a": "Laut Projekt sind NPU-Kernel, Engines und Konverter inzwischen unter MIT veröffentlicht."
          },
          {
            "q": "Wo liegen die Modelle?",
            "a": "Unter Windows im Benutzerordner unter .flm, unter Linux in ~/.config/flm."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "FastFlowLM lohnt einen Blick, wenn Sie einen XDNA2-Ryzen-AI-Rechner haben und eine kleine Kommandozeilen-Laufzeit für die NPU suchen. Prüfen Sie zuerst Chip und Treiber und lassen Sie den Server auf der lokalen Adresse. Für andere Hardware wählen Sie eine andere Laufzeit."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[FastFlowLM-Website](https://fastflowlm.com)",
          "[Installationsanleitung für Windows](https://fastflowlm.com/docs/install_win/)",
          "[Installationsanleitung für Linux](https://fastflowlm.com/docs/install_lin/)",
          "[Anleitung zur Kommandozeile](https://fastflowlm.com/docs/instructions/cli/)",
          "[Server-Dokumentation](https://fastflowlm.com/docs/instructions/server/)",
          "[README auf GitHub](https://github.com/ROCm/FastFlowLM#readme)",
          "[Release 1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)",
          "[Drittanbieter-Hinweise und Lizenz](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)",
          "[Anfrage zur XDNA1-Unterstützung](https://github.com/ROCm/FastFlowLM/issues/567)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lemonade Review](/de/power-local-llm/lemonade-review) — von AMD gesponserter lokaler Server.",
          "[OpenVINO Review](/de/power-local-llm/openvino-review) — Toolkit für Intel-NPU und -GPU.",
          "[llama.cpp erklärt](/de/power-local-llm/llama-cpp-explained) — die weit verbreitete Engine.",
          "[Verzeichnis für lokale KI-Apps](/de/directory) — alle Werkzeuge an einem Ort."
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
    "title": "FastFlowLM : les modèles NPU exigent une puce XDNA2",
    "seoTitle": "FastFlowLM : les modèles NPU exigent une puce XDNA2",
    "intro": "FastFlowLM (FLM) est un moteur d'exécution gratuit qui fait tourner des modèles de langage, de vision, de reconnaissance vocale et d'embedding sur le NPU et le GPU intégré des ordinateurs AMD Ryzen AI. Il s'utilise en ligne de commande et propose un serveur local. Cet avis repose sur le site officiel, la documentation et le dépôt, lus le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé FastFlowLM.",
    "metaDescription": "Avis sur FastFlowLM : IA locale sur les NPU AMD Ryzen AI. Les puces XDNA1 ne sont pas prises en charge par les modèles NPU. Prérequis et sécurité.",
    "twitterDescription": "FastFlowLM exécute des modèles en local sur les NPU AMD Ryzen AI, mais pas sur toutes les puces Ryzen AI. Vérifiez d'abord votre NPU.",
    "audience": "Propriétaires de portables et mini-PC AMD Ryzen AI qui veulent utiliser le NPU pour l'IA locale et savoir si leur puce est prise en charge.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FastFlowLM review",
    "targetKeywords": [
      "avis fastflowlm",
      "fastflowlm",
      "flm ryzen ai",
      "fastflowlm xdna2",
      "llm npu amd",
      "fastflowlm linux",
      "serveur fastflowlm"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "Gemma",
      "gpt-oss",
      "Phi",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "AMD Ryzen AI",
      "XDNA2 NPU",
      "AMD iGPU"
    ],
    "leadAnswerBlock": "**FastFlowLM exécute des modèles en local sur le NPU des ordinateurs AMD Ryzen AI.** **Ses modèles NPU exigent une puce XDNA2 ; les séries Ryzen AI 7000, 8000 et 200 utilisent XDNA1 et ne sont pas prises en charge pour eux.**",
    "quickAnswerTop": {
      "fr": {
        "question": "FastFlowLM fonctionnera-t-il sur votre PC AMD ?",
        "answer": "Vérifiez d'abord la génération du NPU. Le projet cite Strix, Strix Halo, Kraken et Gorgon Point parmi les puces XDNA2 prises en charge.",
        "bullets": [
          "Windows 11 ou une distribution Linux prise en charge.",
          "Un pilote NPU AMD récent est requis sous Windows.",
          "Les modèles se téléchargent à la première utilisation."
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
        "label": "Avant d'installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que FastFlowLM ?",
        "anchor": "what-is-fastflowlm"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Prérequis",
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
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points ouverts",
        "anchor": "who-should-not-use"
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
            "text": "FastFlowLM est un programme en ligne de commande qui télécharge un modèle et l'exécute sur le processeur d'IA des puces AMD récentes."
          },
          {
            "type": "plain-terms",
            "text": "Vous discutez avec une courte commande dans un terminal, ou lancez un serveur local que d'autres applications interrogent."
          }
        ],
        "items": [
          "Version : la [1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17) date du 21 décembre 2026 et le code a évolué le 25 décembre 2026 ; aucun avertissement de projet délaissé.",
          "Modèles : discussion, vision, reconnaissance vocale et embeddings.",
          "Serveur : une API compatible OpenAI sur le port 52625.",
          "Prix : gratuit ; le projet annonce la licence MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n'a pas exécuté FastFlowLM. Les chiffres de vitesse et de consommation publiés par le projet ne sont pas présentés comme nos résultats."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer FastFlowLM",
        "content": "**Trois points décident : la génération du NPU, le pilote et la façon dont vous exposez le serveur.**",
        "items": [
          "Puce : le [guide Linux](https://fastflowlm.com/docs/install_lin/) indique que XDNA1 (Ryzen AI 7000, 8000, 200) n'est pas pris en charge pour les modèles NPU ; [une demande est ouverte](https://github.com/ROCm/FastFlowLM/issues/567).",
          "Pilote : le [guide Windows](https://fastflowlm.com/docs/install_win/) exige le pilote NPU 32.0.203.311 ou plus récent et cite Windows 11.",
          "Alerte : selon le même guide, Windows peut afficher « Windows protected your PC » à l'installation.",
          "Mémoire : 32 Go de RAM ou plus sont conseillés ; 16 Go suffisent à certains modèles.",
          "Serveur : la [documentation du serveur](https://fastflowlm.com/docs/instructions/server/) précise qu'aucune route n'est authentifiée. Il écoute par défaut sur 127.0.0.1 ; gardez ce réglage."
        ],
        "note": "Lu le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-fastflowlm",
        "title": "Qu'est-ce que FastFlowLM ?",
        "content": [
          "**FastFlowLM est un moteur d'exécution local conçu pour le matériel AMD Ryzen AI.** Le projet a rejoint AMD en 2026 et son dépôt fait partie de l'organisation ROCm.",
          "Les modèles s'exécutent en mode discussion dans le terminal ou en serveur. Les modèles NPU forment la famille `flm` ; des modèles GPU distincts utilisent le graphique intégré, dont la prise en charge dans les paquets Linux est présentée comme un aperçu. [Lemonade](/fr/power-local-llm/lemonade-review) peut utiliser FastFlowLM pour le NPU."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Windows dispose d'un installateur MSI ; Linux propose des paquets .deb et la compilation depuis les sources.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l'obtenir": "[flm-setup.msi](https://github.com/ROCm/FastFlowLM/releases/latest/download/flm-setup.msi)"
          },
          {
            "Option": "Linux",
            "Comment l'obtenir": "[Paquets .deb sur la page de release](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)"
          },
          {
            "Option": "Site",
            "Comment l'obtenir": "[fastflowlm.com](https://fastflowlm.com)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[ROCm/FastFlowLM](https://github.com/ROCm/FastFlowLM)"
          },
          {
            "Option": "Licence",
            "Comment l'obtenir": "[MIT, avec mentions tierces](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)"
          },
          {
            "Option": "Confidentialité",
            "Comment l'obtenir": "Le site renvoie à la [politique de confidentialité d'AMD](https://www.amd.com/en/legal/privacy.html)"
          },
          {
            "Option": "Prix",
            "Comment l'obtenir": "Gratuit"
          }
        ],
        "note": "Sous Linux, le NPU exige aussi un pilote noyau et la pile XRT."
      },
      "requirements": {
        "id": "requirements",
        "title": "Prérequis",
        "itemHeadings": true,
        "content": [
          "**Les prérequis dépendent du système.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "NPU",
            "Selon les sources": "XDNA2 : Ryzen AI 300, Max 300, 400, Z2 Extreme"
          },
          {
            "Élément": "Windows",
            "Selon les sources": "Windows 11, pilote NPU 32.0.203.311+"
          },
          {
            "Élément": "Linux",
            "Selon les sources": "Noyau 7.0+ avec amdxdna, ou pilote DKMS"
          },
          {
            "Élément": "Firmware Linux",
            "Selon les sources": "Firmware NPU 1.1.0.0 ou plus récent"
          },
          {
            "Élément": "Mémoire",
            "Selon les sources": "32 Go conseillés"
          }
        ],
        "note": "Les étapes par distribution figurent dans le [guide Linux](https://fastflowlm.com/docs/install_lin/)."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Le projet documente ces fonctions.**"
        ],
        "items": [
          "Commandes pour télécharger, exécuter et servir des modèles, proches d'autres moteurs locaux.",
          "Un contrôle de compatibilité avec `flm validate`.",
          "Points d'accès compatibles OpenAI, dont discussion et embeddings.",
          "Modèles de reconnaissance et de synthèse vocale et de reclassement dans les versions récentes.",
          "Téléchargement de modèles depuis Hugging Face ou ModelScope."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "Selon le projet, FastFlowLM fonctionne de manière privée et hors ligne une fois les modèles sur le disque. Le téléchargement exige Internet, et le programme vérifie au démarrage s'il existe une nouvelle version ; `FLM_DISABLE_UPDATE_CHECK=1` désactive ce contrôle.",
          "Par défaut, les pages d'autres origines sont refusées. `--cors-origins` permet d'élargir ; autoriser toutes les origines laisse n'importe quel site appeler votre serveur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nous n'avons pas examiné le trafic réseau. L'affirmation hors ligne vient de l'éditeur."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "Propriétaires d'un PC Ryzen AI XDNA2 qui veulent utiliser le NPU plutôt qu'une carte graphique.",
          "Développeurs qui veulent un point d'accès local compatible OpenAI sur une telle machine.",
          "Utilisateurs à l'aise avec un terminal."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et points ouverts",
        "items": [
          "Votre PC a un NPU XDNA1, une puce Intel ou pas de processeur Ryzen AI et vous voulez des modèles NPU.",
          "Vous cherchez une application graphique : FastFlowLM est un logiciel en ligne de commande et serveur.",
          "Vous comptez ouvrir le serveur au réseau : il n'y a pas de connexion par identifiant.",
          "Vous voulez les modèles GPU sous Linux comme fonction aboutie : les notes de version parlent d'un aperçu."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "itemHeadings": true,
        "columns": [
          "Outil",
          "Orientation",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[Lemonade](/fr/power-local-llm/lemonade-review)",
            "Orientation": "Serveur pour GPU, NPU et CPU AMD",
            "Licence": "Apache-2.0",
            "Différence principale": "Réunit plusieurs moteurs, dont FastFlowLM"
          },
          {
            "Outil": "[OpenVINO](/fr/power-local-llm/openvino-review)",
            "Orientation": "CPU, GPU et NPU Intel",
            "Licence": "Apache-2.0",
            "Différence principale": "Boîte à outils pour développeurs"
          },
          {
            "Outil": "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Orientation": "CPU, Apple Silicon, nombreux GPU",
            "Licence": "MIT",
            "Différence principale": "Exécute des fichiers GGUF sur du matériel varié"
          }
        ],
        "note": "Sans NPU XDNA2, commencez par llama.cpp ou Lemonade."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il une carte graphique dédiée ?",
            "a": "Non. Le projet indique utiliser le NPU et le graphique intégré."
          },
          {
            "q": "Quel port utilise le serveur ?",
            "a": "52625 par défaut, modifiable."
          },
          {
            "q": "La partie NPU est-elle open source ?",
            "a": "Selon le projet, les noyaux NPU, les moteurs et le convertisseur sont désormais publiés sous licence MIT."
          },
          {
            "q": "Où sont rangés les modèles ?",
            "a": "Sous Windows dans le dossier .flm de l'utilisateur, sous Linux dans ~/.config/flm."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "FastFlowLM mérite l'essai si vous avez un ordinateur Ryzen AI XDNA2 et voulez un petit moteur en ligne de commande qui utilise le NPU. Vérifiez d'abord la puce et le pilote, et laissez le serveur sur son adresse locale. Pour un autre matériel, choisissez un autre moteur."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de FastFlowLM](https://fastflowlm.com)",
          "[Guide d'installation Windows](https://fastflowlm.com/docs/install_win/)",
          "[Guide d'installation Linux](https://fastflowlm.com/docs/install_lin/)",
          "[Instructions en ligne de commande](https://fastflowlm.com/docs/instructions/cli/)",
          "[Documentation du serveur](https://fastflowlm.com/docs/instructions/server/)",
          "[README sur GitHub](https://github.com/ROCm/FastFlowLM#readme)",
          "[Release 1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)",
          "[Mentions tierces et licence](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)",
          "[Demande de prise en charge XDNA1](https://github.com/ROCm/FastFlowLM/issues/567)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Lemonade](/fr/power-local-llm/lemonade-review) — serveur local soutenu par AMD.",
          "[Avis OpenVINO](/fr/power-local-llm/openvino-review) — boîte à outils pour NPU et GPU Intel.",
          "[llama.cpp expliqué](/fr/power-local-llm/llama-cpp-explained) — le moteur très répandu.",
          "[Annuaire des applications d'IA locale](/fr/directory) — tous les outils réunis."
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
    "title": "FastFlowLM: los modelos de NPU exigen un chip XDNA2",
    "seoTitle": "FastFlowLM: los modelos de NPU exigen un chip XDNA2",
    "intro": "FastFlowLM (FLM) es un entorno de ejecución gratuito que corre modelos de lenguaje, visión, reconocimiento de voz y embeddings en la NPU y la GPU integrada de equipos AMD Ryzen AI. Se maneja desde la línea de comandos y ofrece un servidor local. Este análisis se basa en la web oficial, la documentación y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado FastFlowLM.",
    "metaDescription": "Análisis de FastFlowLM: IA local en las NPU AMD Ryzen AI. Los chips XDNA1 no están admitidos para modelos NPU. Requisitos, seguridad y opciones.",
    "twitterDescription": "FastFlowLM ejecuta modelos en local en las NPU AMD Ryzen AI, pero no en todos los chips Ryzen AI. Comprueba antes tu NPU.",
    "audience": "Dueños de portátiles y mini PC AMD Ryzen AI que quieren usar la NPU para IA local y necesitan saber si su chip está admitido.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FastFlowLM review",
    "targetKeywords": [
      "fastflowlm análisis",
      "fastflowlm",
      "flm ryzen ai",
      "fastflowlm xdna2",
      "llm en npu amd",
      "fastflowlm linux",
      "servidor fastflowlm"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "Gemma",
      "gpt-oss",
      "Phi",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "AMD Ryzen AI",
      "XDNA2 NPU",
      "AMD iGPU"
    ],
    "leadAnswerBlock": "**FastFlowLM ejecuta modelos en local en la NPU de los equipos AMD Ryzen AI.** **Sus modelos NPU exigen un chip XDNA2; las series Ryzen AI 7000, 8000 y 200 usan XDNA1 y no están admitidas para ellos.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funcionará FastFlowLM en tu PC AMD?",
        "answer": "Comprueba primero la generación de la NPU. El proyecto cita Strix, Strix Halo, Kraken y Gorgon Point como chips XDNA2 admitidos.",
        "bullets": [
          "Windows 11 o una distribución Linux admitida.",
          "En Windows hace falta un controlador NPU de AMD reciente.",
          "Los modelos se descargan al usarlos por primera vez."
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
        "label": "¿Qué es FastFlowLM?",
        "anchor": "what-is-fastflowlm"
      },
      {
        "label": "Cómo conseguirlo",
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
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y puntos abiertos",
        "anchor": "who-should-not-use"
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
            "text": "FastFlowLM es un programa de línea de comandos que descarga un modelo y lo ejecuta en el procesador de IA de los chips AMD recientes."
          },
          {
            "type": "plain-terms",
            "text": "Chateas con un comando corto en un terminal o arrancas un servidor local al que se conectan otras apps."
          }
        ],
        "items": [
          "Versión: la [1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17) es del 21 de diciembre de 2026 y hubo cambios de código el 25 de diciembre de 2026; no corresponde aviso de proyecto parado.",
          "Modelos: chat, visión, voz a texto y embeddings.",
          "Servidor: una API compatible con OpenAI en el puerto 52625.",
          "Precio: gratis; el proyecto indica licencia MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha ejecutado FastFlowLM. Las cifras de velocidad y consumo del proyecto no se presentan como resultados nuestros."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar FastFlowLM",
        "content": "**Deciden tres cosas: la generación de la NPU, el controlador y cómo expones el servidor.**",
        "items": [
          "Chip: la [guía de Linux](https://fastflowlm.com/docs/install_lin/) dice que XDNA1 (Ryzen AI 7000, 8000, 200) no está admitido para modelos NPU; [hay una petición abierta](https://github.com/ROCm/FastFlowLM/issues/567).",
          "Controlador: la [guía de Windows](https://fastflowlm.com/docs/install_win/) exige el controlador NPU 32.0.203.311 o posterior y cita Windows 11.",
          "Aviso: según la misma guía, Windows puede mostrar «Windows protected your PC» al instalar.",
          "Memoria: se recomiendan 32 GB de RAM o más; con 16 GB funcionan algunos modelos.",
          "Servidor: la [documentación del servidor](https://fastflowlm.com/docs/instructions/server/) indica que ninguna ruta tiene autenticación. Escucha en 127.0.0.1 por defecto; déjalo así."
        ],
        "note": "Leído el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-fastflowlm",
        "title": "¿Qué es FastFlowLM?",
        "content": [
          "**FastFlowLM es un entorno de ejecución local hecho para hardware AMD Ryzen AI.** El proyecto se incorporó a AMD en 2026 y su repositorio pertenece a la organización ROCm.",
          "Los modelos se ejecutan en modo chat en el terminal o como servidor. Los modelos NPU forman la familia `flm`; hay modelos GPU aparte que usan la gráfica integrada, cuyo soporte en los paquetes de Linux figura como vista previa. [Lemonade](/es/power-local-llm/lemonade-review) puede usar FastFlowLM para la NPU."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Windows tiene instalador MSI; Linux ofrece paquetes .deb y compilación desde el código.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[flm-setup.msi](https://github.com/ROCm/FastFlowLM/releases/latest/download/flm-setup.msi)"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[Paquetes .deb en la página de la versión](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)"
          },
          {
            "Opción": "Web",
            "Cómo conseguirlo": "[fastflowlm.com](https://fastflowlm.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[ROCm/FastFlowLM](https://github.com/ROCm/FastFlowLM)"
          },
          {
            "Opción": "Licencia",
            "Cómo conseguirlo": "[MIT, con avisos de terceros](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "La web enlaza la [política de privacidad de AMD](https://www.amd.com/en/legal/privacy.html)"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis"
          }
        ],
        "note": "En Linux la NPU necesita además un controlador del kernel y la pila XRT."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Los requisitos dependen del sistema operativo.**"
        ],
        "columns": [
          "Aspecto",
          "Según las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "NPU",
            "Según las fuentes": "XDNA2: Ryzen AI 300, Max 300, 400, Z2 Extreme"
          },
          {
            "Aspecto": "Windows",
            "Según las fuentes": "Windows 11, controlador NPU 32.0.203.311+"
          },
          {
            "Aspecto": "Linux",
            "Según las fuentes": "Kernel 7.0+ con amdxdna o controlador DKMS"
          },
          {
            "Aspecto": "Firmware Linux",
            "Según las fuentes": "Firmware NPU 1.1.0.0 o posterior"
          },
          {
            "Aspecto": "Memoria",
            "Según las fuentes": "32 GB recomendados"
          }
        ],
        "note": "Los pasos por distribución están en la [guía de Linux](https://fastflowlm.com/docs/install_lin/)."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**El proyecto documenta estas funciones.**"
        ],
        "items": [
          "Comandos para descargar, ejecutar y servir modelos, parecidos a otros entornos locales.",
          "Una comprobación de compatibilidad con `flm validate`.",
          "Endpoints compatibles con OpenAI, incluidos chat y embeddings.",
          "Modelos de voz a texto, texto a voz y reordenación en las versiones recientes.",
          "Descarga de modelos desde Hugging Face o ModelScope."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "Según el proyecto, FastFlowLM funciona de forma privada y sin conexión cuando los modelos ya están en disco. Para descargarlos hace falta Internet y el programa comprueba al arrancar si hay versión nueva; `FLM_DISABLE_UPDATE_CHECK=1` lo desactiva.",
          "Por defecto se rechazan las páginas de otros orígenes. Puedes ampliarlo con `--cors-origins`; permitir cualquier origen deja que cualquier web llame a tu servidor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No inspeccionamos el tráfico de red. La afirmación de funcionar sin conexión es del fabricante."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "Dueños de un PC Ryzen AI XDNA2 que quieren usar la NPU en lugar de una tarjeta gráfica.",
          "Desarrolladores que quieren un endpoint local compatible con OpenAI en ese equipo.",
          "Usuarios cómodos con el terminal."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y puntos abiertos",
        "items": [
          "Tu PC tiene NPU XDNA1, chip Intel o no tiene Ryzen AI y quieres modelos NPU.",
          "Buscas una app gráfica: FastFlowLM es software de línea de comandos y servidor.",
          "Piensas abrir el servidor a la red: no hay inicio de sesión.",
          "Quieres los modelos GPU en Linux como función acabada: las notas de versión lo llaman vista previa."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "itemHeadings": true,
        "columns": [
          "Herramienta",
          "Enfoque",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[Lemonade](/es/power-local-llm/lemonade-review)",
            "Enfoque": "Servidor para GPU, NPU y CPU AMD",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Reúne varios motores, incluido FastFlowLM"
          },
          {
            "Herramienta": "[OpenVINO](/es/power-local-llm/openvino-review)",
            "Enfoque": "CPU, GPU y NPU de Intel",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Toolkit para desarrolladores"
          },
          {
            "Herramienta": "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Enfoque": "CPU, Apple Silicon, muchas GPU",
            "Licencia": "MIT",
            "Diferencia principal": "Ejecuta archivos GGUF en hardware muy variado"
          }
        ],
        "note": "Sin NPU XDNA2, empieza por llama.cpp o Lemonade."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una tarjeta gráfica dedicada?",
            "a": "No. El proyecto indica que usa la NPU y la gráfica integrada."
          },
          {
            "q": "¿Qué puerto usa el servidor?",
            "a": "El 52625 por defecto, y se puede cambiar."
          },
          {
            "q": "¿Es de código abierto la parte NPU?",
            "a": "Según el proyecto, los kernels NPU, los motores y el conversor ya están publicados con licencia MIT."
          },
          {
            "q": "¿Dónde se guardan los modelos?",
            "a": "En Windows en la carpeta .flm del usuario y en Linux en ~/.config/flm."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "FastFlowLM merece una prueba si tienes un equipo Ryzen AI XDNA2 y quieres un pequeño entorno de línea de comandos que use la NPU. Revisa antes chip y controlador y deja el servidor en su dirección local. Para otro hardware, elige otro entorno."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de FastFlowLM](https://fastflowlm.com)",
          "[Guía de instalación para Windows](https://fastflowlm.com/docs/install_win/)",
          "[Guía de instalación para Linux](https://fastflowlm.com/docs/install_lin/)",
          "[Instrucciones de línea de comandos](https://fastflowlm.com/docs/instructions/cli/)",
          "[Documentación del servidor](https://fastflowlm.com/docs/instructions/server/)",
          "[README en GitHub](https://github.com/ROCm/FastFlowLM#readme)",
          "[Versión 1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)",
          "[Avisos de terceros y licencia](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)",
          "[Petición de soporte XDNA1](https://github.com/ROCm/FastFlowLM/issues/567)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Lemonade](/es/power-local-llm/lemonade-review) — servidor local patrocinado por AMD.",
          "[Análisis de OpenVINO](/es/power-local-llm/openvino-review) — toolkit para NPU y GPU de Intel.",
          "[llama.cpp explicado](/es/power-local-llm/llama-cpp-explained) — el motor más extendido.",
          "[Directorio de apps de IA local](/es/directory) — todas las herramientas."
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
    "title": "FastFlowLM: os modelos de NPU exigem um chip XDNA2",
    "seoTitle": "FastFlowLM: os modelos de NPU exigem um chip XDNA2",
    "intro": "O FastFlowLM (FLM) é um ambiente de execução gratuito que roda modelos de linguagem, visão, reconhecimento de fala e embeddings na NPU e na GPU integrada de computadores AMD Ryzen AI. É usado pela linha de comando e oferece um servidor local. Esta análise se baseia no site oficial, na documentação e no repositório, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o FastFlowLM.",
    "metaDescription": "Análise do FastFlowLM: IA local nas NPUs AMD Ryzen AI. Chips XDNA1 não são suportados nos modelos de NPU. Requisitos, segurança do servidor e opções.",
    "twitterDescription": "O FastFlowLM roda modelos localmente nas NPUs AMD Ryzen AI, mas não em todo chip Ryzen AI. Confira sua NPU antes.",
    "audience": "Donos de notebooks e mini PCs AMD Ryzen AI que querem usar a NPU para IA local e precisam saber se o chip é suportado.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FastFlowLM review",
    "targetKeywords": [
      "fastflowlm análise",
      "fastflowlm",
      "flm ryzen ai",
      "fastflowlm xdna2",
      "llm na npu amd",
      "fastflowlm linux",
      "servidor fastflowlm"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "Gemma",
      "gpt-oss",
      "Phi",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "AMD Ryzen AI",
      "XDNA2 NPU",
      "AMD iGPU"
    ],
    "leadAnswerBlock": "**O FastFlowLM roda modelos localmente na NPU de computadores AMD Ryzen AI.** **Os modelos de NPU exigem um chip XDNA2; as séries Ryzen AI 7000, 8000 e 200 usam XDNA1 e não são suportadas neles.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O FastFlowLM vai rodar no seu PC AMD?",
        "answer": "Confira primeiro a geração da NPU. O projeto cita Strix, Strix Halo, Kraken e Gorgon Point como chips XDNA2 suportados.",
        "bullets": [
          "Windows 11 ou uma distribuição Linux suportada.",
          "No Windows é preciso um driver NPU da AMD recente.",
          "Os modelos são baixados no primeiro uso."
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
        "label": "O que é o FastFlowLM?",
        "anchor": "what-is-fastflowlm"
      },
      {
        "label": "Como obter",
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
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e pontos em aberto",
        "anchor": "who-should-not-use"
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
            "text": "O FastFlowLM é um programa de linha de comando que baixa um modelo e o roda no processador de IA dos chips AMD mais novos."
          },
          {
            "type": "plain-terms",
            "text": "Você conversa com um comando curto no terminal ou inicia um servidor local que outros apps consultam."
          }
        ],
        "items": [
          "Versão: a [1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17) é de 21 de dezembro de 2026 e houve mudanças no código em 25 de dezembro de 2026; não se aplica aviso de projeto parado.",
          "Modelos: chat, visão, fala para texto e embeddings.",
          "Servidor: uma API compatível com a OpenAI na porta 52625.",
          "Preço: gratuito; o projeto informa a licença MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não executou o FastFlowLM. Os números de velocidade e consumo do projeto não são apresentados como resultados nossos."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o FastFlowLM",
        "content": "**Três pontos decidem: a geração da NPU, o driver e como você expõe o servidor.**",
        "items": [
          "Chip: o [guia de Linux](https://fastflowlm.com/docs/install_lin/) diz que XDNA1 (Ryzen AI 7000, 8000, 200) não é suportado nos modelos de NPU; [há um pedido aberto](https://github.com/ROCm/FastFlowLM/issues/567).",
          "Driver: o [guia de Windows](https://fastflowlm.com/docs/install_win/) exige o driver NPU 32.0.203.311 ou mais novo e cita o Windows 11.",
          "Alerta: segundo o mesmo guia, o Windows pode mostrar \"Windows protected your PC\" na instalação.",
          "Memória: recomendam-se 32 GB de RAM ou mais; com 16 GB rodam alguns modelos.",
          "Servidor: a [documentação do servidor](https://fastflowlm.com/docs/instructions/server/) informa que nenhuma rota tem autenticação. Ele escuta em 127.0.0.1 por padrão; mantenha assim."
        ],
        "note": "Lido em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-fastflowlm",
        "title": "O que é o FastFlowLM?",
        "content": [
          "**O FastFlowLM é um ambiente local de execução de modelos feito para hardware AMD Ryzen AI.** O projeto passou a integrar a AMD em 2026 e seu repositório está na organização ROCm.",
          "Os modelos rodam em modo de chat no terminal ou como servidor. Os modelos de NPU formam a família `flm`; há modelos de GPU separados que usam os gráficos integrados, cujo suporte nos pacotes Linux é marcado como prévia. O [Lemonade](/pt/power-local-llm/lemonade-review) pode usar o FastFlowLM na NPU."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Windows tem instalador MSI; o Linux oferece pacotes .deb e compilação a partir do código.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "[flm-setup.msi](https://github.com/ROCm/FastFlowLM/releases/latest/download/flm-setup.msi)"
          },
          {
            "Opção": "Linux",
            "Como obter": "[Pacotes .deb na página da versão](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)"
          },
          {
            "Opção": "Site",
            "Como obter": "[fastflowlm.com](https://fastflowlm.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[ROCm/FastFlowLM](https://github.com/ROCm/FastFlowLM)"
          },
          {
            "Opção": "Licença",
            "Como obter": "[MIT, com avisos de terceiros](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "O site aponta para a [política de privacidade da AMD](https://www.amd.com/en/legal/privacy.html)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito"
          }
        ],
        "note": "No Linux a NPU também precisa de um driver de kernel e da pilha XRT."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Os requisitos dependem do sistema operacional.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "NPU",
            "O que dizem as fontes": "XDNA2: Ryzen AI 300, Max 300, 400, Z2 Extreme"
          },
          {
            "Item": "Windows",
            "O que dizem as fontes": "Windows 11, driver NPU 32.0.203.311+"
          },
          {
            "Item": "Linux",
            "O que dizem as fontes": "Kernel 7.0+ com amdxdna ou driver DKMS"
          },
          {
            "Item": "Firmware Linux",
            "O que dizem as fontes": "Firmware NPU 1.1.0.0 ou mais novo"
          },
          {
            "Item": "Memória",
            "O que dizem as fontes": "32 GB recomendados"
          }
        ],
        "note": "Os passos por distribuição estão no [guia de Linux](https://fastflowlm.com/docs/install_lin/)."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**O projeto documenta estes recursos.**"
        ],
        "items": [
          "Comandos para baixar, executar e servir modelos, no estilo de outros ambientes locais.",
          "Uma checagem de compatibilidade com `flm validate`.",
          "Endpoints compatíveis com a OpenAI, incluindo chat e embeddings.",
          "Modelos de fala para texto, texto para fala e reordenação nas versões recentes.",
          "Download de modelos do Hugging Face ou ModelScope."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "Segundo o projeto, o FastFlowLM funciona de forma privada e offline depois que os modelos estão no disco. Para baixá-los é preciso internet, e o programa verifica novas versões ao iniciar; `FLM_DISABLE_UPDATE_CHECK=1` desliga isso.",
          "Por padrão, páginas de outras origens são recusadas. É possível ampliar com `--cors-origins`; liberar qualquer origem permite que qualquer site chame seu servidor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não inspecionamos o tráfego de rede. A afirmação de funcionar offline é do fabricante."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "Donos de um PC Ryzen AI XDNA2 que querem usar a NPU em vez de uma placa de vídeo.",
          "Desenvolvedores que querem um endpoint local compatível com a OpenAI nessa máquina.",
          "Usuários à vontade com o terminal."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e pontos em aberto",
        "items": [
          "Seu PC tem NPU XDNA1, chip Intel ou não tem Ryzen AI e você quer modelos de NPU.",
          "Você procura um app gráfico: o FastFlowLM é software de linha de comando e servidor.",
          "Você quer abrir o servidor para a rede: não há login.",
          "Você quer os modelos de GPU no Linux como recurso pronto: as notas de versão chamam de prévia."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "itemHeadings": true,
        "columns": [
          "Ferramenta",
          "Foco",
          "Licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "Ferramenta": "[Lemonade](/pt/power-local-llm/lemonade-review)",
            "Foco": "Servidor para GPU, NPU e CPU AMD",
            "Licença": "Apache-2.0",
            "Diferença principal": "Reúne vários motores, inclusive o FastFlowLM"
          },
          {
            "Ferramenta": "[OpenVINO](/pt/power-local-llm/openvino-review)",
            "Foco": "CPU, GPU e NPU Intel",
            "Licença": "Apache-2.0",
            "Diferença principal": "Toolkit para desenvolvedores"
          },
          {
            "Ferramenta": "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Foco": "CPU, Apple Silicon, muitas GPUs",
            "Licença": "MIT",
            "Diferença principal": "Roda arquivos GGUF em hardware variado"
          }
        ],
        "note": "Sem NPU XDNA2, comece pelo llama.cpp ou pelo Lemonade."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de placa de vídeo dedicada?",
            "a": "Não. O projeto informa que usa a NPU e os gráficos integrados."
          },
          {
            "q": "Que porta o servidor usa?",
            "a": "A 52625 por padrão, e dá para mudar."
          },
          {
            "q": "A parte de NPU é de código aberto?",
            "a": "Segundo o projeto, os kernels de NPU, os motores e o conversor agora são publicados sob licença MIT."
          },
          {
            "q": "Onde ficam os modelos?",
            "a": "No Windows na pasta .flm do usuário e no Linux em ~/.config/flm."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O FastFlowLM vale uma olhada se você tem um computador Ryzen AI XDNA2 e quer um ambiente pequeno de linha de comando que use a NPU. Confira chip e driver antes e deixe o servidor no endereço local. Para outro hardware, escolha outra opção."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do FastFlowLM](https://fastflowlm.com)",
          "[Guia de instalação para Windows](https://fastflowlm.com/docs/install_win/)",
          "[Guia de instalação para Linux](https://fastflowlm.com/docs/install_lin/)",
          "[Instruções de linha de comando](https://fastflowlm.com/docs/instructions/cli/)",
          "[Documentação do servidor](https://fastflowlm.com/docs/instructions/server/)",
          "[README no GitHub](https://github.com/ROCm/FastFlowLM#readme)",
          "[Versão 1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)",
          "[Avisos de terceiros e licença](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)",
          "[Pedido de suporte a XDNA1](https://github.com/ROCm/FastFlowLM/issues/567)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Lemonade](/pt/power-local-llm/lemonade-review) — servidor local patrocinado pela AMD.",
          "[Análise do OpenVINO](/pt/power-local-llm/openvino-review) — toolkit para NPU e GPU Intel.",
          "[llama.cpp explicado](/pt/power-local-llm/llama-cpp-explained) — o motor muito usado.",
          "[Diretório de apps de IA local](/pt/directory) — todas as ferramentas."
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
    "title": "FastFlowLM評価:NPUモデルはXDNA2が必須",
    "seoTitle": "FastFlowLM評価:NPUモデルはXDNA2が必須",
    "intro": "FastFlowLM(FLM)は、AMD Ryzen AI搭載PCのNPUと内蔵GPUで言語、画像、音声認識、埋め込みモデルを実行する無料のランタイムです。コマンドラインで使い、ローカルサーバーも備えます。本レビューは2026年12月25日に読んだ公式サイト、ドキュメント、リポジトリに基づきます。PromptQuorumはFastFlowLMを導入・検証していません。",
    "metaDescription": "FastFlowLMはAMD Ryzen AIのNPUでローカルAIを動かすランタイムです。XDNA1世代はNPUモデルに非対応です。必要な環境とサーバーの注意点を解説します。",
    "twitterDescription": "FastFlowLMはAMD Ryzen AIのNPUでモデルをローカル実行します。ただしすべてのRyzen AIに対応するわけではありません。",
    "audience": "NPUをローカルAIに使いたいAMD Ryzen AIのノートPCやミニPCの所有者で、自分のチップが対応するか知りたい人向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FastFlowLM review",
    "targetKeywords": [
      "fastflowlm 評価",
      "fastflowlm",
      "flm ryzen ai",
      "fastflowlm xdna2",
      "amd npu llm",
      "fastflowlm linux",
      "fastflowlm サーバー"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "Gemma",
      "gpt-oss",
      "Phi",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "AMD Ryzen AI",
      "XDNA2 NPU",
      "AMD iGPU"
    ],
    "leadAnswerBlock": "**FastFlowLMは、AMD Ryzen AI搭載PCのNPUでモデルをローカル実行します。** **NPUモデルにはXDNA2チップが必要です。Ryzen AI 7000、8000、200番台はXDNA1のため、NPUモデルに対応していません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "手元のAMD PCでFastFlowLMは動きますか?",
        "answer": "まずNPUの世代を確認してください。プロジェクトはStrix、Strix Halo、Kraken、Gorgon Pointを対応するXDNA2チップとして挙げています。",
        "bullets": [
          "Windows 11か対応するLinuxディストリビューション。",
          "Windowsでは新しいAMD NPUドライバーが必要です。",
          "モデルは初回利用時にダウンロードされます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "要点回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "FastFlowLMとは?",
        "anchor": "what-is-fastflowlm"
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
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制限と未確認の点",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "FastFlowLMは、モデルをダウンロードして新しいAMDチップのAIプロセッサーで実行するコマンドラインソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "ターミナルに短いコマンドを打って会話するか、他のアプリが接続するローカルサーバーを起動します。"
          }
        ],
        "items": [
          "バージョン:[1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)は2026年12月21日公開で、12月25日にもコードが更新されています。更新停止の警告は該当しません。",
          "モデル:チャット、画像理解、音声認識、埋め込み。",
          "サーバー:ポート52625のOpenAI互換API。",
          "価格:無料。プロジェクトはMITライセンスと表明しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはFastFlowLMを実行していません。プロジェクトが公開する速度や消費電力の数値を当サイトの結果としては扱いません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "FastFlowLMをインストールする前に",
        "content": "**判断材料は3つです。NPUの世代、ドライバー、サーバーの公開方法。**",
        "items": [
          "チップ:[Linuxガイド](https://fastflowlm.com/docs/install_lin/)はXDNA1(Ryzen AI 7000、8000、200)がNPUモデルに非対応だとしています。[対応の要望](https://github.com/ROCm/FastFlowLM/issues/567)が出ています。",
          "ドライバー:[Windowsガイド](https://fastflowlm.com/docs/install_win/)はNPUドライバー32.0.203.311以降とWindows 11を求めています。",
          "警告画面:同じガイドは、導入時に「Windows protected your PC」が表示される場合があるとしています。",
          "メモリ:RAM 32GB以上が推奨で、16GBでも一部のモデルは動きます。",
          "サーバー:[サーバー資料](https://fastflowlm.com/docs/instructions/server/)はどのルートにも認証がないと説明しています。初期値は127.0.0.1で、そのままにしてください。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is-fastflowlm",
        "title": "FastFlowLMとは?",
        "content": [
          "**FastFlowLMはAMD Ryzen AI向けのローカルモデル実行環境です。** プロジェクトは2026年にAMDに加わり、リポジトリはROCm組織にあります。",
          "ターミナルのチャットモードかサーバーとして使います。NPU用モデルは`flm`系で、内蔵グラフィックスを使うGPUモデルは別にあります。Linuxパッケージでのその対応はプレビュー扱いです。[Lemonade](/ja/power-local-llm/lemonade-review)はNPU処理にFastFlowLMを利用できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**WindowsはMSIインストーラー、Linuxは.debパッケージかソースからのビルドです。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手方法": "[flm-setup.msi](https://github.com/ROCm/FastFlowLM/releases/latest/download/flm-setup.msi)"
          },
          {
            "項目": "Linux",
            "入手方法": "[リリースページの.debパッケージ](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[fastflowlm.com](https://fastflowlm.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[ROCm/FastFlowLM](https://github.com/ROCm/FastFlowLM)"
          },
          {
            "項目": "ライセンス",
            "入手方法": "[MIT(第三者表記あり)](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)"
          },
          {
            "項目": "プライバシー",
            "入手方法": "サイトは[AMDのプライバシーポリシー](https://www.amd.com/en/legal/privacy.html)にリンクしています"
          },
          {
            "項目": "価格",
            "入手方法": "無料"
          }
        ],
        "note": "LinuxでNPUを使うにはカーネルドライバーとXRTも必要です。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "itemHeadings": true,
        "content": [
          "**必要条件はOSによって異なります。**"
        ],
        "columns": [
          "要件",
          "出典の記載"
        ],
        "rows": [
          {
            "要件": "NPU",
            "出典の記載": "XDNA2:Ryzen AI 300、Max 300、400、Z2 Extreme"
          },
          {
            "要件": "Windows",
            "出典の記載": "Windows 11、NPUドライバー32.0.203.311以降"
          },
          {
            "要件": "Linux",
            "出典の記載": "amdxdna入りのカーネル7.0以降、またはDKMS"
          },
          {
            "要件": "Linuxファームウェア",
            "出典の記載": "NPUファームウェア1.1.0.0以降"
          },
          {
            "要件": "メモリ",
            "出典の記載": "32GB推奨"
          }
        ],
        "note": "ディストリビューション別の手順は[Linuxガイド](https://fastflowlm.com/docs/install_lin/)を参照してください。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**プロジェクトが文書化している機能です。**"
        ],
        "items": [
          "他のローカル実行環境に似た、モデルの取得・実行・配信コマンド。",
          "`flm validate`による対応確認。",
          "チャットや埋め込みを含むOpenAI互換エンドポイント。",
          "最近の版で追加された音声認識、音声合成、リランキングのモデル。",
          "Hugging FaceまたはModelScopeからのモデル取得。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "プロジェクトは、モデルを保存した後は非公開かつオフラインで動くと説明しています。ダウンロードにはインターネットが必要で、起動時に新しい版を確認します。`FLM_DISABLE_UPDATE_CHECK=1`で無効にできます。",
          "初期状態では他のオリジンのWebページは拒否されます。`--cors-origins`で許可を広げられますが、すべて許可するとどのサイトからもサーバーを呼び出せます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "通信内容は調べていません。オフライン動作はメーカーの説明です。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "XDNA2のRyzen AI PCを持ち、グラフィックカードではなくNPUを使いたい人。",
          "そのPCでローカルのOpenAI互換エンドポイントが欲しい開発者。",
          "ターミナル操作に慣れている人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "制限と未確認の点",
        "items": [
          "XDNA1のNPUやIntel製CPU、Ryzen AI非搭載のPCでNPUモデルを使いたい場合。",
          "GUIアプリを探している場合:コマンドラインとサーバーのソフトです。",
          "サーバーをネットワークに公開したい場合:ログイン機能はありません。",
          "LinuxのGPUモデルを完成した機能として使いたい場合:リリースノートはプレビューとしています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "代替ツール",
        "itemHeadings": true,
        "columns": [
          "ツール",
          "重点",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[Lemonade](/ja/power-local-llm/lemonade-review)",
            "重点": "AMDのGPU・NPU・CPU向けサーバー",
            "ライセンス": "Apache-2.0",
            "主な違い": "FastFlowLMを含む複数エンジンをまとめる"
          },
          {
            "ツール": "[OpenVINO](/ja/power-local-llm/openvino-review)",
            "重点": "IntelのCPU・GPU・NPU",
            "ライセンス": "Apache-2.0",
            "主な違い": "開発者向けツールキット"
          },
          {
            "ツール": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "重点": "CPU、Apple Silicon、多様なGPU",
            "ライセンス": "MIT",
            "主な違い": "幅広い環境でGGUFを実行"
          }
        ],
        "note": "XDNA2のNPUがなければ、llama.cppかLemonadeから始めてください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "専用グラフィックカードは必要ですか?",
            "a": "不要です。NPUと内蔵グラフィックスを使うとされています。"
          },
          {
            "q": "サーバーのポートは?",
            "a": "初期値は52625で、変更できます。"
          },
          {
            "q": "NPU部分はオープンソースですか?",
            "a": "NPUカーネル、エンジン、変換ツールがMITで公開されたとプロジェクトは述べています。"
          },
          {
            "q": "モデルはどこに保存されますか?",
            "a": "Windowsではユーザーフォルダーの.flm、Linuxでは~/.config/flmです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "XDNA2のRyzen AI PCを持ち、NPUを使う小さなコマンドライン環境が欲しいならFastFlowLMは検討に値します。まずチップとドライバーを確認し、サーバーはローカルアドレスのままにしてください。それ以外の環境では別の実行環境を選びます。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[FastFlowLM公式サイト](https://fastflowlm.com)",
          "[Windows導入ガイド](https://fastflowlm.com/docs/install_win/)",
          "[Linux導入ガイド](https://fastflowlm.com/docs/install_lin/)",
          "[コマンドラインの説明](https://fastflowlm.com/docs/instructions/cli/)",
          "[サーバー資料](https://fastflowlm.com/docs/instructions/server/)",
          "[GitHubのREADME](https://github.com/ROCm/FastFlowLM#readme)",
          "[リリース1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)",
          "[第三者表記とライセンス](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)",
          "[XDNA1対応の要望](https://github.com/ROCm/FastFlowLM/issues/567)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Lemonadeレビュー](/ja/power-local-llm/lemonade-review):AMDが支援するローカルサーバー。",
          "[OpenVINOレビュー](/ja/power-local-llm/openvino-review):IntelのNPU・GPU向けツールキット。",
          "[llama.cpp解説](/ja/power-local-llm/llama-cpp-explained):広く使われるエンジン。",
          "[ローカルAIアプリ一覧](/ja/directory):ツールをまとめて確認できます。"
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
    "title": "FastFlowLM评测:NPU模型需要XDNA2芯片",
    "seoTitle": "FastFlowLM评测:NPU模型需要XDNA2芯片",
    "intro": "FastFlowLM(FLM)是一款免费运行时,在AMD Ryzen AI电脑的NPU和集成GPU上运行语言、视觉、语音识别和嵌入模型。它通过命令行使用,并提供本地服务器。本评测依据2026年12月25日查阅的官网、文档和代码仓库;PromptQuorum没有安装或测试过FastFlowLM。",
    "metaDescription": "FastFlowLM是在AMD Ryzen AI的NPU上运行本地AI的运行时。XDNA1芯片不支持其NPU模型。本文说明硬件与驱动要求、服务器安全注意点和替代方案。",
    "twitterDescription": "FastFlowLM在AMD Ryzen AI的NPU上本地运行模型,但并非所有Ryzen AI芯片都支持。请先确认NPU型号。",
    "audience": "想用NPU运行本地AI、需要确认芯片是否受支持的AMD Ryzen AI笔记本和迷你主机用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FastFlowLM review",
    "targetKeywords": [
      "fastflowlm 评测",
      "fastflowlm",
      "flm ryzen ai",
      "fastflowlm xdna2",
      "amd npu llm",
      "fastflowlm linux",
      "fastflowlm 服务器"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "Gemma",
      "gpt-oss",
      "Phi",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "AMD Ryzen AI",
      "XDNA2 NPU",
      "AMD iGPU"
    ],
    "leadAnswerBlock": "**FastFlowLM在AMD Ryzen AI电脑的NPU上本地运行模型。** **其NPU模型需要XDNA2芯片;Ryzen AI 7000、8000和200系列为XDNA1,NPU模型不支持。**",
    "quickAnswerTop": {
      "zh": {
        "question": "FastFlowLM能在您的AMD电脑上运行吗?",
        "answer": "先确认NPU代际。项目列出的受支持XDNA2芯片包括Strix、Strix Halo、Kraken和Gorgon Point。",
        "bullets": [
          "需要Windows 11或受支持的Linux发行版。",
          "Windows上需要较新的AMD NPU驱动。",
          "模型在首次使用时下载。"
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
        "label": "安装之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是FastFlowLM?",
        "anchor": "what-is-fastflowlm"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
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
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "局限与未确认事项",
        "anchor": "who-should-not-use"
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
            "text": "FastFlowLM是一款命令行程序,下载模型并在较新AMD芯片内置的AI处理器上运行。"
          },
          {
            "type": "plain-terms",
            "text": "在终端输入简短命令即可对话,也可启动本地服务器供其他应用调用。"
          }
        ],
        "items": [
          "版本:[1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)发布于2026年12月21日,仓库在12月25日仍有代码改动,不适用项目停更提示。",
          "模型:聊天、视觉、语音转文字和嵌入。",
          "服务器:端口52625上兼容OpenAI的API。",
          "价格:免费;项目标明MIT许可。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum没有运行FastFlowLM。项目公布的速度和功耗数字不作为本站结果呈现。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装FastFlowLM之前",
        "content": "**决定是否适用的有三点:NPU代际、驱动,以及服务器如何开放。**",
        "items": [
          "芯片:[Linux指南](https://fastflowlm.com/docs/install_lin/)称XDNA1(Ryzen AI 7000、8000、200)不支持NPU模型;已有[支持请求](https://github.com/ROCm/FastFlowLM/issues/567)。",
          "驱动:[Windows指南](https://fastflowlm.com/docs/install_win/)要求NPU驱动32.0.203.311或更高,并指明Windows 11。",
          "提示窗口:同一指南称安装时Windows可能显示“Windows protected your PC”。",
          "内存:建议32GB及以上RAM,16GB可运行部分模型。",
          "服务器:[服务器文档](https://fastflowlm.com/docs/instructions/server/)说明所有接口都没有认证。默认监听127.0.0.1,请保持不变。"
        ],
        "note": "查阅日期:2026年12月25日。"
      },
      "overview": {
        "id": "what-is-fastflowlm",
        "title": "什么是FastFlowLM?",
        "content": [
          "**FastFlowLM是面向AMD Ryzen AI硬件的本地模型运行时。** 该项目于2026年并入AMD,代码仓库位于ROCm组织。",
          "可在终端中以聊天模式运行,或作为服务器运行。NPU模型属于`flm`系列;另有使用集成显卡的GPU模型,Linux安装包中的该功能标为预览。[Lemonade](/zh/power-local-llm/lemonade-review)可调用FastFlowLM处理NPU任务。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Windows提供MSI安装程序;Linux提供.deb包,也可从源码编译。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "[flm-setup.msi](https://github.com/ROCm/FastFlowLM/releases/latest/download/flm-setup.msi)"
          },
          {
            "项目": "Linux",
            "获取方式": "[发布页上的.deb包](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)"
          },
          {
            "项目": "官网",
            "获取方式": "[fastflowlm.com](https://fastflowlm.com)"
          },
          {
            "项目": "源代码",
            "获取方式": "[ROCm/FastFlowLM](https://github.com/ROCm/FastFlowLM)"
          },
          {
            "项目": "许可",
            "获取方式": "[MIT,附第三方声明](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)"
          },
          {
            "项目": "隐私",
            "获取方式": "官网链接到[AMD隐私政策](https://www.amd.com/en/legal/privacy.html)"
          },
          {
            "项目": "价格",
            "获取方式": "免费"
          }
        ],
        "note": "Linux上使用NPU还需要内核驱动和XRT组件。"
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "itemHeadings": true,
        "content": [
          "**要求因操作系统而异。**"
        ],
        "columns": [
          "条件",
          "来源说明"
        ],
        "rows": [
          {
            "条件": "NPU",
            "来源说明": "XDNA2:Ryzen AI 300、Max 300、400、Z2 Extreme"
          },
          {
            "条件": "Windows",
            "来源说明": "Windows 11,NPU驱动32.0.203.311以上"
          },
          {
            "条件": "Linux",
            "来源说明": "内核7.0以上含amdxdna,或DKMS驱动"
          },
          {
            "条件": "Linux固件",
            "来源说明": "NPU固件1.1.0.0或更高"
          },
          {
            "条件": "内存",
            "来源说明": "建议32GB"
          }
        ],
        "note": "各发行版步骤见[Linux指南](https://fastflowlm.com/docs/install_lin/)。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**项目文档列出的功能。**"
        ],
        "items": [
          "下载、运行和提供模型服务的命令,风格类似其他本地运行时。",
          "用`flm validate`检查兼容性。",
          "兼容OpenAI的接口,包括聊天和嵌入。",
          "近期版本中的语音转文字、文字转语音和重排序模型。",
          "从Hugging Face或ModelScope下载模型。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "项目称模型下载到磁盘后,FastFlowLM可私密、离线运行。下载需要联网,程序启动时会检查新版本;设置`FLM_DISABLE_UPDATE_CHECK=1`可关闭。",
          "默认拒绝来自其他来源的网页请求。可用`--cors-origins`放宽;允许所有来源意味着任何网站都能调用您的服务器。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "我们没有检查网络流量。离线运行是厂商的说法。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "拥有XDNA2 Ryzen AI电脑、想用NPU而非显卡的用户。",
          "需要在这类机器上提供本地OpenAI兼容接口的开发者。",
          "熟悉终端操作的用户。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "局限与未确认事项",
        "items": [
          "电脑是XDNA1 NPU、Intel芯片或没有Ryzen AI处理器,却想用NPU模型。",
          "想要图形界面应用:FastFlowLM是命令行和服务器软件。",
          "打算把服务器开放到网络:它没有登录功能。",
          "需要Linux上的GPU模型作为成熟功能:发布说明称其为预览。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "替代工具",
        "itemHeadings": true,
        "columns": [
          "工具",
          "侧重点",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[Lemonade](/zh/power-local-llm/lemonade-review)",
            "侧重点": "面向AMD GPU、NPU和CPU的服务器",
            "许可证": "Apache-2.0",
            "主要区别": "整合多个引擎,包括FastFlowLM"
          },
          {
            "工具": "[OpenVINO](/zh/power-local-llm/openvino-review)",
            "侧重点": "Intel CPU、GPU和NPU",
            "许可证": "Apache-2.0",
            "主要区别": "开发者工具包"
          },
          {
            "工具": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "侧重点": "CPU、Apple Silicon和多种GPU",
            "许可证": "MIT",
            "主要区别": "在多种硬件上运行GGUF文件"
          }
        ],
        "note": "没有XDNA2 NPU时,请从llama.cpp或Lemonade开始。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要独立显卡吗?",
            "a": "不需要。项目称使用NPU和集成显卡。"
          },
          {
            "q": "服务器用哪个端口?",
            "a": "默认52625,可以修改。"
          },
          {
            "q": "NPU部分开源吗?",
            "a": "项目称NPU内核、引擎和转换工具现已按MIT许可发布。"
          },
          {
            "q": "模型存放在哪里?",
            "a": "Windows在用户目录的.flm,Linux在~/.config/flm。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果您有XDNA2 Ryzen AI电脑,想要一个使用NPU的小型命令行运行时,可以考虑FastFlowLM。先核对芯片和驱动,并让服务器保持本地地址。其他硬件请选择别的运行时。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[FastFlowLM官网](https://fastflowlm.com)",
          "[Windows安装指南](https://fastflowlm.com/docs/install_win/)",
          "[Linux安装指南](https://fastflowlm.com/docs/install_lin/)",
          "[命令行说明](https://fastflowlm.com/docs/instructions/cli/)",
          "[服务器文档](https://fastflowlm.com/docs/instructions/server/)",
          "[GitHub上的README](https://github.com/ROCm/FastFlowLM#readme)",
          "[1.0.17版本发布页](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)",
          "[第三方声明与许可](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)",
          "[XDNA1支持请求](https://github.com/ROCm/FastFlowLM/issues/567)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Lemonade评测](/zh/power-local-llm/lemonade-review):AMD赞助的本地服务器。",
          "[OpenVINO评测](/zh/power-local-llm/openvino-review):面向Intel NPU和GPU的工具包。",
          "[llama.cpp详解](/zh/power-local-llm/llama-cpp-explained):广泛使用的引擎。",
          "[本地AI应用目录](/zh/directory):集中查看所有工具。"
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
    "title": "مراجعة FastFlowLM: نماذج NPU تتطلب رقاقة من XDNA2",
    "seoTitle": "مراجعة FastFlowLM: نماذج NPU تتطلب رقاقة من XDNA2",
    "intro": "FastFlowLM (FLM) بيئة تشغيل مجانية تشغّل نماذج اللغة والرؤية والتعرف على الكلام والتضمين على وحدة NPU ومعالج الرسوميات المدمج في حواسيب AMD Ryzen AI. تُستخدم من سطر الأوامر وتوفّر خادماً محلياً. تستند هذه المراجعة إلى الموقع الرسمي والتوثيق والمستودع كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum برنامج FastFlowLM ولم يختبره.",
    "metaDescription": "مراجعة FastFlowLM: ذكاء اصطناعي محلي على وحدات NPU في AMD Ryzen AI. رقاقات XDNA1 غير مدعومة لنماذج NPU. المتطلبات وأمان الخادم والبدائل.",
    "twitterDescription": "يشغّل FastFlowLM النماذج محلياً على NPU في AMD Ryzen AI، لكن ليس على كل رقاقة Ryzen AI. تحقّق من وحدتك أولاً.",
    "audience": "مالكو الحواسيب المحمولة والمصغرة بمعالجات AMD Ryzen AI الراغبون في استخدام NPU للذكاء الاصطناعي المحلي ومعرفة ما إذا كانت رقاقتهم مدعومة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FastFlowLM review",
    "targetKeywords": [
      "مراجعة fastflowlm",
      "fastflowlm",
      "flm ryzen ai",
      "fastflowlm xdna2",
      "amd npu llm",
      "fastflowlm linux",
      "خادم fastflowlm"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "Gemma",
      "gpt-oss",
      "Phi",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "AMD Ryzen AI",
      "XDNA2 NPU",
      "AMD iGPU"
    ],
    "leadAnswerBlock": "**يشغّل FastFlowLM النماذج محلياً على وحدة NPU في حواسيب AMD Ryzen AI.** **تتطلب نماذج NPU رقاقة XDNA2؛ أما سلاسل Ryzen AI 7000 و8000 و200 فتستخدم XDNA1 وهي غير مدعومة لتلك النماذج.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل سيعمل FastFlowLM على حاسوبك من AMD؟",
        "answer": "تحقّق أولاً من جيل وحدة NPU. يذكر المشروع Strix وStrix Halo وKraken وGorgon Point ضمن رقاقات XDNA2 المدعومة.",
        "bullets": [
          "Windows 11 أو توزيعة Linux مدعومة.",
          "يلزم على Windows تعريف NPU حديث من AMD.",
          "تُنزَّل النماذج عند أول استخدام."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو FastFlowLM؟",
        "anchor": "what-is-fastflowlm"
      },
      {
        "label": "طريقة الحصول عليه",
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
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود والنقاط المفتوحة",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "FastFlowLM برنامج يعمل من سطر الأوامر ينزّل نموذجاً ويشغّله على معالج الذكاء الاصطناعي المدمج في رقاقات AMD الحديثة."
          },
          {
            "type": "plain-terms",
            "text": "تحادث بأمر قصير في الطرفية، أو تشغّل خادماً محلياً تتصل به تطبيقات أخرى."
          }
        ],
        "items": [
          "الإصدار: [1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17) بتاريخ 21 ديسمبر 2026 وشهد المستودع تغييرات في 25 ديسمبر 2026؛ لا ينطبق تحذير المشروع المتوقف.",
          "النماذج: المحادثة والرؤية وتحويل الكلام إلى نص والتضمين.",
          "الخادم: واجهة متوافقة مع OpenAI على المنفذ 52625.",
          "السعر: مجاني؛ ويعلن المشروع رخصة MIT."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يشغّل PromptQuorum برنامج FastFlowLM. ولا نقدّم أرقام السرعة والاستهلاك المنشورة من المشروع على أنها نتائجنا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت FastFlowLM",
        "content": "**ثلاثة أمور تحسم الأمر: جيل NPU والتعريف وطريقة إتاحة الخادم.**",
        "items": [
          "الرقاقة: يقول [دليل Linux](https://fastflowlm.com/docs/install_lin/) إن XDNA1 (‏Ryzen AI 7000 و8000 و200) غير مدعوم لنماذج NPU؛ وهناك [طلب دعم مفتوح](https://github.com/ROCm/FastFlowLM/issues/567).",
          "التعريف: يشترط [دليل Windows](https://fastflowlm.com/docs/install_win/) تعريف NPU بالإصدار 32.0.203.311 أو أحدث ويذكر Windows 11.",
          "نافذة تحذير: وفق الدليل نفسه قد يعرض Windows رسالة \"Windows protected your PC\" أثناء التثبيت.",
          "الذاكرة: يُنصح بذاكرة 32 غيغابايت أو أكثر؛ وتعمل بعض النماذج مع 16 غيغابايت.",
          "الخادم: تنص [وثائق الخادم](https://fastflowlm.com/docs/instructions/server/) على أنه لا مصادقة على أي مسار. يستمع افتراضياً على 127.0.0.1؛ فأبقِه كذلك."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-fastflowlm",
        "title": "ما هو FastFlowLM؟",
        "content": [
          "**FastFlowLM بيئة تشغيل محلية للنماذج مصممة لعتاد AMD Ryzen AI.** انضم المشروع إلى AMD في 2026 ومستودعه ضمن منظمة ROCm.",
          "تعمل النماذج في وضع المحادثة بالطرفية أو كخادم. ونماذج NPU تشكّل عائلة `flm`؛ وهناك نماذج GPU منفصلة تستخدم الرسوميات المدمجة، ويوصف دعمها في حزم Linux بأنه معاينة. ويمكن لبرنامج [Lemonade](/ar/power-local-llm/lemonade-review) استخدام FastFlowLM لمعالجة NPU."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يتوفر على Windows مثبّت MSI، وعلى Linux حزم .deb أو البناء من المصدر.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[flm-setup.msi](https://github.com/ROCm/FastFlowLM/releases/latest/download/flm-setup.msi)"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[حزم .deb في صفحة الإصدار](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[fastflowlm.com](https://fastflowlm.com)"
          },
          {
            "الخيار": "الكود المصدري",
            "طريقة الحصول": "[ROCm/FastFlowLM](https://github.com/ROCm/FastFlowLM)"
          },
          {
            "الخيار": "الترخيص",
            "طريقة الحصول": "[MIT مع إشعارات الأطراف الأخرى](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "يربط الموقع بـ[سياسة خصوصية AMD](https://www.amd.com/en/legal/privacy.html)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني"
          }
        ],
        "note": "يحتاج NPU على Linux أيضاً إلى تعريف في النواة وحزمة XRT."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "itemHeadings": true,
        "content": [
          "**تختلف المتطلبات بحسب نظام التشغيل.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "NPU",
            "ما تقوله المصادر": "XDNA2: ‏Ryzen AI 300 وMax 300 و400 وZ2 Extreme"
          },
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 11 وتعريف NPU 32.0.203.311+"
          },
          {
            "البند": "Linux",
            "ما تقوله المصادر": "نواة 7.0+ مع amdxdna أو تعريف DKMS"
          },
          {
            "البند": "برنامج ثابت في Linux",
            "ما تقوله المصادر": "إصدار NPU ‏1.1.0.0 أو أحدث"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "32 غيغابايت موصى بها"
          }
        ],
        "note": "خطوات كل توزيعة في [دليل Linux](https://fastflowlm.com/docs/install_lin/)."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**يوثّق المشروع هذه الوظائف.**"
        ],
        "items": [
          "أوامر لتنزيل النماذج وتشغيلها وتقديمها، بأسلوب مشابه لبيئات محلية أخرى.",
          "فحص التوافق بالأمر `flm validate`.",
          "نقاط وصول متوافقة مع OpenAI، منها المحادثة والتضمين.",
          "نماذج تحويل الكلام إلى نص والنص إلى كلام وإعادة الترتيب في الإصدارات الأخيرة.",
          "تنزيل النماذج من Hugging Face أو ModelScope."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "يقول المشروع إن FastFlowLM يعمل بخصوصية ودون اتصال بعد حفظ النماذج على القرص. يحتاج التنزيل إلى الإنترنت، ويتحقق البرنامج عند التشغيل من وجود إصدار أحدث؛ ويمكن تعطيل ذلك بـ`FLM_DISABLE_UPDATE_CHECK=1`.",
          "تُرفض افتراضياً صفحات الأصول الأخرى. ويمكن توسيع ذلك بالخيار `--cors-origins`؛ والسماح لكل الأصول يتيح لأي موقع استدعاء خادمك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نفحص حركة الشبكة. وادعاء العمل دون اتصال صادر عن الشركة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "مالكو حاسوب Ryzen AI بوحدة XDNA2 الراغبون في استخدام NPU بدلاً من بطاقة رسوميات.",
          "المطورون الذين يريدون نقطة وصول محلية متوافقة مع OpenAI على جهاز كهذا.",
          "المستخدمون المعتادون على الطرفية."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "الحدود والنقاط المفتوحة",
        "items": [
          "إذا كان حاسوبك بوحدة XDNA1 أو برقاقة Intel أو دون معالج Ryzen AI وتريد نماذج NPU.",
          "إذا أردت تطبيقاً رسومياً: FastFlowLM برنامج لسطر الأوامر والخادم.",
          "إذا أردت فتح الخادم للشبكة: لا يوجد تسجيل دخول.",
          "إذا أردت نماذج GPU على Linux كميزة مكتملة: ملاحظات الإصدار تصفها بأنها معاينة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "itemHeadings": true,
        "columns": [
          "الأداة",
          "التركيز",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "الأداة": "[Lemonade](/ar/power-local-llm/lemonade-review)",
            "التركيز": "خادم لمعالجات AMD: ‏GPU وNPU وCPU",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "يجمع عدة محركات منها FastFlowLM"
          },
          {
            "الأداة": "[OpenVINO](/ar/power-local-llm/openvino-review)",
            "التركيز": "معالجات وNPU من Intel",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "حزمة أدوات للمطورين"
          },
          {
            "الأداة": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "التركيز": "CPU وApple Silicon وبطاقات عديدة",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "يشغّل ملفات GGUF على عتاد متنوع"
          }
        ],
        "note": "دون وحدة XDNA2 ابدأ بـ llama.cpp أو Lemonade."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى بطاقة رسوميات منفصلة؟",
            "a": "لا. يذكر المشروع أنه يستخدم NPU والرسوميات المدمجة."
          },
          {
            "q": "ما منفذ الخادم؟",
            "a": "52625 افتراضياً ويمكن تغييره."
          },
          {
            "q": "هل جزء NPU مفتوح المصدر؟",
            "a": "يقول المشروع إن أنوية NPU والمحركات وأداة التحويل منشورة الآن برخصة MIT."
          },
          {
            "q": "أين تُحفظ النماذج؟",
            "a": "على Windows في مجلد .flm ضمن مجلد المستخدم، وعلى Linux في ~/.config/flm."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق FastFlowLM التجربة إذا كان لديك حاسوب Ryzen AI بوحدة XDNA2 وتريد بيئة صغيرة من سطر الأوامر تستخدم NPU. تحقّق أولاً من الرقاقة والتعريف وأبقِ الخادم على العنوان المحلي. ولعتاد آخر اختر بيئة مختلفة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع FastFlowLM](https://fastflowlm.com)",
          "[دليل التثبيت على Windows](https://fastflowlm.com/docs/install_win/)",
          "[دليل التثبيت على Linux](https://fastflowlm.com/docs/install_lin/)",
          "[تعليمات سطر الأوامر](https://fastflowlm.com/docs/instructions/cli/)",
          "[وثائق الخادم](https://fastflowlm.com/docs/instructions/server/)",
          "[ملف README على GitHub](https://github.com/ROCm/FastFlowLM#readme)",
          "[الإصدار 1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)",
          "[إشعارات الأطراف الأخرى والترخيص](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)",
          "[طلب دعم XDNA1](https://github.com/ROCm/FastFlowLM/issues/567)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Lemonade](/ar/power-local-llm/lemonade-review) — خادم محلي ترعاه AMD.",
          "[مراجعة OpenVINO](/ar/power-local-llm/openvino-review) — حزمة أدوات لوحدات Intel.",
          "[شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained) — المحرك واسع الانتشار.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — كل الأدوات في مكان واحد."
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
    "title": "FastFlowLM 리뷰: NPU 모델은 XDNA2가 필수",
    "seoTitle": "FastFlowLM 리뷰: NPU 모델은 XDNA2가 필수",
    "intro": "FastFlowLM(FLM)은 AMD Ryzen AI 컴퓨터의 NPU와 내장 GPU에서 언어, 비전, 음성 인식, 임베딩 모델을 실행하는 무료 런타임입니다. 명령줄에서 사용하며 로컬 서버를 제공합니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 웹사이트, 문서, 저장소를 바탕으로 합니다. PromptQuorum은 FastFlowLM을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "FastFlowLM은 AMD Ryzen AI NPU에서 로컬 AI를 실행하는 런타임입니다. XDNA1 칩은 NPU 모델을 지원하지 않습니다. 필요 사양, 서버 보안, 대안을 정리했습니다.",
    "twitterDescription": "FastFlowLM은 AMD Ryzen AI NPU에서 모델을 로컬로 실행하지만 모든 Ryzen AI 칩을 지원하지는 않습니다. NPU부터 확인하십시오.",
    "audience": "NPU를 로컬 AI에 쓰려는 AMD Ryzen AI 노트북과 미니 PC 사용자 가운데 자신의 칩이 지원되는지 알아야 하는 분을 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FastFlowLM review",
    "targetKeywords": [
      "fastflowlm 리뷰",
      "fastflowlm",
      "flm ryzen ai",
      "fastflowlm xdna2",
      "amd npu llm",
      "fastflowlm linux",
      "fastflowlm 서버"
    ],
    "current_models_mentioned": [
      "Llama",
      "Qwen",
      "Gemma",
      "gpt-oss",
      "Phi",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "AMD Ryzen AI",
      "XDNA2 NPU",
      "AMD iGPU"
    ],
    "leadAnswerBlock": "**FastFlowLM은 AMD Ryzen AI 컴퓨터의 NPU에서 모델을 로컬로 실행합니다.** **NPU 모델에는 XDNA2 칩이 필요하며, Ryzen AI 7000, 8000, 200 시리즈는 XDNA1이라 NPU 모델이 지원되지 않습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "내 AMD PC에서 FastFlowLM이 실행됩니까?",
        "answer": "먼저 NPU 세대를 확인하십시오. 프로젝트는 Strix, Strix Halo, Kraken, Gorgon Point를 지원 XDNA2 칩으로 안내합니다.",
        "bullets": [
          "Windows 11 또는 지원되는 Linux 배포판.",
          "Windows에서는 최신 AMD NPU 드라이버가 필요합니다.",
          "모델은 처음 사용할 때 내려받습니다."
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
        "label": "설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "FastFlowLM란?",
        "anchor": "what-is-fastflowlm"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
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
        "label": "누구에게 맞나",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 미확인 사항",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "FastFlowLM은 모델을 내려받아 최신 AMD 칩의 AI 프로세서에서 실행하는 명령줄 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "터미널에 짧은 명령을 입력해 대화하거나, 다른 앱이 접속하는 로컬 서버를 켭니다."
          }
        ],
        "items": [
          "버전: [1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)은 2026년 12월 21일에 나왔고 12월 25일에도 코드가 바뀌었으므로 프로젝트 중단 경고는 해당하지 않습니다.",
          "모델: 채팅, 비전, 음성 인식, 임베딩.",
          "서버: 52625 포트의 OpenAI 호환 API.",
          "가격: 무료이며 프로젝트는 MIT 라이선스라고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 FastFlowLM을 실행하지 않았습니다. 프로젝트가 공개한 속도와 전력 수치는 저희 결과로 제시하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "FastFlowLM 설치 전에",
        "content": "**NPU 세대, 드라이버, 서버 공개 방식 세 가지가 관건입니다.**",
        "items": [
          "칩: [Linux 안내서](https://fastflowlm.com/docs/install_lin/)는 XDNA1(Ryzen AI 7000, 8000, 200)이 NPU 모델에서 지원되지 않는다고 합니다. [지원 요청](https://github.com/ROCm/FastFlowLM/issues/567)이 열려 있습니다.",
          "드라이버: [Windows 안내서](https://fastflowlm.com/docs/install_win/)는 NPU 드라이버 32.0.203.311 이상과 Windows 11을 요구합니다.",
          "경고 창: 같은 안내서에 따르면 설치 중 Windows가 \"Windows protected your PC\"를 표시할 수 있습니다.",
          "메모리: 32GB 이상의 RAM을 권장하며 16GB에서도 일부 모델은 실행됩니다.",
          "서버: [서버 문서](https://fastflowlm.com/docs/instructions/server/)는 어떤 경로에도 인증이 없다고 밝힙니다. 기본값은 127.0.0.1이므로 그대로 두십시오."
        ],
        "note": "2026년 12월 25일에 확인했습니다."
      },
      "overview": {
        "id": "what-is-fastflowlm",
        "title": "FastFlowLM란?",
        "content": [
          "**FastFlowLM은 AMD Ryzen AI 하드웨어용 로컬 모델 런타임입니다.** 프로젝트는 2026년 AMD에 합류했고 저장소는 ROCm 조직에 있습니다.",
          "터미널의 채팅 모드나 서버로 실행합니다. NPU 모델은 `flm` 계열이며 내장 그래픽을 쓰는 GPU 모델이 따로 있는데, Linux 패키지에서의 지원은 프리뷰로 표시됩니다. [Lemonade](/ko/power-local-llm/lemonade-review)는 NPU 작업에 FastFlowLM을 사용할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Windows는 MSI 설치 파일, Linux는 .deb 패키지나 소스 빌드를 제공합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "[flm-setup.msi](https://github.com/ROCm/FastFlowLM/releases/latest/download/flm-setup.msi)"
          },
          {
            "항목": "Linux",
            "받는 방법": "[릴리스 페이지의 .deb 패키지](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[fastflowlm.com](https://fastflowlm.com)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[ROCm/FastFlowLM](https://github.com/ROCm/FastFlowLM)"
          },
          {
            "항목": "라이선스",
            "받는 방법": "[MIT, 서드파티 고지 포함](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)"
          },
          {
            "항목": "개인정보",
            "받는 방법": "웹사이트는 [AMD 개인정보처리방침](https://www.amd.com/en/legal/privacy.html)으로 연결됩니다"
          },
          {
            "항목": "가격",
            "받는 방법": "무료"
          }
        ],
        "note": "Linux에서 NPU를 쓰려면 커널 드라이버와 XRT도 필요합니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "itemHeadings": true,
        "content": [
          "**요구 사항은 운영체제에 따라 다릅니다.**"
        ],
        "columns": [
          "구분",
          "출처 내용"
        ],
        "rows": [
          {
            "구분": "NPU",
            "출처 내용": "XDNA2: Ryzen AI 300, Max 300, 400, Z2 Extreme"
          },
          {
            "구분": "Windows",
            "출처 내용": "Windows 11, NPU 드라이버 32.0.203.311 이상"
          },
          {
            "구분": "Linux",
            "출처 내용": "amdxdna가 있는 커널 7.0 이상 또는 DKMS"
          },
          {
            "구분": "Linux 펌웨어",
            "출처 내용": "NPU 펌웨어 1.1.0.0 이상"
          },
          {
            "구분": "메모리",
            "출처 내용": "32GB 권장"
          }
        ],
        "note": "배포판별 절차는 [Linux 안내서](https://fastflowlm.com/docs/install_lin/)를 참고하십시오."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**프로젝트가 문서화한 기능입니다.**"
        ],
        "items": [
          "다른 로컬 런타임과 비슷한 모델 내려받기, 실행, 서비스 명령.",
          "`flm validate`를 통한 호환성 점검.",
          "채팅과 임베딩을 포함한 OpenAI 호환 엔드포인트.",
          "최신 버전의 음성 인식, 음성 합성, 재순위화 모델.",
          "Hugging Face 또는 ModelScope에서 모델 내려받기."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "프로젝트는 모델이 디스크에 저장된 뒤에는 비공개 오프라인으로 동작한다고 설명합니다. 내려받기에는 인터넷이 필요하며 시작할 때 새 버전을 확인합니다. `FLM_DISABLE_UPDATE_CHECK=1`로 끌 수 있습니다.",
          "기본적으로 다른 출처의 웹 페이지는 거부됩니다. `--cors-origins`로 넓힐 수 있지만 모든 출처를 허용하면 어떤 웹사이트든 서버를 호출할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "네트워크 트래픽은 조사하지 않았습니다. 오프라인 동작은 제작사의 설명입니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 맞나",
        "items": [
          "XDNA2 Ryzen AI PC를 갖고 그래픽 카드 대신 NPU를 쓰려는 사용자.",
          "그런 기기에서 로컬 OpenAI 호환 엔드포인트가 필요한 개발자.",
          "터미널에 익숙한 사용자."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 미확인 사항",
        "items": [
          "XDNA1 NPU, Intel 칩, 또는 Ryzen AI가 없는 PC에서 NPU 모델을 쓰려는 경우.",
          "그래픽 앱을 찾는 경우: FastFlowLM은 명령줄 및 서버 소프트웨어입니다.",
          "서버를 네트워크에 공개하려는 경우: 로그인이 없습니다.",
          "Linux의 GPU 모델을 완성된 기능으로 원하는 경우: 릴리스 노트는 프리뷰라고 합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "대안",
        "itemHeadings": true,
        "columns": [
          "도구",
          "중점",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[Lemonade](/ko/power-local-llm/lemonade-review)",
            "중점": "AMD GPU·NPU·CPU용 서버",
            "라이선스": "Apache-2.0",
            "주요 차이": "FastFlowLM을 포함한 여러 엔진 묶음"
          },
          {
            "도구": "[OpenVINO](/ko/power-local-llm/openvino-review)",
            "중점": "Intel CPU·GPU·NPU",
            "라이선스": "Apache-2.0",
            "주요 차이": "개발자 툴킷"
          },
          {
            "도구": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "중점": "CPU, Apple Silicon, 다양한 GPU",
            "라이선스": "MIT",
            "주요 차이": "폭넓은 하드웨어에서 GGUF 실행"
          }
        ],
        "note": "XDNA2 NPU가 없다면 llama.cpp나 Lemonade로 시작하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "별도 그래픽 카드가 필요합니까?",
            "a": "아닙니다. 프로젝트는 NPU와 내장 그래픽을 사용한다고 밝힙니다."
          },
          {
            "q": "서버는 어떤 포트를 씁니까?",
            "a": "기본값은 52625이며 바꿀 수 있습니다."
          },
          {
            "q": "NPU 부분도 오픈소스입니까?",
            "a": "프로젝트는 NPU 커널, 엔진, 변환 도구가 이제 MIT로 공개되었다고 말합니다."
          },
          {
            "q": "모델은 어디에 저장됩니까?",
            "a": "Windows는 사용자 폴더의 .flm, Linux는 ~/.config/flm입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "XDNA2 Ryzen AI 컴퓨터가 있고 NPU를 쓰는 작은 명령줄 런타임을 원한다면 FastFlowLM을 살펴볼 만합니다. 칩과 드라이버를 먼저 확인하고 서버는 로컬 주소에 두십시오. 다른 하드웨어라면 다른 런타임을 고르십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[FastFlowLM 웹사이트](https://fastflowlm.com)",
          "[Windows 설치 안내서](https://fastflowlm.com/docs/install_win/)",
          "[Linux 설치 안내서](https://fastflowlm.com/docs/install_lin/)",
          "[명령줄 설명](https://fastflowlm.com/docs/instructions/cli/)",
          "[서버 문서](https://fastflowlm.com/docs/instructions/server/)",
          "[GitHub README](https://github.com/ROCm/FastFlowLM#readme)",
          "[릴리스 1.0.17](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.17)",
          "[서드파티 고지와 라이선스](https://github.com/ROCm/FastFlowLM/blob/main/THIRD_PARTY_NOTICES.txt)",
          "[XDNA1 지원 요청](https://github.com/ROCm/FastFlowLM/issues/567)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Lemonade 리뷰](/ko/power-local-llm/lemonade-review) — AMD가 후원하는 로컬 서버.",
          "[OpenVINO 리뷰](/ko/power-local-llm/openvino-review) — Intel NPU·GPU 툴킷.",
          "[llama.cpp 해설](/ko/power-local-llm/llama-cpp-explained) — 널리 쓰이는 엔진.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 모든 도구를 한곳에서."
        ]
      }
    }
  },
}
