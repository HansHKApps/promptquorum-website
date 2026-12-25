// WebLLM Review: in-browser LLM inference with WebGPU (MLC)
// Sources read 2026-12-25; no hands-on testing. No pictures (owner rule 2026-12-25). No founder badge.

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
    "theme": "Overview & Reference",
    "originalSource": "https://webllm.mlc.ai",
    "nugget": {
      "angle": "first-run downloads and integrity",
      "fact": "Model weights come from Hugging Face and model libraries from GitHub on first use; integrity hashes are optional and the prebuilt model records set none.",
      "sourceUrl": "https://github.com/mlc-ai/web-llm/blob/main/src/config.ts",
      "readDate": "2026-12-25"
    },
    "title": "WebLLM Needs WebGPU: What It Downloads on the First Run",
    "seoTitle": "WebLLM Needs WebGPU: What It Downloads on First Run",
    "intro": "WebLLM is an open-source JavaScript library from the MLC project that runs language models inside a web browser using WebGPU. Release 0.2.89 is dated 17 November 2026. This review rests on the project website, documentation, README and model configuration; PromptQuorum has not run or tested WebLLM.",
    "metaDescription": "WebLLM review: run language models in the browser with WebGPU. What downloads on first use, the graphics memory it needs and what stays local.",
    "twitterDescription": "WebLLM review: LLMs in the browser with WebGPU. Check the first-run downloads and graphics memory before you ship it.",
    "audience": "Web developers who want to add a model to a site or extension without running an inference server.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WebLLM review",
    "targetKeywords": [
      "WebLLM review",
      "WebLLM install",
      "LLM in browser",
      "WebGPU LLM",
      "WebLLM models",
      "WebLLM offline"
    ],
    "current_models_mentioned": [
      "Llama",
      "Phi",
      "Gemma",
      "Qwen",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "WebGPU"
    ],
    "leadAnswerBlock": "**WebLLM runs language models directly in the browser with WebGPU, without an inference server.** **On first use it downloads model weights and libraries, so plan for bandwidth, storage and graphics memory.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does WebLLM need a server?",
        "answer": "Not for inference. The model runs in the browser. Your page is still served from somewhere, and the model files are downloaded from external hosts on first use.",
        "bullets": [
          "Runs on WebGPU inside the browser.",
          "Apache-2.0 licence.",
          "OpenAI-style API for developers.",
          "Installs from npm or a CDN."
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
        "label": "Before You Install WebLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is WebLLM?",
        "anchor": "what-is-webllm"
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
        "label": "Features Confirmed by the Sources",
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
            "text": "WebLLM is a JavaScript library that runs large language models in a web browser using the computer's graphics chip."
          },
          {
            "type": "plain-terms",
            "text": "A developer adds it to a web page, the visitor's browser downloads a model once, and answers are generated on that device."
          }
        ],
        "items": [
          "Latest release: 0.2.89, dated 17 November 2026, last commit on 12 December 2026, so no stale-project warning applies.",
          "Price: free under the Apache-2.0 licence.",
          "Hardware: needs a browser and graphics chip with WebGPU support.",
          "Memory: the prebuilt configuration lists estimates from about 0.24 GB to about 31 GB of graphics memory per model.",
          "It is a library for developers; a separate demo chat site exists."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on project sources read on 25 December 2026. PromptQuorum has not run or tested WebLLM."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install WebLLM",
        "content": "**The cost of running in the browser lands on your visitor's device and connection.**",
        "items": [
          "Not said up front: weights are fetched from Hugging Face and compiled model libraries from GitHub on first use, so those hosts see the request.",
          "Known limit: the prebuilt model records set no integrity hashes. The library supports them, but you have to add them in your own configuration.",
          "Be careful: a large model can exceed the graphics memory of an ordinary laptop or phone.",
          "Alternatives: [MLC LLM](/power-local-llm/mlc-llm-explained) for native apps, [llama.cpp](/power-local-llm/llama-cpp-explained) or [Ollama](/power-local-llm/ollama-review) for a local server.",
          "What this page adds: the download sources and memory figures in one place."
        ],
        "note": "This page is not a security audit."
      },
      "overview": {
        "id": "what-is-webllm",
        "title": "What Is WebLLM?",
        "content": [
          "**WebLLM brings model inference into the page itself.** The README lists streaming, JSON mode and function calling marked as work in progress, plus Web Worker and Service Worker support.",
          "It is published at [mlc-ai/web-llm](https://github.com/mlc-ai/web-llm), with a website at [webllm.mlc.ai](https://webllm.mlc.ai) and a [model list](https://webllm.mlc.ai/models/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The README offers a package manager or a CDN import.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "npm",
            "How to get it": "`npm install @mlc-ai/web-llm`"
          },
          {
            "Option": "CDN",
            "How to get it": "`https://esm.run/@mlc-ai/web-llm`"
          },
          {
            "Option": "Try it first",
            "How to get it": "The [demo chat](https://chat.webllm.ai/) runs in a WebGPU browser"
          },
          {
            "Option": "Website",
            "How to get it": "[webllm.mlc.ai](https://webllm.mlc.ai)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/mlc-ai/web-llm)"
          }
        ],
        "note": "Read the [documentation](https://webllm.mlc.ai/docs/) before choosing a model."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Requirements depend on the browser and the model you pick.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Browser",
            "What the sources say": "WebGPU support"
          },
          {
            "Item": "Graphics memory",
            "What the sources say": "About 0.24 GB to 31 GB by the prebuilt estimates"
          },
          {
            "Item": "First run",
            "What the sources say": "A network connection to download the model"
          },
          {
            "Item": "Skills",
            "What the sources say": "JavaScript or TypeScript"
          }
        ],
        "note": "The memory values are configuration estimates, not measurements."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The points below come from the project's documentation and were not tested.**"
        ],
        "items": [
          "**OpenAI-style API.** Chat completions with streaming.",
          "**Built-in models.** Llama, Phi, Gemma, Mistral, Qwen and others.",
          "**Custom models.** Models converted to the MLC format.",
          "**Cache options.** Cache API by default, or IndexedDB or the origin private file system.",
          "**Workers.** Run generation off the main thread in Web or Service Workers.",
          "**Extensions.** Example Chrome extensions are included."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Prompts are processed in the browser.** The project describes inference without server-side processing.",
          "Downloads are separate: model files and libraries come from external hosts. Your own page can also send data elsewhere, which the library does not control."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are project statements; PromptQuorum did not inspect network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Web developers** adding private chat or text features.",
          "**Extension builders** who want a model inside the browser.",
          "**Teams** who prefer not to operate inference servers."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed.** No performance figures were measured.",
          "**Browser coverage.** WebGPU support on particular devices was not checked.",
          "**Offline use.** Behaviour after caching was not tested."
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
            "App": "[MLC LLM](/power-local-llm/mlc-llm-explained)",
            "Platforms": "Phones, desktop, servers",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Native deployment from the same project family"
          },
          {
            "App": "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Portable C++ engine you run on your machine"
          },
          {
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Local model server with a simple command line"
          }
        ],
        "note": "None of these was tested against WebLLM."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is WebLLM free?",
            "a": "Yes. The code is under the Apache-2.0 licence. Each model has its own licence."
          },
          {
            "q": "Which models work?",
            "a": "The built-in list includes Llama, Phi, Gemma, Mistral and Qwen models, and custom MLC-format models can be added."
          },
          {
            "q": "Where are models stored?",
            "a": "In browser storage: the Cache API by default, with IndexedDB and other options."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "WebLLM suits developers who want a model running inside the browser and can tell visitors about the first download and hardware needs. Check model licences and add integrity hashes if you need them. PromptQuorum ran no tests."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[WebLLM website](https://webllm.mlc.ai) — read on 25 December 2026",
          "[WebLLM documentation](https://webllm.mlc.ai/docs/) — read on 25 December 2026",
          "[WebLLM README](https://github.com/mlc-ai/web-llm/blob/main/README.md) — read on 25 December 2026",
          "[Model list](https://webllm.mlc.ai/models/) — read on 25 December 2026",
          "[Prebuilt model configuration](https://github.com/mlc-ai/web-llm/blob/main/src/config.ts) — read on 25 December 2026",
          "[Release v0.2.89](https://github.com/mlc-ai/web-llm/releases/tag/v0.2.89) — read on 25 December 2026",
          "[Demo chat](https://chat.webllm.ai/) — read on 25 December 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[MLC LLM Review](/power-local-llm/mlc-llm-explained) — Native deployment from the same project family",
          "[llama.cpp Review](/power-local-llm/llama-cpp-explained) — Portable C++ engine you run on your machine",
          "[Ollama Review](/power-local-llm/ollama-review) — Local model server with a simple command line",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "WebLLM Needs WebGPU: What It Downloads on First Run",
      "description": "WebLLM review: run language models in the browser with WebGPU. What downloads on first use, the graphics memory it needs and what stays local.",
      "url": "https://www.promptquorum.com/power-local-llm/webllm-review",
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
        "audienceType": "Web developers who want to add a model to a site or extension without running an inference server."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "WebLLM"
        },
        {
          "@type": "Thing",
          "name": "WebGPU"
        },
        {
          "@type": "Thing",
          "name": "In-browser inference"
        },
        {
          "@type": "Thing",
          "name": "JavaScript library"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/webllm-review"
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
          "name": "WebLLM Review",
          "item": "https://www.promptquorum.com/power-local-llm/webllm-review"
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
    "title": "WebLLM braucht WebGPU: die Downloads beim ersten Start",
    "seoTitle": "WebLLM braucht WebGPU: Downloads beim ersten Start",
    "intro": "WebLLM ist eine Open-Source-JavaScript-Bibliothek des MLC-Projekts, die Sprachmodelle mit WebGPU direkt im Browser ausführt. Version 0.2.89 ist vom 17. November 2026. Grundlage sind Website, Dokumentation, README und Modellkonfiguration; PromptQuorum hat WebLLM nicht ausgeführt oder getestet.",
    "metaDescription": "WebLLM-Rezension: Sprachmodelle mit WebGPU im Browser ausführen. Was beim ersten Start geladen wird, der nötige Grafikspeicher und was lokal bleibt.",
    "twitterDescription": "WebLLM-Rezension: LLMs im Browser mit WebGPU. Erst-Downloads und Grafikspeicher vor dem Einsatz prüfen.",
    "audience": "Webentwickler, die ein Modell in eine Website oder Erweiterung einbauen wollen, ohne einen Inferenzserver zu betreiben.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WebLLM Rezension",
    "targetKeywords": [
      "WebLLM Rezension",
      "WebLLM installieren",
      "LLM im Browser",
      "WebGPU LLM",
      "WebLLM Modelle",
      "WebLLM offline"
    ],
    "current_models_mentioned": [
      "Llama",
      "Phi",
      "Gemma",
      "Qwen",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "WebGPU"
    ],
    "leadAnswerBlock": "**WebLLM führt Sprachmodelle mit WebGPU direkt im Browser aus, ohne Inferenzserver.** **Beim ersten Start werden Gewichte und Bibliotheken geladen; planen Sie Bandbreite, Speicher und Grafikspeicher ein.**",
    "quickAnswerTop": {
      "de": {
        "question": "Braucht WebLLM einen Server?",
        "answer": "Für die Inferenz nicht. Das Modell läuft im Browser. Ihre Seite muss trotzdem ausgeliefert werden, und die Modelldateien kommen beim ersten Start von externen Hosts.",
        "bullets": [
          "Läuft mit WebGPU im Browser.",
          "Lizenz Apache-2.0.",
          "OpenAI-artige API für Entwickler.",
          "Installation über npm oder CDN."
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
        "label": "Bevor Sie WebLLM installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist WebLLM?",
        "anchor": "what-is-webllm"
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
        "label": "Von den Quellen belegte Funktionen",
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
            "text": "WebLLM ist eine JavaScript-Bibliothek, die große Sprachmodelle mit dem Grafikchip des Computers im Browser ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Entwickler binden sie in eine Webseite ein, der Browser lädt einmal ein Modell, und die Antworten entstehen auf dem Gerät."
          }
        ],
        "items": [
          "Neueste Version 0.2.89 vom 17. November 2026, letzter Commit am 12. Dezember 2026, daher keine Warnung zu veralteten Projekten.",
          "Preis: kostenlos unter Apache-2.0.",
          "Hardware: Browser und Grafikchip mit WebGPU-Unterstützung.",
          "Speicher: Die Konfiguration nennt Schätzwerte von etwa 0,24 GB bis etwa 31 GB Grafikspeicher je Modell.",
          "Es ist eine Bibliothek für Entwickler; eine separate Demo-Chatseite gibt es."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Projektquellen, gelesen am 25. Dezember 2026. PromptQuorum hat WebLLM nicht ausgeführt oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie WebLLM installieren",
        "content": "**Die Kosten der Browser-Ausführung tragen Gerät und Verbindung Ihrer Besucher.**",
        "items": [
          "Nicht vorab gesagt: Gewichte kommen von Hugging Face, kompilierte Modellbibliotheken von GitHub; diese Hosts sehen die Anfrage.",
          "Bekannte Grenze: Die vorbereiteten Modelleinträge setzen keine Integritäts-Hashes. Die Bibliothek unterstützt sie, Sie müssen sie selbst eintragen.",
          "Vorsicht: Ein großes Modell kann den Grafikspeicher eines normalen Laptops oder Telefons übersteigen.",
          "Alternativen: [MLC LLM](/de/power-local-llm/mlc-llm-explained) für native Apps, [llama.cpp](/de/power-local-llm/llama-cpp-explained) oder [Ollama](/de/power-local-llm/ollama-review) für einen lokalen Server.",
          "Was diese Seite ergänzt: Download-Quellen und Speicherwerte an einer Stelle."
        ],
        "note": "Diese Seite ist kein Sicherheitsaudit."
      },
      "overview": {
        "id": "what-is-webllm",
        "title": "Was ist WebLLM?",
        "content": [
          "**WebLLM bringt die Inferenz in die Seite selbst.** Das README nennt Streaming, JSON-Modus, Function Calling (noch in Arbeit) sowie Web Worker und Service Worker.",
          "Veröffentlicht unter [mlc-ai/web-llm](https://github.com/mlc-ai/web-llm), Website [webllm.mlc.ai](https://webllm.mlc.ai) und [Modellliste](https://webllm.mlc.ai/models/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Das README bietet Paketmanager oder CDN-Import.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "npm",
            "So erhalten Sie es": "`npm install @mlc-ai/web-llm`"
          },
          {
            "Option": "CDN",
            "So erhalten Sie es": "`https://esm.run/@mlc-ai/web-llm`"
          },
          {
            "Option": "Erst ausprobieren",
            "So erhalten Sie es": "Der [Demo-Chat](https://chat.webllm.ai/) läuft in einem WebGPU-Browser"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[webllm.mlc.ai](https://webllm.mlc.ai)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/mlc-ai/web-llm)"
          }
        ],
        "note": "Lesen Sie vor der Modellwahl die [Dokumentation](https://webllm.mlc.ai/docs/)."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Die Anforderungen hängen von Browser und Modell ab.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Browser",
            "Was die Quellen sagen": "WebGPU-Unterstützung"
          },
          {
            "Punkt": "Grafikspeicher",
            "Was die Quellen sagen": "Etwa 0,24 GB bis 31 GB laut Konfiguration"
          },
          {
            "Punkt": "Erster Start",
            "Was die Quellen sagen": "Netzverbindung für den Modell-Download"
          },
          {
            "Punkt": "Kenntnisse",
            "Was die Quellen sagen": "JavaScript oder TypeScript"
          }
        ],
        "note": "Die Speicherwerte sind Schätzungen aus der Konfiguration, keine Messungen."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen belegte Funktionen",
        "content": [
          "**Die folgenden Punkte stammen aus der Projektdokumentation und wurden nicht getestet.**"
        ],
        "items": [
          "**OpenAI-artige API.** Chat Completions mit Streaming.",
          "**Eingebaute Modelle.** Llama, Phi, Gemma, Mistral, Qwen und weitere.",
          "**Eigene Modelle.** Ins MLC-Format konvertiert.",
          "**Cache-Optionen.** Standardmäßig Cache API, alternativ IndexedDB oder Origin Private File System.",
          "**Worker.** Generierung außerhalb des Haupt-Threads.",
          "**Erweiterungen.** Beispiele für Chrome-Erweiterungen liegen bei."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Prompts werden im Browser verarbeitet.** Das Projekt beschreibt Inferenz ohne serverseitige Verarbeitung.",
          "Downloads sind getrennt zu sehen: Modelldateien und Bibliotheken kommen von externen Hosts. Ihre eigene Seite kann zudem Daten weitergeben, was die Bibliothek nicht kontrolliert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts; PromptQuorum hat den Netzwerkverkehr nicht geprüft."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Webentwickler** mit Chat- oder Textfunktionen, die lokal bleiben sollen.",
          "**Erweiterungsentwickler,** die ein Modell im Browser wollen.",
          "**Teams,** die keine Inferenzserver betreiben möchten."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Geschwindigkeit.** Keine Leistungswerte gemessen.",
          "**Browserabdeckung.** WebGPU auf einzelnen Geräten wurde nicht geprüft.",
          "**Offline-Betrieb.** Das Verhalten nach dem Caching wurde nicht getestet."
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
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[MLC LLM](/de/power-local-llm/mlc-llm-explained)",
            "Plattformen": "Phones, desktop, servers",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wesentlicher Unterschied": "Native Bereitstellung aus derselben Projektfamilie"
          },
          {
            "App": "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Portable C++-Engine auf Ihrem Rechner"
          },
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Lokaler Modellserver mit einfacher Kommandozeile"
          }
        ],
        "note": "Keines davon wurde gegen WebLLM getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist WebLLM kostenlos?",
            "a": "Ja. Der Code steht unter Apache-2.0. Jedes Modell hat seine eigene Lizenz."
          },
          {
            "q": "Welche Modelle gehen?",
            "a": "Die eingebaute Liste enthält Llama, Phi, Gemma, Mistral und Qwen; eigene MLC-Modelle sind möglich."
          },
          {
            "q": "Wo liegen die Modelle?",
            "a": "Im Browserspeicher: standardmäßig Cache API, daneben IndexedDB und weitere Optionen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "WebLLM passt zu Entwicklern, die ein Modell im Browser ausführen und Besucher über Erst-Download und Hardwarebedarf informieren können. Prüfen Sie Modelllizenzen und ergänzen Sie bei Bedarf Integritäts-Hashes. PromptQuorum hat nichts getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[WebLLM website](https://webllm.mlc.ai) — gelesen am 25. Dezember 2026",
          "[WebLLM documentation](https://webllm.mlc.ai/docs/) — gelesen am 25. Dezember 2026",
          "[WebLLM README](https://github.com/mlc-ai/web-llm/blob/main/README.md) — gelesen am 25. Dezember 2026",
          "[Model list](https://webllm.mlc.ai/models/) — gelesen am 25. Dezember 2026",
          "[Prebuilt model configuration](https://github.com/mlc-ai/web-llm/blob/main/src/config.ts) — gelesen am 25. Dezember 2026",
          "[Release v0.2.89](https://github.com/mlc-ai/web-llm/releases/tag/v0.2.89) — gelesen am 25. Dezember 2026",
          "[Demo chat](https://chat.webllm.ai/) — gelesen am 25. Dezember 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[MLC LLM Rezension](/de/power-local-llm/mlc-llm-explained) — Native Bereitstellung aus derselben Projektfamilie",
          "[llama.cpp Rezension](/de/power-local-llm/llama-cpp-explained) — Portable C++-Engine auf Ihrem Rechner",
          "[Ollama Rezension](/de/power-local-llm/ollama-review) — Lokaler Modellserver mit einfacher Kommandozeile",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick."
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
    "title": "WebLLM exige WebGPU: qué descarga en el primer arranque",
    "seoTitle": "WebLLM exige WebGPU: qué descarga al primer arranque",
    "intro": "WebLLM es una biblioteca JavaScript de código abierto del proyecto MLC que ejecuta modelos de lenguaje dentro del navegador con WebGPU. La versión 0.2.89 es del 17 de noviembre de 2026. Se basa en la web, la documentación, el README y la configuración de modelos; PromptQuorum no lo ha ejecutado ni probado.",
    "metaDescription": "Análisis de WebLLM: modelos de lenguaje en el navegador con WebGPU. Qué descarga la primera vez, la memoria gráfica necesaria y qué queda local.",
    "twitterDescription": "WebLLM: LLM en el navegador con WebGPU. Revisa las descargas iniciales y la memoria gráfica antes de publicarlo.",
    "audience": "Desarrolladores web que quieren añadir un modelo a un sitio o extensión sin mantener un servidor de inferencia.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WebLLM análisis",
    "targetKeywords": [
      "WebLLM análisis",
      "instalar WebLLM",
      "LLM en el navegador",
      "WebGPU LLM",
      "modelos WebLLM",
      "WebLLM sin conexión"
    ],
    "current_models_mentioned": [
      "Llama",
      "Phi",
      "Gemma",
      "Qwen",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "WebGPU"
    ],
    "leadAnswerBlock": "**WebLLM ejecuta modelos de lenguaje directamente en el navegador con WebGPU, sin servidor de inferencia.** **En el primer uso descarga pesos y bibliotecas: prevé ancho de banda, almacenamiento y memoria gráfica.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿WebLLM necesita un servidor?",
        "answer": "Para la inferencia no. El modelo corre en el navegador. Tu página se sigue sirviendo desde algún sitio y los archivos del modelo se descargan de terceros la primera vez.",
        "bullets": [
          "Usa WebGPU dentro del navegador.",
          "Licencia Apache-2.0.",
          "API de estilo OpenAI para desarrolladores.",
          "Se instala desde npm o un CDN."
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
        "label": "Antes de instalar WebLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es WebLLM?",
        "anchor": "what-is-webllm"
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
        "label": "Funciones confirmadas por las fuentes",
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
            "text": "WebLLM es una biblioteca JavaScript que ejecuta grandes modelos de lenguaje en el navegador usando el chip gráfico."
          },
          {
            "type": "plain-terms",
            "text": "El desarrollador la añade a una página, el navegador del visitante descarga un modelo una vez y las respuestas se generan en ese equipo."
          }
        ],
        "items": [
          "Última versión 0.2.89, del 17 de noviembre de 2026, último cambio el 12 de diciembre de 2026: no hay aviso de proyecto parado.",
          "Precio: gratis con licencia Apache-2.0.",
          "Hardware: navegador y chip gráfico compatibles con WebGPU.",
          "Memoria: la configuración estima de unos 0,24 GB a unos 31 GB de memoria gráfica según el modelo.",
          "Es una biblioteca para desarrolladores; existe una web de chat de demostración."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en fuentes del proyecto consultadas el 25 de diciembre de 2026. PromptQuorum no lo ha ejecutado ni probado."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar WebLLM",
        "content": "**El coste de ejecutar en el navegador recae en el equipo y la conexión del visitante.**",
        "items": [
          "No se dice de entrada: los pesos se descargan de Hugging Face y las bibliotecas compiladas de GitHub, que ven la solicitud.",
          "Límite conocido: los modelos preconfigurados no fijan hashes de integridad. La biblioteca los admite, pero debes añadirlos tú.",
          "Precaución: un modelo grande puede superar la memoria gráfica de un portátil o móvil corriente.",
          "Alternativas: [MLC LLM](/es/power-local-llm/mlc-llm-explained) para apps nativas, [llama.cpp](/es/power-local-llm/llama-cpp-explained) u [Ollama](/es/power-local-llm/ollama-review) para un servidor local.",
          "Lo que añade esta página: orígenes de descarga y cifras de memoria juntos."
        ],
        "note": "Esta página no es una auditoría de seguridad."
      },
      "overview": {
        "id": "what-is-webllm",
        "title": "¿Qué es WebLLM?",
        "content": [
          "**WebLLM lleva la inferencia a la propia página.** El README cita streaming, modo JSON, llamadas a funciones (en desarrollo) y Web Workers y Service Workers.",
          "Se publica en [mlc-ai/web-llm](https://github.com/mlc-ai/web-llm), con web en [webllm.mlc.ai](https://webllm.mlc.ai) y [lista de modelos](https://webllm.mlc.ai/models/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**El README ofrece gestor de paquetes o importación desde CDN.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "npm",
            "Cómo obtenerlo": "`npm install @mlc-ai/web-llm`"
          },
          {
            "Opción": "CDN",
            "Cómo obtenerlo": "`https://esm.run/@mlc-ai/web-llm`"
          },
          {
            "Opción": "Probar antes",
            "Cómo obtenerlo": "El [chat de demostración](https://chat.webllm.ai/) funciona en un navegador con WebGPU"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[webllm.mlc.ai](https://webllm.mlc.ai)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/mlc-ai/web-llm)"
          }
        ],
        "note": "Lee la [documentación](https://webllm.mlc.ai/docs/) antes de elegir modelo."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Los requisitos dependen del navegador y del modelo.**"
        ],
        "columns": [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Navegador",
            "Qué dicen las fuentes": "Compatible con WebGPU"
          },
          {
            "Aspecto": "Memoria gráfica",
            "Qué dicen las fuentes": "De 0,24 GB a 31 GB según las estimaciones"
          },
          {
            "Aspecto": "Primer uso",
            "Qué dicen las fuentes": "Conexión para descargar el modelo"
          },
          {
            "Aspecto": "Conocimientos",
            "Qué dicen las fuentes": "JavaScript o TypeScript"
          }
        ],
        "note": "Las cifras de memoria son estimaciones de configuración, no mediciones."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Lo siguiente sale de la documentación y no se ha probado.**"
        ],
        "items": [
          "**API de estilo OpenAI.** Chat completions con streaming.",
          "**Modelos incluidos.** Llama, Phi, Gemma, Mistral, Qwen y otros.",
          "**Modelos propios.** Convertidos al formato MLC.",
          "**Opciones de caché.** Cache API por defecto, o IndexedDB o el sistema de archivos privado del origen.",
          "**Workers.** Generación fuera del hilo principal.",
          "**Extensiones.** Incluye ejemplos para Chrome."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Las peticiones se procesan en el navegador.** El proyecto describe inferencia sin procesamiento en servidor.",
          "Las descargas van aparte: archivos y bibliotecas vienen de hosts externos. Tu propia página también puede enviar datos, y la biblioteca no lo controla."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto; PromptQuorum no inspeccionó el tráfico."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores web** que añadan chat o funciones de texto locales.",
          "**Creadores de extensiones** que quieran un modelo en el navegador.",
          "**Equipos** que prefieran no operar servidores de inferencia."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad.** No se midió rendimiento.",
          "**Compatibilidad.** No se comprobó WebGPU en equipos concretos.",
          "**Sin conexión.** No se probó el comportamiento tras la caché."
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
            "Aplicación": "[MLC LLM](/es/power-local-llm/mlc-llm-explained)",
            "Plataformas": "Phones, desktop, servers",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Despliegue nativo de la misma familia"
          },
          {
            "Aplicación": "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Motor C++ portable en tu máquina"
          },
          {
            "Aplicación": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Servidor local de modelos con línea de comandos sencilla"
          }
        ],
        "note": "Ninguno se ha probado frente a WebLLM."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿WebLLM es gratis?",
            "a": "Sí. El código tiene licencia Apache-2.0. Cada modelo tiene la suya."
          },
          {
            "q": "¿Qué modelos funcionan?",
            "a": "La lista incluida tiene Llama, Phi, Gemma, Mistral y Qwen, y se pueden añadir modelos en formato MLC."
          },
          {
            "q": "¿Dónde se guardan los modelos?",
            "a": "En el almacenamiento del navegador: Cache API por defecto, con IndexedDB y otras opciones."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "WebLLM encaja con desarrolladores que quieren un modelo dentro del navegador y pueden avisar de la descarga inicial y del hardware. Revisa las licencias de los modelos y añade hashes si los necesitas. PromptQuorum no ha hecho pruebas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[WebLLM website](https://webllm.mlc.ai) — consultado el 25 de diciembre de 2026",
          "[WebLLM documentation](https://webllm.mlc.ai/docs/) — consultado el 25 de diciembre de 2026",
          "[WebLLM README](https://github.com/mlc-ai/web-llm/blob/main/README.md) — consultado el 25 de diciembre de 2026",
          "[Model list](https://webllm.mlc.ai/models/) — consultado el 25 de diciembre de 2026",
          "[Prebuilt model configuration](https://github.com/mlc-ai/web-llm/blob/main/src/config.ts) — consultado el 25 de diciembre de 2026",
          "[Release v0.2.89](https://github.com/mlc-ai/web-llm/releases/tag/v0.2.89) — consultado el 25 de diciembre de 2026",
          "[Demo chat](https://chat.webllm.ai/) — consultado el 25 de diciembre de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[MLC LLM Análisis](/es/power-local-llm/mlc-llm-explained) — Despliegue nativo de la misma familia",
          "[llama.cpp Análisis](/es/power-local-llm/llama-cpp-explained) — Motor C++ portable en tu máquina",
          "[Ollama Análisis](/es/power-local-llm/ollama-review) — Servidor local de modelos con línea de comandos sencilla",
          "[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "WebLLM exige WebGPU : ce qu’il télécharge au départ",
    "seoTitle": "WebLLM exige WebGPU : les téléchargements au départ",
    "intro": "WebLLM est une bibliothèque JavaScript open source du projet MLC qui exécute des modèles de langage dans le navigateur avec WebGPU. La version 0.2.89 date du 17 novembre 2026. Analyse fondée sur le site, la documentation, le README et la configuration des modèles ; PromptQuorum ne l’a ni exécutée ni testée.",
    "metaDescription": "WebLLM : des modèles de langage dans le navigateur avec WebGPU. Téléchargements au premier usage, mémoire graphique requise et ce qui reste local.",
    "twitterDescription": "WebLLM : des LLM dans le navigateur avec WebGPU. Vérifiez les premiers téléchargements et la mémoire graphique.",
    "audience": "Développeurs web voulant intégrer un modèle à un site ou une extension sans exploiter de serveur d’inférence.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WebLLM avis",
    "targetKeywords": [
      "WebLLM avis",
      "installer WebLLM",
      "LLM dans le navigateur",
      "LLM WebGPU",
      "modèles WebLLM",
      "WebLLM hors ligne"
    ],
    "current_models_mentioned": [
      "Llama",
      "Phi",
      "Gemma",
      "Qwen",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "WebGPU"
    ],
    "leadAnswerBlock": "**WebLLM exécute des modèles de langage directement dans le navigateur avec WebGPU, sans serveur d’inférence.** **Au premier usage, il télécharge poids et bibliothèques : prévoyez bande passante, stockage et mémoire graphique.**",
    "quickAnswerTop": {
      "fr": {
        "question": "WebLLM a-t-il besoin d’un serveur ?",
        "answer": "Pas pour l’inférence. Le modèle tourne dans le navigateur. Votre page reste servie depuis un hébergeur et les fichiers du modèle viennent d’hôtes externes au premier usage.",
        "bullets": [
          "Utilise WebGPU dans le navigateur.",
          "Licence Apache-2.0.",
          "API de type OpenAI pour les développeurs.",
          "Installation via npm ou un CDN."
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
        "label": "Avant d’installer WebLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que WebLLM ?",
        "anchor": "what-is-webllm"
      },
      {
        "label": "Se procurer le logiciel",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse-t-il",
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
            "text": "WebLLM est une bibliothèque JavaScript qui exécute de grands modèles de langage dans le navigateur grâce à la puce graphique."
          },
          {
            "type": "plain-terms",
            "text": "Le développeur l’ajoute à une page, le navigateur du visiteur télécharge un modèle une fois et les réponses sont produites sur l’appareil."
          }
        ],
        "items": [
          "Dernière version 0.2.89 du 17 novembre 2026, dernier commit le 12 décembre 2026 : pas d’avertissement de projet à l’arrêt.",
          "Prix : gratuit sous licence Apache-2.0.",
          "Matériel : navigateur et puce graphique compatibles WebGPU.",
          "Mémoire : la configuration estime d’environ 0,24 Go à environ 31 Go de mémoire graphique selon le modèle.",
          "C’est une bibliothèque pour développeurs ; un site de chat de démonstration existe."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sources du projet consultées le 25 décembre 2026. PromptQuorum n’a ni exécuté ni testé WebLLM."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer WebLLM",
        "content": "**Le coût de l’exécution dans le navigateur pèse sur l’appareil et la connexion du visiteur.**",
        "items": [
          "Pas dit d’emblée : les poids viennent de Hugging Face et les bibliothèques compilées de GitHub, qui voient la requête.",
          "Limite connue : les modèles préconfigurés ne fixent pas de hachages d’intégrité. La bibliothèque les prend en charge, mais à vous de les ajouter.",
          "Attention : un grand modèle peut dépasser la mémoire graphique d’un portable ou d’un téléphone courant.",
          "Alternatives : [MLC LLM](/fr/power-local-llm/mlc-llm-explained) pour des applis natives, [llama.cpp](/fr/power-local-llm/llama-cpp-explained) ou [Ollama](/fr/power-local-llm/ollama-review) pour un serveur local.",
          "Ce que cette page ajoute : sources de téléchargement et mémoire réunies."
        ],
        "note": "Cette page n’est pas un audit de sécurité."
      },
      "overview": {
        "id": "what-is-webllm",
        "title": "Qu’est-ce que WebLLM ?",
        "content": [
          "**WebLLM amène l’inférence dans la page elle-même.** Le README cite le streaming, le mode JSON, l’appel de fonctions (en cours), ainsi que les Web Workers et Service Workers.",
          "Publié sur [mlc-ai/web-llm](https://github.com/mlc-ai/web-llm), site [webllm.mlc.ai](https://webllm.mlc.ai) et [liste des modèles](https://webllm.mlc.ai/models/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se procurer le logiciel",
        "content": [
          "**Le README propose un gestionnaire de paquets ou un import CDN.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "npm",
            "Comment l’obtenir": "`npm install @mlc-ai/web-llm`"
          },
          {
            "Option": "CDN",
            "Comment l’obtenir": "`https://esm.run/@mlc-ai/web-llm`"
          },
          {
            "Option": "Essayer d’abord",
            "Comment l’obtenir": "Le [chat de démonstration](https://chat.webllm.ai/) tourne dans un navigateur WebGPU"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[webllm.mlc.ai](https://webllm.mlc.ai)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/mlc-ai/web-llm)"
          }
        ],
        "note": "Lisez la [documentation](https://webllm.mlc.ai/docs/) avant de choisir un modèle."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Les prérequis dépendent du navigateur et du modèle.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Navigateur",
            "Ce que disent les sources": "Compatible WebGPU"
          },
          {
            "Élément": "Mémoire graphique",
            "Ce que disent les sources": "De 0,24 Go à 31 Go selon les estimations"
          },
          {
            "Élément": "Premier usage",
            "Ce que disent les sources": "Connexion pour télécharger le modèle"
          },
          {
            "Élément": "Compétences",
            "Ce que disent les sources": "JavaScript ou TypeScript"
          }
        ],
        "note": "Ces valeurs sont des estimations de configuration, pas des mesures."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent de la documentation et n’ont pas été testés.**"
        ],
        "items": [
          "**API de type OpenAI.** Chat completions avec streaming.",
          "**Modèles intégrés.** Llama, Phi, Gemma, Mistral, Qwen et d’autres.",
          "**Modèles personnalisés.** Convertis au format MLC.",
          "**Options de cache.** Cache API par défaut, ou IndexedDB ou le système de fichiers privé d’origine.",
          "**Workers.** Génération hors du fil principal.",
          "**Extensions.** Exemples pour Chrome fournis."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les requêtes sont traitées dans le navigateur.** Le projet décrit une inférence sans traitement côté serveur.",
          "Les téléchargements sont à part : fichiers et bibliothèques viennent d’hôtes externes. Votre propre page peut aussi transmettre des données, ce que la bibliothèque ne contrôle pas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet ; PromptQuorum n’a pas inspecté le trafic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Développeurs web** ajoutant un chat ou des fonctions de texte locales.",
          "**Créateurs d’extensions** voulant un modèle dans le navigateur.",
          "**Équipes** préférant ne pas exploiter de serveurs d’inférence."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse.** Aucune performance mesurée.",
          "**Compatibilité.** WebGPU non vérifié sur des appareils précis.",
          "**Hors ligne.** Comportement après mise en cache non testé."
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
            "Application": "[MLC LLM](/fr/power-local-llm/mlc-llm-explained)",
            "Plateformes": "Phones, desktop, servers",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Déploiement natif de la même famille"
          },
          {
            "Application": "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Moteur C++ portable sur votre machine"
          },
          {
            "Application": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Serveur de modèles local à ligne de commande simple"
          }
        ],
        "note": "Aucun n’a été testé face à WebLLM."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "WebLLM est-il gratuit ?",
            "a": "Oui. Le code est sous Apache-2.0. Chaque modèle a sa propre licence."
          },
          {
            "q": "Quels modèles fonctionnent ?",
            "a": "La liste intégrée comprend Llama, Phi, Gemma, Mistral et Qwen ; des modèles au format MLC peuvent être ajoutés."
          },
          {
            "q": "Où sont stockés les modèles ?",
            "a": "Dans le stockage du navigateur : Cache API par défaut, avec IndexedDB et d’autres options."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "WebLLM convient aux développeurs qui veulent un modèle dans le navigateur et peuvent informer du premier téléchargement et du matériel requis. Vérifiez les licences des modèles et ajoutez des hachages si besoin. PromptQuorum n’a rien testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[WebLLM website](https://webllm.mlc.ai) — consulté le 25 décembre 2026",
          "[WebLLM documentation](https://webllm.mlc.ai/docs/) — consulté le 25 décembre 2026",
          "[WebLLM README](https://github.com/mlc-ai/web-llm/blob/main/README.md) — consulté le 25 décembre 2026",
          "[Model list](https://webllm.mlc.ai/models/) — consulté le 25 décembre 2026",
          "[Prebuilt model configuration](https://github.com/mlc-ai/web-llm/blob/main/src/config.ts) — consulté le 25 décembre 2026",
          "[Release v0.2.89](https://github.com/mlc-ai/web-llm/releases/tag/v0.2.89) — consulté le 25 décembre 2026",
          "[Demo chat](https://chat.webllm.ai/) — consulté le 25 décembre 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[MLC LLM Test et analyse](/fr/power-local-llm/mlc-llm-explained) — Déploiement natif de la même famille",
          "[llama.cpp Test et analyse](/fr/power-local-llm/llama-cpp-explained) — Moteur C++ portable sur votre machine",
          "[Ollama Test et analyse](/fr/power-local-llm/ollama-review) — Serveur de modèles local à ligne de commande simple",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "WebLLMはWebGPU必須：初回にダウンロードするもの",
    "seoTitle": "WebLLMはWebGPU必須：初回のダウンロード内容",
    "intro": "WebLLMはMLCプロジェクトのオープンソースJavaScriptライブラリで、WebGPUを使いブラウザー内で言語モデルを動かします。バージョン0.2.89は2026年11月17日付です。本稿はサイト、文書、README、モデル設定に基づき、PromptQuorumは実行も検証もしていません。",
    "metaDescription": "WebLLMレビュー：WebGPUでブラウザー内に言語モデルを実行。初回に何を取得するか、必要なグラフィックメモリー、手元に残る処理を整理します。",
    "twitterDescription": "WebLLMレビュー：WebGPUでブラウザー内LLM。初回の取得内容とメモリーを公開前に確認。",
    "audience": "推論サーバーを運用せず、サイトや拡張機能にモデルを組み込みたいWeb開発者です。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WebLLM レビュー",
    "targetKeywords": [
      "WebLLM レビュー",
      "WebLLM インストール",
      "ブラウザー LLM",
      "WebGPU LLM",
      "WebLLM モデル",
      "WebLLM オフライン"
    ],
    "current_models_mentioned": [
      "Llama",
      "Phi",
      "Gemma",
      "Qwen",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "WebGPU"
    ],
    "leadAnswerBlock": "**WebLLMは推論サーバーなしで、WebGPUを使いブラウザー内で言語モデルを動かします。** **初回は重みとライブラリを取得するため、通信量、保存容量、グラフィックメモリーを見込んでください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "WebLLMにサーバーは必要ですか？",
        "answer": "推論には不要です。モデルはブラウザーで動きます。ページはどこかから配信する必要があり、初回はモデルのファイルを外部ホストから取得します。",
        "bullets": [
          "ブラウザー内でWebGPUを使います。",
          "Apache-2.0ライセンスです。",
          "開発者向けのOpenAI風APIです。",
          "npmかCDNで導入します。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "WebLLMをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "WebLLMとは",
        "anchor": "what-is-webllm"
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
        "label": "資料で確認できる機能",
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
        "label": "総評",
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
            "text": "WebLLMはパソコンのグラフィックチップを使いブラウザーで大規模言語モデルを動かすJavaScriptライブラリです。"
          },
          {
            "type": "plain-terms",
            "text": "開発者がページに組み込むと、閲覧者のブラウザーがモデルを一度取得し、その端末で回答を生成します。"
          }
        ],
        "items": [
          "最新版は2026年11月17日の0.2.89で、最終コミットは2026年12月12日で、放置警告はありません。",
          "価格は無料で、Apache-2.0です。",
          "WebGPU対応のブラウザーとグラフィックチップが必要です。",
          "設定上の目安はモデルごとに約0.24GBから約31GBのグラフィックメモリーです。",
          "開発者向けライブラリで、デモのチャットサイトは別にあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した公式資料に基づきます。PromptQuorumはWebLLMを実行していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "WebLLMをインストールする前に",
        "content": "**ブラウザーで動かす負担は、閲覧者の端末と回線にかかります。**",
        "items": [
          "前面に出ない点：重みはHugging Face、コンパイル済みライブラリはGitHubから取得するため、両ホストに要求が届きます。",
          "制限：用意されたモデル設定には整合性ハッシュがありません。機能はあるので自分で追加します。",
          "注意：大きなモデルは一般的なノートPCやスマホのグラフィックメモリーを超えることがあります。",
          "代替：ネイティブアプリなら[MLC LLM](/ja/power-local-llm/mlc-llm-explained)、ローカルサーバーなら[llama.cpp](/ja/power-local-llm/llama-cpp-explained)や[Ollama](/ja/power-local-llm/ollama-review)。",
          "本ページの追加点：取得元とメモリー目安をまとめます。"
        ],
        "note": "本ページはセキュリティ監査ではありません。"
      },
      "overview": {
        "id": "what-is-webllm",
        "title": "WebLLMとは",
        "content": [
          "**WebLLMは推論をページ自体に持ち込みます。** READMEはストリーミング、JSONモード、開発中の関数呼び出し、Web WorkerとService Workerを挙げています。",
          "公開先は[mlc-ai/web-llm](https://github.com/mlc-ai/web-llm)、サイトは[webllm.mlc.ai](https://webllm.mlc.ai)、[モデル一覧](https://webllm.mlc.ai/models/)もあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**READMEはパッケージ管理かCDN読み込みを案内します。**"
        ],
        "columns": [
          "項目",
          "入手先・方法"
        ],
        "rows": [
          {
            "項目": "npm",
            "入手先・方法": "`npm install @mlc-ai/web-llm`"
          },
          {
            "項目": "CDN",
            "入手先・方法": "`https://esm.run/@mlc-ai/web-llm`"
          },
          {
            "項目": "まず試す",
            "入手先・方法": "[デモチャット](https://chat.webllm.ai/)はWebGPU対応ブラウザーで動きます"
          },
          {
            "項目": "公式サイト",
            "入手先・方法": "[webllm.mlc.ai](https://webllm.mlc.ai)"
          },
          {
            "項目": "ソースコード",
            "入手先・方法": "[GitHub](https://github.com/mlc-ai/web-llm)"
          }
        ],
        "note": "モデルを選ぶ前に[文書](https://webllm.mlc.ai/docs/)を読んでください。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**要件はブラウザーと選ぶモデルで変わります。**"
        ],
        "columns": [
          "要件",
          "資料の記載"
        ],
        "rows": [
          {
            "要件": "ブラウザー",
            "資料の記載": "WebGPU対応"
          },
          {
            "要件": "グラフィックメモリー",
            "資料の記載": "設定の目安で約0.24GBから31GB"
          },
          {
            "要件": "初回",
            "資料の記載": "モデル取得のための通信"
          },
          {
            "要件": "知識",
            "資料の記載": "JavaScriptかTypeScript"
          }
        ],
        "note": "メモリー値は設定上の推定で、測定値ではありません。"
      },
      "features": {
        "id": "key-features",
        "title": "資料で確認できる機能",
        "content": [
          "**以下は文書の記載で、動作は未検証です。**"
        ],
        "items": [
          "**OpenAI風API。** ストリーミング対応のチャット補完。",
          "**内蔵モデル。** Llama、Phi、Gemma、Mistral、Qwenなど。",
          "**独自モデル。** MLC形式に変換して利用。",
          "**キャッシュ。** 標準はCache API、IndexedDBやOPFSも選べます。",
          "**ワーカー。** メインスレッド外で生成します。",
          "**拡張機能。** Chrome向けの例があります。",
          "**日本語。** Qwen系など多言語モデルが一覧にあります。日本語版READMEは確認できませんでした。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**入力はブラウザー内で処理されます。** 開発元はサーバー側の処理がない推論と説明します。",
          "取得は別です。ファイルとライブラリは外部ホストから来ます。自分のページがデータを送る場合、ライブラリは制御しません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "開発元の説明であり、通信内容は確認していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**端末内で完結するチャットや文章機能を足す**Web開発者。",
          "**ブラウザー内にモデルを置きたい**拡張機能の作者。",
          "**推論サーバーを運用したくない**チーム。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**速度。** 性能は測定していません。",
          "**対応範囲。** 個別の端末のWebGPU対応は未確認です。",
          "**オフライン。** キャッシュ後の動作は未検証です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[MLC LLM](/ja/power-local-llm/mlc-llm-explained)",
            "プラットフォーム": "Phones, desktop, servers",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "同じ系統のネイティブ向け展開"
          },
          {
            "アプリ": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "プラットフォーム": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "自分の機器で動かすC++エンジン"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "プラットフォーム": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "簡単なコマンドのローカルモデルサーバー"
          }
        ],
        "note": "WebLLMと比較検証したものではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "WebLLMは無料ですか？",
            "a": "はい。コードはApache-2.0です。各モデルには個別のライセンスがあります。"
          },
          {
            "q": "どのモデルが使えますか？",
            "a": "内蔵一覧にLlama、Phi、Gemma、Mistral、Qwenがあり、MLC形式の独自モデルも追加できます。"
          },
          {
            "q": "モデルはどこに保存されますか？",
            "a": "ブラウザーの保存領域です。標準はCache APIで、IndexedDBなども選べます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "WebLLMはブラウザー内でモデルを動かし、初回の取得と必要な性能を利用者に伝えられる開発者に向きます。モデルのライセンスを確認し、必要なら整合性ハッシュを追加してください。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[WebLLM website](https://webllm.mlc.ai) — 2026年12月25日に確認",
          "[WebLLM documentation](https://webllm.mlc.ai/docs/) — 2026年12月25日に確認",
          "[WebLLM README](https://github.com/mlc-ai/web-llm/blob/main/README.md) — 2026年12月25日に確認",
          "[Model list](https://webllm.mlc.ai/models/) — 2026年12月25日に確認",
          "[Prebuilt model configuration](https://github.com/mlc-ai/web-llm/blob/main/src/config.ts) — 2026年12月25日に確認",
          "[Release v0.2.89](https://github.com/mlc-ai/web-llm/releases/tag/v0.2.89) — 2026年12月25日に確認",
          "[Demo chat](https://chat.webllm.ai/) — 2026年12月25日に確認"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[MLC LLM レビュー](/ja/power-local-llm/mlc-llm-explained) — 同じ系統のネイティブ向け展開",
          "[llama.cpp レビュー](/ja/power-local-llm/llama-cpp-explained) — 自分の機器で動かすC++エンジン",
          "[Ollama レビュー](/ja/power-local-llm/ollama-review) — 簡単なコマンドのローカルモデルサーバー",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "WebLLM exige WebGPU: o que baixa na primeira execução",
    "seoTitle": "WebLLM exige WebGPU: o que baixa no primeiro uso",
    "intro": "O WebLLM é uma biblioteca JavaScript de código aberto do projeto MLC que roda modelos de linguagem dentro do navegador com WebGPU. A versão 0.2.89 é de 17 de novembro de 2026. A análise se baseia no site, na documentação, no README e na configuração de modelos; a PromptQuorum não o executou nem testou.",
    "metaDescription": "WebLLM: modelos de linguagem no navegador com WebGPU. O que é baixado no primeiro uso, a memória gráfica necessária e o que fica no aparelho.",
    "twitterDescription": "WebLLM: LLMs no navegador com WebGPU. Confira os downloads iniciais e a memória gráfica antes de publicar.",
    "audience": "Desenvolvedores web que querem colocar um modelo em um site ou extensão sem manter um servidor de inferência.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WebLLM análise",
    "targetKeywords": [
      "WebLLM análise",
      "instalar WebLLM",
      "LLM no navegador",
      "WebGPU LLM",
      "modelos WebLLM",
      "WebLLM offline"
    ],
    "current_models_mentioned": [
      "Llama",
      "Phi",
      "Gemma",
      "Qwen",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "WebGPU"
    ],
    "leadAnswerBlock": "**O WebLLM roda modelos de linguagem direto no navegador com WebGPU, sem servidor de inferência.** **No primeiro uso ele baixa pesos e bibliotecas: planeje banda, armazenamento e memória gráfica.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O WebLLM precisa de servidor?",
        "answer": "Para a inferência, não. O modelo roda no navegador. Sua página ainda é servida de algum lugar e os arquivos do modelo vêm de hosts externos no primeiro uso.",
        "bullets": [
          "Usa WebGPU dentro do navegador.",
          "Licença Apache-2.0.",
          "API no estilo OpenAI para desenvolvedores.",
          "Instala pelo npm ou por CDN."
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
        "label": "Antes de instalar o WebLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o WebLLM?",
        "anchor": "what-is-webllm"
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
        "label": "Recursos confirmados pelas fontes",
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
            "text": "O WebLLM é uma biblioteca JavaScript que roda grandes modelos de linguagem no navegador usando o chip gráfico."
          },
          {
            "type": "plain-terms",
            "text": "O desenvolvedor a adiciona a uma página, o navegador do visitante baixa um modelo uma vez e as respostas são geradas no aparelho."
          }
        ],
        "items": [
          "Versão atual 0.2.89, de 17 de novembro de 2026, último commit em 12 de dezembro de 2026, sem aviso de projeto parado.",
          "Preço: gratuito sob Apache-2.0.",
          "Hardware: navegador e chip gráfico com suporte a WebGPU.",
          "Memória: a configuração estima de cerca de 0,24 GB a cerca de 31 GB de memória gráfica conforme o modelo.",
          "É uma biblioteca para desenvolvedores; há um site de chat de demonstração."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado em fontes do projeto consultadas em 25 de dezembro de 2026. A PromptQuorum não o executou nem testou."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o WebLLM",
        "content": "**O custo de rodar no navegador recai sobre o aparelho e a conexão do visitante.**",
        "items": [
          "Não é dito de cara: os pesos vêm do Hugging Face e as bibliotecas compiladas do GitHub, que veem a solicitação.",
          "Limite conhecido: os modelos pré-configurados não definem hashes de integridade. A biblioteca os aceita, mas você precisa adicioná-los.",
          "Cuidado: um modelo grande pode exceder a memória gráfica de um notebook ou celular comum.",
          "Alternativas: [MLC LLM](/pt/power-local-llm/mlc-llm-explained) para apps nativos, [llama.cpp](/pt/power-local-llm/llama-cpp-explained) ou [Ollama](/pt/power-local-llm/ollama-review) para um servidor local.",
          "O que esta página acrescenta: origens de download e memória juntas."
        ],
        "note": "Esta página não é uma auditoria de segurança."
      },
      "overview": {
        "id": "what-is-webllm",
        "title": "O que é o WebLLM?",
        "content": [
          "**O WebLLM leva a inferência para a própria página.** O README cita streaming, modo JSON, chamada de funções (em andamento), Web Workers e Service Workers.",
          "É publicado em [mlc-ai/web-llm](https://github.com/mlc-ai/web-llm), com site em [webllm.mlc.ai](https://webllm.mlc.ai) e [lista de modelos](https://webllm.mlc.ai/models/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O README oferece gerenciador de pacotes ou importação por CDN.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "npm",
            "Como obter": "`npm install @mlc-ai/web-llm`"
          },
          {
            "Opção": "CDN",
            "Como obter": "`https://esm.run/@mlc-ai/web-llm`"
          },
          {
            "Opção": "Experimente antes",
            "Como obter": "O [chat de demonstração](https://chat.webllm.ai/) roda em navegador com WebGPU"
          },
          {
            "Opção": "Site",
            "Como obter": "[webllm.mlc.ai](https://webllm.mlc.ai)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/mlc-ai/web-llm)"
          }
        ],
        "note": "Leia a [documentação](https://webllm.mlc.ai/docs/) antes de escolher o modelo."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Os requisitos dependem do navegador e do modelo.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Navegador",
            "O que as fontes dizem": "Com suporte a WebGPU"
          },
          {
            "Item": "Memória gráfica",
            "O que as fontes dizem": "De 0,24 GB a 31 GB pelas estimativas"
          },
          {
            "Item": "Primeiro uso",
            "O que as fontes dizem": "Conexão para baixar o modelo"
          },
          {
            "Item": "Conhecimentos",
            "O que as fontes dizem": "JavaScript ou TypeScript"
          }
        ],
        "note": "Os valores de memória são estimativas de configuração, não medições."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os pontos abaixo vêm da documentação e não foram testados.**"
        ],
        "items": [
          "**API no estilo OpenAI.** Chat completions com streaming.",
          "**Modelos incluídos.** Llama, Phi, Gemma, Mistral, Qwen e outros.",
          "**Modelos próprios.** Convertidos para o formato MLC.",
          "**Opções de cache.** Cache API por padrão, ou IndexedDB ou o sistema de arquivos privado da origem.",
          "**Workers.** Geração fora da thread principal.",
          "**Extensões.** Há exemplos para Chrome."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Os pedidos são processados no navegador.** O projeto descreve inferência sem processamento no servidor.",
          "Os downloads são à parte: arquivos e bibliotecas vêm de hosts externos. Sua própria página também pode enviar dados, e a biblioteca não controla isso."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto; a PromptQuorum não inspecionou o tráfego."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores web** que adicionam chat ou funções de texto locais.",
          "**Criadores de extensões** que querem um modelo no navegador.",
          "**Equipes** que preferem não operar servidores de inferência."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade.** Não houve medição de desempenho.",
          "**Compatibilidade.** WebGPU não foi conferido em aparelhos específicos.",
          "**Offline.** O comportamento após o cache não foi testado."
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
            "Aplicativo": "[MLC LLM](/pt/power-local-llm/mlc-llm-explained)",
            "Plataformas": "Phones, desktop, servers",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Implantação nativa da mesma família"
          },
          {
            "Aplicativo": "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Motor C++ portátil na sua máquina"
          },
          {
            "Aplicativo": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Servidor local de modelos com linha de comando simples"
          }
        ],
        "note": "Nenhum foi testado contra o WebLLM."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O WebLLM é gratuito?",
            "a": "Sim. O código está sob Apache-2.0. Cada modelo tem a própria licença."
          },
          {
            "q": "Quais modelos funcionam?",
            "a": "A lista incluída tem Llama, Phi, Gemma, Mistral e Qwen, e é possível adicionar modelos no formato MLC."
          },
          {
            "q": "Onde os modelos ficam?",
            "a": "No armazenamento do navegador: Cache API por padrão, com IndexedDB e outras opções."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O WebLLM serve a desenvolvedores que querem um modelo dentro do navegador e conseguem avisar sobre o download inicial e o hardware. Confira as licenças dos modelos e adicione hashes se precisar. A PromptQuorum não fez testes."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[WebLLM website](https://webllm.mlc.ai) — consultado em 25 de dezembro de 2026",
          "[WebLLM documentation](https://webllm.mlc.ai/docs/) — consultado em 25 de dezembro de 2026",
          "[WebLLM README](https://github.com/mlc-ai/web-llm/blob/main/README.md) — consultado em 25 de dezembro de 2026",
          "[Model list](https://webllm.mlc.ai/models/) — consultado em 25 de dezembro de 2026",
          "[Prebuilt model configuration](https://github.com/mlc-ai/web-llm/blob/main/src/config.ts) — consultado em 25 de dezembro de 2026",
          "[Release v0.2.89](https://github.com/mlc-ai/web-llm/releases/tag/v0.2.89) — consultado em 25 de dezembro de 2026",
          "[Demo chat](https://chat.webllm.ai/) — consultado em 25 de dezembro de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[MLC LLM Análise](/pt/power-local-llm/mlc-llm-explained) — Implantação nativa da mesma família",
          "[llama.cpp Análise](/pt/power-local-llm/llama-cpp-explained) — Motor C++ portátil na sua máquina",
          "[Ollama Análise](/pt/power-local-llm/ollama-review) — Servidor local de modelos com linha de comando simples",
          "[Diretório de software para LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "WebLLM يتطلب WebGPU: ماذا ينزّل عند أول تشغيل",
    "seoTitle": "WebLLM يتطلب WebGPU: ما الذي ينزّله عند أول تشغيل",
    "intro": "WebLLM مكتبة JavaScript مفتوحة المصدر من مشروع MLC تشغّل نماذج اللغة داخل المتصفح بواسطة WebGPU. الإصدار 0.2.89 بتاريخ 17 نوفمبر 2026. تعتمد المراجعة على الموقع والوثائق وREADME وإعدادات النماذج؛ ولم تشغّلها PromptQuorum أو تختبرها.",
    "metaDescription": "مراجعة WebLLM: تشغيل نماذج اللغة في المتصفح عبر WebGPU. ما يُنزَّل عند أول استخدام، والذاكرة الرسومية المطلوبة، وما يبقى على الجهاز.",
    "twitterDescription": "مراجعة WebLLM: نماذج لغوية في المتصفح عبر WebGPU. تحقق من التنزيلات الأولى والذاكرة الرسومية قبل النشر.",
    "audience": "مطورو الويب الراغبون في إضافة نموذج إلى موقع أو إضافة متصفح دون تشغيل خادم استدلال.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة WebLLM",
    "targetKeywords": [
      "مراجعة WebLLM",
      "تثبيت WebLLM",
      "نموذج لغوي في المتصفح",
      "WebGPU LLM",
      "نماذج WebLLM",
      "WebLLM دون اتصال"
    ],
    "current_models_mentioned": [
      "Llama",
      "Phi",
      "Gemma",
      "Qwen",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "WebGPU"
    ],
    "leadAnswerBlock": "**يشغّل WebLLM نماذج اللغة داخل المتصفح مباشرة عبر WebGPU دون خادم استدلال.** **وعند أول استخدام ينزّل الأوزان والمكتبات، فاحسب حساب النطاق والتخزين والذاكرة الرسومية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحتاج WebLLM إلى خادم؟",
        "answer": "ليس للاستدلال، فالنموذج يعمل في المتصفح. لكن صفحتك تُقدَّم من مكان ما، وملفات النموذج تأتي من مضيفين خارجيين عند أول استخدام.",
        "bullets": [
          "يعمل عبر WebGPU داخل المتصفح.",
          "ترخيص Apache-2.0.",
          "واجهة برمجية بأسلوب OpenAI للمطورين.",
          "يُثبَّت عبر npm أو CDN."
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
        "label": "قبل تثبيت WebLLM",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو WebLLM؟",
        "anchor": "what-is-webllm"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات المؤكدة من المصادر",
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
            "text": "WebLLM مكتبة JavaScript تشغّل نماذج لغوية كبيرة في المتصفح باستخدام معالج الرسوميات."
          },
          {
            "type": "plain-terms",
            "text": "يضيفها المطور إلى صفحة، فينزّل متصفح الزائر النموذج مرة واحدة وتُولَّد الإجابات على جهازه."
          }
        ],
        "items": [
          "الإصدار 0.2.89 بتاريخ 17 نوفمبر 2026 وآخر تعديل في 12 ديسمبر 2026، فلا ينطبق تنبيه المشروع المتوقف.",
          "السعر: مجاني بترخيص Apache-2.0.",
          "العتاد: متصفح ومعالج رسوميات يدعمان WebGPU.",
          "الذاكرة: تقدّر الإعدادات ما بين نحو 0.24 ونحو 31 غيغابايت من الذاكرة الرسومية حسب النموذج.",
          "هي مكتبة للمطورين، ويوجد موقع محادثة تجريبي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد على مصادر المشروع المقروءة في 25 ديسمبر 2026. لم تشغّل PromptQuorum المكتبة أو تختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت WebLLM",
        "content": "**تقع كلفة التشغيل في المتصفح على جهاز الزائر واتصاله.**",
        "items": [
          "ما لا يُقال في البداية: الأوزان تأتي من Hugging Face والمكتبات المترجمة من GitHub، فيرى هذان المضيفان الطلب.",
          "قيد معروف: سجلات النماذج الجاهزة لا تحدد تجزئات للتحقق من السلامة. المكتبة تدعمها لكن عليك إضافتها.",
          "انتبه: قد يتجاوز نموذج كبير ذاكرة الرسوميات في حاسوب محمول أو هاتف عادي.",
          "البدائل: [MLC LLM](/ar/power-local-llm/mlc-llm-explained) للتطبيقات الأصلية، أو [llama.cpp](/ar/power-local-llm/llama-cpp-explained) أو [Ollama](/ar/power-local-llm/ollama-review) لخادم محلي.",
          "ما تضيفه هذه الصفحة: مصادر التنزيل وأرقام الذاكرة معًا."
        ],
        "note": "هذه الصفحة ليست تدقيقًا أمنيًا."
      },
      "overview": {
        "id": "what-is-webllm",
        "title": "ما هو WebLLM؟",
        "content": [
          "**ينقل WebLLM الاستدلال إلى الصفحة نفسها.** ويذكر README البث ووضع JSON واستدعاء الدوال (قيد العمل) وWeb Worker وService Worker.",
          "منشورة في [mlc-ai/web-llm](https://github.com/mlc-ai/web-llm)، وموقعها [webllm.mlc.ai](https://webllm.mlc.ai) و[قائمة النماذج](https://webllm.mlc.ai/models/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يقدم README مدير الحزم أو الاستيراد من CDN.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "npm",
            "طريقة الحصول": "`npm install @mlc-ai/web-llm`"
          },
          {
            "الخيار": "CDN",
            "طريقة الحصول": "`https://esm.run/@mlc-ai/web-llm`"
          },
          {
            "الخيار": "جرّب أولًا",
            "طريقة الحصول": "تعمل [المحادثة التجريبية](https://chat.webllm.ai/) في متصفح يدعم WebGPU"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[webllm.mlc.ai](https://webllm.mlc.ai)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/mlc-ai/web-llm)"
          }
        ],
        "note": "اقرأ [الوثائق](https://webllm.mlc.ai/docs/) قبل اختيار النموذج."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تعتمد المتطلبات على المتصفح والنموذج.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "المتصفح",
            "ما تقوله المصادر": "يدعم WebGPU"
          },
          {
            "البند": "الذاكرة الرسومية",
            "ما تقوله المصادر": "من 0.24 إلى 31 غيغابايت حسب التقديرات"
          },
          {
            "البند": "أول استخدام",
            "ما تقوله المصادر": "اتصال لتنزيل النموذج"
          },
          {
            "البند": "المهارات",
            "ما تقوله المصادر": "JavaScript أو TypeScript"
          }
        ],
        "note": "أرقام الذاكرة تقديرات من الإعدادات وليست قياسات."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة من المصادر",
        "content": [
          "**النقاط التالية من الوثائق ولم تُختبر.**"
        ],
        "items": [
          "**واجهة بأسلوب OpenAI.** محادثة مع بث الإجابة.",
          "**نماذج مدمجة.** Llama وPhi وGemma وMistral وQwen وغيرها.",
          "**نماذج مخصصة.** محولة إلى صيغة MLC.",
          "**خيارات التخزين المؤقت.** Cache API افتراضيًا، أو IndexedDB أو نظام الملفات الخاص بالأصل.",
          "**العمال.** التوليد خارج الخيط الرئيسي.",
          "**الإضافات.** أمثلة لإضافات Chrome."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تُعالج الطلبات داخل المتصفح.** يصف المشروع استدلالًا دون معالجة على خادم.",
          "التنزيلات أمر منفصل: الملفات والمكتبات تأتي من مضيفين خارجيين. وقد ترسل صفحتك أنت بيانات، ولا تتحكم المكتبة في ذلك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع، ولم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مطورو الويب** الذين يضيفون محادثة أو ميزات نصية محلية.",
          "**مطورو الإضافات** الراغبون في نموذج داخل المتصفح.",
          "**الفرق** التي لا تريد تشغيل خوادم استدلال."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة.** لم يُقس الأداء.",
          "**التوافق.** لم يُتحقق من WebGPU على أجهزة محددة.",
          "**العمل دون اتصال.** لم يُختبر السلوك بعد التخزين المؤقت."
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
            "التطبيق": "[MLC LLM](/ar/power-local-llm/mlc-llm-explained)",
            "المنصات": "Phones, desktop, servers",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "نشر أصلي من عائلة المشروع نفسها"
          },
          {
            "التطبيق": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "محرك C++ محمول على جهازك"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "خادم نماذج محلي بسطر أوامر بسيط"
          }
        ],
        "note": "لم يُختبر أي منها مقابل WebLLM."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل WebLLM مجانية؟",
            "a": "نعم، الشيفرة بترخيص Apache-2.0، ولكل نموذج ترخيصه."
          },
          {
            "q": "ما النماذج المدعومة؟",
            "a": "تضم القائمة المدمجة Llama وPhi وGemma وMistral وQwen، ويمكن إضافة نماذج بصيغة MLC."
          },
          {
            "q": "أين تُحفظ النماذج؟",
            "a": "في تخزين المتصفح: Cache API افتراضيًا مع IndexedDB وخيارات أخرى."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب WebLLM المطورين الراغبين في تشغيل نموذج داخل المتصفح والقادرين على إبلاغ الزوار بالتنزيل الأول ومتطلبات العتاد. تحقق من تراخيص النماذج وأضف تجزئات السلامة عند الحاجة. لم تُجرِ PromptQuorum أي اختبار."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[WebLLM website](https://webllm.mlc.ai) — اطُّلع عليه في 25 ديسمبر 2026",
          "[WebLLM documentation](https://webllm.mlc.ai/docs/) — اطُّلع عليه في 25 ديسمبر 2026",
          "[WebLLM README](https://github.com/mlc-ai/web-llm/blob/main/README.md) — اطُّلع عليه في 25 ديسمبر 2026",
          "[Model list](https://webllm.mlc.ai/models/) — اطُّلع عليه في 25 ديسمبر 2026",
          "[Prebuilt model configuration](https://github.com/mlc-ai/web-llm/blob/main/src/config.ts) — اطُّلع عليه في 25 ديسمبر 2026",
          "[Release v0.2.89](https://github.com/mlc-ai/web-llm/releases/tag/v0.2.89) — اطُّلع عليه في 25 ديسمبر 2026",
          "[Demo chat](https://chat.webllm.ai/) — اطُّلع عليه في 25 ديسمبر 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[MLC LLM مراجعة](/ar/power-local-llm/mlc-llm-explained) — نشر أصلي من عائلة المشروع نفسها",
          "[llama.cpp مراجعة](/ar/power-local-llm/llama-cpp-explained) — محرك C++ محمول على جهازك",
          "[Ollama مراجعة](/ar/power-local-llm/ollama-review) — خادم نماذج محلي بسطر أوامر بسيط",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "WebLLM 需要 WebGPU：首次运行会下载什么",
    "seoTitle": "WebLLM 需要 WebGPU：首次运行时会下载哪些内容",
    "intro": "WebLLM 是 MLC 项目的开源 JavaScript 库，借助 WebGPU 在浏览器内运行语言模型。0.2.89 版本日期为 2026年11月17日。本文依据项目网站、文档、README 和模型配置撰写；PromptQuorum 没有运行或测试 WebLLM。",
    "metaDescription": "WebLLM 评测：用 WebGPU 在浏览器里运行语言模型。梳理首次使用时下载的内容、所需显存、哪些处理留在本机，以及完整性校验需要自行配置的情况。",
    "twitterDescription": "WebLLM 评测：浏览器内的 LLM。上线前确认首次下载内容与显存要求。",
    "audience": "想在网站或扩展中加入模型、又不想运维推理服务器的网页开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WebLLM 评测",
    "targetKeywords": [
      "WebLLM 评测",
      "WebLLM 安装",
      "浏览器大模型",
      "WebGPU LLM",
      "WebLLM 模型",
      "WebLLM 离线"
    ],
    "current_models_mentioned": [
      "Llama",
      "Phi",
      "Gemma",
      "Qwen",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "WebGPU"
    ],
    "leadAnswerBlock": "**WebLLM 借助 WebGPU 直接在浏览器中运行语言模型，不需要推理服务器。** **首次使用会下载权重和库，请预估流量、存储空间和显存。**",
    "quickAnswerTop": {
      "zh": {
        "question": "WebLLM 需要服务器吗？",
        "answer": "推理不需要，模型在浏览器中运行。网页本身仍要从某处提供，首次使用时模型文件从外部主机下载。",
        "bullets": [
          "在浏览器内使用 WebGPU。",
          "采用 Apache-2.0 许可证。",
          "提供 OpenAI 风格接口。",
          "通过 npm 或 CDN 引入。"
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
        "label": "安装 WebLLM 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "WebLLM 是什么？",
        "anchor": "what-is-webllm"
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
        "label": "资料可确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁用",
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
        "label": "总结",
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
            "text": "WebLLM 是利用电脑图形芯片在浏览器里运行大语言模型的 JavaScript 库。"
          },
          {
            "type": "plain-terms",
            "text": "开发者把它加入网页，访客浏览器下载一次模型，回答在该设备上生成。"
          }
        ],
        "items": [
          "最新版本为 2026年11月17日的 0.2.89，最后一次提交为 2026年12月12日，不触发停滞警告。",
          "价格：Apache-2.0 许可下免费。",
          "硬件：浏览器与图形芯片需支持 WebGPU。",
          "配置估算的显存从约 0.24GB 到约 31GB，视模型而定。",
          "它是给开发者用的库，另有演示聊天网站。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026年12月25日查阅的项目资料。PromptQuorum 未运行或测试 WebLLM。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 WebLLM 之前",
        "content": "**在浏览器中运行的成本落在访客的设备和网络上。**",
        "items": [
          "不易注意：权重从 Hugging Face 下载，编译好的模型库从 GitHub 下载，这两个主机会看到请求。",
          "已知限制：内置模型条目没有设置完整性哈希。库支持该功能，但需要自行添加。",
          "注意：大模型可能超出普通笔记本或手机的显存。",
          "替代选择：原生应用可用 [MLC LLM](/zh/power-local-llm/mlc-llm-explained)，本地服务可用 [llama.cpp](/zh/power-local-llm/llama-cpp-explained) 或 [Ollama](/zh/power-local-llm/ollama-review)。",
          "本页补充：下载来源与显存数字放在一起。"
        ],
        "note": "本页不是安全审计。"
      },
      "overview": {
        "id": "what-is-webllm",
        "title": "WebLLM 是什么？",
        "content": [
          "**WebLLM 把推理放进网页本身。** README 列出流式输出、JSON 模式、开发中的函数调用，以及 Web Worker 与 Service Worker 支持。",
          "发布在 [mlc-ai/web-llm](https://github.com/mlc-ai/web-llm)，网站为 [webllm.mlc.ai](https://webllm.mlc.ai)，另有[模型列表](https://webllm.mlc.ai/models/)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**README 提供包管理器安装或 CDN 引入。**"
        ],
        "columns": [
          "选项",
          "获取途径"
        ],
        "rows": [
          {
            "选项": "npm",
            "获取途径": "`npm install @mlc-ai/web-llm`"
          },
          {
            "选项": "CDN",
            "获取途径": "`https://esm.run/@mlc-ai/web-llm`"
          },
          {
            "选项": "先试用",
            "获取途径": "[演示聊天](https://chat.webllm.ai/)在支持 WebGPU 的浏览器中运行"
          },
          {
            "选项": "官方网站",
            "获取途径": "[webllm.mlc.ai](https://webllm.mlc.ai)"
          },
          {
            "选项": "源代码",
            "获取途径": "[GitHub](https://github.com/mlc-ai/web-llm)"
          }
        ],
        "note": "选模型前请阅读[文档](https://webllm.mlc.ai/docs/)。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**要求取决于浏览器和所选模型。**"
        ],
        "columns": [
          "项目",
          "资料的说法"
        ],
        "rows": [
          {
            "项目": "浏览器",
            "资料的说法": "支持 WebGPU"
          },
          {
            "项目": "显存",
            "资料的说法": "按配置估算约 0.24GB 至 31GB"
          },
          {
            "项目": "首次运行",
            "资料的说法": "需联网下载模型"
          },
          {
            "项目": "技能",
            "资料的说法": "JavaScript 或 TypeScript"
          }
        ],
        "note": "显存数字是配置中的估算值，并非实测。"
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的功能",
        "content": [
          "**以下内容来自文档，未经测试。**"
        ],
        "items": [
          "**OpenAI 风格接口。** 支持流式的聊天补全。",
          "**内置模型。** Llama、Phi、Gemma、Mistral、Qwen 等。",
          "**自定义模型。** 转换为 MLC 格式后使用。",
          "**缓存选项。** 默认 Cache API，也可用 IndexedDB 或源私有文件系统。",
          "**Worker。** 在主线程外生成。",
          "**扩展。** 附带 Chrome 扩展示例。",
          "**中文模型。** README 列出通义千问 Qwen 系列。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**提示词在浏览器中处理。** 项目称推理没有服务器端处理。",
          "下载另当别论：文件和库来自外部主机。你自己的网页也可能传出数据，库无法控制。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目声明，PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁用",
        "items": [
          "**想添加本机聊天或文本功能**的网页开发者。",
          "**想在浏览器内放模型**的扩展开发者。",
          "**不想运维推理服务器**的团队。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**速度。** 未做性能测量。",
          "**兼容性。** 未核实具体设备的 WebGPU 支持。",
          "**离线。** 未测试缓存后的行为。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[MLC LLM](/zh/power-local-llm/mlc-llm-explained)",
            "平台": "Phones, desktop, servers",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "同一项目系列的原生部署"
          },
          {
            "应用": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "在本机运行的可移植 C++ 引擎"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "命令行简单的本地模型服务"
          }
        ],
        "note": "以上均未与 WebLLM 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "WebLLM 免费吗？",
            "a": "免费。代码采用 Apache-2.0，各模型另有许可。"
          },
          {
            "q": "支持哪些模型？",
            "a": "内置列表包含 Llama、Phi、Gemma、Mistral 和 Qwen，也可加入 MLC 格式的自定义模型。"
          },
          {
            "q": "模型存在哪里？",
            "a": "存于浏览器存储：默认 Cache API，也可选 IndexedDB 等。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "总结",
        "content": "WebLLM 适合想让模型在浏览器内运行、并能向访客说明首次下载和硬件需求的开发者。请核对模型许可，有需要时添加完整性哈希。PromptQuorum 没有做任何测试。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[WebLLM website](https://webllm.mlc.ai) — 2026年12月25日查阅",
          "[WebLLM documentation](https://webllm.mlc.ai/docs/) — 2026年12月25日查阅",
          "[WebLLM README](https://github.com/mlc-ai/web-llm/blob/main/README.md) — 2026年12月25日查阅",
          "[Model list](https://webllm.mlc.ai/models/) — 2026年12月25日查阅",
          "[Prebuilt model configuration](https://github.com/mlc-ai/web-llm/blob/main/src/config.ts) — 2026年12月25日查阅",
          "[Release v0.2.89](https://github.com/mlc-ai/web-llm/releases/tag/v0.2.89) — 2026年12月25日查阅",
          "[Demo chat](https://chat.webllm.ai/) — 2026年12月25日查阅"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[MLC LLM 评测](/zh/power-local-llm/mlc-llm-explained) — 同一项目系列的原生部署",
          "[llama.cpp 评测](/zh/power-local-llm/llama-cpp-explained) — 在本机运行的可移植 C++ 引擎",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 命令行简单的本地模型服务",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "WebLLM은 WebGPU 필수: 첫 실행 때 내려받는 것",
    "seoTitle": "WebLLM은 WebGPU 필수: 첫 실행 때 내려받는 항목",
    "intro": "WebLLM은 MLC 프로젝트의 오픈소스 JavaScript 라이브러리로 WebGPU를 사용해 브라우저 안에서 언어 모델을 실행합니다. 버전 0.2.89는 2026년 11월 17일 자입니다. 이 글은 웹사이트, 문서, README, 모델 설정을 바탕으로 하며 PromptQuorum은 실행하거나 테스트하지 않았습니다.",
    "metaDescription": "WebLLM 리뷰: WebGPU로 브라우저에서 언어 모델 실행. 첫 사용 때 내려받는 파일, 필요한 그래픽 메모리, 기기에 남는 처리를 정리합니다.",
    "twitterDescription": "WebLLM 리뷰: WebGPU 기반 브라우저 LLM. 첫 다운로드와 그래픽 메모리를 배포 전에 확인하십시오.",
    "audience": "추론 서버를 운영하지 않고 사이트나 확장 프로그램에 모델을 넣으려는 웹 개발자입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "WebLLM 리뷰",
    "targetKeywords": [
      "WebLLM 리뷰",
      "WebLLM 설치",
      "브라우저 LLM",
      "WebGPU LLM",
      "WebLLM 모델",
      "WebLLM 오프라인"
    ],
    "current_models_mentioned": [
      "Llama",
      "Phi",
      "Gemma",
      "Qwen",
      "Mistral"
    ],
    "current_hardware_mentioned": [
      "WebGPU"
    ],
    "leadAnswerBlock": "**WebLLM은 추론 서버 없이 WebGPU로 브라우저에서 언어 모델을 직접 실행합니다.** **첫 사용 때 가중치와 라이브러리를 내려받으므로 대역폭, 저장 공간, 그래픽 메모리를 고려하십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "WebLLM에 서버가 필요합니까?",
        "answer": "추론에는 필요 없습니다. 모델은 브라우저에서 동작합니다. 페이지는 어딘가에서 제공해야 하고 첫 사용 때 모델 파일은 외부 호스트에서 받습니다.",
        "bullets": [
          "브라우저에서 WebGPU를 사용합니다.",
          "Apache-2.0 라이선스입니다.",
          "OpenAI 방식 API를 제공합니다.",
          "npm 또는 CDN으로 설치합니다."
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
        "label": "WebLLM 설치 전에 확인할 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "WebLLM란 무엇인가",
        "anchor": "what-is-webllm"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "자료로 확인되는 기능",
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
            "text": "WebLLM은 컴퓨터의 그래픽 칩으로 브라우저에서 대형 언어 모델을 실행하는 JavaScript 라이브러리입니다."
          },
          {
            "type": "plain-terms",
            "text": "개발자가 웹 페이지에 넣으면 방문자 브라우저가 모델을 한 번 내려받고 그 기기에서 답을 만듭니다."
          }
        ],
        "items": [
          "최신 버전은 2026년 11월 17일의 0.2.89이며 마지막 커밋은 2026년 12월 12일이어서 방치 경고 대상이 아닙니다.",
          "가격은 Apache-2.0 라이선스 무료입니다.",
          "WebGPU를 지원하는 브라우저와 그래픽 칩이 필요합니다.",
          "설정상 추정치는 모델별로 약 0.24GB에서 약 31GB의 그래픽 메모리입니다.",
          "개발자용 라이브러리이며 데모 채팅 사이트가 따로 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 프로젝트 자료 기준이며 PromptQuorum은 WebLLM을 실행하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "WebLLM 설치 전에 확인할 사항",
        "content": "**브라우저 실행의 부담은 방문자의 기기와 회선이 집니다.**",
        "items": [
          "눈에 띄지 않는 점: 가중치는 Hugging Face, 컴파일된 모델 라이브러리는 GitHub에서 받으므로 해당 호스트가 요청을 봅니다.",
          "알려진 제한: 기본 모델 항목에는 무결성 해시가 없습니다. 라이브러리는 지원하지만 직접 넣어야 합니다.",
          "주의: 큰 모델은 일반 노트북이나 휴대전화의 그래픽 메모리를 넘을 수 있습니다.",
          "대안: 네이티브 앱은 [MLC LLM](/ko/power-local-llm/mlc-llm-explained), 로컬 서버는 [llama.cpp](/ko/power-local-llm/llama-cpp-explained)나 [Ollama](/ko/power-local-llm/ollama-review).",
          "이 글이 더하는 것: 다운로드 출처와 메모리 수치를 한곳에 정리했습니다."
        ],
        "note": "이 글은 보안 감사가 아닙니다."
      },
      "overview": {
        "id": "what-is-webllm",
        "title": "WebLLM란 무엇인가",
        "content": [
          "**WebLLM은 추론을 페이지 안으로 가져옵니다.** README는 스트리밍, JSON 모드, 개발 중인 함수 호출, Web Worker와 Service Worker 지원을 소개합니다.",
          "[mlc-ai/web-llm](https://github.com/mlc-ai/web-llm)에서 공개하며 사이트는 [webllm.mlc.ai](https://webllm.mlc.ai), [모델 목록](https://webllm.mlc.ai/models/)도 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**README는 패키지 관리자 또는 CDN 불러오기를 안내합니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳"
        ],
        "rows": [
          {
            "항목": "npm",
            "받는 곳": "`npm install @mlc-ai/web-llm`"
          },
          {
            "항목": "CDN",
            "받는 곳": "`https://esm.run/@mlc-ai/web-llm`"
          },
          {
            "항목": "먼저 체험",
            "받는 곳": "[데모 채팅](https://chat.webllm.ai/)은 WebGPU 브라우저에서 동작합니다"
          },
          {
            "항목": "공식 웹사이트",
            "받는 곳": "[webllm.mlc.ai](https://webllm.mlc.ai)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[GitHub](https://github.com/mlc-ai/web-llm)"
          }
        ],
        "note": "모델을 고르기 전에 [문서](https://webllm.mlc.ai/docs/)를 읽으십시오."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**요건은 브라우저와 고른 모델에 달려 있습니다.**"
        ],
        "columns": [
          "구분",
          "자료의 설명"
        ],
        "rows": [
          {
            "구분": "브라우저",
            "자료의 설명": "WebGPU 지원"
          },
          {
            "구분": "그래픽 메모리",
            "자료의 설명": "설정 추정치 약 0.24GB~31GB"
          },
          {
            "구분": "첫 실행",
            "자료의 설명": "모델을 받을 네트워크 연결"
          },
          {
            "구분": "기술",
            "자료의 설명": "JavaScript 또는 TypeScript"
          }
        ],
        "note": "메모리 값은 설정상의 추정치이며 측정치가 아닙니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인되는 기능",
        "content": [
          "**다음은 문서 내용이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**OpenAI 방식 API.** 스트리밍 채팅 완성.",
          "**내장 모델.** Llama, Phi, Gemma, Mistral, Qwen 등.",
          "**사용자 모델.** MLC 형식으로 변환해 사용.",
          "**캐시 선택.** 기본은 Cache API이며 IndexedDB나 OPFS도 가능.",
          "**워커.** 메인 스레드 밖에서 생성.",
          "**확장 프로그램.** Chrome 예제가 있습니다.",
          "**한국어.** 다국어 Qwen 계열이 목록에 있으며 한국어판 README는 확인되지 않았습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프롬프트는 브라우저에서 처리됩니다.** 프로젝트는 서버 측 처리 없는 추론이라고 설명합니다.",
          "다운로드는 별개입니다. 파일과 라이브러리는 외부 호스트에서 옵니다. 직접 만든 페이지가 데이터를 보내는 것은 라이브러리가 통제하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 설명이며 PromptQuorum은 트래픽을 확인하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**기기 안에서 처리되는 채팅이나 글 기능을 넣으려는** 웹 개발자.",
          "**브라우저 안에 모델을 두려는** 확장 개발자.",
          "**추론 서버를 운영하고 싶지 않은** 팀."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**속도.** 성능을 측정하지 않았습니다.",
          "**호환성.** 개별 기기의 WebGPU 지원은 확인하지 않았습니다.",
          "**오프라인.** 캐시 후 동작은 테스트하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격／라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[MLC LLM](/ko/power-local-llm/mlc-llm-explained)",
            "플랫폼": "Phones, desktop, servers",
            "가격／라이선스": "무료／Apache-2.0",
            "주요 차이": "같은 계열의 네이티브 배포"
          },
          {
            "앱": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "플랫폼": "Mac, Windows, Linux",
            "가격／라이선스": "무료／MIT",
            "주요 차이": "내 기기에서 돌리는 이식성 C++ 엔진"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격／라이선스": "무료／MIT",
            "주요 차이": "간단한 명령줄의 로컬 모델 서버"
          }
        ],
        "note": "WebLLM과 비교 테스트한 적은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "WebLLM은 무료입니까?",
            "a": "네. 코드는 Apache-2.0이며 모델마다 별도 라이선스가 있습니다."
          },
          {
            "q": "어떤 모델을 쓸 수 있습니까?",
            "a": "내장 목록에 Llama, Phi, Gemma, Mistral, Qwen이 있고 MLC 형식 모델을 추가할 수 있습니다."
          },
          {
            "q": "모델은 어디에 저장됩니까?",
            "a": "브라우저 저장소입니다. 기본은 Cache API이며 IndexedDB 등도 선택할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "WebLLM은 브라우저 안에서 모델을 실행하고 첫 다운로드와 하드웨어 요건을 방문자에게 알릴 수 있는 개발자에게 맞습니다. 모델 라이선스를 확인하고 필요하면 무결성 해시를 추가하십시오. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[WebLLM website](https://webllm.mlc.ai) — 2026년 12월 25일 확인",
          "[WebLLM documentation](https://webllm.mlc.ai/docs/) — 2026년 12월 25일 확인",
          "[WebLLM README](https://github.com/mlc-ai/web-llm/blob/main/README.md) — 2026년 12월 25일 확인",
          "[Model list](https://webllm.mlc.ai/models/) — 2026년 12월 25일 확인",
          "[Prebuilt model configuration](https://github.com/mlc-ai/web-llm/blob/main/src/config.ts) — 2026년 12월 25일 확인",
          "[Release v0.2.89](https://github.com/mlc-ai/web-llm/releases/tag/v0.2.89) — 2026년 12월 25일 확인",
          "[Demo chat](https://chat.webllm.ai/) — 2026년 12월 25일 확인"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[MLC LLM 리뷰](/ko/power-local-llm/mlc-llm-explained) — 같은 계열의 네이티브 배포",
          "[llama.cpp 리뷰](/ko/power-local-llm/llama-cpp-explained) — 내 기기에서 돌리는 이식성 C++ 엔진",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 간단한 명령줄의 로컬 모델 서버",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
