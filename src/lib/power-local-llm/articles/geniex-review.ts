// GenieX Review: Snapdragon Only, Unsigned Windows Setup
// Slug: geniex-review
// Sources (read 2026-12-25, no hands-on testing): geniex.aihub.qualcomm.com docs, github.com/qualcomm/GenieX (README, LICENSE, releases, issues), geniex-qairt-plugin notices. No prices.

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
    "theme": "Overview & Reference",
    "originalSource": "https://geniex.aihub.qualcomm.com",
    "nugget": {
      "angle": "GGUF models on the Snapdragon NPU",
      "fact": "GenieX runs GGUF models from Hugging Face, ModelScope or Docker Hub on the Hexagon NPU, Adreno GPU or CPU, per the README.",
      "sourceUrl": "https://github.com/qualcomm/GenieX",
      "readDate": "2027-01-01"
    },
    "title": "GenieX Review: Run GGUF Models on the Snapdragon NPU",
    "seoTitle": "GenieX Review: Run GGUF Models on the Snapdragon NPU",
    "intro": "[GenieX](https://geniex.aihub.qualcomm.com) is Qualcomm’s runtime for running language and vision-language models on Snapdragon devices, using the Hexagon NPU, Adreno GPU or CPU. This review rests on the official docs, the GitHub repository and its release list, read on 25 December 2026.",
    "metaDescription": "GenieX review: Qualcomm’s free runtime runs GGUF models on the Snapdragon NPU, GPU or CPU with an OpenAI-style server. Setup and licences.",
    "twitterDescription": "GenieX review: local GGUF models on the Snapdragon NPU, a command line, SDKs and an OpenAI-compatible server. Chips, setup and licences.",
    "audience": "Owners of Snapdragon PCs, phones or Dragonwing boards, and developers choosing a local inference runtime for them.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GenieX Review",
    "targetKeywords": [
      "geniex review",
      "qualcomm geniex",
      "geniex snapdragon npu",
      "run llm on snapdragon x elite"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Snapdragon X Elite",
      "Snapdragon 8 Elite",
      "Dragonwing IQ-9075"
    ],
    "leadAnswerBlock": "**GenieX is Qualcomm’s free runtime that runs GGUF models from Hugging Face on a Snapdragon’s Hexagon NPU, Adreno GPU or CPU, according to its README.** It runs on Snapdragon hardware only, and Qualcomm calls it a developer preview.",
    "quickAnswerTop": {
      "en": {
        "question": "Can I run GenieX on a normal Intel or AMD PC?",
        "answer": "No. The docs say GenieX runs exclusively on Qualcomm Snapdragon, with no x86 or non-Snapdragon ARM build.",
        "bullets": [
          "Windows ARM64 on Snapdragon X Elite and X2 Elite.",
          "Android on Snapdragon 8 Elite and 8 Elite Gen 5.",
          "Linux ARM64 on Dragonwing IQ-9075 and IQ-8275."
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
        "label": "What Is GenieX?",
        "anchor": "what-is-geniex"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "How to Set Up GenieX on Windows",
        "anchor": "setup"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "What the Sources Confirm",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Care Points",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "GenieX is Qualcomm’s open-source-licensed runtime for running GGUF and pre-compiled models on Snapdragon NPU, GPU or CPU."
          },
          {
            "type": "plain-terms",
            "text": "It lets a Snapdragon laptop, phone or board run a model itself and offer it to other programs, without sending prompts to a cloud model."
          }
        ],
        "items": [
          "Maintenance: version v0.14.0 was released on 21 December 2026 and the repository had commits on 25 December 2026.",
          "Interfaces: command line, Python, Android SDK, Docker and an OpenAI-compatible server.",
          "Models: GGUF files from Hugging Face, ModelScope or Docker Hub, or bundles from Qualcomm AI Hub.",
          "Licence: the repository is BSD-3-Clause, but the bundled Qualcomm AI Runtime parts are not."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on Qualcomm’s docs, repository and issue tracker; not hands-on tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Check the chip first.** The validated list is Snapdragon X Elite and X2 Elite (the docs map X Plus parts to the same assets), 8 Elite, 8 Elite Gen 5 and Dragonwing IQ-9075 and IQ-8275.",
          "**Expect a warning on Windows.** The installer is unsigned for now; the docs say to choose More info, then Run anyway. Download it only from the project’s release page.",
          "**Update the drivers.** The install page asks for current Adreno GPU and Hexagon NPU drivers, and blames many backend failures on old ones.",
          "**Read the licence split before shipping an app.** The plugin notices say the QAIRT files are proprietary and covered by Qualcomm’s SDK licence agreement."
        ]
      },
      "overview": {
        "id": "what-is-geniex",
        "title": "What Is GenieX?",
        "content": [
          "**GenieX is an on-device inference runtime: one C SDK with a command line, Python and Android bindings, a container image and a local server on top.** Qualcomm describes it as the community version of its GENIE software and as a developer preview.",
          "It has two back ends. The llama.cpp one runs GGUF models on NPU, GPU or CPU. The Qualcomm AI Engine Direct one runs pre-compiled Qualcomm AI Hub bundles on the NPU only. For the NPU path with llama.cpp, the FAQ recommends Q4_0 quantisation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows ARM64",
            "How to get it": "[Installer (.exe)](https://github.com/qualcomm/GenieX/releases)"
          },
          {
            "Option": "Linux ARM64",
            "How to get it": "Install script or `docker pull qualcomm/geniex`"
          },
          {
            "Option": "Android",
            "How to get it": "Maven package `com.qualcomm.qti:geniex-android`"
          },
          {
            "Option": "Python",
            "How to get it": "`pip install geniex`"
          },
          {
            "Option": "Documentation",
            "How to get it": "[geniex.aihub.qualcomm.com](https://geniex.aihub.qualcomm.com/en)"
          },
          {
            "Option": "Source code",
            "How to get it": "[qualcomm/GenieX](https://github.com/qualcomm/GenieX), BSD-3-Clause"
          }
        ],
        "note": "GenieX is free to download. The repository says use of the project is also subject to Qualcomm’s Terms of Use."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**GenieX needs a Qualcomm Snapdragon or Dragonwing chip; there is no x86 build.**"
        ],
        "items": [
          "**Windows ARM64:** Snapdragon X Elite and X2 Elite; the docs map X Plus and X2 Plus parts to the same assets.",
          "**Android:** Snapdragon 8 Elite and 8 Elite Gen 5.",
          "**Linux ARM64:** Dragonwing IQ-9075 and IQ-8275.",
          "**Drivers:** current Adreno GPU and Hexagon NPU drivers."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up GenieX on Windows",
        "content": [
          "**These are the command line steps from the README and troubleshooting page.**"
        ],
        "numberedItems": [
          "Update the Hexagon NPU and Adreno GPU drivers and reboot.",
          "Download the ARM64 installer from the project’s release page and run it; SmartScreen asks for More info, then Run anyway.",
          "Open a new terminal; if `geniex` is not found, run `Set-Alias geniex (where.exe geniex)`.",
          "Run `geniex infer google/gemma-4-E4B-it-qat-q4_0-gguf` to download a model and chat.",
          "For other programs, pull a model with `geniex pull` and start `geniex serve`."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Two back ends cover two kinds of model.**"
        ],
        "items": [
          "**llama.cpp:** GGUF files from Hugging Face, ModelScope or Docker Hub, on NPU, GPU or CPU.",
          "**Qualcomm AI Engine Direct:** pre-compiled Qualcomm AI Hub bundles, on the NPU only.",
          "**Quantisation:** the FAQ recommends Q4_0 for the llama.cpp NPU path."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What the Sources Confirm",
        "items": [
          "**Local server.** `geniex serve` answers OpenAI-style requests on `127.0.0.1:18181` and has a built-in Swagger page.",
          "**Vision and audio.** The docs cover image input and, for suitable models, audio input.",
          "**Manual model pull.** The server does not download models by itself; you run `geniex pull` first.",
          "**Context window.** The default is 4096 tokens; llama.cpp models can raise it, pre-compiled NPU bundles have a fixed window."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Chat in the terminal.** `geniex infer` with a GGUF repository; drag in an image for vision models.",
          "**Serve other apps.** `geniex serve` answers OpenAI-style requests on `127.0.0.1:18181`.",
          "**Boards and containers.** On Linux ARM64, `docker pull qualcomm/geniex` with `--privileged` for NPU access."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Serving a model that was not pulled.** The server does not download; run `geniex pull` first.",
          "**Asking for CPU or GPU with an AI Hub bundle.** Those run on the NPU only; use a GGUF model instead.",
          "**Long chats overflow.** The default context is 4096 tokens; raise it with `--nctx` for GGUF, or use `--sliding-window` on NPU bundles.",
          "**Old drivers.** The docs blame many backend failures on them."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Care Points",
        "content": [
          "**Inference runs on your own device, and the server listens on the local address by default.** Models and installers come from outside: Hugging Face, ModelScope, Docker Hub, Qualcomm AI Hub and the project’s download locations.",
          "We saw no statement about telemetry in the README or the documentation pages we read. That is not proof that nothing is sent."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "An open GitHub report (#1767) says the server accepts `response_format` but silently ignores it; test structured output before relying on it."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Snapdragon PC owners** who want to use the NPU for local models and are comfortable in a terminal.",
          "**Android developers** adding on-device chat or vision to an app for recent Snapdragon phones.",
          "**Teams with Dragonwing boards** that want a container-based inference service."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Lemonade](/power-local-llm/lemonade-review)",
            "Platforms": "Windows, Linux, Mac",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Local OpenAI-compatible server with a focus on AMD hardware"
          },
          {
            "App": "[Foundry Local](/power-local-llm/foundry-local-review)",
            "Platforms": "Windows, Mac, Android",
            "Price / license": "Free / MIT SDK",
            "Key difference": "Microsoft’s on-device runtime with SDKs in several languages"
          },
          {
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "General-purpose runtime with a large model library, not tied to one chip maker"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is GenieX open source?",
            "a": "The repository is under BSD-3-Clause. Qualcomm AI Runtime files used for the NPU bundles are proprietary; an open issue (#1735) asks for clarity on redistributing them in a commercial app."
          },
          {
            "q": "Is there a graphical chat app?",
            "a": "The sources list a command line, SDKs, a container and a server, not a desktop chat window. An Android sample app is built from source in Android Studio."
          },
          {
            "q": "Can I try it without Snapdragon hardware?",
            "a": "The docs point to Qualcomm Device Cloud for remote sessions on supported chips; that runs on Qualcomm’s machines, not yours."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "GenieX is the runtime to look at if you own Snapdragon hardware and want its NPU used for local models. It is actively developed, but it is a preview, the Windows installer is unsigned and the NPU libraries carry Qualcomm’s own licence. On any other hardware, use one of the alternatives above."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GenieX documentation: What is GenieX](https://geniex.aihub.qualcomm.com/en/get-started/what-is-geniex)",
          "[Platforms and runtimes](https://geniex.aihub.qualcomm.com/en/get-started/platforms)",
          "[Troubleshooting](https://geniex.aihub.qualcomm.com/en/resources/troubleshooting)",
          "[GenieX repository, README and releases](https://github.com/qualcomm/GenieX)",
          "[QAIRT plugin third-party notices](https://github.com/qualcomm/geniex-qairt-plugin/blob/main/THIRD_PARTY_NOTICES.md)",
          "[GitHub issue #1735](https://github.com/qualcomm/GenieX/issues/1735)",
          "[GitHub issue #1767](https://github.com/qualcomm/GenieX/issues/1767)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Lemonade Review](/power-local-llm/lemonade-review): Local OpenAI-compatible server with a focus on AMD hardware",
          "[Foundry Local Review](/power-local-llm/foundry-local-review): Microsoft’s on-device runtime with SDKs in several languages",
          "[Ollama Review](/power-local-llm/ollama-review): General-purpose runtime with a large model library, not tied to one chip maker",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "GenieX Review: Run GGUF Models on the Snapdragon NPU",
      "description": "GenieX review: Qualcomm’s free runtime runs GGUF models on the Snapdragon NPU, GPU or CPU with an OpenAI-style server. Setup and licences.",
      "url": "https://www.promptquorum.com/power-local-llm/geniex-review",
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
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "GenieX"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/geniex-review"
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
          "name": "GenieX Review",
          "item": "https://www.promptquorum.com/power-local-llm/geniex-review"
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
    "title": "GenieX Review: GGUF-Modelle auf der Snapdragon-NPU",
    "seoTitle": "GenieX Review: GGUF-Modelle auf der Snapdragon-NPU",
    "intro": "[GenieX](https://geniex.aihub.qualcomm.com) ist Qualcomms Laufzeitumgebung für Sprach- und Vision-Modelle auf Snapdragon-Geräten; sie nutzt Hexagon-NPU, Adreno-GPU oder CPU. Grundlage sind die offizielle Dokumentation, das GitHub-Repository und die Versionsliste, gelesen am 25. Dezember 2026.",
    "metaDescription": "GenieX Review: Qualcomms kostenlose Laufzeit führt GGUF-Modelle auf Snapdragon-NPU, GPU oder CPU aus, mit OpenAI-Server. Einrichtung und Lizenzen.",
    "twitterDescription": "GenieX Review: lokale GGUF-Modelle auf der Snapdragon-NPU, Kommandozeile, SDKs und OpenAI-kompatibler Server. Chips und Lizenzen.",
    "audience": "Besitzer von Snapdragon-PCs, -Smartphones oder Dragonwing-Boards und Entwickler, die dafür eine lokale Inferenz-Laufzeit suchen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GenieX-Rezension",
    "targetKeywords": [
      "geniex rezension",
      "qualcomm geniex",
      "geniex snapdragon npu",
      "llm auf snapdragon x elite"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Snapdragon X Elite",
      "Snapdragon 8 Elite",
      "Dragonwing IQ-9075"
    ],
    "leadAnswerBlock": "**GenieX ist Qualcomms kostenlose Laufzeit, die laut README GGUF-Modelle von Hugging Face auf Hexagon-NPU, Adreno-GPU oder CPU eines Snapdragon ausführt.** Sie läuft nur auf Snapdragon-Hardware und Qualcomm nennt sie eine Entwicklervorschau.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft GenieX auf einem normalen Intel- oder AMD-PC?",
        "answer": "Nein. Laut Dokumentation läuft GenieX ausschließlich auf Qualcomm Snapdragon; es gibt keine x86-Version und keine für andere ARM-Chips.",
        "bullets": [
          "Windows ARM64 auf Snapdragon X Elite und X2 Elite.",
          "Android auf Snapdragon 8 Elite und 8 Elite Gen 5.",
          "Linux ARM64 auf Dragonwing IQ-9075 und IQ-8275."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist GenieX?",
        "anchor": "what-is-geniex"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "GenieX unter Windows einrichten",
        "anchor": "setup"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Was die Quellen belegen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Vorsichtspunkte",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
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
        "label": "Weiterführende Artikel",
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
            "text": "GenieX ist Qualcomms Laufzeit, um GGUF- und vorkompilierte Modelle auf Snapdragon-NPU, -GPU oder -CPU auszuführen."
          },
          {
            "type": "plain-terms",
            "text": "Damit führt ein Snapdragon-Notebook, -Smartphone oder -Board ein Modell selbst aus und stellt es anderen Programmen bereit, ohne Eingaben an ein Cloud-Modell zu senden."
          }
        ],
        "items": [
          "Pflege: Version v0.14.0 erschien am 21. Dezember 2026, und am 25. Dezember 2026 gab es Commits im Repository.",
          "Zugänge: Kommandozeile, Python, Android-SDK, Docker und ein OpenAI-kompatibler Server.",
          "Modelle: GGUF-Dateien von Hugging Face, ModelScope oder Docker Hub oder Pakete aus dem Qualcomm AI Hub.",
          "Lizenz: Das Repository steht unter BSD-3-Clause, die mitgelieferten Teile der Qualcomm AI Runtime jedoch nicht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Qualcomms Dokumentation, Repository und Issue-Tracker; nicht praktisch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Prüfen Sie zuerst den Chip.** Validiert sind Snapdragon X Elite und X2 Elite (X-Plus-Chips ordnet die Dokumentation denselben Paketen zu), 8 Elite, 8 Elite Gen 5 sowie Dragonwing IQ-9075 und IQ-8275.",
          "**Rechnen Sie unter Windows mit einer Warnung.** Der Installer ist vorerst unsigniert; laut Dokumentation wählt man „Weitere Informationen“ und dann „Trotzdem ausführen“. Laden Sie ihn nur von der Release-Seite des Projekts.",
          "**Aktualisieren Sie die Treiber.** Die Installationsseite verlangt aktuelle Adreno- und Hexagon-Treiber und führt viele Backend-Fehler auf alte Treiber zurück.",
          "**Lesen Sie vor einer App-Veröffentlichung die Lizenzaufteilung.** Laut den Hinweisen des Plugins sind die QAIRT-Dateien proprietär und fallen unter Qualcomms SDK-Lizenzvertrag."
        ]
      },
      "overview": {
        "id": "what-is-geniex",
        "title": "Was ist GenieX?",
        "content": [
          "**GenieX ist eine Inferenz-Laufzeit für das eigene Gerät: ein C-SDK mit Kommandozeile, Python- und Android-Anbindung, Container-Image und lokalem Server.** Qualcomm beschreibt es als Community-Version seiner GENIE-Software und als Entwicklervorschau.",
          "Es gibt zwei Backends. Das llama.cpp-Backend führt GGUF-Modelle auf NPU, GPU oder CPU aus. Qualcomm AI Engine Direct führt vorkompilierte AI-Hub-Pakete nur auf der NPU aus. Für llama.cpp auf der NPU empfiehlt die FAQ die Quantisierung Q4_0."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Windows ARM64",
            "So bekommen Sie es": "[Installer (.exe)](https://github.com/qualcomm/GenieX/releases)"
          },
          {
            "Option": "Linux ARM64",
            "So bekommen Sie es": "Installationsskript oder `docker pull qualcomm/geniex`"
          },
          {
            "Option": "Android",
            "So bekommen Sie es": "Maven-Paket `com.qualcomm.qti:geniex-android`"
          },
          {
            "Option": "Python",
            "So bekommen Sie es": "`pip install geniex`"
          },
          {
            "Option": "Dokumentation",
            "So bekommen Sie es": "[geniex.aihub.qualcomm.com](https://geniex.aihub.qualcomm.com/en)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[qualcomm/GenieX](https://github.com/qualcomm/GenieX), BSD-3-Clause"
          }
        ],
        "note": "GenieX lässt sich kostenlos herunterladen. Laut Repository gelten zusätzlich Qualcomms Nutzungsbedingungen."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**GenieX braucht einen Qualcomm-Chip (Snapdragon oder Dragonwing); einen x86-Build gibt es nicht.**"
        ],
        "items": [
          "**Windows ARM64:** Snapdragon X Elite und X2 Elite; X-Plus-Chips nutzen laut Dokumentation dieselben Dateien.",
          "**Android:** Snapdragon 8 Elite und 8 Elite Gen 5.",
          "**Linux ARM64:** Dragonwing IQ-9075 und IQ-8275.",
          "**Treiber:** aktuelle Adreno-GPU- und Hexagon-NPU-Treiber."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "GenieX unter Windows einrichten",
        "content": [
          "**Die Schritte stammen aus README und Fehlerbehebungsseite.**"
        ],
        "numberedItems": [
          "Hexagon-NPU- und Adreno-GPU-Treiber aktualisieren und neu starten.",
          "Den ARM64-Installer von der Release-Seite laden und starten; in SmartScreen Weitere Informationen und Trotzdem ausführen wählen.",
          "Neues Terminal öffnen; wird `geniex` nicht gefunden, `Set-Alias geniex (where.exe geniex)` ausführen.",
          "`geniex infer google/gemma-4-E4B-it-qat-q4_0-gguf` lädt ein Modell und startet den Chat.",
          "Für andere Programme ein Modell mit `geniex pull` laden und `geniex serve` starten."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "content": [
          "**Zwei Backends decken zwei Modellarten ab.**"
        ],
        "items": [
          "**llama.cpp:** GGUF-Dateien von Hugging Face, ModelScope oder Docker Hub auf NPU, GPU oder CPU.",
          "**Qualcomm AI Engine Direct:** vorkompilierte Qualcomm-AI-Hub-Pakete, nur auf der NPU.",
          "**Quantisierung:** Die FAQ empfiehlt Q4_0 für den NPU-Weg mit llama.cpp."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was die Quellen belegen",
        "items": [
          "**Lokaler Server.** `geniex serve` beantwortet Anfragen im OpenAI-Format unter `127.0.0.1:18181` und bringt eine Swagger-Seite mit.",
          "**Bild und Ton.** Die Dokumentation beschreibt Bildeingabe und bei passenden Modellen Audioeingabe.",
          "**Modelle manuell laden.** Der Server lädt selbst nichts; zuerst ist `geniex pull` nötig.",
          "**Kontextfenster.** Standard sind 4096 Token; bei llama.cpp lässt es sich erhöhen, vorkompilierte NPU-Pakete haben ein festes Fenster."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Chat im Terminal.** `geniex infer` mit einem GGUF-Repository; für Bildmodelle ein Bild hineinziehen.",
          "**Andere Apps bedienen.** `geniex serve` beantwortet OpenAI-artige Anfragen auf `127.0.0.1:18181`.",
          "**Boards und Container.** Unter Linux ARM64 `docker pull qualcomm/geniex` mit `--privileged` für die NPU."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Nicht geladenes Modell bereitstellen.** Der Server lädt nichts selbst; zuerst `geniex pull`.",
          "**CPU oder GPU mit AI-Hub-Paket verlangen.** Diese laufen nur auf der NPU; sonst ein GGUF-Modell nehmen.",
          "**Lange Chats laufen über.** Standard sind 4096 Token; bei GGUF mit `--nctx` erhöhen, bei NPU-Paketen `--sliding-window`.",
          "**Alte Treiber.** Laut Dokumentation Ursache vieler Backend-Fehler."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Vorsichtspunkte",
        "content": [
          "**Die Berechnung läuft auf Ihrem Gerät, und der Server lauscht standardmäßig nur auf der lokalen Adresse.** Modelle und Installer kommen von außen: Hugging Face, ModelScope, Docker Hub, Qualcomm AI Hub und die Download-Orte des Projekts.",
          "In README und gelesenen Dokumentationsseiten fanden wir keine Angabe zu Telemetrie. Das beweist nicht, dass nichts übertragen wird."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Eine offene GitHub-Meldung (#1767) berichtet, der Server akzeptiere `response_format`, ignoriere es aber stillschweigend; testen Sie strukturierte Ausgaben vorher."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Besitzer von Snapdragon-PCs**, die die NPU für lokale Modelle nutzen wollen und mit dem Terminal zurechtkommen.",
          "**Android-Entwickler**, die Chat oder Bildverständnis auf neueren Snapdragon-Smartphones einbauen.",
          "**Teams mit Dragonwing-Boards**, die einen Inferenzdienst im Container betreiben wollen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Konkurrenten und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Lemonade](/de/power-local-llm/lemonade-review)",
            "Plattformen": "Windows, Linux, Mac",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Lokaler OpenAI-kompatibler Server mit Schwerpunkt auf AMD-Hardware"
          },
          {
            "App": "[Foundry Local](/de/power-local-llm/foundry-local-review)",
            "Plattformen": "Windows, Mac, Android",
            "Preis / Lizenz": "Kostenlos / MIT-SDK",
            "Wichtigster Unterschied": "Microsofts Laufzeit für das eigene Gerät mit SDKs in mehreren Sprachen"
          },
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Allzweck-Laufzeit mit großer Modellbibliothek, nicht an einen Chiphersteller gebunden"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist GenieX quelloffen?",
            "a": "Das Repository steht unter BSD-3-Clause. Die für die NPU-Pakete genutzten Dateien der Qualcomm AI Runtime sind proprietär; ein offenes Issue (#1735) bittet um Klarheit zur Weitergabe in kommerziellen Apps."
          },
          {
            "q": "Gibt es eine grafische Chat-App?",
            "a": "Die Quellen nennen Kommandozeile, SDKs, Container und Server, kein Desktop-Chatfenster. Eine Android-Beispiel-App baut man selbst in Android Studio."
          },
          {
            "q": "Kann ich es ohne Snapdragon-Hardware ausprobieren?",
            "a": "Die Dokumentation verweist auf die Qualcomm Device Cloud für Remote-Sitzungen; dann rechnet Qualcomms Hardware, nicht Ihre."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "GenieX lohnt sich, wenn Sie Snapdragon-Hardware besitzen und deren NPU für lokale Modelle nutzen wollen. Es wird aktiv entwickelt, ist aber eine Vorschau, der Windows-Installer ist unsigniert, und die NPU-Bibliotheken haben Qualcomms eigene Lizenz. Auf anderer Hardware nehmen Sie eine der Alternativen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GenieX-Dokumentation: What is GenieX](https://geniex.aihub.qualcomm.com/en/get-started/what-is-geniex)",
          "[Plattformen und Laufzeiten](https://geniex.aihub.qualcomm.com/en/get-started/platforms)",
          "[Fehlerbehebung](https://geniex.aihub.qualcomm.com/en/resources/troubleshooting)",
          "[GenieX-Repository mit README und Releases](https://github.com/qualcomm/GenieX)",
          "[Lizenzhinweise des QAIRT-Plugins](https://github.com/qualcomm/geniex-qairt-plugin/blob/main/THIRD_PARTY_NOTICES.md)",
          "[GitHub issue #1735](https://github.com/qualcomm/GenieX/issues/1735)",
          "[GitHub issue #1767](https://github.com/qualcomm/GenieX/issues/1767)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Lemonade-Rezension](/de/power-local-llm/lemonade-review): Lokaler OpenAI-kompatibler Server mit Schwerpunkt auf AMD-Hardware",
          "[Foundry Local-Rezension](/de/power-local-llm/foundry-local-review): Microsofts Laufzeit für das eigene Gerät mit SDKs in mehreren Sprachen",
          "[Ollama-Rezension](/de/power-local-llm/ollama-review): Allzweck-Laufzeit mit großer Modellbibliothek, nicht an einen Chiphersteller gebunden",
          "[Verzeichnis lokaler KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "GenieX Review: modelos GGUF en la NPU de Snapdragon",
    "seoTitle": "GenieX Review: modelos GGUF en la NPU de Snapdragon",
    "intro": "[GenieX](https://geniex.aihub.qualcomm.com) es el motor de Qualcomm para ejecutar modelos de lenguaje y de visión en dispositivos Snapdragon con la NPU Hexagon, la GPU Adreno o la CPU. Este análisis se basa en la documentación oficial, el repositorio de GitHub y su lista de versiones, leídos el 25 de diciembre de 2026.",
    "metaDescription": "GenieX Review: el runtime gratuito de Qualcomm ejecuta modelos GGUF en NPU, GPU o CPU Snapdragon con servidor tipo OpenAI. Instalación y licencias.",
    "twitterDescription": "GenieX Review: modelos GGUF locales en la NPU de Snapdragon, línea de comandos, SDK y servidor compatible con OpenAI.",
    "audience": "Quienes tienen un PC o móvil Snapdragon o una placa Dragonwing, y desarrolladores que buscan un motor de inferencia local para ellos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de GenieX",
    "targetKeywords": [
      "análisis geniex",
      "qualcomm geniex",
      "geniex snapdragon npu",
      "llm en snapdragon x elite"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Snapdragon X Elite",
      "Snapdragon 8 Elite",
      "Dragonwing IQ-9075"
    ],
    "leadAnswerBlock": "**GenieX es el runtime gratuito de Qualcomm que, según su README, ejecuta modelos GGUF de Hugging Face en la NPU Hexagon, la GPU Adreno o la CPU de un Snapdragon.** Funciona solo en hardware Snapdragon y Qualcomm lo presenta como versión preliminar para desarrolladores.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puedo usar GenieX en un PC normal con Intel o AMD?",
        "answer": "No. La documentación dice que GenieX funciona exclusivamente en Qualcomm Snapdragon, sin versión para x86 ni para otros chips ARM.",
        "bullets": [
          "Windows ARM64 en Snapdragon X Elite y X2 Elite.",
          "Android en Snapdragon 8 Elite y 8 Elite Gen 5.",
          "Linux ARM64 en Dragonwing IQ-9075 e IQ-8275."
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
        "label": "¿Qué es GenieX?",
        "anchor": "what-is-geniex"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Cómo instalar GenieX en Windows",
        "anchor": "setup"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Lo que confirman las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y precauciones",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "GenieX es el motor de Qualcomm para ejecutar modelos GGUF y precompilados en la NPU, GPU o CPU de Snapdragon."
          },
          {
            "type": "plain-terms",
            "text": "Permite que un portátil, móvil o placa Snapdragon ejecute un modelo por sí mismo y lo ofrezca a otros programas, sin enviar tus peticiones a un modelo en la nube."
          }
        ],
        "items": [
          "Mantenimiento: la versión v0.14.0 salió el 21 de diciembre de 2026 y el repositorio tuvo commits el 25 de diciembre de 2026.",
          "Interfaces: línea de comandos, Python, SDK de Android, Docker y un servidor compatible con OpenAI.",
          "Modelos: archivos GGUF de Hugging Face, ModelScope o Docker Hub, o paquetes de Qualcomm AI Hub.",
          "Licencia: el repositorio es BSD-3-Clause, pero las partes incluidas de Qualcomm AI Runtime no."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la documentación, el repositorio y las incidencias de Qualcomm; no probado en la práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Comprueba primero el chip.** La lista validada incluye Snapdragon X Elite y X2 Elite (la documentación asigna los X Plus a los mismos paquetes), 8 Elite, 8 Elite Gen 5 y Dragonwing IQ-9075 e IQ-8275.",
          "**En Windows verás un aviso.** El instalador aún no está firmado; la documentación indica elegir «Más información» y «Ejecutar de todas formas». Descárgalo solo de la página de versiones del proyecto.",
          "**Actualiza los controladores.** La página de instalación pide controladores recientes de Adreno y Hexagon y atribuye muchos fallos a los antiguos.",
          "**Revisa las licencias antes de publicar una app.** Los avisos del complemento dicen que los archivos QAIRT son propietarios y se rigen por el acuerdo de licencia del SDK de Qualcomm."
        ]
      },
      "overview": {
        "id": "what-is-geniex",
        "title": "¿Qué es GenieX?",
        "content": [
          "**GenieX es un motor de inferencia en el propio dispositivo: un SDK en C con línea de comandos, enlaces para Python y Android, imagen de contenedor y servidor local.** Qualcomm lo describe como la versión comunitaria de su software GENIE y como vista previa.",
          "Tiene dos motores internos. El de llama.cpp ejecuta modelos GGUF en NPU, GPU o CPU. El de Qualcomm AI Engine Direct ejecuta paquetes precompilados de AI Hub solo en la NPU. Para llama.cpp en la NPU, las preguntas frecuentes recomiendan la cuantización Q4_0."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Windows ARM64",
            "Cómo obtenerlo": "[Instalador (.exe)](https://github.com/qualcomm/GenieX/releases)"
          },
          {
            "Opción": "Linux ARM64",
            "Cómo obtenerlo": "Script de instalación o `docker pull qualcomm/geniex`"
          },
          {
            "Opción": "Android",
            "Cómo obtenerlo": "Paquete Maven `com.qualcomm.qti:geniex-android`"
          },
          {
            "Opción": "Python",
            "Cómo obtenerlo": "`pip install geniex`"
          },
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[geniex.aihub.qualcomm.com](https://geniex.aihub.qualcomm.com/en)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[qualcomm/GenieX](https://github.com/qualcomm/GenieX), BSD-3-Clause"
          }
        ],
        "note": "GenieX se descarga gratis. El repositorio indica que su uso también está sujeto a las condiciones de uso de Qualcomm."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**GenieX necesita un chip Qualcomm (Snapdragon o Dragonwing); no hay versión x86.**"
        ],
        "items": [
          "**Windows ARM64:** Snapdragon X Elite y X2 Elite; según la documentación, los X Plus usan los mismos archivos.",
          "**Android:** Snapdragon 8 Elite y 8 Elite Gen 5.",
          "**Linux ARM64:** Dragonwing IQ-9075 e IQ-8275.",
          "**Controladores:** los de GPU Adreno y NPU Hexagon actualizados."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar GenieX en Windows",
        "content": [
          "**Los pasos vienen del README y la página de solución de problemas.**"
        ],
        "numberedItems": [
          "Actualiza los controladores de NPU Hexagon y GPU Adreno y reinicia.",
          "Descarga el instalador ARM64 de la página de versiones y ejecútalo; en SmartScreen, Más información y Ejecutar de todas formas.",
          "Abre un terminal nuevo; si no encuentra `geniex`, ejecuta `Set-Alias geniex (where.exe geniex)`.",
          "`geniex infer google/gemma-4-E4B-it-qat-q4_0-gguf` descarga un modelo y abre el chat.",
          "Para otros programas, descarga un modelo con `geniex pull` y arranca `geniex serve`."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Dos motores para dos tipos de modelo.**"
        ],
        "items": [
          "**llama.cpp:** archivos GGUF de Hugging Face, ModelScope o Docker Hub en NPU, GPU o CPU.",
          "**Qualcomm AI Engine Direct:** paquetes precompilados de Qualcomm AI Hub, solo en NPU.",
          "**Cuantización:** las FAQ recomiendan Q4_0 para la vía NPU de llama.cpp."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Lo que confirman las fuentes",
        "items": [
          "**Servidor local.** `geniex serve` atiende peticiones con formato OpenAI en `127.0.0.1:18181` e incluye una página Swagger.",
          "**Imagen y audio.** La documentación cubre la entrada de imágenes y, con modelos adecuados, de audio.",
          "**Descarga manual.** El servidor no baja modelos solo; antes hay que ejecutar `geniex pull`.",
          "**Ventana de contexto.** Por defecto son 4096 tokens; con llama.cpp se puede ampliar, los paquetes NPU precompilados tienen una ventana fija."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Chatear en el terminal.** `geniex infer` con un repositorio GGUF; arrastra una imagen en modelos de visión.",
          "**Dar servicio a otras apps.** `geniex serve` atiende peticiones tipo OpenAI en `127.0.0.1:18181`.",
          "**Placas y contenedores.** En Linux ARM64, `docker pull qualcomm/geniex` con `--privileged` para la NPU."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Servir un modelo no descargado.** El servidor no descarga; primero `geniex pull`.",
          "**Pedir CPU o GPU con un paquete de AI Hub.** Solo corren en NPU; usa un modelo GGUF.",
          "**Chats largos que desbordan.** 4096 tokens por defecto; súbelo con `--nctx` en GGUF o usa `--sliding-window` en NPU.",
          "**Controladores antiguos.** La documentación les achaca muchos fallos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y precauciones",
        "content": [
          "**La inferencia ocurre en tu dispositivo y el servidor escucha por defecto en la dirección local.** Los modelos y los instaladores vienen de fuera: Hugging Face, ModelScope, Docker Hub, Qualcomm AI Hub y las descargas del proyecto.",
          "No vimos ninguna mención a telemetría en el README ni en las páginas de documentación leídas. Eso no demuestra que no se envíe nada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Un informe abierto en GitHub (#1767) dice que el servidor acepta `response_format` pero lo ignora en silencio; prueba la salida estructurada antes de depender de ella."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de PC Snapdragon** que quieran aprovechar la NPU y se manejen en la terminal.",
          "**Desarrolladores de Android** que añadan chat o visión en móviles Snapdragon recientes.",
          "**Equipos con placas Dragonwing** que quieran un servicio de inferencia en contenedor."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Lemonade](/es/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Servidor local compatible con OpenAI centrado en hardware AMD"
          },
          {
            "App": "[Foundry Local](/es/power-local-llm/foundry-local-review)",
            "Plataformas": "Windows, Mac, Android",
            "Precio / licencia": "Gratis / SDK MIT",
            "Diferencia principal": "Motor en el dispositivo de Microsoft con SDK en varios lenguajes"
          },
          {
            "App": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Motor de uso general con gran biblioteca de modelos, sin depender de un fabricante de chips"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿GenieX es de código abierto?",
            "a": "El repositorio es BSD-3-Clause. Los archivos de Qualcomm AI Runtime usados por los paquetes NPU son propietarios; una incidencia abierta (#1735) pide aclarar su redistribución en apps comerciales."
          },
          {
            "q": "¿Hay una app de chat con interfaz gráfica?",
            "a": "Las fuentes mencionan línea de comandos, SDK, contenedor y servidor, no una ventana de chat de escritorio. La app de ejemplo para Android se compila en Android Studio."
          },
          {
            "q": "¿Puedo probarlo sin hardware Snapdragon?",
            "a": "La documentación remite a Qualcomm Device Cloud para sesiones remotas; en ese caso calcula el hardware de Qualcomm, no el tuyo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "GenieX merece atención si tienes hardware Snapdragon y quieres usar su NPU para modelos locales. Se desarrolla activamente, pero es una vista previa, el instalador de Windows no está firmado y las bibliotecas NPU tienen licencia propia de Qualcomm. En otro hardware, usa una de las alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Documentación de GenieX: What is GenieX](https://geniex.aihub.qualcomm.com/en/get-started/what-is-geniex)",
          "[Plataformas y motores](https://geniex.aihub.qualcomm.com/en/get-started/platforms)",
          "[Solución de problemas](https://geniex.aihub.qualcomm.com/en/resources/troubleshooting)",
          "[Repositorio de GenieX, README y versiones](https://github.com/qualcomm/GenieX)",
          "[Avisos de licencia del complemento QAIRT](https://github.com/qualcomm/geniex-qairt-plugin/blob/main/THIRD_PARTY_NOTICES.md)",
          "[GitHub issue #1735](https://github.com/qualcomm/GenieX/issues/1735)",
          "[GitHub issue #1767](https://github.com/qualcomm/GenieX/issues/1767)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Lemonade](/es/power-local-llm/lemonade-review): Servidor local compatible con OpenAI centrado en hardware AMD",
          "[Análisis de Foundry Local](/es/power-local-llm/foundry-local-review): Motor en el dispositivo de Microsoft con SDK en varios lenguajes",
          "[Análisis de Ollama](/es/power-local-llm/ollama-review): Motor de uso general con gran biblioteca de modelos, sin depender de un fabricante de chips",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "GenieX Review : des modèles GGUF sur le NPU Snapdragon",
    "seoTitle": "GenieX Review : des modèles GGUF sur le NPU Snapdragon",
    "intro": "[GenieX](https://geniex.aihub.qualcomm.com) est le moteur de Qualcomm pour exécuter des modèles de langage et de vision sur les appareils Snapdragon, avec le NPU Hexagon, le GPU Adreno ou le CPU. Cet avis s’appuie sur la documentation officielle, le dépôt GitHub et la liste des versions, lus le 25 décembre 2026.",
    "metaDescription": "GenieX Review : le moteur gratuit de Qualcomm fait tourner des modèles GGUF sur NPU, GPU ou CPU Snapdragon, avec serveur OpenAI. Installation.",
    "twitterDescription": "GenieX Review : modèles GGUF locaux sur le NPU Snapdragon, ligne de commande, SDK et serveur compatible OpenAI. Puces et licences.",
    "audience": "Possesseurs de PC ou de téléphones Snapdragon ou de cartes Dragonwing, et développeurs cherchant un moteur d’inférence local pour ces appareils.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Test de GenieX",
    "targetKeywords": [
      "test geniex",
      "qualcomm geniex",
      "geniex snapdragon npu",
      "llm sur snapdragon x elite"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Snapdragon X Elite",
      "Snapdragon 8 Elite",
      "Dragonwing IQ-9075"
    ],
    "leadAnswerBlock": "**GenieX est le moteur gratuit de Qualcomm qui, selon son README, exécute des modèles GGUF de Hugging Face sur le NPU Hexagon, le GPU Adreno ou le processeur d’un Snapdragon.** Il fonctionne uniquement sur matériel Snapdragon et Qualcomm le présente comme une préversion pour développeurs.",
    "quickAnswerTop": {
      "fr": {
        "question": "GenieX fonctionne-t-il sur un PC Intel ou AMD ?",
        "answer": "Non. La documentation indique que GenieX fonctionne exclusivement sur Qualcomm Snapdragon, sans version x86 ni pour d’autres puces ARM.",
        "bullets": [
          "Windows ARM64 sur Snapdragon X Elite et X2 Elite.",
          "Android sur Snapdragon 8 Elite et 8 Elite Gen 5.",
          "Linux ARM64 sur Dragonwing IQ-9075 et IQ-8275."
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
        "label": "Qu’est-ce que GenieX ?",
        "anchor": "what-is-geniex"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Installer GenieX sous Windows",
        "anchor": "setup"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Ce que confirment les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et points de vigilance",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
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
        "label": "Pour aller plus loin",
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
            "text": "GenieX est le moteur de Qualcomm pour exécuter des modèles GGUF et précompilés sur le NPU, le GPU ou le CPU Snapdragon."
          },
          {
            "type": "plain-terms",
            "text": "Un ordinateur portable, un téléphone ou une carte Snapdragon exécute ainsi un modèle lui-même et le propose à d’autres programmes, sans envoyer vos requêtes à un modèle en ligne."
          }
        ],
        "items": [
          "Maintenance : la version v0.14.0 est sortie le 21 décembre 2026 et le dépôt a reçu des commits le 25 décembre 2026.",
          "Interfaces : ligne de commande, Python, SDK Android, Docker et serveur compatible OpenAI.",
          "Modèles : fichiers GGUF de Hugging Face, ModelScope ou Docker Hub, ou paquets du Qualcomm AI Hub.",
          "Licence : le dépôt est sous BSD-3-Clause, mais pas les éléments Qualcomm AI Runtime fournis avec."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après la documentation, le dépôt et le suivi des tickets de Qualcomm ; non testé en pratique."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Vérifiez d’abord la puce.** La liste validée comprend Snapdragon X Elite et X2 Elite (la documentation rattache les X Plus aux mêmes paquets), 8 Elite, 8 Elite Gen 5 et Dragonwing IQ-9075 et IQ-8275.",
          "**Attendez-vous à un avertissement sous Windows.** L’installeur n’est pas encore signé ; la documentation indique de choisir « Informations complémentaires » puis « Exécuter quand même ». Téléchargez-le uniquement depuis la page des versions du projet.",
          "**Mettez les pilotes à jour.** La page d’installation demande des pilotes Adreno et Hexagon récents et attribue de nombreuses pannes aux anciens.",
          "**Lisez la répartition des licences avant de publier une application.** Les mentions du module indiquent que les fichiers QAIRT sont propriétaires et régis par le contrat de licence du SDK Qualcomm."
        ]
      },
      "overview": {
        "id": "what-is-geniex",
        "title": "Qu’est-ce que GenieX ?",
        "content": [
          "**GenieX est un moteur d’inférence embarqué : un SDK en C avec ligne de commande, liaisons Python et Android, image de conteneur et serveur local.** Qualcomm le décrit comme la version communautaire de son logiciel GENIE et comme une préversion.",
          "Il a deux moteurs. Celui de llama.cpp exécute des modèles GGUF sur NPU, GPU ou CPU. Qualcomm AI Engine Direct exécute des paquets précompilés d’AI Hub sur le NPU seulement. Pour llama.cpp sur NPU, la FAQ recommande la quantification Q4_0."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows ARM64",
            "Comment l’obtenir": "[Installeur (.exe)](https://github.com/qualcomm/GenieX/releases)"
          },
          {
            "Option": "Linux ARM64",
            "Comment l’obtenir": "Script d’installation ou `docker pull qualcomm/geniex`"
          },
          {
            "Option": "Android",
            "Comment l’obtenir": "Paquet Maven `com.qualcomm.qti:geniex-android`"
          },
          {
            "Option": "Python",
            "Comment l’obtenir": "`pip install geniex`"
          },
          {
            "Option": "Documentation",
            "Comment l’obtenir": "[geniex.aihub.qualcomm.com](https://geniex.aihub.qualcomm.com/en)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[qualcomm/GenieX](https://github.com/qualcomm/GenieX), BSD-3-Clause"
          }
        ],
        "note": "GenieX se télécharge gratuitement. Selon le dépôt, les conditions d’utilisation de Qualcomm s’appliquent aussi."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**GenieX demande une puce Qualcomm (Snapdragon ou Dragonwing) ; il n’existe pas de version x86.**"
        ],
        "items": [
          "**Windows ARM64 :** Snapdragon X Elite et X2 Elite ; les puces X Plus utilisent les mêmes fichiers selon la documentation.",
          "**Android :** Snapdragon 8 Elite et 8 Elite Gen 5.",
          "**Linux ARM64 :** Dragonwing IQ-9075 et IQ-8275.",
          "**Pilotes :** pilotes Adreno GPU et Hexagon NPU à jour."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer GenieX sous Windows",
        "content": [
          "**Ces étapes viennent du README et de la page de dépannage.**"
        ],
        "numberedItems": [
          "Mettez à jour les pilotes NPU Hexagon et GPU Adreno puis redémarrez.",
          "Téléchargez l’installateur ARM64 sur la page des versions et lancez-le ; dans SmartScreen, Informations complémentaires puis Exécuter quand même.",
          "Ouvrez un nouveau terminal ; si `geniex` est introuvable, lancez `Set-Alias geniex (where.exe geniex)`.",
          "`geniex infer google/gemma-4-E4B-it-qat-q4_0-gguf` télécharge un modèle et lance le chat.",
          "Pour d’autres logiciels, récupérez un modèle avec `geniex pull` puis démarrez `geniex serve`."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Deux moteurs pour deux types de modèles.**"
        ],
        "items": [
          "**llama.cpp :** fichiers GGUF de Hugging Face, ModelScope ou Docker Hub sur NPU, GPU ou CPU.",
          "**Qualcomm AI Engine Direct :** paquets précompilés de Qualcomm AI Hub, sur NPU seulement.",
          "**Quantification :** la FAQ recommande Q4_0 pour la voie NPU de llama.cpp."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce que confirment les sources",
        "items": [
          "**Serveur local.** `geniex serve` répond aux requêtes au format OpenAI sur `127.0.0.1:18181` et fournit une page Swagger.",
          "**Image et audio.** La documentation couvre l’entrée d’images et, avec des modèles adaptés, d’audio.",
          "**Téléchargement manuel.** Le serveur ne récupère pas les modèles seul ; lancez d’abord `geniex pull`.",
          "**Fenêtre de contexte.** Elle est de 4096 jetons par défaut ; on peut l’agrandir avec llama.cpp, pas pour les paquets NPU précompilés."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Discuter dans le terminal.** `geniex infer` avec un dépôt GGUF ; glissez une image pour les modèles de vision.",
          "**Servir d’autres applis.** `geniex serve` répond aux requêtes de type OpenAI sur `127.0.0.1:18181`.",
          "**Cartes et conteneurs.** Sous Linux ARM64, `docker pull qualcomm/geniex` avec `--privileged` pour le NPU."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Servir un modèle non téléchargé.** Le serveur ne télécharge pas ; faites d’abord `geniex pull`.",
          "**Demander CPU ou GPU avec un paquet AI Hub.** Ils tournent sur NPU seulement ; prenez un modèle GGUF.",
          "**Longs échanges qui débordent.** 4096 jetons par défaut ; augmentez avec `--nctx` en GGUF, ou `--sliding-window` sur NPU.",
          "**Pilotes anciens.** La documentation leur attribue beaucoup de pannes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et points de vigilance",
        "content": [
          "**L’inférence se fait sur votre appareil et le serveur écoute par défaut sur l’adresse locale.** Les modèles et installeurs viennent de l’extérieur : Hugging Face, ModelScope, Docker Hub, Qualcomm AI Hub et les téléchargements du projet.",
          "Nous n’avons vu aucune mention de télémétrie dans le README ni dans les pages lues. Cela ne prouve pas que rien n’est envoyé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Un signalement ouvert sur GitHub (#1767) indique que le serveur accepte `response_format` mais l’ignore en silence ; testez la sortie structurée avant de vous y fier."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Possesseurs de PC Snapdragon** qui veulent exploiter le NPU et sont à l’aise avec un terminal.",
          "**Développeurs Android** ajoutant du chat ou de la vision sur des téléphones Snapdragon récents.",
          "**Équipes équipées de cartes Dragonwing** voulant un service d’inférence en conteneur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Principale différence"
        ],
        "rows": [
          {
            "Application": "[Lemonade](/fr/power-local-llm/lemonade-review)",
            "Plateformes": "Windows, Linux, Mac",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Principale différence": "Serveur local compatible OpenAI axé sur le matériel AMD"
          },
          {
            "Application": "[Foundry Local](/fr/power-local-llm/foundry-local-review)",
            "Plateformes": "Windows, Mac, Android",
            "Prix / licence": "Gratuit / SDK MIT",
            "Principale différence": "Moteur embarqué de Microsoft avec des SDK en plusieurs langages"
          },
          {
            "Application": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Principale différence": "Moteur généraliste avec une grande bibliothèque de modèles, non lié à un fabricant de puces"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "GenieX est-il open source ?",
            "a": "Le dépôt est sous BSD-3-Clause. Les fichiers Qualcomm AI Runtime utilisés par les paquets NPU sont propriétaires ; un ticket ouvert (#1735) demande des précisions sur leur redistribution dans une application commerciale."
          },
          {
            "q": "Existe-t-il une application de chat graphique ?",
            "a": "Les sources citent une ligne de commande, des SDK, un conteneur et un serveur, pas de fenêtre de chat de bureau. L’application Android d’exemple se compile dans Android Studio."
          },
          {
            "q": "Peut-on l’essayer sans matériel Snapdragon ?",
            "a": "La documentation renvoie à Qualcomm Device Cloud pour des sessions à distance ; le calcul se fait alors chez Qualcomm, pas chez vous."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "GenieX mérite l’attention si vous avez du matériel Snapdragon et voulez utiliser son NPU pour des modèles locaux. Il est activement développé, mais c’est une préversion, l’installeur Windows n’est pas signé et les bibliothèques NPU ont leur propre licence Qualcomm. Sur un autre matériel, prenez une alternative."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Documentation GenieX : What is GenieX](https://geniex.aihub.qualcomm.com/en/get-started/what-is-geniex)",
          "[Plateformes et moteurs](https://geniex.aihub.qualcomm.com/en/get-started/platforms)",
          "[Dépannage](https://geniex.aihub.qualcomm.com/en/resources/troubleshooting)",
          "[Dépôt GenieX, README et versions](https://github.com/qualcomm/GenieX)",
          "[Mentions de licence du module QAIRT](https://github.com/qualcomm/geniex-qairt-plugin/blob/main/THIRD_PARTY_NOTICES.md)",
          "[GitHub issue #1735](https://github.com/qualcomm/GenieX/issues/1735)",
          "[GitHub issue #1767](https://github.com/qualcomm/GenieX/issues/1767)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Test de Lemonade](/fr/power-local-llm/lemonade-review): Serveur local compatible OpenAI axé sur le matériel AMD",
          "[Test de Foundry Local](/fr/power-local-llm/foundry-local-review): Moteur embarqué de Microsoft avec des SDK en plusieurs langages",
          "[Test de Ollama](/fr/power-local-llm/ollama-review): Moteur généraliste avec une grande bibliothèque de modèles, non lié à un fabricant de puces",
          "[Annuaire des applications d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "GenieXレビュー：Snapdragon NPUでGGUF",
    "seoTitle": "GenieXレビュー：Snapdragon NPUでGGUF",
    "intro": "[GenieX](https://geniex.aihub.qualcomm.com)は、Snapdragon機器のHexagon NPU、Adreno GPU、CPUで言語モデルや画像対応モデルを動かすQualcommのランタイムです。公式ドキュメント、GitHubリポジトリ、リリース一覧を2026年12月25日に確認して書いています。",
    "metaDescription": "GenieXレビュー：Qualcommの無料ランタイム。GGUFモデルをSnapdragonのNPU・GPU・CPUで実行し、OpenAI互換サーバーも提供。導入とライセンス。",
    "twitterDescription": "GenieXレビュー：SnapdragonのNPUでローカルGGUF。コマンドライン、SDK、OpenAI互換サーバー。対応チップとライセンス。",
    "audience": "Snapdragon搭載PCやスマートフォン、Dragonwingボードの利用者と、そのためのローカル推論環境を探す開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GenieXレビュー",
    "targetKeywords": [
      "geniex レビュー",
      "qualcomm geniex",
      "geniex snapdragon npu",
      "snapdragon x elite llm"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Snapdragon X Elite",
      "Snapdragon 8 Elite",
      "Dragonwing IQ-9075"
    ],
    "leadAnswerBlock": "**GenieXはQualcommの無料ランタイムで、READMEによるとHugging FaceのGGUFモデルをSnapdragonのHexagon NPU、Adreno GPU、CPUで実行できます。**対応はSnapdragon搭載機のみで、Qualcommは開発者向けプレビュー版としています。",
    "quickAnswerTop": {
      "ja": {
        "question": "IntelやAMDの一般的なPCで使えますか？",
        "answer": "使えません。ドキュメントによればGenieXはQualcomm Snapdragon専用で、x86版も他のARMチップ向けもありません。",
        "bullets": [
          "Windows ARM64はSnapdragon X Elite／X2 Elite。",
          "AndroidはSnapdragon 8 Elite／8 Elite Gen 5。",
          "Linux ARM64はDragonwing IQ-9075／IQ-8275。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "GenieXとは",
        "anchor": "what-is-geniex"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "WindowsでのGenieX導入手順",
        "anchor": "setup"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "資料で確認できること",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れと注意点",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替ツール",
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
            "text": "GenieXは、GGUFや事前コンパイル済みモデルをSnapdragonのNPU・GPU・CPUで動かすQualcommのランタイムです。"
          },
          {
            "type": "plain-terms",
            "text": "SnapdragonのPCやスマートフォン、ボードがモデルを自分で実行し、他のソフトにも提供できます。入力をクラウドのモデルに送る必要はありません。"
          }
        ],
        "items": [
          "更新状況：v0.14.0は2026年12月21日に公開され、2026年12月25日にもコミットがあります。",
          "使い方：コマンドライン、Python、Android SDK、Docker、OpenAI互換サーバー。",
          "モデル：Hugging Face、ModelScope、Docker HubのGGUF、またはQualcomm AI Hubのバンドル。",
          "ライセンス：リポジトリはBSD-3-Clauseですが、同梱のQualcomm AI Runtime部分は対象外です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Qualcommのドキュメント、リポジトリ、課題トラッカーに基づく内容で、実機テストはしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**まずチップを確認してください。** 検証済みはSnapdragon X Elite／X2 Elite（X Plusは同じアセットを使うと説明されています）、8 Elite、8 Elite Gen 5、Dragonwing IQ-9075／IQ-8275です。",
          "**Windowsでは警告が出ます。** インストーラーは現状未署名で、ドキュメントは「詳細情報」から「実行」を選ぶよう案内しています。入手先は公式のリリースページに限ってください。",
          "**ドライバーを更新してください。** AdrenoとHexagonの最新ドライバーが必要で、古いドライバーは不具合の原因になると説明されています。",
          "**アプリ配布前にライセンスを確認してください。** プラグインの表記では、QAIRTのファイルはプロプライエタリで、QualcommのSDK使用許諾が適用されます。"
        ]
      },
      "overview": {
        "id": "what-is-geniex",
        "title": "GenieXとは",
        "content": [
          "**GenieXは端末上で推論するランタイムです。C言語のSDKを中心に、CLI、Python・Android用バインディング、コンテナ、ローカルサーバーがあります。** Qualcommは自社GENIEのコミュニティ版で、開発者プレビューだと説明しています。",
          "バックエンドは2つです。llama.cppはGGUFモデルをNPU・GPU・CPUで動かし、Qualcomm AI Engine DirectはAI Hubの事前コンパイル済みバンドルをNPUだけで動かします。NPUでllama.cppを使う場合、FAQはQ4_0量子化を勧めています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows ARM64",
            "入手方法": "[インストーラー（.exe）](https://github.com/qualcomm/GenieX/releases)"
          },
          {
            "項目": "Linux ARM64",
            "入手方法": "インストールスクリプトまたは `docker pull qualcomm/geniex`"
          },
          {
            "項目": "Android",
            "入手方法": "Mavenパッケージ `com.qualcomm.qti:geniex-android`"
          },
          {
            "項目": "Python",
            "入手方法": "`pip install geniex`"
          },
          {
            "項目": "ドキュメント",
            "入手方法": "[geniex.aihub.qualcomm.com](https://geniex.aihub.qualcomm.com/en)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[qualcomm/GenieX](https://github.com/qualcomm/GenieX), BSD-3-Clause"
          }
        ],
        "note": "ダウンロードは無料です。リポジトリによれば、Qualcommの利用規約も適用されます。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**GenieXにはQualcommのチップ（SnapdragonかDragonwing）が必要です。x86版はありません。**"
        ],
        "items": [
          "**Windows ARM64：**Snapdragon X EliteとX2 Elite。ドキュメントではX Plus系も同じファイルを使います。",
          "**Android：**Snapdragon 8 Eliteと8 Elite Gen 5。",
          "**Linux ARM64：**Dragonwing IQ-9075とIQ-8275。",
          "**ドライバー：**最新のAdreno GPUとHexagon NPUドライバー。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "WindowsでのGenieX導入手順",
        "content": [
          "**READMEとトラブルシューティングの手順です。**"
        ],
        "numberedItems": [
          "Hexagon NPUとAdreno GPUのドライバーを更新して再起動します。",
          "リリースページからARM64インストーラーを入手して実行します。SmartScreenでは詳細情報→実行を選びます。",
          "新しいターミナルを開き、`geniex`が見つからなければ`Set-Alias geniex (where.exe geniex)`を実行します。",
          "`geniex infer google/gemma-4-E4B-it-qat-q4_0-gguf`でモデル取得とチャットを開始します。",
          "他のソフトから使うには`geniex pull`で取得して`geniex serve`を起動します。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**2つのバックエンドが2種類のモデルに対応します。**"
        ],
        "items": [
          "**llama.cpp：**Hugging Face、ModelScope、Docker HubのGGUFをNPU・GPU・CPUで実行。",
          "**Qualcomm AI Engine Direct：**Qualcomm AI Hubのコンパイル済みバンドルでNPU専用。",
          "**量子化：**FAQはllama.cppのNPU経路にQ4_0を推奨しています。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "資料で確認できること",
        "items": [
          "**ローカルサーバー。** `geniex serve` は `127.0.0.1:18181` でOpenAI形式のリクエストを受け、Swagger画面も備えます。",
          "**画像と音声。** 画像入力のほか、対応モデルでは音声入力も案内されています。",
          "**モデルは手動取得。** サーバーは自動でダウンロードせず、先に `geniex pull` を実行します。",
          "**コンテキスト長。** 既定は4096トークンです。llama.cppでは拡張できますが、NPU用バンドルは固定です。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**ターミナルで会話。**GGUFリポジトリを指定して`geniex infer`。画像対応モデルには画像をドラッグします。",
          "**他のアプリに提供。**`geniex serve`が`127.0.0.1:18181`でOpenAI形式の要求に応えます。",
          "**ボードとコンテナ。**Linux ARM64では`docker pull qualcomm/geniex`。NPUには`--privileged`が必要です。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**取得していないモデルを提供する。**サーバーは自動取得しません。先に`geniex pull`を実行します。",
          "**AI HubのバンドルでCPUやGPUを指定。**NPU専用なので、GGUFモデルを使います。",
          "**長い会話が溢れる。**既定は4096トークン。GGUFは`--nctx`で拡張、NPUでは`--sliding-window`を使います。",
          "**古いドライバー。**ドキュメントは多くの不具合の原因としています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと注意点",
        "content": [
          "**推論は手元の端末で行われ、サーバーは既定でローカルアドレスのみを待ち受けます。** モデルやインストーラーはHugging Face、ModelScope、Docker Hub、Qualcomm AI Hubなど外部から取得します。",
          "読んだREADMEとドキュメントにテレメトリの記載は見当たりませんでした。何も送信されない証明ではありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "GitHubの未解決の報告（#1767）では、サーバーが `response_format` を受け付けながら黙って無視するとされています。構造化出力は事前に確認してください。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Snapdragon PCの利用者**で、NPUを活用したく、ターミナル操作に抵抗がない人。",
          "**Android開発者**で、新しいSnapdragon端末にチャットや画像理解を組み込みたい人。",
          "**Dragonwingボードを持つチーム**で、コンテナ型の推論サービスが必要な場合。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Lemonade](/ja/power-local-llm/lemonade-review)",
            "対応環境": "Windows、Linux、Mac",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "AMD向けを重視したOpenAI互換のローカルサーバー"
          },
          {
            "アプリ": "[Foundry Local](/ja/power-local-llm/foundry-local-review)",
            "対応環境": "Windows、Mac、Android",
            "価格／ライセンス": "無料／MIT SDK",
            "主な違い": "複数言語のSDKを持つMicrosoftのオンデバイス実行環境"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "モデルライブラリが大きく、特定のチップに依存しない汎用ランタイム"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "GenieXはオープンソースですか？",
            "a": "リポジトリはBSD-3-Clauseです。NPU用バンドルが使うQualcomm AI Runtimeのファイルはプロプライエタリで、商用アプリでの再配布条件を問うIssue（#1735）が未解決です。"
          },
          {
            "q": "グラフィカルなチャットアプリはありますか？",
            "a": "資料にあるのはCLI、SDK、コンテナ、サーバーで、デスクトップのチャット画面はありません。Androidのサンプルアプリは自分でビルドします。"
          },
          {
            "q": "Snapdragonがなくても試せますか？",
            "a": "ドキュメントはQualcomm Device Cloudのリモートセッションを案内しています。その場合の計算はQualcomm側の機器で行われます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Snapdragon機を持ち、NPUでローカルモデルを動かしたいなら検討する価値があります。開発は活発ですが、プレビュー段階で、Windows用インストーラーは未署名、NPUライブラリはQualcomm独自のライセンスです。それ以外の環境では上の代替ツールが向いています。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GenieXドキュメント：What is GenieX](https://geniex.aihub.qualcomm.com/en/get-started/what-is-geniex)",
          "[対応プラットフォームとランタイム](https://geniex.aihub.qualcomm.com/en/get-started/platforms)",
          "[トラブルシューティング](https://geniex.aihub.qualcomm.com/en/resources/troubleshooting)",
          "[GenieXリポジトリ（README・リリース）](https://github.com/qualcomm/GenieX)",
          "[QAIRTプラグインのライセンス表記](https://github.com/qualcomm/geniex-qairt-plugin/blob/main/THIRD_PARTY_NOTICES.md)",
          "[GitHub issue #1735](https://github.com/qualcomm/GenieX/issues/1735)",
          "[GitHub issue #1767](https://github.com/qualcomm/GenieX/issues/1767)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Lemonadeレビュー](/ja/power-local-llm/lemonade-review): AMD向けを重視したOpenAI互換のローカルサーバー",
          "[Foundry Localレビュー](/ja/power-local-llm/foundry-local-review): 複数言語のSDKを持つMicrosoftのオンデバイス実行環境",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review): モデルライブラリが大きく、特定のチップに依存しない汎用ランタイム",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの総合カタログです。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "GenieX Review: modelos GGUF na NPU do Snapdragon",
    "seoTitle": "GenieX Review: modelos GGUF na NPU do Snapdragon",
    "intro": "O [GenieX](https://geniex.aihub.qualcomm.com) é o motor da Qualcomm para rodar modelos de linguagem e de visão em aparelhos Snapdragon, usando a NPU Hexagon, a GPU Adreno ou a CPU. Esta análise se baseia na documentação oficial, no repositório do GitHub e na lista de versões, lidos em 25 de dezembro de 2026.",
    "metaDescription": "GenieX Review: o runtime gratuito da Qualcomm roda modelos GGUF em NPU, GPU ou CPU Snapdragon com servidor no padrão OpenAI. Instalação e licenças.",
    "twitterDescription": "GenieX Review: modelos GGUF locais na NPU do Snapdragon, linha de comando, SDKs e servidor compatível com OpenAI.",
    "audience": "Quem tem PC ou celular Snapdragon ou placa Dragonwing, e desenvolvedores que procuram um motor de inferência local para eles.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do GenieX",
    "targetKeywords": [
      "análise geniex",
      "qualcomm geniex",
      "geniex snapdragon npu",
      "llm no snapdragon x elite"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Snapdragon X Elite",
      "Snapdragon 8 Elite",
      "Dragonwing IQ-9075"
    ],
    "leadAnswerBlock": "**O GenieX é o runtime gratuito da Qualcomm que, segundo o README, roda modelos GGUF do Hugging Face na NPU Hexagon, na GPU Adreno ou na CPU de um Snapdragon.** Funciona apenas em hardware Snapdragon e a Qualcomm o chama de prévia para desenvolvedores.",
    "quickAnswerTop": {
      "pt": {
        "question": "Dá para usar o GenieX em um PC comum com Intel ou AMD?",
        "answer": "Não. A documentação diz que o GenieX roda exclusivamente em Qualcomm Snapdragon, sem versão x86 nem para outros chips ARM.",
        "bullets": [
          "Windows ARM64 em Snapdragon X Elite e X2 Elite.",
          "Android em Snapdragon 8 Elite e 8 Elite Gen 5.",
          "Linux ARM64 em Dragonwing IQ-9075 e IQ-8275."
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
        "label": "O que é GenieX?",
        "anchor": "what-is-geniex"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Como instalar o GenieX no Windows",
        "anchor": "setup"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "O que as fontes confirmam",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e cuidados",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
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
            "text": "O GenieX é o motor da Qualcomm para rodar modelos GGUF e pré-compilados na NPU, GPU ou CPU do Snapdragon."
          },
          {
            "type": "plain-terms",
            "text": "Um notebook, celular ou placa Snapdragon passa a rodar o modelo sozinho e a oferecê-lo a outros programas, sem enviar seus pedidos a um modelo na nuvem."
          }
        ],
        "items": [
          "Manutenção: a versão v0.14.0 saiu em 21 de dezembro de 2026 e o repositório teve commits em 25 de dezembro de 2026.",
          "Interfaces: linha de comando, Python, SDK para Android, Docker e servidor compatível com OpenAI.",
          "Modelos: arquivos GGUF do Hugging Face, ModelScope ou Docker Hub, ou pacotes do Qualcomm AI Hub.",
          "Licença: o repositório é BSD-3-Clause, mas as partes incluídas do Qualcomm AI Runtime não são."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado na documentação, no repositório e nas issues da Qualcomm; não testado na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Confira primeiro o chip.** A lista validada inclui Snapdragon X Elite e X2 Elite (a documentação liga os X Plus aos mesmos pacotes), 8 Elite, 8 Elite Gen 5 e Dragonwing IQ-9075 e IQ-8275.",
          "**Espere um aviso no Windows.** O instalador ainda não é assinado; a documentação manda escolher “Mais informações” e “Executar assim mesmo”. Baixe apenas da página de versões do projeto.",
          "**Atualize os drivers.** A página de instalação pede drivers recentes de Adreno e Hexagon e atribui muitas falhas a drivers antigos.",
          "**Leia a divisão de licenças antes de publicar um app.** Os avisos do plugin dizem que os arquivos QAIRT são proprietários e seguem o contrato de licença do SDK da Qualcomm."
        ]
      },
      "overview": {
        "id": "what-is-geniex",
        "title": "O que é GenieX?",
        "content": [
          "**O GenieX é um motor de inferência no próprio aparelho: um SDK em C com linha de comando, ligações para Python e Android, imagem de contêiner e servidor local.** A Qualcomm o descreve como a versão comunitária do software GENIE e como prévia.",
          "Há dois back-ends. O llama.cpp roda modelos GGUF em NPU, GPU ou CPU. O Qualcomm AI Engine Direct roda pacotes pré-compilados do AI Hub apenas na NPU. Para llama.cpp na NPU, o FAQ recomenda a quantização Q4_0."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows ARM64",
            "Como obter": "[Instalador (.exe)](https://github.com/qualcomm/GenieX/releases)"
          },
          {
            "Opção": "Linux ARM64",
            "Como obter": "Script de instalação ou `docker pull qualcomm/geniex`"
          },
          {
            "Opção": "Android",
            "Como obter": "Pacote Maven `com.qualcomm.qti:geniex-android`"
          },
          {
            "Opção": "Python",
            "Como obter": "`pip install geniex`"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[geniex.aihub.qualcomm.com](https://geniex.aihub.qualcomm.com/en)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[qualcomm/GenieX](https://github.com/qualcomm/GenieX), BSD-3-Clause"
          }
        ],
        "note": "O GenieX pode ser baixado de graça. Segundo o repositório, os termos de uso da Qualcomm também se aplicam."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**O GenieX precisa de um chip Qualcomm (Snapdragon ou Dragonwing); não há versão x86.**"
        ],
        "items": [
          "**Windows ARM64:** Snapdragon X Elite e X2 Elite; segundo a documentação, os X Plus usam os mesmos arquivos.",
          "**Android:** Snapdragon 8 Elite e 8 Elite Gen 5.",
          "**Linux ARM64:** Dragonwing IQ-9075 e IQ-8275.",
          "**Drivers:** os de GPU Adreno e NPU Hexagon atualizados."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o GenieX no Windows",
        "content": [
          "**Os passos vêm do README e da página de solução de problemas.**"
        ],
        "numberedItems": [
          "Atualize os drivers da NPU Hexagon e da GPU Adreno e reinicie.",
          "Baixe o instalador ARM64 na página de versões e execute; no SmartScreen, Mais informações e Executar assim mesmo.",
          "Abra um novo terminal; se `geniex` não for encontrado, rode `Set-Alias geniex (where.exe geniex)`.",
          "`geniex infer google/gemma-4-E4B-it-qat-q4_0-gguf` baixa um modelo e abre o chat.",
          "Para outros programas, baixe um modelo com `geniex pull` e inicie `geniex serve`."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**Dois motores para dois tipos de modelo.**"
        ],
        "items": [
          "**llama.cpp:** arquivos GGUF do Hugging Face, ModelScope ou Docker Hub em NPU, GPU ou CPU.",
          "**Qualcomm AI Engine Direct:** pacotes pré-compilados do Qualcomm AI Hub, só na NPU.",
          "**Quantização:** o FAQ recomenda Q4_0 para o caminho NPU do llama.cpp."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que as fontes confirmam",
        "items": [
          "**Servidor local.** `geniex serve` responde a pedidos no formato OpenAI em `127.0.0.1:18181` e traz uma página Swagger.",
          "**Imagem e áudio.** A documentação cobre entrada de imagens e, em modelos adequados, de áudio.",
          "**Download manual.** O servidor não baixa modelos sozinho; rode `geniex pull` antes.",
          "**Janela de contexto.** O padrão é 4096 tokens; no llama.cpp dá para aumentar, nos pacotes NPU pré-compilados a janela é fixa."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Conversar no terminal.** `geniex infer` com um repositório GGUF; arraste uma imagem em modelos de visão.",
          "**Atender outros apps.** `geniex serve` responde a requisições no padrão OpenAI em `127.0.0.1:18181`.",
          "**Placas e contêineres.** No Linux ARM64, `docker pull qualcomm/geniex` com `--privileged` para a NPU."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Servir um modelo não baixado.** O servidor não baixa; faça antes `geniex pull`.",
          "**Pedir CPU ou GPU com pacote do AI Hub.** Eles rodam só na NPU; use um modelo GGUF.",
          "**Conversas longas que estouram.** 4096 tokens por padrão; aumente com `--nctx` no GGUF ou use `--sliding-window` na NPU.",
          "**Drivers antigos.** A documentação atribui muitas falhas a eles."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e cuidados",
        "content": [
          "**A inferência acontece no seu aparelho e o servidor escuta por padrão no endereço local.** Modelos e instaladores vêm de fora: Hugging Face, ModelScope, Docker Hub, Qualcomm AI Hub e os downloads do projeto.",
          "Não vimos menção a telemetria no README nem nas páginas lidas. Isso não prova que nada é enviado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Um relato aberto no GitHub (#1767) diz que o servidor aceita `response_format`, mas o ignora em silêncio; teste a saída estruturada antes de depender dela."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Donos de PC Snapdragon** que querem usar a NPU e se viram bem no terminal.",
          "**Desenvolvedores Android** que vão colocar chat ou visão em celulares Snapdragon recentes.",
          "**Equipes com placas Dragonwing** que querem um serviço de inferência em contêiner."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Lemonade](/pt/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Servidor local compatível com OpenAI com foco em hardware AMD"
          },
          {
            "App": "[Foundry Local](/pt/power-local-llm/foundry-local-review)",
            "Plataformas": "Windows, Mac, Android",
            "Preço / licença": "Grátis / SDK MIT",
            "Principal diferença": "Motor no dispositivo da Microsoft com SDKs em várias linguagens"
          },
          {
            "App": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Motor de uso geral com grande biblioteca de modelos, sem depender de um fabricante de chips"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O GenieX é de código aberto?",
            "a": "O repositório é BSD-3-Clause. Os arquivos do Qualcomm AI Runtime usados nos pacotes NPU são proprietários; uma issue aberta (#1735) pede esclarecimento sobre redistribuí-los em apps comerciais."
          },
          {
            "q": "Existe um app de chat com interface gráfica?",
            "a": "As fontes citam linha de comando, SDKs, contêiner e servidor, não uma janela de chat no desktop. O app Android de exemplo é compilado no Android Studio."
          },
          {
            "q": "Posso testar sem hardware Snapdragon?",
            "a": "A documentação indica o Qualcomm Device Cloud para sessões remotas; nesse caso quem calcula é o hardware da Qualcomm, não o seu."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O GenieX vale a atenção se você tem hardware Snapdragon e quer usar a NPU para modelos locais. O desenvolvimento é ativo, mas é uma prévia, o instalador do Windows não é assinado e as bibliotecas da NPU têm licença própria da Qualcomm. Em outro hardware, use uma das alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Documentação do GenieX: What is GenieX](https://geniex.aihub.qualcomm.com/en/get-started/what-is-geniex)",
          "[Plataformas e runtimes](https://geniex.aihub.qualcomm.com/en/get-started/platforms)",
          "[Solução de problemas](https://geniex.aihub.qualcomm.com/en/resources/troubleshooting)",
          "[Repositório do GenieX, README e versões](https://github.com/qualcomm/GenieX)",
          "[Avisos de licença do plugin QAIRT](https://github.com/qualcomm/geniex-qairt-plugin/blob/main/THIRD_PARTY_NOTICES.md)",
          "[GitHub issue #1735](https://github.com/qualcomm/GenieX/issues/1735)",
          "[GitHub issue #1767](https://github.com/qualcomm/GenieX/issues/1767)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Lemonade](/pt/power-local-llm/lemonade-review): Servidor local compatível com OpenAI com foco em hardware AMD",
          "[Análise do Foundry Local](/pt/power-local-llm/foundry-local-review): Motor no dispositivo da Microsoft com SDKs em várias linguagens",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review): Motor de uso geral com grande biblioteca de modelos, sem depender de um fabricante de chips",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "مراجعة GenieX: تشغيل نماذج GGUF على NPU في Snapdragon",
    "seoTitle": "مراجعة GenieX: تشغيل نماذج GGUF على NPU في Snapdragon",
    "intro": "[GenieX](https://geniex.aihub.qualcomm.com) محرك من Qualcomm لتشغيل النماذج اللغوية ونماذج الرؤية على أجهزة Snapdragon باستخدام Hexagon NPU أو Adreno GPU أو المعالج. تستند المراجعة إلى التوثيق الرسمي ومستودع GitHub وقائمة الإصدارات، وقد قُرئت في 25 ديسمبر 2026.",
    "metaDescription": "مراجعة GenieX: بيئة تشغيل مجانية من Qualcomm تشغّل نماذج GGUF على NPU أو GPU أو CPU في Snapdragon مع خادم متوافق مع OpenAI.",
    "twitterDescription": "مراجعة GenieX: نماذج GGUF محلية على NPU في Snapdragon وسطر أوامر وحزم تطوير وخادم متوافق مع OpenAI.",
    "audience": "مالكو حواسيب وهواتف Snapdragon ولوحات Dragonwing، والمطورون الباحثون عن محرك استدلال محلي لها.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة GenieX",
    "targetKeywords": [
      "مراجعة geniex",
      "qualcomm geniex",
      "geniex snapdragon npu",
      "تشغيل llm على snapdragon x elite"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Snapdragon X Elite",
      "Snapdragon 8 Elite",
      "Dragonwing IQ-9075"
    ],
    "leadAnswerBlock": "**GenieX بيئة تشغيل مجانية من Qualcomm تشغّل، بحسب README، نماذج GGUF من Hugging Face على Hexagon NPU أو Adreno GPU أو معالج Snapdragon.** وهي تعمل على عتاد Snapdragon فقط، وتصفها Qualcomm بأنها نسخة معاينة للمطورين.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل GenieX على حاسوب عادي بمعالج Intel أو AMD؟",
        "answer": "لا. يذكر التوثيق أن GenieX يعمل حصراً على Qualcomm Snapdragon، ولا توجد نسخة x86 ولا نسخة لمعالجات ARM أخرى.",
        "bullets": [
          "Windows ARM64 على Snapdragon X Elite و X2 Elite.",
          "Android على Snapdragon 8 Elite و 8 Elite Gen 5.",
          "Linux ARM64 على Dragonwing IQ-9075 و IQ-8275."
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
        "label": "ما هو GenieX؟",
        "anchor": "what-is-geniex"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "طريقة إعداد GenieX على Windows",
        "anchor": "setup"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "ما تؤكده المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات ونقاط الحذر",
        "anchor": "privacy"
      },
      {
        "label": "لمن يصلح",
        "anchor": "who-should-use"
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
            "text": "GenieX محرك من Qualcomm لتشغيل نماذج GGUF والنماذج المترجمة مسبقاً على NPU أو GPU أو معالج Snapdragon."
          },
          {
            "type": "plain-terms",
            "text": "يتيح لحاسوب أو هاتف أو لوحة Snapdragon تشغيل النموذج بنفسه وتقديمه لبرامج أخرى، دون إرسال طلباتك إلى نموذج سحابي."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار v0.14.0 في 21 ديسمبر 2026، وسُجّلت تعديلات في المستودع يوم 25 ديسمبر 2026.",
          "الواجهات: سطر الأوامر و Python وحزمة Android و Docker وخادم متوافق مع OpenAI.",
          "النماذج: ملفات GGUF من Hugging Face أو ModelScope أو Docker Hub، أو حزم من Qualcomm AI Hub.",
          "الترخيص: المستودع برخصة BSD-3-Clause، لكن أجزاء Qualcomm AI Runtime المرفقة ليست كذلك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى وثائق Qualcomm ومستودعها ومتتبع المشكلات؛ ولم تُختبر عمليًا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**تحقّق من المعالج أولاً.** القائمة المعتمدة: Snapdragon X Elite و X2 Elite (يربط التوثيق معالجات X Plus بالحزم نفسها) و 8 Elite و 8 Elite Gen 5 و Dragonwing IQ-9075 و IQ-8275.",
          "**توقّع تحذيراً في Windows.** المثبّت غير موقّع حالياً، ويوجّه التوثيق إلى اختيار مزيد من المعلومات ثم التشغيل على أي حال. نزّله من صفحة إصدارات المشروع فقط.",
          "**حدّث برامج التشغيل.** تطلب صفحة التثبيت أحدث برامج Adreno و Hexagon وتعزو كثيراً من الأعطال إلى القديمة منها.",
          "**راجع التراخيص قبل نشر تطبيق.** تقول إشعارات الإضافة إن ملفات QAIRT مملوكة وتخضع لاتفاقية ترخيص SDK من Qualcomm."
        ]
      },
      "overview": {
        "id": "what-is-geniex",
        "title": "ما هو GenieX؟",
        "content": [
          "**GenieX محرك استدلال على الجهاز نفسه: حزمة SDK بلغة C مع سطر أوامر وربط لـ Python و Android وصورة حاوية وخادم محلي.** تصفه Qualcomm بأنه النسخة المجتمعية من برنامجها GENIE وبأنه نسخة معاينة.",
          "له محركان داخليان: محرك llama.cpp يشغّل نماذج GGUF على NPU أو GPU أو المعالج، ومحرك Qualcomm AI Engine Direct يشغّل حزم AI Hub المترجمة مسبقاً على NPU فقط. وتوصي الأسئلة الشائعة بتكميم Q4_0 عند استخدام llama.cpp على NPU."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Windows ARM64",
            "طريقة الحصول عليه": "[المثبّت (.exe)](https://github.com/qualcomm/GenieX/releases)"
          },
          {
            "الخيار": "Linux ARM64",
            "طريقة الحصول عليه": "سكربت التثبيت أو `docker pull qualcomm/geniex`"
          },
          {
            "الخيار": "Android",
            "طريقة الحصول عليه": "حزمة Maven باسم `com.qualcomm.qti:geniex-android`"
          },
          {
            "الخيار": "Python",
            "طريقة الحصول عليه": "`pip install geniex`"
          },
          {
            "الخيار": "التوثيق",
            "طريقة الحصول عليه": "[geniex.aihub.qualcomm.com](https://geniex.aihub.qualcomm.com/en)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[qualcomm/GenieX](https://github.com/qualcomm/GenieX), BSD-3-Clause"
          }
        ],
        "note": "تنزيل GenieX مجاني. ويذكر المستودع أن شروط استخدام Qualcomm تنطبق أيضاً."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**تحتاج GenieX إلى شريحة Qualcomm (Snapdragon أو Dragonwing)؛ ولا توجد نسخة x86.**"
        ],
        "items": [
          "**Windows ARM64:** Snapdragon X Elite وX2 Elite؛ وبحسب الوثائق تستخدم شرائح X Plus الملفات نفسها.",
          "**Android:** Snapdragon 8 Elite و8 Elite Gen 5.",
          "**Linux ARM64:** Dragonwing IQ-9075 وIQ-8275.",
          "**التعريفات:** أحدث تعريفات Adreno GPU وHexagon NPU."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد GenieX على Windows",
        "content": [
          "**الخطوات من README وصفحة استكشاف الأخطاء.**"
        ],
        "numberedItems": [
          "حدّث تعريفات Hexagon NPU وAdreno GPU وأعد التشغيل.",
          "نزّل مثبّت ARM64 من صفحة الإصدارات وشغّله؛ وفي SmartScreen اختر «مزيد من المعلومات» ثم «التشغيل على أي حال».",
          "افتح طرفية جديدة؛ وإن لم يُعثر على `geniex` نفّذ `Set-Alias geniex (where.exe geniex)`.",
          "نفّذ `geniex infer google/gemma-4-E4B-it-qat-q4_0-gguf` لتنزيل نموذج والدردشة.",
          "للبرامج الأخرى نزّل نموذجًا بـ `geniex pull` ثم شغّل `geniex serve`."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**محركان لنوعين من النماذج.**"
        ],
        "items": [
          "**llama.cpp:** ملفات GGUF من Hugging Face أو ModelScope أو Docker Hub على NPU أو GPU أو CPU.",
          "**Qualcomm AI Engine Direct:** حزم Qualcomm AI Hub المُصرَّفة مسبقًا، على NPU فقط.",
          "**التكميم:** توصي الأسئلة الشائعة بـ Q4_0 لمسار NPU في llama.cpp."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ما تؤكده المصادر",
        "items": [
          "**خادم محلي.** يستقبل `geniex serve` طلبات بصيغة OpenAI على `127.0.0.1:18181` ويتضمن صفحة Swagger.",
          "**الصورة والصوت.** يشرح التوثيق إدخال الصور، والصوت مع النماذج المناسبة.",
          "**تنزيل يدوي.** لا ينزّل الخادم النماذج من تلقاء نفسه، بل يجب تشغيل `geniex pull` أولاً.",
          "**نافذة السياق.** القيمة الافتراضية 4096 رمزاً، ويمكن رفعها مع llama.cpp، أما حزم NPU فنافذتها ثابتة."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**الدردشة في الطرفية.** `geniex infer` مع مستودع GGUF؛ واسحب صورة مع النماذج البصرية.",
          "**خدمة تطبيقات أخرى.** يجيب `geniex serve` على طلبات بنمط OpenAI على `127.0.0.1:18181`.",
          "**اللوحات والحاويات.** على Linux ARM64 استخدم `docker pull qualcomm/geniex` مع `--privileged` للوصول إلى NPU."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تقديم نموذج لم يُنزَّل.** الخادم لا ينزّل؛ نفّذ `geniex pull` أولًا.",
          "**طلب CPU أو GPU مع حزمة AI Hub.** تعمل على NPU فقط؛ استخدم نموذج GGUF.",
          "**تجاوز السياق في المحادثات الطويلة.** الافتراضي 4096 رمزًا؛ زده بـ `--nctx` في GGUF أو استخدم `--sliding-window` في حزم NPU.",
          "**تعريفات قديمة.** تعزو الوثائق إليها أعطالًا كثيرة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات ونقاط الحذر",
        "content": [
          "**يجري الاستدلال على جهازك، ويستمع الخادم افتراضياً على العنوان المحلي.** لكن النماذج والمثبّتات تأتي من الخارج: Hugging Face و ModelScope و Docker Hub و Qualcomm AI Hub ومواقع تنزيل المشروع.",
          "لم نجد ذكراً لبيانات القياس عن بُعد في ملف README أو الصفحات التي قرأناها، وهذا لا يثبت أن شيئاً لا يُرسل."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يفيد بلاغ مفتوح على GitHub (#1767) بأن الخادم يقبل `response_format` ثم يتجاهله بصمت، فاختبر المخرجات المنظمة قبل الاعتماد عليها."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يصلح",
        "items": [
          "**مالكو حواسيب Snapdragon** الراغبون في استغلال NPU والمعتادون على الطرفية.",
          "**مطورو Android** الذين يضيفون المحادثة أو الرؤية على هواتف Snapdragon الحديثة.",
          "**الفرق التي تملك لوحات Dragonwing** وتحتاج خدمة استدلال داخل حاوية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Lemonade](/ar/power-local-llm/lemonade-review)",
            "المنصات": "Windows و Linux و Mac",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "خادم محلي متوافق مع OpenAI يركّز على عتاد AMD"
          },
          {
            "التطبيق": "[Foundry Local](/ar/power-local-llm/foundry-local-review)",
            "المنصات": "Windows و Mac و Android",
            "السعر / الترخيص": "مجاني / SDK برخصة MIT",
            "الفرق الرئيسي": "محرك Microsoft على الجهاز مع حزم SDK بعدة لغات"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "Mac و Windows و Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "محرك عام بمكتبة نماذج كبيرة وغير مرتبط بمصنّع معالجات واحد"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل GenieX مفتوح المصدر؟",
            "a": "المستودع برخصة BSD-3-Clause. أما ملفات Qualcomm AI Runtime المستخدمة في حزم NPU فمملوكة، وهناك بلاغ مفتوح (#1735) يطلب توضيح إعادة توزيعها في تطبيق تجاري."
          },
          {
            "q": "هل يوجد تطبيق محادثة بواجهة رسومية؟",
            "a": "تذكر المصادر سطر أوامر وحزم SDK وحاوية وخادماً، لا نافذة محادثة لسطح المكتب. ويُبنى تطبيق Android التجريبي في Android Studio."
          },
          {
            "q": "هل يمكن تجربته دون عتاد Snapdragon؟",
            "a": "يشير التوثيق إلى Qualcomm Device Cloud للجلسات عن بُعد، وعندها تجري الحسابات على أجهزة Qualcomm لا على جهازك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق GenieX النظر إن كنت تملك عتاد Snapdragon وتريد استخدام NPU فيه لنماذج محلية. تطويره نشط، لكنه نسخة معاينة، ومثبّت Windows غير موقّع، ولمكتبات NPU ترخيص خاص من Qualcomm. على أي عتاد آخر استخدم أحد البدائل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[توثيق GenieX: What is GenieX](https://geniex.aihub.qualcomm.com/en/get-started/what-is-geniex)",
          "[المنصات ومحركات التشغيل](https://geniex.aihub.qualcomm.com/en/get-started/platforms)",
          "[استكشاف الأخطاء](https://geniex.aihub.qualcomm.com/en/resources/troubleshooting)",
          "[مستودع GenieX وملف README والإصدارات](https://github.com/qualcomm/GenieX)",
          "[إشعارات ترخيص إضافة QAIRT](https://github.com/qualcomm/geniex-qairt-plugin/blob/main/THIRD_PARTY_NOTICES.md)",
          "[GitHub issue #1735](https://github.com/qualcomm/GenieX/issues/1735)",
          "[GitHub issue #1767](https://github.com/qualcomm/GenieX/issues/1767)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Lemonade](/ar/power-local-llm/lemonade-review): خادم محلي متوافق مع OpenAI يركّز على عتاد AMD",
          "[مراجعة Foundry Local](/ar/power-local-llm/foundry-local-review): محرك Microsoft على الجهاز مع حزم SDK بعدة لغات",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review): محرك عام بمكتبة نماذج كبيرة وغير مرتبط بمصنّع معالجات واحد",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "GenieX 评测：NPU 上运行 GGUF 模型",
    "seoTitle": "GenieX 评测：NPU 上运行 GGUF 模型",
    "intro": "[GenieX](https://geniex.aihub.qualcomm.com) 是高通推出的运行时，用 Hexagon NPU、Adreno GPU 或 CPU 在 Snapdragon 设备上运行语言模型和视觉语言模型。本文依据 2026年12月25日查阅的官方文档、GitHub 仓库和版本列表撰写。",
    "metaDescription": "GenieX 评测：高通免费运行时，在 Snapdragon 的 NPU、GPU 或 CPU 上运行 GGUF 模型，带 OpenAI 兼容服务器。安装与许可。",
    "twitterDescription": "GenieX 评测：在 Snapdragon NPU 上运行本地 GGUF，命令行、SDK 与 OpenAI 兼容服务器。芯片与许可。",
    "audience": "拥有 Snapdragon 电脑、手机或 Dragonwing 开发板的用户，以及为这些设备选择本地推理运行时的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GenieX 评测",
    "targetKeywords": [
      "geniex 评测",
      "高通 geniex",
      "geniex snapdragon npu",
      "snapdragon x elite 运行大模型"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Snapdragon X Elite",
      "Snapdragon 8 Elite",
      "Dragonwing IQ-9075"
    ],
    "leadAnswerBlock": "**GenieX 是高通的免费运行时；据其 README，可在 Snapdragon 的 Hexagon NPU、Adreno GPU 或 CPU 上运行 Hugging Face 上的 GGUF 模型。**它仅支持 Snapdragon 硬件，高通称其为开发者预览版。",
    "quickAnswerTop": {
      "zh": {
        "question": "普通的 Intel 或 AMD 电脑能用 GenieX 吗？",
        "answer": "不能。文档说明 GenieX 仅在高通 Snapdragon 上运行，没有 x86 版本，也不支持其他 ARM 芯片。",
        "bullets": [
          "Windows ARM64：Snapdragon X Elite 与 X2 Elite。",
          "Android：Snapdragon 8 Elite 与 8 Elite Gen 5。",
          "Linux ARM64：Dragonwing IQ-9075 与 IQ-8275。"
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
        "label": "GenieX 是什么？",
        "anchor": "what-is-geniex"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "如何在 Windows 上安装 GenieX",
        "anchor": "setup"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "资料可确认的内容",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与注意事项",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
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
            "text": "GenieX 是高通的运行时，可在 Snapdragon 的 NPU、GPU 或 CPU 上运行 GGUF 和预编译模型。"
          },
          {
            "type": "plain-terms",
            "text": "Snapdragon 笔记本、手机或开发板可以自己运行模型并提供给其他程序，无需把提问发送到云端模型。"
          }
        ],
        "items": [
          "维护情况：v0.14.0 版本发布于 2026年12月21日，仓库在 2026年12月25日仍有提交。",
          "使用方式：命令行、Python、Android SDK、Docker 和兼容 OpenAI 的服务器。",
          "模型来源：Hugging Face、ModelScope、Docker Hub 的 GGUF 文件，或 Qualcomm AI Hub 的模型包。",
          "许可：仓库采用 BSD-3-Clause，但随附的 Qualcomm AI Runtime 部分并不在其中。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据高通文档、仓库和问题跟踪器，未做实际测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**先确认芯片。** 经过验证的是 Snapdragon X Elite 和 X2 Elite（文档称 X Plus 使用相同的资源包）、8 Elite、8 Elite Gen 5 以及 Dragonwing IQ-9075 和 IQ-8275。",
          "**Windows 上会有警告。** 安装程序目前未签名，文档建议点击“更多信息”再选择“仍要运行”。请只从项目的发布页下载。",
          "**更新驱动。** 安装页面要求最新的 Adreno 与 Hexagon 驱动，并指出旧驱动常导致后端出错。",
          "**发布应用前看清许可划分。** 插件的声明指出 QAIRT 文件为专有代码，适用高通 SDK 许可协议。"
        ]
      },
      "overview": {
        "id": "what-is-geniex",
        "title": "GenieX 是什么？",
        "content": [
          "**GenieX 是端侧推理运行时：以 C 语言 SDK 为核心，提供命令行、Python 与 Android 绑定、容器镜像和本地服务器。** 高通称它是自家 GENIE 的社区版，目前为开发者预览。",
          "它有两个后端：llama.cpp 后端在 NPU、GPU 或 CPU 上运行 GGUF 模型；Qualcomm AI Engine Direct 后端只在 NPU 上运行 AI Hub 预编译模型包。用 llama.cpp 跑 NPU 时，常见问题建议使用 Q4_0 量化。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "columns": [
          "项目",
          "获取方法"
        ],
        "rows": [
          {
            "项目": "Windows ARM64",
            "获取方法": "[安装程序（.exe）](https://github.com/qualcomm/GenieX/releases)"
          },
          {
            "项目": "Linux ARM64",
            "获取方法": "安装脚本或 `docker pull qualcomm/geniex`"
          },
          {
            "项目": "Android",
            "获取方法": "Maven 包 `com.qualcomm.qti:geniex-android`"
          },
          {
            "项目": "Python",
            "获取方法": "`pip install geniex`"
          },
          {
            "项目": "文档",
            "获取方法": "[geniex.aihub.qualcomm.com](https://geniex.aihub.qualcomm.com/en)"
          },
          {
            "项目": "源代码",
            "获取方法": "[qualcomm/GenieX](https://github.com/qualcomm/GenieX), BSD-3-Clause"
          }
        ],
        "note": "GenieX 可免费下载。仓库说明使用时还需遵守高通的使用条款。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**GenieX 需要高通芯片（Snapdragon 或 Dragonwing）；没有 x86 版本。**"
        ],
        "items": [
          "**Windows ARM64：**Snapdragon X Elite 与 X2 Elite；文档称 X Plus 系列使用相同资源。",
          "**Android：**Snapdragon 8 Elite 与 8 Elite Gen 5。",
          "**Linux ARM64：**Dragonwing IQ-9075 与 IQ-8275。",
          "**驱动：**最新的 Adreno GPU 与 Hexagon NPU 驱动。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何在 Windows 上安装 GenieX",
        "content": [
          "**步骤依据 README 与故障排查页面。**"
        ],
        "numberedItems": [
          "更新 Hexagon NPU 和 Adreno GPU 驱动并重启。",
          "从发布页下载 ARM64 安装包并运行；SmartScreen 中选“更多信息”→“仍要运行”。",
          "打开新终端；若找不到 `geniex`，运行 `Set-Alias geniex (where.exe geniex)`。",
          "运行 `geniex infer google/gemma-4-E4B-it-qat-q4_0-gguf` 下载模型并对话。",
          "供其他程序使用时，先 `geniex pull` 下载模型，再启动 `geniex serve`。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**两个后端对应两类模型。**"
        ],
        "items": [
          "**llama.cpp：**来自 Hugging Face、ModelScope 或 Docker Hub 的 GGUF，可用 NPU、GPU 或 CPU。",
          "**Qualcomm AI Engine Direct：**Qualcomm AI Hub 预编译包，仅 NPU。",
          "**量化：**FAQ 建议 llama.cpp 的 NPU 路径用 Q4_0。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的内容",
        "items": [
          "**本地服务器。** `geniex serve` 在 `127.0.0.1:18181` 接收 OpenAI 格式请求，并自带 Swagger 页面。",
          "**图像与音频。** 文档介绍了图像输入，以及适配模型的音频输入。",
          "**手动拉取模型。** 服务器不会自动下载，需要先运行 `geniex pull`。",
          "**上下文长度。** 默认 4096 个 token；llama.cpp 模型可调大，NPU 预编译包的窗口固定。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**终端对话。**用 GGUF 仓库运行 `geniex infer`；视觉模型可拖入图片。",
          "**供其他应用调用。**`geniex serve` 在 `127.0.0.1:18181` 响应 OpenAI 格式请求。",
          "**开发板与容器。**Linux ARM64 上 `docker pull qualcomm/geniex`，访问 NPU 需 `--privileged`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**提供未下载的模型。**服务器不会自动下载，请先 `geniex pull`。",
          "**对 AI Hub 包指定 CPU 或 GPU。**它们只能用 NPU，请改用 GGUF 模型。",
          "**长对话溢出。**默认上下文 4096 token；GGUF 用 `--nctx` 调大，NPU 包用 `--sliding-window`。",
          "**驱动过旧。**文档认为许多后端故障源于此。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与注意事项",
        "content": [
          "**推理在你自己的设备上进行，服务器默认只监听本机地址。** 但模型和安装包来自外部：Hugging Face、ModelScope、Docker Hub、Qualcomm AI Hub 及项目下载源。",
          "在读过的 README 和文档页面中没有看到遥测说明，这并不能证明什么都不会发送。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "GitHub 上一个未解决的报告（#1767）称服务器接受 `response_format` 却静默忽略，使用结构化输出前请先验证。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**Snapdragon 电脑用户**，想利用 NPU 运行本地模型且熟悉终端。",
          "**Android 开发者**，为较新的 Snapdragon 手机加入端侧对话或视觉功能。",
          "**使用 Dragonwing 开发板的团队**，需要容器化的推理服务。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Lemonade](/zh/power-local-llm/lemonade-review)",
            "平台": "Windows、Linux、Mac",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "侧重 AMD 硬件的兼容 OpenAI 本地服务器"
          },
          {
            "应用": "[Foundry Local](/zh/power-local-llm/foundry-local-review)",
            "平台": "Windows、Mac、Android",
            "价格 / 许可": "免费 / MIT SDK",
            "主要区别": "微软的端侧运行时，提供多语言 SDK"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "模型库丰富的通用运行时，不绑定某一家芯片厂商"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "GenieX 是开源的吗？",
            "a": "仓库采用 BSD-3-Clause。NPU 模型包所用的 Qualcomm AI Runtime 文件是专有的，有一个未解决的 issue（#1735）询问能否在商业应用中再分发。"
          },
          {
            "q": "有图形界面的聊天应用吗？",
            "a": "资料列出的是命令行、SDK、容器和服务器，没有桌面聊天窗口。Android 示例应用需要自己在 Android Studio 中编译。"
          },
          {
            "q": "没有 Snapdragon 硬件能试用吗？",
            "a": "文档指向 Qualcomm Device Cloud 远程会话，此时计算发生在高通的设备上，而不是你的设备上。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你有 Snapdragon 硬件并想用它的 NPU 跑本地模型，GenieX 值得考虑。项目开发活跃，但仍是预览版，Windows 安装程序未签名，NPU 库适用高通自己的许可。其他硬件请选择上面的替代工具。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GenieX 文档：What is GenieX](https://geniex.aihub.qualcomm.com/en/get-started/what-is-geniex)",
          "[平台与运行时](https://geniex.aihub.qualcomm.com/en/get-started/platforms)",
          "[故障排查](https://geniex.aihub.qualcomm.com/en/resources/troubleshooting)",
          "[GenieX 仓库、README 与版本发布](https://github.com/qualcomm/GenieX)",
          "[QAIRT 插件许可声明](https://github.com/qualcomm/geniex-qairt-plugin/blob/main/THIRD_PARTY_NOTICES.md)",
          "[GitHub issue #1735](https://github.com/qualcomm/GenieX/issues/1735)",
          "[GitHub issue #1767](https://github.com/qualcomm/GenieX/issues/1767)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Lemonade 评测](/zh/power-local-llm/lemonade-review): 侧重 AMD 硬件的兼容 OpenAI 本地服务器",
          "[Foundry Local 评测](/zh/power-local-llm/foundry-local-review): 微软的端侧运行时，提供多语言 SDK",
          "[Ollama 评测](/zh/power-local-llm/ollama-review): 模型库丰富的通用运行时，不绑定某一家芯片厂商",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具的完整清单。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "GenieX 리뷰: Snapdragon NPU에서 GGUF 모델 실행",
    "seoTitle": "GenieX 리뷰: Snapdragon NPU에서 GGUF 모델 실행",
    "intro": "[GenieX](https://geniex.aihub.qualcomm.com)는 Snapdragon 기기의 Hexagon NPU, Adreno GPU, CPU에서 언어 모델과 비전 언어 모델을 실행하는 Qualcomm의 런타임입니다. 2026년 12월 25일에 확인한 공식 문서, GitHub 저장소, 릴리스 목록을 바탕으로 작성했습니다.",
    "metaDescription": "GenieX 리뷰: Qualcomm의 무료 런타임으로 Snapdragon NPU·GPU·CPU에서 GGUF 모델 실행, OpenAI 호환 서버 제공. 설치와 라이선스.",
    "twitterDescription": "GenieX 리뷰: Snapdragon NPU의 로컬 GGUF, 명령줄, SDK, OpenAI 호환 서버. 지원 칩과 라이선스.",
    "audience": "Snapdragon PC·스마트폰 또는 Dragonwing 보드를 쓰는 사람과, 이 기기용 로컬 추론 런타임을 찾는 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "GenieX 리뷰",
    "targetKeywords": [
      "geniex 리뷰",
      "퀄컴 geniex",
      "geniex snapdragon npu",
      "snapdragon x elite llm 실행"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Snapdragon X Elite",
      "Snapdragon 8 Elite",
      "Dragonwing IQ-9075"
    ],
    "leadAnswerBlock": "**GenieX는 Qualcomm의 무료 런타임으로, README에 따르면 Hugging Face의 GGUF 모델을 Snapdragon의 Hexagon NPU, Adreno GPU, CPU에서 실행합니다.** Snapdragon 하드웨어에서만 동작하며 Qualcomm은 개발자 프리뷰라고 밝힙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "일반 Intel·AMD PC에서도 쓸 수 있습니까?",
        "answer": "쓸 수 없습니다. 문서에 따르면 GenieX는 Qualcomm Snapdragon 전용이며 x86 버전이나 다른 ARM 칩용 빌드가 없습니다.",
        "bullets": [
          "Windows ARM64: Snapdragon X Elite, X2 Elite.",
          "Android: Snapdragon 8 Elite, 8 Elite Gen 5.",
          "Linux ARM64: Dragonwing IQ-9075, IQ-8275."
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
        "label": "설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "GenieX란?",
        "anchor": "what-is-geniex"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Windows에서 GenieX 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "자료로 확인되는 내용",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 주의점",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 도구와 대안",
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
            "text": "GenieX는 GGUF 모델과 사전 컴파일 모델을 Snapdragon의 NPU, GPU, CPU에서 실행하는 Qualcomm의 런타임입니다."
          },
          {
            "type": "plain-terms",
            "text": "Snapdragon 노트북, 스마트폰, 보드가 모델을 직접 실행해 다른 프로그램에 제공하며, 입력을 클라우드 모델로 보낼 필요가 없습니다."
          }
        ],
        "items": [
          "유지 상태: v0.14.0이 2026년 12월 21일에 나왔고 2026년 12월 25일에도 커밋이 있었습니다.",
          "사용 방식: 명령줄, Python, Android SDK, Docker, OpenAI 호환 서버.",
          "모델: Hugging Face, ModelScope, Docker Hub의 GGUF 파일 또는 Qualcomm AI Hub 번들.",
          "라이선스: 저장소는 BSD-3-Clause이지만 함께 제공되는 Qualcomm AI Runtime 부분은 해당하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Qualcomm의 문서, 저장소, 이슈 트래커를 바탕으로 하며 직접 테스트하지는 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전에 확인할 것",
        "items": [
          "**먼저 칩을 확인하십시오.** 검증 목록은 Snapdragon X Elite와 X2 Elite(X Plus는 같은 자산을 쓴다고 문서가 설명합니다), 8 Elite, 8 Elite Gen 5, Dragonwing IQ-9075와 IQ-8275입니다.",
          "**Windows에서는 경고가 뜹니다.** 설치 파일은 아직 서명이 없으며 문서는 “추가 정보” 후 “실행”을 선택하라고 안내합니다. 프로젝트의 릴리스 페이지에서만 내려받으십시오.",
          "**드라이버를 업데이트하십시오.** 설치 페이지는 최신 Adreno·Hexagon 드라이버를 요구하며 오래된 드라이버가 오류의 흔한 원인이라고 설명합니다.",
          "**앱을 배포하기 전에 라이선스 구분을 읽으십시오.** 플러그인 고지에 따르면 QAIRT 파일은 독점 코드이며 Qualcomm SDK 라이선스 계약이 적용됩니다."
        ]
      },
      "overview": {
        "id": "what-is-geniex",
        "title": "GenieX란?",
        "content": [
          "**GenieX는 온디바이스 추론 런타임입니다. C SDK를 기반으로 명령줄, Python·Android 바인딩, 컨테이너 이미지, 로컬 서버를 제공합니다.** Qualcomm은 자사 GENIE의 커뮤니티 버전이자 개발자 프리뷰라고 설명합니다.",
          "백엔드는 두 가지입니다. llama.cpp 백엔드는 GGUF 모델을 NPU, GPU, CPU에서 실행하고, Qualcomm AI Engine Direct는 AI Hub의 사전 컴파일 번들을 NPU에서만 실행합니다. NPU에서 llama.cpp를 쓸 때는 FAQ가 Q4_0 양자화를 권장합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows ARM64",
            "받는 방법": "[설치 파일(.exe)](https://github.com/qualcomm/GenieX/releases)"
          },
          {
            "항목": "Linux ARM64",
            "받는 방법": "설치 스크립트 또는 `docker pull qualcomm/geniex`"
          },
          {
            "항목": "Android",
            "받는 방법": "Maven 패키지 `com.qualcomm.qti:geniex-android`"
          },
          {
            "항목": "Python",
            "받는 방법": "`pip install geniex`"
          },
          {
            "항목": "문서",
            "받는 방법": "[geniex.aihub.qualcomm.com](https://geniex.aihub.qualcomm.com/en)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[qualcomm/GenieX](https://github.com/qualcomm/GenieX), BSD-3-Clause"
          }
        ],
        "note": "GenieX는 무료로 내려받을 수 있습니다. 저장소에 따르면 Qualcomm 이용약관도 적용됩니다."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**GenieX에는 Qualcomm 칩(Snapdragon 또는 Dragonwing)이 필요하며 x86 버전은 없습니다.**"
        ],
        "items": [
          "**Windows ARM64:** Snapdragon X Elite, X2 Elite. 문서에 따르면 X Plus 계열도 같은 파일을 씁니다.",
          "**Android:** Snapdragon 8 Elite, 8 Elite Gen 5.",
          "**Linux ARM64:** Dragonwing IQ-9075, IQ-8275.",
          "**드라이버:** 최신 Adreno GPU와 Hexagon NPU 드라이버."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Windows에서 GenieX 설치 방법",
        "content": [
          "**README와 문제 해결 문서의 단계입니다.**"
        ],
        "numberedItems": [
          "Hexagon NPU와 Adreno GPU 드라이버를 업데이트하고 재부팅합니다.",
          "릴리스 페이지에서 ARM64 설치 파일을 받아 실행합니다. SmartScreen에서 추가 정보 → 실행을 선택합니다.",
          "새 터미널을 열고 `geniex`를 찾지 못하면 `Set-Alias geniex (where.exe geniex)`를 실행합니다.",
          "`geniex infer google/gemma-4-E4B-it-qat-q4_0-gguf`로 모델을 받아 대화합니다.",
          "다른 프로그램에서 쓰려면 `geniex pull`로 받은 뒤 `geniex serve`를 시작합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**두 백엔드가 두 종류의 모델을 지원합니다.**"
        ],
        "items": [
          "**llama.cpp:** Hugging Face, ModelScope, Docker Hub의 GGUF를 NPU·GPU·CPU에서 실행.",
          "**Qualcomm AI Engine Direct:** Qualcomm AI Hub의 사전 컴파일 번들, NPU 전용.",
          "**양자화:** FAQ는 llama.cpp NPU 경로에 Q4_0을 권장합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인되는 내용",
        "items": [
          "**로컬 서버.** `geniex serve`는 `127.0.0.1:18181`에서 OpenAI 형식 요청을 받으며 Swagger 페이지를 제공합니다.",
          "**이미지와 음성.** 문서는 이미지 입력과, 지원 모델의 음성 입력을 안내합니다.",
          "**모델 수동 다운로드.** 서버는 스스로 내려받지 않으므로 먼저 `geniex pull`을 실행해야 합니다.",
          "**컨텍스트 길이.** 기본 4096 토큰이며 llama.cpp 모델은 늘릴 수 있고 NPU 번들은 고정입니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**터미널에서 대화.** GGUF 저장소로 `geniex infer`. 비전 모델에는 이미지를 끌어다 놓습니다.",
          "**다른 앱에 제공.** `geniex serve`가 `127.0.0.1:18181`에서 OpenAI 형식 요청에 응답합니다.",
          "**보드와 컨테이너.** Linux ARM64에서 `docker pull qualcomm/geniex`, NPU에는 `--privileged`가 필요합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**받지 않은 모델 서비스하기.** 서버는 자동으로 받지 않습니다. 먼저 `geniex pull`을 하세요.",
          "**AI Hub 번들에 CPU·GPU 지정.** NPU 전용이므로 GGUF 모델을 쓰세요.",
          "**긴 대화 초과.** 기본 컨텍스트는 4096토큰입니다. GGUF는 `--nctx`, NPU 번들은 `--sliding-window`를 씁니다.",
          "**오래된 드라이버.** 문서는 많은 백엔드 오류의 원인으로 봅니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 주의점",
        "content": [
          "**추론은 사용자의 기기에서 이루어지며 서버는 기본적으로 로컬 주소에서만 대기합니다.** 모델과 설치 파일은 Hugging Face, ModelScope, Docker Hub, Qualcomm AI Hub 등 외부에서 받습니다.",
          "읽어 본 README와 문서 페이지에서 원격 측정에 대한 설명은 찾지 못했습니다. 아무것도 전송되지 않는다는 증명은 아닙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "GitHub의 미해결 제보(#1767)에 따르면 서버가 `response_format`을 받고도 조용히 무시하므로 구조화 출력은 먼저 확인하십시오."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**Snapdragon PC 사용자** 중 NPU를 활용하고 싶고 터미널에 익숙한 사람.",
          "**Android 개발자** 중 최신 Snapdragon 스마트폰에 대화나 비전 기능을 넣으려는 사람.",
          "**Dragonwing 보드를 쓰는 팀**으로 컨테이너형 추론 서비스가 필요한 경우."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Lemonade](/ko/power-local-llm/lemonade-review)",
            "플랫폼": "Windows, Linux, Mac",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "AMD 하드웨어에 중점을 둔 OpenAI 호환 로컬 서버"
          },
          {
            "앱": "[Foundry Local](/ko/power-local-llm/foundry-local-review)",
            "플랫폼": "Windows, Mac, Android",
            "가격 / 라이선스": "무료 / MIT SDK",
            "주요 차이": "여러 언어 SDK를 갖춘 Microsoft의 온디바이스 런타임"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "모델 라이브러리가 크고 특정 칩 제조사에 묶이지 않는 범용 런타임"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "GenieX는 오픈 소스입니까?",
            "a": "저장소는 BSD-3-Clause입니다. NPU 번들에 쓰이는 Qualcomm AI Runtime 파일은 독점 코드이며, 상용 앱에서의 재배포를 묻는 이슈(#1735)가 열려 있습니다."
          },
          {
            "q": "그래픽 채팅 앱이 있습니까?",
            "a": "자료에는 명령줄, SDK, 컨테이너, 서버만 있고 데스크톱 채팅 창은 없습니다. Android 예제 앱은 Android Studio에서 직접 빌드합니다."
          },
          {
            "q": "Snapdragon 없이 시험해 볼 수 있습니까?",
            "a": "문서는 Qualcomm Device Cloud 원격 세션을 안내합니다. 이 경우 계산은 내 기기가 아니라 Qualcomm 장비에서 이루어집니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Snapdragon 하드웨어가 있고 NPU로 로컬 모델을 돌리고 싶다면 살펴볼 만합니다. 개발은 활발하지만 프리뷰 단계이고 Windows 설치 파일은 서명이 없으며 NPU 라이브러리는 Qualcomm 자체 라이선스를 따릅니다. 다른 하드웨어에서는 위의 대안을 쓰십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GenieX 문서: What is GenieX](https://geniex.aihub.qualcomm.com/en/get-started/what-is-geniex)",
          "[플랫폼과 런타임](https://geniex.aihub.qualcomm.com/en/get-started/platforms)",
          "[문제 해결](https://geniex.aihub.qualcomm.com/en/resources/troubleshooting)",
          "[GenieX 저장소, README, 릴리스](https://github.com/qualcomm/GenieX)",
          "[QAIRT 플러그인 라이선스 고지](https://github.com/qualcomm/geniex-qairt-plugin/blob/main/THIRD_PARTY_NOTICES.md)",
          "[GitHub issue #1735](https://github.com/qualcomm/GenieX/issues/1735)",
          "[GitHub issue #1767](https://github.com/qualcomm/GenieX/issues/1767)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Lemonade 리뷰](/ko/power-local-llm/lemonade-review): AMD 하드웨어에 중점을 둔 OpenAI 호환 로컬 서버",
          "[Foundry Local 리뷰](/ko/power-local-llm/foundry-local-review): 여러 언어 SDK를 갖춘 Microsoft의 온디바이스 런타임",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review): 모델 라이브러리가 크고 특정 칩 제조사에 묶이지 않는 범용 런타임",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
