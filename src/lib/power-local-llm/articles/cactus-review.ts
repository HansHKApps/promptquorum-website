// Cactus Review: small on-device models for tool calls, speech and vision (Cactus Compute)
// Slug: cactus-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/cactus-compute/cactus (README, llms.txt, LICENSE), pypi.org/project/cactus-compute
// (4.4.1, 2026-12-23), huggingface.co/Cactus-Compute/cactus (platform table), cactuscompute.com (home, /needle, /privacy, /terms,
// /blog/needle-python-docs, /blog/needle-supported-devices). Fine-tuning plan prices are only on the billing page and are not stated here.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "originalSource": "https://cactuscompute.com",
    "nugget": {
      "angle": "small on-device models and their limits",
      "fact": "Cactus 4 centres on the maker’s own small Needle, Whistle and Mirage models (a Mac-only MLX command also runs Nemotron-H checkpoints); the earlier general inference SDK moved to the cactus-engine package and Needle 3 trades general chat capacity for tool calls.",
      "sourceUrl": "https://github.com/cactus-compute/cactus",
      "readDate": "2026-12-25"
    },
    "title": "Cactus Review: Small On-Device Models and Their Limits",
    "seoTitle": "Cactus Review: Small On-Device Models and Their Limits",
    "intro": "Cactus is an open-source Python package and runtime from [Cactus Compute](https://cactuscompute.com) that runs small models for tool calling, speech recognition and image understanding on your own hardware. It is aimed at developers, not at people who want a chat window.",
    "metaDescription": "Cactus runs small tool-calling, speech and vision models on your device. Check the language limits, default telemetry and cloud training terms first.",
    "twitterDescription": "Cactus review: tiny on-device models for tool calls, speech and vision, with real limits to check before you build on it.",
    "audience": "Developers who want to know what the current Cactus package runs locally, which limits apply and what the hosted fine-tuning service does with uploaded data.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cactus review",
    "targetKeywords": [
      "Cactus review",
      "cactus compute",
      "cactus needle model",
      "on-device tool calling",
      "cactus-compute python",
      "local speech recognition SDK",
      "edge AI runtime"
    ],
    "current_models_mentioned": [
      "Needle 3",
      "Whistle",
      "Mirage"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Raspberry Pi",
      "CPU"
    ],
    "leadAnswerBlock": "**Cactus is a free, Apache 2.0 toolkit for developers who want function calling, transcription or image description to run on the device itself.** **It is built around the maker’s own very small models, so it is not a way to chat with any large model you like.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is Cactus a local chatbot like Ollama?",
        "answer": "No. The current package runs Needle 3 for tool calls and extraction, Whistle for speech and Mirage for images. Cactus Compute says Needle gives up general chat capacity to do tool calls well. The exception is a Mac-only command, `cactus-mlx`, for Nemotron-H checkpoints.",
        "bullets": [
          "Installed with pip and used from Python or a command line.",
          "Runs on Mac, Linux, Windows, phones and small boards.",
          "No desktop or mobile chat app is included.",
          "Version 4.4.1 was published on December 23, 2026."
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
        "label": "What Is Cactus?",
        "anchor": "what-is-cactus"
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
        "label": "Features Stated by the Project",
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
        "label": "Limits and What We Could Not Verify",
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
            "text": "Cactus is a developer toolkit that runs small tool-calling, speech and vision models locally."
          },
          {
            "type": "plain-terms",
            "text": "You add a few lines of Python, and your program can act on a spoken or typed request without sending it to a chat service."
          }
        ],
        "items": [
          "Maintenance: version 4.4.1 reached PyPI on December 23, 2026, so no stale-project warning applies.",
          "Models: Needle 3 (tool calls, extraction, embeddings), Whistle (speech) and Mirage (images).",
          "Licence: Apache 2.0, including the prebuilt runtime binaries.",
          "Company: Cactus Compute, Inc., a Delaware corporation in the United States."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review rests on the project’s README, reference file, PyPI listing and website, read on December 25, 2026. PromptQuorum has not installed, run or benchmarked Cactus."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "content": "**Check the language and script limits, the telemetry default and the terms of the hosted fine-tuning service before you build on Cactus.**",
        "items": [
          "**Speech:** Whistle transcribes English, German, French, Spanish, Italian, Dutch and Polish.",
          "**Image text:** the Mirage text reader reads Latin script only, according to the reference file.",
          "**Telemetry:** anonymous usage counts are on by default; set `CACTUS_TELEMETRY=0` or `DO_NOT_TRACK=1` to switch them off.",
          "**Cloud training:** the [Terms](https://cactuscompute.com/terms) of the hosted platform let the company use uploaded datasets to train its models; the [Privacy Policy](https://cactuscompute.com/privacy) describes how to object.",
          "**Name change:** the earlier general inference SDK now ships as `cactus-engine`, and Needle 2 stays on a legacy branch."
        ]
      },
      "overview": {
        "id": "what-is-cactus",
        "title": "What Is Cactus?",
        "content": [
          "**Cactus is a Python package, `cactus-compute`, plus native engine binaries that load small model files and run them on the local processor.** You register your own functions, type or speak a request, and the model returns which function to call with which arguments, or your program runs it directly.",
          "Each answer carries a confidence score, so an application can act, ask the user to confirm or hand the request to a larger model. Cactus Compute calls this hybrid routing; what happens with a doubtful request is up to your code."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Cactus is installed with `pip install -U cactus-compute`; engine and model files are fetched from Hugging Face on first use.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Python package",
            "How to get it": "`pip install -U cactus-compute` ([PyPI](https://pypi.org/project/cactus-compute/))"
          },
          {
            "Option": "Website",
            "How to get it": "[cactuscompute.com](https://cactuscompute.com)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/cactus-compute/cactus](https://github.com/cactus-compute/cactus)"
          },
          {
            "Option": "Native binaries",
            "How to get it": "[Platform list](https://cactuscompute.com/blog/needle-supported-devices)"
          },
          {
            "Option": "Price",
            "How to get it": "Free package; hosted fine-tuning is a paid plan"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[cactuscompute.com/privacy](https://cactuscompute.com/privacy) (covers the hosted platform)"
          }
        ],
        "note": "A terminal and Python are required. There is no installer with a graphical interface."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The base package needs Python 3.9 or later; the Mac-only MLX command has higher requirements.**"
        ],
        "columns": [
          "Item",
          "What the project states"
        ],
        "rows": [
          {
            "Item": "Python",
            "What the project states": "3.9 or later"
          },
          {
            "Item": "Desktop wheels",
            "What the project states": "macOS, Linux and Windows"
          },
          {
            "Item": "Other targets",
            "What the project states": "Android, iOS, watchOS, tvOS, browser, WASI"
          },
          {
            "Item": "MLX command",
            "What the project states": "Apple silicon, macOS 26+, Python 3.12+"
          },
          {
            "Item": "Internet",
            "What the project states": "First download; offline setup is documented"
          },
          {
            "Item": "Training extra",
            "What the project states": "JAX stack through `cactus-compute[train]`"
          }
        ],
        "note": "The MLX command currently supports Nemotron-H CQ checkpoints only, according to the README."
      },
      "features": {
        "id": "key-features",
        "title": "Features Stated by the Project",
        "content": [
          "**These points come from the README and the reference file; none has been tested here.**"
        ],
        "items": [
          "**Tool calling.** Python functions, Pydantic models or JSON schemas become tools, and the output is constrained to the schema.",
          "**Extraction.** Text such as an invoice line can be turned into typed fields.",
          "**Transcription.** Files or live audio, with optional word timestamps and favoured keywords.",
          "**Vision.** Mirage describes images and returns structured data.",
          "**Local fine-tuning.** LoRA training and export for Needle, Whistle and Mirage with the training extra.",
          "**Local API.** `cactus-mlx server` offers an OpenAI-compatible endpoint on Apple silicon."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The README says inference runs locally.** The package goes online to download engine and model files, and it sends the usage counts described above unless you opt out; the reference file says these never include prompts, outputs or data.",
          "Two optional paths leave the device. `cactus generate-data` creates training examples through OpenRouter with your own API key, and the hosted platform receives the files you upload to it. The Privacy Policy says staff can access uploads for support, failures, abuse reports and legal duties."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the company’s own statements, not audit results. PromptQuorum has not inspected the network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**App and device developers** who need local function calling in a small footprint.",
          "**Hobbyists with small boards** who want voice commands without a server.",
          "**Teams with a fixed set of actions** that can be expressed as tools and tested."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**Not for open chat.** Pick a general runtime if you want long conversations or writing help.",
          "**Not for other scripts in images.** Japanese, Chinese, Korean or Arabic text in pictures is outside the documented reader.",
          "**Speed and accuracy.** The company publishes its own comparisons; PromptQuorum has not reproduced them.",
          "**Plan prices.** The fine-tuning plans show prices on the billing page after sign-in, so they are not listed here."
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
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT",
            "Key difference": "General engine for many open LLMs in GGUF format"
          },
          {
            "Tool": "[Llamatik](/power-local-llm/llamatik-review)",
            "Platforms": "Android, iOS, macOS, Windows, Linux",
            "License": "MIT",
            "Key difference": "Ready offline chat app plus a Kotlin SDK"
          },
          {
            "Tool": "[Shimmy](/power-local-llm/shimmy-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "Apache 2.0",
            "Key difference": "Single-binary local API server for larger models"
          }
        ],
        "note": "Platforms and licences follow each project’s own review on this site; none was tested against Cactus."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can Cactus run without a network connection?",
            "a": "Yes, after the files are on the machine. The device guide documents an air-gapped setup, including `cactus fetch` to download the engine in advance."
          },
          {
            "q": "What happens if no tool fits my request?",
            "a": "Needle returns an empty list of calls instead of free text, so your program has to handle that case."
          },
          {
            "q": "Can I add a language to speech recognition?",
            "a": "The reference file describes fine-tuning Whistle with your own audio clips, including a `--language` setting for languages outside the seven."
          },
          {
            "q": "Is there support for coding assistants?",
            "a": "The repository ships a Cactus skill for Claude Code and Codex that points them at the reference file."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Cactus is worth a look if your product needs a few reliable actions triggered by text or voice on modest hardware, and you can live with its language limits. Choose a general runtime instead if you want to chat with large open models."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Cactus repository](https://github.com/cactus-compute/cactus): README, reference file and licence, read December 25, 2026.",
          "[cactus-compute on PyPI](https://pypi.org/project/cactus-compute/): version 4.4.1 and release date.",
          "[Python API documentation](https://cactuscompute.com/blog/needle-python-docs) and [device guide](https://cactuscompute.com/blog/needle-supported-devices).",
          "[Privacy Policy](https://cactuscompute.com/privacy) and [Terms of Service](https://cactuscompute.com/terms) of the hosted platform."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[llama.cpp Explained](/power-local-llm/llama-cpp-explained): the engine behind many local LLM tools.",
          "[Llamatik Review](/power-local-llm/llamatik-review): an offline chat app with its own SDK.",
          "[Shimmy Review](/power-local-llm/shimmy-review): a single-binary local server.",
          "[Local AI Software Directory](/directory): more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cactus Review: Small On-Device Models and Their Limits",
      "description": "Cactus runs small tool-calling, speech and vision models on your device. Check the language limits, default telemetry and cloud training terms first.",
      "url": "https://www.promptquorum.com/power-local-llm/cactus-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers adding on-device AI to apps and devices"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Cactus"
        },
        {
          "@type": "Thing",
          "name": "On-device AI"
        },
        {
          "@type": "Thing",
          "name": "Tool calling"
        },
        {
          "@type": "Thing",
          "name": "Cactus Compute"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cactus-review"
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
          "name": "Cactus Review",
          "item": "https://www.promptquorum.com/power-local-llm/cactus-review"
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
    "theme": "Mobile & Edge LLMs",
    "title": "Cactus im Test: kleine lokale Modelle und ihre Grenzen",
    "seoTitle": "Cactus im Test: kleine lokale Modelle und ihre Grenzen",
    "intro": "Cactus ist ein quelloffenes Python-Paket mit Laufzeitumgebung von [Cactus Compute](https://cactuscompute.com), das kleine Modelle für Funktionsaufrufe, Spracherkennung und Bildverständnis auf Ihrer eigenen Hardware ausführt. Es richtet sich an Entwickler, nicht an Menschen, die ein Chatfenster suchen.",
    "metaDescription": "Cactus führt kleine Modelle für Funktionsaufrufe, Sprache und Bilder lokal aus. Prüfen Sie zuerst Sprachgrenzen, Telemetrie und Cloud-Bedingungen.",
    "twitterDescription": "Cactus-Check: winzige Modelle auf dem Gerät für Funktionsaufrufe, Sprache und Bilder, mit Grenzen, die Sie vorher kennen sollten.",
    "audience": "Entwickler, die wissen wollen, was das aktuelle Cactus-Paket lokal ausführt, welche Grenzen gelten und was der gehostete Feinabstimmungsdienst mit hochgeladenen Daten macht.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cactus Test",
    "targetKeywords": [
      "Cactus Test",
      "cactus compute",
      "cactus needle modell",
      "lokale funktionsaufrufe",
      "cactus-compute python",
      "lokale spracherkennung sdk",
      "edge ki laufzeit"
    ],
    "current_models_mentioned": [
      "Needle 3",
      "Whistle",
      "Mirage"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Raspberry Pi",
      "CPU"
    ],
    "leadAnswerBlock": "**Cactus ist ein kostenloses Werkzeugpaket unter Apache 2.0 für Entwickler, bei denen Funktionsaufrufe, Transkription oder Bildbeschreibung auf dem Gerät selbst laufen sollen.** **Es baut auf den sehr kleinen Modellen des Anbieters auf und ist daher kein Weg, mit beliebigen großen Modellen zu chatten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist Cactus ein lokaler Chatbot wie Ollama?",
        "answer": "Nein. Das aktuelle Paket führt Needle 3 für Funktionsaufrufe und Datenextraktion, Whistle für Sprache und Mirage für Bilder aus. Cactus Compute schreibt, Needle verzichte auf allgemeine Chatfähigkeit, um Funktionsaufrufe gut zu beherrschen. Eine Ausnahme ist der Befehl `cactus-mlx` für Nemotron-H-Checkpoints, nur auf dem Mac.",
        "bullets": [
          "Installation per pip, Nutzung aus Python oder der Kommandozeile.",
          "Läuft auf Mac, Linux, Windows, Smartphones und kleinen Platinen.",
          "Eine Desktop- oder Mobil-Chat-App ist nicht enthalten.",
          "Version 4.4.1 wurde am 23. Dezember 2026 veröffentlicht."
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
        "label": "Was ist Cactus?",
        "anchor": "what-is-cactus"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Vom Projekt genannte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und Ungeprüftes",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
            "text": "Cactus ist ein Entwicklerpaket, das kleine Modelle für Funktionsaufrufe, Sprache und Bilder lokal ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Mit wenigen Zeilen Python kann Ihr Programm auf eine gesprochene oder getippte Bitte reagieren, ohne sie an einen Chatdienst zu senden."
          }
        ],
        "items": [
          "Pflege: Version 4.4.1 erschien am 23. Dezember 2026 auf PyPI, ein Warnhinweis für veraltete Projekte entfällt daher.",
          "Modelle: Needle 3 (Funktionsaufrufe, Extraktion, Embeddings), Whistle (Sprache) und Mirage (Bilder).",
          "Lizenz: Apache 2.0, auch für die vorkompilierten Laufzeit-Binärdateien.",
          "Unternehmen: Cactus Compute, Inc., eine Gesellschaft nach dem Recht von Delaware in den USA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Einschätzung beruht auf README, Referenzdatei, PyPI-Eintrag und Website des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat Cactus weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "content": "**Prüfen Sie vor dem Einbau die Sprach- und Schriftgrenzen, die Telemetrie-Voreinstellung und die Bedingungen des gehosteten Feinabstimmungsdienstes.**",
        "items": [
          "**Sprache:** Whistle transkribiert Englisch, Deutsch, Französisch, Spanisch, Italienisch, Niederländisch und Polnisch.",
          "**Text in Bildern:** Laut Referenzdatei liest die Texterkennung von Mirage nur lateinische Schrift.",
          "**Telemetrie:** Anonyme Nutzungszählungen sind ab Werk aktiv; `CACTUS_TELEMETRY=0` oder `DO_NOT_TRACK=1` schaltet sie ab.",
          "**Training in der Cloud:** Die [Nutzungsbedingungen](https://cactuscompute.com/terms) der gehosteten Plattform erlauben dem Unternehmen, hochgeladene Datensätze zum Training eigener Modelle zu verwenden; die [Datenschutzerklärung](https://cactuscompute.com/privacy) beschreibt den Widerspruch.",
          "**Umbenennung:** Das frühere allgemeine Inferenz-SDK heißt jetzt `cactus-engine`; Needle 2 liegt auf einem Legacy-Zweig."
        ]
      },
      "overview": {
        "id": "what-is-cactus",
        "title": "Was ist Cactus?",
        "content": [
          "**Cactus ist ein Python-Paket namens `cactus-compute` samt nativen Engine-Binärdateien, die kleine Modelldateien laden und auf dem lokalen Prozessor ausführen.** Sie registrieren eigene Funktionen, tippen oder sprechen eine Bitte, und das Modell nennt die passende Funktion mit Argumenten, oder Ihr Programm führt sie direkt aus.",
          "Jede Antwort trägt einen Konfidenzwert, sodass eine Anwendung handeln, nachfragen oder die Anfrage an ein größeres Modell weitergeben kann. Cactus Compute nennt das Hybrid-Routing; was mit unsicheren Fällen passiert, legt Ihr Code fest."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Cactus installieren Sie mit `pip install -U cactus-compute`; Engine und Modelle werden beim ersten Start von Hugging Face geladen.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Python-Paket",
            "Bezug": "`pip install -U cactus-compute` ([PyPI](https://pypi.org/project/cactus-compute/))"
          },
          {
            "Option": "Website",
            "Bezug": "[cactuscompute.com](https://cactuscompute.com)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[github.com/cactus-compute/cactus](https://github.com/cactus-compute/cactus)"
          },
          {
            "Option": "Native Binärdateien",
            "Bezug": "[Plattformliste](https://cactuscompute.com/blog/needle-supported-devices)"
          },
          {
            "Option": "Preis",
            "Bezug": "Paket kostenlos; gehostete Feinabstimmung mit Bezahlplan"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[cactuscompute.com/privacy](https://cactuscompute.com/privacy) (gilt für die gehostete Plattform)"
          }
        ],
        "note": "Sie benötigen ein Terminal und Python. Ein Installationsprogramm mit grafischer Oberfläche gibt es nicht."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Das Grundpaket braucht Python 3.9 oder neuer; der MLX-Befehl nur für den Mac verlangt mehr.**"
        ],
        "columns": [
          "Punkt",
          "Angaben des Projekts"
        ],
        "rows": [
          {
            "Punkt": "Python",
            "Angaben des Projekts": "3.9 oder neuer"
          },
          {
            "Punkt": "Desktop-Pakete",
            "Angaben des Projekts": "macOS, Linux und Windows"
          },
          {
            "Punkt": "Weitere Ziele",
            "Angaben des Projekts": "Android, iOS, watchOS, tvOS, Browser, WASI"
          },
          {
            "Punkt": "MLX-Befehl",
            "Angaben des Projekts": "Apple Silicon, macOS 26+, Python 3.12+"
          },
          {
            "Punkt": "Internet",
            "Angaben des Projekts": "Für den ersten Download; Offline-Einrichtung ist dokumentiert"
          },
          {
            "Punkt": "Training",
            "Angaben des Projekts": "JAX-Stack über `cactus-compute[train]`"
          }
        ],
        "note": "Der MLX-Befehl unterstützt laut README derzeit nur Nemotron-H-CQ-Checkpoints."
      },
      "features": {
        "id": "key-features",
        "title": "Vom Projekt genannte Funktionen",
        "content": [
          "**Diese Punkte stammen aus README und Referenzdatei; geprüft haben wir keinen davon.**"
        ],
        "items": [
          "**Funktionsaufrufe.** Python-Funktionen, Pydantic-Modelle oder JSON-Schemas werden zu Werkzeugen, und die Ausgabe ist an das Schema gebunden.",
          "**Extraktion.** Text wie eine Rechnungszeile lässt sich in typisierte Felder überführen.",
          "**Transkription.** Dateien oder Live-Audio, auf Wunsch mit Wortzeitstempeln und bevorzugten Begriffen.",
          "**Bildverständnis.** Mirage beschreibt Bilder und liefert strukturierte Daten.",
          "**Lokale Feinabstimmung.** LoRA-Training und Export für Needle, Whistle und Mirage mit dem Trainingspaket.",
          "**Lokale API.** `cactus-mlx server` bietet auf Apple Silicon einen OpenAI-kompatiblen Endpunkt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut README läuft die Inferenz lokal.** Online geht das Paket zum Laden von Engine und Modellen, und es sendet die beschriebenen Nutzungszählungen, solange Sie nicht widersprechen; laut Referenzdatei enthalten sie nie Eingaben, Ausgaben oder Daten.",
          "Zwei optionale Wege verlassen das Gerät. `cactus generate-data` erzeugt Trainingsbeispiele über OpenRouter mit Ihrem eigenen API-Schlüssel, und die gehostete Plattform erhält die Dateien, die Sie hochladen. Laut Datenschutzerklärung können Mitarbeiter Uploads für Support, Fehlersuche, Missbrauchsmeldungen und rechtliche Pflichten einsehen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Unternehmens, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**App- und Geräteentwickler**, die lokale Funktionsaufrufe mit kleinem Speicherbedarf brauchen.",
          "**Bastler mit kleinen Platinen**, die Sprachbefehle ohne Server wollen.",
          "**Teams mit festem Aktionsumfang**, der sich als Werkzeuge beschreiben und testen lässt."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Nicht für offenen Chat.** Für lange Gespräche oder Schreibhilfe eignet sich eine allgemeine Laufzeitumgebung.",
          "**Nicht für andere Schriften in Bildern.** Japanischer, chinesischer, koreanischer oder arabischer Text in Fotos liegt außerhalb der dokumentierten Erkennung.",
          "**Tempo und Genauigkeit.** Das Unternehmen veröffentlicht eigene Vergleiche; PromptQuorum hat sie nicht nachgestellt.",
          "**Planpreise.** Die Preise der Feinabstimmung stehen erst auf der Abrechnungsseite nach der Anmeldung und fehlen hier."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Werkzeug",
          "Plattformen",
          "Lizenz",
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT",
            "Wesentlicher Unterschied": "Allgemeine Engine für viele offene LLMs im GGUF-Format"
          },
          {
            "Werkzeug": "[Llamatik](/de/power-local-llm/llamatik-review)",
            "Plattformen": "Android, iOS, macOS, Windows, Linux",
            "Lizenz": "MIT",
            "Wesentlicher Unterschied": "Fertige Offline-Chat-App plus Kotlin-SDK"
          },
          {
            "Werkzeug": "[Shimmy](/de/power-local-llm/shimmy-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "Apache 2.0",
            "Wesentlicher Unterschied": "Lokaler API-Server als einzelne Datei für größere Modelle"
          }
        ],
        "note": "Plattformen und Lizenzen folgen den jeweiligen Beiträgen auf dieser Website; keines wurde gegen Cactus getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Läuft Cactus ohne Netzverbindung?",
            "a": "Ja, sobald die Dateien auf dem Gerät liegen. Der Geräteleitfaden beschreibt eine abgeschottete Einrichtung, unter anderem mit `cactus fetch` zum Vorab-Download der Engine."
          },
          {
            "q": "Was passiert, wenn kein Werkzeug passt?",
            "a": "Needle liefert eine leere Liste von Aufrufen statt Freitext, Ihr Programm muss diesen Fall also abfangen."
          },
          {
            "q": "Kann ich der Spracherkennung eine Sprache beibringen?",
            "a": "Die Referenzdatei beschreibt die Feinabstimmung von Whistle mit eigenen Audioclips, einschließlich `--language` für Sprachen außerhalb der sieben."
          },
          {
            "q": "Gibt es Unterstützung für Coding-Assistenten?",
            "a": "Das Repository liefert einen Cactus-Skill für Claude Code und Codex, der auf die Referenzdatei verweist."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Cactus lohnt einen Blick, wenn Ihr Produkt wenige verlässliche Aktionen per Text oder Stimme auf bescheidener Hardware auslösen soll und die Sprachgrenzen für Sie tragbar sind. Wenn Sie mit großen offenen Modellen chatten möchten, wählen Sie eine allgemeine Laufzeitumgebung."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Cactus-Repository](https://github.com/cactus-compute/cactus): README, Referenzdatei und Lizenz, gelesen am 25. Dezember 2026.",
          "[cactus-compute auf PyPI](https://pypi.org/project/cactus-compute/): Version 4.4.1 und Veröffentlichungsdatum.",
          "[Python-API-Dokumentation](https://cactuscompute.com/blog/needle-python-docs) und [Geräteleitfaden](https://cactuscompute.com/blog/needle-supported-devices).",
          "[Datenschutzerklärung](https://cactuscompute.com/privacy) und [Nutzungsbedingungen](https://cactuscompute.com/terms) der gehosteten Plattform."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[llama.cpp erklärt](/de/power-local-llm/llama-cpp-explained): die Engine hinter vielen lokalen LLM-Werkzeugen.",
          "[Llamatik im Test](/de/power-local-llm/llamatik-review): eine Offline-Chat-App mit eigenem SDK.",
          "[Shimmy im Test](/de/power-local-llm/shimmy-review): ein lokaler Server als einzelne Datei.",
          "[Verzeichnis lokaler KI-Software](/de/directory): weitere Werkzeuge für lokale KI."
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
    "theme": "Mobile & Edge LLMs",
    "title": "Test de Cactus : petits modèles embarqués et limites",
    "seoTitle": "Test de Cactus : petits modèles embarqués et limites",
    "intro": "Cactus est un paquet Python open source accompagné d’un moteur d’exécution de [Cactus Compute](https://cactuscompute.com). Il fait tourner de petits modèles d’appel de fonctions, de reconnaissance vocale et d’analyse d’images sur votre propre matériel. Il vise les développeurs, pas les personnes qui cherchent une fenêtre de discussion.",
    "metaDescription": "Cactus exécute de petits modèles d’outils, de voix et de vision sur votre appareil. Vérifiez d’abord les langues, la télémétrie et les conditions cloud.",
    "twitterDescription": "Cactus : de très petits modèles embarqués pour les outils, la voix et la vision, avec des limites à connaître avant de développer.",
    "audience": "Développeurs qui veulent savoir ce que le paquet Cactus actuel exécute en local, ses limites et ce que le service d’ajustement hébergé fait des données envoyées.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test Cactus",
    "targetKeywords": [
      "test Cactus",
      "cactus compute",
      "modèle needle cactus",
      "appel de fonctions local",
      "cactus-compute python",
      "reconnaissance vocale locale sdk",
      "moteur ia embarquée"
    ],
    "current_models_mentioned": [
      "Needle 3",
      "Whistle",
      "Mirage"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Raspberry Pi",
      "CPU"
    ],
    "leadAnswerBlock": "**Cactus est une boîte à outils gratuite sous Apache 2.0 pour les développeurs qui veulent que l’appel de fonctions, la transcription ou la description d’images restent sur l’appareil.** **Elle repose sur les très petits modèles de l’éditeur : ce n’est donc pas un moyen de discuter avec le grand modèle de votre choix.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Cactus est-il un chatbot local comme Ollama ?",
        "answer": "Non. Le paquet actuel exécute Needle 3 pour les appels de fonctions et l’extraction, Whistle pour la voix et Mirage pour les images. Cactus Compute indique que Needle renonce à la discussion générale pour bien appeler les outils. Exception : la commande `cactus-mlx`, réservée au Mac, pour les checkpoints Nemotron-H.",
        "bullets": [
          "Installation avec pip, utilisation depuis Python ou en ligne de commande.",
          "Fonctionne sur Mac, Linux, Windows, téléphones et petites cartes.",
          "Aucune application de discussion n’est fournie.",
          "La version 4.4.1 date du 23 décembre 2026."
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
        "label": "Qu’est-ce que Cactus ?",
        "anchor": "what-is-cactus"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions annoncées par le projet",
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
        "label": "Limites et points non vérifiés",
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
            "text": "Cactus est une boîte à outils pour développeurs qui exécute en local de petits modèles d’outils, de voix et de vision."
          },
          {
            "type": "plain-terms",
            "text": "Avec quelques lignes de Python, votre programme réagit à une demande dictée ou tapée sans l’envoyer à un service de discussion."
          }
        ],
        "items": [
          "Maintenance : la version 4.4.1 est arrivée sur PyPI le 23 décembre 2026, aucun avertissement d’abandon ne s’applique.",
          "Modèles : Needle 3 (outils, extraction, embeddings), Whistle (voix) et Mirage (images).",
          "Licence : Apache 2.0, binaires précompilés compris.",
          "Entreprise : Cactus Compute, Inc., société du Delaware, aux États-Unis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le README, le fichier de référence, la fiche PyPI et le site du projet, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Cactus."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "content": "**Avant de bâtir sur Cactus, vérifiez les limites de langues et d’écritures, la télémétrie par défaut et les conditions du service d’ajustement hébergé.**",
        "items": [
          "**Voix :** Whistle transcrit l’anglais, l’allemand, le français, l’espagnol, l’italien, le néerlandais et le polonais.",
          "**Texte dans les images :** selon le fichier de référence, le lecteur de Mirage ne lit que l’écriture latine.",
          "**Télémétrie :** des comptages d’usage anonymes sont actifs par défaut ; `CACTUS_TELEMETRY=0` ou `DO_NOT_TRACK=1` les coupe.",
          "**Entraînement dans le cloud :** les [conditions](https://cactuscompute.com/terms) de la plateforme hébergée autorisent l’entreprise à utiliser les jeux de données envoyés pour entraîner ses modèles ; la [politique de confidentialité](https://cactuscompute.com/privacy) explique comment s’y opposer.",
          "**Changement de nom :** l’ancien SDK d’inférence générale s’appelle désormais `cactus-engine`, et Needle 2 reste sur une branche héritée."
        ]
      },
      "overview": {
        "id": "what-is-cactus",
        "title": "Qu’est-ce que Cactus ?",
        "content": [
          "**Cactus est un paquet Python, `cactus-compute`, avec des binaires natifs qui chargent de petits fichiers de modèles et les exécutent sur le processeur local.** Vous déclarez vos fonctions, tapez ou dictez une demande, et le modèle indique la fonction à appeler avec ses arguments, ou votre programme l’exécute directement.",
          "Chaque réponse porte un score de confiance : l’application peut agir, demander confirmation ou transmettre la demande à un modèle plus grand. Cactus Compute parle de routage hybride ; le sort des cas douteux dépend de votre code."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Cactus s’installe avec `pip install -U cactus-compute` ; le moteur et les modèles sont téléchargés depuis Hugging Face à la première utilisation.**"
        ],
        "columns": [
          "Option",
          "Accès"
        ],
        "rows": [
          {
            "Option": "Paquet Python",
            "Accès": "`pip install -U cactus-compute` ([PyPI](https://pypi.org/project/cactus-compute/))"
          },
          {
            "Option": "Site web",
            "Accès": "[cactuscompute.com](https://cactuscompute.com)"
          },
          {
            "Option": "Code source",
            "Accès": "[github.com/cactus-compute/cactus](https://github.com/cactus-compute/cactus)"
          },
          {
            "Option": "Binaires natifs",
            "Accès": "[Liste des plateformes](https://cactuscompute.com/blog/needle-supported-devices)"
          },
          {
            "Option": "Prix",
            "Accès": "Paquet gratuit ; ajustement hébergé sur abonnement"
          },
          {
            "Option": "Politique de confidentialité",
            "Accès": "[cactuscompute.com/privacy](https://cactuscompute.com/privacy) (plateforme hébergée)"
          }
        ],
        "note": "Un terminal et Python sont nécessaires. Il n’existe pas d’installateur graphique."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Le paquet de base demande Python 3.9 ou plus ; la commande MLX, réservée au Mac, est plus exigeante.**"
        ],
        "columns": [
          "Élément",
          "Ce qu’indique le projet"
        ],
        "rows": [
          {
            "Élément": "Python",
            "Ce qu’indique le projet": "3.9 ou plus"
          },
          {
            "Élément": "Paquets de bureau",
            "Ce qu’indique le projet": "macOS, Linux et Windows"
          },
          {
            "Élément": "Autres cibles",
            "Ce qu’indique le projet": "Android, iOS, watchOS, tvOS, navigateur, WASI"
          },
          {
            "Élément": "Commande MLX",
            "Ce qu’indique le projet": "Apple Silicon, macOS 26+, Python 3.12+"
          },
          {
            "Élément": "Internet",
            "Ce qu’indique le projet": "Premier téléchargement ; mise en place hors ligne documentée"
          },
          {
            "Élément": "Entraînement",
            "Ce qu’indique le projet": "Pile JAX via `cactus-compute[train]`"
          }
        ],
        "note": "Selon le README, la commande MLX ne prend pour l’instant en charge que les checkpoints Nemotron-H CQ."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par le projet",
        "content": [
          "**Ces points viennent du README et du fichier de référence ; aucun n’a été testé ici.**"
        ],
        "items": [
          "**Appel de fonctions.** Fonctions Python, modèles Pydantic ou schémas JSON deviennent des outils, et la sortie respecte le schéma.",
          "**Extraction.** Un texte, comme une ligne de facture, devient des champs typés.",
          "**Transcription.** Fichiers ou audio en direct, avec horodatage des mots et termes à privilégier en option.",
          "**Vision.** Mirage décrit les images et renvoie des données structurées.",
          "**Ajustement local.** Entraînement LoRA et export pour Needle, Whistle et Mirage avec l’option d’entraînement.",
          "**API locale.** `cactus-mlx server` propose un point d’accès compatible OpenAI sur Apple Silicon."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le README, l’inférence est locale.** Le paquet se connecte pour télécharger le moteur et les modèles et envoie les comptages décrits plus haut tant que vous ne les désactivez pas ; le fichier de référence précise qu’ils ne contiennent ni requêtes, ni réponses, ni données.",
          "Deux voies facultatives sortent de l’appareil. `cactus generate-data` produit des exemples via OpenRouter avec votre propre clé API, et la plateforme hébergée reçoit les fichiers que vous envoyez. La politique de confidentialité indique que le personnel peut y accéder pour l’assistance, les pannes, les signalements d’abus et les obligations légales."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’entreprise, pas un audit. PromptQuorum n’a pas inspecté le trafic réseau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Développeurs d’applications et d’appareils** qui veulent des appels de fonctions locaux et légers.",
          "**Bricoleurs de petites cartes** qui souhaitent des commandes vocales sans serveur.",
          "**Équipes aux actions bien définies**, descriptibles et testables sous forme d’outils."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Pas pour la discussion libre.** Pour converser longuement ou rédiger, prenez un moteur généraliste.",
          "**Pas pour d’autres écritures dans les images.** Le japonais, le chinois, le coréen ou l’arabe sur une photo sortent du périmètre documenté.",
          "**Vitesse et précision.** L’entreprise publie ses propres comparaisons ; PromptQuorum ne les a pas reproduites.",
          "**Tarifs des abonnements.** Ils s’affichent sur la page de facturation après connexion et ne figurent donc pas ici."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT",
            "Différence principale": "Moteur généraliste pour de nombreux LLM au format GGUF"
          },
          {
            "Outil": "[Llamatik](/fr/power-local-llm/llamatik-review)",
            "Plateformes": "Android, iOS, macOS, Windows, Linux",
            "Licence": "MIT",
            "Différence principale": "Application de chat hors ligne et SDK Kotlin"
          },
          {
            "Outil": "[Shimmy](/fr/power-local-llm/shimmy-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "Apache 2.0",
            "Différence principale": "Serveur d’API local en un seul binaire pour de plus gros modèles"
          }
        ],
        "note": "Plateformes et licences reprennent les articles de ce site ; aucun n’a été comparé à Cactus par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Cactus fonctionne-t-il sans réseau ?",
            "a": "Oui, une fois les fichiers présents sur la machine. Le guide des appareils décrit une installation isolée, avec notamment `cactus fetch` pour récupérer le moteur à l’avance."
          },
          {
            "q": "Que se passe-t-il si aucun outil ne convient ?",
            "a": "Needle renvoie une liste d’appels vide au lieu d’un texte libre : votre programme doit gérer ce cas."
          },
          {
            "q": "Peut-on ajouter une langue à la reconnaissance vocale ?",
            "a": "Le fichier de référence décrit l’ajustement de Whistle avec vos propres extraits, dont le réglage `--language` pour les langues hors des sept."
          },
          {
            "q": "Les assistants de code sont-ils pris en charge ?",
            "a": "Le dépôt fournit un skill Cactus pour Claude Code et Codex qui les renvoie au fichier de référence."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Cactus mérite un essai si votre produit doit déclencher quelques actions fiables par texte ou par la voix sur un matériel modeste et que ses limites de langues vous conviennent. Pour discuter avec de grands modèles ouverts, choisissez plutôt un moteur généraliste."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt Cactus](https://github.com/cactus-compute/cactus) : README, fichier de référence et licence, lus le 25 décembre 2026.",
          "[cactus-compute sur PyPI](https://pypi.org/project/cactus-compute/) : version 4.4.1 et date de publication.",
          "[Documentation de l’API Python](https://cactuscompute.com/blog/needle-python-docs) et [guide des appareils](https://cactuscompute.com/blog/needle-supported-devices).",
          "[Politique de confidentialité](https://cactuscompute.com/privacy) et [conditions de service](https://cactuscompute.com/terms) de la plateforme hébergée."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[llama.cpp expliqué](/fr/power-local-llm/llama-cpp-explained) : le moteur derrière de nombreux outils LLM locaux.",
          "[Test de Llamatik](/fr/power-local-llm/llamatik-review) : une application de chat hors ligne avec son SDK.",
          "[Test de Shimmy](/fr/power-local-llm/shimmy-review) : un serveur local en un seul binaire.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : d’autres outils d’IA locale."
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
    "theme": "Mobile & Edge LLMs",
    "title": "Análisis de Cactus: modelos pequeños y sus límites",
    "seoTitle": "Análisis de Cactus: modelos pequeños y sus límites",
    "intro": "Cactus es un paquete de Python de código abierto con motor de ejecución de [Cactus Compute](https://cactuscompute.com) que ejecuta modelos pequeños para llamadas a funciones, reconocimiento de voz y comprensión de imágenes en tu propio hardware. Está pensado para desarrolladores, no para quien busca una ventana de chat.",
    "metaDescription": "Cactus ejecuta modelos pequeños de herramientas, voz y visión en tu dispositivo. Revisa antes los idiomas, la telemetría y las condiciones de la nube.",
    "twitterDescription": "Cactus: modelos diminutos en el dispositivo para herramientas, voz y visión, con límites que conviene revisar antes de programar.",
    "audience": "Desarrolladores que quieren saber qué ejecuta en local el paquete Cactus actual, qué límites tiene y qué hace el servicio de ajuste alojado con los datos que se suben.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de Cactus",
    "targetKeywords": [
      "análisis de Cactus",
      "cactus compute",
      "modelo needle cactus",
      "llamadas a funciones local",
      "cactus-compute python",
      "sdk de voz local",
      "motor de ia en el dispositivo"
    ],
    "current_models_mentioned": [
      "Needle 3",
      "Whistle",
      "Mirage"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Raspberry Pi",
      "CPU"
    ],
    "leadAnswerBlock": "**Cactus es un conjunto de herramientas gratuito con licencia Apache 2.0 para desarrolladores que quieren que las llamadas a funciones, la transcripción o la descripción de imágenes ocurran en el propio dispositivo.** **Se basa en modelos muy pequeños del fabricante, así que no sirve para charlar con cualquier modelo grande.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Es Cactus un chatbot local como Ollama?",
        "answer": "No. El paquete actual ejecuta Needle 3 para llamadas a funciones y extracción, Whistle para voz y Mirage para imágenes. Cactus Compute dice que Needle renuncia a la capacidad de chat general para llamar bien a las herramientas. La excepción es el comando `cactus-mlx`, solo para Mac, con checkpoints Nemotron-H.",
        "bullets": [
          "Se instala con pip y se usa desde Python o la línea de comandos.",
          "Funciona en Mac, Linux, Windows, teléfonos y placas pequeñas.",
          "No incluye ninguna aplicación de chat.",
          "La versión 4.4.1 se publicó el 23 de diciembre de 2026."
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
        "label": "¿Qué es Cactus?",
        "anchor": "what-is-cactus"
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
        "label": "Funciones que declara el proyecto",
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
        "label": "Límites y lo que no pudimos verificar",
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
            "text": "Cactus es un kit para desarrolladores que ejecuta en local modelos pequeños de herramientas, voz y visión."
          },
          {
            "type": "plain-terms",
            "text": "Con unas líneas de Python, tu programa puede actuar ante una petición hablada o escrita sin enviarla a un servicio de chat."
          }
        ],
        "items": [
          "Mantenimiento: la versión 4.4.1 llegó a PyPI el 23 de diciembre de 2026, así que no hay aviso de proyecto abandonado.",
          "Modelos: Needle 3 (herramientas, extracción, embeddings), Whistle (voz) y Mirage (imágenes).",
          "Licencia: Apache 2.0, incluidos los binarios precompilados.",
          "Empresa: Cactus Compute, Inc., sociedad de Delaware, en Estados Unidos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en el README, el archivo de referencia, la ficha de PyPI y la web del proyecto, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Cactus."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Antes de construir sobre Cactus, revisa los límites de idiomas y escrituras, la telemetría por defecto y las condiciones del servicio de ajuste alojado.**",
        "items": [
          "**Voz:** Whistle transcribe inglés, alemán, francés, español, italiano, neerlandés y polaco.",
          "**Texto en imágenes:** según el archivo de referencia, el lector de Mirage solo lee alfabeto latino.",
          "**Telemetría:** los recuentos anónimos de uso están activos por defecto; `CACTUS_TELEMETRY=0` o `DO_NOT_TRACK=1` los desactiva.",
          "**Entrenamiento en la nube:** las [condiciones](https://cactuscompute.com/terms) de la plataforma alojada permiten a la empresa usar los conjuntos de datos subidos para entrenar sus modelos; la [política de privacidad](https://cactuscompute.com/privacy) explica cómo oponerse.",
          "**Cambio de nombre:** el antiguo SDK de inferencia general ahora es `cactus-engine`, y Needle 2 queda en una rama heredada."
        ]
      },
      "overview": {
        "id": "what-is-cactus",
        "title": "¿Qué es Cactus?",
        "content": [
          "**Cactus es un paquete de Python, `cactus-compute`, con binarios nativos que cargan archivos de modelos pequeños y los ejecutan en el procesador local.** Registras tus funciones, escribes o dictas una petición y el modelo devuelve qué función llamar y con qué argumentos, o tu programa la ejecuta directamente.",
          "Cada respuesta lleva una puntuación de confianza, de modo que la aplicación puede actuar, pedir confirmación o pasar la petición a un modelo mayor. Cactus Compute lo llama enrutado híbrido; lo que ocurre con los casos dudosos lo decide tu código."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Cactus se instala con `pip install -U cactus-compute`; el motor y los modelos se descargan de Hugging Face en el primer uso.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Paquete Python",
            "Cómo conseguirlo": "`pip install -U cactus-compute` ([PyPI](https://pypi.org/project/cactus-compute/))"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[cactuscompute.com](https://cactuscompute.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/cactus-compute/cactus](https://github.com/cactus-compute/cactus)"
          },
          {
            "Opción": "Binarios nativos",
            "Cómo conseguirlo": "[Lista de plataformas](https://cactuscompute.com/blog/needle-supported-devices)"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Paquete gratuito; ajuste alojado de pago"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[cactuscompute.com/privacy](https://cactuscompute.com/privacy) (plataforma alojada)"
          }
        ],
        "note": "Hacen falta una terminal y Python. No hay instalador con interfaz gráfica."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**El paquete base necesita Python 3.9 o superior; el comando MLX, solo para Mac, pide más.**"
        ],
        "columns": [
          "Elemento",
          "Lo que indica el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Python",
            "Lo que indica el proyecto": "3.9 o superior"
          },
          {
            "Elemento": "Paquetes de escritorio",
            "Lo que indica el proyecto": "macOS, Linux y Windows"
          },
          {
            "Elemento": "Otros destinos",
            "Lo que indica el proyecto": "Android, iOS, watchOS, tvOS, navegador, WASI"
          },
          {
            "Elemento": "Comando MLX",
            "Lo que indica el proyecto": "Apple Silicon, macOS 26+, Python 3.12+"
          },
          {
            "Elemento": "Internet",
            "Lo que indica el proyecto": "Primera descarga; el uso sin conexión está documentado"
          },
          {
            "Elemento": "Entrenamiento",
            "Lo que indica el proyecto": "Entorno JAX con `cactus-compute[train]`"
          }
        ],
        "note": "Según el README, el comando MLX solo admite por ahora checkpoints Nemotron-H CQ."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que declara el proyecto",
        "content": [
          "**Estos puntos salen del README y del archivo de referencia; no hemos probado ninguno.**"
        ],
        "items": [
          "**Llamadas a funciones.** Funciones de Python, modelos Pydantic o esquemas JSON se convierten en herramientas y la salida respeta el esquema.",
          "**Extracción.** Un texto, como una línea de factura, pasa a campos con tipo.",
          "**Transcripción.** Archivos o audio en directo, con marcas de tiempo por palabra y términos prioritarios opcionales.",
          "**Visión.** Mirage describe imágenes y devuelve datos estructurados.",
          "**Ajuste local.** Entrenamiento LoRA y exportación para Needle, Whistle y Mirage con el extra de entrenamiento.",
          "**API local.** `cactus-mlx server` ofrece un punto de acceso compatible con OpenAI en Apple Silicon."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el README, la inferencia es local.** El paquete se conecta para descargar el motor y los modelos y envía los recuentos descritos si no los desactivas; el archivo de referencia dice que nunca incluyen peticiones, respuestas ni datos.",
          "Dos vías opcionales salen del dispositivo. `cactus generate-data` crea ejemplos a través de OpenRouter con tu propia clave API, y la plataforma alojada recibe los archivos que subes. La política de privacidad indica que el personal puede acceder a ellos para soporte, fallos, denuncias de abuso y obligaciones legales."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones de la empresa, no resultados de una auditoría. PromptQuorum no ha examinado el tráfico de red."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores de apps y dispositivos** que necesitan llamadas a funciones locales y ligeras.",
          "**Aficionados con placas pequeñas** que quieren órdenes de voz sin servidor.",
          "**Equipos con un conjunto fijo de acciones** que puedan describirse y probarse como herramientas."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**No sirve para charlar libremente.** Para conversaciones largas o redacción, elige un motor general.",
          "**No lee otras escrituras en imágenes.** El japonés, chino, coreano o árabe en una foto quedan fuera de lo documentado.",
          "**Velocidad y precisión.** La empresa publica sus propias comparativas; PromptQuorum no las ha reproducido.",
          "**Precios de los planes.** Aparecen en la página de facturación tras iniciar sesión, por eso no figuran aquí."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia principal": "Motor general para muchos LLM abiertos en formato GGUF"
          },
          {
            "Herramienta": "[Llamatik](/es/power-local-llm/llamatik-review)",
            "Plataformas": "Android, iOS, macOS, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia principal": "App de chat sin conexión y SDK de Kotlin"
          },
          {
            "Herramienta": "[Shimmy](/es/power-local-llm/shimmy-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "Apache 2.0",
            "Diferencia principal": "Servidor de API local en un solo binario para modelos mayores"
          }
        ],
        "note": "Plataformas y licencias según los artículos de este sitio; no se ha probado ninguno frente a Cactus."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puede Cactus funcionar sin red?",
            "a": "Sí, una vez los archivos están en el equipo. La guía de dispositivos describe una instalación aislada, con `cactus fetch` para bajar el motor por adelantado."
          },
          {
            "q": "¿Qué pasa si ninguna herramienta encaja?",
            "a": "Needle devuelve una lista vacía de llamadas en lugar de texto libre, así que tu programa debe contemplar ese caso."
          },
          {
            "q": "¿Puedo añadir un idioma al reconocimiento de voz?",
            "a": "El archivo de referencia describe el ajuste de Whistle con tus propios audios, incluida la opción `--language` para idiomas fuera de los siete."
          },
          {
            "q": "¿Hay soporte para asistentes de programación?",
            "a": "El repositorio incluye un skill de Cactus para Claude Code y Codex que los dirige al archivo de referencia."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Cactus merece una prueba si tu producto debe disparar unas pocas acciones fiables por texto o voz en hardware modesto y sus límites de idioma te valen. Si quieres conversar con grandes modelos abiertos, elige un motor general."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de Cactus](https://github.com/cactus-compute/cactus): README, archivo de referencia y licencia, leídos el 25 de diciembre de 2026.",
          "[cactus-compute en PyPI](https://pypi.org/project/cactus-compute/): versión 4.4.1 y fecha de publicación.",
          "[Documentación de la API de Python](https://cactuscompute.com/blog/needle-python-docs) y [guía de dispositivos](https://cactuscompute.com/blog/needle-supported-devices).",
          "[Política de privacidad](https://cactuscompute.com/privacy) y [condiciones del servicio](https://cactuscompute.com/terms) de la plataforma alojada."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[llama.cpp explicado](/es/power-local-llm/llama-cpp-explained): el motor de muchas herramientas LLM locales.",
          "[Análisis de Llamatik](/es/power-local-llm/llamatik-review): una app de chat sin conexión con su SDK.",
          "[Análisis de Shimmy](/es/power-local-llm/shimmy-review): un servidor local en un binario.",
          "[Directorio de software de IA local](/es/directory): más herramientas de IA local."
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
    "theme": "Mobile & Edge LLMs",
    "title": "Análise do Cactus: modelos pequenos e seus limites",
    "seoTitle": "Análise do Cactus: modelos pequenos e seus limites",
    "intro": "O Cactus é um pacote Python de código aberto com motor de execução da [Cactus Compute](https://cactuscompute.com) que roda modelos pequenos de chamada de funções, reconhecimento de voz e compreensão de imagens no seu próprio hardware. Ele é voltado a desenvolvedores, não a quem procura uma janela de chat.",
    "metaDescription": "O Cactus roda modelos pequenos de ferramentas, voz e visão no seu aparelho. Confira antes os idiomas, a telemetria e os termos do serviço na nuvem.",
    "twitterDescription": "Cactus: modelos minúsculos no aparelho para ferramentas, voz e visão, com limites que vale conferir antes de desenvolver.",
    "audience": "Desenvolvedores que querem saber o que o pacote Cactus atual roda localmente, quais limites existem e o que o serviço de ajuste hospedado faz com os dados enviados.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Cactus",
    "targetKeywords": [
      "análise do Cactus",
      "cactus compute",
      "modelo needle cactus",
      "chamada de funções local",
      "cactus-compute python",
      "sdk de voz local",
      "motor de ia embarcada"
    ],
    "current_models_mentioned": [
      "Needle 3",
      "Whistle",
      "Mirage"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Raspberry Pi",
      "CPU"
    ],
    "leadAnswerBlock": "**O Cactus é um kit gratuito sob Apache 2.0 para desenvolvedores que querem que a chamada de funções, a transcrição ou a descrição de imagens aconteçam no próprio aparelho.** **Ele se baseia em modelos muito pequenos do fabricante, por isso não serve para conversar com qualquer modelo grande.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Cactus é um chatbot local como o Ollama?",
        "answer": "Não. O pacote atual roda o Needle 3 para chamadas de funções e extração, o Whistle para voz e o Mirage para imagens. A Cactus Compute diz que o Needle abre mão da conversa geral para chamar ferramentas bem. A exceção é o comando `cactus-mlx`, só para Mac, com checkpoints Nemotron-H.",
        "bullets": [
          "Instalado com pip e usado em Python ou na linha de comando.",
          "Roda em Mac, Linux, Windows, celulares e placas pequenas.",
          "Não inclui aplicativo de chat.",
          "A versão 4.4.1 saiu em 23 de dezembro de 2026."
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
        "label": "O que é o Cactus?",
        "anchor": "what-is-cactus"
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
        "label": "Recursos declarados pelo projeto",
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
        "label": "Limites e o que não verificamos",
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
            "text": "O Cactus é um kit para desenvolvedores que roda localmente modelos pequenos de ferramentas, voz e visão."
          },
          {
            "type": "plain-terms",
            "text": "Com poucas linhas de Python, seu programa reage a um pedido falado ou digitado sem enviá-lo a um serviço de chat."
          }
        ],
        "items": [
          "Manutenção: a versão 4.4.1 chegou ao PyPI em 23 de dezembro de 2026, então não há aviso de projeto parado.",
          "Modelos: Needle 3 (ferramentas, extração, embeddings), Whistle (voz) e Mirage (imagens).",
          "Licença: Apache 2.0, inclusive os binários pré-compilados.",
          "Empresa: Cactus Compute, Inc., sociedade de Delaware, nos Estados Unidos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no README, no arquivo de referência, na página do PyPI e no site do projeto, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, rodou nem mediu o Cactus."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Antes de construir sobre o Cactus, confira os limites de idiomas e alfabetos, a telemetria padrão e os termos do serviço de ajuste hospedado.**",
        "items": [
          "**Voz:** o Whistle transcreve inglês, alemão, francês, espanhol, italiano, holandês e polonês.",
          "**Texto em imagens:** segundo o arquivo de referência, o leitor do Mirage lê apenas o alfabeto latino.",
          "**Telemetria:** contagens anônimas de uso vêm ativadas; `CACTUS_TELEMETRY=0` ou `DO_NOT_TRACK=1` as desliga.",
          "**Treino na nuvem:** os [termos](https://cactuscompute.com/terms) da plataforma hospedada permitem que a empresa use os conjuntos de dados enviados para treinar seus modelos; a [política de privacidade](https://cactuscompute.com/privacy) explica como se opor.",
          "**Mudança de nome:** o antigo SDK de inferência geral agora é o `cactus-engine`, e o Needle 2 fica em um ramo legado."
        ]
      },
      "overview": {
        "id": "what-is-cactus",
        "title": "O que é o Cactus?",
        "content": [
          "**O Cactus é um pacote Python, `cactus-compute`, com binários nativos que carregam arquivos de modelos pequenos e os executam no processador local.** Você registra suas funções, digita ou fala um pedido e o modelo informa qual função chamar e com quais argumentos, ou seu programa a executa direto.",
          "Cada resposta traz uma pontuação de confiança, para o aplicativo agir, pedir confirmação ou repassar o pedido a um modelo maior. A Cactus Compute chama isso de roteamento híbrido; o destino dos casos duvidosos fica a cargo do seu código."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Cactus é instalado com `pip install -U cactus-compute`; motor e modelos são baixados do Hugging Face no primeiro uso.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Pacote Python",
            "Como obter": "`pip install -U cactus-compute` ([PyPI](https://pypi.org/project/cactus-compute/))"
          },
          {
            "Opção": "Site",
            "Como obter": "[cactuscompute.com](https://cactuscompute.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/cactus-compute/cactus](https://github.com/cactus-compute/cactus)"
          },
          {
            "Opção": "Binários nativos",
            "Como obter": "[Lista de plataformas](https://cactuscompute.com/blog/needle-supported-devices)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Pacote gratuito; ajuste hospedado é pago"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[cactuscompute.com/privacy](https://cactuscompute.com/privacy) (plataforma hospedada)"
          }
        ],
        "note": "São necessários um terminal e Python. Não há instalador com interface gráfica."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O pacote base pede Python 3.9 ou superior; o comando MLX, exclusivo do Mac, exige mais.**"
        ],
        "columns": [
          "Item",
          "O que o projeto informa"
        ],
        "rows": [
          {
            "Item": "Python",
            "O que o projeto informa": "3.9 ou superior"
          },
          {
            "Item": "Pacotes para desktop",
            "O que o projeto informa": "macOS, Linux e Windows"
          },
          {
            "Item": "Outros alvos",
            "O que o projeto informa": "Android, iOS, watchOS, tvOS, navegador, WASI"
          },
          {
            "Item": "Comando MLX",
            "O que o projeto informa": "Apple Silicon, macOS 26+, Python 3.12+"
          },
          {
            "Item": "Internet",
            "O que o projeto informa": "Primeiro download; uso offline documentado"
          },
          {
            "Item": "Treino",
            "O que o projeto informa": "Pilha JAX via `cactus-compute[train]`"
          }
        ],
        "note": "Segundo o README, o comando MLX por enquanto aceita apenas checkpoints Nemotron-H CQ."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos declarados pelo projeto",
        "content": [
          "**Estes pontos vêm do README e do arquivo de referência; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Chamada de funções.** Funções Python, modelos Pydantic ou esquemas JSON viram ferramentas, e a saída segue o esquema.",
          "**Extração.** Um texto, como uma linha de nota fiscal, vira campos tipados.",
          "**Transcrição.** Arquivos ou áudio ao vivo, com marcação de tempo por palavra e termos preferidos opcionais.",
          "**Visão.** O Mirage descreve imagens e devolve dados estruturados.",
          "**Ajuste local.** Treino LoRA e exportação de Needle, Whistle e Mirage com o extra de treino.",
          "**API local.** O `cactus-mlx server` oferece um endpoint compatível com OpenAI no Apple Silicon."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o README, a inferência é local.** O pacote se conecta para baixar motor e modelos e envia as contagens descritas enquanto você não as desativa; o arquivo de referência diz que elas nunca incluem pedidos, respostas ou dados.",
          "Dois caminhos opcionais saem do aparelho. O `cactus generate-data` cria exemplos pelo OpenRouter com a sua própria chave de API, e a plataforma hospedada recebe os arquivos que você envia. A política de privacidade informa que a equipe pode acessá-los para suporte, falhas, denúncias de abuso e obrigações legais."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações da empresa, não resultados de auditoria. O PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores de apps e aparelhos** que precisam de chamadas de funções locais e leves.",
          "**Entusiastas de placas pequenas** que querem comandos de voz sem servidor.",
          "**Equipes com um conjunto fixo de ações** que possam ser descritas e testadas como ferramentas."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e o que não verificamos",
        "items": [
          "**Não é para conversa aberta.** Para diálogos longos ou redação, escolha um motor geral.",
          "**Não lê outros alfabetos em imagens.** Japonês, chinês, coreano ou árabe em fotos ficam fora do que está documentado.",
          "**Velocidade e precisão.** A empresa publica as próprias comparações; o PromptQuorum não as reproduziu.",
          "**Preços dos planos.** Aparecem na página de cobrança após o login, por isso não estão aqui."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Motor geral para muitos LLMs abertos em GGUF"
          },
          {
            "Ferramenta": "[Llamatik](/pt/power-local-llm/llamatik-review)",
            "Plataformas": "Android, iOS, macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Aplicativo de chat offline com SDK em Kotlin"
          },
          {
            "Ferramenta": "[Shimmy](/pt/power-local-llm/shimmy-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "Apache 2.0",
            "Principal diferença": "Servidor de API local em um único binário para modelos maiores"
          }
        ],
        "note": "Plataformas e licenças seguem os artigos deste site; nenhum foi testado contra o Cactus."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Cactus roda sem rede?",
            "a": "Sim, depois que os arquivos estão na máquina. O guia de dispositivos descreve uma instalação isolada, com o `cactus fetch` para baixar o motor antes."
          },
          {
            "q": "O que acontece se nenhuma ferramenta servir?",
            "a": "O Needle devolve uma lista vazia de chamadas em vez de texto livre, então seu programa precisa tratar esse caso."
          },
          {
            "q": "Posso acrescentar um idioma ao reconhecimento de voz?",
            "a": "O arquivo de referência descreve o ajuste do Whistle com seus próprios áudios, inclusive a opção `--language` para idiomas fora dos sete."
          },
          {
            "q": "Há suporte a assistentes de código?",
            "a": "O repositório traz um skill do Cactus para Claude Code e Codex que os direciona ao arquivo de referência."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Vale experimentar o Cactus se o seu produto precisa disparar poucas ações confiáveis por texto ou voz em hardware modesto e os limites de idioma atendem. Para conversar com grandes modelos abertos, escolha um motor geral."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório do Cactus](https://github.com/cactus-compute/cactus): README, arquivo de referência e licença, lidos em 25 de dezembro de 2026.",
          "[cactus-compute no PyPI](https://pypi.org/project/cactus-compute/): versão 4.4.1 e data de lançamento.",
          "[Documentação da API Python](https://cactuscompute.com/blog/needle-python-docs) e [guia de dispositivos](https://cactuscompute.com/blog/needle-supported-devices).",
          "[Política de privacidade](https://cactuscompute.com/privacy) e [termos de serviço](https://cactuscompute.com/terms) da plataforma hospedada."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[llama.cpp explicado](/pt/power-local-llm/llama-cpp-explained): o motor por trás de muitas ferramentas de LLM local.",
          "[Análise do Llamatik](/pt/power-local-llm/llamatik-review): um app de chat offline com SDK.",
          "[Análise do Shimmy](/pt/power-local-llm/shimmy-review): um servidor local em um binário.",
          "[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local."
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
    "theme": "Mobile & Edge LLMs",
    "title": "Cactusレビュー：端末向け小型モデルの実力と制限",
    "seoTitle": "Cactusレビュー：端末向け小型モデルの実力と制限",
    "intro": "Cactusは[Cactus Compute](https://cactuscompute.com)が公開するオープンソースのPythonパッケージと実行エンジンです。関数呼び出し、音声認識、画像理解を担う小型モデルを手元のハードウェアで動かします。チャット画面を探している人ではなく、開発者向けです。",
    "metaDescription": "Cactusは関数呼び出し・音声・画像の小型モデルを端末上で動かすローカルAI開発基盤です。対応言語、初期設定のテレメトリ、クラウド学習の規約を導入前に確認しましょう。",
    "twitterDescription": "Cactusレビュー：端末で動く超小型モデルと、開発前に知っておきたい言語などの制限。",
    "audience": "現在のCactusパッケージが何をローカルで実行するのか、どんな制限があるのか、ホスト型の追加学習サービスがアップロードしたデータをどう扱うのかを知りたい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cactus レビュー",
    "targetKeywords": [
      "Cactus レビュー",
      "cactus compute",
      "needle モデル",
      "ローカル 関数呼び出し",
      "cactus-compute python",
      "ローカル 音声認識 SDK",
      "エッジAI ランタイム"
    ],
    "current_models_mentioned": [
      "Needle 3",
      "Whistle",
      "Mirage"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Raspberry Pi",
      "CPU"
    ],
    "leadAnswerBlock": "**Cactusは、関数呼び出し、文字起こし、画像の説明を端末内で処理したい開発者向けの、Apache 2.0の無料ツールキットです。** **提供元のごく小さなモデルを中心に作られているため、好きな大型モデルと会話する手段ではありません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "CactusはOllamaのようなローカルチャットボットですか？",
        "answer": "いいえ。現行パッケージは関数呼び出しと情報抽出にNeedle 3、音声にWhistle、画像にMirageを使います。Cactus Computeは、Needleは汎用的な会話能力を抑えて関数呼び出しを重視したと説明しています。例外は、Nemotron-HのチェックポイントをMacで動かす`cactus-mlx`コマンドです。",
        "bullets": [
          "pipで導入し、Pythonかコマンドラインから使います。",
          "Mac、Linux、Windows、スマートフォン、小型ボードで動きます。",
          "チャット用のアプリは付属しません。",
          "バージョン4.4.1は2026年12月23日公開です。"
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
        "label": "Cactusとは",
        "anchor": "what-is-cactus"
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
        "label": "プロジェクトが説明する機能",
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
        "label": "制限と確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合・代替ツール",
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
            "text": "Cactusは、関数呼び出し・音声・画像の小型モデルをローカルで動かす開発者向けキットです。"
          },
          {
            "type": "plain-terms",
            "text": "Pythonを数行書けば、話した指示や入力した指示を、チャットサービスに送らずにプログラムで処理できます。"
          }
        ],
        "items": [
          "保守状況：4.4.1が2026年12月23日にPyPIで公開されており、更新停止の警告は不要です。",
          "モデル：Needle 3（関数呼び出し・抽出・埋め込み）、Whistle（音声）、Mirage（画像）。",
          "ライセンス：ビルド済みバイナリを含めてApache 2.0です。",
          "運営：米国デラウェア州の法人Cactus Compute, Inc.です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは2026年12月25日に読んだREADME、リファレンスファイル、PyPIの掲載情報、公式サイトに基づきます。PromptQuorumはCactusを導入・実行・計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**開発に使う前に、対応言語と文字の範囲、テレメトリの初期設定、ホスト型追加学習の規約を確認してください。**",
        "items": [
          "**音声：** Whistleが文字起こしするのは英語、ドイツ語、フランス語、スペイン語、イタリア語、オランダ語、ポーランド語で、日本語は含まれません。",
          "**画像内の文字：** リファレンスによると、Mirageの文字読み取りはラテン文字のみです。",
          "**テレメトリ：** 匿名の利用回数の送信は初期状態で有効です。`CACTUS_TELEMETRY=0`または`DO_NOT_TRACK=1`で止められます。",
          "**クラウド学習：** ホスト型サービスの[利用規約](https://cactuscompute.com/terms)は、アップロードしたデータセットを同社のモデル学習に使うことを認めています。異議の申し立て方は[プライバシーポリシー](https://cactuscompute.com/privacy)にあります。",
          "**名称の変更：** 以前の汎用推論SDKは`cactus-engine`になり、Needle 2は旧ブランチに残っています。"
        ]
      },
      "overview": {
        "id": "what-is-cactus",
        "title": "Cactusとは",
        "content": [
          "**Cactusは、Pythonパッケージ`cactus-compute`と、小さなモデルファイルを読み込んで端末のプロセッサで実行するネイティブエンジンの組み合わせです。** 自分の関数を登録して指示を入力または発話すると、モデルが呼ぶべき関数と引数を返すか、プログラムがそのまま実行します。",
          "回答には確信度が付くため、実行する、利用者に確認する、より大きなモデルに回す、という分岐ができます。同社はこれをハイブリッドルーティングと呼びますが、迷う場合の扱いはコード側で決めます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**`pip install -U cactus-compute`で導入します。エンジンとモデルは初回利用時にHugging Faceから取得されます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Pythonパッケージ",
            "入手方法": "`pip install -U cactus-compute`（[PyPI](https://pypi.org/project/cactus-compute/)）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[cactuscompute.com](https://cactuscompute.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/cactus-compute/cactus](https://github.com/cactus-compute/cactus)"
          },
          {
            "項目": "ネイティブ版",
            "入手方法": "[対応プラットフォーム一覧](https://cactuscompute.com/blog/needle-supported-devices)"
          },
          {
            "項目": "価格",
            "入手方法": "パッケージは無料、ホスト型追加学習は有料プラン"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[cactuscompute.com/privacy](https://cactuscompute.com/privacy)（ホスト型が対象）"
          }
        ],
        "note": "ターミナルとPythonが必要です。画面操作のインストーラーはありません。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**基本パッケージはPython 3.9以上が必要で、Mac専用のMLXコマンドはより高い条件があります。**"
        ],
        "columns": [
          "項目",
          "プロジェクトの記載"
        ],
        "rows": [
          {
            "項目": "Python",
            "プロジェクトの記載": "3.9以上"
          },
          {
            "項目": "デスクトップ版",
            "プロジェクトの記載": "macOS、Linux、Windows"
          },
          {
            "項目": "その他の対象",
            "プロジェクトの記載": "Android、iOS、watchOS、tvOS、ブラウザ、WASI"
          },
          {
            "項目": "MLXコマンド",
            "プロジェクトの記載": "Apple Silicon、macOS 26以上、Python 3.12以上"
          },
          {
            "項目": "インターネット",
            "プロジェクトの記載": "初回ダウンロードに必要。オフライン手順あり"
          },
          {
            "項目": "学習機能",
            "プロジェクトの記載": "`cactus-compute[train]`でJAX環境を追加"
          }
        ],
        "note": "READMEによると、MLXコマンドが対応するのは現時点でNemotron-H CQのチェックポイントのみです。"
      },
      "features": {
        "id": "key-features",
        "title": "プロジェクトが説明する機能",
        "content": [
          "**以下はREADMEとリファレンスの記載で、当サイトでは試していません。**"
        ],
        "items": [
          "**関数呼び出し。** Pythonの関数、Pydanticモデル、JSONスキーマをツールにでき、出力はスキーマに沿います。",
          "**情報抽出。** 請求書の一行のような文章を型付きの項目にします。",
          "**文字起こし。** ファイルや生の音声に対応し、単語の時刻や優先語句も指定できます。",
          "**画像理解。** Mirageが画像を説明し、構造化データを返します。",
          "**ローカル追加学習。** 学習用の追加パッケージでNeedle、Whistle、MirageのLoRA学習と書き出しができます。",
          "**ローカルAPI。** Apple Siliconでは`cactus-mlx server`がOpenAI互換の窓口を提供します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**READMEでは推論はローカルで行われます。** 通信はエンジンとモデルの取得に使われるほか、無効にしない限り上記の利用回数が送信されます。リファレンスによると、入力や出力、データは含まれません。",
          "端末の外に出る任意の経路が二つあります。`cactus generate-data`は自分のAPIキーでOpenRouterを使って学習例を作り、ホスト型サービスはアップロードしたファイルを受け取ります。ポリシーによると、サポート、障害、不正報告、法的義務のために担当者が閲覧できます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "いずれも同社の説明で、監査結果ではありません。PromptQuorumは通信内容を調べていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**アプリや機器の開発者**で、軽量なローカル関数呼び出しが必要な人。",
          "**小型ボードで遊ぶ人**で、サーバーなしの音声操作をしたい人。",
          "**実行する操作が決まっているチーム**で、ツールとして定義し検証できる場合。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "制限と確認できなかった点",
        "items": [
          "**自由な会話には不向きです。** 長い対話や文章作成には汎用ランタイムを選びます。",
          "**日本語の音声や画像文字は対象外です。** 国内向け製品では、独自データでの追加学習か別の認識手段を検討してください。",
          "**速度と精度。** 同社は独自の比較を公開していますが、当サイトでは再現していません。",
          "**プラン料金。** 追加学習の料金はログイン後の請求ページにあるため、ここには載せていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合・代替ツール",
        "columns": [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "多くのGGUF形式LLMを動かす汎用エンジン"
          },
          {
            "ツール": "[Llamatik](/ja/power-local-llm/llamatik-review)",
            "対応環境": "Android, iOS, macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "完成したオフラインチャットアプリとKotlin SDK"
          },
          {
            "ツール": "[Shimmy](/ja/power-local-llm/shimmy-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "Apache 2.0",
            "主な違い": "単一バイナリでより大きなモデルを扱うAPIサーバー"
          }
        ],
        "note": "対応環境とライセンスは当サイト各記事に基づきます。Cactusとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ネットワークなしで動きますか？",
            "a": "ファイルが端末にあれば動きます。機器向けガイドには隔離環境での手順があり、`cactus fetch`でエンジンを事前に取得できます。"
          },
          {
            "q": "該当するツールがない場合はどうなりますか？",
            "a": "Needleは自由文ではなく空の呼び出し一覧を返すため、プログラム側の処理が必要です。"
          },
          {
            "q": "音声認識に日本語を追加できますか？",
            "a": "リファレンスには自分の音声データでWhistleを追加学習する方法があり、`--language`の指定と、日本語では文字誤り率で評価する旨が書かれています。"
          },
          {
            "q": "コーディング支援ツールに対応していますか？",
            "a": "リポジトリにはClaude CodeとCodex向けのCactusスキルがあり、リファレンスファイルを参照させます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "手頃なハードウェアで、文字や音声から決まった操作を確実に呼び出したい製品なら試す価値があります。日本語を扱う場合は追加学習が前提です。大型のオープンモデルと会話したいなら、汎用ランタイムを選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Cactusのリポジトリ](https://github.com/cactus-compute/cactus)：README、リファレンス、ライセンス（2026年12月25日確認）。",
          "[PyPIのcactus-compute](https://pypi.org/project/cactus-compute/)：バージョン4.4.1と公開日。",
          "[Python APIドキュメント](https://cactuscompute.com/blog/needle-python-docs)と[機器向けガイド](https://cactuscompute.com/blog/needle-supported-devices)。",
          "ホスト型サービスの[プライバシーポリシー](https://cactuscompute.com/privacy)と[利用規約](https://cactuscompute.com/terms)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[llama.cppの解説](/ja/power-local-llm/llama-cpp-explained)：多くのローカルLLMツールの土台。",
          "[Llamatikレビュー](/ja/power-local-llm/llamatik-review)：SDKも持つオフラインチャットアプリ。",
          "[Shimmyレビュー](/ja/power-local-llm/shimmy-review)：単一バイナリのローカルサーバー。",
          "[ローカルAIソフト一覧](/ja/directory)：その他のローカルAIツール。"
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
    "theme": "Mobile & Edge LLMs",
    "title": "Cactus 评测：端侧小模型工具包及其使用限制",
    "seoTitle": "Cactus 评测：端侧小模型工具包及其使用限制",
    "intro": "Cactus 是 [Cactus Compute](https://cactuscompute.com) 开源的 Python 软件包和运行引擎，在你自己的硬件上运行用于函数调用、语音识别和图像理解的小模型。它面向开发者，而不是想找聊天窗口的用户。",
    "metaDescription": "Cactus 在设备本地运行函数调用、语音与图像小模型，是面向开发者的本地 AI 工具包。动手前请先核对支持语言、默认开启的使用统计，以及云端训练服务条款中关于数据用途的约定。",
    "twitterDescription": "Cactus 评测：端侧超小模型，支持函数调用、语音和图像，动手前要先看清限制。",
    "audience": "想了解当前 Cactus 软件包在本地运行什么、有哪些限制，以及托管微调服务如何处理上传数据的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cactus 评测",
    "targetKeywords": [
      "Cactus 评测",
      "cactus compute",
      "needle 模型",
      "本地函数调用",
      "cactus-compute python",
      "本地语音识别 SDK",
      "端侧 AI 运行时"
    ],
    "current_models_mentioned": [
      "Needle 3",
      "Whistle",
      "Mirage"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Raspberry Pi",
      "CPU"
    ],
    "leadAnswerBlock": "**Cactus 是一套采用 Apache 2.0 许可的免费工具包，适合希望在设备上完成函数调用、转写或图像描述的开发者。** **它围绕厂商自研的超小模型构建，并不能用来和任意大模型聊天。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Cactus 是像 Ollama 那样的本地聊天机器人吗？",
        "answer": "不是。当前软件包用 Needle 3 做函数调用和信息抽取，用 Whistle 处理语音，用 Mirage 处理图像。Cactus Compute 表示，Needle 为了做好函数调用而放弃了通用对话能力。例外是仅限 Mac 的 `cactus-mlx` 命令，可运行 Nemotron-H 检查点。",
        "bullets": [
          "用 pip 安装，在 Python 或命令行中使用。",
          "可运行于 Mac、Linux、Windows、手机和小型开发板。",
          "不附带任何聊天应用。",
          "4.4.1 版本发布于 2026 年 12 月 23 日。"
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
        "label": "Cactus 是什么？",
        "anchor": "what-is-cactus"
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
        "label": "项目声明的功能",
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
        "label": "限制与未能核实之处",
        "anchor": "who-should-not-use"
      },
      {
        "label": "同类与替代工具",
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
            "text": "Cactus 是在本地运行函数调用、语音和视觉小模型的开发者工具包。"
          },
          {
            "type": "plain-terms",
            "text": "几行 Python 代码，就能让程序响应语音或文字指令，而无需发送给聊天服务。"
          }
        ],
        "items": [
          "维护情况：4.4.1 于 2026 年 12 月 23 日发布到 PyPI，无需过期项目警告。",
          "模型：Needle 3（函数调用、抽取、向量）、Whistle（语音）、Mirage（图像）。",
          "许可：Apache 2.0，包括预编译的运行时二进制文件。",
          "公司：Cactus Compute, Inc.，美国特拉华州公司。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据项目的 README、参考文件、PyPI 页面和官网，阅读时间为 2026 年 12 月 25 日。PromptQuorum 未安装、运行或测试过 Cactus。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "content": "**基于 Cactus 开发前，请核对语言与文字限制、默认开启的统计功能，以及托管微调服务的条款。**",
        "items": [
          "**语音：** Whistle 支持英语、德语、法语、西班牙语、意大利语、荷兰语和波兰语，不含中文。",
          "**图中文字：** 参考文件称，Mirage 的文字识别只读拉丁字母。",
          "**使用统计：** 匿名调用计数默认开启，设置 `CACTUS_TELEMETRY=0` 或 `DO_NOT_TRACK=1` 可关闭。",
          "**云端训练：** 托管平台的[服务条款](https://cactuscompute.com/terms)允许公司使用上传的数据集训练自己的模型；如何提出反对见[隐私政策](https://cactuscompute.com/privacy)。",
          "**名称变化：** 早期的通用推理 SDK 现为 `cactus-engine`，Needle 2 保留在旧分支。"
        ]
      },
      "overview": {
        "id": "what-is-cactus",
        "title": "Cactus 是什么？",
        "content": [
          "**Cactus 由 Python 软件包 `cactus-compute` 和原生引擎组成，引擎加载小型模型文件并在本地处理器上运行。** 你注册自己的函数，输入或说出请求，模型返回应调用的函数和参数，也可以由程序直接执行。",
          "每个回答都带置信度，应用可以据此执行、向用户确认，或交给更大的模型。厂商称之为混合路由；拿不准的请求如何处理，由你的代码决定。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**用 `pip install -U cactus-compute` 安装；引擎和模型在首次使用时从 Hugging Face 下载。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Python 软件包",
            "获取方式": "`pip install -U cactus-compute`（[PyPI](https://pypi.org/project/cactus-compute/)）"
          },
          {
            "项目": "官网",
            "获取方式": "[cactuscompute.com](https://cactuscompute.com)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/cactus-compute/cactus](https://github.com/cactus-compute/cactus)"
          },
          {
            "项目": "原生二进制",
            "获取方式": "[平台列表](https://cactuscompute.com/blog/needle-supported-devices)"
          },
          {
            "项目": "价格",
            "获取方式": "软件包免费；托管微调为付费套餐"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[cactuscompute.com/privacy](https://cactuscompute.com/privacy)（针对托管平台）"
          }
        ],
        "note": "需要终端和 Python，没有图形化安装程序。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**基础软件包需要 Python 3.9 及以上；仅限 Mac 的 MLX 命令要求更高。**"
        ],
        "columns": [
          "项目",
          "官方说明"
        ],
        "rows": [
          {
            "项目": "Python",
            "官方说明": "3.9 及以上"
          },
          {
            "项目": "桌面安装包",
            "官方说明": "macOS、Linux、Windows"
          },
          {
            "项目": "其他目标",
            "官方说明": "Android、iOS、watchOS、tvOS、浏览器、WASI"
          },
          {
            "项目": "MLX 命令",
            "官方说明": "Apple Silicon、macOS 26+、Python 3.12+"
          },
          {
            "项目": "网络",
            "官方说明": "首次下载需要；文档说明了离线部署"
          },
          {
            "项目": "训练功能",
            "官方说明": "通过 `cactus-compute[train]` 安装 JAX 环境"
          }
        ],
        "note": "README 称，MLX 命令目前只支持 Nemotron-H CQ 检查点。"
      },
      "features": {
        "id": "key-features",
        "title": "项目声明的功能",
        "content": [
          "**以下内容来自 README 和参考文件，本站均未测试。**"
        ],
        "items": [
          "**函数调用。** Python 函数、Pydantic 模型或 JSON Schema 可作为工具，输出受 Schema 约束。",
          "**信息抽取。** 可把发票行之类的文本转为带类型的字段。",
          "**语音转写。** 支持文件和实时音频，可选词级时间戳和优先词。",
          "**图像理解。** Mirage 描述图片并返回结构化数据。",
          "**本地微调。** 安装训练组件后可对 Needle、Whistle、Mirage 做 LoRA 训练并导出。",
          "**本地 API。** 在 Apple Silicon 上，`cactus-mlx server` 提供兼容 OpenAI 的接口。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**README 称推理在本地进行。** 软件包联网下载引擎和模型，并在未关闭时发送上述统计；参考文件称其中从不包含提示词、输出或数据。",
          "另有两条可选路径会离开设备。`cactus generate-data` 用你自己的 API 密钥经 OpenRouter 生成训练样本，托管平台则接收你上传的文件。隐私政策称，员工可为支持、故障排查、滥用举报和法律义务访问这些内容。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是公司自己的说明，并非审计结果。PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**应用和设备开发者**，需要体积很小的本地函数调用。",
          "**玩开发板的爱好者**，想要无需服务器的语音指令。",
          "**动作范围固定的团队**，能把操作写成工具并测试。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限制与未能核实之处",
        "items": [
          "**不适合自由对话。** 长对话或写作请选通用运行时。",
          "**中文语音和图中中文不在支持范围。** 需要自行用数据微调，或换用其他识别方案。",
          "**速度与准确度。** 公司公布了自己的对比，本站未复现。",
          "**套餐价格。** 微调套餐价格在登录后的账单页显示，这里未列出。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代工具",
        "columns": [
          "工具",
          "平台",
          "许可",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "平台": "macOS, Windows, Linux",
            "许可": "MIT",
            "主要区别": "运行众多 GGUF 开源大模型的通用引擎"
          },
          {
            "工具": "[Llamatik](/zh/power-local-llm/llamatik-review)",
            "平台": "Android, iOS, macOS, Windows, Linux",
            "许可": "MIT",
            "主要区别": "现成的离线聊天应用加 Kotlin SDK"
          },
          {
            "工具": "[Shimmy](/zh/power-local-llm/shimmy-review)",
            "平台": "macOS, Windows, Linux",
            "许可": "Apache 2.0",
            "主要区别": "单一二进制的本地 API 服务器，可跑更大模型"
          }
        ],
        "note": "平台与许可取自本站各篇文章，未与 Cactus 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "断网能用吗？",
            "a": "文件下载到设备后可以。设备指南介绍了隔离环境部署，例如用 `cactus fetch` 提前下载引擎。"
          },
          {
            "q": "如果没有合适的工具会怎样？",
            "a": "Needle 返回空的调用列表而不是自由文本，程序需要处理这种情况。"
          },
          {
            "q": "能给语音识别增加中文吗？",
            "a": "参考文件说明可用自己的音频微调 Whistle，用 `--language` 指定语言，中文按字错误率评估。"
          },
          {
            "q": "支持编程助手吗？",
            "a": "仓库提供面向 Claude Code 和 Codex 的 Cactus skill，引导它们读取参考文件。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果产品需要在普通硬件上用文字或语音可靠触发少量动作，且能接受语言限制，Cactus 值得一试；中文场景要做好微调准备。想和大型开源模型聊天，请选通用运行时。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Cactus 仓库](https://github.com/cactus-compute/cactus)：README、参考文件与许可证，2026 年 12 月 25 日查阅。",
          "[PyPI 上的 cactus-compute](https://pypi.org/project/cactus-compute/)：4.4.1 版本及发布日期。",
          "[Python API 文档](https://cactuscompute.com/blog/needle-python-docs)与[设备指南](https://cactuscompute.com/blog/needle-supported-devices)。",
          "托管平台的[隐私政策](https://cactuscompute.com/privacy)和[服务条款](https://cactuscompute.com/terms)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[llama.cpp 详解](/zh/power-local-llm/llama-cpp-explained)：许多本地大模型工具的底层引擎。",
          "[Llamatik 评测](/zh/power-local-llm/llamatik-review)：带 SDK 的离线聊天应用。",
          "[Shimmy 评测](/zh/power-local-llm/shimmy-review)：单一二进制的本地服务器。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    "theme": "Mobile & Edge LLMs",
    "title": "مراجعة Cactus: نماذج صغيرة على الجهاز وحدود استخدامها",
    "seoTitle": "مراجعة Cactus: نماذج صغيرة على الجهاز وحدود استخدامها",
    "intro": "Cactus حزمة Python مفتوحة المصدر مع محرك تشغيل من [Cactus Compute](https://cactuscompute.com)، تشغّل نماذج صغيرة لاستدعاء الدوال والتعرف على الكلام وفهم الصور على عتادك الخاص. وهي موجهة إلى المطورين لا إلى من يبحث عن نافذة دردشة.",
    "metaDescription": "يشغّل Cactus نماذج صغيرة لاستدعاء الدوال والكلام والصور على جهازك. راجع حدود اللغات والقياس المفعّل افتراضيًا وشروط التدريب السحابي قبل البناء عليه.",
    "twitterDescription": "مراجعة Cactus: نماذج صغيرة جدًا على الجهاز للدوال والكلام والصور، مع حدود ينبغي معرفتها قبل التطوير.",
    "audience": "مطورون يريدون معرفة ما تشغّله حزمة Cactus الحالية محليًا، وما حدودها، وكيف تتعامل خدمة الضبط المستضافة مع البيانات المرفوعة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Cactus",
    "targetKeywords": [
      "مراجعة Cactus",
      "cactus compute",
      "نموذج needle",
      "استدعاء الدوال محليًا",
      "cactus-compute python",
      "التعرف على الكلام محليًا",
      "محرك ذكاء اصطناعي على الجهاز"
    ],
    "current_models_mentioned": [
      "Needle 3",
      "Whistle",
      "Mirage"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Raspberry Pi",
      "CPU"
    ],
    "leadAnswerBlock": "**Cactus مجموعة أدوات مجانية برخصة Apache 2.0 للمطورين الذين يريدون أن يتم استدعاء الدوال أو التفريغ الصوتي أو وصف الصور على الجهاز نفسه.** **وهي مبنية على نماذج الشركة الصغيرة جدًا، لذلك ليست وسيلة للدردشة مع أي نموذج كبير.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل Cactus روبوت دردشة محلي مثل Ollama؟",
        "answer": "لا. تشغّل الحزمة الحالية Needle 3 لاستدعاء الدوال واستخراج البيانات، وWhistle للكلام، وMirage للصور. وتقول Cactus Compute إن Needle يتخلى عن قدرة الدردشة العامة ليتقن استدعاء الأدوات. الاستثناء هو الأمر `cactus-mlx` الخاص بـ Mac لنقاط فحص Nemotron-H.",
        "bullets": [
          "تُثبَّت عبر pip وتُستخدم من Python أو سطر الأوامر.",
          "تعمل على Mac وLinux وWindows والهواتف واللوحات الصغيرة.",
          "لا تتضمن تطبيق دردشة.",
          "صدر الإصدار 4.4.1 في 23 ديسمبر 2026."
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
        "label": "ما هو Cactus؟",
        "anchor": "what-is-cactus"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات التي يعلنها المشروع",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يصلح",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود وما لم نتمكن من التحقق منه",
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
            "text": "Cactus حزمة للمطورين تشغّل محليًا نماذج صغيرة للأدوات والكلام والرؤية."
          },
          {
            "type": "plain-terms",
            "text": "ببضعة أسطر من Python يستجيب برنامجك لطلب منطوق أو مكتوب دون إرساله إلى خدمة دردشة."
          }
        ],
        "items": [
          "الصيانة: وصل الإصدار 4.4.1 إلى PyPI في 23 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "النماذج: Needle 3 (الأدوات والاستخراج والتضمين) وWhistle (الكلام) وMirage (الصور).",
          "الرخصة: Apache 2.0 بما فيها ملفات التشغيل المبنية مسبقًا.",
          "الشركة: Cactus Compute, Inc.، شركة مسجلة في ولاية Delaware بالولايات المتحدة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى ملف README وملف المرجع وصفحة PyPI وموقع المشروع، وقد قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة Cactus ولم يشغّلها أو يقِس أداءها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "content": "**قبل البناء على Cactus راجع حدود اللغات والخطوط، وإعداد القياس الافتراضي، وشروط خدمة الضبط المستضافة.**",
        "items": [
          "**الكلام:** يفرّغ Whistle الإنجليزية والألمانية والفرنسية والإسبانية والإيطالية والهولندية والبولندية، وليست العربية بينها.",
          "**النص في الصور:** وفق ملف المرجع، يقرأ Mirage الحروف اللاتينية فقط.",
          "**القياس:** إرسال أعداد الاستخدام المجهولة مفعّل افتراضيًا؛ يوقفه `CACTUS_TELEMETRY=0` أو `DO_NOT_TRACK=1`.",
          "**التدريب السحابي:** تتيح [شروط](https://cactuscompute.com/terms) المنصة المستضافة للشركة استخدام مجموعات البيانات المرفوعة لتدريب نماذجها؛ وتشرح [سياسة الخصوصية](https://cactuscompute.com/privacy) طريقة الاعتراض.",
          "**تغيير الاسم:** أصبحت حزمة الاستدلال العامة السابقة `cactus-engine`، ويبقى Needle 2 في فرع قديم."
        ]
      },
      "overview": {
        "id": "what-is-cactus",
        "title": "ما هو Cactus؟",
        "content": [
          "**Cactus حزمة Python باسم `cactus-compute` مع ملفات محرك أصلية تحمّل ملفات نماذج صغيرة وتشغّلها على المعالج المحلي.** تسجّل دوالك، ثم تكتب طلبًا أو تنطقه، فيعيد النموذج الدالة المناسبة ووسائطها، أو ينفذها برنامجك مباشرة.",
          "تحمل كل إجابة درجة ثقة، فيمكن للتطبيق التنفيذ أو طلب التأكيد أو تحويل الطلب إلى نموذج أكبر. تسمي الشركة ذلك التوجيه الهجين، ومصير الحالات المشكوك فيها يقرره برنامجك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُثبَّت Cactus بالأمر `pip install -U cactus-compute`، وتُنزَّل ملفات المحرك والنماذج من Hugging Face عند أول استخدام.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "حزمة Python",
            "طريقة الحصول": "`pip install -U cactus-compute` ([PyPI](https://pypi.org/project/cactus-compute/))"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[cactuscompute.com](https://cactuscompute.com)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/cactus-compute/cactus](https://github.com/cactus-compute/cactus)"
          },
          {
            "الخيار": "ملفات أصلية",
            "طريقة الحصول": "[قائمة المنصات](https://cactuscompute.com/blog/needle-supported-devices)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "الحزمة مجانية؛ الضبط المستضاف بخطة مدفوعة"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[cactuscompute.com/privacy](https://cactuscompute.com/privacy) (للمنصة المستضافة)"
          }
        ],
        "note": "تحتاج إلى طرفية وPython. لا يوجد مثبّت بواجهة رسومية."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تتطلب الحزمة الأساسية Python 3.9 أو أحدث، أما أمر MLX الخاص بـ Mac فمتطلباته أعلى.**"
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع"
        ],
        "rows": [
          {
            "البند": "Python",
            "ما يذكره المشروع": "3.9 أو أحدث"
          },
          {
            "البند": "حزم سطح المكتب",
            "ما يذكره المشروع": "macOS وLinux وWindows"
          },
          {
            "البند": "أهداف أخرى",
            "ما يذكره المشروع": "Android وiOS وwatchOS وtvOS والمتصفح وWASI"
          },
          {
            "البند": "أمر MLX",
            "ما يذكره المشروع": "Apple Silicon وmacOS 26+ وPython 3.12+"
          },
          {
            "البند": "الإنترنت",
            "ما يذكره المشروع": "للتنزيل الأول؛ والإعداد دون اتصال موثق"
          },
          {
            "البند": "التدريب",
            "ما يذكره المشروع": "بيئة JAX عبر `cactus-compute[train]`"
          }
        ],
        "note": "وفق README، يدعم أمر MLX حاليًا نقاط فحص Nemotron-H CQ فقط."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي يعلنها المشروع",
        "content": [
          "**هذه النقاط من README وملف المرجع، ولم نختبر أيًا منها.**"
        ],
        "items": [
          "**استدعاء الدوال.** تتحول دوال Python ونماذج Pydantic ومخططات JSON إلى أدوات، ويلتزم الناتج بالمخطط.",
          "**الاستخراج.** يمكن تحويل نص مثل سطر فاتورة إلى حقول محددة النوع.",
          "**التفريغ الصوتي.** للملفات أو الصوت المباشر، مع توقيت الكلمات وكلمات مفضلة اختياريًا.",
          "**الرؤية.** يصف Mirage الصور ويعيد بيانات منظمة.",
          "**الضبط المحلي.** تدريب LoRA وتصدير Needle وWhistle وMirage بإضافة التدريب.",
          "**واجهة API محلية.** يوفر `cactus-mlx server` نقطة متوافقة مع OpenAI على Apple Silicon."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول README إن الاستدلال محلي.** تتصل الحزمة لتنزيل المحرك والنماذج، وترسل أعداد الاستخدام المذكورة ما لم توقفها؛ ويقول ملف المرجع إنها لا تتضمن أبدًا المطالبات أو المخرجات أو البيانات.",
          "هناك مساران اختياريان يغادران الجهاز: يولّد `cactus generate-data` أمثلة تدريب عبر OpenRouter بمفتاحك، وتستقبل المنصة المستضافة الملفات التي ترفعها. وتذكر سياسة الخصوصية أن الموظفين قد يطلعون عليها للدعم ومعالجة الأعطال وبلاغات الإساءة والالتزامات القانونية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الشركة وليست نتائج تدقيق. لم يفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يصلح",
        "items": [
          "**مطورو التطبيقات والأجهزة** الذين يحتاجون إلى استدعاء دوال محلي بحجم صغير.",
          "**هواة اللوحات الصغيرة** الراغبون في أوامر صوتية دون خادم.",
          "**الفرق ذات الإجراءات المحددة** التي يمكن وصفها واختبارها كأدوات."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "الحدود وما لم نتمكن من التحقق منه",
        "items": [
          "**ليس للدردشة المفتوحة.** للمحادثات الطويلة أو الكتابة اختر محركًا عامًا.",
          "**العربية خارج النطاق الموثق** في الكلام وفي النص داخل الصور؛ فكّر في الضبط ببياناتك أو أداة أخرى.",
          "**السرعة والدقة.** تنشر الشركة مقارناتها، ولم يُعد PromptQuorum إنتاجها.",
          "**أسعار الخطط.** تظهر في صفحة الفوترة بعد تسجيل الدخول، لذلك لم نذكرها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "الأداة": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "المنصات": "macOS, Windows, Linux",
            "الرخصة": "MIT",
            "الفرق الرئيسي": "محرك عام لنماذج كثيرة بصيغة GGUF"
          },
          {
            "الأداة": "[Llamatik](/ar/power-local-llm/llamatik-review)",
            "المنصات": "Android, iOS, macOS, Windows, Linux",
            "الرخصة": "MIT",
            "الفرق الرئيسي": "تطبيق دردشة دون اتصال مع SDK بلغة Kotlin"
          },
          {
            "الأداة": "[Shimmy](/ar/power-local-llm/shimmy-review)",
            "المنصات": "macOS, Windows, Linux",
            "الرخصة": "Apache 2.0",
            "الفرق الرئيسي": "خادم API محلي بملف واحد لنماذج أكبر"
          }
        ],
        "note": "المنصات والرخص وفق مقالات هذا الموقع، ولم يُختبر أي منها مقابل Cactus."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Cactus دون شبكة؟",
            "a": "نعم بعد وجود الملفات على الجهاز. يصف دليل الأجهزة إعدادًا معزولًا، منه `cactus fetch` لتنزيل المحرك مسبقًا."
          },
          {
            "q": "ماذا يحدث إن لم تناسب طلبي أي أداة؟",
            "a": "يعيد Needle قائمة استدعاءات فارغة بدل نص حر، وعلى برنامجك معالجة ذلك."
          },
          {
            "q": "هل يمكن إضافة العربية إلى التعرف على الكلام؟",
            "a": "يصف ملف المرجع ضبط Whistle بمقاطعك الصوتية مع الخيار `--language` للغات خارج السبع؛ ولم نختبر ذلك بالعربية."
          },
          {
            "q": "هل هناك دعم لمساعدي البرمجة؟",
            "a": "يتضمن المستودع مهارة Cactus لكل من Claude Code وCodex توجههما إلى ملف المرجع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Cactus التجربة إن كان منتجك يحتاج إلى تنفيذ إجراءات قليلة موثوقة بالنص أو الصوت على عتاد متواضع وتقبل حدود لغاته. أما الدردشة مع نماذج مفتوحة كبيرة فاختر لها محركًا عامًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع Cactus](https://github.com/cactus-compute/cactus): ملف README وملف المرجع والرخصة، قُرئت في 25 ديسمبر 2026.",
          "[cactus-compute على PyPI](https://pypi.org/project/cactus-compute/): الإصدار 4.4.1 وتاريخ نشره.",
          "[وثائق واجهة Python](https://cactuscompute.com/blog/needle-python-docs) و[دليل الأجهزة](https://cactuscompute.com/blog/needle-supported-devices).",
          "[سياسة الخصوصية](https://cactuscompute.com/privacy) و[شروط الخدمة](https://cactuscompute.com/terms) للمنصة المستضافة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained): المحرك الذي تقوم عليه أدوات محلية كثيرة.",
          "[مراجعة Llamatik](/ar/power-local-llm/llamatik-review): تطبيق دردشة دون اتصال مع SDK.",
          "[مراجعة Shimmy](/ar/power-local-llm/shimmy-review): خادم محلي بملف واحد.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): أدوات محلية أخرى."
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
    "theme": "Mobile & Edge LLMs",
    "title": "Cactus 리뷰: 기기용 소형 모델 도구와 그 한계점",
    "seoTitle": "Cactus 리뷰: 기기용 소형 모델 도구와 그 한계점",
    "intro": "Cactus는 [Cactus Compute](https://cactuscompute.com)가 공개한 오픈소스 Python 패키지와 실행 엔진입니다. 함수 호출, 음성 인식, 이미지 이해를 맡는 소형 모델을 사용자의 하드웨어에서 실행합니다. 채팅 창을 원하는 사람이 아니라 개발자를 위한 도구입니다.",
    "metaDescription": "Cactus는 함수 호출·음성·이미지용 소형 모델을 기기에서 실행하는 로컬 AI 개발 도구입니다. 지원 언어, 기본 통계 전송, 클라우드 학습 약관을 먼저 확인하십시오.",
    "twitterDescription": "Cactus 리뷰: 기기에서 동작하는 초소형 모델과 개발 전에 확인할 언어 등의 제한입니다.",
    "audience": "현재 Cactus 패키지가 로컬에서 무엇을 실행하는지, 어떤 제한이 있는지, 호스팅 미세 조정 서비스가 업로드한 데이터를 어떻게 다루는지 알고 싶은 개발자입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cactus 리뷰",
    "targetKeywords": [
      "Cactus 리뷰",
      "cactus compute",
      "needle 모델",
      "로컬 함수 호출",
      "cactus-compute python",
      "로컬 음성 인식 SDK",
      "온디바이스 AI 런타임"
    ],
    "current_models_mentioned": [
      "Needle 3",
      "Whistle",
      "Mirage"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Raspberry Pi",
      "CPU"
    ],
    "leadAnswerBlock": "**Cactus는 함수 호출, 받아쓰기, 이미지 설명을 기기 안에서 처리하려는 개발자를 위한 Apache 2.0 무료 도구 모음입니다.** **제공사의 아주 작은 모델을 중심으로 만들어졌으므로 원하는 대형 모델과 대화하는 수단은 아닙니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Cactus는 Ollama 같은 로컬 챗봇입니까?",
        "answer": "아닙니다. 현재 패키지는 함수 호출과 정보 추출에 Needle 3, 음성에 Whistle, 이미지에 Mirage를 사용합니다. Cactus Compute는 Needle이 도구 호출을 잘하기 위해 일반 대화 능력을 줄였다고 설명합니다. 예외는 Mac 전용 `cactus-mlx` 명령으로, Nemotron-H 체크포인트를 실행합니다.",
        "bullets": [
          "pip로 설치하고 Python이나 명령줄에서 사용합니다.",
          "Mac, Linux, Windows, 스마트폰, 소형 보드에서 동작합니다.",
          "채팅 앱은 제공하지 않습니다.",
          "버전 4.4.1은 2026년 12월 23일에 공개되었습니다."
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
        "label": "Cactus란?",
        "anchor": "what-is-cactus"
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
        "label": "프로젝트가 밝힌 기능",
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
        "label": "한계와 확인하지 못한 점",
        "anchor": "who-should-not-use"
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
            "text": "Cactus는 도구 호출·음성·비전용 소형 모델을 로컬에서 실행하는 개발자 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "Python 몇 줄이면 말하거나 입력한 요청을 채팅 서비스에 보내지 않고 프로그램이 처리합니다."
          }
        ],
        "items": [
          "유지 보수: 4.4.1이 2026년 12월 23일 PyPI에 올라왔으므로 방치 경고는 해당하지 않습니다.",
          "모델: Needle 3(도구 호출·추출·임베딩), Whistle(음성), Mirage(이미지)입니다.",
          "라이선스: 미리 빌드한 실행 파일까지 Apache 2.0입니다.",
          "회사: 미국 델라웨어 법인 Cactus Compute, Inc.입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 README, 참조 파일, PyPI 정보, 공식 사이트를 바탕으로 합니다. PromptQuorum은 Cactus를 설치·실행·측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**Cactus를 사용하기 전에 언어와 문자 제한, 기본 통계 전송 설정, 호스팅 미세 조정 약관을 확인하십시오.**",
        "items": [
          "**음성:** Whistle은 영어, 독일어, 프랑스어, 스페인어, 이탈리아어, 네덜란드어, 폴란드어를 받아쓰며 한국어는 없습니다.",
          "**이미지 속 글자:** 참조 파일에 따르면 Mirage의 문자 판독은 라틴 문자만 읽습니다.",
          "**통계 전송:** 익명 사용 횟수 전송이 기본으로 켜져 있으며 `CACTUS_TELEMETRY=0` 또는 `DO_NOT_TRACK=1`로 끕니다.",
          "**클라우드 학습:** 호스팅 플랫폼의 [이용 약관](https://cactuscompute.com/terms)은 업로드한 데이터 세트를 회사 모델 학습에 쓰도록 허용합니다. 거부 방법은 [개인정보 처리방침](https://cactuscompute.com/privacy)에 있습니다.",
          "**이름 변경:** 이전의 범용 추론 SDK는 `cactus-engine`이 되었고 Needle 2는 이전 브랜치에 남아 있습니다."
        ]
      },
      "overview": {
        "id": "what-is-cactus",
        "title": "Cactus란?",
        "content": [
          "**Cactus는 Python 패키지 `cactus-compute`와 작은 모델 파일을 불러 로컬 프로세서에서 실행하는 네이티브 엔진으로 구성됩니다.** 직접 만든 함수를 등록하고 요청을 입력하거나 말하면 모델이 호출할 함수와 인수를 돌려주며, 프로그램이 바로 실행할 수도 있습니다.",
          "답변마다 신뢰도 점수가 붙어 실행, 사용자 확인, 더 큰 모델로 전달 중에서 고를 수 있습니다. 회사는 이를 하이브리드 라우팅이라 부르며, 애매한 요청의 처리는 코드가 정합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**`pip install -U cactus-compute`로 설치하며, 엔진과 모델은 처음 사용할 때 Hugging Face에서 내려받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Python 패키지",
            "받는 방법": "`pip install -U cactus-compute` ([PyPI](https://pypi.org/project/cactus-compute/))"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[cactuscompute.com](https://cactuscompute.com)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/cactus-compute/cactus](https://github.com/cactus-compute/cactus)"
          },
          {
            "항목": "네이티브 실행 파일",
            "받는 방법": "[플랫폼 목록](https://cactuscompute.com/blog/needle-supported-devices)"
          },
          {
            "항목": "가격",
            "받는 방법": "패키지는 무료, 호스팅 미세 조정은 유료"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[cactuscompute.com/privacy](https://cactuscompute.com/privacy) (호스팅 플랫폼 대상)"
          }
        ],
        "note": "터미널과 Python이 필요합니다. 그래픽 설치 프로그램은 없습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**기본 패키지는 Python 3.9 이상이 필요하며 Mac 전용 MLX 명령은 요구 사항이 더 높습니다.**"
        ],
        "columns": [
          "항목",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "항목": "Python",
            "프로젝트 설명": "3.9 이상"
          },
          {
            "항목": "데스크톱 패키지",
            "프로젝트 설명": "macOS, Linux, Windows"
          },
          {
            "항목": "기타 대상",
            "프로젝트 설명": "Android, iOS, watchOS, tvOS, 브라우저, WASI"
          },
          {
            "항목": "MLX 명령",
            "프로젝트 설명": "Apple Silicon, macOS 26 이상, Python 3.12 이상"
          },
          {
            "항목": "인터넷",
            "프로젝트 설명": "첫 다운로드에 필요, 오프라인 설정 문서 있음"
          },
          {
            "항목": "학습 기능",
            "프로젝트 설명": "`cactus-compute[train]`로 JAX 환경 추가"
          }
        ],
        "note": "README에 따르면 MLX 명령은 현재 Nemotron-H CQ 체크포인트만 지원합니다."
      },
      "features": {
        "id": "key-features",
        "title": "프로젝트가 밝힌 기능",
        "content": [
          "**다음 내용은 README와 참조 파일에서 가져왔으며 직접 시험하지 않았습니다.**"
        ],
        "items": [
          "**함수 호출.** Python 함수, Pydantic 모델, JSON 스키마가 도구가 되고 출력은 스키마를 따릅니다.",
          "**정보 추출.** 청구서 한 줄 같은 글을 형식이 정해진 항목으로 바꿉니다.",
          "**받아쓰기.** 파일과 실시간 음성을 지원하며 단어별 시각과 우선 단어를 지정할 수 있습니다.",
          "**이미지 이해.** Mirage가 사진을 설명하고 구조화된 데이터를 돌려줍니다.",
          "**로컬 미세 조정.** 학습 추가 패키지로 Needle, Whistle, Mirage의 LoRA 학습과 내보내기가 가능합니다.",
          "**로컬 API.** Apple Silicon에서는 `cactus-mlx server`가 OpenAI 호환 접속점을 제공합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**README는 추론이 로컬에서 이루어진다고 밝힙니다.** 패키지는 엔진과 모델을 받을 때 접속하며, 끄지 않으면 위의 사용 횟수를 보냅니다. 참조 파일에 따르면 입력, 출력, 데이터는 포함되지 않습니다.",
          "기기를 벗어나는 선택 경로가 두 가지 있습니다. `cactus generate-data`는 본인의 API 키로 OpenRouter를 통해 학습 예시를 만들고, 호스팅 플랫폼은 업로드한 파일을 받습니다. 방침에 따르면 직원은 지원, 장애 처리, 악용 신고, 법적 의무를 위해 열람할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 회사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 통신을 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**앱과 기기 개발자** 가운데 작은 용량의 로컬 함수 호출이 필요한 사람입니다.",
          "**소형 보드 애호가** 가운데 서버 없는 음성 명령을 원하는 사람입니다.",
          "**실행할 동작이 정해진 팀**으로, 도구로 정의하고 시험할 수 있는 경우입니다."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 확인하지 못한 점",
        "items": [
          "**자유로운 대화에는 맞지 않습니다.** 긴 대화나 글쓰기는 범용 런타임이 낫습니다.",
          "**한국어 음성과 이미지 속 한글은 문서상 범위 밖입니다.** 국내 서비스라면 자체 데이터 미세 조정이나 다른 인식 도구를 검토하십시오.",
          "**속도와 정확도.** 회사가 자체 비교를 공개하지만 PromptQuorum은 재현하지 않았습니다.",
          "**요금제 가격.** 로그인 뒤 결제 페이지에 표시되므로 여기에 적지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "여러 GGUF 공개 LLM을 돌리는 범용 엔진"
          },
          {
            "도구": "[Llamatik](/ko/power-local-llm/llamatik-review)",
            "플랫폼": "Android, iOS, macOS, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "완성된 오프라인 채팅 앱과 Kotlin SDK"
          },
          {
            "도구": "[Shimmy](/ko/power-local-llm/shimmy-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "Apache 2.0",
            "주요 차이": "더 큰 모델용 단일 실행 파일 API 서버"
          }
        ],
        "note": "플랫폼과 라이선스는 이 사이트의 각 글을 따랐으며 Cactus와 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "네트워크 없이도 동작합니까?",
            "a": "파일이 기기에 있으면 동작합니다. 기기 안내서는 `cactus fetch`로 엔진을 미리 받는 등 폐쇄망 설정을 설명합니다."
          },
          {
            "q": "맞는 도구가 없으면 어떻게 됩니까?",
            "a": "Needle은 자유 문장 대신 빈 호출 목록을 돌려주므로 프로그램에서 처리해야 합니다."
          },
          {
            "q": "음성 인식에 한국어를 추가할 수 있습니까?",
            "a": "참조 파일은 자체 음성으로 Whistle을 미세 조정하는 방법과 `--language` 옵션, 한국어는 글자 오류율로 평가한다는 점을 설명합니다."
          },
          {
            "q": "코딩 도우미를 지원합니까?",
            "a": "저장소에는 Claude Code와 Codex용 Cactus 스킬이 있어 참조 파일을 읽도록 안내합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "일반적인 하드웨어에서 글이나 음성으로 몇 가지 동작을 안정적으로 실행해야 하고 언어 제한을 받아들일 수 있다면 시험해 볼 만합니다. 한국어 서비스는 미세 조정을 전제로 하십시오. 대형 공개 모델과 대화하려면 범용 런타임을 고르십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Cactus 저장소](https://github.com/cactus-compute/cactus): README, 참조 파일, 라이선스(2026년 12월 25일 확인).",
          "[PyPI의 cactus-compute](https://pypi.org/project/cactus-compute/): 버전 4.4.1과 공개일.",
          "[Python API 문서](https://cactuscompute.com/blog/needle-python-docs)와 [기기 안내서](https://cactuscompute.com/blog/needle-supported-devices).",
          "호스팅 플랫폼의 [개인정보 처리방침](https://cactuscompute.com/privacy)과 [이용 약관](https://cactuscompute.com/terms)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[llama.cpp 설명](/ko/power-local-llm/llama-cpp-explained): 많은 로컬 LLM 도구의 기반 엔진입니다.",
          "[Llamatik 리뷰](/ko/power-local-llm/llamatik-review): SDK를 갖춘 오프라인 채팅 앱입니다.",
          "[Shimmy 리뷰](/ko/power-local-llm/shimmy-review): 단일 실행 파일 로컬 서버입니다.",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 다른 로컬 AI 도구입니다."
        ]
      }
    }
  },
}
