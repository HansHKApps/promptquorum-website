// Paddler review, added 2026-12-25. Facts and sources: docs/name-search-facts/paddler.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "originalSource": "https://paddler.intentee.com",
    "nugget": {
      "angle": "no API key option in the CLI reference",
      "fact": "The command-line reference for v4.1.0 lists no API key, token or TLS option; the multi-machine guide asks for trusted networks or an encrypted tunnel.",
      "sourceUrl": "https://paddler.intentee.com/docs/reference/command-line/",
      "readDate": "2026-12-25"
    },
    "title": "Paddler: Its Command-Line Reference Lists No API Key",
    "seoTitle": "Paddler: Its Command-Line Reference Lists No API Key",
    "intro": "Paddler is an Apache-2.0 LLM server and load balancer from the Polish company Intentee that runs GGUF models on your own CPUs and GPUs with a built-in llama.cpp engine. This review rests on the official website and documentation, the GitHub repository and releases, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "Paddler balances local LLM requests across your own machines. It listens on localhost by default; the docs ask for trusted networks beyond that.",
    "twitterDescription": "Paddler balances local LLM requests across your own machines. It listens on localhost by default; the docs ask for trusted networks beyond that.",
    "audience": "People who want one API in front of several machines running local models and need to plan network security.",
    "readTime": "4 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "paddler review",
    "targetKeywords": [
      "paddler review",
      "paddler llm",
      "paddler load balancer",
      "paddler llama.cpp",
      "paddler install"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "Metal",
      "Vulkan"
    ],
    "leadAnswerBlock": "**Paddler spreads LLM requests across agents that run models on your own hardware.** **Its command-line reference for 4.1.0 lists no API key option, so access control has to come from your network.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is Paddler safe to expose on a network?",
        "answer": "Not on an open one. The listed addresses default to localhost, and the multi-machine guide says to use trusted networks or an encrypted tunnel.",
        "bullets": [
          "Management is where agents and admins connect.",
          "The OpenAI-style service is off until you enable it.",
          "No API key option appears in the CLI reference."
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
        "label": "What Is Paddler?",
        "anchor": "what-is-paddler"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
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
            "text": "Paddler is a single binary that runs a balancer and model-serving agents for a local LLM cluster."
          },
          {
            "type": "plain-terms",
            "text": "One machine takes the requests and others with a CPU or GPU answer them."
          }
        ],
        "items": [
          "Maintenance: the latest release, v4.1.0, is from 19 July 2026, while the code changed last on 25 November 2026, so no stale-project warning applies.",
          "Licence and price: Apache-2.0, free.",
          "Release binaries: Linux x86-64 and Apple silicon macOS.",
          "Desktop app: labelled beta by the project."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, documentation, repository and releases. PromptQuorum did not run Paddler or measure its performance or network behaviour."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Access control.** The [command-line reference](https://paddler.intentee.com/docs/reference/command-line/) lists addresses and CORS origins but no API key or TLS option. CORS limits browsers, not other programs.",
          "**Network.** The [multi-machine guide](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/) says to use trusted networks or an encrypted tunnel and to restrict the management service.",
          "**macOS desktop app.** The [install page](https://paddler.intentee.com/docs/desktop-app/installation/) says macOS will likely block the downloaded binary as coming from an unidentified developer until you allow it.",
          "**Windows.** The v4.1.0 release has no Windows binary."
        ]
      },
      "overview": {
        "id": "what-is-paddler",
        "title": "What Is Paddler?",
        "content": [
          "**A Paddler cluster has two parts: a balancer that receives requests and agents that load a model and generate tokens in slots.** Requests wait in a queue when all slots are busy.",
          "It offers its own inference and management APIs, an optional OpenAI-compatible service that covers a subset of that API, embeddings, function calling, image input, a web admin panel and StatsD metrics."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the binary for your system, or build it from source with Rust and Node.js.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Linux x86-64",
            "How to get it": "`paddler-bin` file from [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "Option": "macOS (Apple silicon)",
            "How to get it": "`paddler-bin-macos-arm` from [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "Option": "CUDA, Vulkan",
            "How to get it": "Build from source"
          },
          {
            "Option": "Price",
            "How to get it": "Free and open source"
          },
          {
            "Option": "Website",
            "How to get it": "[paddler.intentee.com](https://paddler.intentee.com)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/intentee/paddler](https://github.com/intentee/paddler)"
          }
        ],
        "note": "Two terminals are needed for a first test: one for the balancer and one for an agent. The first example downloads a model from Hugging Face; a local GGUF file also works."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Prompts and responses can stay inside your own infrastructure, which is the project’s stated purpose.** You control who reaches the servers and what applications log.",
          "Model downloads go to Hugging Face unless you load a local file. PromptQuorum did not check whether Paddler makes other connections."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Teams with several machines** that want one API in front of them.",
          "**Developers** who want embeddings and chat from GGUF models on their own servers.",
          "**Not for people who want a one-click chat app, or an internet-facing endpoint without their own gateway.**"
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
            "App": "[llama-swap](/power-local-llm/llama-swap-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Swaps your own model servers behind one API on one machine"
          },
          {
            "App": "[exo](/power-local-llm/exo-review)",
            "Platforms": "macOS, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Pools several devices to run larger models"
          },
          {
            "App": "[GPUStack](/power-local-llm/gpustack-review)",
            "Platforms": "Linux, Windows, macOS",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "GPU cluster manager with a model catalogue"
          }
        ],
        "note": "Based on the linked reviews; none was benchmarked against Paddler."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does each agent hold the whole model?",
            "a": "Yes. The website says each agent loads its own copy, so adding machines raises request capacity rather than model size."
          },
          {
            "q": "Can OpenAI clients use it?",
            "a": "Yes, after starting the balancer with the compatibility address; check the endpoint reference, since only a subset is implemented."
          },
          {
            "q": "Are settings kept after a restart?",
            "a": "Not by default: state is held in memory unless you give a file for the state database."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Paddler suits people who already run GGUF models and want a queue and balancing across their own machines. Put your own authentication and encryption in front before anyone outside a trusted network can reach it. For pooling memory across devices to run a bigger model, look at exo."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://paddler.intentee.com)",
          "[Command-line options](https://paddler.intentee.com/docs/reference/command-line/)",
          "[Run on multiple machines](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)",
          "[Connect an OpenAI client](https://paddler.intentee.com/docs/migrating-to-paddler/openai-compatibility/)",
          "[Install the desktop app](https://paddler.intentee.com/docs/desktop-app/installation/)",
          "[GitHub repository and README](https://github.com/intentee/paddler)",
          "[Release v4.1.0](https://github.com/intentee/paddler/releases/tag/v4.1.0)",
          "[Intentee contact details](https://intentee.com/contact-us/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[llama-swap Review](/power-local-llm/llama-swap-review)",
          "[exo Review](/power-local-llm/exo-review)",
          "[GPUStack Review](/power-local-llm/gpustack-review)",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Paddler: Its Command-Line Reference Lists No API Key",
      "description": "Paddler balances local LLM requests across your own machines. It listens on localhost by default; the docs ask for trusted networks beyond that.",
      "url": "https://www.promptquorum.com/power-local-llm/paddler-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Paddler"
        },
        {
          "@type": "Thing",
          "name": "LLM inference server and load balancer"
        }
      ],
      "author": authorPerson(),
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/paddler-review"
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
          "name": "Paddler Review",
          "item": "https://www.promptquorum.com/power-local-llm/paddler-review"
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
    "title": "Paddler: Die CLI-Referenz nennt keinen API-Schlüssel",
    "seoTitle": "Paddler: Die CLI-Referenz nennt keinen API-Schlüssel",
    "intro": "Paddler ist ein LLM-Server und Lastverteiler unter Apache-2.0 der polnischen Firma Intentee, der GGUF-Modelle mit eingebauter llama.cpp-Engine auf Ihren eigenen CPUs und GPUs ausführt. Grundlage sind offizielle Website und Dokumentation, GitHub-Repository und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.",
    "metaDescription": "Paddler verteilt lokale LLM-Anfragen auf eigene Rechner. Standard ist localhost; darüber hinaus verlangt die Dokumentation vertrauenswürdige Netze.",
    "twitterDescription": "Paddler verteilt lokale LLM-Anfragen auf eigene Rechner. Standard ist localhost; darüber hinaus verlangt die Dokumentation vertrauenswürdige Netze.",
    "audience": "Alle, die eine API vor mehrere Rechner mit lokalen Modellen setzen und die Netzwerksicherheit planen müssen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "paddler test",
    "targetKeywords": [
      "paddler test",
      "paddler llm",
      "paddler load balancer",
      "paddler llama.cpp",
      "paddler installieren"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "Metal",
      "Vulkan"
    ],
    "leadAnswerBlock": "**Paddler verteilt LLM-Anfragen auf Agenten, die Modelle auf Ihrer eigenen Hardware ausführen.** **Die Kommandozeilen-Referenz zu 4.1.0 nennt keine API-Schlüssel-Option, die Zugriffskontrolle muss also aus Ihrem Netz kommen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann man Paddler gefahrlos im Netzwerk freigeben?",
        "answer": "Nicht in einem offenen. Die Adressen stehen standardmäßig auf localhost, und die Anleitung für mehrere Rechner verlangt vertrauenswürdige Netze oder einen verschlüsselten Tunnel.",
        "bullets": [
          "Am Management-Dienst melden sich Agenten und Admins an.",
          "Der OpenAI-artige Dienst ist erst nach Aktivierung an.",
          "Die CLI-Referenz führt keine API-Schlüssel-Option auf."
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
        "label": "Was ist Paddler?",
        "anchor": "what-is-paddler"
      },
      {
        "label": "Download und Installation",
        "anchor": "get-it"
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
            "text": "Paddler ist eine einzelne Programmdatei, die Lastverteiler und Modell-Agenten für einen lokalen LLM-Cluster betreibt."
          },
          {
            "type": "plain-terms",
            "text": "Ein Rechner nimmt die Anfragen an, andere mit CPU oder GPU beantworten sie."
          }
        ],
        "items": [
          "Pflege: Das neueste Release v4.1.0 stammt vom 19. Juli 2026, der Code wurde zuletzt am 25. November 2026 geändert, daher gilt keine Veraltungswarnung.",
          "Lizenz und Preis: Apache-2.0, kostenlos.",
          "Release-Binärdateien: Linux x86-64 und macOS auf Apple Silicon.",
          "Desktop-App: vom Projekt als Beta gekennzeichnet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Dokumentation, Repository und Releases. PromptQuorum hat Paddler nicht ausgeführt und weder Leistung noch Netzverkehr gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Zugriffskontrolle.** Die [Kommandozeilen-Referenz](https://paddler.intentee.com/docs/reference/command-line/) führt Adressen und CORS-Ursprünge auf, aber keine Option für API-Schlüssel oder TLS. CORS begrenzt Browser, nicht andere Programme.",
          "**Netzwerk.** Die [Anleitung für mehrere Rechner](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/) verlangt vertrauenswürdige Netze oder einen verschlüsselten Tunnel und einen beschränkten Management-Dienst.",
          "**Desktop-App für macOS.** Laut [Installationsseite](https://paddler.intentee.com/docs/desktop-app/installation/) blockiert macOS wahrscheinlich die geladene Datei als Programm eines nicht verifizierten Entwicklers, bis Sie sie freigeben.",
          "**Windows.** Das Release v4.1.0 enthält keine Windows-Binärdatei."
        ]
      },
      "overview": {
        "id": "what-is-paddler",
        "title": "Was ist Paddler?",
        "content": [
          "**Ein Paddler-Cluster hat zwei Teile: einen Balancer, der Anfragen annimmt, und Agenten, die ein Modell laden und in Slots Tokens erzeugen.** Sind alle Slots belegt, warten Anfragen in einer Warteschlange.",
          "Es gibt eigene Inferenz- und Management-APIs, einen optionalen OpenAI-kompatiblen Dienst für eine Teilmenge dieser API, Embeddings, Funktionsaufrufe, Bildeingaben, ein Web-Admin-Panel und StatsD-Metriken."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": [
          "**Laden Sie die Binärdatei für Ihr System oder bauen Sie sie mit Rust und Node.js aus dem Quellcode.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Linux x86-64",
            "So erhalten Sie es": "`paddler-bin`-Datei aus [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "Option": "macOS (Apple Silicon)",
            "So erhalten Sie es": "`paddler-bin-macos-arm` aus [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "Option": "CUDA, Vulkan",
            "So erhalten Sie es": "Aus dem Quellcode bauen"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos und quelloffen"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[paddler.intentee.com](https://paddler.intentee.com)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/intentee/paddler](https://github.com/intentee/paddler)"
          }
        ],
        "note": "Für den ersten Versuch braucht es zwei Terminals, eines für den Balancer und eines für einen Agenten. Das erste Beispiel lädt ein Modell von Hugging Face; eine lokale GGUF-Datei geht auch."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Prompts und Antworten können in der eigenen Infrastruktur bleiben, das ist der erklärte Zweck des Projekts.** Sie bestimmen, wer die Server erreicht und was Anwendungen protokollieren.",
          "Modell-Downloads gehen an Hugging Face, sofern Sie keine lokale Datei laden. Ob Paddler weitere Verbindungen aufbaut, hat PromptQuorum nicht geprüft."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Teams mit mehreren Rechnern**, die eine gemeinsame API davor wollen.",
          "**Entwickler**, die Embeddings und Chat aus GGUF-Modellen auf eigenen Servern brauchen.",
          "**Nicht für eine Ein-Klick-Chat-App oder einen Endpunkt im Internet ohne eigenes Gateway.**"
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
            "App": "[llama-swap](/de/power-local-llm/llama-swap-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Wechselt eigene Modellserver hinter einer API auf einem Rechner"
          },
          {
            "App": "[exo](/de/power-local-llm/exo-review)",
            "Plattformen": "macOS, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Bündelt mehrere Geräte für größere Modelle"
          },
          {
            "App": "[GPUStack](/de/power-local-llm/gpustack-review)",
            "Plattformen": "Linux, Windows, macOS",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "GPU-Cluster-Verwaltung mit Modellkatalog"
          }
        ],
        "note": "Grundlage sind die verlinkten Artikel; keine der Lösungen wurde gegen Paddler gemessen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Hält jeder Agent das ganze Modell?",
            "a": "Ja. Laut Website lädt jeder Agent seine eigene Kopie; mehr Rechner erhöhen also die Anfragekapazität, nicht die Modellgröße."
          },
          {
            "q": "Können OpenAI-Clients es nutzen?",
            "a": "Ja, wenn der Balancer mit der Kompatibilitätsadresse startet; prüfen Sie die Endpunkt-Referenz, da nur eine Teilmenge umgesetzt ist."
          },
          {
            "q": "Bleiben Einstellungen nach einem Neustart erhalten?",
            "a": "Nicht standardmäßig: Der Zustand liegt im Arbeitsspeicher, solange Sie keine Datei als Zustandsdatenbank angeben."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Paddler passt für alle, die bereits GGUF-Modelle betreiben und Warteschlange und Lastverteilung auf eigenen Rechnern wollen. Setzen Sie eigene Authentifizierung und Verschlüsselung davor, bevor jemand außerhalb eines vertrauenswürdigen Netzes darauf zugreifen kann. Wer für größere Modelle Speicher mehrerer Geräte bündeln will, sollte sich exo ansehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Official site](https://paddler.intentee.com)",
          "[Command-line options](https://paddler.intentee.com/docs/reference/command-line/)",
          "[Run on multiple machines](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)",
          "[Connect an OpenAI client](https://paddler.intentee.com/docs/migrating-to-paddler/openai-compatibility/)",
          "[Install the desktop app](https://paddler.intentee.com/docs/desktop-app/installation/)",
          "[GitHub repository and README](https://github.com/intentee/paddler)",
          "[Release v4.1.0](https://github.com/intentee/paddler/releases/tag/v4.1.0)",
          "[Intentee contact details](https://intentee.com/contact-us/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[llama-swap im Überblick](/de/power-local-llm/llama-swap-review)",
          "[exo im Überblick](/de/power-local-llm/exo-review)",
          "[GPUStack im Überblick](/de/power-local-llm/gpustack-review)",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Paddler: su referencia CLI no incluye clave de API",
    "seoTitle": "Paddler: su referencia CLI no incluye clave de API",
    "intro": "Paddler es un servidor y balanceador de carga de LLM con licencia Apache-2.0, de la empresa polaca Intentee, que ejecuta modelos GGUF en sus propias CPU y GPU con un motor llama.cpp integrado. El análisis se basa en el sitio y la documentación oficiales, el repositorio de GitHub y sus versiones, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Paddler reparte peticiones LLM locales entre sus propias máquinas. Escucha en localhost de serie; fuera de ahí la documentación pide redes fiables.",
    "twitterDescription": "Paddler reparte peticiones LLM locales entre sus propias máquinas. Escucha en localhost de serie; fuera de ahí la documentación pide redes fiables.",
    "audience": "Quienes quieren una sola API delante de varias máquinas con modelos locales y deben planificar la seguridad de la red.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "paddler análisis",
    "targetKeywords": [
      "paddler análisis",
      "paddler llm",
      "paddler balanceador de carga",
      "paddler llama.cpp",
      "instalar paddler"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "Metal",
      "Vulkan"
    ],
    "leadAnswerBlock": "**Paddler reparte peticiones de LLM entre agentes que ejecutan modelos en su propio hardware.** **La referencia de línea de comandos de la 4.1.0 no incluye ninguna opción de clave de API, así que el control de acceso debe venir de su red.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Se puede exponer Paddler en una red con seguridad?",
        "answer": "En una red abierta, no. Las direcciones son localhost de forma predeterminada y la guía de varias máquinas pide redes de confianza o un túnel cifrado.",
        "bullets": [
          "Al servicio de gestión se conectan agentes y administradores.",
          "El servicio tipo OpenAI está apagado hasta activarlo.",
          "La referencia CLI no muestra opción de clave de API."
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
        "label": "¿Qué es Paddler?",
        "anchor": "what-is-paddler"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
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
            "text": "Paddler es un único binario que ejecuta un balanceador y agentes de modelos para un clúster LLM local."
          },
          {
            "type": "plain-terms",
            "text": "Una máquina recibe las peticiones y otras con CPU o GPU las responden."
          }
        ],
        "items": [
          "Mantenimiento: la última versión, v4.1.0, es del 19 de julio de 2026 y el código cambió por última vez el 25 de noviembre de 2026, así que no procede aviso de proyecto abandonado.",
          "Licencia y precio: Apache-2.0, gratuito.",
          "Binarios publicados: Linux x86-64 y macOS con Apple silicon.",
          "App de escritorio: el proyecto la marca como beta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, la documentación, el repositorio y las versiones. PromptQuorum no ejecutó Paddler ni midió su rendimiento o su tráfico."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Control de acceso.** La [referencia de línea de comandos](https://paddler.intentee.com/docs/reference/command-line/) muestra direcciones y orígenes CORS, pero ninguna opción de clave de API o TLS. CORS limita navegadores, no otros programas.",
          "**Red.** La [guía de varias máquinas](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/) pide usar redes de confianza o un túnel cifrado y restringir el servicio de gestión.",
          "**App de escritorio en macOS.** La [página de instalación](https://paddler.intentee.com/docs/desktop-app/installation/) dice que macOS probablemente bloqueará el binario descargado por ser de un desarrollador no identificado hasta que lo permita.",
          "**Windows.** La versión v4.1.0 no trae binario para Windows."
        ]
      },
      "overview": {
        "id": "what-is-paddler",
        "title": "¿Qué es Paddler?",
        "content": [
          "**Un clúster Paddler tiene dos partes: un balanceador que recibe peticiones y agentes que cargan un modelo y generan tokens en ranuras.** Si todas están ocupadas, las peticiones esperan en cola.",
          "Ofrece sus propias API de inferencia y gestión, un servicio opcional compatible con una parte de la API de OpenAI, embeddings, llamadas a funciones, entrada de imágenes, un panel web de administración y métricas StatsD."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descargue el binario de su sistema o compílelo desde el código con Rust y Node.js.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Linux x86-64",
            "Cómo conseguirlo": "archivo `paddler-bin` de [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "Opción": "macOS (Apple silicon)",
            "Cómo conseguirlo": "`paddler-bin-macos-arm` de [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "Opción": "CUDA, Vulkan",
            "Cómo conseguirlo": "Compilar desde el código"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratuito y de código abierto"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[paddler.intentee.com](https://paddler.intentee.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/intentee/paddler](https://github.com/intentee/paddler)"
          }
        ],
        "note": "La primera prueba requiere dos terminales: uno para el balanceador y otro para un agente. El primer ejemplo descarga un modelo de Hugging Face; también sirve un archivo GGUF local."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Las peticiones y respuestas pueden quedarse en su propia infraestructura, que es el propósito declarado del proyecto.** Usted decide quién llega a los servidores y qué registran las aplicaciones.",
          "Las descargas de modelos van a Hugging Face salvo que cargue un archivo local. PromptQuorum no comprobó si Paddler abre otras conexiones."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos con varias máquinas** que quieren una API común delante.",
          "**Desarrolladores** que necesitan embeddings y chat con modelos GGUF en servidores propios.",
          "**No es para quien busca un chat de un clic o un punto de acceso en internet sin su propia pasarela.**"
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
            "App": "[llama-swap](/es/power-local-llm/llama-swap-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Alterna sus propios servidores de modelos tras una API en una máquina"
          },
          {
            "App": "[exo](/es/power-local-llm/exo-review)",
            "Plataformas": "macOS, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Une varios dispositivos para modelos mayores"
          },
          {
            "App": "[GPUStack](/es/power-local-llm/gpustack-review)",
            "Plataformas": "Linux, Windows, macOS",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Gestor de clúster de GPU con catálogo de modelos"
          }
        ],
        "note": "Basado en los análisis enlazados; ninguno se midió frente a Paddler."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cada agente carga el modelo completo?",
            "a": "Sí. Según la web, cada agente carga su copia, así que añadir máquinas aumenta la capacidad de peticiones, no el tamaño del modelo."
          },
          {
            "q": "¿Sirven los clientes de OpenAI?",
            "a": "Sí, si arranca el balanceador con la dirección de compatibilidad; revise la referencia, porque solo hay una parte implementada."
          },
          {
            "q": "¿Se guardan los ajustes al reiniciar?",
            "a": "No de forma predeterminada: el estado está en memoria salvo que indique un archivo como base de datos de estado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Paddler encaja con quien ya usa modelos GGUF y quiere cola y reparto de carga entre sus máquinas. Ponga delante su propia autenticación y cifrado antes de que alguien fuera de una red de confianza pueda llegar. Para sumar memoria de varios dispositivos y ejecutar modelos mayores, mire exo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Official site](https://paddler.intentee.com)",
          "[Command-line options](https://paddler.intentee.com/docs/reference/command-line/)",
          "[Run on multiple machines](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)",
          "[Connect an OpenAI client](https://paddler.intentee.com/docs/migrating-to-paddler/openai-compatibility/)",
          "[Install the desktop app](https://paddler.intentee.com/docs/desktop-app/installation/)",
          "[GitHub repository and README](https://github.com/intentee/paddler)",
          "[Release v4.1.0](https://github.com/intentee/paddler/releases/tag/v4.1.0)",
          "[Intentee contact details](https://intentee.com/contact-us/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de llama-swap](/es/power-local-llm/llama-swap-review)",
          "[Análisis de exo](/es/power-local-llm/exo-review)",
          "[Análisis de GPUStack](/es/power-local-llm/gpustack-review)",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Paddler : sa référence CLI ne liste aucune clé d'API",
    "seoTitle": "Paddler : sa référence CLI ne liste aucune clé d'API",
    "intro": "Paddler est un serveur et répartiteur de charge LLM sous licence Apache-2.0, édité par la société polonaise Intentee, qui exécute des modèles GGUF sur vos CPU et GPU avec un moteur llama.cpp intégré. Cet avis s'appuie sur le site et la documentation officiels, le dépôt GitHub et ses versions, lus le 25 décembre 2026 ; PromptQuorum ne l'a ni installé ni testé.",
    "metaDescription": "Paddler répartit des requêtes LLM locales entre vos machines. Il écoute sur localhost par défaut ; au-delà, la documentation exige des réseaux sûrs.",
    "twitterDescription": "Paddler répartit des requêtes LLM locales entre vos machines. Il écoute sur localhost par défaut ; au-delà, la documentation exige des réseaux sûrs.",
    "audience": "Ceux qui veulent une seule API devant plusieurs machines de modèles locaux et doivent prévoir la sécurité réseau.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "paddler avis",
    "targetKeywords": [
      "paddler avis",
      "paddler llm",
      "paddler répartiteur de charge",
      "paddler llama.cpp",
      "installer paddler"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "Metal",
      "Vulkan"
    ],
    "leadAnswerBlock": "**Paddler répartit les requêtes LLM entre des agents qui exécutent des modèles sur votre matériel.** **La référence en ligne de commande de la 4.1.0 ne liste aucune option de clé d'API : le contrôle d'accès doit venir de votre réseau.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on exposer Paddler sur un réseau sans risque ?",
        "answer": "Pas sur un réseau ouvert. Les adresses sont sur localhost par défaut et le guide multi-machines demande des réseaux de confiance ou un tunnel chiffré.",
        "bullets": [
          "Les agents et administrateurs se connectent au service de gestion.",
          "Le service de type OpenAI reste désactivé tant qu'il n'est pas lancé.",
          "La référence CLI ne montre aucune option de clé d'API."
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
        "label": "Qu'est-ce que Paddler ?",
        "anchor": "what-is-paddler"
      },
      {
        "label": "Obtenir l'outil",
        "anchor": "get-it"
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
            "text": "Paddler est un binaire unique qui fait tourner un répartiteur et des agents de modèles pour un cluster LLM local."
          },
          {
            "type": "plain-terms",
            "text": "Une machine reçoit les demandes, d'autres avec CPU ou GPU y répondent."
          }
        ],
        "items": [
          "Maintenance : la dernière version, v4.1.0, date du 19 juillet 2026 et le code a changé pour la dernière fois le 25 novembre 2026 ; aucun avertissement de projet délaissé ne s'applique.",
          "Licence et prix : Apache-2.0, gratuit.",
          "Binaires publiés : Linux x86-64 et macOS sur Apple silicon.",
          "Application de bureau : signalée en bêta par le projet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D'après le site, la documentation, le dépôt et les versions. PromptQuorum n'a pas exécuté Paddler ni mesuré ses performances ou son trafic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "items": [
          "**Contrôle d'accès.** La [référence en ligne de commande](https://paddler.intentee.com/docs/reference/command-line/) liste des adresses et des origines CORS, mais aucune option de clé d'API ni de TLS. CORS limite les navigateurs, pas les autres programmes.",
          "**Réseau.** Le [guide multi-machines](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/) demande des réseaux de confiance ou un tunnel chiffré et un accès restreint au service de gestion.",
          "**Application macOS.** La [page d'installation](https://paddler.intentee.com/docs/desktop-app/installation/) indique que macOS bloquera probablement le binaire téléchargé, issu d'un développeur non identifié, tant que vous ne l'autorisez pas.",
          "**Windows.** La version v4.1.0 ne fournit aucun binaire Windows."
        ]
      },
      "overview": {
        "id": "what-is-paddler",
        "title": "Qu'est-ce que Paddler ?",
        "content": [
          "**Un cluster Paddler comporte deux éléments : un répartiteur qui reçoit les requêtes et des agents qui chargent un modèle et génèrent des tokens dans des slots.** Quand tous sont occupés, les requêtes patientent en file.",
          "Il propose ses propres API d'inférence et de gestion, un service facultatif compatible avec une partie de l'API OpenAI, des embeddings, l'appel de fonctions, l'entrée d'images, un panneau d'administration web et des métriques StatsD."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l'outil",
        "content": [
          "**Téléchargez le binaire de votre système ou compilez-le avec Rust et Node.js.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Linux x86-64",
            "Comment l'obtenir": "fichier `paddler-bin` sur [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "Option": "macOS (Apple silicon)",
            "Comment l'obtenir": "`paddler-bin-macos-arm` sur [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "Option": "CUDA, Vulkan",
            "Comment l'obtenir": "Compilation à partir du code"
          },
          {
            "Option": "Prix",
            "Comment l'obtenir": "Gratuit et open source"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[paddler.intentee.com](https://paddler.intentee.com)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[github.com/intentee/paddler](https://github.com/intentee/paddler)"
          }
        ],
        "note": "Un premier essai demande deux terminaux : un pour le répartiteur, un pour un agent. Le premier exemple télécharge un modèle depuis Hugging Face ; un fichier GGUF local convient aussi."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les requêtes et réponses peuvent rester dans votre propre infrastructure, c'est le but affiché du projet.** Vous décidez qui atteint les serveurs et ce que les applications journalisent.",
          "Les modèles se téléchargent depuis Hugging Face sauf si vous chargez un fichier local. PromptQuorum n'a pas vérifié d'éventuelles autres connexions."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Équipes disposant de plusieurs machines** voulant une API commune.",
          "**Développeurs** qui ont besoin d’embeddings et de chat avec des modèles GGUF sur leurs serveurs.",
          "**Pas pour qui cherche un chat en un clic ou un point d’accès sur internet sans passerelle propre.**"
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
            "Application": "[llama-swap](/fr/power-local-llm/llama-swap-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Alterne vos serveurs de modèles derrière une API sur une machine"
          },
          {
            "Application": "[exo](/fr/power-local-llm/exo-review)",
            "Plateformes": "macOS, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Met plusieurs appareils en commun pour de plus gros modèles"
          },
          {
            "Application": "[GPUStack](/fr/power-local-llm/gpustack-review)",
            "Plateformes": "Linux, Windows, macOS",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Gestion de cluster GPU avec catalogue de modèles"
          }
        ],
        "note": "D'après les articles liés ; aucune solution n'a été mesurée face à Paddler."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Chaque agent charge-t-il tout le modèle ?",
            "a": "Oui. Selon le site, chaque agent charge sa copie : ajouter des machines augmente le nombre de requêtes traitées, pas la taille du modèle."
          },
          {
            "q": "Les clients OpenAI fonctionnent-ils ?",
            "a": "Oui, si le répartiteur démarre avec l'adresse de compatibilité ; consultez la référence, seule une partie est implémentée."
          },
          {
            "q": "Les réglages survivent-ils au redémarrage ?",
            "a": "Pas par défaut : l'état reste en mémoire sauf si vous indiquez un fichier comme base d'état."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Paddler convient à qui exploite déjà des modèles GGUF et veut file d'attente et répartition entre ses machines. Placez votre propre authentification et chiffrement devant avant qu'un accès hors réseau de confiance soit possible. Pour cumuler la mémoire de plusieurs appareils, voyez exo."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://paddler.intentee.com)",
          "[Command-line options](https://paddler.intentee.com/docs/reference/command-line/)",
          "[Run on multiple machines](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)",
          "[Connect an OpenAI client](https://paddler.intentee.com/docs/migrating-to-paddler/openai-compatibility/)",
          "[Install the desktop app](https://paddler.intentee.com/docs/desktop-app/installation/)",
          "[GitHub repository and README](https://github.com/intentee/paddler)",
          "[Release v4.1.0](https://github.com/intentee/paddler/releases/tag/v4.1.0)",
          "[Intentee contact details](https://intentee.com/contact-us/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur llama-swap](/fr/power-local-llm/llama-swap-review)",
          "[Avis sur exo](/fr/power-local-llm/exo-review)",
          "[Avis sur GPUStack](/fr/power-local-llm/gpustack-review)",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale."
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
    "title": "Paddler: a referência da CLI não traz chave de API",
    "seoTitle": "Paddler: a referência da CLI não traz chave de API",
    "intro": "O Paddler é um servidor e balanceador de carga de LLM sob Apache-2.0, da empresa polonesa Intentee, que roda modelos GGUF nas suas CPUs e GPUs com um motor llama.cpp embutido. Esta análise se baseia no site e na documentação oficiais, no repositório do GitHub e nas versões, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "O Paddler distribui pedidos de LLM locais entre suas máquinas. Por padrão ouve em localhost; além disso, a documentação pede redes confiáveis.",
    "twitterDescription": "O Paddler distribui pedidos de LLM locais entre suas máquinas. Por padrão ouve em localhost; além disso, a documentação pede redes confiáveis.",
    "audience": "Quem quer uma única API na frente de várias máquinas com modelos locais e precisa planejar a segurança da rede.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "paddler análise",
    "targetKeywords": [
      "paddler análise",
      "paddler llm",
      "paddler balanceador de carga",
      "paddler llama.cpp",
      "instalar paddler"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "Metal",
      "Vulkan"
    ],
    "leadAnswerBlock": "**O Paddler distribui pedidos de LLM entre agentes que rodam modelos no seu próprio hardware.** **A referência de linha de comando da 4.1.0 não lista opção de chave de API, então o controle de acesso precisa vir da sua rede.**",
    "quickAnswerTop": {
      "pt": {
        "question": "É seguro expor o Paddler em uma rede?",
        "answer": "Em uma rede aberta, não. Os endereços usam localhost por padrão e o guia de várias máquinas pede redes confiáveis ou um túnel criptografado.",
        "bullets": [
          "Agentes e administradores se conectam ao serviço de gestão.",
          "O serviço no estilo OpenAI fica desligado até ser ativado.",
          "A referência da CLI não mostra opção de chave de API."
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
        "label": "O que é o Paddler?",
        "anchor": "what-is-paddler"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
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
            "text": "O Paddler é um único binário que roda um balanceador e agentes de modelos para um cluster LLM local."
          },
          {
            "type": "plain-terms",
            "text": "Uma máquina recebe os pedidos e outras com CPU ou GPU respondem."
          }
        ],
        "items": [
          "Manutenção: a versão mais recente, v4.1.0, é de 19 de julho de 2026 e o código mudou pela última vez em 25 de novembro de 2026, então não há aviso de projeto parado.",
          "Licença e preço: Apache-2.0, grátis.",
          "Binários publicados: Linux x86-64 e macOS com Apple silicon.",
          "App de desktop: marcado como beta pelo projeto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, documentação, repositório e versões. A PromptQuorum não executou o Paddler nem mediu desempenho ou tráfego."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Controle de acesso.** A [referência de linha de comando](https://paddler.intentee.com/docs/reference/command-line/) lista endereços e origens CORS, mas nenhuma opção de chave de API ou TLS. CORS limita navegadores, não outros programas.",
          "**Rede.** O [guia de várias máquinas](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/) pede redes confiáveis ou um túnel criptografado e restrição ao serviço de gestão.",
          "**App no macOS.** A [página de instalação](https://paddler.intentee.com/docs/desktop-app/installation/) informa que o macOS provavelmente vai bloquear o binário baixado, de um desenvolvedor não identificado, até você permitir.",
          "**Windows.** A versão v4.1.0 não tem binário para Windows."
        ]
      },
      "overview": {
        "id": "what-is-paddler",
        "title": "O que é o Paddler?",
        "content": [
          "**Um cluster Paddler tem duas partes: um balanceador que recebe pedidos e agentes que carregam um modelo e geram tokens em slots.** Com todos ocupados, os pedidos esperam em fila.",
          "Ele oferece APIs próprias de inferência e gestão, um serviço opcional compatível com parte da API da OpenAI, embeddings, chamada de funções, entrada de imagens, painel web de administração e métricas StatsD."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o binário do seu sistema ou compile a partir do código com Rust e Node.js.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Linux x86-64",
            "Como obter": "arquivo `paddler-bin` em [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "Opção": "macOS (Apple silicon)",
            "Como obter": "`paddler-bin-macos-arm` em [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "Opção": "CUDA, Vulkan",
            "Como obter": "Compilar a partir do código"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis e de código aberto"
          },
          {
            "Opção": "Site",
            "Como obter": "[paddler.intentee.com](https://paddler.intentee.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/intentee/paddler](https://github.com/intentee/paddler)"
          }
        ],
        "note": "O primeiro teste usa dois terminais, um para o balanceador e outro para um agente. O primeiro exemplo baixa um modelo do Hugging Face; um arquivo GGUF local também funciona."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Pedidos e respostas podem ficar na sua própria infraestrutura, que é o propósito declarado do projeto.** Você decide quem alcança os servidores e o que os aplicativos registram.",
          "Downloads de modelos vão ao Hugging Face, a não ser que você carregue um arquivo local. A PromptQuorum não verificou outras conexões."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Equipes com várias máquinas** que querem uma API comum.",
          "**Desenvolvedores** que precisam de embeddings e chat com modelos GGUF em servidores próprios.",
          "**Não é para quem busca um chat de um clique ou um endpoint na internet sem gateway próprio.**"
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
            "App": "[llama-swap](/pt/power-local-llm/llama-swap-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Alterna seus servidores de modelos atrás de uma API em uma máquina"
          },
          {
            "App": "[exo](/pt/power-local-llm/exo-review)",
            "Plataformas": "macOS, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Junta vários dispositivos para modelos maiores"
          },
          {
            "App": "[GPUStack](/pt/power-local-llm/gpustack-review)",
            "Plataformas": "Linux, Windows, macOS",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Gerenciador de cluster de GPU com catálogo de modelos"
          }
        ],
        "note": "Com base nas análises ligadas; nenhuma foi medida contra o Paddler."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Cada agente carrega o modelo inteiro?",
            "a": "Sim. Segundo o site, cada agente carrega sua cópia; mais máquinas aumentam a capacidade de pedidos, não o tamanho do modelo."
          },
          {
            "q": "Clientes da OpenAI funcionam?",
            "a": "Sim, se o balanceador iniciar com o endereço de compatibilidade; confira a referência, pois só parte está implementada."
          },
          {
            "q": "As configurações sobrevivem a um reinício?",
            "a": "Não por padrão: o estado fica na memória, a menos que você indique um arquivo como banco de estado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Paddler serve a quem já roda modelos GGUF e quer fila e balanceamento entre as próprias máquinas. Coloque sua autenticação e criptografia na frente antes que alguém fora de uma rede confiável consiga acessar. Para somar memória de vários aparelhos e rodar modelos maiores, veja o exo."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Official site](https://paddler.intentee.com)",
          "[Command-line options](https://paddler.intentee.com/docs/reference/command-line/)",
          "[Run on multiple machines](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)",
          "[Connect an OpenAI client](https://paddler.intentee.com/docs/migrating-to-paddler/openai-compatibility/)",
          "[Install the desktop app](https://paddler.intentee.com/docs/desktop-app/installation/)",
          "[GitHub repository and README](https://github.com/intentee/paddler)",
          "[Release v4.1.0](https://github.com/intentee/paddler/releases/tag/v4.1.0)",
          "[Intentee contact details](https://intentee.com/contact-us/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do llama-swap](/pt/power-local-llm/llama-swap-review)",
          "[Análise do exo](/pt/power-local-llm/exo-review)",
          "[Análise do GPUStack](/pt/power-local-llm/gpustack-review)",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "PaddlerのCLI資料にAPIキー設定はなし",
    "seoTitle": "PaddlerのCLI資料にAPIキー設定はなし",
    "intro": "Paddlerはポーランドの企業Intenteeが公開するApache-2.0のLLMサーバー兼ロードバランサーで、内蔵のllama.cppエンジンによりGGUFモデルを自前のCPUやGPUで動かします。本記事は公式サイトと文書、GitHubリポジトリとリリースを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Paddlerは自分のマシン群にローカルLLMの要求を分散します。初期値はlocalhostで、それ以外は信頼できるネットワークが前提だと公式文書は述べています。",
    "twitterDescription": "Paddlerは自分のマシン群にローカルLLMの要求を分散します。初期値はlocalhostで、それ以外は信頼できるネットワークが前提だと公式文書は述べています。",
    "audience": "複数のローカルモデル用マシンを1つのAPIにまとめたく、ネットワークの安全対策を考える必要がある人向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "paddler レビュー",
    "targetKeywords": [
      "paddler レビュー",
      "paddler llm",
      "paddler ロードバランサー",
      "paddler llama.cpp",
      "paddler インストール"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "Metal",
      "Vulkan"
    ],
    "leadAnswerBlock": "**Paddlerは、自分のハードウェアでモデルを動かすエージェントにLLMの要求を振り分けます。** **4.1.0のコマンドライン資料にAPIキーの設定はなく、アクセス制御はネットワーク側で行う必要があります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Paddlerをネットワークに公開しても安全ですか？",
        "answer": "開放されたネットワークには向きません。アドレスの初期値はlocalhostで、複数台の手順書は信頼できるネットワークか暗号化トンネルを求めています。",
        "bullets": [
          "管理サービスにはエージェントと管理者が接続します。",
          "OpenAI互換サービスは有効にするまで動きません。",
          "CLI資料にAPIキーの設定は見当たりません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Paddlerとは",
        "anchor": "what-is-paddler"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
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
            "text": "Paddlerは、ローカルLLMクラスター用のバランサーとモデル実行エージェントを1つのバイナリで動かします。"
          },
          {
            "type": "plain-terms",
            "text": "1台が要求を受け、CPUやGPUを持つ他のマシンが応答します。"
          }
        ],
        "items": [
          "保守状況：最新リリースv4.1.0は2026年7月19日、コードの最終更新は11月25日で、放置の警告は該当しません。",
          "ライセンスと価格：Apache-2.0、無料。",
          "配布バイナリ：Linux x86-64とApple siliconのmacOS。",
          "デスクトップアプリ：プロジェクトはベータ版としています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、文書、リポジトリ、リリースに基づきます。PromptQuorumは実行も性能や通信の測定もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**アクセス制御。** [コマンドライン資料](https://paddler.intentee.com/docs/reference/command-line/)にはアドレスとCORSの許可元はありますが、APIキーやTLSの設定はありません。CORSが制限するのはブラウザだけです。",
          "**ネットワーク。** [複数台の手順書](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)は、信頼できるネットワークか暗号化トンネルを使い、管理サービスを制限するよう求めています。",
          "**macOSのデスクトップ版。** [インストール手順](https://paddler.intentee.com/docs/desktop-app/installation/)によれば、未確認の開発元として起動が止められる可能性が高く、その場合は手動で許可します。",
          "**Windows。** v4.1.0にWindows用バイナリはありません。"
        ]
      },
      "overview": {
        "id": "what-is-paddler",
        "title": "Paddlerとは",
        "content": [
          "**Paddlerのクラスターは、要求を受けるバランサーと、モデルを読み込みスロットでトークンを生成するエージェントからなります。** 空きがないと要求は待ち行列に入ります。",
          "独自の推論APIと管理API、OpenAI APIの一部に対応する任意の互換サービス、埋め込み、関数呼び出し、画像入力、Web管理画面、StatsD指標を備えます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**環境に合うバイナリを入手するか、RustとNode.jsでソースからビルドします。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Linux x86-64",
            "入手方法": "[GitHub Releases](https://github.com/intentee/paddler/releases/latest)の`paddler-bin`ファイル"
          },
          {
            "項目": "macOS（Apple silicon）",
            "入手方法": "[GitHub Releases](https://github.com/intentee/paddler/releases/latest)の`paddler-bin-macos-arm`"
          },
          {
            "項目": "CUDA、Vulkan",
            "入手方法": "ソースからビルド"
          },
          {
            "項目": "価格",
            "入手方法": "無料・オープンソース"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[paddler.intentee.com](https://paddler.intentee.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/intentee/paddler](https://github.com/intentee/paddler)"
          }
        ],
        "note": "最初の試用にはバランサー用とエージェント用の2つのターミナルが必要です。最初の例はHugging Faceからモデルを取得しますが、手元のGGUFファイルも使えます。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**要求と応答を自社の設備内にとどめられることが、プロジェクトの掲げる目的です。** サーバーに届く相手とアプリの記録内容は自分で決めます。",
          "ローカルファイルを使わなければモデルはHugging Faceから取得します。その他の通信の有無はPromptQuorumでは確認していません。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "複数台を持ち、共通のAPIがほしい**チーム**。",
          "自社サーバーでGGUFモデルの埋め込みとチャットを使いたい**開発者**。",
          "**ワンクリックのチャットアプリや、独自ゲートウェイなしで公開する用途には向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[llama-swap](/ja/power-local-llm/llama-swap-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "1台で自分のモデルサーバーを1つのAPIの裏で切り替え"
          },
          {
            "アプリ": "[exo](/ja/power-local-llm/exo-review)",
            "対応環境": "macOS、Linux",
            "価格 / ライセンス": "無料 / Apache-2.0",
            "主な違い": "複数端末をまとめて大きなモデルを実行"
          },
          {
            "アプリ": "[GPUStack](/ja/power-local-llm/gpustack-review)",
            "対応環境": "Linux、Windows、macOS",
            "価格 / ライセンス": "無料 / Apache-2.0",
            "主な違い": "モデル一覧を持つGPUクラスター管理"
          }
        ],
        "note": "リンク先の記事に基づきます。Paddlerとの性能比較はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "各エージェントはモデル全体を持ちますか？",
            "a": "はい。公式サイトによれば各エージェントが複製を読み込むため、台数を増やすと処理できる要求が増え、モデルは大きくなりません。"
          },
          {
            "q": "OpenAIクライアントは使えますか？",
            "a": "互換用アドレスを指定してバランサーを起動すれば使えます。対応は一部なので仕様を確認してください。"
          },
          {
            "q": "再起動後も設定は残りますか？",
            "a": "初期状態では残りません。状態保存先にファイルを指定しない限り、メモリ上に保持されます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Paddlerは、すでにGGUFモデルを運用し、自分のマシン間で待ち行列と負荷分散をしたい人に向きます。信頼できるネットワークの外から届く前に、認証と暗号化を手前に置いてください。複数端末のメモリを合わせて大きなモデルを動かすならexoが候補です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Official site](https://paddler.intentee.com)",
          "[Command-line options](https://paddler.intentee.com/docs/reference/command-line/)",
          "[Run on multiple machines](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)",
          "[Connect an OpenAI client](https://paddler.intentee.com/docs/migrating-to-paddler/openai-compatibility/)",
          "[Install the desktop app](https://paddler.intentee.com/docs/desktop-app/installation/)",
          "[GitHub repository and README](https://github.com/intentee/paddler)",
          "[Release v4.1.0](https://github.com/intentee/paddler/releases/tag/v4.1.0)",
          "[Intentee contact details](https://intentee.com/contact-us/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[llama-swapレビュー](/ja/power-local-llm/llama-swap-review)",
          "[exoレビュー](/ja/power-local-llm/exo-review)",
          "[GPUStackレビュー](/ja/power-local-llm/gpustack-review)",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "Paddler 命令行参考中没有 API 密钥选项",
    "seoTitle": "Paddler 命令行参考中没有 API 密钥选项",
    "intro": "Paddler 是波兰公司 Intentee 以 Apache-2.0 发布的 LLM 服务器与负载均衡器，内置 llama.cpp 引擎，在你自己的 CPU 和 GPU 上运行 GGUF 模型。本文依据 2026年12月25日查阅的官网与文档、GitHub 仓库及发布版本；PromptQuorum 未安装也未测试。",
    "metaDescription": "Paddler 把本地 LLM 请求分发到你自己的机器上。默认只监听 localhost；超出本机时，官方文档要求使用可信网络或加密隧道，本文说明部署前要注意的事项。",
    "twitterDescription": "Paddler 把本地 LLM 请求分发到你自己的机器上。默认只监听 localhost；超出本机时，官方文档要求使用可信网络或加密隧道，本文说明部署前要注意的事项。",
    "audience": "希望用一个 API 统一多台本地模型机器，并需要规划网络安全的人。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "paddler 评测",
    "targetKeywords": [
      "paddler 评测",
      "paddler llm",
      "paddler 负载均衡",
      "paddler llama.cpp",
      "paddler 安装"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "Metal",
      "Vulkan"
    ],
    "leadAnswerBlock": "**Paddler 把 LLM 请求分配给在你自有硬件上运行模型的代理节点。** **4.1.0 的命令行参考没有列出 API 密钥选项，访问控制需要由你的网络来完成。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Paddler 可以安全地开放到网络上吗？",
        "answer": "不适合开放网络。各地址默认是 localhost，多机部署指南要求使用可信网络或加密隧道。",
        "bullets": [
          "代理节点和管理员连接到管理服务。",
          "OpenAI 风格服务需手动开启。",
          "命令行参考中未见 API 密钥选项。"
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
        "label": "Paddler 是什么？",
        "anchor": "what-is-paddler"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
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
            "text": "Paddler 用一个二进制文件运行本地 LLM 集群的均衡器和模型代理节点。"
          },
          {
            "type": "plain-terms",
            "text": "一台机器接收请求，其他带 CPU 或 GPU 的机器负责回答。"
          }
        ],
        "items": [
          "维护情况：最新发布版 v4.1.0 发布于 2026年7月19日，代码最后更新于 11月25日，不适用停更警告。",
          "许可与价格：Apache-2.0，免费。",
          "发布的二进制：Linux x86-64 和 Apple 芯片 macOS。",
          "桌面应用：项目标注为测试版。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、文档、仓库和发布版本。PromptQuorum 未运行 Paddler，也未测量其性能或网络行为。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**访问控制。** [命令行参考](https://paddler.intentee.com/docs/reference/command-line/)列出了地址和 CORS 来源，但没有 API 密钥或 TLS 选项。CORS 只约束浏览器，不约束其他程序。",
          "**网络。** [多机部署指南](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)要求使用可信网络或加密隧道，并限制管理服务的访问。",
          "**macOS 桌面版。** [安装页面](https://paddler.intentee.com/docs/desktop-app/installation/)说明，macOS 很可能把下载的文件当作身份不明开发者的程序拦截，需手动放行。",
          "**Windows。** v4.1.0 版本没有 Windows 二进制文件。"
        ]
      },
      "overview": {
        "id": "what-is-paddler",
        "title": "Paddler 是什么？",
        "content": [
          "**Paddler 集群由两部分组成：接收请求的均衡器，以及加载模型、在槽位中生成 token 的代理节点。** 槽位全忙时请求进入队列。",
          "它提供自有的推理与管理 API、可选的部分兼容 OpenAI API 的服务、嵌入、函数调用、图像输入、网页管理面板和 StatsD 指标。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**下载适合系统的二进制文件，或用 Rust 和 Node.js 从源码构建。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Linux x86-64",
            "获取方式": "从 [GitHub Releases](https://github.com/intentee/paddler/releases/latest) 下载 `paddler-bin` 文件"
          },
          {
            "项目": "macOS（Apple 芯片）",
            "获取方式": "从 [GitHub Releases](https://github.com/intentee/paddler/releases/latest) 下载 `paddler-bin-macos-arm`"
          },
          {
            "项目": "CUDA、Vulkan",
            "获取方式": "从源码构建"
          },
          {
            "项目": "价格",
            "获取方式": "免费开源"
          },
          {
            "项目": "官方网站",
            "获取方式": "[paddler.intentee.com](https://paddler.intentee.com)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/intentee/paddler](https://github.com/intentee/paddler)"
          }
        ],
        "note": "首次试用需要两个终端：一个运行均衡器，一个运行代理节点。首个示例从 Hugging Face 下载模型，也可使用本地 GGUF 文件。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**请求和回复可以留在你自己的基础设施内，这是项目宣称的目的。** 谁能访问服务器、应用记录什么由你决定。",
          "若不加载本地文件，模型从 Hugging Face 下载。PromptQuorum 未核查是否还有其他连接。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "拥有多台机器、想要统一 API 的**团队**。",
          "需要在自有服务器上用 GGUF 模型做嵌入和对话的**开发者**。",
          "**不适合想要一键聊天应用，或不加自有网关就对公网开放的人。**"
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
            "应用": "[llama-swap](/zh/power-local-llm/llama-swap-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "在单机上把你自己的多个模型服务置于一个 API 之后并按需切换"
          },
          {
            "应用": "[exo](/zh/power-local-llm/exo-review)",
            "平台": "macOS、Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "合并多台设备运行更大的模型"
          },
          {
            "应用": "[GPUStack](/zh/power-local-llm/gpustack-review)",
            "平台": "Linux、Windows、macOS",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "带模型目录的 GPU 集群管理器"
          }
        ],
        "note": "依据链接中的文章；未与 Paddler 做性能对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "每个代理节点都加载完整模型吗？",
            "a": "是。官网称每个节点加载自己的副本，增加机器提升的是请求处理量，而不是模型大小。"
          },
          {
            "q": "OpenAI 客户端能用吗？",
            "a": "能，需用兼容服务地址启动均衡器；只实现了部分接口，请先查阅参考。"
          },
          {
            "q": "重启后设置还在吗？",
            "a": "默认不在：除非指定文件作为状态数据库，状态只保存在内存中。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Paddler 适合已经在运行 GGUF 模型、想在自有机器间排队和分流的人。在可信网络之外可访问之前，请先加上自己的认证和加密。若想合并多台设备的内存运行更大模型，可看 exo。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Official site](https://paddler.intentee.com)",
          "[Command-line options](https://paddler.intentee.com/docs/reference/command-line/)",
          "[Run on multiple machines](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)",
          "[Connect an OpenAI client](https://paddler.intentee.com/docs/migrating-to-paddler/openai-compatibility/)",
          "[Install the desktop app](https://paddler.intentee.com/docs/desktop-app/installation/)",
          "[GitHub repository and README](https://github.com/intentee/paddler)",
          "[Release v4.1.0](https://github.com/intentee/paddler/releases/tag/v4.1.0)",
          "[Intentee contact details](https://intentee.com/contact-us/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[llama-swap 评测解读](/zh/power-local-llm/llama-swap-review)",
          "[exo 评测解读](/zh/power-local-llm/exo-review)",
          "[GPUStack 评测解读](/zh/power-local-llm/gpustack-review)",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "Paddler: مرجع سطر أوامر الخادم لا يذكر أي مفتاح API",
    "seoTitle": "Paddler: مرجع سطر أوامر الخادم لا يذكر أي مفتاح API",
    "intro": "Paddler خادم وموازن أحمال للنماذج اللغوية برخصة Apache-2.0 من الشركة البولندية Intentee، يشغّل نماذج GGUF على معالجاتك وبطاقاتك بمحرك llama.cpp مدمج. تستند المراجعة إلى الموقع والوثائق الرسمية ومستودع GitHub والإصدارات، وقُرئت في 25 ديسمبر 2026؛ لم تثبّته PromptQuorum ولم تختبره.",
    "metaDescription": "يوزّع Paddler طلبات النماذج المحلية على أجهزتك. يستمع افتراضياً على localhost فقط، وخارج ذلك تطلب الوثائق شبكات موثوقة أو نفقاً مشفّراً للاتصال.",
    "twitterDescription": "يوزّع Paddler طلبات النماذج المحلية على أجهزتك. يستمع افتراضياً على localhost فقط، وخارج ذلك تطلب الوثائق شبكات موثوقة أو نفقاً مشفّراً للاتصال.",
    "audience": "من يريد واجهة برمجية واحدة أمام عدة أجهزة تشغّل نماذج محلية ويحتاج إلى التخطيط لأمن الشبكة.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة paddler",
    "targetKeywords": [
      "مراجعة paddler",
      "paddler llm",
      "موازن أحمال paddler",
      "paddler llama.cpp",
      "تثبيت paddler"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "Metal",
      "Vulkan"
    ],
    "leadAnswerBlock": "**يوزّع Paddler طلبات النماذج على وكلاء يشغّلون النماذج على عتادك.** **ولا يذكر مرجع سطر الأوامر للإصدار 4.1.0 أي خيار لمفتاح API، فيجب أن تأتي حماية الوصول من شبكتك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن إتاحة Paddler على الشبكة بأمان؟",
        "answer": "ليس على شبكة مفتوحة. العناوين افتراضياً localhost، ويطلب دليل الأجهزة المتعددة شبكات موثوقة أو نفقاً مشفراً.",
        "bullets": [
          "يتصل الوكلاء والمشرفون بخدمة الإدارة.",
          "خدمة توافق OpenAI متوقفة حتى تفعّلها.",
          "لا يظهر خيار مفتاح API في مرجع سطر الأوامر."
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
        "label": "ما هو Paddler؟",
        "anchor": "what-is-paddler"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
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
            "text": "Paddler ملف تنفيذي واحد يشغّل موازناً ووكلاء نماذج لعنقود LLM محلي."
          },
          {
            "type": "plain-terms",
            "text": "جهاز يستقبل الطلبات وأجهزة أخرى بمعالج أو بطاقة رسومية تجيب عنها."
          }
        ],
        "items": [
          "الصيانة: أحدث إصدار v4.1.0 بتاريخ 19 يوليو 2026، وآخر تغيير للشيفرة في 25 نوفمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "الترخيص والسعر: Apache-2.0 ومجاني.",
          "الملفات المنشورة: Linux x86-64 وmacOS على Apple silicon.",
          "تطبيق سطح المكتب: يصفه المشروع بأنه تجريبي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى الموقع والوثائق والمستودع والإصدارات. لم تشغّل PromptQuorum البرنامج ولم تقِس أداءه أو اتصالاته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**التحكم في الوصول.** يذكر [مرجع سطر الأوامر](https://paddler.intentee.com/docs/reference/command-line/) العناوين ومصادر CORS دون أي خيار لمفتاح API أو TLS. ويقيّد CORS المتصفحات لا البرامج الأخرى.",
          "**الشبكة.** يطلب [دليل الأجهزة المتعددة](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/) شبكات موثوقة أو نفقاً مشفراً وتقييد خدمة الإدارة.",
          "**تطبيق macOS.** تقول [صفحة التثبيت](https://paddler.intentee.com/docs/desktop-app/installation/) إن النظام سيحجب الملف المنزَّل على الأرجح لأنه من مطوّر غير معرّف إلى أن تسمح به.",
          "**Windows.** لا يتضمن الإصدار v4.1.0 ملفاً لنظام Windows."
        ]
      },
      "overview": {
        "id": "what-is-paddler",
        "title": "ما هو Paddler؟",
        "content": [
          "**يتكون عنقود Paddler من موازن يستقبل الطلبات ووكلاء يحمّلون النموذج ويولّدون الرموز في خانات.** وعند انشغالها جميعاً تنتظر الطلبات في طابور.",
          "يقدم واجهتي استدلال وإدارة خاصتين، وخدمة اختيارية متوافقة مع جزء من واجهة OpenAI، والتضمينات، واستدعاء الدوال، وإدخال الصور، ولوحة إدارة ويب، ومقاييس StatsD."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل الملف المناسب لنظامك أو ابنِه من الشيفرة باستخدام Rust وNode.js.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Linux x86-64",
            "طريقة الحصول": "ملف `paddler-bin` من [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "الخيار": "macOS (Apple silicon)",
            "طريقة الحصول": "`paddler-bin-macos-arm` من [GitHub Releases](https://github.com/intentee/paddler/releases/latest)"
          },
          {
            "الخيار": "CUDA وVulkan",
            "طريقة الحصول": "البناء من الشيفرة"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني ومفتوح المصدر"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[paddler.intentee.com](https://paddler.intentee.com)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/intentee/paddler](https://github.com/intentee/paddler)"
          }
        ],
        "note": "يحتاج الاختبار الأول إلى نافذتي طرفية، واحدة للموازن وأخرى للوكيل. ينزّل المثال الأول نموذجاً من Hugging Face ويمكن أيضاً استخدام ملف GGUF محلي."
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**يمكن أن تبقى الطلبات والردود داخل بنيتك التحتية، وهذا هو الهدف المعلن للمشروع.** وأنت من يقرر من يصل إلى الخوادم وما تسجله التطبيقات.",
          "تُنزَّل النماذج من Hugging Face ما لم تحمّل ملفاً محلياً. ولم تتحقق PromptQuorum من وجود اتصالات أخرى."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**الفرق التي لديها عدة أجهزة** وتريد واجهة موحدة.",
          "**المطورون** الذين يحتاجون التضمينات والمحادثة بنماذج GGUF على خوادمهم.",
          "**لا يناسب من يريد تطبيق محادثة بنقرة أو نقطة وصول على الإنترنت دون بوابة خاصة.**"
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[llama-swap](/ar/power-local-llm/llama-swap-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "يبدّل بين خوادم نماذجك خلف واجهة واحدة على جهاز واحد"
          },
          {
            "التطبيق": "[exo](/ar/power-local-llm/exo-review)",
            "المنصات": "macOS وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "يجمع عدة أجهزة لتشغيل نماذج أكبر"
          },
          {
            "التطبيق": "[GPUStack](/ar/power-local-llm/gpustack-review)",
            "المنصات": "Linux وWindows وmacOS",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "مدير عنقود GPU مع فهرس نماذج"
          }
        ],
        "note": "استناداً إلى المقالات المرتبطة؛ لم تُجرَ مقارنة أداء مع Paddler."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يحمّل كل وكيل النموذج كاملاً؟",
            "a": "نعم. يقول الموقع إن كل وكيل يحمّل نسخته، فإضافة الأجهزة تزيد عدد الطلبات لا حجم النموذج."
          },
          {
            "q": "هل تعمل عملاء OpenAI معه؟",
            "a": "نعم بعد تشغيل الموازن بعنوان التوافق؛ راجع المرجع لأن جزءاً فقط منفّذ."
          },
          {
            "q": "هل تبقى الإعدادات بعد إعادة التشغيل؟",
            "a": "ليس افتراضياً: تبقى الحالة في الذاكرة ما لم تحدد ملفاً لقاعدة الحالة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Paddler من يشغّل نماذج GGUF ويريد طابوراً وموازنة بين أجهزته. ضع أمامه مصادقة وتشفيراً من عندك قبل أن يصل إليه أحد من خارج شبكة موثوقة. ولجمع ذاكرة عدة أجهزة لتشغيل نموذج أكبر انظر exo."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Official site](https://paddler.intentee.com)",
          "[Command-line options](https://paddler.intentee.com/docs/reference/command-line/)",
          "[Run on multiple machines](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)",
          "[Connect an OpenAI client](https://paddler.intentee.com/docs/migrating-to-paddler/openai-compatibility/)",
          "[Install the desktop app](https://paddler.intentee.com/docs/desktop-app/installation/)",
          "[GitHub repository and README](https://github.com/intentee/paddler)",
          "[Release v4.1.0](https://github.com/intentee/paddler/releases/tag/v4.1.0)",
          "[Intentee contact details](https://intentee.com/contact-us/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة llama-swap](/ar/power-local-llm/llama-swap-review)",
          "[مراجعة exo](/ar/power-local-llm/exo-review)",
          "[مراجعة GPUStack](/ar/power-local-llm/gpustack-review)",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Paddler 명령줄 참조에는 API 키 옵션이 없습니다",
    "seoTitle": "Paddler 명령줄 참조에는 API 키 옵션이 없습니다",
    "intro": "Paddler는 폴란드 기업 Intentee가 Apache-2.0으로 공개한 LLM 서버 겸 로드 밸런서로, 내장 llama.cpp 엔진으로 GGUF 모델을 자체 CPU와 GPU에서 실행합니다. 이 글은 2026년 12월 25일에 확인한 공식 사이트와 문서, GitHub 저장소와 릴리스를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Paddler는 로컬 LLM 요청을 여러 자체 장비에 나눠 보냅니다. 기본은 localhost이며, 그 밖에서는 신뢰할 수 있는 네트워크나 암호화 터널을 쓰라고 안내합니다.",
    "twitterDescription": "Paddler는 로컬 LLM 요청을 여러 자체 장비에 나눠 보냅니다. 기본은 localhost이며, 그 밖에서는 신뢰할 수 있는 네트워크나 암호화 터널을 쓰라고 안내합니다.",
    "audience": "로컬 모델을 돌리는 여러 장비를 하나의 API로 묶고 네트워크 보안을 계획해야 하는 분께 맞습니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "paddler 리뷰",
    "targetKeywords": [
      "paddler 리뷰",
      "paddler llm",
      "paddler 로드 밸런서",
      "paddler llama.cpp",
      "paddler 설치"
    ],
    "current_models_mentioned": [
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "Metal",
      "Vulkan"
    ],
    "leadAnswerBlock": "**Paddler는 자체 하드웨어에서 모델을 실행하는 에이전트에 LLM 요청을 나눠 보냅니다.** **4.1.0 명령줄 참조에는 API 키 옵션이 없어 접근 통제는 네트워크에서 해야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Paddler를 네트워크에 열어도 안전합니까?",
        "answer": "개방된 네트워크에는 맞지 않습니다. 주소 기본값은 localhost이며, 다중 장비 안내서는 신뢰할 수 있는 네트워크나 암호화 터널을 요구합니다.",
        "bullets": [
          "관리 서비스에는 에이전트와 관리자가 접속합니다.",
          "OpenAI 호환 서비스는 켜기 전까지 꺼져 있습니다.",
          "CLI 참조에 API 키 옵션이 보이지 않습니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Paddler란 무엇입니까?",
        "anchor": "what-is-paddler"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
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
        "label": "경쟁 도구와 대안",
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
            "text": "Paddler는 바이너리 하나로 로컬 LLM 클러스터의 밸런서와 모델 에이전트를 실행합니다."
          },
          {
            "type": "plain-terms",
            "text": "한 장비가 요청을 받고 CPU나 GPU가 있는 다른 장비가 답합니다."
          }
        ],
        "items": [
          "유지 관리: 최신 릴리스 v4.1.0은 2026년 7월 19일이고 코드 최종 변경은 11월 25일이라 방치 경고 대상이 아닙니다.",
          "라이선스와 가격: Apache-2.0, 무료.",
          "배포 바이너리: Linux x86-64와 Apple silicon macOS.",
          "데스크톱 앱: 프로젝트가 베타로 표시합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "사이트, 문서, 저장소, 릴리스를 바탕으로 합니다. PromptQuorum은 Paddler를 실행하거나 성능과 통신을 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**접근 통제.** [명령줄 참조](https://paddler.intentee.com/docs/reference/command-line/)에는 주소와 CORS 출처만 있고 API 키나 TLS 옵션은 없습니다. CORS는 브라우저만 제한합니다.",
          "**네트워크.** [다중 장비 안내서](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)는 신뢰할 수 있는 네트워크나 암호화 터널을 쓰고 관리 서비스를 제한하라고 합니다.",
          "**macOS 데스크톱 앱.** [설치 페이지](https://paddler.intentee.com/docs/desktop-app/installation/)에 따르면 확인되지 않은 개발자의 파일로 차단될 가능성이 높아 직접 허용해야 합니다.",
          "**Windows.** v4.1.0 릴리스에는 Windows 바이너리가 없습니다."
        ]
      },
      "overview": {
        "id": "what-is-paddler",
        "title": "Paddler란 무엇입니까?",
        "content": [
          "**Paddler 클러스터는 요청을 받는 밸런서와, 모델을 올려 슬롯에서 토큰을 생성하는 에이전트로 이루어집니다.** 슬롯이 모두 차면 요청은 대기열에서 기다립니다.",
          "자체 추론·관리 API, OpenAI API 일부와 호환되는 선택 서비스, 임베딩, 함수 호출, 이미지 입력, 웹 관리 패널, StatsD 지표를 제공합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**시스템에 맞는 바이너리를 받거나 Rust와 Node.js로 소스에서 빌드합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Linux x86-64",
            "받는 방법": "[GitHub Releases](https://github.com/intentee/paddler/releases/latest)의 `paddler-bin` 파일"
          },
          {
            "항목": "macOS (Apple silicon)",
            "받는 방법": "[GitHub Releases](https://github.com/intentee/paddler/releases/latest)의 `paddler-bin-macos-arm`"
          },
          {
            "항목": "CUDA, Vulkan",
            "받는 방법": "소스에서 빌드"
          },
          {
            "항목": "가격",
            "받는 방법": "무료 오픈 소스"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[paddler.intentee.com](https://paddler.intentee.com)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/intentee/paddler](https://github.com/intentee/paddler)"
          }
        ],
        "note": "첫 시험에는 밸런서용과 에이전트용 터미널 두 개가 필요합니다. 첫 예제는 Hugging Face에서 모델을 받으며 로컬 GGUF 파일도 됩니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**요청과 응답을 자체 인프라 안에 둘 수 있다는 것이 프로젝트가 내세우는 목적입니다.** 누가 서버에 접근하고 앱이 무엇을 기록하는지는 직접 정합니다.",
          "로컬 파일을 올리지 않으면 모델은 Hugging Face에서 받습니다. 그 밖의 연결 여부는 PromptQuorum이 확인하지 않았습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "장비가 여러 대이고 공통 API가 필요한 **팀**.",
          "자체 서버의 GGUF 모델로 임베딩과 채팅을 쓰려는 **개발자**.",
          "**원클릭 채팅 앱을 원하거나 자체 게이트웨이 없이 인터넷에 여는 용도에는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이점"
        ],
        "rows": [
          {
            "앱": "[llama-swap](/ko/power-local-llm/llama-swap-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이점": "한 장비에서 자체 모델 서버를 API 하나 뒤에서 교체"
          },
          {
            "앱": "[exo](/ko/power-local-llm/exo-review)",
            "플랫폼": "macOS, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이점": "여러 기기를 묶어 더 큰 모델 실행"
          },
          {
            "앱": "[GPUStack](/ko/power-local-llm/gpustack-review)",
            "플랫폼": "Linux, Windows, macOS",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이점": "모델 목록이 있는 GPU 클러스터 관리자"
          }
        ],
        "note": "연결된 글을 바탕으로 했으며 Paddler와 성능을 비교하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "에이전트마다 모델 전체를 올립니까?",
            "a": "예. 웹사이트에 따르면 각 에이전트가 사본을 올리므로 장비를 늘리면 처리 요청 수가 늘 뿐 모델이 커지지 않습니다."
          },
          {
            "q": "OpenAI 클라이언트를 쓸 수 있습니까?",
            "a": "호환 주소로 밸런서를 시작하면 됩니다. 일부만 구현되어 있으니 참조를 확인하십시오."
          },
          {
            "q": "재시작 후에도 설정이 남습니까?",
            "a": "기본으로는 남지 않습니다. 상태 데이터베이스 파일을 지정하지 않으면 메모리에만 보관합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Paddler는 이미 GGUF 모델을 운영하며 자체 장비 간 대기열과 부하 분산을 원하는 분께 맞습니다. 신뢰할 수 있는 네트워크 밖에서 접근하기 전에 인증과 암호화를 앞단에 두십시오. 여러 기기의 메모리를 합쳐 큰 모델을 돌리려면 exo를 살펴보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Official site](https://paddler.intentee.com)",
          "[Command-line options](https://paddler.intentee.com/docs/reference/command-line/)",
          "[Run on multiple machines](https://paddler.intentee.com/docs/starting-out/going-beyond-a-single-device/)",
          "[Connect an OpenAI client](https://paddler.intentee.com/docs/migrating-to-paddler/openai-compatibility/)",
          "[Install the desktop app](https://paddler.intentee.com/docs/desktop-app/installation/)",
          "[GitHub repository and README](https://github.com/intentee/paddler)",
          "[Release v4.1.0](https://github.com/intentee/paddler/releases/tag/v4.1.0)",
          "[Intentee contact details](https://intentee.com/contact-us/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[llama-swap 리뷰](/ko/power-local-llm/llama-swap-review)",
          "[exo 리뷰](/ko/power-local-llm/exo-review)",
          "[GPUStack 리뷰](/ko/power-local-llm/gpustack-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
