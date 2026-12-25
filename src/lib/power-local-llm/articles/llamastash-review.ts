// LlamaStash review, added 2026-12-25. Facts and sources: docs/name-search-facts/llamastash.md. Not installed or tested by PromptQuorum.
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
    "originalSource": "https://github.com/llamastash/llamastash#terms-of-use",
    "nugget": {
      "angle": "README adds use restrictions on top of the MIT licence file",
      "fact": "The LICENSE file is MIT, while a Terms of use section in the README says the software shall be used for Good and not for military purposes, including intelligence agencies.",
      "sourceUrl": "https://github.com/llamastash/llamastash#terms-of-use",
      "readDate": "2026-12-25"
    },
    "title": "LlamaStash: MIT Licence File, README Adds a Use Ban",
    "seoTitle": "LlamaStash: MIT Licence File, README Adds a Use Ban",
    "intro": "LlamaStash is a Rust tool that starts and supervises local model servers from a terminal interface or command line and puts one OpenAI-compatible proxy in front of them. llama.cpp is the default engine; vLLM and SGLang are marked experimental. This review rests on the official website, the GitHub repository, its documents and releases, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "LlamaStash runs local models from one terminal tool with a proxy. Its README adds a military-use ban that the MIT licence file does not contain.",
    "twitterDescription": "LlamaStash runs local models from one terminal tool with a proxy. Its README adds a military-use ban that the MIT licence file does not contain.",
    "audience": "People comfortable in a terminal who run local models and want one address for their coding tools.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamastash review",
    "targetKeywords": [
      "llamastash review",
      "llamastash install",
      "llamastash license",
      "llamastash proxy",
      "llamastash vs llama-swap"
    ],
    "current_models_mentioned": [
      "GGUF models"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "ROCm",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**LlamaStash is a terminal tool that launches local models and serves them through one proxy.** **Its LICENSE file is MIT, but the README also states terms of use that rule out military purposes, so check those before using it at work.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is LlamaStash plain MIT software?",
        "answer": "The LICENSE file is. The README adds a Terms of use section with two further conditions, so ask a legal adviser if they could apply to you.",
        "bullets": [
          "The README says the software shall be used for Good, not Evil.",
          "It also rules out military purposes, including intelligence agencies.",
          "The LICENSE file contains neither sentence."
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
        "label": "What Is LlamaStash?",
        "anchor": "what-is-llamastash"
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
            "text": "LlamaStash is a single binary with a terminal interface, command line, background daemon and OpenAI-compatible proxy."
          },
          {
            "type": "plain-terms",
            "text": "You pick a model, it starts the right engine, and your apps talk to one local address."
          }
        ],
        "items": [
          "Maintenance: release v0.12.1 is from 23 November 2026, so no stale-project warning applies.",
          "Licence file: MIT; the README adds terms of use. Price: free.",
          "Platforms listed: Linux, macOS and Windows 11.",
          "Stage: the project calls itself beta software and says Windows and macOS are less tested than Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, repository, documents and releases. PromptQuorum did not run LlamaStash or check its published benchmarks."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Terms of use.** The [README](https://github.com/llamastash/llamastash#terms-of-use) says the software shall be used for Good and not for military purposes, including intelligence agencies. The LICENSE file is plain MIT. Organisations with licence rules should clarify this first.",
          "**No key on localhost.** The [usage reference](https://github.com/llamastash/llamastash/blob/main/docs/usage.md) says the default loopback proxy has no authentication, so other users on the same machine can send requests. Do not run it on a shared host.",
          "**No TLS on the network.** LAN mode requires a bearer key but sends plain HTTP, according to the same reference. Keep it on a trusted network or add a reverse proxy.",
          "**Script install.** The quick install pipes a script into your shell; read it first or use a package manager."
        ]
      },
      "overview": {
        "id": "what-is-llamastash",
        "title": "What Is LlamaStash?",
        "content": [
          "**LlamaStash finds GGUF files in your Hugging Face, Ollama and LM Studio folders, launches them with llama.cpp and routes requests to them.** It can also run any other OpenAI-compatible server you declare in its configuration.",
          "The project lists a setup wizard that installs a llama.cpp server for your hardware, a model recommender, an Anthropic Messages endpoint and launch helpers for coding tools. Its security policy says the daemon does not store or send telemetry."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install with the script or a package manager, then run `llamastash init`.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS, Linux",
            "How to get it": "`curl -fsSL https://llamastash.dev/install.sh | sh`"
          },
          {
            "Option": "Windows 11",
            "How to get it": "`irm https://llamastash.dev/install.ps1 | iex`"
          },
          {
            "Option": "Homebrew",
            "How to get it": "`brew install llamastash`"
          },
          {
            "Option": "Rust",
            "How to get it": "`cargo install llamastash`"
          },
          {
            "Option": "Price",
            "How to get it": "Free"
          },
          {
            "Option": "Website",
            "How to get it": "[llamastash.dev](https://llamastash.dev)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/llamastash/llamastash](https://github.com/llamastash/llamastash)"
          }
        ],
        "note": "The setup wizard downloads a llama.cpp server and a starter model, so it needs an internet connection on first run. An offline switch exists for later runs."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Models run on your machine and the proxy listens on 127.0.0.1 by default.** The security policy says no telemetry is stored or transmitted.",
          "Setup, model downloads and recommendations contact outside hosts unless you use the offline setting where it applies. PromptQuorum did not monitor the traffic."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers** who live in a terminal and switch between several local models.",
          "**Users of coding agents** who want one local endpoint for them.",
          "**Not for people who want a graphical desktop app, or organisations that cannot accept the extra terms of use.**"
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
            "Key difference": "Proxy that swaps model servers you configure yourself"
          },
          {
            "App": "[Lemonade](/power-local-llm/lemonade-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Local AI server with a desktop app and command line"
          },
          {
            "App": "[RamaLama](/power-local-llm/ramalama-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Runs models inside containers"
          }
        ],
        "note": "Based on the linked reviews; none was benchmarked against LlamaStash."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does it work with my existing Ollama models?",
            "a": "The project says it scans the Ollama, Hugging Face and LM Studio model folders and lists the GGUF files it finds."
          },
          {
            "q": "Can it act in place of Ollama?",
            "a": "There is an opt-in compatibility mode that uses port 11434; it is off by default."
          },
          {
            "q": "Is there a graphical app?",
            "a": "No desktop app is documented. There is a terminal interface and a browser page that opens the llama.cpp web interface for a running model."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LlamaStash suits terminal users who want to launch several local models and reach them through one address. Keep the network mode for trusted networks, and read the extra terms of use in the README before adopting it. If you only need to swap between servers you already configure, llama-swap is the narrower choice."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://llamastash.dev)",
          "[GitHub repository and README](https://github.com/llamastash/llamastash)",
          "[LICENSE file](https://github.com/llamastash/llamastash/blob/main/LICENSE)",
          "[Usage reference](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)",
          "[Security policy](https://github.com/llamastash/llamastash/blob/main/SECURITY.md)",
          "[Install notes](https://github.com/llamastash/llamastash/blob/main/INSTALL.md)",
          "[Release v0.12.1](https://github.com/llamastash/llamastash/releases/tag/v0.12.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[llama-swap Review](/power-local-llm/llama-swap-review)",
          "[Lemonade Review](/power-local-llm/lemonade-review)",
          "[RamaLama Review](/power-local-llm/ramalama-review)",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LlamaStash: MIT Licence File, README Adds a Use Ban",
      "description": "LlamaStash runs local models from one terminal tool with a proxy. Its README adds a military-use ban that the MIT licence file does not contain.",
      "url": "https://www.promptquorum.com/power-local-llm/llamastash-review",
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
          "name": "LlamaStash"
        },
        {
          "@type": "Thing",
          "name": "local LLM orchestrator for terminal and command line"
        }
      ],
      "author": authorPerson(),
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/llamastash-review"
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
          "name": "LlamaStash Review",
          "item": "https://www.promptquorum.com/power-local-llm/llamastash-review"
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
    "title": "LlamaStash: MIT-Lizenz, README ergänzt Nutzungsverbot",
    "seoTitle": "LlamaStash: MIT-Lizenz, README ergänzt Nutzungsverbot",
    "intro": "LlamaStash ist ein Rust-Werkzeug, das lokale Modellserver über eine Terminaloberfläche oder die Kommandozeile startet und überwacht und einen OpenAI-kompatiblen Proxy davorsetzt. Standard-Engine ist llama.cpp; vLLM und SGLang gelten als experimentell. Grundlage sind offizielle Website, GitHub-Repository, Dokumente und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.",
    "metaDescription": "LlamaStash startet lokale Modelle im Terminal und bietet einen Proxy. Das README ergänzt ein Militärverbot, das in der MIT-Lizenzdatei nicht steht.",
    "twitterDescription": "LlamaStash startet lokale Modelle im Terminal und bietet einen Proxy. Das README ergänzt ein Militärverbot, das in der MIT-Lizenzdatei nicht steht.",
    "audience": "Alle, die sich im Terminal wohlfühlen, lokale Modelle betreiben und eine Adresse für ihre Coding-Werkzeuge wollen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamastash test",
    "targetKeywords": [
      "llamastash test",
      "llamastash installieren",
      "llamastash lizenz",
      "llamastash proxy",
      "llamastash vs llama-swap"
    ],
    "current_models_mentioned": [
      "GGUF models"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "ROCm",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**LlamaStash ist ein Terminalwerkzeug, das lokale Modelle startet und über einen Proxy bereitstellt.** **Die LICENSE-Datei ist MIT, das README nennt aber zusätzlich Nutzungsbedingungen, die militärische Zwecke ausschließen; prüfen Sie das vor dem Einsatz im Betrieb.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist LlamaStash reine MIT-Software?",
        "answer": "Die LICENSE-Datei ist es. Das README ergänzt einen Abschnitt mit Nutzungsbedingungen; lassen Sie rechtlich klären, ob sie Sie betreffen.",
        "bullets": [
          "Laut README soll die Software für Gutes, nicht für Böses genutzt werden.",
          "Militärische Zwecke samt Nachrichtendiensten werden ausgeschlossen.",
          "Beide Sätze stehen nicht in der LICENSE-Datei."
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
        "label": "Was ist LlamaStash?",
        "anchor": "what-is-llamastash"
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
            "text": "LlamaStash ist eine einzelne Programmdatei mit Terminaloberfläche, Kommandozeile, Hintergrunddienst und OpenAI-kompatiblem Proxy."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen ein Modell, das Werkzeug startet die passende Engine, und Ihre Apps nutzen eine lokale Adresse."
          }
        ],
        "items": [
          "Pflege: Release v0.12.1 stammt vom 23. November 2026, daher gilt keine Veraltungswarnung.",
          "Lizenzdatei: MIT; das README ergänzt Nutzungsbedingungen. Preis: kostenlos.",
          "Genannte Plattformen: Linux, macOS und Windows 11.",
          "Stand: Das Projekt bezeichnet sich als Beta und nennt Windows und macOS weniger getestet als Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Repository, Dokumente und Releases. PromptQuorum hat LlamaStash nicht ausgeführt und die veröffentlichten Benchmarks nicht geprüft."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Nutzungsbedingungen.** Das [README](https://github.com/llamastash/llamastash#terms-of-use) sagt, die Software solle für Gutes und nicht für militärische Zwecke einschließlich Nachrichtendiensten genutzt werden. Die LICENSE-Datei ist reines MIT. Organisationen mit Lizenzregeln sollten das vorab klären.",
          "**Kein Schlüssel auf localhost.** Laut [Nutzungsreferenz](https://github.com/llamastash/llamastash/blob/main/docs/usage.md) hat der Proxy im Standard auf der Loopback-Adresse keine Anmeldung; andere Benutzer desselben Rechners können Anfragen senden. Nicht auf geteilten Rechnern betreiben.",
          "**Kein TLS im Netzwerk.** Der LAN-Modus verlangt laut derselben Referenz einen Bearer-Schlüssel, überträgt aber unverschlüsseltes HTTP. Nur in vertrauenswürdigen Netzen oder hinter einem Reverse Proxy nutzen.",
          "**Installation per Skript.** Der Schnellweg leitet ein Skript direkt in die Shell; lesen Sie es zuerst oder nehmen Sie einen Paketmanager."
        ]
      },
      "overview": {
        "id": "what-is-llamastash",
        "title": "Was ist LlamaStash?",
        "content": [
          "**LlamaStash findet GGUF-Dateien in den Ordnern von Hugging Face, Ollama und LM Studio, startet sie mit llama.cpp und leitet Anfragen an sie weiter.** Auch andere OpenAI-kompatible Server lassen sich in der Konfiguration eintragen.",
          "Das Projekt nennt einen Einrichtungsassistenten, der einen passenden llama.cpp-Server installiert, eine Modellempfehlung, einen Anthropic-Messages-Endpunkt und Starthilfen für Coding-Werkzeuge. Laut Sicherheitsrichtlinie speichert und sendet der Dienst keine Telemetrie."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": [
          "**Installieren Sie per Skript oder Paketmanager und starten Sie dann `llamastash init`.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "macOS, Linux",
            "So erhalten Sie es": "`curl -fsSL https://llamastash.dev/install.sh | sh`"
          },
          {
            "Option": "Windows 11",
            "So erhalten Sie es": "`irm https://llamastash.dev/install.ps1 | iex`"
          },
          {
            "Option": "Homebrew",
            "So erhalten Sie es": "`brew install llamastash`"
          },
          {
            "Option": "Rust",
            "So erhalten Sie es": "`cargo install llamastash`"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[llamastash.dev](https://llamastash.dev)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/llamastash/llamastash](https://github.com/llamastash/llamastash)"
          }
        ],
        "note": "Der Assistent lädt einen llama.cpp-Server und ein erstes Modell, braucht also beim ersten Start Internet. Für spätere Läufe gibt es einen Offline-Schalter."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Modelle laufen auf Ihrem Rechner, und der Proxy hört standardmäßig auf 127.0.0.1.** Laut Sicherheitsrichtlinie wird keine Telemetrie gespeichert oder übertragen.",
          "Einrichtung, Modell-Downloads und Empfehlungen kontaktieren externe Server, sofern nicht der Offline-Schalter greift. PromptQuorum hat den Datenverkehr nicht überwacht."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Entwickler**, die im Terminal arbeiten und zwischen mehreren lokalen Modellen wechseln.",
          "**Nutzer von Coding-Agenten**, die einen lokalen Endpunkt wollen.",
          "**Nicht für alle, die eine grafische Desktop-App suchen, oder Organisationen, die die Zusatzbedingungen nicht akzeptieren können.**"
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
            "Wichtigster Unterschied": "Proxy, der selbst konfigurierte Modellserver wechselt"
          },
          {
            "App": "[Lemonade](/de/power-local-llm/lemonade-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Lokaler KI-Server mit Desktop-App und Kommandozeile"
          },
          {
            "App": "[RamaLama](/de/power-local-llm/ramalama-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Führt Modelle in Containern aus"
          }
        ],
        "note": "Grundlage sind die verlinkten Artikel; keine der Lösungen wurde gegen LlamaStash gemessen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Nutzt es vorhandene Ollama-Modelle?",
            "a": "Laut Projekt durchsucht es die Modellordner von Ollama, Hugging Face und LM Studio und listet gefundene GGUF-Dateien."
          },
          {
            "q": "Kann es Ollama ersetzen?",
            "a": "Es gibt einen zuschaltbaren Kompatibilitätsmodus auf Port 11434; er ist standardmäßig aus."
          },
          {
            "q": "Gibt es eine grafische App?",
            "a": "Eine Desktop-App ist nicht dokumentiert. Es gibt eine Terminaloberfläche und eine Browserseite mit der llama.cpp-Weboberfläche zum laufenden Modell."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "LlamaStash passt für Terminalnutzer, die mehrere lokale Modelle starten und über eine Adresse erreichen wollen. Nutzen Sie den Netzwerkmodus nur in vertrauenswürdigen Netzen und lesen Sie vor der Einführung die Zusatzbedingungen im README. Wer nur zwischen selbst konfigurierten Servern wechseln will, ist mit llama-swap enger bedient."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Official site](https://llamastash.dev)",
          "[GitHub repository and README](https://github.com/llamastash/llamastash)",
          "[LICENSE file](https://github.com/llamastash/llamastash/blob/main/LICENSE)",
          "[Usage reference](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)",
          "[Security policy](https://github.com/llamastash/llamastash/blob/main/SECURITY.md)",
          "[Install notes](https://github.com/llamastash/llamastash/blob/main/INSTALL.md)",
          "[Release v0.12.1](https://github.com/llamastash/llamastash/releases/tag/v0.12.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[llama-swap im Überblick](/de/power-local-llm/llama-swap-review)",
          "[Lemonade im Überblick](/de/power-local-llm/lemonade-review)",
          "[RamaLama im Überblick](/de/power-local-llm/ramalama-review)",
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
    "title": "LlamaStash: licencia MIT y el README añade un veto",
    "seoTitle": "LlamaStash: licencia MIT y el README añade un veto",
    "intro": "LlamaStash es una herramienta en Rust que arranca y supervisa servidores de modelos locales desde una interfaz de terminal o la línea de comandos y coloca delante un proxy compatible con OpenAI. El motor predeterminado es llama.cpp; vLLM y SGLang figuran como experimentales. El análisis se basa en el sitio oficial, el repositorio de GitHub, sus documentos y versiones, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "LlamaStash lanza modelos locales desde el terminal con un proxy. Su README añade un veto militar que el archivo de licencia MIT no contiene.",
    "twitterDescription": "LlamaStash lanza modelos locales desde el terminal con un proxy. Su README añade un veto militar que el archivo de licencia MIT no contiene.",
    "audience": "Quienes se manejan en el terminal, usan modelos locales y quieren una sola dirección para sus herramientas de programación.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamastash análisis",
    "targetKeywords": [
      "llamastash análisis",
      "instalar llamastash",
      "llamastash licencia",
      "llamastash proxy",
      "llamastash vs llama-swap"
    ],
    "current_models_mentioned": [
      "GGUF models"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "ROCm",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**LlamaStash es una herramienta de terminal que lanza modelos locales y los sirve por un único proxy.** **Su archivo LICENSE es MIT, pero el README añade condiciones de uso que excluyen fines militares; revíselas antes de usarlo en el trabajo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Es LlamaStash software MIT sin más?",
        "answer": "El archivo LICENSE lo es. El README añade una sección de condiciones de uso; consulte a un asesor legal si podrían afectarle.",
        "bullets": [
          "El README dice que debe usarse para el bien y no para el mal.",
          "También excluye fines militares, incluidas las agencias de inteligencia.",
          "El archivo LICENSE no contiene ninguna de esas frases."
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
        "label": "¿Qué es LlamaStash?",
        "anchor": "what-is-llamastash"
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
            "text": "LlamaStash es un único binario con interfaz de terminal, línea de comandos, servicio en segundo plano y proxy compatible con OpenAI."
          },
          {
            "type": "plain-terms",
            "text": "Usted elige un modelo, arranca el motor adecuado y sus aplicaciones usan una sola dirección local."
          }
        ],
        "items": [
          "Mantenimiento: la versión v0.12.1 es del 23 de noviembre de 2026, así que no procede aviso de proyecto abandonado.",
          "Archivo de licencia: MIT; el README añade condiciones de uso. Precio: gratuito.",
          "Plataformas indicadas: Linux, macOS y Windows 11.",
          "Estado: el proyecto se define como beta y dice que Windows y macOS están menos probados que Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, el repositorio, los documentos y las versiones. PromptQuorum no ejecutó LlamaStash ni comprobó sus benchmarks publicados."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Condiciones de uso.** El [README](https://github.com/llamastash/llamastash#terms-of-use) dice que el software debe usarse para el bien y no para fines militares, incluidas las agencias de inteligencia. El archivo LICENSE es MIT sin añadidos. Las organizaciones con normas de licencias deberían aclararlo antes.",
          "**Sin clave en localhost.** La [referencia de uso](https://github.com/llamastash/llamastash/blob/main/docs/usage.md) indica que el proxy predeterminado en la dirección local no tiene autenticación, así que otros usuarios del mismo equipo pueden enviar peticiones. No lo use en máquinas compartidas.",
          "**Sin TLS en red.** El modo LAN exige una clave, pero envía HTTP sin cifrar según la misma referencia. Úselo en redes de confianza o tras un proxy inverso.",
          "**Instalación por script.** La vía rápida pasa un script directamente al shell; léalo antes o use un gestor de paquetes."
        ]
      },
      "overview": {
        "id": "what-is-llamastash",
        "title": "¿Qué es LlamaStash?",
        "content": [
          "**LlamaStash encuentra archivos GGUF en las carpetas de Hugging Face, Ollama y LM Studio, los lanza con llama.cpp y les dirige las peticiones.** También puede ejecutar otros servidores compatibles con OpenAI declarados en su configuración.",
          "El proyecto menciona un asistente que instala un servidor llama.cpp para su hardware, un recomendador de modelos, un punto de acceso Anthropic Messages y ayudas para herramientas de programación. Su política de seguridad dice que el servicio no guarda ni envía telemetría."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Instale con el script o un gestor de paquetes y ejecute `llamastash init`.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS, Linux",
            "Cómo conseguirlo": "`curl -fsSL https://llamastash.dev/install.sh | sh`"
          },
          {
            "Opción": "Windows 11",
            "Cómo conseguirlo": "`irm https://llamastash.dev/install.ps1 | iex`"
          },
          {
            "Opción": "Homebrew",
            "Cómo conseguirlo": "`brew install llamastash`"
          },
          {
            "Opción": "Rust",
            "Cómo conseguirlo": "`cargo install llamastash`"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratuito"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[llamastash.dev](https://llamastash.dev)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/llamastash/llamastash](https://github.com/llamastash/llamastash)"
          }
        ],
        "note": "El asistente descarga un servidor llama.cpp y un primer modelo, así que necesita internet en el primer arranque. Hay una opción sin conexión para después."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Los modelos se ejecutan en su equipo y el proxy escucha en 127.0.0.1 de forma predeterminada.** La política de seguridad dice que no se guarda ni transmite telemetría.",
          "La configuración, las descargas y las recomendaciones contactan con servidores externos salvo que se aplique la opción sin conexión. PromptQuorum no vigiló el tráfico."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores** que trabajan en el terminal y alternan varios modelos locales.",
          "**Usuarios de agentes de programación** que quieren un punto de acceso local.",
          "**No es para quien busca una app gráfica ni para organizaciones que no puedan aceptar las condiciones añadidas.**"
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
            "Diferencia principal": "Proxy que alterna servidores de modelos que usted configura"
          },
          {
            "App": "[Lemonade](/es/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Servidor de IA local con app de escritorio y línea de comandos"
          },
          {
            "App": "[RamaLama](/es/power-local-llm/ramalama-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Ejecuta modelos dentro de contenedores"
          }
        ],
        "note": "Basado en los análisis enlazados; ninguno se midió frente a LlamaStash."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Sirve con mis modelos de Ollama?",
            "a": "El proyecto dice que explora las carpetas de Ollama, Hugging Face y LM Studio y lista los GGUF encontrados."
          },
          {
            "q": "¿Puede sustituir a Ollama?",
            "a": "Hay un modo de compatibilidad opcional en el puerto 11434, desactivado de forma predeterminada."
          },
          {
            "q": "¿Tiene app gráfica?",
            "a": "No consta una app de escritorio. Hay interfaz de terminal y una página de navegador con la interfaz web de llama.cpp del modelo activo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "LlamaStash encaja con usuarios de terminal que quieren lanzar varios modelos locales y acceder por una sola dirección. Reserve el modo de red para redes de confianza y lea las condiciones añadidas del README antes de adoptarlo. Si solo necesita alternar servidores que ya configura, llama-swap es la opción más acotada."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Official site](https://llamastash.dev)",
          "[GitHub repository and README](https://github.com/llamastash/llamastash)",
          "[LICENSE file](https://github.com/llamastash/llamastash/blob/main/LICENSE)",
          "[Usage reference](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)",
          "[Security policy](https://github.com/llamastash/llamastash/blob/main/SECURITY.md)",
          "[Install notes](https://github.com/llamastash/llamastash/blob/main/INSTALL.md)",
          "[Release v0.12.1](https://github.com/llamastash/llamastash/releases/tag/v0.12.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de llama-swap](/es/power-local-llm/llama-swap-review)",
          "[Análisis de Lemonade](/es/power-local-llm/lemonade-review)",
          "[Análisis de RamaLama](/es/power-local-llm/ramalama-review)",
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
    "title": "LlamaStash : licence MIT, le README ajoute un veto",
    "seoTitle": "LlamaStash : licence MIT, le README ajoute un veto",
    "intro": "LlamaStash est un outil en Rust qui démarre et surveille des serveurs de modèles locaux depuis une interface en terminal ou la ligne de commande, et place devant eux un proxy compatible OpenAI. llama.cpp est le moteur par défaut ; vLLM et SGLang sont signalés comme expérimentaux. Cet avis s'appuie sur le site officiel, le dépôt GitHub, ses documents et versions, lus le 25 décembre 2026 ; PromptQuorum ne l'a ni installé ni testé.",
    "metaDescription": "LlamaStash lance des modèles locaux au terminal avec un proxy. Son README ajoute un veto militaire absent du fichier de licence MIT du projet.",
    "twitterDescription": "LlamaStash lance des modèles locaux au terminal avec un proxy. Son README ajoute un veto militaire absent du fichier de licence MIT du projet.",
    "audience": "Ceux qui sont à l'aise au terminal, font tourner des modèles locaux et veulent une seule adresse pour leurs outils de code.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamastash avis",
    "targetKeywords": [
      "llamastash avis",
      "installer llamastash",
      "llamastash licence",
      "llamastash proxy",
      "llamastash vs llama-swap"
    ],
    "current_models_mentioned": [
      "GGUF models"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "ROCm",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**LlamaStash est un outil en terminal qui lance des modèles locaux et les sert via un proxy unique.** **Son fichier LICENSE est MIT, mais le README ajoute des conditions d'utilisation excluant les fins militaires : vérifiez-les avant un usage professionnel.**",
    "quickAnswerTop": {
      "fr": {
        "question": "LlamaStash est-il un logiciel MIT sans réserve ?",
        "answer": "Le fichier LICENSE l'est. Le README ajoute une section de conditions d'utilisation ; demandez un avis juridique si elles peuvent vous concerner.",
        "bullets": [
          "Le README demande un usage pour le bien et non pour le mal.",
          "Il exclut aussi les fins militaires, dont le renseignement.",
          "Le fichier LICENSE ne contient aucune de ces phrases."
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
        "label": "Qu'est-ce que LlamaStash ?",
        "anchor": "what-is-llamastash"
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
            "text": "LlamaStash est un binaire unique avec interface en terminal, ligne de commande, service en arrière-plan et proxy compatible OpenAI."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez un modèle, il démarre le bon moteur et vos applications utilisent une seule adresse locale."
          }
        ],
        "items": [
          "Maintenance : la version v0.12.1 date du 23 novembre 2026 ; aucun avertissement de projet délaissé ne s'applique.",
          "Fichier de licence : MIT ; le README ajoute des conditions. Prix : gratuit.",
          "Plateformes indiquées : Linux, macOS et Windows 11.",
          "Stade : le projet se dit en bêta et précise que Windows et macOS sont moins testés que Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D'après le site, le dépôt, les documents et les versions. PromptQuorum n'a pas exécuté LlamaStash ni vérifié ses benchmarks publiés."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "items": [
          "**Conditions d'utilisation.** Le [README](https://github.com/llamastash/llamastash#terms-of-use) indique que le logiciel doit servir au bien et non à des fins militaires, agences de renseignement comprises. Le fichier LICENSE est un MIT simple. Les organisations soumises à des règles de licence devraient clarifier ce point.",
          "**Aucune clé sur localhost.** Selon la [référence d'utilisation](https://github.com/llamastash/llamastash/blob/main/docs/usage.md), le proxy par défaut sur l'adresse locale n'a pas d'authentification : d'autres utilisateurs de la machine peuvent envoyer des requêtes. Évitez les machines partagées.",
          "**Pas de TLS sur le réseau.** Le mode LAN exige une clé mais transmet en HTTP non chiffré, selon la même référence. Réservez-le à un réseau de confiance ou ajoutez un proxy inverse.",
          "**Installation par script.** La voie rapide envoie un script dans votre shell ; lisez-le d'abord ou passez par un gestionnaire de paquets."
        ]
      },
      "overview": {
        "id": "what-is-llamastash",
        "title": "Qu'est-ce que LlamaStash ?",
        "content": [
          "**LlamaStash repère les fichiers GGUF dans les dossiers Hugging Face, Ollama et LM Studio, les lance avec llama.cpp et leur achemine les requêtes.** Il peut aussi exécuter d'autres serveurs compatibles OpenAI déclarés dans sa configuration.",
          "Le projet cite un assistant qui installe un serveur llama.cpp adapté au matériel, un conseiller de modèles, un point d'accès Anthropic Messages et des aides au lancement d'outils de code. Sa politique de sécurité indique que le service ne conserve ni n'envoie de télémétrie."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l'outil",
        "content": [
          "**Installez avec le script ou un gestionnaire de paquets, puis lancez `llamastash init`.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "macOS, Linux",
            "Comment l'obtenir": "`curl -fsSL https://llamastash.dev/install.sh | sh`"
          },
          {
            "Option": "Windows 11",
            "Comment l'obtenir": "`irm https://llamastash.dev/install.ps1 | iex`"
          },
          {
            "Option": "Homebrew",
            "Comment l'obtenir": "`brew install llamastash`"
          },
          {
            "Option": "Rust",
            "Comment l'obtenir": "`cargo install llamastash`"
          },
          {
            "Option": "Prix",
            "Comment l'obtenir": "Gratuit"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[llamastash.dev](https://llamastash.dev)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[github.com/llamastash/llamastash](https://github.com/llamastash/llamastash)"
          }
        ],
        "note": "L'assistant télécharge un serveur llama.cpp et un premier modèle : il faut internet au premier lancement. Une option hors ligne existe ensuite."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les modèles tournent sur votre machine et le proxy écoute sur 127.0.0.1 par défaut.** La politique de sécurité indique qu'aucune télémétrie n'est conservée ni transmise.",
          "L'installation, les téléchargements et les recommandations contactent des serveurs externes, sauf quand l'option hors ligne s'applique. PromptQuorum n'a pas surveillé le trafic."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Développeurs** à l’aise au terminal qui alternent entre plusieurs modèles locaux.",
          "**Utilisateurs d’agents de code** voulant un point d’accès local.",
          "**Pas pour qui cherche une application graphique, ni pour les organisations ne pouvant accepter les conditions ajoutées.**"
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
            "Différence principale": "Proxy qui alterne des serveurs de modèles que vous configurez"
          },
          {
            "Application": "[Lemonade](/fr/power-local-llm/lemonade-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Serveur d’IA local avec application de bureau et ligne de commande"
          },
          {
            "Application": "[RamaLama](/fr/power-local-llm/ramalama-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Exécute les modèles dans des conteneurs"
          }
        ],
        "note": "D'après les articles liés ; aucune solution n'a été mesurée face à LlamaStash."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Réutilise-t-il mes modèles Ollama ?",
            "a": "Le projet indique parcourir les dossiers Ollama, Hugging Face et LM Studio et lister les GGUF trouvés."
          },
          {
            "q": "Peut-il remplacer Ollama ?",
            "a": "Un mode de compatibilité facultatif utilise le port 11434 ; il est désactivé par défaut."
          },
          {
            "q": "Existe-t-il une application graphique ?",
            "a": "Aucune application de bureau n'est documentée. Il y a une interface en terminal et une page web ouvrant l'interface llama.cpp du modèle lancé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LlamaStash convient aux habitués du terminal qui veulent lancer plusieurs modèles locaux derrière une seule adresse. Gardez le mode réseau pour les réseaux de confiance et lisez les conditions ajoutées dans le README avant de l'adopter. Pour simplement alterner des serveurs que vous configurez, llama-swap suffit."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://llamastash.dev)",
          "[GitHub repository and README](https://github.com/llamastash/llamastash)",
          "[LICENSE file](https://github.com/llamastash/llamastash/blob/main/LICENSE)",
          "[Usage reference](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)",
          "[Security policy](https://github.com/llamastash/llamastash/blob/main/SECURITY.md)",
          "[Install notes](https://github.com/llamastash/llamastash/blob/main/INSTALL.md)",
          "[Release v0.12.1](https://github.com/llamastash/llamastash/releases/tag/v0.12.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur llama-swap](/fr/power-local-llm/llama-swap-review)",
          "[Avis sur Lemonade](/fr/power-local-llm/lemonade-review)",
          "[Avis sur RamaLama](/fr/power-local-llm/ramalama-review)",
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
    "title": "LlamaStash: licença MIT e o README traz um veto extra",
    "seoTitle": "LlamaStash: licença MIT e o README traz um veto extra",
    "intro": "O LlamaStash é uma ferramenta em Rust que inicia e supervisiona servidores de modelos locais por uma interface de terminal ou linha de comando e coloca na frente um proxy compatível com a OpenAI. O llama.cpp é o motor padrão; vLLM e SGLang são marcados como experimentais. Esta análise se baseia no site oficial, no repositório do GitHub, em documentos e versões, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "O LlamaStash roda modelos locais pelo terminal com um proxy. O README acrescenta um veto militar que o arquivo de licença MIT não traz. Veja antes.",
    "twitterDescription": "O LlamaStash roda modelos locais pelo terminal com um proxy. O README acrescenta um veto militar que o arquivo de licença MIT não traz. Veja antes.",
    "audience": "Quem se sente à vontade no terminal, roda modelos locais e quer um só endereço para as ferramentas de código.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamastash análise",
    "targetKeywords": [
      "llamastash análise",
      "instalar llamastash",
      "llamastash licença",
      "llamastash proxy",
      "llamastash vs llama-swap"
    ],
    "current_models_mentioned": [
      "GGUF models"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "ROCm",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**O LlamaStash é uma ferramenta de terminal que inicia modelos locais e os serve por um único proxy.** **O arquivo LICENSE é MIT, mas o README acrescenta termos de uso que excluem fins militares; confira-os antes de usar no trabalho.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O LlamaStash é apenas software MIT?",
        "answer": "O arquivo LICENSE é. O README acrescenta uma seção de termos de uso; consulte um advogado se eles puderem se aplicar a você.",
        "bullets": [
          "O README diz que o software deve ser usado para o bem.",
          "Ele também exclui fins militares, incluindo agências de inteligência.",
          "O arquivo LICENSE não traz nenhuma dessas frases."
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
        "label": "O que é o LlamaStash?",
        "anchor": "what-is-llamastash"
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
            "text": "O LlamaStash é um único binário com interface de terminal, linha de comando, serviço em segundo plano e proxy compatível com a OpenAI."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe um modelo, ele inicia o motor certo e seus aplicativos usam um único endereço local."
          }
        ],
        "items": [
          "Manutenção: a versão v0.12.1 é de 23 de novembro de 2026, então não há aviso de projeto parado.",
          "Arquivo de licença: MIT; o README acrescenta termos de uso. Preço: grátis.",
          "Plataformas informadas: Linux, macOS e Windows 11.",
          "Estágio: o projeto se declara beta e diz que Windows e macOS são menos testados que o Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, repositório, documentos e versões. A PromptQuorum não executou o LlamaStash nem verificou os benchmarks publicados."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Termos de uso.** O [README](https://github.com/llamastash/llamastash#terms-of-use) diz que o software deve ser usado para o bem e não para fins militares, incluindo agências de inteligência. O arquivo LICENSE é MIT puro. Organizações com regras de licença devem esclarecer isso antes.",
          "**Sem chave no localhost.** A [referência de uso](https://github.com/llamastash/llamastash/blob/main/docs/usage.md) informa que o proxy padrão no endereço local não tem autenticação, então outros usuários da mesma máquina podem enviar pedidos. Não use em máquinas compartilhadas.",
          "**Sem TLS na rede.** O modo LAN exige uma chave, mas transmite HTTP sem criptografia, segundo a mesma referência. Use em redes confiáveis ou atrás de um proxy reverso.",
          "**Instalação por script.** O caminho rápido joga um script direto no shell; leia-o antes ou use um gerenciador de pacotes."
        ]
      },
      "overview": {
        "id": "what-is-llamastash",
        "title": "O que é o LlamaStash?",
        "content": [
          "**O LlamaStash encontra arquivos GGUF nas pastas do Hugging Face, Ollama e LM Studio, inicia-os com o llama.cpp e encaminha os pedidos.** Também pode rodar outros servidores compatíveis com a OpenAI declarados na configuração.",
          "O projeto cita um assistente que instala um servidor llama.cpp para o seu hardware, um recomendador de modelos, um endpoint Anthropic Messages e auxílios para ferramentas de código. A política de segurança diz que o serviço não guarda nem envia telemetria."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale pelo script ou por um gerenciador de pacotes e execute `llamastash init`.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS, Linux",
            "Como obter": "`curl -fsSL https://llamastash.dev/install.sh | sh`"
          },
          {
            "Opção": "Windows 11",
            "Como obter": "`irm https://llamastash.dev/install.ps1 | iex`"
          },
          {
            "Opção": "Homebrew",
            "Como obter": "`brew install llamastash`"
          },
          {
            "Opção": "Rust",
            "Como obter": "`cargo install llamastash`"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis"
          },
          {
            "Opção": "Site",
            "Como obter": "[llamastash.dev](https://llamastash.dev)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/llamastash/llamastash](https://github.com/llamastash/llamastash)"
          }
        ],
        "note": "O assistente baixa um servidor llama.cpp e um primeiro modelo, então precisa de internet no primeiro uso. Depois há uma opção offline."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Os modelos rodam na sua máquina e o proxy ouve em 127.0.0.1 por padrão.** A política de segurança diz que nenhuma telemetria é guardada ou transmitida.",
          "Configuração, downloads e recomendações contatam servidores externos, salvo quando a opção offline se aplica. A PromptQuorum não monitorou o tráfego."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores** que trabalham no terminal e alternam entre vários modelos locais.",
          "**Usuários de agentes de código** que querem um endpoint local.",
          "**Não é para quem procura um app gráfico nem para organizações que não possam aceitar os termos adicionais.**"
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
            "Principal diferença": "Proxy que alterna servidores de modelos que você configura"
          },
          {
            "App": "[Lemonade](/pt/power-local-llm/lemonade-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Servidor de IA local com app de desktop e linha de comando"
          },
          {
            "App": "[RamaLama](/pt/power-local-llm/ramalama-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Roda modelos dentro de contêineres"
          }
        ],
        "note": "Com base nas análises ligadas; nenhuma foi medida contra o LlamaStash."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Ele aproveita meus modelos do Ollama?",
            "a": "O projeto diz que varre as pastas do Ollama, Hugging Face e LM Studio e lista os GGUF encontrados."
          },
          {
            "q": "Pode substituir o Ollama?",
            "a": "Há um modo de compatibilidade opcional na porta 11434, desligado por padrão."
          },
          {
            "q": "Existe app gráfico?",
            "a": "Nenhum app de desktop é documentado. Há interface de terminal e uma página no navegador com a interface web do llama.cpp do modelo ativo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O LlamaStash serve a quem usa o terminal e quer iniciar vários modelos locais e acessá-los por um só endereço. Deixe o modo de rede para redes confiáveis e leia os termos adicionais do README antes de adotar. Se você só precisa alternar servidores que já configura, o llama-swap é a escolha mais enxuta."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Official site](https://llamastash.dev)",
          "[GitHub repository and README](https://github.com/llamastash/llamastash)",
          "[LICENSE file](https://github.com/llamastash/llamastash/blob/main/LICENSE)",
          "[Usage reference](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)",
          "[Security policy](https://github.com/llamastash/llamastash/blob/main/SECURITY.md)",
          "[Install notes](https://github.com/llamastash/llamastash/blob/main/INSTALL.md)",
          "[Release v0.12.1](https://github.com/llamastash/llamastash/releases/tag/v0.12.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do llama-swap](/pt/power-local-llm/llama-swap-review)",
          "[Análise do Lemonade](/pt/power-local-llm/lemonade-review)",
          "[Análise do RamaLama](/pt/power-local-llm/ramalama-review)",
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
    "title": "LlamaStash：MITでもREADMEに利用制限",
    "seoTitle": "LlamaStash：MITでもREADMEに利用制限",
    "intro": "LlamaStashはRust製のツールで、ターミナル画面やコマンドからローカルのモデルサーバーを起動・監視し、OpenAI互換のプロキシを前段に置きます。標準エンジンはllama.cppで、vLLMとSGLangは実験的機能とされています。本記事は公式サイト、GitHubリポジトリ、文書、リリースを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "LlamaStashはターミナルからローカルモデルを起動し、1つのプロキシで提供します。READMEにはMITのライセンス本文にない軍事利用の禁止が書かれています。",
    "twitterDescription": "LlamaStashはターミナルからローカルモデルを起動し、1つのプロキシで提供します。READMEにはMITのライセンス本文にない軍事利用の禁止が書かれています。",
    "audience": "ターミナルに慣れていて、ローカルモデルの接続先をコーディングツール向けに1つにまとめたい人向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamastash レビュー",
    "targetKeywords": [
      "llamastash レビュー",
      "llamastash インストール",
      "llamastash ライセンス",
      "llamastash プロキシ",
      "llamastash llama-swap 比較"
    ],
    "current_models_mentioned": [
      "GGUF models"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "ROCm",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**LlamaStashは、ローカルモデルを起動して1つのプロキシから提供するターミナルツールです。** **LICENSEファイルはMITですが、READMEには軍事目的を除外する利用条件もあるため、業務で使う前に確認してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "LlamaStashは純粋なMITソフトですか？",
        "answer": "LICENSEファイルはMITです。READMEに利用条件の節が追加されているため、該当しそうな場合は法務に相談してください。",
        "bullets": [
          "READMEは善のために使うことを求めています。",
          "情報機関を含む軍事目的も除外しています。",
          "どちらの文もLICENSEファイルにはありません。"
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
        "label": "LlamaStashとは",
        "anchor": "what-is-llamastash"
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
            "text": "LlamaStashは、ターミナル画面、コマンド、常駐プロセス、OpenAI互換プロキシを1つにしたバイナリです。"
          },
          {
            "type": "plain-terms",
            "text": "モデルを選ぶと適したエンジンが起動し、アプリは1つのローカルアドレスに接続します。"
          }
        ],
        "items": [
          "保守状況：v0.12.1は2026年11月23日公開で、放置の警告は該当しません。",
          "ライセンス本文はMIT、READMEに利用条件あり。価格は無料。",
          "対応表記はLinux、macOS、Windows 11。",
          "開発段階：ベータ版で、WindowsとmacOSはLinuxほど検証されていないとしています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、リポジトリ、文書、リリースに基づきます。PromptQuorumは実行も公開ベンチマークの検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**利用条件。** [README](https://github.com/llamastash/llamastash#terms-of-use)は、善のために使い、情報機関を含む軍事目的には使わないとしています。LICENSEファイルは通常のMITです。ライセンス規定のある組織は事前に確認してください。",
          "**localhostはキーなし。** [使い方の資料](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)によれば、初期状態のローカル接続には認証がなく、同じマシンの他のユーザーも要求を送れます。共有マシンでは使わないでください。",
          "**ネットワークはTLSなし。** LANモードはキーを必須にしますが、同資料によると通信は暗号化されないHTTPです。信頼できるネットワーク内かリバースプロキシの後ろで使います。",
          "**スクリプトでの導入。** 簡易手順はスクリプトを直接シェルに渡します。内容を確認するか、パッケージ管理ツールを使ってください。"
        ]
      },
      "overview": {
        "id": "what-is-llamastash",
        "title": "LlamaStashとは",
        "content": [
          "**LlamaStashはHugging Face、Ollama、LM StudioのフォルダーからGGUFファイルを見つけ、llama.cppで起動して要求を振り分けます。** 設定に登録した他のOpenAI互換サーバーも動かせます。",
          "環境に合うllama.cppサーバーを導入する初期設定ウィザード、モデル推薦、Anthropic Messages対応、コーディングツール起動支援があるとしています。セキュリティ方針では、テレメトリの保存も送信もしないとしています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**スクリプトかパッケージ管理ツールで導入し、`llamastash init`を実行します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "macOS、Linux",
            "入手方法": "`curl -fsSL https://llamastash.dev/install.sh | sh`"
          },
          {
            "項目": "Windows 11",
            "入手方法": "`irm https://llamastash.dev/install.ps1 | iex`"
          },
          {
            "項目": "Homebrew",
            "入手方法": "`brew install llamastash`"
          },
          {
            "項目": "Rust",
            "入手方法": "`cargo install llamastash`"
          },
          {
            "項目": "価格",
            "入手方法": "無料"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[llamastash.dev](https://llamastash.dev)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/llamastash/llamastash](https://github.com/llamastash/llamastash)"
          }
        ],
        "note": "初回はllama.cppサーバーと最初のモデルを取得するためインターネット接続が必要です。以降はオフライン指定ができます。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**モデルは手元で動き、プロキシは初期状態で127.0.0.1を待ち受けます。** セキュリティ方針はテレメトリを保存も送信もしないと述べています。",
          "オフライン指定が効く場合を除き、設定、取得、推薦で外部に接続します。通信内容はPromptQuorumでは監視していません。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "ターミナル中心で複数のローカルモデルを切り替える**開発者**。",
          "ローカルの接続先がほしい**コーディングエージェント利用者**。",
          "**画面操作のデスクトップアプリを求める人や、追加条件を受け入れられない組織には向きません。**"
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
            "主な違い": "自分で設定したモデルサーバーを切り替えるプロキシ"
          },
          {
            "アプリ": "[Lemonade](/ja/power-local-llm/lemonade-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格 / ライセンス": "無料 / Apache-2.0",
            "主な違い": "デスクトップアプリとコマンドを持つローカルAIサーバー"
          },
          {
            "アプリ": "[RamaLama](/ja/power-local-llm/ramalama-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "コンテナ内でモデルを実行"
          }
        ],
        "note": "リンク先の記事に基づきます。LlamaStashとの性能比較はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "手元のOllamaモデルは使えますか？",
            "a": "Ollama、Hugging Face、LM Studioのモデルフォルダーを走査し、見つけたGGUFを一覧にするとしています。"
          },
          {
            "q": "Ollamaの代わりになりますか？",
            "a": "11434番ポートを使う任意の互換モードがあります。初期状態は無効です。"
          },
          {
            "q": "画面操作のアプリはありますか？",
            "a": "デスクトップアプリの記載はありません。ターミナル画面と、実行中モデルのllama.cpp Web画面を開くページがあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "LlamaStashは、複数のローカルモデルを起動して1つのアドレスで使いたいターミナル利用者に向きます。ネットワークモードは信頼できる環境に限り、導入前にREADMEの追加条件を読んでください。設定済みサーバーの切り替えだけならllama-swapが手軽です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Official site](https://llamastash.dev)",
          "[GitHub repository and README](https://github.com/llamastash/llamastash)",
          "[LICENSE file](https://github.com/llamastash/llamastash/blob/main/LICENSE)",
          "[Usage reference](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)",
          "[Security policy](https://github.com/llamastash/llamastash/blob/main/SECURITY.md)",
          "[Install notes](https://github.com/llamastash/llamastash/blob/main/INSTALL.md)",
          "[Release v0.12.1](https://github.com/llamastash/llamastash/releases/tag/v0.12.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[llama-swapレビュー](/ja/power-local-llm/llama-swap-review)",
          "[Lemonadeレビュー](/ja/power-local-llm/lemonade-review)",
          "[RamaLamaレビュー](/ja/power-local-llm/ramalama-review)",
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
    "title": "LlamaStash：MIT 之外另有使用限制条款",
    "seoTitle": "LlamaStash：MIT 之外另有使用限制条款",
    "intro": "LlamaStash 是用 Rust 编写的工具，可在终端界面或命令行中启动并监管本地模型服务器，并在前面提供一个 OpenAI 兼容代理。默认引擎是 llama.cpp，vLLM 与 SGLang 标注为实验性。本文依据 2026年12月25日查阅的官网、GitHub 仓库、文档和发布版本；PromptQuorum 未安装也未测试。",
    "metaDescription": "LlamaStash 在终端中启动本地模型，并用一个代理对外提供服务。其 README 另写有禁止军事用途的条款，而 MIT 许可证文件中并无此内容，使用前应留意。",
    "twitterDescription": "LlamaStash 在终端中启动本地模型，并用一个代理对外提供服务。其 README 另写有禁止军事用途的条款，而 MIT 许可证文件中并无此内容，使用前应留意。",
    "audience": "习惯使用终端、运行本地模型并想给编程工具一个统一地址的人。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamastash 评测",
    "targetKeywords": [
      "llamastash 评测",
      "llamastash 安装",
      "llamastash 许可证",
      "llamastash 代理",
      "llamastash 对比 llama-swap"
    ],
    "current_models_mentioned": [
      "GGUF models"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "ROCm",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**LlamaStash 是一款启动本地模型并通过单一代理提供服务的终端工具。** **它的 LICENSE 文件是 MIT，但 README 另有排除军事用途的使用条款，工作中使用前请先确认。**",
    "quickAnswerTop": {
      "zh": {
        "question": "LlamaStash 是单纯的 MIT 软件吗？",
        "answer": "LICENSE 文件是。README 另外增加了使用条款一节；若可能涉及你，请咨询法务。",
        "bullets": [
          "README 称软件应用于行善而非作恶。",
          "同时排除军事用途，包括情报机构。",
          "LICENSE 文件中没有这两句话。"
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
        "label": "LlamaStash 是什么？",
        "anchor": "what-is-llamastash"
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
            "text": "LlamaStash 是一个集终端界面、命令行、后台进程和 OpenAI 兼容代理于一体的二进制文件。"
          },
          {
            "type": "plain-terms",
            "text": "你选择模型，它启动合适的引擎，应用只需连接一个本地地址。"
          }
        ],
        "items": [
          "维护情况：v0.12.1 发布于 2026年11月23日，不适用停更警告。",
          "许可证文件为 MIT，README 另有使用条款。价格：免费。",
          "标明平台：Linux、macOS 和 Windows 11。",
          "阶段：项目自称测试版，并称 Windows 与 macOS 的测试不如 Linux 充分。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、仓库、文档和发布版本。PromptQuorum 未运行 LlamaStash，也未核验其公布的性能数据。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**使用条款。** [README](https://github.com/llamastash/llamastash#terms-of-use) 写明软件应用于行善，且不得用于军事目的，包括情报机构。LICENSE 文件是普通 MIT。有许可合规要求的组织应事先确认。",
          "**本机访问无密钥。** [使用参考](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)说明默认的本机代理没有认证，同一台机器上的其他用户也能发请求。请勿在共享主机上运行。",
          "**联网模式无 TLS。** 同一参考称局域网模式要求密钥，但以未加密的 HTTP 传输。仅在可信网络使用，或放在反向代理之后。",
          "**脚本安装。** 快速方式把脚本直接交给 shell 执行；请先阅读，或改用包管理器。"
        ]
      },
      "overview": {
        "id": "what-is-llamastash",
        "title": "LlamaStash 是什么？",
        "content": [
          "**LlamaStash 从 Hugging Face、Ollama 和 LM Studio 的目录中找到 GGUF 文件，用 llama.cpp 启动并转发请求。** 也可运行在配置中声明的其他 OpenAI 兼容服务器。",
          "项目列出的功能包括按硬件安装 llama.cpp 服务器的向导、模型推荐、Anthropic Messages 端点和编程工具启动辅助。安全政策称后台进程不保存也不发送遥测数据。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**用脚本或包管理器安装，然后运行 `llamastash init`。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS、Linux",
            "获取方式": "`curl -fsSL https://llamastash.dev/install.sh | sh`"
          },
          {
            "项目": "Windows 11",
            "获取方式": "`irm https://llamastash.dev/install.ps1 | iex`"
          },
          {
            "项目": "Homebrew",
            "获取方式": "`brew install llamastash`"
          },
          {
            "项目": "Rust",
            "获取方式": "`cargo install llamastash`"
          },
          {
            "项目": "价格",
            "获取方式": "免费"
          },
          {
            "项目": "官方网站",
            "获取方式": "[llamastash.dev](https://llamastash.dev)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/llamastash/llamastash](https://github.com/llamastash/llamastash)"
          }
        ],
        "note": "向导会下载 llama.cpp 服务器和首个模型，因此首次运行需要联网。之后可以使用离线开关。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**模型在你的电脑上运行，代理默认监听 127.0.0.1。** 安全政策称不保存也不传输遥测数据。",
          "除离线开关适用的情况外，安装配置、下载和推荐会访问外部服务器。PromptQuorum 未监测网络流量。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "习惯终端、在多个本地模型间切换的**开发者**。",
          "想要本地接口的**编程智能体用户**。",
          "**不适合想要图形桌面应用的人，或无法接受附加条款的组织。**"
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
            "主要区别": "在你自行配置的模型服务器间切换的代理"
          },
          {
            "应用": "[Lemonade](/zh/power-local-llm/lemonade-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "带桌面应用和命令行的本地 AI 服务器"
          },
          {
            "应用": "[RamaLama](/zh/power-local-llm/ramalama-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "在容器中运行模型"
          }
        ],
        "note": "依据链接中的文章；未与 LlamaStash 做性能对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能用已有的 Ollama 模型吗？",
            "a": "项目称会扫描 Ollama、Hugging Face 和 LM Studio 的模型目录并列出找到的 GGUF 文件。"
          },
          {
            "q": "能替代 Ollama 吗？",
            "a": "有一个可选的兼容模式使用 11434 端口，默认关闭。"
          },
          {
            "q": "有图形应用吗？",
            "a": "文档中没有桌面应用。提供终端界面，以及打开运行中模型的 llama.cpp 网页界面的页面。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "LlamaStash 适合想启动多个本地模型并用一个地址访问的终端用户。联网模式只用于可信网络，采用前请阅读 README 中的附加条款。若只需在已配置好的服务器间切换，llama-swap 更专注。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Official site](https://llamastash.dev)",
          "[GitHub repository and README](https://github.com/llamastash/llamastash)",
          "[LICENSE file](https://github.com/llamastash/llamastash/blob/main/LICENSE)",
          "[Usage reference](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)",
          "[Security policy](https://github.com/llamastash/llamastash/blob/main/SECURITY.md)",
          "[Install notes](https://github.com/llamastash/llamastash/blob/main/INSTALL.md)",
          "[Release v0.12.1](https://github.com/llamastash/llamastash/releases/tag/v0.12.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[llama-swap 评测解读](/zh/power-local-llm/llama-swap-review)",
          "[Lemonade 评测解读](/zh/power-local-llm/lemonade-review)",
          "[RamaLama 评测解读](/zh/power-local-llm/ramalama-review)",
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
    "title": "LlamaStash: رخصة MIT وملف README يضيف قيداً على الاستخدام",
    "seoTitle": "LlamaStash: رخصة MIT وملف README يضيف قيداً على الاستخدام",
    "intro": "LlamaStash أداة مكتوبة بلغة Rust تشغّل خوادم النماذج المحلية وتراقبها من واجهة طرفية أو سطر الأوامر، وتضع أمامها وكيلاً متوافقاً مع OpenAI. المحرك الافتراضي llama.cpp، بينما يوصف vLLM وSGLang بأنهما تجريبيان. تستند المراجعة إلى الموقع الرسمي ومستودع GitHub ووثائقه وإصداراته، وقُرئت في 25 ديسمبر 2026؛ لم تثبّته PromptQuorum ولم تختبره.",
    "metaDescription": "يشغّل LlamaStash نماذج محلية من الطرفية عبر وكيل واحد. ويضيف ملف README حظراً للاستخدام العسكري لا يوجد في ملف ترخيص MIT الخاص بالمشروع.",
    "twitterDescription": "يشغّل LlamaStash نماذج محلية من الطرفية عبر وكيل واحد. ويضيف ملف README حظراً للاستخدام العسكري لا يوجد في ملف ترخيص MIT الخاص بالمشروع.",
    "audience": "من يرتاح للطرفية ويشغّل نماذج محلية ويريد عنواناً واحداً لأدوات البرمجة.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة llamastash",
    "targetKeywords": [
      "مراجعة llamastash",
      "تثبيت llamastash",
      "ترخيص llamastash",
      "وكيل llamastash",
      "llamastash مقابل llama-swap"
    ],
    "current_models_mentioned": [
      "GGUF models"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "ROCm",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**LlamaStash أداة طرفية تشغّل النماذج المحلية وتقدمها عبر وكيل واحد.** **ملف LICENSE برخصة MIT، لكن README يضيف شروط استخدام تستبعد الأغراض العسكرية، فراجعها قبل استخدامه في العمل.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل LlamaStash برنامج MIT فقط؟",
        "answer": "ملف LICENSE كذلك. ويضيف README قسماً لشروط الاستخدام، فاستشر مختصاً قانونياً إن كانت قد تنطبق عليك.",
        "bullets": [
          "يقول README إن البرنامج يُستخدم للخير لا للشر.",
          "ويستبعد الأغراض العسكرية بما فيها أجهزة الاستخبارات.",
          "ولا ترد أي من الجملتين في ملف LICENSE."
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
        "label": "ما هو LlamaStash؟",
        "anchor": "what-is-llamastash"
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
            "text": "LlamaStash ملف تنفيذي واحد يجمع واجهة طرفية وسطر أوامر وخدمة خلفية ووكيلاً متوافقاً مع OpenAI."
          },
          {
            "type": "plain-terms",
            "text": "تختار نموذجاً فيشغّل المحرك المناسب، وتتصل تطبيقاتك بعنوان محلي واحد."
          }
        ],
        "items": [
          "الصيانة: الإصدار v0.12.1 بتاريخ 23 نوفمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "ملف الترخيص: MIT، ويضيف README شروط استخدام. السعر: مجاني.",
          "المنصات المذكورة: Linux وmacOS وWindows 11.",
          "المرحلة: يصف المشروع نفسه بأنه تجريبي ويقول إن Windows وmacOS أقل اختباراً من Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى الموقع والمستودع والوثائق والإصدارات. لم تشغّل PromptQuorum البرنامج ولم تتحقق من قياساته المنشورة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**شروط الاستخدام.** يقول [README](https://github.com/llamastash/llamastash#terms-of-use) إن البرنامج يُستخدم للخير وليس لأغراض عسكرية بما فيها أجهزة الاستخبارات. أما ملف LICENSE فرخصة MIT عادية. على المؤسسات ذات قواعد الترخيص توضيح ذلك أولاً.",
          "**لا مفتاح على localhost.** يذكر [مرجع الاستخدام](https://github.com/llamastash/llamastash/blob/main/docs/usage.md) أن الوكيل المحلي الافتراضي بلا مصادقة، فيمكن لمستخدمين آخرين على الجهاز إرسال طلبات. لا تشغّله على جهاز مشترك.",
          "**لا TLS على الشبكة.** يتطلب وضع الشبكة المحلية مفتاحاً لكنه ينقل HTTP غير مشفّر وفق المرجع نفسه. استخدمه في شبكة موثوقة أو خلف وكيل عكسي.",
          "**التثبيت بالسكربت.** الطريقة السريعة تمرر سكربتاً إلى الصدفة مباشرة؛ اقرأه أولاً أو استخدم مدير حزم."
        ]
      },
      "overview": {
        "id": "what-is-llamastash",
        "title": "ما هو LlamaStash؟",
        "content": [
          "**يعثر LlamaStash على ملفات GGUF في مجلدات Hugging Face وOllama وLM Studio ويشغّلها بمحرك llama.cpp ويوجّه الطلبات إليها.** ويمكنه تشغيل خوادم أخرى متوافقة مع OpenAI تُعرَّف في إعداداته.",
          "يذكر المشروع معالج إعداد يثبّت خادم llama.cpp المناسب لعتادك، وموصياً بالنماذج، ونقطة Anthropic Messages، ومساعدات لأدوات البرمجة. وتقول سياسة الأمان إن الخدمة لا تخزّن القياس عن بُعد ولا ترسله."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ثبّت بالسكربت أو بمدير حزم ثم شغّل `llamastash init`.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "macOS وLinux",
            "طريقة الحصول": "`curl -fsSL https://llamastash.dev/install.sh | sh`"
          },
          {
            "الخيار": "Windows 11",
            "طريقة الحصول": "`irm https://llamastash.dev/install.ps1 | iex`"
          },
          {
            "الخيار": "Homebrew",
            "طريقة الحصول": "`brew install llamastash`"
          },
          {
            "الخيار": "Rust",
            "طريقة الحصول": "`cargo install llamastash`"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[llamastash.dev](https://llamastash.dev)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/llamastash/llamastash](https://github.com/llamastash/llamastash)"
          }
        ],
        "note": "ينزّل المعالج خادم llama.cpp ونموذجاً أولياً، لذا يحتاج التشغيل الأول إلى الإنترنت. وتوجد لاحقاً خيارات للعمل دون اتصال."
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**تعمل النماذج على جهازك ويستمع الوكيل على 127.0.0.1 افتراضياً.** وتقول سياسة الأمان إنه لا يُخزَّن قياس عن بُعد ولا يُرسَل.",
          "يتصل الإعداد والتنزيل والتوصيات بخوادم خارجية ما لم ينطبق خيار عدم الاتصال. ولم تراقب PromptQuorum حركة البيانات."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطورون** الذين يعملون في الطرفية ويتنقلون بين عدة نماذج محلية.",
          "**مستخدمو وكلاء البرمجة** الذين يريدون نقطة وصول محلية.",
          "**لا يناسب من يريد تطبيقاً رسومياً أو المؤسسات التي لا تقبل الشروط الإضافية.**"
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
            "الفرق الرئيسي": "وكيل يبدّل بين خوادم نماذج تضبطها بنفسك"
          },
          {
            "التطبيق": "[Lemonade](/ar/power-local-llm/lemonade-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "خادم ذكاء اصطناعي محلي بتطبيق مكتبي وسطر أوامر"
          },
          {
            "التطبيق": "[RamaLama](/ar/power-local-llm/ramalama-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "يشغّل النماذج داخل حاويات"
          }
        ],
        "note": "استناداً إلى المقالات المرتبطة؛ لم تُجرَ مقارنة أداء مع LlamaStash."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يستخدم نماذج Ollama الموجودة؟",
            "a": "يقول المشروع إنه يفحص مجلدات Ollama وHugging Face وLM Studio ويسرد ملفات GGUF."
          },
          {
            "q": "هل يمكنه الحلول محل Ollama؟",
            "a": "هناك وضع توافق اختياري على المنفذ 11434، وهو معطّل افتراضياً."
          },
          {
            "q": "هل يوجد تطبيق رسومي؟",
            "a": "لا يُذكر تطبيق مكتبي. توجد واجهة طرفية وصفحة متصفح تفتح واجهة llama.cpp للنموذج العامل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب LlamaStash مستخدمي الطرفية الذين يريدون تشغيل عدة نماذج محلية والوصول إليها بعنوان واحد. اقصر وضع الشبكة على الشبكات الموثوقة واقرأ الشروط الإضافية في README قبل اعتماده. وإن كان المطلوب تبديل خوادم مضبوطة فقط فإن llama-swap أضيق وأبسط."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Official site](https://llamastash.dev)",
          "[GitHub repository and README](https://github.com/llamastash/llamastash)",
          "[LICENSE file](https://github.com/llamastash/llamastash/blob/main/LICENSE)",
          "[Usage reference](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)",
          "[Security policy](https://github.com/llamastash/llamastash/blob/main/SECURITY.md)",
          "[Install notes](https://github.com/llamastash/llamastash/blob/main/INSTALL.md)",
          "[Release v0.12.1](https://github.com/llamastash/llamastash/releases/tag/v0.12.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة llama-swap](/ar/power-local-llm/llama-swap-review)",
          "[مراجعة Lemonade](/ar/power-local-llm/lemonade-review)",
          "[مراجعة RamaLama](/ar/power-local-llm/ramalama-review)",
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
    "title": "LlamaStash: MIT 라이선스에 README 사용 제한",
    "seoTitle": "LlamaStash: MIT 라이선스에 README 사용 제한",
    "intro": "LlamaStash는 터미널 화면이나 명령줄에서 로컬 모델 서버를 실행·관리하고 앞단에 OpenAI 호환 프록시를 두는 Rust 도구입니다. 기본 엔진은 llama.cpp이며 vLLM과 SGLang은 실험 단계로 표시됩니다. 이 글은 2026년 12월 25일에 확인한 공식 사이트, GitHub 저장소, 문서와 릴리스를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "LlamaStash는 터미널에서 로컬 모델을 실행하고 프록시 하나로 제공합니다. README에는 MIT 라이선스 파일에 없는 군사 목적 사용 금지가 적혀 있습니다.",
    "twitterDescription": "LlamaStash는 터미널에서 로컬 모델을 실행하고 프록시 하나로 제공합니다. README에는 MIT 라이선스 파일에 없는 군사 목적 사용 금지가 적혀 있습니다.",
    "audience": "터미널이 익숙하고 로컬 모델의 접속 주소를 코딩 도구용으로 하나로 모으려는 분께 맞습니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "llamastash 리뷰",
    "targetKeywords": [
      "llamastash 리뷰",
      "llamastash 설치",
      "llamastash 라이선스",
      "llamastash 프록시",
      "llamastash llama-swap 비교"
    ],
    "current_models_mentioned": [
      "GGUF models"
    ],
    "current_hardware_mentioned": [
      "CPU",
      "CUDA",
      "ROCm",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**LlamaStash는 로컬 모델을 실행해 프록시 하나로 제공하는 터미널 도구입니다.** **LICENSE 파일은 MIT이지만 README에는 군사 목적을 제외하는 사용 조건도 있으므로 업무에 쓰기 전에 확인하십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "LlamaStash는 순수한 MIT 소프트웨어입니까?",
        "answer": "LICENSE 파일은 그렇습니다. README에 사용 조건 항목이 추가되어 있으니 해당될 수 있으면 법률 자문을 받으십시오.",
        "bullets": [
          "README는 선한 목적에 쓰라고 합니다.",
          "정보기관을 포함한 군사 목적도 제외합니다.",
          "두 문장 모두 LICENSE 파일에는 없습니다."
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
        "label": "LlamaStash란 무엇입니까?",
        "anchor": "what-is-llamastash"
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
            "text": "LlamaStash는 터미널 화면, 명령줄, 백그라운드 데몬, OpenAI 호환 프록시를 담은 바이너리 하나입니다."
          },
          {
            "type": "plain-terms",
            "text": "모델을 고르면 맞는 엔진이 켜지고 앱은 로컬 주소 하나에 접속합니다."
          }
        ],
        "items": [
          "유지 관리: v0.12.1은 2026년 11월 23일 릴리스라 방치 경고 대상이 아닙니다.",
          "라이선스 파일은 MIT이며 README에 사용 조건이 있습니다. 가격: 무료.",
          "표기 플랫폼: Linux, macOS, Windows 11.",
          "단계: 프로젝트가 베타라고 밝히며 Windows와 macOS는 Linux보다 덜 검증되었다고 합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "사이트, 저장소, 문서, 릴리스를 바탕으로 합니다. PromptQuorum은 실행하거나 공개된 벤치마크를 검증하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**사용 조건.** [README](https://github.com/llamastash/llamastash#terms-of-use)는 선한 목적에 쓰고 정보기관을 포함한 군사 목적에는 쓰지 말라고 합니다. LICENSE 파일은 일반 MIT입니다. 라이선스 규정이 있는 조직은 먼저 확인하십시오.",
          "**localhost에는 키가 없습니다.** [사용 참조](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)에 따르면 기본 루프백 프록시에는 인증이 없어 같은 장비의 다른 사용자도 요청을 보낼 수 있습니다. 공용 장비에서는 쓰지 마십시오.",
          "**네트워크에는 TLS가 없습니다.** 같은 참조에 따르면 LAN 모드는 키를 요구하지만 암호화되지 않은 HTTP를 씁니다. 신뢰할 수 있는 네트워크나 리버스 프록시 뒤에서 쓰십시오.",
          "**스크립트 설치.** 빠른 설치는 스크립트를 셸에 바로 넘깁니다. 먼저 읽거나 패키지 관리자를 쓰십시오."
        ]
      },
      "overview": {
        "id": "what-is-llamastash",
        "title": "LlamaStash란 무엇입니까?",
        "content": [
          "**LlamaStash는 Hugging Face, Ollama, LM Studio 폴더에서 GGUF 파일을 찾아 llama.cpp로 실행하고 요청을 전달합니다.** 설정에 등록한 다른 OpenAI 호환 서버도 실행할 수 있습니다.",
          "하드웨어에 맞는 llama.cpp 서버를 설치하는 마법사, 모델 추천, Anthropic Messages 엔드포인트, 코딩 도구 실행 보조를 제공한다고 합니다. 보안 정책은 데몬이 원격 측정을 저장하거나 보내지 않는다고 밝힙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**스크립트나 패키지 관리자로 설치한 뒤 `llamastash init`을 실행합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS, Linux",
            "받는 방법": "`curl -fsSL https://llamastash.dev/install.sh | sh`"
          },
          {
            "항목": "Windows 11",
            "받는 방법": "`irm https://llamastash.dev/install.ps1 | iex`"
          },
          {
            "항목": "Homebrew",
            "받는 방법": "`brew install llamastash`"
          },
          {
            "항목": "Rust",
            "받는 방법": "`cargo install llamastash`"
          },
          {
            "항목": "가격",
            "받는 방법": "무료"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[llamastash.dev](https://llamastash.dev)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/llamastash/llamastash](https://github.com/llamastash/llamastash)"
          }
        ],
        "note": "마법사가 llama.cpp 서버와 첫 모델을 내려받으므로 첫 실행에는 인터넷이 필요합니다. 이후에는 오프라인 옵션이 있습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**모델은 내 장비에서 실행되고 프록시는 기본적으로 127.0.0.1에서 대기합니다.** 보안 정책은 원격 측정을 저장·전송하지 않는다고 합니다.",
          "오프라인 옵션이 적용되지 않는 한 설정, 다운로드, 추천은 외부 서버에 접속합니다. PromptQuorum은 통신을 감시하지 않았습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "터미널에서 일하며 여러 로컬 모델을 바꿔 쓰는 **개발자**.",
          "로컬 접속 지점이 필요한 **코딩 에이전트 사용자**.",
          "**그래픽 데스크톱 앱을 원하거나 추가 조건을 받아들일 수 없는 조직에는 맞지 않습니다.**"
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
            "주요 차이점": "직접 설정한 모델 서버를 교체하는 프록시"
          },
          {
            "앱": "[Lemonade](/ko/power-local-llm/lemonade-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이점": "데스크톱 앱과 명령줄이 있는 로컬 AI 서버"
          },
          {
            "앱": "[RamaLama](/ko/power-local-llm/ramalama-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이점": "컨테이너에서 모델 실행"
          }
        ],
        "note": "연결된 글을 바탕으로 했으며 LlamaStash와 성능을 비교하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "기존 Ollama 모델을 쓸 수 있습니까?",
            "a": "프로젝트에 따르면 Ollama, Hugging Face, LM Studio 모델 폴더를 검색해 GGUF 파일을 보여 줍니다."
          },
          {
            "q": "Ollama를 대신할 수 있습니까?",
            "a": "11434 포트를 쓰는 선택형 호환 모드가 있으며 기본은 꺼져 있습니다."
          },
          {
            "q": "그래픽 앱이 있습니까?",
            "a": "데스크톱 앱은 문서에 없습니다. 터미널 화면과 실행 중인 모델의 llama.cpp 웹 화면을 여는 페이지가 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "LlamaStash는 여러 로컬 모델을 켜고 주소 하나로 쓰려는 터미널 사용자에게 맞습니다. 네트워크 모드는 신뢰할 수 있는 환경에서만 쓰고, 도입 전에 README의 추가 조건을 읽으십시오. 설정해 둔 서버를 바꾸기만 하면 된다면 llama-swap이 더 간단합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Official site](https://llamastash.dev)",
          "[GitHub repository and README](https://github.com/llamastash/llamastash)",
          "[LICENSE file](https://github.com/llamastash/llamastash/blob/main/LICENSE)",
          "[Usage reference](https://github.com/llamastash/llamastash/blob/main/docs/usage.md)",
          "[Security policy](https://github.com/llamastash/llamastash/blob/main/SECURITY.md)",
          "[Install notes](https://github.com/llamastash/llamastash/blob/main/INSTALL.md)",
          "[Release v0.12.1](https://github.com/llamastash/llamastash/releases/tag/v0.12.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[llama-swap 리뷰](/ko/power-local-llm/llama-swap-review)",
          "[Lemonade 리뷰](/ko/power-local-llm/lemonade-review)",
          "[RamaLama 리뷰](/ko/power-local-llm/ramalama-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
